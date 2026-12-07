import React, { useMemo, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { Bookmark, CheckCircle2, RotateCcw, Star, XCircle } from 'lucide-react';
import { subjectLabel, TRANSLATIONS } from '../../i18n/translations';
import { db, handleFirestoreError } from '../../lib/firebase';
import {
  OperationType,
  type CorrectOption,
  type Language,
  type PlatformSettings,
  type Question,
  type StudentAnswer,
  type StudentBookmark,
  type SubjectName,
  type UserProfile,
} from '../../types';
import { getExplanationText, getOptionText, getQuestionText } from '../../utils/questionLocalization';

export type PracticeMode =
  | 'all'
  | 'important'
  | 'ncert'
  | 'additional'
  | 'incorrect'
  | 'bookmarked';

interface Props {
  lang: Language;
  profile: UserProfile;
  settings: PlatformSettings;
  questions: Question[];
  answers: StudentAnswer[];
  bookmarks: StudentBookmark[];
  initialMode?: PracticeMode;
  initialSubject?: 'All' | SubjectName;
  initialChapter?: string;
  onDataChanged: () => Promise<void>;
  onStartImportantTest?: (questions: Question[]) => void;
  onOpenPlans: () => void;
}

export const PracticeEngineView: React.FC<Props> = ({
  lang,
  profile,
  settings,
  questions,
  answers,
  bookmarks,
  initialMode = 'all',
  initialSubject = 'All',
  initialChapter = 'All',
  onDataChanged,
  onStartImportantTest,
  onOpenPlans,
}) => {
  const t = TRANSLATIONS[lang];
  const isPremium = profile.membershipPlan !== 'FREE' || profile.role !== 'student';

  const [mode, setMode] = useState<PracticeMode>(initialMode);
  const [subject, setSubject] = useState<'All' | SubjectName>(initialSubject);
  const [chapter, setChapter] = useState<string>(initialChapter);
  const [difficulty, setDifficulty] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, CorrectOption>>({});
  const [busyBookmark, setBusyBookmark] = useState(false);

  const bookmarkByQ = useMemo(() => {
    const map = new Map<string, StudentBookmark>();
    bookmarks.forEach((b) => map.set(b.questionId, b));
    return map;
  }, [bookmarks]);

  const incorrectSet = useMemo(() => {
    const latest = new Map<string, boolean>();
    answers.forEach((a) => {
      if (!latest.has(a.questionId)) latest.set(a.questionId, a.isCorrect);
    });
    const set = new Set<string>();
    latest.forEach((ok, qId) => {
      if (!ok) set.add(qId);
    });
    return set;
  }, [answers]);

  const todayAttemptsCount = useMemo(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    return answers.filter((a) => {
      if (!a.createdAt) return false;
      const d =
        a.createdAt instanceof Date
          ? a.createdAt
          : typeof a.createdAt === 'object' && 'toDate' in a.createdAt
          ? a.createdAt.toDate()
          : null;
      return d ? d.toISOString().slice(0, 10) === todayStr : false;
    }).length;
  }, [answers]);

  const chaptersList = useMemo(() => {
    const set = new Set<string>();
    questions.forEach((q) => {
      if (subject === 'All' || q.subject === subject) set.add(q.chapter);
    });
    return Array.from(set).sort();
  }, [questions, subject]);

  const pool = useMemo(() => {
    const seen = new Set<string>();
    return questions.filter((q) => {
      if (!q.isActive || q.isArchived) return false;
      if (seen.has(q.id)) return false;
      if (subject !== 'All' && q.subject !== subject) return false;
      if (chapter !== 'All' && q.chapter !== chapter) return false;
      if (difficulty !== 'All' && q.difficulty !== difficulty) return false;
      if (mode === 'important' && !q.isImportant) return false;
      if (mode === 'ncert' && q.source !== 'NCERT') return false;
      if (mode === 'additional' && q.source !== 'Additional') return false;
      if (mode === 'incorrect' && !incorrectSet.has(q.id)) return false;
      if (mode === 'bookmarked' && !bookmarkByQ.has(q.id)) return false;
      seen.add(q.id);
      return true;
    });
  }, [questions, subject, chapter, difficulty, mode, incorrectSet, bookmarkByQ]);

  const safeIdx = Math.min(currentIndex, Math.max(0, pool.length - 1));
  const currentQ = pool[safeIdx];
  const dailyLimitReached = !isPremium && todayAttemptsCount >= settings.freeDailyMcqLimit;

  const handleSelectOption = async (opt: CorrectOption) => {
    if (!currentQ || selectedMap[currentQ.id] || dailyLimitReached) return;
    setSelectedMap((prev) => ({ ...prev, [currentQ.id]: opt }));
    const isCorrect = opt === currentQ.correctAnswer;
    try {
      await addDoc(collection(db, 'student_answers'), {
        userId: profile.uid,
        questionId: currentQ.id,
        subject: currentQ.subject,
        chapter: currentQ.chapter.slice(0, 140),
        topic: currentQ.topic.slice(0, 140),
        selectedOption: opt,
        isCorrect,
        createdAt: serverTimestamp(),
      });
      await onDataChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'student_answers');
    }
  };

  const handleToggleBookmark = async (q: Question) => {
    if (busyBookmark) return;
    setBusyBookmark(true);
    const existing = bookmarkByQ.get(q.id);
    try {
      if (existing) {
        await deleteDoc(doc(db, 'student_bookmarks', existing.id));
      } else {
        await addDoc(collection(db, 'student_bookmarks'), {
          userId: profile.uid,
          questionId: q.id,
          subject: q.subject,
          chapter: q.chapter.slice(0, 140),
          createdAt: serverTimestamp(),
        });
      }
      await onDataChanged();
    } catch (err) {
      handleFirestoreError(
        err,
        existing ? OperationType.DELETE : OperationType.CREATE,
        'student_bookmarks'
      );
    } finally {
      setBusyBookmark(false);
    }
  };

  const sessionCorrect = Object.entries(selectedMap).filter(([id, opt]) => {
    const q = questions.find((item) => item.id === id);
    return q && q.correctAnswer === opt;
  }).length;
  const sessionAnswered = Object.keys(selectedMap).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            {mode === 'important' ? 'My Important Questions' : t.practice}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {mode === 'important'
              ? 'Official high-yield questions marked IMPORTANT by administrators. Personal bookmarks stay separate.'
              : 'Instant answer verification, trilingual explanations, and personal progress tracking.'}
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-600">
          {!isPremium && (
            <span>
              Daily: {todayAttemptsCount}/{settings.freeDailyMcqLimit}
            </span>
          )}
          {mode === 'important' && onStartImportantTest && pool.length > 0 && (
            <button
              type="button"
              onClick={() => onStartImportantTest(pool)}
              className="font-sans px-3.5 py-2 rounded-lg bg-[#059669] text-white font-semibold hover:bg-[#047857] cursor-pointer"
            >
              Start Important Revision Test ({pool.length} Q)
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 overflow-x-auto p-1 bg-slate-200/70 rounded-lg w-fit max-w-full">
        {(
          [
            ['all', 'All MCQs'],
            ['important', 'Official Important'],
            ['ncert', 'NCERT'],
            ['additional', 'Additional NEET'],
            ['incorrect', `Incorrect (${incorrectSet.size})`],
            ['bookmarked', `Bookmarked (${bookmarks.length})`],
          ] as [PracticeMode, string][]
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setCurrentIndex(0);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === m ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white border border-slate-200 rounded-xl p-4">
        <select
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value as 'All' | SubjectName);
            setChapter('All');
            setCurrentIndex(0);
          }}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
        >
          <option value="All">{t.allSubjects}</option>
          <option value="Physics">{t.physics}</option>
          <option value="Chemistry">{t.chemistry}</option>
          <option value="Biology">{t.biology}</option>
        </select>

        <select
          value={chapter}
          onChange={(e) => {
            setChapter(e.target.value);
            setCurrentIndex(0);
          }}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 sm:col-span-2"
        >
          <option value="All">All Chapters</option>
          {chaptersList.map((ch) => (
            <option key={ch} value={ch}>{ch}</option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => {
            setDifficulty(e.target.value as 'All' | 'Easy' | 'Medium' | 'Hard');
            setCurrentIndex(0);
          }}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
        >
          <option value="All">All Difficulty</option>
          <option value="Easy">{t.easy}</option>
          <option value="Medium">{t.medium}</option>
          <option value="Hard">{t.hard}</option>
        </select>
      </div>

      {dailyLimitReached && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-amber-900">
            You have reached today&apos;s Free Plan limit of {settings.freeDailyMcqLimit} MCQs. Upgrade to Premium for unlimited daily practice.
          </p>
          <button
            type="button"
            onClick={onOpenPlans}
            className="px-3 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs font-medium cursor-pointer"
          >
            View Plans
          </button>
        </div>
      )}

      {pool.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <p className="text-sm font-medium text-slate-700">No questions match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setMode('all');
              setSubject('All');
              setChapter('All');
              setDifficulty('All');
              setCurrentIndex(0);
            }}
            className="mt-4 px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                Q{safeIdx + 1} / {pool.length}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{currentQ.questionCode}</span>
              <span aria-hidden="true">·</span>
              <span>{subjectLabel(currentQ.subject, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQ.chapter}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQ.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQ.source}</span>
              {currentQ.isImportant && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    {t.important}
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleToggleBookmark(currentQ)}
              disabled={busyBookmark}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                bookmarkByQ.has(currentQ.id)
                  ? 'border-[#059669] text-[#047857] bg-emerald-50'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${bookmarkByQ.has(currentQ.id) ? 'fill-emerald-600 text-emerald-600' : ''}`}
              />
              <span>{bookmarkByQ.has(currentQ.id) ? t.bookmarked : t.bookmark}</span>
            </button>
          </div>

          <p className="mt-6 text-base sm:text-lg font-medium text-[#0F172A] leading-relaxed whitespace-pre-line">
            {getQuestionText(currentQ, lang)}
          </p>

          {currentQ.imageUrl && (
            <img
              src={currentQ.imageUrl}
              alt={`Diagram for ${currentQ.questionCode}`}
              referrerPolicy="no-referrer"
              className="mt-4 max-h-60 rounded-lg border border-slate-200 object-contain"
            />
          )}

          <div className="mt-6 space-y-3">
            {(['A', 'B', 'C', 'D'] as CorrectOption[]).map((opt) => {
              const chosen = selectedMap[currentQ.id];
              const revealed = Boolean(chosen);
              const isCorrectOpt = opt === currentQ.correctAnswer;
              const isChosen = opt === chosen;

              let style = 'border-slate-200 bg-white hover:border-slate-400 text-slate-800';
              if (revealed) {
                if (isCorrectOpt) style = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                else if (isChosen) style = 'border-rose-500 bg-rose-50 text-rose-950';
                else style = 'border-slate-200 bg-slate-50/50 text-slate-500';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={revealed || dailyLimitReached}
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${style}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold w-6 h-6 rounded-md border border-current/25 flex items-center justify-center shrink-0 mt-0.5">
                      {opt}
                    </span>
                    <span className="text-sm leading-relaxed">{getOptionText(currentQ, opt, lang)}</span>
                  </div>
                  {revealed && isCorrectOpt && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      {t.correct}
                    </span>
                  )}
                  {revealed && isChosen && !isCorrectOpt && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                      <XCircle className="w-4 h-4" />
                      {t.incorrect}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedMap[currentQ.id] && (
            <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-5">
              <p className="text-xs font-semibold text-[#0F172A] mb-1">
                {t.explanation} · Correct Option: {currentQ.correctAnswer}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {getExplanationText(currentQ, lang)}
              </p>
            </div>
          )}

          <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-500">
              <span>
                Session: {sessionCorrect}/{sessionAnswered} correct
              </span>
              {sessionAnswered > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedMap({})}
                  className="inline-flex items-center gap-1 font-sans text-slate-600 hover:text-[#0F172A] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                {t.previous}
              </button>
              <button
                type="button"
                disabled={safeIdx >= pool.length - 1}
                onClick={() => setCurrentIndex((i) => Math.min(pool.length - 1, i + 1))}
                className="px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-semibold hover:bg-[#16243B] disabled:opacity-40 cursor-pointer"
              >
                Next Question
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
