import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Clock, Flag, Lock, Play, Star, XCircle } from 'lucide-react';
import { LANGUAGE_LABELS, subjectLabel, TRANSLATIONS } from '../../i18n/translations';
import { db, formatFirestoreDate, handleFirestoreError } from '../../lib/firebase';
import {
  OperationType,
  type CorrectOption,
  type Language,
  type PlatformSettings,
  type Question,
  type SubjectScoreBreakdown,
  type TestAttempt,
  type TestTemplate,
  type UserProfile,
} from '../../types';
import { getExplanationText, getOptionText, getQuestionText } from '../../utils/questionLocalization';

export interface ActiveExam {
  testId: string;
  title: string;
  testType: string;
  subject: string;
  durationMins: number;
  marksCorrect: number;
  marksWrong: number;
  paperSetCode?: string;
  questions: Question[];
}

function hashSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleQuestionOptions(q: Question, rng: () => number): Question {
  const slots: Array<{
    origKey: CorrectOption;
    en: string;
    mr?: string;
    hi?: string;
  }> = [
    { origKey: 'A', en: q.optionAEn, mr: q.optionAMr, hi: q.optionAHi },
    { origKey: 'B', en: q.optionBEn, mr: q.optionBMr, hi: q.optionBHi },
    { origKey: 'C', en: q.optionCEn, mr: q.optionCMr, hi: q.optionCHi },
    { origKey: 'D', en: q.optionDEn, mr: q.optionDMr, hi: q.optionDHi },
  ];
  const mixed = shuffleWithRng(slots, rng);
  const letters: CorrectOption[] = ['A', 'B', 'C', 'D'];
  const newCorrectIdx = mixed.findIndex((s) => s.origKey === q.correctAnswer);
  const newCorrect: CorrectOption = newCorrectIdx >= 0 ? letters[newCorrectIdx] : q.correctAnswer;
  return {
    ...q,
    optionAEn: mixed[0].en,
    optionAMr: mixed[0].mr,
    optionAHi: mixed[0].hi,
    optionBEn: mixed[1].en,
    optionBMr: mixed[1].mr,
    optionBHi: mixed[1].hi,
    optionCEn: mixed[2].en,
    optionCMr: mixed[2].mr,
    optionCHi: mixed[2].hi,
    optionDEn: mixed[3].en,
    optionDMr: mixed[3].mr,
    optionDHi: mixed[3].hi,
    correctAnswer: newCorrect,
  };
}

function buildUniqueStudentQuestions(
  pool: Question[],
  count: number,
  seedStr: string,
  shuffleQuestions: boolean,
  shuffleOptions: boolean
): { questions: Question[]; paperSetCode: string } {
  const seed = hashSeed(seedStr);
  const rng = createRng(seed);
  const ordered = shuffleQuestions ? shuffleWithRng(pool, rng) : [...pool];
  const selected = ordered.slice(0, count);
  const finalQuestions = shuffleOptions
    ? selected.map((q) => shuffleQuestionOptions(q, rng))
    : selected;
  const code = `SET-${seed.toString(16).toUpperCase().padStart(4, '0').slice(0, 4)}`;
  return { questions: finalQuestions, paperSetCode: code };
}

interface Props {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  profile: UserProfile;
  settings: PlatformSettings;
  questions: Question[];
  templates: TestTemplate[];
  attempts: TestAttempt[];
  pendingQuickExam?: ActiveExam | null;
  onClearPendingQuickExam?: () => void;
  onAttemptSaved: () => Promise<void>;
  onOpenPlans: () => void;
}

export const CBTExamEngine: React.FC<Props> = ({
  lang,
  onChangeLang,
  profile,
  settings,
  questions,
  templates,
  attempts,
  pendingQuickExam,
  onClearPendingQuickExam,
  onAttemptSaved,
  onOpenPlans,
}) => {
  const t = TRANSLATIONS[lang];
  const isPremium = profile.membershipPlan !== 'FREE' || profile.role !== 'student';

  const activeQuestions = useMemo(
    () => questions.filter((q) => q.isActive && !q.isArchived),
    [questions]
  );

  const [stage, setStage] = useState<'list' | 'instructions' | 'running' | 'result'>('list');
  const [exam, setExam] = useState<ActiveExam | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, CorrectOption>>({});
  const [reviewFlags, setReviewFlags] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [lastResult, setLastResult] = useState<{
    totalQuestions: number;
    attempted: number;
    correct: number;
    incorrect: number;
    unattempted: number;
    totalMarks: number;
    maxMarks: number;
    accuracy: number;
    timeSpentSecs: number;
    subjectBreakdown: Record<string, SubjectScoreBreakdown>;
  } | null>(null);

  const submittedRef = useRef(false);

  const builtInTests = useMemo<TestTemplate[]>(() => {
    return [
      {
        id: 'builtin-full-mock',
        titleEn: `NEET-UG ${settings.examYear} Full Syllabus Mock Test`,
        titleMr: `NEET-UG ${settings.examYear} संपूर्ण अभ्यासक्रम मॉक परीक्षा`,
        titleHi: `NEET-UG ${settings.examYear} पूर्ण पाठ्यक्रम मॉक परीक्षा`,
        testType: 'Full-Length Mock Test',
        subject: 'All',
        classLevel: 'All',
        durationMins: Math.min(settings.fullMockDurationMins, Math.max(15, activeQuestions.length * 2)),
        marksCorrect: settings.defaultMarksCorrect,
        marksWrong: settings.defaultMarksWrong,
        questionCount: Math.min(settings.fullMockQuestions, activeQuestions.length || 18),
        isPremium: false,
        isActive: true,
        createdBy: 'system',
      },
      {
        id: 'builtin-important',
        titleEn: 'Official Important Questions Revision Test',
        titleMr: 'अधिकृत महत्त्वाचे प्रश्न उजळणी परीक्षा',
        titleHi: 'आधिकारिक महत्वपूर्ण प्रश्न पुनरावृत्ति परीक्षा',
        testType: 'Important Questions Test',
        subject: 'All',
        classLevel: 'All',
        durationMins: 20,
        marksCorrect: settings.defaultMarksCorrect,
        marksWrong: settings.defaultMarksWrong,
        questionCount: activeQuestions.filter((q) => q.isImportant).length || 10,
        isPremium: false,
        isActive: true,
        createdBy: 'system',
      },
      {
        id: 'builtin-physics',
        titleEn: 'Physics Subject Test (Mechanics & Electricity)',
        titleMr: 'भौतिकशास्त्र विषय परीक्षा',
        titleHi: 'भौतिक विज्ञान विषय परीक्षा',
        testType: 'Subject Test',
        subject: 'Physics',
        classLevel: 'All',
        durationMins: 15,
        marksCorrect: settings.defaultMarksCorrect,
        marksWrong: settings.defaultMarksWrong,
        questionCount: activeQuestions.filter((q) => q.subject === 'Physics').length || 6,
        isPremium: false,
        isActive: true,
        createdBy: 'system',
      },
      {
        id: 'builtin-chemistry',
        titleEn: 'Chemistry Subject Test (Physical & Organic)',
        titleMr: 'रसायनशास्त्र विषय परीक्षा',
        titleHi: 'रसायन विज्ञान विषय परीक्षा',
        testType: 'Subject Test',
        subject: 'Chemistry',
        classLevel: 'All',
        durationMins: 15,
        marksCorrect: settings.defaultMarksCorrect,
        marksWrong: settings.defaultMarksWrong,
        questionCount: activeQuestions.filter((q) => q.subject === 'Chemistry').length || 6,
        isPremium: true,
        isActive: true,
        createdBy: 'system',
      },
      {
        id: 'builtin-biology',
        titleEn: 'Biology NCERT Rapid Test (Botany & Genetics)',
        titleMr: 'जीवशास्त्र NCERT जलद परीक्षा',
        titleHi: 'जीव विज्ञान NCERT त्वरित परीक्षा',
        testType: 'Subject Test',
        subject: 'Biology',
        classLevel: 'All',
        durationMins: 15,
        marksCorrect: settings.defaultMarksCorrect,
        marksWrong: settings.defaultMarksWrong,
        questionCount: activeQuestions.filter((q) => q.subject === 'Biology').length || 6,
        isPremium: false,
        isActive: true,
        createdBy: 'system',
      },
    ];
  }, [activeQuestions, settings]);

  const allTests = useMemo(
    () => [...templates.filter((tpl) => tpl.isActive), ...builtInTests],
    [templates, builtInTests]
  );

  useEffect(() => {
    if (pendingQuickExam && pendingQuickExam.questions.length > 0) {
      if (pendingQuickExam.paperSetCode) {
        setExam(pendingQuickExam);
      } else {
        const seedKey = `${profile.uid}::${pendingQuickExam.testId}::${attempts.length}::${Date.now()}`;
        const built = buildUniqueStudentQuestions(
          pendingQuickExam.questions,
          pendingQuickExam.questions.length,
          seedKey,
          true,
          true
        );
        setExam({ ...pendingQuickExam, questions: built.questions, paperSetCode: built.paperSetCode });
      }
      setStage('instructions');
      onClearPendingQuickExam?.();
    }
  }, [pendingQuickExam, onClearPendingQuickExam, profile.uid, attempts.length]);

  const prepareTemplate = (tpl: TestTemplate) => {
    if (tpl.isPremium && !isPremium) {
      onOpenPlans();
      return;
    }
    const targetChapter = (tpl.chapter || '').trim().toLowerCase();
    let pool = activeQuestions.filter((q) => {
      if (tpl.subject !== 'All' && q.subject !== tpl.subject) return false;
      if (tpl.classLevel !== 'All' && q.classLevel !== tpl.classLevel) return false;
      if (targetChapter && targetChapter !== 'all' && q.chapter.trim().toLowerCase() !== targetChapter) return false;
      if (tpl.testType === 'Important Questions Test' && !q.isImportant) return false;
      return true;
    });
    // Graceful fallback: if exact chapter filter yields 0 questions, match subject + class automatically
    if (pool.length === 0 && targetChapter && targetChapter !== 'all') {
      pool = activeQuestions.filter((q) => {
        if (tpl.subject !== 'All' && q.subject !== tpl.subject) return false;
        if (tpl.classLevel !== 'All' && q.classLevel !== tpl.classLevel) return false;
        return true;
      });
    }
    if (pool.length === 0) return;

    const priorCount = attempts.filter((a) => a.testId === tpl.id).length;
    const seedKey = `${profile.uid}::${profile.studentId}::${tpl.id}::attempt-${priorCount + 1}`;
    const shouldShuffleQ = tpl.shuffleQuestions !== false;
    const shouldShuffleOpt = tpl.shuffleOptions !== false;
    const built = buildUniqueStudentQuestions(
      pool,
      tpl.questionCount,
      seedKey,
      shouldShuffleQ,
      shouldShuffleOpt
    );

    const title =
      lang === 'mr' && tpl.titleMr
        ? tpl.titleMr
        : lang === 'hi' && tpl.titleHi
        ? tpl.titleHi
        : tpl.titleEn;

    setExam({
      testId: tpl.id,
      title,
      testType: tpl.testType,
      subject: tpl.subject,
      durationMins: tpl.durationMins,
      marksCorrect: tpl.marksCorrect,
      marksWrong: tpl.marksWrong,
      paperSetCode: built.paperSetCode,
      questions: built.questions,
    });
    setStage('instructions');
  };

  const startExamNow = () => {
    if (!exam) return;
    submittedRef.current = false;
    setResponses({});
    setReviewFlags({});
    setVisited({ [exam.questions[0].id]: true });
    setCurrentIdx(0);
    setSecondsLeft(exam.durationMins * 60);
    setShowConfirmSubmit(false);
    setLastResult(null);
    setStage('running');
  };

  const finalizeSubmit = useCallback(async () => {
    if (!exam || submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    setShowConfirmSubmit(false);

    let correct = 0;
    let incorrect = 0;
    const subjectBreakdown: Record<string, SubjectScoreBreakdown> = {};

    for (const q of exam.questions) {
      if (!subjectBreakdown[q.subject]) {
        subjectBreakdown[q.subject] = {
          attempted: 0,
          correct: 0,
          incorrect: 0,
          marks: 0,
          maxMarks: 0,
        };
      }
      subjectBreakdown[q.subject].maxMarks += exam.marksCorrect;
      const ans = responses[q.id];
      if (!ans) continue;
      subjectBreakdown[q.subject].attempted += 1;
      if (ans === q.correctAnswer) {
        correct += 1;
        subjectBreakdown[q.subject].correct += 1;
        subjectBreakdown[q.subject].marks += exam.marksCorrect;
      } else {
        incorrect += 1;
        subjectBreakdown[q.subject].incorrect += 1;
        subjectBreakdown[q.subject].marks -= exam.marksWrong;
      }
    }

    const totalQuestions = exam.questions.length;
    const attempted = correct + incorrect;
    const unattempted = totalQuestions - attempted;
    const totalMarks = correct * exam.marksCorrect - incorrect * exam.marksWrong;
    const maxMarks = totalQuestions * exam.marksCorrect;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const timeSpentSecs = Math.max(1, exam.durationMins * 60 - secondsLeft);

    const summary = {
      totalQuestions,
      attempted,
      correct,
      incorrect,
      unattempted,
      totalMarks,
      maxMarks,
      accuracy,
      timeSpentSecs,
      subjectBreakdown,
    };
    setLastResult(summary);
    setStage('result');

    try {
      await addDoc(collection(db, 'test_attempts'), {
        userId: profile.uid,
        studentId: profile.studentId,
        studentName: profile.fullName.slice(0, 120),
        testId: exam.testId.slice(0, 128),
        testTitle: exam.title.slice(0, 180),
        testType: exam.testType.slice(0, 64),
        subject: exam.subject.slice(0, 32),
        ...summary,
        status: 'completed',
        createdAt: serverTimestamp(),
      });
      await onAttemptSaved();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'test_attempts');
    } finally {
      setSubmitting(false);
    }
  }, [exam, responses, secondsLeft, profile, onAttemptSaved]);

  useEffect(() => {
    if (stage !== 'running') return;
    if (secondsLeft <= 0) {
      void finalizeSubmit();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, secondsLeft, finalizeSubmit]);

  const formatTimer = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return h > 0
      ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (stage === 'instructions' && exam) {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-xl p-8">
        <p className="text-xs text-[#059669] font-semibold">{exam.testType}</p>
        <h1 className="text-2xl font-bold text-[#0F172A] mt-1">{exam.title}</h1>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-200 text-xs">
          <div>
            <p className="text-slate-500">Questions</p>
            <p className="font-mono font-bold text-base text-[#0F172A] tabular-nums">{exam.questions.length}</p>
          </div>
          <div>
            <p className="text-slate-500">Duration</p>
            <p className="font-mono font-bold text-base text-[#0F172A] tabular-nums">{exam.durationMins} min</p>
          </div>
          <div>
            <p className="text-slate-500">Max Marks</p>
            <p className="font-mono font-bold text-base text-[#0F172A] tabular-nums">
              {exam.questions.length * exam.marksCorrect}
            </p>
          </div>
          <div>
            <p className="text-slate-500">Marking</p>
            <p className="font-mono font-bold text-base text-[#0F172A] tabular-nums">
              +{exam.marksCorrect} / −{exam.marksWrong}
            </p>
          </div>
        </div>

        <h2 className="mt-6 text-sm font-semibold text-[#0F172A]">{t.testInstructionsTitle}</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc pl-5 leading-relaxed">
          {t.testInstructionsList.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
          {exam.paperSetCode && (
            <li>
              {lang === 'mr'
                ? `तुमचा वैयक्तिक प्रश्नपत्रिका संच: ${exam.paperSetCode} (प्रत्येक विद्यार्थ्यासाठी प्रश्न व पर्यायांचा क्रम वेगळा असतो).`
                : lang === 'hi'
                ? `आपका व्यक्तिगत प्रश्नपत्र सेट: ${exam.paperSetCode} (प्रत्येक छात्र के लिए प्रश्न और विकल्प क्रम अलग होता है)।`
                : `Your unique paper set code is ${exam.paperSetCode}. Questions and A/B/C/D options are uniquely shuffled for your Student ID.`}
            </li>
          )}
        </ul>

        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStage('list')}
            className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Back
          </button>
          <button
            type="button"
            onClick={startExamNow}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#059669] text-white text-sm font-semibold hover:bg-[#047857] cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>Begin Examination</span>
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'running' && exam) {
    const q = exam.questions[currentIdx];
    const answeredCount = Object.keys(responses).length;
    const markedCount = Object.values(reviewFlags).filter(Boolean).length;

    const goTo = (idx: number) => {
      setCurrentIdx(idx);
      setVisited((v) => ({ ...v, [exam.questions[idx].id]: true }));
    };

    return (
      <div className="space-y-4">
        <div className="bg-[#0F172A] text-white rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-slate-300 truncate font-mono">
              {exam.testType}{exam.paperSetCode ? ` · ${exam.paperSetCode}` : ''}
            </p>
            <h2 className="text-sm sm:text-base font-bold truncate">{exam.title}</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:inline-flex items-center gap-1 bg-white/10 p-0.5 rounded-lg">
              {(['en', 'mr', 'hi'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2 py-1 text-xs rounded-md cursor-pointer ${
                    lang === code ? 'bg-white text-[#0F172A] font-semibold' : 'text-slate-300'
                  }`}
                >
                  {LANGUAGE_LABELS[code]}
                </button>
              ))}
            </div>

            <div
              className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums px-3 py-1.5 rounded-lg ${
                secondsLeft < 120 ? 'bg-rose-600 text-white' : 'bg-white/10 text-emerald-300'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              disabled={submitting}
              className="px-4 py-1.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-xs font-semibold text-white cursor-pointer"
            >
              {t.submitTest}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-[#0F172A] tabular-nums">
                  Question {currentIdx + 1} of {exam.questions.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{subjectLabel(q.subject, lang)}</span>
                <span aria-hidden="true">·</span>
                <span>{q.chapter}</span>
              </div>
              <span className="font-mono tabular-nums text-slate-600">
                +{exam.marksCorrect} / −{exam.marksWrong}
              </span>
            </div>

            <p className="mt-5 text-base font-medium text-[#0F172A] leading-relaxed whitespace-pre-line">
              {getQuestionText(q, lang)}
            </p>

            <div className="mt-6 space-y-3">
              {(['A', 'B', 'C', 'D'] as CorrectOption[]).map((opt) => {
                const selected = responses[q.id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setResponses((prev) => ({ ...prev, [q.id]: opt }))}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#059669] bg-emerald-50 text-[#0F172A]'
                        : 'border-slate-200 hover:border-slate-400 text-slate-800'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                        selected ? 'bg-[#059669] text-white' : 'border border-slate-300 text-slate-600'
                      }`}
                    >
                      {opt}
                    </span>
                    <span className="text-sm leading-relaxed">{getOptionText(q, opt, lang)}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setResponses((prev) => {
                      const next = { ...prev };
                      delete next[q.id];
                      return next;
                    });
                  }}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {t.clearResponse}
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFlags((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                    reviewFlags[q.id]
                      ? 'border-amber-500 bg-amber-50 text-amber-800'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{t.markForReview}</span>
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => goTo(currentIdx - 1)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  {t.previous}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (currentIdx < exam.questions.length - 1) goTo(currentIdx + 1);
                    else setShowConfirmSubmit(true);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-semibold hover:bg-[#16243B] cursor-pointer"
                >
                  {currentIdx < exam.questions.length - 1 ? t.saveAndNext : t.submitTest}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-[#0F172A]">Question Palette</h3>
            <div className="mt-3 grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2">
              {exam.questions.map((item, idx) => {
                const isAns = Boolean(responses[item.id]);
                const isMarked = Boolean(reviewFlags[item.id]);
                const isVis = Boolean(visited[item.id]);
                const isCur = idx === currentIdx;

                let cls = 'bg-slate-100 text-slate-600 border-slate-200';
                if (isMarked) cls = 'bg-amber-100 text-amber-900 border-amber-400';
                else if (isAns) cls = 'bg-emerald-600 text-white border-emerald-600';
                else if (isVis) cls = 'bg-rose-50 text-rose-700 border-rose-300';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    className={`h-9 rounded-lg border font-mono text-xs font-semibold tabular-nums cursor-pointer ${cls} ${
                      isCur ? 'ring-2 ring-[#0F172A] ring-offset-1' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-2 gap-2.5 text-xs text-slate-600">
              <div className="flex items-center justify-between">
                <span>Answered</span>
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">{answeredCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Marked</span>
                <span className="font-mono font-semibold text-amber-700 tabular-nums">{markedCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Unanswered</span>
                <span className="font-mono font-semibold text-slate-800 tabular-nums">
                  {exam.questions.length - answeredCount}
                </span>
              </div>
            </div>
          </div>
        </div>

        {showConfirmSubmit && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
            <div className="max-w-sm w-full bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#0F172A]">Submit Examination?</h3>
              <p className="mt-2 text-sm text-slate-600">
                You have answered <strong className="font-mono">{answeredCount}</strong> of{' '}
                <strong className="font-mono">{exam.questions.length}</strong> questions. Once submitted, results are recorded permanently.
              </p>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmSubmit(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  Continue Test
                </button>
                <button
                  type="button"
                  onClick={() => void finalizeSubmit()}
                  className="px-4 py-2 rounded-lg bg-[#059669] text-white text-xs font-semibold hover:bg-[#047857] cursor-pointer"
                >
                  Confirm Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (stage === 'result' && exam && lastResult) {
    return (
      <div className="space-y-6">
        <div className="bg-[#0F172A] text-white rounded-xl p-7 flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-xs text-emerald-400 font-medium">{exam.testType} · Completed</p>
            <h1 className="text-2xl font-bold mt-1">{exam.title}</h1>
            <p className="text-xs text-slate-300 mt-1">
              Time spent: {formatTimer(lastResult.timeSpentSecs)} · Marking: +{exam.marksCorrect} / −{exam.marksWrong}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-300">Total Marks</p>
            <p className="text-4xl font-extrabold font-mono tabular-nums">
              {lastResult.totalMarks} <span className="text-lg font-normal text-slate-400">/ {lastResult.maxMarks}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: t.correct, value: lastResult.correct, cls: 'text-emerald-700' },
            { label: t.incorrect, value: lastResult.incorrect, cls: 'text-rose-700' },
            { label: 'Unattempted', value: lastResult.unattempted, cls: 'text-slate-700' },
            { label: t.accuracy, value: `${lastResult.accuracy}%`, cls: 'text-[#0F172A]' },
          ].map((m) => (
            <div key={m.label} className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">{m.label}</p>
              <p className={`text-2xl font-bold font-mono tabular-nums mt-1 ${m.cls}`}>{m.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200">
            <h2 className="text-sm font-semibold text-[#0F172A]">Subject-wise Marks</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3 font-medium">Subject</th>
                  <th className="px-5 py-3 font-medium text-right">Attempted</th>
                  <th className="px-5 py-3 font-medium text-right">Correct</th>
                  <th className="px-5 py-3 font-medium text-right">Incorrect</th>
                  <th className="px-5 py-3 font-medium text-right">Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono tabular-nums text-xs">
                {Object.entries(lastResult.subjectBreakdown).map(([subj, b]) => (
                  <tr key={subj}>
                    <td className="px-5 py-3 font-sans font-medium text-[#0F172A]">{subjectLabel(subj, lang)}</td>
                    <td className="px-5 py-3 text-right">{b.attempted}</td>
                    <td className="px-5 py-3 text-right text-emerald-700">{b.correct}</td>
                    <td className="px-5 py-3 text-right text-rose-700">{b.incorrect}</td>
                    <td className="px-5 py-3 text-right font-semibold">{b.marks} / {b.maxMarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0F172A]">Answer Key &amp; Detailed Explanations</h2>
            <button
              type="button"
              onClick={() => setStage('list')}
              className="px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-semibold cursor-pointer"
            >
              Back to Tests
            </button>
          </div>
          {exam.questions.map((q, idx) => {
            const chosen = responses[q.id];
            const ok = chosen === q.correctAnswer;
            return (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#0F172A]">
                    Q{idx + 1} · {q.questionCode} · {subjectLabel(q.subject, lang)}
                  </span>
                  {chosen ? (
                    ok ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Correct (+{exam.marksCorrect})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                        <XCircle className="w-3.5 h-3.5" /> Your answer: {chosen} (−{exam.marksWrong})
                      </span>
                    )
                  ) : (
                    <span>Unattempted (0)</span>
                  )}
                </div>
                <p className="mt-2 text-sm font-medium text-[#0F172A] whitespace-pre-line">
                  {getQuestionText(q, lang)}
                </p>
                <p className="mt-2 text-xs text-emerald-800 font-semibold">
                  Correct Answer: ({q.correctAnswer}) {getOptionText(q, q.correctAnswer, lang)}
                </p>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {getExplanationText(q, lang)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A]">{t.mockTests}</h1>
        <p className="text-sm text-slate-600 mt-1">
          Computer-based NEET-UG tests with countdown timer, question palette, and editable negative marking (+{settings.defaultMarksCorrect} / −{settings.defaultMarksWrong}).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {allTests.map((tpl) => {
          const title =
            lang === 'mr' && tpl.titleMr
              ? tpl.titleMr
              : lang === 'hi' && tpl.titleHi
              ? tpl.titleHi
              : tpl.titleEn;
          const locked = tpl.isPremium && !isPremium;
          return (
            <div key={tpl.id} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{tpl.testType}</span>
                  {tpl.testType === 'Important Questions Test' && (
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  )}
                  {locked && <Lock className="w-3.5 h-3.5 text-amber-600" />}
                </div>
                <h3 className="mt-2 text-base font-bold text-[#0F172A]">{title}</h3>
                <p className="mt-2 text-xs font-mono tabular-nums text-slate-500">
                  {tpl.questionCount} Q · {tpl.durationMins} min · +{tpl.marksCorrect}/−{tpl.marksWrong}
                </p>
              </div>
              <button
                type="button"
                disabled={activeQuestions.length === 0}
                onClick={() => prepareTemplate(tpl)}
                className={`mt-5 w-full py-2.5 px-4 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                  locked
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'bg-[#0F172A] text-white hover:bg-[#16243B]'
                }`}
              >
                {locked ? 'Premium Only · View Plans' : 'Start Test'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-[#0F172A]">My Completed Test History ({attempts.length})</h2>
        </div>
        {attempts.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">{t.noDataYet}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3 font-medium">Test</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium text-right">Marks</th>
                  <th className="px-5 py-3 font-medium text-right">Correct / Wrong</th>
                  <th className="px-5 py-3 font-medium text-right">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {attempts.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3">
                      <p className="font-medium text-[#0F172A]">{a.testTitle}</p>
                      <p className="text-slate-500">{a.testType}</p>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{formatFirestoreDate(a.createdAt)}</td>
                    <td className="px-5 py-3 text-right font-mono font-semibold tabular-nums text-[#0F172A]">
                      {a.totalMarks} / {a.maxMarks}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums">
                      <span className="text-emerald-700">{a.correct}</span> /{' '}
                      <span className="text-rose-700">{a.incorrect}</span>
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-semibold tabular-nums text-emerald-700">
                      {a.accuracy}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
