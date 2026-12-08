import React, { useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Plus,
  Shield,
  Star,
  Settings,
  Timer,
  Trophy,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { INDIAN_STATES, SYLLABUS_CHAPTERS } from '../../data/syllabus';
import { LANGUAGE_LABELS, subjectLabel, TRANSLATIONS } from '../../i18n/translations';
import { db, formatFirestoreDate, handleFirestoreError } from '../../lib/firebase';
import {
  OperationType,
  type Announcement,
  type CurrentClass,
  type Language,
  type PlatformSettings,
  type Question,
  type StudentAnswer,
  type StudentBookmark,
  type StudentNote,
  type StudyMaterialDoc,
  type StudyPlan,
  type SubjectName,
  type SyllabusItemDoc,
  type TestAttempt,
  type TestTemplate,
  type UserProfile,
} from '../../types';
import { PWAInstallButton } from '../PWAComponents';
import { UpiPaymentCard } from '../UpiPaymentCard';
import { CBTExamEngine, type ActiveExam } from './CBTExamEngine';
import { PracticeEngineView, type PracticeMode } from './PracticeEngineView';
import { StudentSyllabusView } from './StudentSyllabusView';
import { StudyMaterialView } from './StudyMaterialView';

export type StudentTab =
  | 'overview'
  | 'study'
  | 'syllabus'
  | 'practice'
  | 'important'
  | 'tests'
  | 'analytics'
  | 'announcements'
  | 'planner'
  | 'plans'
  | 'profile';

interface Props {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  profile: UserProfile;
  settings: PlatformSettings;
  questions: Question[];
  templates: TestTemplate[];
  attempts: TestAttempt[];
  answers: StudentAnswer[];
  bookmarks: StudentBookmark[];
  notes: StudentNote[];
  studyPlans: StudyPlan[];
  announcements: Announcement[];
  studyMaterials: StudyMaterialDoc[];
  syllabusItems: SyllabusItemDoc[];
  onRefreshStudentData: () => Promise<void>;
  onRefreshProfile: () => Promise<void>;
  onSwitchToAdmin?: () => void;
  onLogout: () => Promise<void>;
}

const SUBJECTS: SubjectName[] = ['Physics', 'Chemistry', 'Biology'];
const CLASS_OPTIONS: CurrentClass[] = ['Class 11', 'Class 12', 'Class 12 Passed', 'NEET Dropper'];

function pickAnnouncementText(
  item: Announcement,
  lang: Language
): { title: string; body: string } {
  if (lang === 'mr') {
    return { title: item.titleMr || item.titleEn, body: item.bodyMr || item.bodyEn };
  }
  if (lang === 'hi') {
    return { title: item.titleHi || item.titleEn, body: item.bodyHi || item.bodyEn };
  }
  return { title: item.titleEn, body: item.bodyEn };
}

export const StudentDashboardShell: React.FC<Props> = ({
  lang,
  onChangeLang,
  profile,
  settings,
  questions,
  templates,
  attempts,
  answers,
  bookmarks,
  notes,
  studyPlans,
  announcements,
  studyMaterials,
  syllabusItems,
  onRefreshStudentData,
  onRefreshProfile,
  onSwitchToAdmin,
  onLogout,
}) => {
  const t = TRANSLATIONS[lang];
  const isAdmin = profile.role === 'super_admin' || profile.role === 'content_admin';
  const isPremium = profile.membershipPlan !== 'FREE' || isAdmin;

  const [activeTab, setActiveTab] = useState<StudentTab>(() => {
    const saved = localStorage.getItem('neet_student_active_tab') as StudentTab;
    const validTabs: StudentTab[] = ['overview', 'study', 'practice', 'important', 'tests', 'analytics', 'planner', 'plans', 'profile'];
    return validTabs.includes(saved) ? saved : 'overview';
  });

  React.useEffect(() => {
    localStorage.setItem('neet_student_active_tab', activeTab);
  }, [activeTab]);

  const [practiceSubject, setPracticeSubject] = useState<'All' | SubjectName>('All');
  const [practiceChapter, setPracticeChapter] = useState<string>('All');
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('all');
  const [practiceKey, setPracticeKey] = useState(0);
  const [pendingQuickExam, setPendingQuickExam] = useState<ActiveExam | null>(null);

  // Study time logging state
  const [loggingTime, setLoggingTime] = useState(false);

  // Planner form state
  const [planScopeFilter, setPlanScopeFilter] = useState<'all' | 'daily' | 'weekly' | 'monthly'>('all');
  const [planTitle, setPlanTitle] = useState('');
  const [planSubject, setPlanSubject] = useState<StudyPlan['subject']>('Physics');
  const [planChapter, setPlanChapter] = useState('');
  const [planScope, setPlanScope] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [planDate, setPlanDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [planMins, setPlanMins] = useState(60);
  const [savingPlan, setSavingPlan] = useState(false);

  // Profile form state
  const [editName, setEditName] = useState(profile.fullName);
  const [editMobile, setEditMobile] = useState(profile.mobile);
  const [editState, setEditState] = useState(profile.state);
  const [editCity, setEditCity] = useState(profile.city);
  const [editClass, setEditClass] = useState<CurrentClass>(profile.currentClass);
  const [editYear, setEditYear] = useState(profile.neetYear);
  const [editTarget, setEditTarget] = useState(profile.dailyStudyTargetMins);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSavedMsg, setProfileSavedMsg] = useState<string | null>(null);

  // Derived analytics (strictly this student's own answers & attempts)
  const stats = useMemo(() => {
    const totalAttempted = answers.length;
    const totalCorrect = answers.filter((a) => a.isCorrect).length;
    const totalIncorrect = totalAttempted - totalCorrect;
    const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

    const bySubject = SUBJECTS.map((subj) => {
      const list = answers.filter((a) => a.subject === subj);
      const corr = list.filter((a) => a.isCorrect).length;
      const inc = list.length - corr;
      const acc = list.length > 0 ? Math.round((corr / list.length) * 100) : 0;
      const chaptersTotal = SYLLABUS_CHAPTERS.filter((c) => c.subject === subj).length;
      const practicedChapters = new Set(list.map((a) => a.chapter)).size;
      return {
        subject: subj,
        label: subjectLabel(subj, lang),
        attempted: list.length,
        correct: corr,
        incorrect: inc,
        accuracy: acc,
        chaptersTotal,
        practicedChapters,
      };
    });

    const chapterMap = new Map<
      string,
      { subject: SubjectName; chapter: string; attempted: number; correct: number; incorrect: number }
    >();
    for (const a of answers) {
      const key = `${a.subject}::${a.chapter}`;
      const existing = chapterMap.get(key) || {
        subject: a.subject,
        chapter: a.chapter,
        attempted: 0,
        correct: 0,
        incorrect: 0,
      };
      existing.attempted += 1;
      if (a.isCorrect) existing.correct += 1;
      else existing.incorrect += 1;
      chapterMap.set(key, existing);
    }

    const chapterRows = Array.from(chapterMap.values())
      .map((row) => ({
        ...row,
        accuracy: row.attempted > 0 ? Math.round((row.correct / row.attempted) * 100) : 0,
      }))
      .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);

    const strongestSubject = [...bySubject]
      .filter((s) => s.attempted >= 1)
      .sort((a, b) => b.accuracy - a.accuracy)[0];
    const weakestChapter = chapterRows.find((c) => c.accuracy < 75) || chapterRows[0];

    const importantCount = questions.filter((q) => q.isImportant && q.isActive && !q.isArchived).length;
    const totalTestSecs = attempts.reduce((sum, a) => sum + (a.timeSpentSecs || 0), 0);
    const totalTestQ = attempts.reduce((sum, a) => sum + (a.attempted || 0), 0);
    const avgSecPerQ = totalTestQ > 0 ? Math.round(totalTestSecs / totalTestQ) : 0;

    return {
      totalAttempted,
      totalCorrect,
      totalIncorrect,
      accuracy,
      bySubject,
      chapterRows,
      strongestSubject,
      weakestChapter,
      importantCount,
      avgSecPerQ,
    };
  }, [answers, attempts, questions, lang]);

  const testTrendData = useMemo(() => {
    return [...attempts]
      .slice(0, 12)
      .reverse()
      .map((a, idx) => ({
        name: `T${idx + 1}`,
        title: a.testTitle,
        accuracy: a.accuracy,
        scorePct: a.maxMarks > 0 ? Math.max(0, Math.round((a.totalMarks / a.maxMarks) * 100)) : 0,
        marks: a.totalMarks,
      }));
  }, [attempts]);

  const studyTargetPct = useMemo(() => {
    if (!profile.dailyStudyTargetMins) return 0;
    return Math.min(100, Math.round((profile.todayStudyMins / profile.dailyStudyTargetMins) * 100));
  }, [profile.dailyStudyTargetMins, profile.todayStudyMins]);

  const activeAnnouncements = useMemo(
    () => announcements.filter((a) => a.isActive).slice(0, 3),
    [announcements]
  );

  const handleLogStudyTime = async (deltaMins: number) => {
    if (loggingTime) return;
    setLoggingTime(true);
    try {
      const nextMins = Math.min(1440, Math.max(0, (profile.todayStudyMins || 0) + deltaMins));
      await updateDoc(doc(db, 'users', profile.uid), {
        todayStudyMins: nextMins,
        updatedAt: serverTimestamp(),
      });
      await onRefreshProfile();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${profile.uid}`);
    } finally {
      setLoggingTime(false);
    }
  };

  const openPracticeWith = (
    mode: PracticeMode,
    subject: 'All' | SubjectName = 'All',
    chapter = 'All'
  ) => {
    setPracticeMode(mode);
    setPracticeSubject(subject);
    setPracticeChapter(chapter);
    setPracticeKey((k) => k + 1);
    setActiveTab(mode === 'important' ? 'important' : 'practice');
  };

  const handleStartChapterTest = (subject: SubjectName, chapter: string) => {
    const pool = questions.filter(
      (q) => q.isActive && !q.isArchived && q.subject === subject && q.chapter === chapter
    );
    const selected =
      pool.length > 0
        ? pool
        : questions.filter((q) => q.isActive && !q.isArchived && q.subject === subject).slice(0, 10);

    setPendingQuickExam({
      testId: `chapter-${subject}-${chapter}`.slice(0, 80),
      title: `${chapter} — Chapter Test`,
      testType: 'Chapter Test',
      subject,
      durationMins: Math.max(10, selected.length * 2),
      marksCorrect: settings.defaultMarksCorrect,
      marksWrong: settings.defaultMarksWrong,
      questions: selected,
    });
    setActiveTab('tests');
  };

  const handleStartImportantTest = (impQuestions: Question[]) => {
    if (impQuestions.length === 0) return;
    setPendingQuickExam({
      testId: `important-revision-${Date.now()}`,
      title:
        lang === 'mr'
          ? 'महत्त्वाचे प्रश्न उजळणी चाचणी'
          : lang === 'hi'
          ? 'महत्वपूर्ण प्रश्न पुनरीक्षण परीक्षा'
          : 'Important Questions Revision Test',
      testType: 'Important Questions Test',
      subject: 'All',
      durationMins: Math.max(10, impQuestions.length * 2),
      marksCorrect: settings.defaultMarksCorrect,
      marksWrong: settings.defaultMarksWrong,
      questions: impQuestions.slice(0, 45),
    });
    setActiveTab('tests');
  };

  const handleAddStudyPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!planTitle.trim() || savingPlan) return;
    setSavingPlan(true);
    try {
      const payload: Record<string, unknown> = {
        userId: profile.uid,
        title: planTitle.trim().slice(0, 180),
        subject: planSubject,
        planScope,
        targetDate: planDate.slice(0, 24),
        targetMins: Math.min(720, Math.max(5, Number(planMins) || 60)),
        completedMins: 0,
        isCompleted: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (planChapter.trim()) {
        payload.chapter = planChapter.trim().slice(0, 140);
      }
      await addDoc(collection(db, 'study_plans'), payload);
      setPlanTitle('');
      setPlanChapter('');
      await onRefreshStudentData();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'study_plans');
    } finally {
      setSavingPlan(false);
    }
  };

  const handleTogglePlanComplete = async (plan: StudyPlan) => {
    try {
      const nextDone = !plan.isCompleted;
      await updateDoc(doc(db, 'study_plans', plan.id), {
        isCompleted: nextDone,
        completedMins: nextDone ? plan.targetMins : 0,
        updatedAt: serverTimestamp(),
      });
      await onRefreshStudentData();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `study_plans/${plan.id}`);
    }
  };

  const handleDeletePlan = async (planId: string) => {
    try {
      await deleteDoc(doc(db, 'study_plans', planId));
      await onRefreshStudentData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `study_plans/${planId}`);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editName.trim().length < 2 || savingProfile) return;
    setSavingProfile(true);
    setProfileSavedMsg(null);
    try {
      await updateDoc(doc(db, 'users', profile.uid), {
        fullName: editName.trim().slice(0, 120),
        mobile: editMobile.trim().slice(0, 20),
        state: editState.trim().slice(0, 80),
        city: editCity.trim().slice(0, 80),
        currentClass: editClass,
        neetYear: Math.min(2035, Math.max(2024, Number(editYear) || 2026)),
        preferredLanguage: lang,
        dailyStudyTargetMins: Math.min(960, Math.max(15, Number(editTarget) || 180)),
        updatedAt: serverTimestamp(),
      });
      await onRefreshProfile();
      setProfileSavedMsg(
        lang === 'mr'
          ? 'प्रोफाइल जतन झाले.'
          : lang === 'hi'
          ? 'प्रोफ़ाइल सहेजी गई।'
          : 'Profile updated successfully.'
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${profile.uid}`);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLanguageChange = async (nextLang: Language) => {
    onChangeLang(nextLang);
    try {
      await updateDoc(doc(db, 'users', profile.uid), {
        preferredLanguage: nextLang,
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Non-blocking language preference sync
    }
  };

  const filteredPlans = useMemo(() => {
    if (planScopeFilter === 'all') return studyPlans;
    return studyPlans.filter((p) => p.planScope === planScopeFilter);
  }, [studyPlans, planScopeFilter]);

  const navItems: { id: StudentTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'study', label: 'Learn', icon: BookOpen },
    { id: 'syllabus', label: 'Syllabus', icon: ClipboardList },
    { id: 'practice', label: 'Practice', icon: ClipboardList },
    { id: 'tests', label: 'Tests', icon: Timer },
    { id: 'analytics', label: 'Results', icon: BarChart3 },
    { id: 'important', label: 'Bookmarks', icon: Star },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'planner', label: 'Achievements', icon: Trophy },
    { id: 'profile', label: 'Profile', icon: UserIcon },
    { id: 'plans', label: 'Settings', icon: Settings },
  ];

  const mobileNavItems = navItems.slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-[#091220] text-slate-200 shrink-0 sticky top-0 h-screen border-r border-white/10">
        <div className="px-5 h-16 flex items-center gap-2.5 border-b border-white/10">
          <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
            <rect width="28" height="28" rx="7" fill="#059669" />
            <path d="M9 19V9l10 10V9" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-base font-bold tracking-tight text-white whitespace-nowrap truncate">
            {t.brandShort}
          </span>
        </div>

        <div className="px-5 py-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={profile.fullName}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-lg object-cover bg-slate-800 shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white font-semibold flex items-center justify-center shrink-0">
                {profile.fullName.slice(0, 1).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{profile.fullName}</p>
              <p className="text-xs text-slate-400 font-mono tabular-nums truncate">
                {profile.studentId} · {profile.membershipPlan}
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'important') {
                    openPracticeWith('important', 'All', 'All');
                  } else if (item.id === 'practice') {
                    openPracticeWith('all', 'All', 'All');
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800 space-y-2">
          <div className="p-3 bg-slate-900/90 rounded-lg text-center space-y-0.5 mb-2 border border-white/5">
            <p className="text-[11px] font-bold text-emerald-400">Dream Big... Crack NEET...!</p>
            <p className="text-[9px] text-slate-400">NEET Smart Learning System</p>
          </div>
          {isAdmin && onSwitchToAdmin && (
            <button
              type="button"
              onClick={onSwitchToAdmin}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 text-emerald-300 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <Shield className="w-4 h-4 shrink-0" />
              <span className="truncate">{t.switchToAdmin}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Single-Row Workspace Header */}
        <header className="sticky top-0 z-20 bg-white/92 backdrop-blur-md border-b border-slate-200 h-14 px-4 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="lg:hidden text-sm font-bold text-[#0F172A] whitespace-nowrap">
              {t.brandShort}
            </span>
            <h1 className="hidden lg:block text-sm font-semibold text-slate-900 truncate">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className="flex items-center bg-slate-100 rounded-lg p-0.5"
              role="group"
              aria-label="Language selector"
            >
              {(['en', 'mr', 'hi'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLanguageChange(code)}
                  className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    lang === code
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {code === 'en' ? 'EN' : code === 'mr' ? 'मरा' : 'हिं'}
                </button>
              ))}
            </div>

            <div className="hidden sm:block">
              <PWAInstallButton lang={lang} compact />
            </div>

            {isAdmin && onSwitchToAdmin && (
              <button
                type="button"
                onClick={onSwitchToAdmin}
                className="lg:hidden px-2.5 py-1.5 text-xs font-medium rounded-lg bg-[#0F172A] text-white whitespace-nowrap cursor-pointer"
              >
                Admin
              </button>
            )}

            <button
              type="button"
              onClick={onLogout}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
              aria-label={t.logout}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Secondary Mobile Horizontal Nav for extra tabs */}
        <div className="lg:hidden bg-white border-b border-slate-200 px-3 py-1.5 flex items-center gap-2 overflow-x-auto">
          {navItems.slice(5).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 pb-20 lg:pb-10">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Welcome Header Card */}
              <section className="banner-navy-surface text-white rounded-2xl p-6 lg:p-8 border border-[#1E3A5F] shadow-lg shadow-slate-900/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="space-y-2">
                  <p className="text-xs text-slate-300 font-medium">
                    {t.studentId}: <span className="font-mono tabular-nums text-white">{profile.studentId}</span>
                    {' · '}
                    {t.neetYear}: <span className="tabular-nums text-white">{profile.neetYear}</span>
                    {' · '}
                    {profile.currentClass}
                  </p>
                  <h2 className="text-2xl lg:text-3xl font-bold tracking-tight">
                    {t.welcomeBack}, {profile.fullName}
                  </h2>
                  <p className="text-sm text-slate-300">
                    {t.admissionStatus}: <span className="text-emerald-400 font-semibold">{profile.admissionStatus}</span>
                    {' · '}
                    {t.membershipPlan}: <span className="text-white font-semibold">{profile.membershipPlan}</span>
                    {' · '}
                    {t.preferredLanguage}: <span className="text-white">{LANGUAGE_LABELS[lang]}</span>
                  </p>
                </div>

                {/* Daily Study Target Tracker */}
                <div className="bg-slate-800/80 rounded-xl p-4 lg:w-80 shrink-0 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300">{t.todayStudyTime}</span>
                    <span className="font-mono tabular-nums text-white font-semibold">
                      {profile.todayStudyMins} / {profile.dailyStudyTargetMins} min ({studyTargetPct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-200"
                      style={{ width: `${studyTargetPct}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    {[15, 30, 60].map((m) => (
                      <button
                        key={m}
                        type="button"
                        disabled={loggingTime}
                        onClick={() => handleLogStudyTime(m)}
                        className="flex-1 py-1.5 text-xs font-medium bg-slate-700 hover:bg-emerald-600 text-white rounded-md transition-colors tabular-nums cursor-pointer disabled:opacity-50"
                      >
                        +{m}m
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Announcements */}
              {activeAnnouncements.length > 0 && (
                <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Megaphone className="w-4 h-4 text-emerald-600" />
                    <span>{t.announcements}</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {activeAnnouncements.map((item) => {
                      const localized = pickAnnouncementText(item, lang);
                      return (
                        <div key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                          <div className="flex items-baseline justify-between gap-4">
                            <p className="text-sm font-medium text-slate-900">{localized.title}</p>
                            <span className="text-xs text-slate-500 whitespace-nowrap tabular-nums">
                              {formatFirestoreDate(item.createdAt)}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600 leading-relaxed">{localized.body}</p>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 4-Column KPI Strip */}
              <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500 font-medium">{t.attempted}</p>
                  <p className="mt-2 text-3xl font-bold text-[#0F172A] tabular-nums">
                    {stats.totalAttempted}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {attempts.length} {lang === 'mr' ? 'चाचण्या पूर्ण' : lang === 'hi' ? 'परीक्षाएँ पूर्ण' : 'tests submitted'}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500 font-medium">{t.correct}</p>
                  <p className="mt-2 text-3xl font-bold text-emerald-700 tabular-nums">
                    {stats.totalCorrect}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {bookmarks.length} {t.bookmarked.toLowerCase()}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500 font-medium">{t.incorrect}</p>
                  <p className="mt-2 text-3xl font-bold text-rose-700 tabular-nums">
                    {stats.totalIncorrect}
                  </p>
                  <button
                    type="button"
                    onClick={() => openPracticeWith('incorrect', 'All', 'All')}
                    className="mt-1 text-xs font-medium text-[#0F172A] underline underline-offset-2 hover:text-emerald-700 cursor-pointer"
                  >
                    {lang === 'mr' ? 'चुकलेले प्रश्न सोडवा' : lang === 'hi' ? 'गलत प्रश्न अभ्यास करें' : 'Review incorrect'}
                  </button>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500 font-medium">{t.accuracy}</p>
                  <p className="mt-2 text-3xl font-bold text-[#0F172A] tabular-nums">
                    {stats.accuracy}%
                  </p>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {stats.importantCount} {t.important.toLowerCase()}
                  </p>
                </div>
              </section>

              {/* Subject-wise Performance + Recommendations */}
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-base font-semibold text-slate-900">
                      {lang === 'mr'
                        ? 'विषयनिहाय प्रगती'
                        : lang === 'hi'
                        ? 'विषयवार प्रदर्शन'
                        : 'Subject-wise Performance'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('analytics')}
                      className="text-xs font-medium text-emerald-700 hover:underline cursor-pointer"
                    >
                      {lang === 'mr' ? 'सविस्तर विश्लेषण' : lang === 'hi' ? 'विस्तृत विश्लेषण' : 'Full Analytics'}
                    </button>
                  </div>
                  <div className="space-y-4">
                    {stats.bySubject.map((s) => (
                      <div key={s.subject} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-slate-900">{s.label}</span>
                          <span className="text-xs text-slate-600 font-mono tabular-nums">
                            {s.correct}/{s.attempted} · {s.accuracy}% · {s.practicedChapters}/{s.chaptersTotal} ch.
                          </span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-200 ${
                              s.subject === 'Biology'
                                ? 'bg-emerald-600'
                                : s.subject === 'Physics'
                                ? 'bg-[#0F172A]'
                                : 'bg-sky-600'
                            }`}
                            style={{ width: `${s.accuracy}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openPracticeWith('important', 'All', 'All')}
                      className="px-4 py-2 text-xs font-medium rounded-lg bg-[#0F172A] text-white hover:bg-[#16243B] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.importantQuestions} ({stats.importantCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => openPracticeWith('bookmarked', 'All', 'All')}
                      className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.bookmarked} ({bookmarks.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('tests')}
                      className="px-4 py-2 text-xs font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.mockTests}
                    </button>
                  </div>
                </div>

                {/* Smart Revision Recommendations */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <h3 className="text-base font-semibold text-slate-900">{t.recommendations}</h3>
                    {stats.totalAttempted === 0 ? (
                      <p className="text-sm text-slate-600 leading-relaxed">{t.noDataYet}</p>
                    ) : (
                      <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                        {stats.strongestSubject && (
                          <p>
                            {lang === 'mr'
                              ? `तुमची ${stats.strongestSubject.label} मधील कामगिरी उत्तम आहे (${stats.strongestSubject.accuracy}% अचूकता).`
                              : lang === 'hi'
                              ? `आप ${stats.strongestSubject.label} में अच्छा प्रदर्शन कर रहे हैं (${stats.strongestSubject.accuracy}% सटीकता)।`
                              : `You are performing well in ${stats.strongestSubject.label} (${stats.strongestSubject.accuracy}% accuracy).`}
                          </p>
                        )}
                        {stats.weakestChapter && (
                          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                            <p className="text-xs font-medium text-slate-500">
                              {lang === 'mr' ? 'प्राधान्य उजळणी' : lang === 'hi' ? 'प्राथमिक पुनरीक्षण' : 'Priority Focus Area'}
                            </p>
                            <p className="text-sm font-semibold text-slate-900">
                              {subjectLabel(stats.weakestChapter.subject, lang)} — {stats.weakestChapter.chapter}
                            </p>
                            <p className="text-xs text-slate-600 tabular-nums">
                              {stats.weakestChapter.accuracy}% {t.accuracy.toLowerCase()} · {stats.weakestChapter.incorrect}{' '}
                              {t.incorrect.toLowerCase()}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                openPracticeWith('all', stats.weakestChapter!.subject, stats.weakestChapter!.chapter)
                              }
                              className="mt-1 text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
                            >
                              {t.startChapterPractice} →
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('study')}
                    className="w-full py-2 px-4 rounded-lg border border-slate-300 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    {t.studyMaterial}
                  </button>
                </div>
              </section>

              {/* Recent Test Results */}
              <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-base font-semibold text-slate-900">{t.recentTests}</h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('tests')}
                    className="text-xs font-medium text-emerald-700 hover:underline cursor-pointer"
                  >
                    {t.mockTests} →
                  </button>
                </div>
                {attempts.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4">{t.noDataYet}</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="border-b border-slate-200 text-xs text-slate-500">
                        <tr>
                          <th className="py-2.5 pr-4 font-medium">Test</th>
                          <th className="py-2.5 pr-4 font-medium">Type</th>
                          <th className="py-2.5 pr-4 font-medium text-right">Marks</th>
                          <th className="py-2.5 pr-4 font-medium text-right">{t.accuracy}</th>
                          <th className="py-2.5 font-medium text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {attempts.slice(0, 6).map((a) => (
                          <tr key={a.id}>
                            <td className="py-3 pr-4 font-medium text-slate-900">{a.testTitle}</td>
                            <td className="py-3 pr-4 text-xs text-slate-600">{a.testType}</td>
                            <td className="py-3 pr-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                              {a.totalMarks} / {a.maxMarks}
                            </td>
                            <td className="py-3 pr-4 text-right font-mono tabular-nums text-emerald-700">
                              {a.accuracy}%
                            </td>
                            <td className="py-3 text-right text-xs text-slate-500 tabular-nums whitespace-nowrap">
                              {formatFirestoreDate(a.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {/* UPI & QR Code Payment Card visible right on dashboard for Free students */}
              {!isPremium && (settings.upiId || settings.upiQrImageDataUrl) && (
                <section>
                  <UpiPaymentCard
                    lang={lang}
                    settings={settings}
                    studentId={profile.studentId}
                    compact
                  />
                </section>
              )}
            </div>
          )}

          {/* STUDY MATERIAL TAB */}
          {activeTab === 'study' && (
            <StudyMaterialView
              lang={lang}
              profile={profile}
              notes={notes}
              customMaterials={studyMaterials}
              onNotesChanged={onRefreshStudentData}
              onStartPractice={(subject, chapter) => openPracticeWith('all', subject, chapter)}
              onStartChapterTest={handleStartChapterTest}
              onOpenPlans={() => setActiveTab('plans')}
            />
          )}

          {/* SYLLABUS TAB */}
          {activeTab === 'syllabus' && (
            <StudentSyllabusView
              lang={lang}
              profile={profile}
              syllabusItems={syllabusItems}
              onOpenPlans={() => setActiveTab('plans')}
            />
          )}

          {/* PRACTICE & IMPORTANT QUESTIONS TABS */}
          {(activeTab === 'practice' || activeTab === 'important') && (
            <PracticeEngineView
              key={`${activeTab}-${practiceKey}`}
              lang={lang}
              profile={profile}
              settings={settings}
              questions={questions}
              answers={answers}
              bookmarks={bookmarks}
              initialMode={activeTab === 'important' ? 'important' : practiceMode}
              initialSubject={practiceSubject}
              initialChapter={practiceChapter}
              onDataChanged={onRefreshStudentData}
              onStartImportantTest={handleStartImportantTest}
              onOpenPlans={() => setActiveTab('plans')}
            />
          )}

          {/* ONLINE CBT TESTS TAB */}
          {activeTab === 'tests' && (
            <CBTExamEngine
              lang={lang}
              onChangeLang={handleLanguageChange}
              profile={profile}
              settings={settings}
              questions={questions}
              templates={templates}
              attempts={attempts}
              pendingQuickExam={pendingQuickExam}
              onClearPendingQuickExam={() => setPendingQuickExam(null)}
              onAttemptSaved={onRefreshStudentData}
              onOpenPlans={() => setActiveTab('plans')}
            />
          )}

          {/* ANALYTICS TAB */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">{t.attempted}</p>
                  <p className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900">{stats.totalAttempted}</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">{t.accuracy}</p>
                  <p className="mt-1.5 text-2xl font-bold tabular-nums text-emerald-700">{stats.accuracy}%</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Avg Speed / Question</p>
                  <p className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900">
                    {stats.avgSecPerQ > 0 ? `${stats.avgSecPerQ}s` : '—'}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Tests Completed</p>
                  <p className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900">{attempts.length}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <h3 className="text-base font-semibold text-slate-900 mb-4">Subject Accuracy (%)</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stats.bySubject}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#475569' }} />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#475569' }} />
                        <Tooltip />
                        <Bar dataKey="accuracy" name="Accuracy %" fill="#059669" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <h3 className="text-base font-semibold text-slate-900 mb-4">Test Improvement Trend</h3>
                  {testTrendData.length === 0 ? (
                    <div className="h-64 flex items-center justify-center text-sm text-slate-500">
                      {t.noDataYet}
                    </div>
                  ) : (
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={testTrendData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#475569' }} />
                          <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#475569' }} />
                          <Tooltip />
                          <Line
                            type="monotone"
                            dataKey="accuracy"
                            name="Accuracy %"
                            stroke="#0F172A"
                            strokeWidth={2}
                            dot={{ r: 4 }}
                          />
                          <Line
                            type="monotone"
                            dataKey="scorePct"
                            name="Score %"
                            stroke="#059669"
                            strokeWidth={2}
                            dot={{ r: 4 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </div>

              {/* Chapter-wise Strength & Weakness Table */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h3 className="text-base font-semibold text-slate-900">Chapter-wise Strength & Weakness</h3>
                {stats.chapterRows.length === 0 ? (
                  <p className="text-sm text-slate-500">{t.noDataYet}</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="border-b border-slate-200 text-xs text-slate-500">
                        <tr>
                          <th className="py-2.5 pr-4 font-medium">Chapter</th>
                          <th className="py-2.5 pr-4 font-medium">Subject</th>
                          <th className="py-2.5 pr-4 font-medium text-right">{t.attempted}</th>
                          <th className="py-2.5 pr-4 font-medium text-right">{t.correct}</th>
                          <th className="py-2.5 pr-4 font-medium text-right">{t.accuracy}</th>
                          <th className="py-2.5 pr-4 font-medium">Status</th>
                          <th className="py-2.5 font-medium text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {stats.chapterRows.map((row) => (
                          <tr key={`${row.subject}-${row.chapter}`}>
                            <td className="py-3 pr-4 font-medium text-slate-900">{row.chapter}</td>
                            <td className="py-3 pr-4 text-xs text-slate-600">{subjectLabel(row.subject, lang)}</td>
                            <td className="py-3 pr-4 text-right font-mono tabular-nums">{row.attempted}</td>
                            <td className="py-3 pr-4 text-right font-mono tabular-nums text-emerald-700">{row.correct}</td>
                            <td className="py-3 pr-4 text-right font-mono tabular-nums font-semibold">{row.accuracy}%</td>
                            <td className="py-3 pr-4 text-xs font-medium">
                              {row.accuracy >= 75 ? (
                                <span className="text-emerald-700">Strong</span>
                              ) : row.accuracy >= 50 ? (
                                <span className="text-amber-700">Needs Revision</span>
                              ) : (
                                <span className="text-rose-700">Weak Topic</span>
                              )}
                            </td>
                            <td className="py-3 text-right">
                              <button
                                type="button"
                                onClick={() => openPracticeWith('all', row.subject, row.chapter)}
                                className="text-xs font-medium text-[#0F172A] hover:text-emerald-700 underline cursor-pointer whitespace-nowrap"
                              >
                                Practice
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STUDY PLANNER TAB */}
          {activeTab === 'planner' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <form
                onSubmit={handleAddStudyPlan}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 h-fit"
              >
                <h3 className="text-base font-semibold text-slate-900">Add Study Task</h3>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Task Title</label>
                  <input
                    type="text"
                    required
                    maxLength={180}
                    value={planTitle}
                    onChange={(e) => setPlanTitle(e.target.value)}
                    placeholder="e.g., Revise Ohm's Law & 30 MCQs"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                    <select
                      value={planSubject}
                      onChange={(e) => setPlanSubject(e.target.value as StudyPlan['subject'])}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Biology">Biology</option>
                      <option value="Mock Test">Mock Test</option>
                      <option value="Revision">Revision</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Schedule</label>
                    <select
                      value={planScope}
                      onChange={(e) => setPlanScope(e.target.value as 'daily' | 'weekly' | 'monthly')}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Chapter (optional)</label>
                  <input
                    type="text"
                    maxLength={140}
                    value={planChapter}
                    onChange={(e) => setPlanChapter(e.target.value)}
                    placeholder="e.g., Current Electricity"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Target Date</label>
                    <input
                      type="date"
                      required
                      value={planDate}
                      onChange={(e) => setPlanDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Minutes</label>
                    <input
                      type="number"
                      min={5}
                      max={720}
                      required
                      value={planMins}
                      onChange={(e) => setPlanMins(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={savingPlan}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#0F172A] text-white text-sm font-medium rounded-lg hover:bg-[#16243B] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" />
                  <span>{savingPlan ? 'Saving...' : 'Add to Planner'}</span>
                </button>
              </form>

              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-slate-900">{t.studyPlanner}</h3>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {(['all', 'daily', 'weekly', 'monthly'] as const).map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setPlanScopeFilter(sc)}
                        className={`px-3 py-1 text-xs font-medium rounded-md capitalize cursor-pointer ${
                          planScopeFilter === sc
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredPlans.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    No study tasks scheduled yet. Add your first daily, weekly, or monthly goal.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {filteredPlans.map((plan) => (
                      <div key={plan.id} className="py-3.5 flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3 min-w-0">
                          <button
                            type="button"
                            onClick={() => handleTogglePlanComplete(plan)}
                            aria-label="Toggle completed"
                            className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                              plan.isCompleted
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'border-slate-300 bg-white hover:border-emerald-600'
                            }`}
                          >
                            {plan.isCompleted && <Check className="w-3.5 h-3.5" />}
                          </button>
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-medium ${
                                plan.isCompleted ? 'line-through text-slate-400' : 'text-slate-900'
                              }`}
                            >
                              {plan.title}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                              {plan.subject}
                              {plan.chapter ? ` · ${plan.chapter}` : ''}
                              {' · '}
                              <span className="capitalize">{plan.planScope}</span>
                              {' · '}
                              {plan.targetDate} · {plan.targetMins} min
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeletePlan(plan.id)}
                          aria-label="Delete task"
                          className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MEMBERSHIP PLANS TAB (NO FAKE PAYMENT SUCCESS) */}
          {activeTab === 'plans' && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500">{t.membershipPlan}</p>
                  <h3 className="text-xl font-bold text-[#0F172A] mt-0.5">
                    {isPremium ? `${profile.membershipPlan} — ${t.premiumPlan}` : t.freePlan}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {t.studentId}: <span className="font-mono tabular-nums">{profile.studentId}</span> · Free daily MCQ limit:{' '}
                    <span className="tabular-nums font-medium">{settings.freeDailyMcqLimit}</span>
                  </p>
                </div>
                <p className="text-xs text-slate-600 max-w-md">
                  Premium memberships are verified and activated server-side by the Super Admin after payment confirmation. Instant client-side upgrades are disabled for security.
                </p>
              </div>

              <UpiPaymentCard
                lang={lang}
                settings={settings}
                studentId={profile.studentId}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    id: 'FREE',
                    title: t.freePlan,
                    price: 0,
                    period: 'Included on approval',
                    features: [
                      'NCERT basic chapter notes',
                      `${settings.freeDailyMcqLimit} daily practice MCQs`,
                      'Selected chapter & mock tests',
                      'Basic analytics & study planner',
                    ],
                  },
                  {
                    id: 'MONTHLY',
                    title: 'Monthly Premium',
                    price: settings.monthlyPriceInr,
                    period: 'per month',
                    features: [
                      'Complete Class 11 & 12 material',
                      'Unlimited multilingual MCQs',
                      'Full-length NEET mock tests',
                      'Important Question revision tests',
                    ],
                  },
                  {
                    id: 'QUARTERLY',
                    title: 'Quarterly Premium',
                    price: settings.quarterlyPriceInr,
                    period: 'per 3 months',
                    features: [
                      'Everything in Monthly Premium',
                      'Weak-topic chapter analytics',
                      'Complete test history review',
                      'Personal notes & bookmarks',
                    ],
                  },
                  {
                    id: 'YEARLY',
                    title: 'Yearly Premium',
                    price: settings.yearlyPriceInr,
                    period: 'per year (best value)',
                    features: [
                      'Full NEET-UG cycle access',
                      'All mock series & revisions',
                      'English, Marathi & Hindi sync',
                      'Priority admission support',
                    ],
                  },
                ].map((plan) => {
                  const active = profile.membershipPlan === plan.id;
                  return (
                    <div
                      key={plan.id}
                      className={`bg-white rounded-xl p-6 flex flex-col justify-between border ${
                        active ? 'border-emerald-600 ring-1 ring-emerald-600' : 'border-slate-200'
                      }`}
                    >
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{plan.title}</p>
                          <p className="mt-2 text-3xl font-bold text-[#0F172A] tabular-nums">
                            ₹{plan.price.toLocaleString('en-IN')}
                          </p>
                          <p className="text-xs text-slate-500">{plan.period}</p>
                        </div>
                        <ul className="space-y-2 text-xs text-slate-600">
                          {plan.features.map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-center">
                        {active ? (
                          <span className="text-emerald-700">Current Active Plan</span>
                        ) : (
                          <span className="text-slate-500">
                            Contact Admin with ID {profile.studentId}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-5"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Student Profile</h3>
                <p className="text-xs text-slate-500 mt-1 tabular-nums">
                  {t.studentId}: {profile.studentId} · App ID: {profile.applicationId} · {profile.email}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    maxLength={20}
                    value={editMobile}
                    onChange={(e) => setEditMobile(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">State</label>
                  <select
                    value={editState}
                    onChange={(e) => setEditState(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    maxLength={80}
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Current Class</label>
                  <select
                    value={editClass}
                    onChange={(e) => setEditClass(e.target.value as CurrentClass)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    {CLASS_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">{t.neetYear}</label>
                  <input
                    type="number"
                    min={2024}
                    max={2035}
                    value={editYear}
                    onChange={(e) => setEditYear(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    {t.dailyTarget} (minutes)
                  </label>
                  <input
                    type="number"
                    min={15}
                    max={960}
                    value={editTarget}
                    onChange={(e) => setEditTarget(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              {profileSavedMsg && (
                <p className="text-xs font-medium text-emerald-700">{profileSavedMsg}</p>
              )}

              <button
                type="submit"
                disabled={savingProfile}
                className="px-5 py-2.5 bg-[#0F172A] text-white text-sm font-medium rounded-lg hover:bg-[#16243B] transition-colors cursor-pointer disabled:opacity-50"
              >
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          )}

          {activeTab === 'announcements' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 max-w-3xl">
              <h2 className="text-xl font-bold text-[#0F172A]">Announcements & Updates</h2>
              <div className="divide-y divide-slate-100">
                {announcements.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4">No announcements published yet.</p>
                ) : (
                  announcements.map((item) => {
                    const loc = pickAnnouncementText(item, lang);
                    return (
                      <div key={item.id} className="py-4 first:pt-0 last:pb-0 space-y-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="text-base font-semibold text-slate-900">{loc.title}</h3>
                          <span className="text-xs text-slate-500 tabular-nums">{formatFirestoreDate(item.createdAt)}</span>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{loc.body}</p>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </main>

        <footer className="max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>You are doing great! Keep going towards your NEET goal...</span>
          <span className="font-semibold text-slate-700">Created by Firoj Mirza</span>
        </footer>

        {/* Compact Mobile Bottom Navigation (stays under 15% sticky height cap) */}
        <nav
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 h-14 grid grid-cols-5"
          aria-label="Mobile navigation"
        >
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'important') {
                    openPracticeWith('important', 'All', 'All');
                  } else if (item.id === 'practice') {
                    openPracticeWith('all', 'All', 'All');
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
                  active ? 'text-emerald-700' : 'text-slate-500'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="truncate max-w-[64px]">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
