import React, { useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import * as XLSX from 'xlsx';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Download,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Plus,
  QrCode,
  Settings,
  ShieldCheck,
  Shuffle,
  Star,
  Timer,
  Trash2,
  Upload,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { SYLLABUS_CHAPTERS } from '../../data/syllabus';
import { TRANSLATIONS } from '../../i18n/translations';
import { db, formatFirestoreDate, handleFirestoreError } from '../../lib/firebase';
import {
  OperationType,
  type Announcement,
  type AuditLog,
  type ImportBatch,
  type Language,
  type MembershipPlan,
  type PlatformSettings,
  type Question,
  type StudyMaterialDoc,
  type SubjectName,
  type SyllabusItemDoc,
  type TestAttempt,
  type TestTemplate,
  type TestType,
  type UserProfile,
  type UserRole,
} from '../../types';
import {
  downloadTestExcelTemplate,
  parseAndValidateTestExcelFile,
} from '../../utils/excelImport';
import { UpiPaymentCard } from '../UpiPaymentCard';
import { AdminExcelImportView } from './AdminExcelImportView';
import { AdminQuestionBankView } from './AdminQuestionBankView';
import { AdminStudyMaterialView } from './AdminStudyMaterialView';
import { AdminSyllabusManagerView } from './AdminSyllabusManagerView';
import { AdminTestUploadView } from './AdminTestUploadView';

type AdminTab =
  | 'dashboard'
  | 'admissions'
  | 'students'
  | 'curriculum'
  | 'study_materials'
  | 'syllabus'
  | 'quick_upload'
  | 'questions'
  | 'excel_import'
  | 'important'
  | 'tests'
  | 'performance'
  | 'plans_settings'
  | 'announcements'
  | 'admins'
  | 'audit';

interface Props {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  profile: UserProfile;
  settings: PlatformSettings;
  users: UserProfile[];
  questions: Question[];
  importBatches: ImportBatch[];
  templates: TestTemplate[];
  attempts: TestAttempt[];
  announcements: Announcement[];
  studyMaterials: StudyMaterialDoc[];
  syllabusItems: SyllabusItemDoc[];
  auditLogs: AuditLog[];
  onRefreshAdminData: () => Promise<void>;
  onSwitchToStudent: () => void;
  onLogout: () => Promise<void>;
}

const TEST_TYPES: TestType[] = [
  'Chapter Test',
  'Topic Test',
  'Subject Test',
  'Full-Length Mock Test',
  'Important Questions Test',
  'Revision Test',
  'Custom Test',
];

export const AdminDashboardShell: React.FC<Props> = ({
  lang,
  onChangeLang,
  profile,
  settings,
  users,
  questions,
  importBatches,
  templates,
  attempts,
  announcements,
  studyMaterials,
  syllabusItems,
  auditLogs,
  onRefreshAdminData,
  onSwitchToStudent,
  onLogout,
}) => {
  const t = TRANSLATIONS[lang];
  const isSuperAdmin = profile.role === 'super_admin';

  const [activeTab, setActiveTab] = useState<AdminTab>(
    isSuperAdmin ? 'dashboard' : 'questions'
  );
  const [busy, setBusy] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);

  const [admissionFilter, setAdmissionFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED'>('PENDING');
  const [inspectStudent, setInspectStudent] = useState<UserProfile | null>(null);
  const [approvePlan, setApprovePlan] = useState<MembershipPlan>('FREE');
  const [rejectReason, setRejectReason] = useState('');

  const [studentSearch, setStudentSearch] = useState('');

  const [testTitleEn, setTestTitleEn] = useState('');
  const [testType, setTestType] = useState<TestType>('Chapter Test');
  const [testSubject, setTestSubject] = useState<'All' | SubjectName>('Physics');
  const [testClass, setTestClass] = useState<'All' | '11' | '12'>('12');
  const [testChapter, setTestChapter] = useState('');
  const [testDuration, setTestDuration] = useState(30);
  const [testQCount, setTestQCount] = useState(15);
  const [testMarksCorrect, setTestMarksCorrect] = useState(settings.defaultMarksCorrect);
  const [testMarksWrong, setTestMarksWrong] = useState(settings.defaultMarksWrong);
  const [testIsPremium, setTestIsPremium] = useState(false);
  const [testShuffleQuestions, setTestShuffleQuestions] = useState(true);
  const [testShuffleOptions, setTestShuffleOptions] = useState(true);
  const [testExcelBusy, setTestExcelBusy] = useState(false);
  const [testExcelError, setTestExcelError] = useState<string | null>(null);
  const [qrUploadError, setQrUploadError] = useState<string | null>(null);

  const [annTitleEn, setAnnTitleEn] = useState('');
  const [annTitleMr, setAnnTitleMr] = useState('');
  const [annTitleHi, setAnnTitleHi] = useState('');
  const [annBodyEn, setAnnBodyEn] = useState('');
  const [annBodyMr, setAnnBodyMr] = useState('');
  const [annBodyHi, setAnnBodyHi] = useState('');

  const [cfg, setCfg] = useState<PlatformSettings>(settings);

  React.useEffect(() => {
    setCfg(settings);
  }, [settings]);

  const studentAccounts = useMemo(
    () => users.filter((u) => u.role === 'student'),
    [users]
  );

  const kpis = useMemo(() => {
    const totalStudents = studentAccounts.length;
    const pending = studentAccounts.filter((u) => u.admissionStatus === 'PENDING').length;
    const approved = studentAccounts.filter((u) => u.admissionStatus === 'APPROVED').length;
    const rejected = studentAccounts.filter((u) => u.admissionStatus === 'REJECTED').length;
    const freeMembers = studentAccounts.filter((u) => u.membershipPlan === 'FREE').length;
    const premiumMembers = studentAccounts.filter((u) => u.membershipPlan !== 'FREE').length;
    const activeQuestions = questions.filter((q) => !q.isArchived).length;
    const importantQuestions = questions.filter((q) => q.isImportant && !q.isArchived).length;
    return {
      totalStudents,
      pending,
      approved,
      rejected,
      freeMembers,
      premiumMembers,
      activeQuestions,
      importantQuestions,
      totalTests: templates.length,
    };
  }, [studentAccounts, questions, templates]);

  const subjectQuestionData = useMemo(() => {
    return (['Physics', 'Chemistry', 'Biology'] as SubjectName[]).map((s) => ({
      subject: s,
      total: questions.filter((q) => q.subject === s && !q.isArchived).length,
      important: questions.filter((q) => q.subject === s && q.isImportant && !q.isArchived).length,
    }));
  }, [questions]);

  const writeAudit = async (action: string, targetType: string, targetId: string, details: string) => {
    await addDoc(collection(db, 'audit_logs'), {
      actorUid: profile.uid,
      actorEmail: profile.email.slice(0, 160),
      action: action.slice(0, 80),
      targetType: targetType.slice(0, 60),
      targetId: targetId.slice(0, 128),
      details: details.slice(0, 600),
      createdAt: serverTimestamp(),
    });
  };

  const handleAdmissionAction = async (
    student: UserProfile,
    nextStatus: 'APPROVED' | 'REJECTED' | 'SUSPENDED',
    plan?: MembershipPlan,
    reason?: string
  ) => {
    if (!isSuperAdmin || busy) return;
    setBusy(true);
    setBanner(null);
    try {
      const patch: Record<string, unknown> = {
        admissionStatus: nextStatus,
        updatedAt: serverTimestamp(),
      };
      if (nextStatus === 'APPROVED') {
        patch.membershipPlan = plan || student.membershipPlan || 'FREE';
        patch.approvedBy = profile.email.slice(0, 160);
        patch.approvedAt = new Date().toISOString();
        patch.rejectionReason = '';
      } else if (nextStatus === 'REJECTED') {
        patch.rejectionReason = (reason || 'Application did not meet verification requirements.').slice(0, 400);
      }
      await updateDoc(doc(db, 'users', student.uid), patch);
      await writeAudit(
        `ADMISSION_${nextStatus}`,
        'user',
        student.uid,
        `${student.studentId} (${student.fullName}) -> ${nextStatus}${plan ? ` (${plan})` : ''}${reason ? ` | Reason: ${reason}` : ''}`
      );
      setBanner(`Updated ${student.fullName} (${student.studentId}) to ${nextStatus}.`);
      setInspectStudent(null);
      setRejectReason('');
      await onRefreshAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${student.uid}`);
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateUserPlanOrRole = async (
    target: UserProfile,
    patch: { membershipPlan?: MembershipPlan; role?: UserRole }
  ) => {
    if (!isSuperAdmin || busy) return;
    setBusy(true);
    try {
      await updateDoc(doc(db, 'users', target.uid), {
        ...patch,
        updatedAt: serverTimestamp(),
      });
      await writeAudit(
        patch.role ? 'UPDATE_USER_ROLE' : 'UPDATE_MEMBERSHIP_PLAN',
        'user',
        target.uid,
        `${target.email} -> ${JSON.stringify(patch)}`
      );
      setBanner(`Updated ${target.fullName}.`);
      await onRefreshAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${target.uid}`);
    } finally {
      setBusy(false);
    }
  };

  const handleCreateTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testTitleEn.trim() || busy) return;
    setBusy(true);
    try {
      const payload: Record<string, unknown> = {
        titleEn: testTitleEn.trim().slice(0, 160),
        testType,
        subject: testSubject,
        classLevel: testClass,
        durationMins: Math.min(300, Math.max(5, Number(testDuration) || 30)),
        marksCorrect: Math.min(10, Math.max(1, Number(testMarksCorrect) || 4)),
        marksWrong: Math.min(5, Math.max(0, Number(testMarksWrong) || 0)),
        questionCount: Math.min(200, Math.max(1, Number(testQCount) || 15)),
        shuffleQuestions: testShuffleQuestions,
        shuffleOptions: testShuffleOptions,
        isPremium: testIsPremium,
        isActive: true,
        createdBy: profile.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (testChapter.trim()) payload.chapter = testChapter.trim().slice(0, 140);
      const ref = await addDoc(collection(db, 'test_templates'), payload);
      await writeAudit('CREATE_TEST_TEMPLATE', 'test_template', ref.id, `${testTitleEn} (${testType})`);
      setTestTitleEn('');
      setTestChapter('');
      setBanner(`Created test template "${testTitleEn}".`);
      await onRefreshAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'test_templates');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadTestsExcel = async (file: File | undefined) => {
    if (!file || testExcelBusy) return;
    setTestExcelError(null);
    setTestExcelBusy(true);
    try {
      const parsed = await parseAndValidateTestExcelFile(file, {
        marksCorrect: settings.defaultMarksCorrect,
        marksWrong: settings.defaultMarksWrong,
      });
      const validRows = parsed.filter((r) => r.errors.length === 0 && r.normalized);
      if (validRows.length === 0) {
        setTestExcelError('No valid test rows found in the uploaded file.');
        return;
      }
      for (const row of validRows) {
        const norm = row.normalized!;
        const payload: Record<string, unknown> = {
          titleEn: norm.titleEn,
          titleMr: norm.titleMr,
          titleHi: norm.titleHi,
          testType: norm.testType,
          subject: norm.subject,
          classLevel: norm.classLevel,
          durationMins: norm.durationMins,
          marksCorrect: norm.marksCorrect,
          marksWrong: norm.marksWrong,
          questionCount: norm.questionCount,
          shuffleQuestions: norm.shuffleQuestions,
          shuffleOptions: norm.shuffleOptions,
          isPremium: norm.isPremium,
          isActive: true,
          createdBy: profile.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (norm.chapter) payload.chapter = norm.chapter;
        await addDoc(collection(db, 'test_templates'), payload);
      }
      await writeAudit(
        'EXCEL_TEST_IMPORT',
        'test_templates',
        file.name.slice(0, 128),
        `Imported ${validRows.length} tests from ${file.name}`
      );
      setBanner(`Uploaded ${validRows.length} test(s) from "${file.name}". Questions & options auto-load and shuffle uniquely per student.`);
      await onRefreshAdminData();
    } catch (err) {
      setTestExcelError(err instanceof Error ? err.message : 'Unable to import tests Excel.');
    } finally {
      setTestExcelBusy(false);
    }
  };

  const handleQrImageUpload = (file: File | undefined) => {
    if (!file) return;
    setQrUploadError(null);
    if (!file.type.startsWith('image/')) {
      setQrUploadError('Please select a PNG, JPG, or WEBP QR code image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setQrUploadError('Image is too large (max 5 MB).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 420;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setQrUploadError('Could not process image.');
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL('image/webp', 0.86);
        if (compressed.length > 340000) {
          const fallback = canvas.toDataURL('image/jpeg', 0.78);
          setCfg((prev) => ({ ...prev, upiQrImageDataUrl: fallback }));
        } else {
          setCfg((prev) => ({ ...prev, upiQrImageDataUrl: compressed }));
        }
      };
      img.onerror = () => setQrUploadError('Invalid image file.');
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  const handleSeedDefaultTests = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const defaults = [
        {
          titleEn: 'NEET-UG Full-Length Demo Mock Test',
          titleMr: 'NEET-UG पूर्ण लांबीची मॉक चाचणी',
          titleHi: 'NEET-UG पूर्ण लंबाई मॉक परीक्षा',
          testType: 'Full-Length Mock Test' as TestType,
          subject: 'All' as const,
          classLevel: 'All' as const,
          durationMins: 60,
          questionCount: 18,
          isPremium: false,
        },
        {
          titleEn: 'Physics — Current Electricity & Mechanics Test',
          titleMr: 'भौतिकशास्त्र — विद्युतधारा आणि यांत्रिकी चाचणी',
          titleHi: 'भौतिकी — विद्युत धारा एवं यांत्रिकी परीक्षा',
          testType: 'Subject Test' as TestType,
          subject: 'Physics' as const,
          classLevel: 'All' as const,
          durationMins: 20,
          questionCount: 6,
          isPremium: false,
        },
        {
          titleEn: 'Biology — High-Weightage NCERT Line Test',
          titleMr: 'जीवशास्त्र — NCERT महत्त्वाचे प्रश्न चाचणी',
          titleHi: 'जीव विज्ञान — NCERT महत्वपूर्ण प्रश्न परीक्षा',
          testType: 'Important Questions Test' as TestType,
          subject: 'Biology' as const,
          classLevel: 'All' as const,
          durationMins: 20,
          questionCount: 6,
          isPremium: true,
        },
      ];
      for (const item of defaults) {
        if (templates.some((x) => x.titleEn === item.titleEn)) continue;
        await addDoc(collection(db, 'test_templates'), {
          ...item,
          marksCorrect: settings.defaultMarksCorrect,
          marksWrong: settings.defaultMarksWrong,
          isActive: true,
          createdBy: profile.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setBanner('Default NEET examination templates are ready.');
      await onRefreshAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'test_templates');
    } finally {
      setBusy(false);
    }
  };

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin || !annTitleEn.trim() || !annBodyEn.trim() || busy) return;
    setBusy(true);
    try {
      const ref = await addDoc(collection(db, 'announcements'), {
        titleEn: annTitleEn.trim().slice(0, 160),
        titleMr: annTitleMr.trim().slice(0, 160),
        titleHi: annTitleHi.trim().slice(0, 160),
        bodyEn: annBodyEn.trim().slice(0, 1500),
        bodyMr: annBodyMr.trim().slice(0, 1500),
        bodyHi: annBodyHi.trim().slice(0, 1500),
        isActive: true,
        createdBy: profile.email.slice(0, 160),
        createdAt: serverTimestamp(),
      });
      await writeAudit('CREATE_ANNOUNCEMENT', 'announcement', ref.id, annTitleEn.trim());
      setAnnTitleEn('');
      setAnnTitleMr('');
      setAnnTitleHi('');
      setAnnBodyEn('');
      setAnnBodyMr('');
      setAnnBodyHi('');
      setBanner('Announcement published to student dashboards.');
      await onRefreshAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'announcements');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin || busy) return;
    setBusy(true);
    try {
      const numOr = (val: unknown, fallback: number) => {
        const n = Number(val);
        return Number.isFinite(n) ? n : fallback;
      };
      await setDoc(doc(db, 'platform_settings', 'global'), {
        examYear: Math.min(2035, Math.max(2025, numOr(cfg.examYear, 2026))),
        defaultMarksCorrect: Math.min(10, Math.max(1, numOr(cfg.defaultMarksCorrect, 4))),
        defaultMarksWrong: Math.min(5, Math.max(0, numOr(cfg.defaultMarksWrong, 1))),
        fullMockDurationMins: Math.min(300, Math.max(30, numOr(cfg.fullMockDurationMins, 180))),
        fullMockQuestions: Math.min(200, Math.max(10, numOr(cfg.fullMockQuestions, 180))),
        freeDailyMcqLimit: Math.min(500, Math.max(5, numOr(cfg.freeDailyMcqLimit, 25))),
        monthlyPriceInr: Math.min(100000, Math.max(0, numOr(cfg.monthlyPriceInr, 0))),
        quarterlyPriceInr: Math.min(200000, Math.max(0, numOr(cfg.quarterlyPriceInr, 0))),
        yearlyPriceInr: Math.min(500000, Math.max(0, numOr(cfg.yearlyPriceInr, 0))),
        upiId: (cfg.upiId || '').trim().slice(0, 120),
        upiPayeeName: (cfg.upiPayeeName || '').trim().slice(0, 120),
        upiQrImageDataUrl: (cfg.upiQrImageDataUrl || '').slice(0, 350000),
        upiPaymentInstructions: (cfg.upiPaymentInstructions || '').trim().slice(0, 600),
        upiSupportPhone: (cfg.upiSupportPhone || '').trim().slice(0, 32),
        updatedBy: profile.email.slice(0, 160),
        updatedAt: serverTimestamp(),
      });
      await writeAudit(
        'UPDATE_SETTINGS',
        'platform_settings',
        'global',
        `Year ${cfg.examYear}, +${cfg.defaultMarksCorrect}/-${cfg.defaultMarksWrong}, UPI: ${(cfg.upiId || 'none').slice(0, 40)}`
      );
      setBanner('Platform settings, plan prices, and UPI/QR payment details updated.');
      await onRefreshAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'platform_settings/global');
    } finally {
      setBusy(false);
    }
  };

  const exportStudentReport = () => {
    const rows = attempts.map((a) => ({
      Student_ID: a.studentId,
      Student_Name: a.studentName || '',
      Test_Title: a.testTitle,
      Test_Type: a.testType,
      Subject: a.subject,
      Total_Questions: a.totalQuestions,
      Attempted: a.attempted,
      Correct: a.correct,
      Incorrect: a.incorrect,
      Marks: a.totalMarks,
      Max_Marks: a.maxMarks,
      Accuracy_Pct: a.accuracy,
      Time_Spent_Secs: a.timeSpentSecs,
      Date: formatFirestoreDate(a.createdAt),
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Student_Performance');
    XLSX.writeFile(wb, 'NEET_Smart_Student_Performance_Report.xlsx');
  };

  const allNavItems: Array<{
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    superOnly?: boolean;
    count?: number;
  }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, superOnly: true },
    { id: 'admissions', label: 'Student Admissions', icon: UserCheck, superOnly: true, count: kpis.pending },
    { id: 'students', label: 'All Students', icon: Users, superOnly: true },
    { id: 'curriculum', label: 'Subjects & Syllabus', icon: BookOpen },
    { id: 'study_materials', label: 'Study Material', icon: FileText, count: studyMaterials.length || undefined },
    { id: 'syllabus', label: 'Syllabus & HTML Notes', icon: BookOpen, count: syllabusItems.length || undefined },
    { id: 'quick_upload', label: 'Quick Test/Practice Uploader', icon: Upload },
    { id: 'questions', label: 'Question Bank', icon: ClipboardList },
    { id: 'excel_import', label: 'Excel Question Import', icon: FileSpreadsheet },
    { id: 'important', label: 'Important Questions', icon: Star },
    { id: 'tests', label: 'Test & Mock Manager', icon: Timer },
    { id: 'performance', label: 'Performance & Reports', icon: BarChart3, superOnly: true },
    { id: 'plans_settings', label: 'Plans & Settings', icon: Settings, superOnly: true },
    { id: 'announcements', label: 'Announcements', icon: Megaphone, superOnly: true },
    { id: 'admins', label: 'Admins & Roles', icon: ShieldCheck, superOnly: true },
    { id: 'audit', label: 'Audit Logs', icon: FileText, superOnly: true },
  ];

  const visibleNav = allNavItems.filter((item) => !item.superOnly || isSuperAdmin);

  const filteredAdmissions = useMemo(() => {
    if (admissionFilter === 'ALL') return studentAccounts;
    return studentAccounts.filter((u) => u.admissionStatus === admissionFilter);
  }, [studentAccounts, admissionFilter]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    if (!q) return studentAccounts;
    return studentAccounts.filter((u) =>
      `${u.studentId} ${u.applicationId} ${u.fullName} ${u.email} ${u.mobile} ${u.city}`.toLowerCase().includes(q)
    );
  }, [studentAccounts, studentSearch]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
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

        <div className="px-5 py-3.5 border-b border-slate-800">
          <p className="text-xs font-semibold text-white truncate">{profile.fullName}</p>
          <p className="text-[11px] text-emerald-400 mt-0.5">
            {isSuperAdmin ? 'Super Admin' : 'Content Admin'}
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="font-mono tabular-nums text-[11px] font-semibold">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800 space-y-2">
          <button
            type="button"
            onClick={onSwitchToStudent}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
          >
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.switchToStudent}</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 bg-white/92 backdrop-blur-md border-b border-slate-200 h-14 px-4 lg:px-8 flex items-center justify-between gap-4">
          <h1 className="text-sm font-semibold text-slate-900 truncate">
            {visibleNav.find((n) => n.id === activeTab)?.label || t.adminConsole}
          </h1>
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
              {(['en', 'mr', 'hi'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2 py-1 text-xs font-medium rounded-md cursor-pointer ${
                    lang === code ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {code === 'en' ? 'EN' : code === 'mr' ? 'मरा' : 'हिं'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onSwitchToStudent}
              className="lg:hidden px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 cursor-pointer"
            >
              Student
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="lg:hidden p-1.5 text-slate-600"
              aria-label={t.logout}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <div className="lg:hidden bg-white border-b border-slate-200 px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto">
          {visibleNav.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 space-y-6">
          {banner && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5 text-xs font-medium text-emerald-800 flex items-center justify-between">
              <span>{banner}</span>
              <button type="button" onClick={() => setBanner(null)} className="cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {activeTab === 'dashboard' && isSuperAdmin && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 tabular-nums">
                {[
                  { label: 'Total Students', val: kpis.totalStudents, tone: 'text-slate-900' },
                  { label: 'Pending Admissions', val: kpis.pending, tone: 'text-amber-700' },
                  { label: 'Approved Students', val: kpis.approved, tone: 'text-emerald-700' },
                  { label: 'Rejected Admissions', val: kpis.rejected, tone: 'text-rose-700' },
                  { label: 'Free / Premium', val: `${kpis.freeMembers} / ${kpis.premiumMembers}`, tone: 'text-slate-900' },
                  { label: 'Total Questions', val: kpis.activeQuestions, tone: 'text-slate-900' },
                  { label: 'Important Questions', val: kpis.importantQuestions, tone: 'text-amber-700' },
                  { label: 'Test Templates', val: kpis.totalTests, tone: 'text-slate-900' },
                  { label: 'Test Attempts', val: attempts.length, tone: 'text-emerald-700' },
                  { label: 'Import Batches', val: importBatches.length, tone: 'text-slate-900' },
                ].map((c) => (
                  <div key={c.label} className="bg-white border border-slate-200 rounded-xl p-4">
                    <p className="text-xs text-slate-500">{c.label}</p>
                    <p className={`mt-1.5 text-2xl font-bold font-mono ${c.tone}`}>{c.val}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <h3 className="text-base font-semibold text-slate-900 mb-4">Question Bank by Subject</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={subjectQuestionData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="subject" tick={{ fontSize: 12, fill: '#475569' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#475569' }} />
                        <Tooltip />
                        <Bar dataKey="total" name="Active Questions" fill="#0F172A" radius={[6, 6, 0, 0]} />
                        <Bar dataKey="important" name="Important" fill="#059669" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-slate-900">Recent Admin Activity</h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('audit')}
                      className="text-xs font-medium text-emerald-700 hover:underline cursor-pointer"
                    >
                      View all
                    </button>
                  </div>
                  {auditLogs.length === 0 ? (
                    <p className="text-sm text-slate-500 py-8">No audit activity recorded yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {auditLogs.slice(0, 6).map((log) => (
                        <div key={log.id} className="py-2.5 text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono font-semibold text-slate-900">{log.action}</span>
                            <span className="text-slate-500 tabular-nums">
                              {formatFirestoreDate(log.createdAt)}
                            </span>
                          </div>
                          <p className="text-slate-600 mt-0.5 line-clamp-1">{log.details}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'admissions' && isSuperAdmin && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Student Admission Approval</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pending students cannot access study material, MCQs, or mock exams until approved.
                  </p>
                </div>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['PENDING', 'APPROVED', 'REJECTED', 'SUSPENDED', 'ALL'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setAdmissionFilter(st)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                        admissionFilter === st
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {filteredAdmissions.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  No applications in {admissionFilter} status.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="border-b border-slate-200 text-slate-500">
                      <tr>
                        <th className="py-2.5 pr-3 font-medium">App ID / Student ID</th>
                        <th className="py-2.5 pr-3 font-medium">Student Name</th>
                        <th className="py-2.5 pr-3 font-medium">Mobile / Email</th>
                        <th className="py-2.5 pr-3 font-medium">Class / Year</th>
                        <th className="py-2.5 pr-3 font-medium">Registered</th>
                        <th className="py-2.5 pr-3 font-medium">Status</th>
                        <th className="py-2.5 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 tabular-nums">
                      {filteredAdmissions.map((st) => (
                        <tr key={st.uid}>
                          <td className="py-3 pr-3 font-mono">
                            <p className="font-semibold text-slate-900">{st.applicationId}</p>
                            <p className="text-slate-500">{st.studentId}</p>
                          </td>
                          <td className="py-3 pr-3 font-medium text-slate-900">{st.fullName}</td>
                          <td className="py-3 pr-3 text-slate-600">
                            <p>{st.mobile || '—'}</p>
                            <p className="text-slate-500">{st.email}</p>
                          </td>
                          <td className="py-3 pr-3 text-slate-600">
                            {st.currentClass} · {st.neetYear}
                          </td>
                          <td className="py-3 pr-3 text-slate-500 whitespace-nowrap">
                            {formatFirestoreDate(st.createdAt)}
                          </td>
                          <td className="py-3 pr-3 font-semibold">
                            <span
                              className={
                                st.admissionStatus === 'APPROVED'
                                  ? 'text-emerald-700'
                                  : st.admissionStatus === 'PENDING'
                                  ? 'text-amber-700'
                                  : 'text-rose-700'
                              }
                            >
                              {st.admissionStatus}
                            </span>
                          </td>
                          <td className="py-3 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setInspectStudent(st);
                                  setApprovePlan(st.membershipPlan || 'FREE');
                                  setRejectReason(st.rejectionReason || '');
                                }}
                                className="px-2.5 py-1 rounded-md border border-slate-300 text-slate-800 hover:bg-slate-50 font-medium cursor-pointer"
                              >
                                Review
                              </button>
                              {st.admissionStatus !== 'APPROVED' && (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => handleAdmissionAction(st, 'APPROVED', 'FREE')}
                                  className="px-2.5 py-1 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 font-medium cursor-pointer"
                                >
                                  Approve
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'students' && isSuperAdmin && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-slate-900">All Students ({studentAccounts.length})</h2>
                <input
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Search student ID, name, email, city..."
                  className="px-3 py-2 text-xs border border-slate-300 rounded-lg w-full sm:w-72"
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="py-2.5 pr-3 font-medium">Student ID</th>
                      <th className="py-2.5 pr-3 font-medium">Name & Location</th>
                      <th className="py-2.5 pr-3 font-medium">Status</th>
                      <th className="py-2.5 pr-3 font-medium">Membership Plan</th>
                      <th className="py-2.5 font-medium text-right">Account Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {filteredStudents.map((st) => (
                      <tr key={st.uid}>
                        <td className="py-3 pr-3 font-mono font-semibold text-slate-900">{st.studentId}</td>
                        <td className="py-3 pr-3">
                          <p className="font-medium text-slate-900">{st.fullName}</p>
                          <p className="text-slate-500">
                            {st.email} · {st.city}, {st.state}
                          </p>
                        </td>
                        <td className="py-3 pr-3 font-semibold text-slate-700">{st.admissionStatus}</td>
                        <td className="py-3 pr-3">
                          <select
                            disabled={busy}
                            value={st.membershipPlan}
                            onChange={(e) =>
                              handleUpdateUserPlanOrRole(st, {
                                membershipPlan: e.target.value as MembershipPlan,
                              })
                            }
                            className="px-2 py-1 border border-slate-300 rounded bg-white text-xs"
                          >
                            <option value="FREE">FREE</option>
                            <option value="MONTHLY">MONTHLY</option>
                            <option value="QUARTERLY">QUARTERLY</option>
                            <option value="YEARLY">YEARLY</option>
                          </select>
                        </td>
                        <td className="py-3 text-right whitespace-nowrap">
                          {st.admissionStatus === 'SUSPENDED' ? (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleAdmissionAction(st, 'APPROVED', st.membershipPlan)}
                              className="text-emerald-700 font-medium hover:underline cursor-pointer"
                            >
                              Reactivate
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleAdmissionAction(st, 'SUSPENDED')}
                              className="text-rose-700 font-medium hover:underline cursor-pointer"
                            >
                              Suspend
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'curriculum' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Subjects, Classes, Chapters & Topics</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Official NEET-UG syllabus hierarchy with live question counts from Firestore.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="py-2.5 pr-3 font-medium">Subject / Branch</th>
                      <th className="py-2.5 pr-3 font-medium">Class</th>
                      <th className="py-2.5 pr-3 font-medium">Chapter</th>
                      <th className="py-2.5 pr-3 font-medium">Topics</th>
                      <th className="py-2.5 pr-3 font-medium">Access</th>
                      <th className="py-2.5 font-medium text-right">Questions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {SYLLABUS_CHAPTERS.map((ch) => {
                      const count = questions.filter(
                        (q) => !q.isArchived && q.subject === ch.subject && q.chapter === ch.chapterKey
                      ).length;
                      return (
                        <tr key={ch.id}>
                          <td className="py-3 pr-3 font-medium text-slate-900">
                            {ch.subject} · <span className="text-slate-500 font-normal">{ch.subBranch}</span>
                          </td>
                          <td className="py-3 pr-3">Class {ch.classLevel}</td>
                          <td className="py-3 pr-3 font-medium text-slate-900">{ch.title.en}</td>
                          <td className="py-3 pr-3 text-slate-600">{ch.topics.length} topics</td>
                          <td className="py-3 pr-3 text-slate-600">
                            {ch.isPremium ? 'Premium' : 'Free'}
                          </td>
                          <td className="py-3 text-right font-mono font-semibold text-slate-900">{count}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'study_materials' && (
            <AdminStudyMaterialView
              profile={profile}
              materials={studyMaterials}
              onMaterialsChanged={onRefreshAdminData}
            />
          )}

          {activeTab === 'syllabus' && (
            <AdminSyllabusManagerView
              profile={profile}
              syllabusItems={syllabusItems}
              onSyllabusChanged={onRefreshAdminData}
            />
          )}

          {activeTab === 'quick_upload' && (
            <AdminTestUploadView
              profile={profile}
              templates={templates}
              onTemplatesChanged={onRefreshAdminData}
            />
          )}

          {activeTab === 'questions' && (
            <AdminQuestionBankView
              profile={profile}
              questions={questions}
              importBatches={importBatches}
              onQuestionsChanged={onRefreshAdminData}
            />
          )}

          {activeTab === 'excel_import' && (
            <AdminExcelImportView
              profile={profile}
              existingQuestions={questions}
              importBatches={importBatches}
              onImportComplete={onRefreshAdminData}
            />
          )}

          {activeTab === 'important' && (
            <AdminQuestionBankView
              profile={profile}
              questions={questions}
              importBatches={importBatches}
              importantOnlyMode
              onQuestionsChanged={onRefreshAdminData}
            />
          )}

          {activeTab === 'tests' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <form
                onSubmit={handleCreateTemplate}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3.5 text-xs h-fit"
              >
                <h3 className="text-base font-semibold text-slate-900">Create Examination</h3>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Test Title (English)</label>
                  <input
                    required
                    maxLength={160}
                    value={testTitleEn}
                    onChange={(e) => setTestTitleEn(e.target.value)}
                    placeholder="e.g., NEET Full Mock #1"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Type</label>
                    <select
                      value={testType}
                      onChange={(e) => setTestType(e.target.value as TestType)}
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                      {TEST_TYPES.map((tt) => (
                        <option key={tt} value={tt}>{tt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Subject</label>
                    <select
                      value={testSubject}
                      onChange={(e) => setTestSubject(e.target.value as 'All' | SubjectName)}
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="All">All (PCB)</option>
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Biology">Biology</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Class</label>
                    <select
                      value={testClass}
                      onChange={(e) => setTestClass(e.target.value as 'All' | '11' | '12')}
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="All">11 & 12</option>
                      <option value="11">11</option>
                      <option value="12">12</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Duration (mins)</label>
                    <input
                      type="number"
                      min={5}
                      max={300}
                      value={testDuration}
                      onChange={(e) => setTestDuration(Number(e.target.value))}
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Questions</label>
                    <input
                      type="number"
                      min={1}
                      max={200}
                      value={testQCount}
                      onChange={(e) => setTestQCount(Number(e.target.value))}
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg tabular-nums"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div>
                      <label className="block font-medium text-slate-700 mb-1">+Marks</label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={testMarksCorrect}
                        onChange={(e) => setTestMarksCorrect(Number(e.target.value))}
                        className="w-full px-2 py-2 border border-slate-300 rounded-lg tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-slate-700 mb-1">-Marks</label>
                      <input
                        type="number"
                        min={0}
                        max={5}
                        step={0.5}
                        value={testMarksWrong}
                        onChange={(e) => setTestMarksWrong(Number(e.target.value))}
                        className="w-full px-2 py-2 border border-slate-300 rounded-lg tabular-nums"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Chapter (optional)</label>
                  <input
                    maxLength={140}
                    value={testChapter}
                    onChange={(e) => setTestChapter(e.target.value)}
                    placeholder="Filter questions to chapter"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="space-y-2 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={testShuffleQuestions}
                      onChange={(e) => setTestShuffleQuestions(e.target.checked)}
                      className="accent-emerald-600"
                    />
                    <span className="font-medium text-slate-800 inline-flex items-center gap-1">
                      <Shuffle className="w-3.5 h-3.5 text-emerald-600" />
                      Unique Question Order per Student
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={testShuffleOptions}
                      onChange={(e) => setTestShuffleOptions(e.target.checked)}
                      className="accent-emerald-600"
                    />
                    <span className="font-medium text-slate-800 inline-flex items-center gap-1">
                      <Shuffle className="w-3.5 h-3.5 text-emerald-600" />
                      Shuffle A/B/C/D Options per Student
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={testIsPremium}
                      onChange={(e) => setTestIsPremium(e.target.checked)}
                      className="accent-emerald-600"
                    />
                    <span className="font-medium text-slate-800">Premium Membership Required</span>
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full py-2.5 rounded-lg bg-[#0F172A] text-white font-semibold hover:bg-[#16243B] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Create Test Template
                  </span>
                </button>

                {/* Bulk Upload Tests via Excel */}
                <div className="pt-4 mt-2 border-t border-slate-200 space-y-2.5">
                  <p className="font-semibold text-slate-900">Upload Tests via Excel</p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Upload multiple tests at once (.xlsx/.csv). Questions &amp; options auto-load from your uploaded Question Bank and shuffle uniquely for every student.
                  </p>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={downloadTestExcelTemplate}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-slate-800 font-medium hover:bg-slate-50 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Test Excel Template</span>
                    </button>
                    <label className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#059669] text-white font-semibold hover:bg-[#047857] cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{testExcelBusy ? 'Uploading...' : 'Upload Tests Excel'}</span>
                      <input
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        className="hidden"
                        disabled={testExcelBusy}
                        onChange={(e) => {
                          handleUploadTestsExcel(e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                  {testExcelError && (
                    <p className="text-[11px] text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2">
                      {testExcelError}
                    </p>
                  )}
                </div>
              </form>

              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      Configured Tests &amp; Mock Exams ({templates.length})
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Each student automatically receives a randomized set of questions &amp; shuffled options from the question bank.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleSeedDefaultTests}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    Load Starter Tests
                  </button>
                </div>
                {templates.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">No test templates created yet.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {templates.map((tpl) => (
                      <div key={tpl.id} className="py-3.5 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">{tpl.titleEn}</p>
                          <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                            {tpl.testType} · {tpl.subject} · {tpl.questionCount} Qs · {tpl.durationMins} min · +{tpl.marksCorrect}/−{tpl.marksWrong} ·{' '}
                            {tpl.isPremium ? 'Premium' : 'Free'}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 text-xs">
                          <button
                            type="button"
                            onClick={async () => {
                              await updateDoc(doc(db, 'test_templates', tpl.id), {
                                isActive: !tpl.isActive,
                                updatedAt: serverTimestamp(),
                              });
                              await onRefreshAdminData();
                            }}
                            className={`px-2.5 py-1 rounded border cursor-pointer ${
                              tpl.isActive
                                ? 'border-emerald-300 text-emerald-700'
                                : 'border-slate-300 text-slate-500'
                            }`}
                          >
                            {tpl.isActive ? 'Active' : 'Paused'}
                          </button>
                          {isSuperAdmin && (
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteDoc(doc(db, 'test_templates', tpl.id));
                                await onRefreshAdminData();
                              }}
                              className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                              aria-label="Delete template"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'performance' && isSuperAdmin && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Student Performance & Reports</h2>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {attempts.length} total recorded attempts across approved students.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={exportStudentReport}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Report (.xlsx)</span>
                </button>
              </div>
              {attempts.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">No completed test attempts yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="border-b border-slate-200 text-slate-500">
                      <tr>
                        <th className="py-2 pr-3 font-medium">Student</th>
                        <th className="py-2 pr-3 font-medium">Test</th>
                        <th className="py-2 pr-3 font-medium text-right">Marks</th>
                        <th className="py-2 pr-3 font-medium text-right">Correct / Wrong</th>
                        <th className="py-2 pr-3 font-medium text-right">Accuracy</th>
                        <th className="py-2 font-medium text-right">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 tabular-nums">
                      {attempts.map((a) => (
                        <tr key={a.id}>
                          <td className="py-2.5 pr-3">
                            <p className="font-medium text-slate-900">{a.studentName || a.studentId}</p>
                            <p className="font-mono text-slate-500">{a.studentId}</p>
                          </td>
                          <td className="py-2.5 pr-3 text-slate-800">{a.testTitle}</td>
                          <td className="py-2.5 pr-3 text-right font-mono font-semibold">
                            {a.totalMarks} / {a.maxMarks}
                          </td>
                          <td className="py-2.5 pr-3 text-right font-mono">
                            <span className="text-emerald-700">{a.correct}</span> /{' '}
                            <span className="text-rose-700">{a.incorrect}</span>
                          </td>
                          <td className="py-2.5 pr-3 text-right font-mono text-emerald-700">{a.accuracy}%</td>
                          <td className="py-2.5 text-right text-slate-500 whitespace-nowrap">
                            {formatFirestoreDate(a.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'plans_settings' && isSuperAdmin && (
            <form
              onSubmit={handleSaveSettings}
              className="max-w-3xl bg-white border border-slate-200 rounded-xl p-6 space-y-6"
            >
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  NEET-UG Exam Pattern, Plans & System Settings
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Configure marking scheme, mock test pattern, free daily MCQ limit, and INR plan pricing without hardcoding outdated rules.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Active Exam Year</label>
                  <input
                    type="number"
                    min={2025}
                    max={2035}
                    value={cfg.examYear}
                    onChange={(e) => setCfg({ ...cfg, examYear: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Marks per Correct (+)</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={cfg.defaultMarksCorrect}
                    onChange={(e) => setCfg({ ...cfg, defaultMarksCorrect: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Negative Marking (−)</label>
                  <input
                    type="number"
                    min={0}
                    max={5}
                    step={0.5}
                    value={cfg.defaultMarksWrong}
                    onChange={(e) => setCfg({ ...cfg, defaultMarksWrong: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Full Mock Duration (mins)</label>
                  <input
                    type="number"
                    min={30}
                    max={300}
                    value={cfg.fullMockDurationMins}
                    onChange={(e) => setCfg({ ...cfg, fullMockDurationMins: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Full Mock Questions</label>
                  <input
                    type="number"
                    min={10}
                    max={200}
                    value={cfg.fullMockQuestions}
                    onChange={(e) => setCfg({ ...cfg, fullMockQuestions: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Free Daily MCQ Limit</label>
                  <input
                    type="number"
                    min={5}
                    max={500}
                    value={cfg.freeDailyMcqLimit}
                    onChange={(e) => setCfg({ ...cfg, freeDailyMcqLimit: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Monthly Plan (₹)</label>
                  <input
                    type="number"
                    min={0}
                    max={100000}
                    value={cfg.monthlyPriceInr}
                    onChange={(e) => setCfg({ ...cfg, monthlyPriceInr: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Quarterly Plan (₹)</label>
                  <input
                    type="number"
                    min={0}
                    max={200000}
                    value={cfg.quarterlyPriceInr}
                    onChange={(e) => setCfg({ ...cfg, quarterlyPriceInr: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Yearly Plan (₹)</label>
                  <input
                    type="number"
                    min={0}
                    max={500000}
                    value={cfg.yearlyPriceInr}
                    onChange={(e) => setCfg({ ...cfg, yearlyPriceInr: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              {/* UPI ID & QR Code Payment Management */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-[#059669]" />
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      UPI ID &amp; QR Code Payment Management
                    </h3>
                    <p className="text-xs text-slate-500">
                      Displayed inside the Student Dashboard after login for membership fee payments. Leave QR image blank to auto-generate a scannable QR code from your UPI ID.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Institute UPI ID</label>
                    <input
                      type="text"
                      maxLength={120}
                      value={cfg.upiId || ''}
                      onChange={(e) => setCfg({ ...cfg, upiId: e.target.value })}
                      placeholder="e.g., neetfirmir@okaxis or 9876543210@ybl"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Payee / Academy Name</label>
                    <input
                      type="text"
                      maxLength={120}
                      value={cfg.upiPayeeName || ''}
                      onChange={(e) => setCfg({ ...cfg, upiPayeeName: e.target.value })}
                      placeholder="e.g., NEET Smart Academy"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">
                      WhatsApp / Verification Contact (optional)
                    </label>
                    <input
                      type="text"
                      maxLength={32}
                      value={cfg.upiSupportPhone || ''}
                      onChange={(e) => setCfg({ ...cfg, upiSupportPhone: e.target.value })}
                      placeholder="e.g., +91 98765 43210"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">
                      Custom QR Code Image (PNG/JPG, optional)
                    </label>
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 font-medium cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{cfg.upiQrImageDataUrl ? 'Replace QR Image' : 'Upload QR Image'}</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          className="hidden"
                          onChange={(e) => {
                            handleQrImageUpload(e.target.files?.[0]);
                            e.target.value = '';
                          }}
                        />
                      </label>
                      {cfg.upiQrImageDataUrl && (
                        <button
                          type="button"
                          onClick={() => setCfg({ ...cfg, upiQrImageDataUrl: '' })}
                          className="px-2.5 py-2 rounded-lg text-rose-700 hover:bg-rose-50 font-medium cursor-pointer"
                        >
                          Remove (Use Auto QR)
                        </button>
                      )}
                    </div>
                    {qrUploadError && (
                      <p className="mt-1 text-[11px] text-rose-600">{qrUploadError}</p>
                    )}
                  </div>
                </div>

                <div className="text-xs">
                  <label className="block font-medium text-slate-700 mb-1">
                    Payment Instructions for Students (Marathi / Hindi / English)
                  </label>
                  <textarea
                    rows={2}
                    maxLength={600}
                    value={cfg.upiPaymentInstructions || ''}
                    onChange={(e) => setCfg({ ...cfg, upiPaymentInstructions: e.target.value })}
                    placeholder="e.g., पेमेंट झाल्यावर स्क्रीनशॉट आणि तुमचा Student ID WhatsApp वर पाठवा. अ‍ॅडमिन पडताळणीनंतर प्लॅन सुरू होईल."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Assign verified Premium plans in All Students or Admission Approval.</span>
                </p>
                <button
                  type="submit"
                  disabled={busy}
                  className="px-5 py-2.5 bg-[#059669] text-white text-xs font-semibold rounded-lg hover:bg-[#047857] cursor-pointer"
                >
                  {busy ? 'Saving...' : 'Save Settings & UPI/QR'}
                </button>
              </div>

              {/* Live Student Preview */}
              {(cfg.upiId || cfg.upiQrImageDataUrl) && (
                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                    Live Student Payment Preview
                  </p>
                  <UpiPaymentCard lang={lang} settings={cfg} studentId="STU000001" compact />
                </div>
              )}
            </form>
          )}

          {activeTab === 'announcements' && isSuperAdmin && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <form
                onSubmit={handleCreateAnnouncement}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 text-xs h-fit"
              >
                <h3 className="text-base font-semibold text-slate-900">Publish Announcement</h3>
                <input
                  required
                  maxLength={160}
                  value={annTitleEn}
                  onChange={(e) => setAnnTitleEn(e.target.value)}
                  placeholder="Title (English, required)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
                <textarea
                  required
                  rows={2}
                  maxLength={1500}
                  value={annBodyEn}
                  onChange={(e) => setAnnBodyEn(e.target.value)}
                  placeholder="Message (English, required)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
                <input
                  maxLength={160}
                  value={annTitleMr}
                  onChange={(e) => setAnnTitleMr(e.target.value)}
                  placeholder="शीर्षक (मराठी, optional)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
                <textarea
                  rows={2}
                  maxLength={1500}
                  value={annBodyMr}
                  onChange={(e) => setAnnBodyMr(e.target.value)}
                  placeholder="संदेश (मराठी, optional)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
                <input
                  maxLength={160}
                  value={annTitleHi}
                  onChange={(e) => setAnnTitleHi(e.target.value)}
                  placeholder="शीर्षक (हिन्दी, optional)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
                <textarea
                  rows={2}
                  maxLength={1500}
                  value={annBodyHi}
                  onChange={(e) => setAnnBodyHi(e.target.value)}
                  placeholder="संदेश (हिन्दी, optional)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full py-2.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 cursor-pointer"
                >
                  Publish Notice
                </button>
              </form>

              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h3 className="text-base font-semibold text-slate-900">All Announcements</h3>
                {announcements.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">No announcements published yet.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {announcements.map((a) => (
                      <div key={a.id} className="py-3.5 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{a.titleEn}</p>
                          <p className="text-xs text-slate-600 mt-1">{a.bodyEn}</p>
                          <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
                            {formatFirestoreDate(a.createdAt)} · {a.createdBy}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteDoc(doc(db, 'announcements', a.id));
                            await onRefreshAdminData();
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                          aria-label="Delete announcement"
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

          {activeTab === 'admins' && isSuperAdmin && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Role-Based Access Control (RBAC)</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="py-2 pr-3 font-medium">User</th>
                      <th className="py-2 pr-3 font-medium">Email</th>
                      <th className="py-2 pr-3 font-medium">Status</th>
                      <th className="py-2 font-medium text-right">Assigned Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users.map((u) => (
                      <tr key={u.uid}>
                        <td className="py-2.5 pr-3 font-medium text-slate-900">{u.fullName}</td>
                        <td className="py-2.5 pr-3 text-slate-600">{u.email}</td>
                        <td className="py-2.5 pr-3 text-slate-600">{u.admissionStatus}</td>
                        <td className="py-2.5 text-right">
                          <select
                            disabled={busy || u.uid === profile.uid}
                            value={u.role}
                            onChange={(e) =>
                              handleUpdateUserPlanOrRole(u, { role: e.target.value as UserRole })
                            }
                            className="px-2.5 py-1 border border-slate-300 rounded bg-white text-xs disabled:opacity-60"
                          >
                            <option value="student">Student</option>
                            <option value="content_admin">Content Admin</option>
                            <option value="super_admin">Super Admin</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'audit' && isSuperAdmin && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Immutable Audit Logs</h2>
              {auditLogs.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">No audit records yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="border-b border-slate-200 text-slate-500">
                      <tr>
                        <th className="py-2 pr-3 font-medium">Date</th>
                        <th className="py-2 pr-3 font-medium">Actor</th>
                        <th className="py-2 pr-3 font-medium">Action</th>
                        <th className="py-2 font-medium">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 tabular-nums">
                      {auditLogs.map((log) => (
                        <tr key={log.id}>
                          <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap">
                            {formatFirestoreDate(log.createdAt)}
                          </td>
                          <td className="py-2.5 pr-3 text-slate-700">{log.actorEmail}</td>
                          <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">
                            {log.action}
                          </td>
                          <td className="py-2.5 text-slate-600">{log.details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {inspectStudent && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-lg p-6 space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">{inspectStudent.fullName}</h3>
                <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                  {inspectStudent.applicationId} · {inspectStudent.studentId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectStudent(null)}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-xs bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div>
                <dt className="text-slate-500">Email</dt>
                <dd className="font-medium text-slate-900 break-all">{inspectStudent.email}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Mobile</dt>
                <dd className="font-medium text-slate-900 tabular-nums">{inspectStudent.mobile || '—'}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Location</dt>
                <dd className="font-medium text-slate-900">
                  {inspectStudent.city}, {inspectStudent.state}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Class & NEET Year</dt>
                <dd className="font-medium text-slate-900 tabular-nums">
                  {inspectStudent.currentClass} · {inspectStudent.neetYear}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Status</dt>
                <dd className="font-semibold text-slate-900">{inspectStudent.admissionStatus}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Registered</dt>
                <dd className="font-medium text-slate-900 tabular-nums">
                  {formatFirestoreDate(inspectStudent.createdAt)}
                </dd>
              </div>
            </dl>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Assign Plan on Approval
                </label>
                <select
                  value={approvePlan}
                  onChange={(e) => setApprovePlan(e.target.value as MembershipPlan)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="FREE">FREE Plan</option>
                  <option value="MONTHLY">MONTHLY Premium</option>
                  <option value="QUARTERLY">QUARTERLY Premium</option>
                  <option value="YEARLY">YEARLY Premium</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Rejection Reason (saved if rejecting)
                </label>
                <input
                  type="text"
                  maxLength={400}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Optional reason shown to applicant"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100 text-xs">
              <button
                type="button"
                disabled={busy}
                onClick={() => handleAdmissionAction(inspectStudent, 'SUSPENDED')}
                className="px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Suspend
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleAdmissionAction(inspectStudent, 'REJECTED', undefined, rejectReason)}
                className="px-3 py-2 rounded-lg bg-rose-600 text-white font-medium hover:bg-rose-700 cursor-pointer"
              >
                Reject
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleAdmissionAction(inspectStudent, 'APPROVED', approvePlan)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" /> Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
