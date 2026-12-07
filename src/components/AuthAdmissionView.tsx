import React, { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  LogOut,
  Moon,
  ShieldAlert,
  Sun,
  User as UserIcon,
  XCircle,
} from 'lucide-react';
import { INDIAN_STATES } from '../data/syllabus';
import { LANGUAGE_LABELS, TRANSLATIONS } from '../i18n/translations';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  formatFirestoreDate,
  generateRandomStudentCodes,
  generateStudentCodes,
  googleProvider,
  handleFirestoreError,
  resolveLoginIdToEmail,
  studentIdToAuthEmail,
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

function formatAuthError(err: unknown, lang: Language): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: string }).code || '')
      : '';
  const raw = err instanceof Error ? err.message : 'Authentication failed.';

  if (code === 'auth/operation-not-allowed' || raw.includes('operation-not-allowed')) {
    return lang === 'mr'
      ? 'Firebase Console मध्ये Email/Password लॉगिन सुरू नाही. कृपया Firebase Console → Authentication → Sign-in method → Email/Password → Enable करा.'
      : lang === 'hi'
      ? 'Firebase Console में Email/Password लॉगिन सक्षम नहीं है। कृपया Firebase Console → Authentication → Sign-in method → Email/Password → Enable करें।'
      : 'Email/Password sign-in is not enabled yet. Enable it in Firebase Console → Authentication → Sign-in method → Email/Password.';
  }
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/user-not-found' ||
    code === 'auth/wrong-password' ||
    raw.includes('invalid-credential')
  ) {
    return lang === 'mr'
      ? 'चुकीचा Student ID किंवा पासवर्ड. कृपया तपासून पुन्हा प्रयत्न करा.'
      : lang === 'hi'
      ? 'गलत Student ID या पासवर्ड। कृपया जांचकर पुनः प्रयास करें।'
      : 'Invalid Student ID or password. Please check your credentials and try again.';
  }
  if (code === 'auth/weak-password') {
    return lang === 'mr'
      ? 'पासवर्ड किमान 6 अक्षरांचा असावा.'
      : lang === 'hi'
      ? 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।'
      : 'Password must be at least 6 characters long.';
  }
  if (code === 'auth/too-many-requests') {
    return lang === 'mr'
      ? 'अनेक चुकीचे प्रयत्न झाले आहेत. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.'
      : lang === 'hi'
      ? 'बहुत अधिक प्रयास हुए हैं। कृपया कुछ समय बाद पुनः प्रयास करें।'
      : 'Too many failed attempts. Please wait a moment and try again.';
  }
  return raw;
}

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
  const [copiedId, setCopiedId] = useState(false);

  // Student ID + Password Login state
  const [loginId, setLoginId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPwd, setShowLoginPwd] = useState(false);

  // Registration & Admission form state
  const [fullName, setFullName] = useState(firebaseUser?.displayName || '');
  const [contactEmail, setContactEmail] = useState(firebaseUser?.email || '');
  const [mobile, setMobile] = useState('');
  const [stateName, setStateName] = useState('Maharashtra');
  const [city, setCity] = useState('');
  const [currentClass, setCurrentClass] = useState<CurrentClass>('Class 12');
  const [neetYear, setNeetYear] = useState<number>(2026);
  const [prefLang, setPrefLang] = useState<Language>(lang);
  const [dailyTarget, setDailyTarget] = useState<number>(180);
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPwd, setShowRegPwd] = useState(false);

  const handleCopyStudentId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Clipboard blocked in restricted frame
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setBusy(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user.displayName && !fullName) {
        setFullName(cred.user.displayName);
      }
      if (cred.user.email && !contactEmail) {
        setContactEmail(cred.user.email);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sign-in failed. Please try again.';
      if (!msg.includes('popup-closed-by-user')) {
        setError(formatAuthError(err, lang));
      }
    } finally {
      setBusy(false);
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanedId = loginId.trim();
    if (cleanedId.length < 3) {
      setError(
        lang === 'mr'
          ? 'कृपया तुमचा Student ID (उदा. STU123456) प्रविष्ट करा.'
          : lang === 'hi'
          ? 'कृपया अपना Student ID (जैसे STU123456) दर्ज करें।'
          : 'Please enter your Student ID (e.g., STU123456) or email.'
      );
      return;
    }
    if (loginPassword.length < 6) {
      setError(
        lang === 'mr'
          ? 'कृपया वैध पासवर्ड प्रविष्ट करा (किमान 6 अक्षरे).'
          : lang === 'hi'
          ? 'कृपया सही पासवर्ड दर्ज करें (कम से कम 6 अक्षर)।'
          : 'Please enter your password (at least 6 characters).'
      );
      return;
    }

    setBusy(true);
    try {
      const authEmail = resolveLoginIdToEmail(cleanedId);
      await signInWithEmailAndPassword(auth, authEmail, loginPassword);
    } catch (err: unknown) {
      setError(formatAuthError(err, lang));
    } finally {
      setBusy(false);
    }
  };

  // Direct registration: creates Firebase Auth Email/Password account keyed by generated Student ID
  const handleDirectPasswordRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = fullName.trim();
    const trimmedMobile = mobile.trim();
    const trimmedCity = city.trim();
    const trimmedEmail = contactEmail.trim();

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
    if (regPassword.length < 6) {
      setError(
        lang === 'mr'
          ? 'पासवर्ड किमान 6 अक्षरांचा असावा.'
          : lang === 'hi'
          ? 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।'
          : 'Password must be at least 6 characters long.'
      );
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setError(
        lang === 'mr'
          ? 'दोन्ही पासवर्ड जुळत नाहीत.'
          : lang === 'hi'
          ? 'दोनों पासवर्ड मेल नहीं खाते।'
          : 'Passwords do not match.'
      );
      return;
    }

    setBusy(true);
    try {
      let codes = generateRandomStudentCodes();
      let cred;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const authEmail = studentIdToAuthEmail(codes.studentId);
          cred = await createUserWithEmailAndPassword(auth, authEmail, regPassword);
          break;
        } catch (createErr: unknown) {
          const code =
            typeof createErr === 'object' && createErr !== null && 'code' in createErr
              ? String((createErr as { code?: string }).code || '')
              : '';
          if (code === 'auth/email-already-in-use' && attempt < 2) {
            codes = generateRandomStudentCodes();
            continue;
          }
          throw createErr;
        }
      }

      if (!cred) {
        throw new Error('Could not generate a unique Student ID. Please try again.');
      }

      try {
        await updateProfile(cred.user, { displayName: trimmedName.slice(0, 120) });
      } catch {
        // Non-blocking displayName sync
      }

      const path = `users/${cred.user.uid}`;
      const storedEmail = (trimmedEmail || studentIdToAuthEmail(codes.studentId)).slice(0, 160);
      try {
        await setDoc(doc(db, 'users', cred.user.uid), {
          uid: cred.user.uid,
          studentId: codes.studentId,
          applicationId: codes.applicationId,
          fullName: trimmedName.slice(0, 120),
          email: storedEmail,
          mobile: trimmedMobile.slice(0, 20),
          state: stateName.slice(0, 80),
          city: trimmedCity.slice(0, 80),
          currentClass,
          neetYear,
          preferredLanguage: prefLang,
          photoUrl: '',
          role: 'student',
          admissionStatus: 'PENDING',
          membershipPlan: 'FREE',
          dailyStudyTargetMins: dailyTarget,
          todayStudyMins: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (fsErr) {
        handleFirestoreError(fsErr, OperationType.CREATE, path);
      }

      onChangeLang(prefLang);
      await onProfileCreated();
    } catch (err: unknown) {
      setError(formatAuthError(err, lang));
    } finally {
      setBusy(false);
    }
  };

  // Admission submission for users who already signed in via Google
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
      <div
        className={`min-h-screen flex items-center justify-center p-6 transition-colors ${
          darkMode ? 'hero-navy-surface' : 'surface-dot-grid'
        }`}
      >
        <div
          className={`max-w-lg w-full border rounded-2xl p-8 shadow-2xl ${
            darkMode
              ? 'bg-[#0F172A] border-white/12 text-white shadow-black/50'
              : 'bg-white border-slate-200 text-slate-900 shadow-slate-900/10'
          }`}
        >
          <div
            className={`flex items-center justify-between pb-5 border-b ${
              darkMode ? 'border-white/10' : 'border-slate-200'
            }`}
          >
            <span
              className={`inline-flex items-center gap-2 text-base font-bold ${
                darkMode ? 'text-white' : 'text-[#0F172A]'
              }`}
            >
              <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
                <rect width="28" height="28" rx="6" fill="#059669" />
                <path
                  d="M9 19V9l10 10V9"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{t.brandShort}</span>
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle dark or light mode"
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  darkMode
                    ? 'border-white/15 bg-white/8 text-amber-300 hover:bg-white/15'
                    : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={onLogout}
                className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer ${
                  darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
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
            <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-[#0F172A]'}`}>
              {isPending ? t.pendingTitle : isRejected ? t.rejectedTitle : t.suspendedTitle}
            </h1>
            <p className={`mt-2 text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              {isPending
                ? t.pendingMsg
                : isRejected
                ? 'Your admission application was not approved by the administrator.'
                : 'Your student account is currently suspended. Please contact your coaching administrator.'}
            </p>

            {/* Prominent Copyable Default Login ID Callout */}
            <div
              className={`mt-5 rounded-xl p-4 border flex items-center justify-between gap-3 ${
                darkMode
                  ? 'bg-emerald-950/50 border-emerald-500/30'
                  : 'bg-emerald-50 border-emerald-200'
              }`}
            >
              <div>
                <p
                  className={`text-[11px] font-semibold uppercase tracking-wide ${
                    darkMode ? 'text-emerald-300' : 'text-emerald-800'
                  }`}
                >
                  {lang === 'mr'
                    ? 'तुमचा डिफॉल्ट Login ID (जतन करून ठेवा)'
                    : lang === 'hi'
                    ? 'आपका डिफ़ॉल्ट Login ID (सहेज कर रखें)'
                    : 'Your Default Login ID (Save This)'}
                </p>
                <p
                  className={`text-xl font-bold font-mono tabular-nums mt-0.5 ${
                    darkMode ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {profile.studentId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopyStudentId(profile.studentId)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer shrink-0"
              >
                {copiedId ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId ? 'Copied' : 'Copy ID'}</span>
              </button>
            </div>

            {profile.rejectionReason && (
              <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-800">
                <span className="font-semibold">Admin Reason: </span>
                {profile.rejectionReason}
              </div>
            )}

            <dl
              className={`mt-5 divide-y border rounded-xl text-sm overflow-hidden ${
                darkMode
                  ? 'divide-white/10 border-white/10'
                  : 'divide-slate-200 border-slate-200'
              }`}
            >
              <div className={`px-4 py-3 flex justify-between ${darkMode ? 'bg-white/4' : 'bg-slate-50/70'}`}>
                <dt className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Application ID</dt>
                <dd className="font-mono tabular-nums font-semibold">{profile.applicationId}</dd>
              </div>
              <div className="px-4 py-3 flex justify-between">
                <dt className={darkMode ? 'text-slate-400' : 'text-slate-500'}>{t.studentId}</dt>
                <dd className="font-mono tabular-nums font-semibold">{profile.studentId}</dd>
              </div>
              <div className={`px-4 py-3 flex justify-between ${darkMode ? 'bg-white/4' : 'bg-slate-50/70'}`}>
                <dt className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Student Name</dt>
                <dd className="font-medium">{profile.fullName}</dd>
              </div>
              <div className="px-4 py-3 flex justify-between">
                <dt className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Class / NEET Year</dt>
                <dd className="tabular-nums">
                  {profile.currentClass} · {profile.neetYear}
                </dd>
              </div>
              <div className={`px-4 py-3 flex justify-between ${darkMode ? 'bg-white/4' : 'bg-slate-50/70'}`}>
                <dt className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Submitted On</dt>
                <dd>{formatFirestoreDate(profile.createdAt)}</dd>
              </div>
              <div className="px-4 py-3 flex justify-between">
                <dt className={darkMode ? 'text-slate-400' : 'text-slate-500'}>{t.admissionStatus}</dt>
                <dd
                  className={`font-semibold font-mono text-xs self-center ${
                    isPending ? 'text-amber-500' : 'text-rose-500'
                  }`}
                >
                  {profile.admissionStatus}
                </dd>
              </div>
            </dl>

            <p className={`mt-5 text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {lang === 'mr'
                ? 'अ‍ॅडमिन मंजुरीनंतर तुम्ही तुमचा Student ID व पासवर्ड वापरून थेट डॅशबोर्डवर लॉगिन करू शकता.'
                : lang === 'hi'
                ? 'एडमिन स्वीकृति के बाद आप अपने Student ID और पासवर्ड से सीधे डैशबोर्ड में लॉगिन कर सकते हैं।'
                : 'Once approved by Admin, log in anytime using your Student ID and password to unlock notes, MCQ practice, and CBT mock tests.'}
            </p>
            <button
              type="button"
              onClick={onProfileCreated}
              className={`mt-4 w-full py-3 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  : 'bg-[#0F172A] hover:bg-[#16243B] text-white'
              }`}
            >
              Refresh Admission Status
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputCls = darkMode
    ? 'w-full rounded-lg border border-white/15 bg-[#091220] text-white placeholder:text-slate-500 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500'
    : 'w-full rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600';

  const labelCls = darkMode
    ? 'block text-xs font-medium text-slate-300 mb-1'
    : 'block text-xs font-medium text-slate-700 mb-1';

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
            <span>
              {lang === 'mr' ? 'मुख्य पृष्ठावर परत' : lang === 'hi' ? 'मुख्य पृष्ठ पर वापस' : 'Back to Home'}
            </span>
          </button>

          <div className="mt-14 flex items-center gap-3">
            <svg viewBox="0 0 28 28" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="7" fill="#059669" />
              <path
                d="M9 19V9l10 10V9"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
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
          <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-md">{t.tagline}</p>

          <div className="mt-10 space-y-4 text-sm text-slate-200 border-t border-white/10 pt-8">
            {[
              lang === 'mr'
                ? 'नोंदणीनंतर अद्वितीय Student ID (STUxxxxxx) — हाच तुमचा डिफॉल्ट Login ID'
                : lang === 'hi'
                ? 'पंजीकरण पर विशिष्ट Student ID (STUxxxxxx) — यही आपका डिफ़ॉल्ट Login ID'
                : 'Auto-generated Student ID (STUxxxxxx) as your default Login ID',
              lang === 'mr'
                ? 'English, मराठी आणि हिन्दीमध्ये संपूर्ण अभ्यास साहित्य'
                : lang === 'hi'
                ? 'English, मराठी और हिन्दी में संपूर्ण अध्ययन सामग्री'
                : 'Trilingual NCERT notes, MCQs & explanations (EN · MR · HI)',
              lang === 'mr'
                ? 'प्रत्येक विद्यार्थ्यासाठी वेगळे प्रश्न व पर्याय असलेली CBT मॉक परीक्षा'
                : lang === 'hi'
                ? 'प्रत्येक छात्र के लिए अलग प्रश्न व विकल्प क्रम वाली CBT मॉक परीक्षा'
                : 'Unique randomized CBT mock tests with +4/−1 marking & analytics',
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
      <div
        className={`flex-1 lg:col-span-7 flex flex-col transition-colors ${
          darkMode ? 'bg-[#091220] text-slate-100' : 'surface-dot-grid text-slate-900'
        }`}
      >
        <header
          className={`backdrop-blur border-b px-6 h-16 flex items-center justify-between gap-3 transition-colors ${
            darkMode ? 'bg-[#0F172A]/90 border-white/10' : 'bg-white/90 border-slate-200'
          }`}
        >
          <button
            type="button"
            onClick={onBack}
            className={`lg:invisible inline-flex items-center gap-2 text-sm font-medium cursor-pointer ${
              darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-[#0F172A]'
            }`}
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
              <span>
                {darkMode
                  ? lang === 'mr'
                    ? 'व्हाइट मोड'
                    : lang === 'hi'
                    ? 'लाइट मोड'
                    : 'Light'
                  : lang === 'mr'
                  ? 'डार्क मोड'
                  : lang === 'hi'
                  ? 'डार्क मोड'
                  : 'Dark'}
              </span>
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

        <div className="flex-1 flex items-center justify-center p-5 sm:p-8">
          <div
            className={`max-w-xl w-full border rounded-2xl p-6 sm:p-8 shadow-xl transition-colors ${
              darkMode
                ? 'bg-[#0F172A] border-white/12 text-white shadow-black/40'
                : 'bg-white border-slate-200 text-slate-900 shadow-slate-900/5'
            }`}
          >
            {!firebaseUser ? (
              <>
                {/* Login / Register Segmented Control */}
                <div
                  className={`flex items-center gap-1 p-1 rounded-lg mb-6 ${
                    darkMode ? 'bg-[#091220] border border-white/10' : 'bg-slate-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError(null);
                    }}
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
                    onClick={() => {
                      setMode('register');
                      setError(null);
                    }}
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

                {mode === 'login' ? (
                  <>
                    <h1
                      className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                        darkMode ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {lang === 'mr'
                        ? 'Student ID व पासवर्डने लॉगिन करा'
                        : lang === 'hi'
                        ? 'Student ID व पासवर्ड से लॉगिन करें'
                        : 'Sign in with Student ID'}
                    </h1>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed ${
                        darkMode ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {lang === 'mr'
                        ? 'नोंदणीनंतर मिळालेला Student ID (उदा. STU123456) हाच तुमचा डिफॉल्ट Login ID आहे.'
                        : lang === 'hi'
                        ? 'पंजीकरण के बाद मिला Student ID (जैसे STU123456) ही आपका डिफ़ॉल्ट Login ID है।'
                        : 'Use your auto-generated Student ID (e.g., STU123456) as your default Login ID along with your password.'}
                    </p>

                    {error && (
                      <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 leading-relaxed">
                        {error}
                      </div>
                    )}

                    <form onSubmit={handlePasswordLogin} className="mt-5 space-y-4">
                      <div>
                        <label className={labelCls}>
                          {lang === 'mr'
                            ? 'Login ID (Student ID)'
                            : lang === 'hi'
                            ? 'Login ID (Student ID)'
                            : 'Login ID (Student ID)'}{' '}
                          *
                        </label>
                        <div className="relative">
                          <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                          <input
                            type="text"
                            required
                            autoComplete="username"
                            value={loginId}
                            onChange={(e) => setLoginId(e.target.value)}
                            placeholder="e.g., STU482910"
                            className={`${inputCls} pl-9 font-mono uppercase`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelCls}>
                          {lang === 'mr' ? 'पासवर्ड' : lang === 'hi' ? 'पासवर्ड' : 'Password'} *
                        </label>
                        <div className="relative">
                          <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                          <input
                            type={showLoginPwd ? 'text' : 'password'}
                            required
                            minLength={6}
                            autoComplete="current-password"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            placeholder="••••••••"
                            className={`${inputCls} pl-9 pr-10`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowLoginPwd((v) => !v)}
                            aria-label="Toggle password visibility"
                            className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                          >
                            {showLoginPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={busy}
                        className="w-full py-3 px-4 rounded-xl bg-[#059669] hover:bg-[#047857] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        {busy
                          ? lang === 'mr'
                            ? 'लॉगिन होत आहे...'
                            : lang === 'hi'
                            ? 'लॉगिन हो रहा है...'
                            : 'Signing in...'
                          : lang === 'mr'
                          ? 'Login ID ने साइन इन करा'
                          : lang === 'hi'
                          ? 'Login ID से साइन इन करें'
                          : 'Sign In with Student ID'}
                      </button>
                    </form>

                    <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
                      <span className={`flex-1 h-px ${darkMode ? 'bg-white/10' : 'bg-slate-200'}`} />
                      <span>
                        {lang === 'mr'
                          ? 'किंवा अ‍ॅडमिन / Google लॉगिन'
                          : lang === 'hi'
                          ? 'या एडमिन / Google लॉगिन'
                          : 'or Admin / Google Sign-In'}
                      </span>
                      <span className={`flex-1 h-px ${darkMode ? 'bg-white/10' : 'bg-slate-200'}`} />
                    </div>

                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleGoogleSignIn}
                      className={`w-full py-3 px-4 rounded-xl disabled:opacity-60 text-sm font-semibold flex items-center justify-center gap-3 border transition-colors cursor-pointer ${
                        darkMode
                          ? 'bg-white hover:bg-slate-100 text-[#091220] border-white'
                          : 'bg-white hover:bg-slate-50 text-[#0F172A] border-slate-300'
                      }`}
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#4285F4"
                          d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.8c2.2-2.1 3.6-5.2 3.6-8.8z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.2 0 6-1.1 8-2.9l-3.8-3c-1.1.7-2.5 1.2-4.2 1.2-3.2 0-6-2.2-7-5.1H1.1v3.1C3.1 21.3 7.2 24 12 24z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5 14.2c-.2-.7-.4-1.5-.4-2.2s.1-1.5.4-2.2V6.7H1.1C.4 8.3 0 10.1 0 12s.4 3.7 1.1 5.3l3.9-3.1z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.2 0 3.1 2.7 1.1 6.7l3.9 3.1c1-2.9 3.8-5 7-5z"
                        />
                      </svg>
                      <span>Continue with Google</span>
                    </button>
                  </>
                ) : (
                  <form onSubmit={handleDirectPasswordRegister} className="space-y-3.5">
                    <div>
                      <h1
                        className={`text-xl sm:text-2xl font-bold tracking-tight ${
                          darkMode ? 'text-white' : 'text-[#0F172A]'
                        }`}
                      >
                        {lang === 'mr'
                          ? 'नवीन विद्यार्थी नोंदणी'
                          : lang === 'hi'
                          ? 'नया छात्र पंजीकरण'
                          : 'New Student Registration'}
                      </h1>
                      <p className={`mt-1 text-xs leading-relaxed ${darkMode ? 'text-emerald-300' : 'text-emerald-700'}`}>
                        {lang === 'mr'
                          ? 'नोंदणी पूर्ण झाल्यावर तुमचा Student ID (STUxxxxxx) आपोआप तयार होईल — तोच तुमचा डिफॉल्ट Login ID असेल.'
                          : lang === 'hi'
                          ? 'पंजीकरण के बाद आपका Student ID (STUxxxxxx) स्वतः बनेगा — यही आपका डिफ़ॉल्ट Login ID होगा।'
                          : 'Your unique Student ID (STUxxxxxx) is auto-generated upon registration and becomes your default Login ID.'}
                      </p>
                    </div>

                    {error && (
                      <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 leading-relaxed">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Full Name *</label>
                        <input
                          type="text"
                          required
                          maxLength={120}
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g., Aarav Kulkarni"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Mobile Number *</label>
                        <input
                          type="tel"
                          required
                          maxLength={20}
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="e.g., 9876543210"
                          className={`${inputCls} font-mono`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Email (optional)</label>
                        <input
                          type="email"
                          maxLength={160}
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="student@email.com"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>City / Town *</label>
                        <input
                          type="text"
                          required
                          maxLength={80}
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g., Pune"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className={labelCls}>State *</label>
                        <select
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          className={inputCls}
                        >
                          {INDIAN_STATES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>Class *</label>
                        <select
                          value={currentClass}
                          onChange={(e) => setCurrentClass(e.target.value as CurrentClass)}
                          className={inputCls}
                        >
                          {CLASS_OPTIONS.map((cls) => (
                            <option key={cls} value={cls}>
                              {cls}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>NEET Year *</label>
                        <select
                          value={neetYear}
                          onChange={(e) => setNeetYear(Number(e.target.value))}
                          className={`${inputCls} font-mono`}
                        >
                          {[2026, 2027, 2028, 2029].map((yr) => (
                            <option key={yr} value={yr}>
                              {yr}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Preferred Language *</label>
                        <select
                          value={prefLang}
                          onChange={(e) => setPrefLang(e.target.value as Language)}
                          className={inputCls}
                        >
                          <option value="en">English</option>
                          <option value="mr">मराठी (Marathi)</option>
                          <option value="hi">हिन्दी (Hindi)</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>Daily Target (mins)</label>
                        <input
                          type="number"
                          min={30}
                          max={720}
                          step={15}
                          value={dailyTarget}
                          onChange={(e) =>
                            setDailyTarget(Math.max(30, Math.min(720, Number(e.target.value) || 180)))
                          }
                          className={`${inputCls} font-mono tabular-nums`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className={labelCls}>
                          {lang === 'mr'
                            ? 'पासवर्ड तयार करा (किमान 6) *'
                            : lang === 'hi'
                            ? 'पासवर्ड बनाएँ (न्यूनतम 6) *'
                            : 'Create Password (min 6) *'}
                        </label>
                        <div className="relative">
                          <input
                            type={showRegPwd ? 'text' : 'password'}
                            required
                            minLength={6}
                            autoComplete="new-password"
                            value={regPassword}
                            onChange={(e) => setRegPassword(e.target.value)}
                            placeholder="••••••••"
                            className={`${inputCls} pr-9`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowRegPwd((v) => !v)}
                            aria-label="Toggle password visibility"
                            className="absolute right-2.5 top-2.5 text-slate-400 cursor-pointer"
                          >
                            {showRegPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>
                          {lang === 'mr'
                            ? 'पासवर्ड पुन्हा टाका *'
                            : lang === 'hi'
                            ? 'पासवर्ड की पुष्टि करें *'
                            : 'Confirm Password *'}
                        </label>
                        <input
                          type={showRegPwd ? 'text' : 'password'}
                          required
                          minLength={6}
                          autoComplete="new-password"
                          value={regConfirmPassword}
                          onChange={(e) => setRegConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={busy}
                      className="w-full py-3 px-4 rounded-xl bg-[#059669] hover:bg-[#047857] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {busy
                        ? 'Creating Student ID...'
                        : lang === 'mr'
                        ? 'नोंदणी करा व Student ID मिळवा'
                        : lang === 'hi'
                        ? 'पंजीकरण करें व Student ID पाएँ'
                        : 'Register & Generate Student ID'}
                    </button>

                    <div className="pt-2 text-center">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={handleGoogleSignIn}
                        className={`text-xs font-medium underline underline-offset-4 cursor-pointer ${
                          darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-[#0F172A]'
                        }`}
                      >
                        {lang === 'mr'
                          ? 'किंवा Google खात्याने नोंदणी करा'
                          : lang === 'hi'
                          ? 'या Google खाते से पंजीकरण करें'
                          : 'Or register with Google Account instead'}
                      </button>
                    </div>
                  </form>
                )}
              </>
            ) : (
              <form onSubmit={handleSubmitAdmission} className="space-y-4">
                <div
                  className={`flex items-start justify-between gap-4 pb-4 border-b ${
                    darkMode ? 'border-white/10' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified: {firebaseUser.email}</span>
                    </div>
                    <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-[#0F172A]'}`}>
                      Complete Admission Application
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    className={`text-xs cursor-pointer ${
                      darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
                    }`}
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
                    <label className={labelCls}>Full Name *</label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Aarav Kulkarni"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      maxLength={20}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className={`${inputCls} font-mono`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>State *</label>
                    <select
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      className={inputCls}
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>City / Town *</label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Pune"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Current Class *</label>
                    <select
                      value={currentClass}
                      onChange={(e) => setCurrentClass(e.target.value as CurrentClass)}
                      className={inputCls}
                    >
                      {CLASS_OPTIONS.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>NEET Exam Year *</label>
                    <select
                      value={neetYear}
                      onChange={(e) => setNeetYear(Number(e.target.value))}
                      className={`${inputCls} font-mono`}
                    >
                      {[2026, 2027, 2028, 2029].map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Preferred Language *</label>
                    <select
                      value={prefLang}
                      onChange={(e) => setPrefLang(e.target.value as Language)}
                      className={inputCls}
                    >
                      <option value="en">English</option>
                      <option value="mr">मराठी (Marathi)</option>
                      <option value="hi">हिन्दी (Hindi)</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Daily Study Target (mins)</label>
                    <input
                      type="number"
                      min={30}
                      max={720}
                      step={15}
                      value={dailyTarget}
                      onChange={(e) =>
                        setDailyTarget(Math.max(30, Math.min(720, Number(e.target.value) || 180)))
                      }
                      className={`${inputCls} font-mono tabular-nums`}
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
