import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { AuthAdmissionView } from './components/AuthAdmissionView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LandingPage } from './components/LandingPage';
import { OfflineIndicator } from './components/PWAComponents';
import { AdminDashboardShell } from './components/admin/AdminDashboardShell';
import { StudentDashboardShell } from './components/student/StudentDashboardShell';
import { DEFAULT_PLATFORM_SETTINGS } from './data/starterQuestions';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  generateStudentCodes,
  handleFirestoreError,
} from './lib/firebase';
import {
  OperationType,
  type Announcement,
  type AuditLog,
  type ImportBatch,
  type Language,
  type PlatformSettings,
  type Question,
  type StudentAnswer,
  type StudentBookmark,
  type StudentNote,
  type StudyMaterialDoc,
  type SyllabusItemDoc,
  type StudyPlan,
  type TestAttempt,
  type TestTemplate,
  type UserProfile,
} from './types';

function readInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('neet_smart_lang');
    if (saved === 'en' || saved === 'mr' || saved === 'hi') return saved;
  } catch {
    // ignore storage restriction
  }
  return 'en';
}

const SETTINGS_CACHE_KEY = 'neet_platform_settings_cache';

function readCachedSettings(): PlatformSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PlatformSettings>;
      if (parsed && typeof parsed === 'object') {
        return { ...DEFAULT_PLATFORM_SETTINGS, ...parsed };
      }
    }
  } catch {
    // ignore storage/parse restriction
  }
  return { ...DEFAULT_PLATFORM_SETTINGS };
}

function sortDescByCreatedAt<T extends { createdAt?: unknown }>(arr: T[]): T[] {
  return arr.sort((a, b) => {
    const ta =
      a.createdAt && typeof a.createdAt === 'object' && 'toMillis' in a.createdAt
        ? (a.createdAt as { toMillis: () => number }).toMillis()
        : 0;
    const tb =
      b.createdAt && typeof b.createdAt === 'object' && 'toMillis' in b.createdAt
        ? (b.createdAt as { toMillis: () => number }).toMillis()
        : 0;
    return tb - ta;
  });
}

function AppContent() {
  const [lang, setLang] = useState<Language>(readInitialLanguage);
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loadingData, setLoadingData] = useState(false);

  const [viewMode, setViewMode] = useState<'landing' | 'auth'>('landing');
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'register'>('login');
  const [portalMode, setPortalMode] = useState<'student' | 'admin'>('student');

  const [settings, setSettings] = useState<PlatformSettings>(readCachedSettings);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [templates, setTemplates] = useState<TestTemplate[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [studyMaterials, setStudyMaterials] = useState<StudyMaterialDoc[]>([]);
  const [syllabusItems, setSyllabusItems] = useState<SyllabusItemDoc[]>([]);

  const [studentAttempts, setStudentAttempts] = useState<TestAttempt[]>([]);
  const [studentAnswers, setStudentAnswers] = useState<StudentAnswer[]>([]);
  const [studentBookmarks, setStudentBookmarks] = useState<StudentBookmark[]>([]);
  const [studentNotes, setStudentNotes] = useState<StudentNote[]>([]);
  const [studyPlans, setStudyPlans] = useState<StudyPlan[]>([]);

  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [importBatches, setImportBatches] = useState<ImportBatch[]>([]);
  const [allAttempts, setAllAttempts] = useState<TestAttempt[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  const handleChangeLang = (next: Language) => {
    setLang(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem('neet_smart_lang', next);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const loadUserProfile = useCallback(async (user: User): Promise<UserProfile | null> => {
    try {
      const ref = doc(db, 'users', user.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data() as UserProfile;
        setProfile(data);
        if (
          data.preferredLanguage === 'en' ||
          data.preferredLanguage === 'mr' ||
          data.preferredLanguage === 'hi'
        ) {
          setLang(data.preferredLanguage);
        }
        return data;
      }

      if (
        user.emailVerified &&
        user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
      ) {
        const { studentId, applicationId } = generateStudentCodes(user.uid);
        const adminPayload: Record<string, unknown> = {
          uid: user.uid,
          studentId,
          applicationId,
          fullName: (user.displayName || 'Super Admin').slice(0, 120),
          email: (user.email || BOOTSTRAPPED_ADMIN_EMAIL).slice(0, 160),
          mobile: '',
          state: 'Maharashtra',
          city: 'Pune',
          currentClass: 'Class 12 Passed',
          neetYear: 2026,
          preferredLanguage: readInitialLanguage(),
          photoUrl: (user.photoURL || '').slice(0, 500),
          role: 'super_admin',
          admissionStatus: 'APPROVED',
          membershipPlan: 'YEARLY',
          dailyStudyTargetMins: 180,
          todayStudyMins: 0,
          approvedBy: 'system',
          approvedAt: new Date().toISOString(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(ref, adminPayload);
        const createdSnap = await getDoc(ref);
        if (createdSnap.exists()) {
          const data = createdSnap.data() as UserProfile;
          setProfile(data);
          return data;
        }
      }

      setProfile(null);
      return null;
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, `users/${user.uid}`);
    }
  }, []);

  const loadSettings = useCallback(async () => {
    try {
      const snap = await getDoc(doc(db, 'platform_settings', 'global'));
      if (snap.exists()) {
        const merged: PlatformSettings = {
          ...DEFAULT_PLATFORM_SETTINGS,
          ...(snap.data() as Partial<PlatformSettings>),
        };
        setSettings(merged);
        try {
          const { updatedAt: _omit, ...cacheable } = merged;
          localStorage.setItem(SETTINGS_CACHE_KEY, JSON.stringify(cacheable));
        } catch {
          // ignore quota error (e.g. large QR image)
        }
      }
    } catch {
      // Keep cached/default settings if unavailable
    }
  }, []);

  const loadStudentData = useCallback(async (userProfile: UserProfile) => {
    const uid = userProfile.uid;
    const isAdmin = userProfile.role === 'super_admin' || userProfile.role === 'content_admin';
    try {
      const questionsQuery = isAdmin
        ? query(collection(db, 'questions'), limit(500))
        : query(
            collection(db, 'questions'),
            where('isActive', '==', true),
            where('isArchived', '==', false),
            limit(500)
          );

      const templatesQuery = isAdmin
        ? query(collection(db, 'test_templates'), limit(100))
        : query(collection(db, 'test_templates'), where('isActive', '==', true), limit(100));

      const announcementsQuery = isAdmin
        ? query(collection(db, 'announcements'), limit(50))
        : query(collection(db, 'announcements'), where('isActive', '==', true), limit(25));

      const materialsQuery = isAdmin
        ? query(collection(db, 'study_materials'), limit(200))
        : query(collection(db, 'study_materials'), where('isActive', '==', true), limit(200));

      const syllabusQuery = isAdmin
        ? query(collection(db, 'syllabus_items'), limit(100))
        : query(collection(db, 'syllabus_items'), where('isActive', '==', true), limit(100));

      const [qSnap, tSnap, annSnap, matSnap, sylSnap, attSnap, ansSnap, bmSnap, noteSnap, planSnap] =
        await Promise.all([
          getDocs(questionsQuery),
          getDocs(templatesQuery),
          getDocs(announcementsQuery),
          getDocs(materialsQuery),
          getDocs(syllabusQuery),
          getDocs(query(collection(db, 'test_attempts'), where('userId', '==', uid), limit(100))),
          getDocs(query(collection(db, 'student_answers'), where('userId', '==', uid), limit(500))),
          getDocs(query(collection(db, 'student_bookmarks'), where('userId', '==', uid), limit(300))),
          getDocs(query(collection(db, 'student_notes'), where('userId', '==', uid), limit(200))),
          getDocs(query(collection(db, 'study_plans'), where('userId', '==', uid), limit(200))),
        ]);

      setQuestions(qSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Question, 'id'>) })));
      setTemplates(tSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestTemplate, 'id'>) })));
      setAnnouncements(
        sortDescByCreatedAt(
          annSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Announcement, 'id'>) }))
        )
      );
      setStudyMaterials(
        matSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudyMaterialDoc, 'id'>) }))
      );
      setSyllabusItems(
        sylSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SyllabusItemDoc, 'id'>) }))
      );
      setStudentAttempts(
        sortDescByCreatedAt(
          attSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestAttempt, 'id'>) }))
        )
      );
      setStudentAnswers(
        sortDescByCreatedAt(
          ansSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudentAnswer, 'id'>) }))
        )
      );
      setStudentBookmarks(
        sortDescByCreatedAt(
          bmSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudentBookmark, 'id'>) }))
        )
      );
      setStudentNotes(
        sortDescByCreatedAt(
          noteSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudentNote, 'id'>) }))
        )
      );
      setStudyPlans(
        sortDescByCreatedAt(
          planSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudyPlan, 'id'>) }))
        )
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'student_workspace');
    }
  }, []);

  const loadAdminData = useCallback(async (userProfile: UserProfile) => {
    const isSuper = userProfile.role === 'super_admin';
    const isContent = isSuper || userProfile.role === 'content_admin';
    if (!isContent) return;

    try {
      const [qSnap, bSnap, tSnap, annSnap, matSnap, sylSnap] = await Promise.all([
        getDocs(query(collection(db, 'questions'), limit(500))),
        getDocs(query(collection(db, 'import_batches'), orderBy('createdAt', 'desc'), limit(50))),
        getDocs(query(collection(db, 'test_templates'), limit(100))),
        getDocs(query(collection(db, 'announcements'), limit(50))),
        getDocs(query(collection(db, 'study_materials'), limit(200))),
        getDocs(query(collection(db, 'syllabus_items'), limit(100))),
      ]);

      setQuestions(qSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Question, 'id'>) })));
      setImportBatches(bSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ImportBatch, 'id'>) })));
      setTemplates(tSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestTemplate, 'id'>) })));
      setAnnouncements(
        sortDescByCreatedAt(
          annSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Announcement, 'id'>) }))
        )
      );
      setStudyMaterials(
        matSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudyMaterialDoc, 'id'>) }))
      );
      setSyllabusItems(
        sylSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SyllabusItemDoc, 'id'>) }))
      );

      if (isSuper) {
        const [uSnap, attSnap, logSnap] = await Promise.all([
          getDocs(query(collection(db, 'users'), limit(500))),
          getDocs(query(collection(db, 'test_attempts'), limit(300))),
          getDocs(query(collection(db, 'audit_logs'), orderBy('createdAt', 'desc'), limit(100))),
        ]);
        setAllUsers(sortDescByCreatedAt(uSnap.docs.map((d) => d.data() as UserProfile)));
        setAllAttempts(
          sortDescByCreatedAt(
            attSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestAttempt, 'id'>) }))
          )
        );
        setAuditLogs(logSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AuditLog, 'id'>) })));
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'admin_workspace');
    }
  }, []);

  const refreshAllForUser = useCallback(
    async (user: User, setDefaultPortal = false) => {
      setLoadingData(true);
      try {
        await loadSettings();
        const loadedProfile = await loadUserProfile(user);
        if (loadedProfile && loadedProfile.admissionStatus === 'APPROVED') {
          const isAdmin =
            loadedProfile.role === 'super_admin' || loadedProfile.role === 'content_admin';
          if (setDefaultPortal) {
            setPortalMode(isAdmin ? 'admin' : 'student');
          }
          await loadStudentData(loadedProfile);
          if (isAdmin) {
            await loadAdminData(loadedProfile);
          }
        }
      } finally {
        setLoadingData(false);
      }
    },
    [loadSettings, loadUserProfile, loadStudentData, loadAdminData]
  );

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        await refreshAllForUser(user, true);
      } else {
        setProfile(null);
        setQuestions([]);
        setTemplates([]);
        setAnnouncements([]);
        setStudyMaterials([]);
        setSyllabusItems([]);
        setStudentAttempts([]);
        setStudentAnswers([]);
        setStudentBookmarks([]);
        setStudentNotes([]);
        setStudyPlans([]);
        setAllUsers([]);
        setImportBatches([]);
        setAllAttempts([]);
        setAuditLogs([]);
        await loadSettings();
      }
      setAuthReady(true);
    });
    return unsub;
  }, [refreshAllForUser, loadSettings]);

  const handleLogout = async () => {
    await signOut(auth);
    setViewMode('landing');
    setPortalMode('student');
  };

  if (!authReady || (firebaseUser && loadingData && !profile)) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="text-center space-y-2">
          <p className="text-base font-bold text-[#0F172A]">NEET Smart Learning System</p>
          <p className="text-xs text-slate-500">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  if (firebaseUser && profile && profile.admissionStatus === 'APPROVED') {
    const isAdmin = profile.role === 'super_admin' || profile.role === 'content_admin';
    if (isAdmin && portalMode === 'admin') {
      return (
        <>
          <AdminDashboardShell
            lang={lang}
            onChangeLang={handleChangeLang}
            profile={profile}
            settings={settings}
            users={allUsers}
            questions={questions}
            importBatches={importBatches}
            templates={templates}
            attempts={allAttempts}
            announcements={announcements}
            studyMaterials={studyMaterials}
            syllabusItems={syllabusItems}
            auditLogs={auditLogs}
            onRefreshAdminData={async () => {
              await loadSettings();
              await loadAdminData(profile);
            }}
            onSwitchToStudent={async () => {
              await loadStudentData(profile);
              setPortalMode('student');
            }}
            onLogout={handleLogout}
          />
          <OfflineIndicator lang={lang} />
        </>
      );
    }

    return (
      <>
        <StudentDashboardShell
          lang={lang}
          onChangeLang={handleChangeLang}
          profile={profile}
          settings={settings}
          questions={questions}
          templates={templates}
          attempts={studentAttempts}
          answers={studentAnswers}
          bookmarks={studentBookmarks}
          notes={studentNotes}
          studyPlans={studyPlans}
          announcements={announcements}
          studyMaterials={studyMaterials}
          syllabusItems={syllabusItems}
          onRefreshStudentData={() => loadStudentData(profile)}
          onRefreshProfile={async () => {
            await loadUserProfile(firebaseUser);
          }}
          onSwitchToAdmin={
            isAdmin
              ? async () => {
                  await loadAdminData(profile);
                  setPortalMode('admin');
                }
              : undefined
          }
          onLogout={handleLogout}
        />
        <OfflineIndicator lang={lang} />
      </>
    );
  }

  if (firebaseUser || viewMode === 'auth') {
    return (
      <>
        <AuthAdmissionView
          lang={lang}
          onChangeLang={handleChangeLang}
          firebaseUser={firebaseUser}
          profile={profile}
          initialMode={authInitialMode}
          onBack={() => setViewMode('landing')}
          onProfileCreated={async () => {
            if (auth.currentUser) {
              await refreshAllForUser(auth.currentUser, true);
            }
          }}
          onLogout={handleLogout}
        />
        <OfflineIndicator lang={lang} />
      </>
    );
  }

  return (
    <>
      <LandingPage
        lang={lang}
        onChangeLang={handleChangeLang}
        settings={settings}
        onOpenAuth={(mode) => {
          setAuthInitialMode(mode);
          setViewMode('auth');
        }}
      />
      <OfflineIndicator lang={lang} />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
