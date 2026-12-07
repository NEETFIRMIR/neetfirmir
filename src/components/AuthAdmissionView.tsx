import React, { useState } from 'react';
import { signInWithPopup, type User } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { ArrowLeft, CheckCircle2, Clock, LogOut, Moon, ShieldAlert, Sun, XCircle } from 'lucide-react';
import { INDIAN_STATES } from '../data/syllabus';
import { LANGUAGE_LABELS, TRANSLATIONS } from '../i18n/translations';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  formatFirestoreDate,
  generateStudentCodes,
  googleProvider,
  handleFirestoreError,
} from '../lib/firebase';
import {
  OperationType,
  type CurrentClass,
  type Language,
  type UserProfile,
} from '../types';

interface Props {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  firebaseUser: User | null;
  profile: UserProfile | null;
  initialMode: 'login' | 'register';
  onBack: () => void;
  onProfileCreated: () => Promise<void>;
  onLogout: () => Promise<void>;
}

const CLASS_OPTIONS: CurrentClass[] = ['Class 11', 'Class 12', 'Class 12 Passed', 'NEET Dropper'];

export const AuthAdmissionView: React.FC<Props> = ({
  lang,
  onChangeLang,
  firebaseUser,
  profile,
  initialMode,
  onBack,
  onProfileCreated,
  onLogout,
}) => {
  const t = TRANSLATIONS[lang];
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('neet_auth_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const toggleTheme = () => {
    setDarkMode((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('neet_auth_theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [fullName, setFullName] = useState(firebaseUser?.displayName || '');
  const [mobile, setMobile] = useState('');
  const [stateName, setStateName] = useState('Maharashtra');
  const [city, setCity] = useState('');
  const [currentClass, setCurrentClass] = useState<CurrentClass>('Class 12');
  const [neetYear, setNeetYear] = useState<number>(2026);
  const [prefLang, setPrefLang] = useState<Language>(lang);
  const [dailyTarget, setDailyTarget] = useState<number>(180);

  const handleGoogleSignIn = async () => {
    setError(null);
    setBusy(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user.displayName && !fullName) {
        setFullName(cred.user.displayName);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sign-in failed. Please try again.';
      if (!msg.includes('popup-closed-by-user')) {
        setError(msg);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSubmitAdmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    setError(null);

    const trimmedName = fullName.trim();
    const trimmedMobile = mobile.trim();
    const trimmedCity = city.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(trimmedMobile)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!trimmedCity) {
      setError('Please enter your city or town.');
      return;
    }

    setBusy(true);
    const { studentId, applicationId } = generateStudentCodes(firebaseUser.uid);
    const isAdminEmail =
      firebaseUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase() &&
      firebaseUser.emailVerified;

    const path = `users/${firebaseUser.uid}`;
    try {
      await setDoc(doc(db, 'users', firebaseUser.uid), {
        uid: firebaseUser.uid,
        studentId: isAdminEmail ? 'ADM000001' : studentId,
        applicationId,
        fullName: trimmedName.slice(0, 120),
        email: (firebaseUser.email || '').slice(0, 160),
        mobile: trimmedMobile.slice(0, 20),
        state: stateName.slice(0, 80),
        city: trimmedCity.slice(0, 80),
        currentClass,
        neetYear,
        preferredLanguage: prefLang,
        photoUrl: (firebaseUser.photoURL || '').slice(0, 500),
        role: isAdminEmail ? 'super_admin' : 'student',
        admissionStatus: isAdminEmail ? 'APPROVED' : 'PENDING',
        membershipPlan: isAdminEmail ? 'YEARLY' : 'FREE',
        dailyStudyTargetMins: dailyTarget,
        todayStudyMins: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      onChangeLang(prefLang);
      await onProfileCreated();
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch (wrapped) {
        setError(wrapped instanceof Error ? wrapped.message : 'Unable to submit application.');
      }
    } finally {
      setBusy(false);
    }
  };

  // Status screen for signed-in users whose admission is PENDING / REJECTED / SUSPENDED
  if (firebaseUser && profile && profile.admissionStatus !== 'APPROVED') {
    const isPending = profile.admissionStatus === 'PENDING';
    const isRejected = profile.admissionStatus === 'REJECTED';
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 transition-colors ${darkMode ? 'hero-navy-surface' : 'surface-dot-grid'}`}>
        <div className={`max-w-lg w-full border rounded-2xl p-8 shadow-2xl ${darkMode ? 'bg-[#0F172A] border-white/12 text-white shadow-black/50' : 'bg-white border-slate-200 text-slate-900 shadow-slate-900/10'}`}>
          <div className={`flex items-center justify-between pb-5 border-b ${darkMode ? 'border-white/10' : 'border-slate-200'}`}>
            <span className={`inline-flex items-center gap-2 text-base font-bold ${darkMode ? 'text-white' : 'text-[#0F172A]'}`}>
              <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
                <rect width="28" height="28" rx="6" fill="#059669" />
                <path d="M9 19V9l10 10V9" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{t.brandShort}</span>
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle dark or light mode"
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${darkMode ? 'border-white/15 bg-white/8 text-amber-300 hover:bg-white/15' : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={onLogout}
                className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer ${darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <LogOut className="w-3.5 h-3.5" />
                {t.logout}
              </button>
            </div>
          </div>

          <div className="mt-6">
            {isPending ? (
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" />
              </div>
            ) : isRejected ? (
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
                <XCircle className="w-6 h-6" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
                <ShieldAlert className="w-6 h-6" />
              </div>
            )}
            <h1 className="text-2xl font-bold text-[#0F172A]">
              {isPending ? t.pendingTitle : isRejected ? t.rejectedTitle : t.suspendedTitle}
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {isPending
                ? t.pendingMsg
                : isRejected
                ? 'Your admission application was not approved by the administrator.'
                : 'Your student account is currently suspended. Please contact your coaching administrator.'}
            </p>

            {profile.rejectionReason && (
              <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-800">
                <span className="font-semibold">Admin Reason: </span>
                {profile.rejectionReason}
              </div>
            )}

            <dl className="mt-6 divide-y divide-slate-200 border border-slate-200 rounded-xl text-sm overflow-hidden">
              <div className="px-4 py-3 flex justify-between bg-slate-50/70">
                <dt className="text-slate-500">Application ID</dt>
                <dd className="font-mono tabular-nums font-semibold text-slate-900">{profile.applicationId}</dd>
              </div>
              <div className="px-4 py-3 flex justify-between">
                <dt className="text-slate-500">{t.studentId}</dt>
                <dd className="font-mono tabular-nums font-semibold text-slate-900">{profile.studentId}</dd>
              </div>
              <div className="px-4 py-3 flex justify-between bg-slate-50/70">
                <dt className="text-slate-500">Student Name</dt>
                <dd className="font-medium text-slate-900">{profile.fullName}</dd>
              </div>
              <div className="px-4 py-3 flex justify-between">
                <dt className="text-slate-500">Class / NEET Year</dt>
                <dd className="text-slate-900 tabular-nums">{profile.currentClass} · {profile.neetYear}</dd>
              </div>
              <div className="px-4 py-3 flex justify-between bg-slate-50/70">
                <dt className="text-slate-500">Submitted On</dt>
                <dd className="text-slate-900">{formatFirestoreDate(profile.createdAt)}</dd>
              </div>
              <div className="px-4 py-3 flex justify-between">
                <dt className="text-slate-500">{t.admissionStatus}</dt>
                <dd className={`font-semibold font-mono text-xs self-center ${isPending ? 'text-amber-700' : 'text-rose-700'}`}>
                  {profile.admissionStatus}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-xs text-slate-500">
              Protected study modules, MCQ practice, and online examinations unlock automatically once an Admin approves your account.
            </p>
            <button
              type="button"
              onClick={onProfileCreated}
              className="mt-4 w-full py-3 px-4 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#16243B] transition-colors cursor-pointer"
            >
              Refresh Admission Status
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:grid lg:grid-cols-12">
      {/* Left Desktop Editorial Navy Panel */}
      <aside className="hidden lg:flex lg:col-span-5 hero-navy-surface text-white p-10 xl:p-12 flex-col justify-between border-r border-white/10">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'mr' ? 'मुख्य पृष्ठावर परत' : lang === 'hi' ? 'मुख्य पृष्ठ पर वापस' : 'Back to Home'}</span>
          </button>

          <div className="mt-14 flex items-center gap-3">
            <svg viewBox="0 0 28 28" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="7" fill="#059669" />
              <path d="M9 19V9l10 10V9" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-xl font-bold tracking-tight">{t.brandShort}</span>
          </div>

          <h2 className="mt-8 text-3xl xl:text-4xl font-bold tracking-tight leading-tight">
            {lang === 'mr'
              ? 'तुमच्या NEET-UG यशाचा सुरक्षित आणि शिस्तबद्ध मार्ग.'
              : lang === 'hi'
              ? 'आपकी NEET-UG सफलता का सुरक्षित और व्यवस्थित मार्ग।'
              : 'Your disciplined, private portal for NEET-UG mastery.'}
          </h2>
          <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-md">
            {t.tagline}
          </p>

          <div className="mt-10 space-y-4 text-sm text-slate-200 border-t border-white/10 pt-8">
            {[
              lang === 'mr'
                ? 'English, मराठी आणि हिन्दीमध्ये संपूर्ण अभ्यास साहित्य'
                : lang === 'hi'
                ? 'English, मराठी और हिन्दी में संपूर्ण अध्ययन सामग्री'
                : 'Trilingual NCERT notes, MCQs & explanations (EN · MR · HI)',
              lang === 'mr'
                ? 'प्रत्येक विद्यार्थ्यासाठी अद्वितीय Student ID आणि सुरक्षित डेटा'
                : lang === 'hi'
                ? 'प्रत्येक छात्र के लिए विशिष्ट Student ID और सुरक्षित डेटा'
                : 'Unique Student ID with strict per-student data isolation',
              lang === 'mr'
                ? 'वास्तविक CBT टाइमर, +4/−1 गुणांकन आणि प्रगती आलेख'
                : lang === 'hi'
                ? 'वास्तविक CBT टाइमर, +4/−1 अंकन और प्रगति विश्लेषण'
                : 'Authentic CBT mock engine with +4/−1 marking & analytics',
            ].map((point, idx) => (
              <div key={point} className="flex items-start gap-3">
                <span className="font-mono text-xs text-emerald-400 font-semibold mt-0.5">
                  0{idx + 1}
                </span>
                <span className="text-slate-300 text-xs sm:text-sm leading-relaxed">{point}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <svg viewBox="0 0 320 56" className="w-full h-12 opacity-80" fill="none" aria-hidden="true">
            <path
              d="M 0 28 C 32 4, 68 4, 96 28 C 124 52, 160 52, 188 28 C 216 4, 252 4, 280 28 C 296 42, 308 42, 320 28"
              stroke="#10B981"
              strokeWidth="1.8"
            />
            <path
              d="M 0 28 C 32 52, 68 52, 96 28 C 124 4, 160 4, 188 28 C 216 52, 252 52, 280 28 C 296 14, 308 14, 320 28"
              stroke="#64748B"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          </svg>
          <p className="mt-3 text-[11px] font-mono text-slate-400">
            Physics 180 · Chemistry 180 · Biology 360
          </p>
        </div>
      </aside>

      {/* Right Interactive Auth / Registration Column */}
      <div className={`flex-1 lg:col-span-7 flex flex-col transition-colors ${darkMode ? 'bg-[#091220] text-slate-100' : 'surface-dot-grid text-slate-900'}`}>
        <header className={`backdrop-blur border-b px-6 h-16 flex items-center justify-between gap-3 transition-colors ${darkMode ? 'bg-[#0F172A]/90 border-white/10' : 'bg-white/90 border-slate-200'}`}>
          <button
            type="button"
            onClick={onBack}
            className={`lg:invisible inline-flex items-center gap-2 text-sm font-medium cursor-pointer ${darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-[#0F172A]'}`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.brandShort}</span>
          </button>

          <div className="flex items-center gap-2.5">
            {/* Dark / White Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                darkMode
                  ? 'bg-white/8 border-white/15 text-amber-300 hover:bg-white/14'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{darkMode ? (lang === 'mr' ? 'व्हाइट मोड' : lang === 'hi' ? 'लाइट मोड' : 'Light') : (lang === 'mr' ? 'डार्क मोड' : lang === 'hi' ? 'डार्क मोड' : 'Dark')}</span>
            </button>

            <div className={`inline-flex items-center gap-1 p-1 rounded-lg ${darkMode ? 'bg-white/8' : 'bg-slate-100'}`}>
              {(['en', 'mr', 'hi'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    onChangeLang(code);
                    setPrefLang(code);
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                    lang === code
                      ? darkMode
                        ? 'bg-emerald-600 text-white font-semibold'
                        : 'bg-white text-[#0F172A] shadow-sm font-semibold'
                      : darkMode
                      ? 'text-slate-300 hover:text-white'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {LANGUAGE_LABELS[code]}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
          <div className={`max-w-xl w-full border rounded-2xl p-7 sm:p-9 shadow-xl transition-colors ${darkMode ? 'bg-[#0F172A] border-white/12 text-white shadow-black/40' : 'bg-white border-slate-200 text-slate-900 shadow-slate-900/5'}`}>
            {!firebaseUser ? (
              <>
                <div className={`flex items-center gap-1 p-1 rounded-lg mb-6 ${darkMode ? 'bg-[#091220] border border-white/10' : 'bg-slate-100'}`}>
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      mode === 'login'
                        ? darkMode
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white text-[#0F172A] shadow-sm'
                        : darkMode
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {t.studentLogin} / Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      mode === 'register'
                        ? darkMode
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white text-[#0F172A] shadow-sm'
                        : darkMode
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {t.applyAdmission}
                  </button>
                </div>

                <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-[#0F172A]'}`}>
                  {mode === 'login'
                    ? lang === 'mr'
                      ? 'तुमच्या खात्यात लॉगिन करा'
                      : lang === 'hi'
                      ? 'अपने खाते में लॉगिन करें'
                      : 'Sign in to your account'
                    : lang === 'mr'
                    ? 'नवीन विद्यार्थी प्रवेश अर्ज'
                    : lang === 'hi'
                    ? 'नया छात्र प्रवेश आवेदन'
                    : 'New Student Admission Registration'}
                </h1>
                <p className={`mt-2 text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {mode === 'login'
                    ? 'Authenticate securely with your verified Google account. Approved students go straight to their personal dashboard; administrators enter the Admin Console.'
                    : 'Step 1: Verify your identity with Google Sign-In. Step 2: Complete your NEET-UG admission details to receive your unique Student ID.'}
                </p>

                {error && (
                  <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
                    {error}
                  </div>
                )}

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleGoogleSignIn}
                  className={`mt-6 w-full py-3.5 px-4 rounded-xl disabled:opacity-60 text-sm font-semibold flex items-center justify-center gap-3 shadow-md transition-colors cursor-pointer ${
                    darkMode
                      ? 'bg-white hover:bg-slate-100 text-[#091220] shadow-black/30'
                      : 'bg-[#0F172A] hover:bg-[#16243B] text-white shadow-slate-900/10'
                  }`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.8c2.2-2.1 3.6-5.2 3.6-8.8z" />
                    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.8-3c-1.1.7-2.5 1.2-4.2 1.2-3.2 0-6-2.2-7-5.1H1.1v3.1C3.1 21.3 7.2 24 12 24z" />
                    <path fill="#FBBC05" d="M5 14.2c-.2-.7-.4-1.5-.4-2.2s.1-1.5.4-2.2V6.7H1.1C.4 8.3 0 10.1 0 12s.4 3.7 1.1 5.3l3.9-3.1z" />
                    <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.2 0 3.1 2.7 1.1 6.7l3.9 3.1c1-2.9 3.8-5 7-5z" />
                  </svg>
                  <span>{busy ? 'Authenticating...' : 'Continue with Google'}</span>
                </button>

                <div className={`mt-6 pt-5 border-t text-xs space-y-1.5 ${darkMode ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                  <p>
                    <strong className={darkMode ? 'text-slate-200' : 'text-slate-700'}>Security:</strong> Session identity is derived strictly from verified Firebase Auth tokens, never browser-supplied Student IDs.
                  </p>
                  <p>
                    Want email/mobile password login later? Enable Email/Password provider in your Firebase Console Authentication settings.
                  </p>
                </div>
              </>
            ) : (
              <form onSubmit={handleSubmitAdmission} className={`space-y-4 ${darkMode ? 'text-slate-900 bg-white rounded-xl p-5' : ''}`}>
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#059669] mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified: {firebaseUser.email}</span>
                  </div>
                  <h1 className="text-xl font-bold text-[#0F172A]">Complete Admission Application</h1>
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  {t.logout}
                </button>
              </div>

              {error && (
                <div className="rounded-lg bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Kulkarni"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    maxLength={20}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">State *</label>
                  <select
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">City / Town *</label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Pune"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Current Class *</label>
                  <select
                    value={currentClass}
                    onChange={(e) => setCurrentClass(e.target.value as CurrentClass)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {CLASS_OPTIONS.map((cls) => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">NEET Exam Year *</label>
                  <select
                    value={neetYear}
                    onChange={(e) => setNeetYear(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white font-mono focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {[2026, 2027, 2028, 2029].map((yr) => (
                      <option key={yr} value={yr}>{yr}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Preferred Language *</label>
                  <select
                    value={prefLang}
                    onChange={(e) => setPrefLang(e.target.value as Language)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="en">English</option>
                    <option value="mr">मराठी (Marathi)</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Daily Study Target (mins)</label>
                  <input
                    type="number"
                    min={30}
                    max={720}
                    step={15}
                    value={dailyTarget}
                    onChange={(e) => setDailyTarget(Math.max(30, Math.min(720, Number(e.target.value) || 180)))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="mt-2 w-full py-3 px-4 rounded-lg bg-[#059669] hover:bg-[#047857] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {busy ? 'Submitting Application...' : 'Submit Admission Application'}
              </button>
            </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
