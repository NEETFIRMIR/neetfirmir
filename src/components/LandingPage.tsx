import React, { useState } from 'react';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Check,
  CheckCircle2,
  FileSpreadsheet,
  FlaskConical,
  Globe,
  LineChart,
  Microscope,
  RotateCcw,
  ShieldCheck,
  Timer,
  XCircle,
} from 'lucide-react';
import { LANGUAGE_LABELS, TRANSLATIONS } from '../i18n/translations';
import type { Language, PlatformSettings } from '../types';
import { PWAInstallButton } from './PWAComponents';

interface Props {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  settings: PlatformSettings;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

interface DemoQuestion {
  id: 'bio' | 'phy' | 'chem';
  subject: Record<Language, string>;
  chapter: Record<Language, string>;
  classTag: string;
  question: Record<Language, string>;
  options: Record<Language, [string, string, string, string]>;
  correctIndex: number;
  explanation: Record<Language, string>;
  reference: string;
}

const DEMO_QUESTIONS: DemoQuestion[] = [
  {
    id: 'bio',
    subject: { en: 'Biology', mr: 'जीवशास्त्र', hi: 'जीवविज्ञान' },
    chapter: {
      en: 'Molecular Basis of Inheritance',
      mr: 'आनुवंशिकतेचा आण्विक आधार',
      hi: 'वंशागति का आणविक आधार',
    },
    classTag: 'Class 12 · NCERT',
    question: {
      en: 'During DNA replication in prokaryotes, which enzyme primarily catalyzes polymerization of deoxyribonucleotides in the 5′ → 3′ direction?',
      mr: 'प्रोकॅरिओट्समध्ये DNA प्रतिकृती दरम्यान 5′ → 3′ दिशेने डीऑक्सीरायबोन्यूक्लिओटाइड्सचे बहुवारीकरण मुख्यतः कोणते एन्झाइम करते?',
      hi: 'प्रोकैरियोट्स में DNA प्रतिकृति के दौरान 5′ → 3′ दिशा में डीऑक्सीराइबोन्यूक्लियोटाइड्स का बहुलकीकरण मुख्य रूप से कौन-सा एंजाइम करता है?',
    },
    options: {
      en: ['DNA ligase', 'DNA-dependent DNA polymerase', 'RNA helicase', 'Reverse transcriptase'],
      mr: ['DNA लायगेज', 'DNA-अवलंबित DNA पॉलिमरेज', 'RNA हेलिकेज', 'रिव्हर्स ट्रान्सक्रिप्टेज'],
      hi: ['DNA लाइगेज', 'DNA-निर्भर DNA पॉलिमरेज', 'RNA हेलिकेज', 'रिवर्स ट्रांसक्रिप्टेज'],
    },
    correctIndex: 1,
    explanation: {
      en: 'DNA-dependent DNA polymerase uses the DNA template strand to catalyze polymerization strictly in the 5′ → 3′ direction with high fidelity and speed.',
      mr: 'DNA-अवलंबित DNA पॉलिमरेज टेम्पलेट धाग्याचा वापर करून केवळ 5′ → 3′ दिशेने उच्च अचूकतेने आणि वेगाने बहुवारीकरण घडवून आणते.',
      hi: 'DNA-निर्भर DNA पॉलिमरेज टेम्पलेट रज्जु का उपयोग कर केवल 5′ → 3′ दिशा में उच्च सटीकता और गति से बहुलकीकरण उत्प्रेरित करता है।',
    },
    reference: 'NCERT XII · Ch. 6',
  },
  {
    id: 'phy',
    subject: { en: 'Physics', mr: 'भौतिकशास्त्र', hi: 'भौतिकी' },
    chapter: {
      en: 'Current Electricity',
      mr: 'विद्युत धारा',
      hi: 'विद्युत धारा',
    },
    classTag: 'Class 12 · Numerical',
    question: {
      en: 'A metallic wire of resistance 16 Ω is stretched uniformly to double its original length (volume constant). What is its new resistance?',
      mr: '16 Ω रोध असलेली धातूची तार एकसमान ताणून तिची लांबी दुप्पट केली (आकारमान स्थिर ठेवून). तिचा नवीन रोध किती असेल?',
      hi: '16 Ω प्रतिरोध वाले धातु के तार को एकसमान खींचकर उसकी लंबाई दोगुनी कर दी गई (आयतन स्थिर)। इसका नया प्रतिरोध क्या होगा?',
    },
    options: {
      en: ['32 Ω', '48 Ω', '64 Ω', '8 Ω'],
      mr: ['32 Ω', '48 Ω', '64 Ω', '8 Ω'],
      hi: ['32 Ω', '48 Ω', '64 Ω', '8 Ω'],
    },
    correctIndex: 2,
    explanation: {
      en: 'At constant volume, R ∝ L². Doubling length (n = 2) makes R′ = n²R = 2² × 16 Ω = 64 Ω.',
      mr: 'आकारमान स्थिर असताना R ∝ L². लांबी दुप्पट (n = 2) केल्यास R′ = n²R = 2² × 16 Ω = 64 Ω.',
      hi: 'स्थिर आयतन पर R ∝ L²। लंबाई दोगुनी (n = 2) करने पर R′ = n²R = 2² × 16 Ω = 64 Ω।',
    },
    reference: 'R′ = n²R · NCERT XII',
  },
  {
    id: 'chem',
    subject: { en: 'Chemistry', mr: 'रसायनशास्त्र', hi: 'रसायन विज्ञान' },
    chapter: {
      en: 'Chemical Bonding',
      mr: 'रासायनिक बंधन',
      hi: 'रासायनिक आबंधन',
    },
    classTag: 'Class 11 · Inorganic',
    question: {
      en: 'According to VSEPR theory, which molecule has a trigonal pyramidal geometry with one lone pair on the central atom?',
      mr: 'VSEPR सिद्धांतानुसार, मध्यवर्ती अणूवर एक एकाकी इलेक्ट्रॉन जोडी असलेला त्रिकोणी पिरॅमिडल आकार कोणत्या रेणूचा आहे?',
      hi: 'VSEPR सिद्धांत के अनुसार, केंद्रीय परमाणु पर एक एकाकी युग्म के साथ त्रिकोणीय पिरामिडीय ज्यामिति किस अणु की है?',
    },
    options: {
      en: ['BF₃', 'NH₃', 'CH₄', 'CO₂'],
      mr: ['BF₃', 'NH₃', 'CH₄', 'CO₂'],
      hi: ['BF₃', 'NH₃', 'CH₄', 'CO₂'],
    },
    correctIndex: 1,
    explanation: {
      en: 'In NH₃, nitrogen has 3 bond pairs and 1 lone pair (sp³ hybridized), compressing the H–N–H bond angle to 107° and forming a trigonal pyramidal shape.',
      mr: 'NH₃ मध्ये नायट्रोजनकडे 3 बंध जोड्या व 1 एकाकी जोडी (sp³ संकरीकरण) असते; त्यामुळे H–N–H कोन 107° होतो व त्रिकोणी पिरॅमिडल आकार मिळतो.',
      hi: 'NH₃ में नाइट्रोजन पर 3 आबंध युग्म व 1 एकाकी युग्म (sp³ संकरण) होते हैं, जिससे कोण 107° और ज्यामिति त्रिकोणीय पिरामिडीय बनती है।',
    },
    reference: 'NCERT XI · Ch. 4',
  },
];

const PhysicsArtwork: React.FC = () => (
  <svg viewBox="0 0 320 92" className="w-full h-24" fill="none" aria-hidden="true">
    <rect width="320" height="92" fill="#0F172A" />
    <g stroke="#334155" strokeWidth="0.75" opacity="0.55">
      <line x1="0" y1="23" x2="320" y2="23" />
      <line x1="0" y1="46" x2="320" y2="46" />
      <line x1="0" y1="69" x2="320" y2="69" />
      <line x1="64" y1="0" x2="64" y2="92" />
      <line x1="128" y1="0" x2="128" y2="92" />
      <line x1="192" y1="0" x2="192" y2="92" />
      <line x1="256" y1="0" x2="256" y2="92" />
    </g>
    <path
      d="M 16 46 Q 48 10, 80 46 T 144 46 T 208 46 T 272 46 T 308 46"
      stroke="#10B981"
      strokeWidth="2"
    />
    <path
      d="M 16 46 Q 48 74, 80 46 T 144 46 T 208 46 T 272 46 T 308 46"
      stroke="#94A3B8"
      strokeWidth="1.2"
      strokeDasharray="4 4"
    />
    <circle cx="80" cy="46" r="3.5" fill="#10B981" />
    <circle cx="144" cy="46" r="3.5" fill="#10B981" />
    <circle cx="208" cy="46" r="3.5" fill="#10B981" />
    <text x="16" y="18" fill="#CBD5E1" fontSize="9" fontFamily="IBM Plex Mono, monospace">
      λ = v / f
    </text>
    <text x="242" y="82" fill="#6EE7B7" fontSize="9" fontFamily="IBM Plex Mono, monospace">
      180 MARKS
    </text>
  </svg>
);

const ChemistryArtwork: React.FC = () => (
  <svg viewBox="0 0 320 92" className="w-full h-24" fill="none" aria-hidden="true">
    <rect width="320" height="92" fill="#0F172A" />
    <g stroke="#334155" strokeWidth="0.75" opacity="0.55">
      <line x1="0" y1="23" x2="320" y2="23" />
      <line x1="0" y1="46" x2="320" y2="46" />
      <line x1="0" y1="69" x2="320" y2="69" />
      <line x1="80" y1="0" x2="80" y2="92" />
      <line x1="160" y1="0" x2="160" y2="92" />
      <line x1="240" y1="0" x2="240" y2="92" />
    </g>
    {/* Benzene ring 1 */}
    <polygon
      points="116,20 139,33 139,59 116,72 93,59 93,33"
      stroke="#10B981"
      strokeWidth="1.8"
    />
    <circle cx="116" cy="46" r="14" stroke="#6EE7B7" strokeWidth="1.2" strokeDasharray="3 3" />
    {/* Bridge bond */}
    <line x1="139" y1="46" x2="174" y2="46" stroke="#CBD5E1" strokeWidth="1.6" />
    {/* Benzene ring 2 */}
    <polygon
      points="197,20 220,33 220,59 197,72 174,59 174,33"
      stroke="#94A3B8"
      strokeWidth="1.5"
    />
    <line x1="197" y1="26" x2="214" y2="36" stroke="#10B981" strokeWidth="1.4" />
    <line x1="214" y1="56" x2="197" y2="66" stroke="#10B981" strokeWidth="1.4" />
    <line x1="180" y1="36" x2="180" y2="56" stroke="#10B981" strokeWidth="1.4" />
    <circle cx="139" cy="46" r="3" fill="#10B981" />
    <circle cx="174" cy="46" r="3" fill="#10B981" />
    <text x="16" y="18" fill="#CBD5E1" fontSize="9" fontFamily="IBM Plex Mono, monospace">
      ΔG = ΔH − TΔS
    </text>
    <text x="242" y="82" fill="#6EE7B7" fontSize="9" fontFamily="IBM Plex Mono, monospace">
      180 MARKS
    </text>
  </svg>
);

const BiologyArtwork: React.FC = () => (
  <svg viewBox="0 0 320 92" className="w-full h-24" fill="none" aria-hidden="true">
    <rect width="320" height="92" fill="#0F172A" />
    <g stroke="#334155" strokeWidth="0.75" opacity="0.55">
      <line x1="0" y1="23" x2="320" y2="23" />
      <line x1="0" y1="46" x2="320" y2="46" />
      <line x1="0" y1="69" x2="320" y2="69" />
      <line x1="80" y1="0" x2="80" y2="92" />
      <line x1="160" y1="0" x2="160" y2="92" />
      <line x1="240" y1="0" x2="240" y2="92" />
    </g>
    {/* Base-pair rungs */}
    {[56, 72, 88, 128, 144, 160, 200, 216, 232].map((x, idx) => {
      const offset = idx % 3 === 1 ? 18 : 12;
      return (
        <line
          key={x}
          x1={x}
          y1={46 - offset}
          x2={x}
          y2={46 + offset}
          stroke="#475569"
          strokeWidth="1.5"
        />
      );
    })}
    {/* Double helix strands */}
    <path
      d="M 28 46 C 52 14, 92 14, 112 46 C 132 78, 168 78, 188 46 C 208 14, 244 14, 268 46"
      stroke="#10B981"
      strokeWidth="2.1"
    />
    <path
      d="M 28 46 C 52 78, 92 78, 112 46 C 132 14, 168 14, 188 46 C 208 78, 244 78, 268 46"
      stroke="#E2E8F0"
      strokeWidth="1.6"
      opacity="0.8"
    />
    <text x="16" y="18" fill="#CBD5E1" fontSize="9" fontFamily="IBM Plex Mono, monospace">
      5′ — A·T / G·C — 3′
    </text>
    <text x="242" y="82" fill="#6EE7B7" fontSize="9" fontFamily="IBM Plex Mono, monospace">
      360 MARKS
    </text>
  </svg>
);

export const LandingPage: React.FC<Props> = ({ lang, onChangeLang, settings, onOpenAuth }) => {
  const t = TRANSLATIONS[lang];

  // Interactive NEET Score Simulator state
  const [sampleCorrect, setSampleCorrect] = useState(154);
  const [sampleWrong, setSampleWrong] = useState(14);
  const maxQ = settings.fullMockQuestions || 180;
  const clampedWrong = Math.min(sampleWrong, maxQ - sampleCorrect);
  const projectedScore =
    sampleCorrect * settings.defaultMarksCorrect - clampedWrong * settings.defaultMarksWrong;
  const maxMarks = maxQ * settings.defaultMarksCorrect;
  const scorePct = maxMarks > 0 ? Math.max(0, Math.min(100, (projectedScore / maxMarks) * 100)) : 0;
  const accuracyPct =
    sampleCorrect + clampedWrong > 0
      ? Math.round((sampleCorrect / (sampleCorrect + clampedWrong)) * 100)
      : 0;

  const targetBandLabel =
    projectedScore >= 650
      ? lang === 'mr'
        ? 'AIIMS / शीर्ष शासकीय महाविद्यालय स्तर'
        : lang === 'hi'
        ? 'AIIMS / शीर्ष सरकारी कॉलेज स्तर'
        : 'AIIMS / Top Govt. Seat Band'
      : projectedScore >= 580
      ? lang === 'mr'
        ? 'राज्य कोटा शासकीय MBBS स्तर'
        : lang === 'hi'
        ? 'राज्य कोटा सरकारी MBBS स्तर'
        : 'State Quota Govt. MBBS Band'
      : projectedScore >= 480
      ? lang === 'mr'
        ? 'मजबूत प्रगती — उजळणीवर भर द्या'
        : lang === 'hi'
        ? 'मजबूत प्रगति — रिवीजन बढ़ाएँ'
        : 'Competitive — Focus on Weak Chapters'
      : lang === 'mr'
      ? 'पायाभूत NCERT सरावाची आवश्यकता'
      : lang === 'hi'
      ? 'बुनियादी NCERT अभ्यास आवश्यक'
      : 'Foundation — Build NCERT Mastery';

  // Interactive Live Multilingual MCQ Preview state
  const [demoSubject, setDemoSubject] = useState<'bio' | 'phy' | 'chem'>('bio');
  const [demoSelected, setDemoSelected] = useState<number | null>(null);
  const activeDemo = DEMO_QUESTIONS.find((q) => q.id === demoSubject) || DEMO_QUESTIONS[0];

  const applyPreset = (correct: number, wrong: number) => {
    const safeC = Math.min(correct, maxQ);
    const safeW = Math.min(wrong, maxQ - safeC);
    setSampleCorrect(safeC);
    setSampleWrong(safeW);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#091220]/92 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="7" fill="#059669" />
              <path
                d="M9 19V9l10 10V9"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{t.brandShort}</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#preview" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              {lang === 'mr' ? 'थेट सराव' : lang === 'hi' ? 'लाइव अभ्यास' : 'Try MCQ'}
            </a>
            <a href="#curriculum" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              {t.navCurriculum}
            </a>
            <a href="#features" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              {t.navFeatures}
            </a>
            <a href="#plans" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              {t.navPlans}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#059669] rounded-lg hover:bg-[#047857] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.signIn}
          </button>
        </div>
      </header>

      <main id="top">
        {/* Atmospheric Dark-Navy Editorial Hero */}
        <section className="hero-navy-surface text-white pt-8 pb-24 lg:pt-12 lg:pb-28">
          <div className="max-w-7xl mx-auto px-6">
            {/* Utility strip inside hero: interactive language switcher & metadata */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-7 mb-10 border-b border-white/10">
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="inline-flex items-center gap-1 p-1 bg-white/8 border border-white/10 rounded-lg">
                  {(['en', 'mr', 'hi'] as Language[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onChangeLang(code)}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        lang === code
                          ? 'bg-white text-[#091220] shadow-sm font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {LANGUAGE_LABELS[code]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                <span className="font-mono tabular-nums text-emerald-300">
                  NEET-UG {settings.examYear}
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span>{t.physics} / {t.chemistry} / {t.biology}</span>
                <PWAInstallButton lang={lang} compact />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left editorial headline block */}
              <div className="lg:col-span-7">
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-emerald-400 uppercase mb-4">
                  {t.tagline}
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-white leading-[1.08] max-w-2xl">
                  {t.heroTitle}
                </h1>
                <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  {t.heroSubtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('register')}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#059669] rounded-lg hover:bg-[#047857] shadow-lg shadow-emerald-950/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.startFreeAdmission}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('login')}
                    className="px-6 py-3.5 text-sm font-semibold text-white bg-white/8 border border-white/20 rounded-lg hover:bg-white/14 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.studentLogin}
                  </button>
                </div>

                {/* Unboxed reassurance line (zero static pills) */}
                <p className="mt-7 text-xs text-slate-400 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span>
                    {lang === 'mr'
                      ? 'NCERT 11वी व 12वी आधारित'
                      : lang === 'hi'
                      ? 'NCERT कक्षा 11 व 12 आधारित'
                      : 'NCERT Class 11 & 12 Aligned'}
                  </span>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span>
                    {lang === 'mr'
                      ? 'सुरक्षित विद्यार्थी ID प्रवेश'
                      : lang === 'hi'
                      ? 'सुरक्षित छात्र ID प्रवेश'
                      : 'Verified Student ID Admission'}
                  </span>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span>
                    {lang === 'mr'
                      ? 'CBT ऑनलाइन मॉक परीक्षा'
                      : lang === 'hi'
                      ? 'CBT ऑनलाइन मॉक परीक्षा'
                      : 'CBT Online Mock Engine'}
                  </span>
                </p>
              </div>

              {/* Right Focal Interactive Instrument: NEET-UG Marking & Band Simulator */}
              <div className="lg:col-span-5 bg-[#0F172A]/90 backdrop-blur-md text-white rounded-2xl p-6 sm:p-7 border border-white/12 shadow-2xl shadow-black/40">
                <div className="flex items-center justify-between text-xs text-slate-300 pb-4 border-b border-white/10">
                  <span className="font-semibold text-white">
                    {lang === 'mr'
                      ? 'NEET-UG गुणांकन कॅल्क्युलेटर'
                      : lang === 'hi'
                      ? 'NEET-UG स्कोर कैलकुलेटर'
                      : 'NEET-UG Marking Simulator'}
                  </span>
                  <span className="font-mono tabular-nums text-emerald-300">
                    +{settings.defaultMarksCorrect} / −{settings.defaultMarksWrong}
                  </span>
                </div>

                {/* Preset Target Segmented Control */}
                <div className="mt-4 grid grid-cols-3 gap-1.5 p-1 bg-[#091220] rounded-lg border border-white/8">
                  {[
                    { label: '660+ AIIMS', c: 168, w: 6 },
                    { label: '600+ Govt', c: 154, w: 14 },
                    { label: '520+ Goal', c: 136, w: 20 },
                  ].map((preset) => {
                    const active = sampleCorrect === preset.c && clampedWrong === preset.w;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => applyPreset(preset.c, preset.w)}
                        className={`py-1.5 text-[11px] font-mono font-medium rounded-md transition-colors cursor-pointer ${
                          active
                            ? 'bg-emerald-600 text-white'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-400">
                      {lang === 'mr' ? 'अंदाजित गुण' : lang === 'hi' ? 'अनुमानित अंक' : 'Projected Score'}
                    </p>
                    <p className="text-5xl font-bold font-mono tabular-nums tracking-tight mt-1 text-white">
                      {projectedScore}
                      <span className="text-lg font-normal text-slate-400"> / {maxMarks}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">{t.accuracy}</p>
                    <p className="text-2xl font-bold font-mono tabular-nums text-emerald-400 mt-1">
                      {accuracyPct}%
                    </p>
                  </div>
                </div>

                {/* Precision Score Gauge Bar */}
                <div className="mt-4">
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-300 transition-all duration-150"
                      style={{ width: `${scorePct}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <span className="text-emerald-300 font-medium">{targetBandLabel}</span>
                    <span className="font-mono tabular-nums text-slate-400">
                      {Math.round(scorePct)}%
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  <label className="block text-xs">
                    <span className="flex justify-between text-slate-300 mb-2">
                      <span>{t.correct}</span>
                      <span className="font-mono tabular-nums text-emerald-400 font-medium">
                        {sampleCorrect} (+{sampleCorrect * settings.defaultMarksCorrect})
                      </span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={maxQ}
                      value={sampleCorrect}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setSampleCorrect(val);
                        if (val + sampleWrong > maxQ) setSampleWrong(maxQ - val);
                      }}
                      className="w-full sim-range"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="flex justify-between text-slate-300 mb-2">
                      <span>{t.incorrect}</span>
                      <span className="font-mono tabular-nums text-rose-300 font-medium">
                        {clampedWrong} (−{clampedWrong * settings.defaultMarksWrong})
                      </span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={maxQ - sampleCorrect}
                      value={clampedWrong}
                      onChange={(e) => setSampleWrong(Number(e.target.value))}
                      className="w-full sim-range sim-range-rose"
                    />
                  </label>
                </div>

                <div className="mt-7 pt-4 border-t border-white/10 grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-slate-400">{t.attempted}</p>
                    <p className="font-mono tabular-nums text-sm font-semibold mt-0.5 text-white">
                      {sampleCorrect + clampedWrong} / {maxQ}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">
                      {lang === 'mr' ? 'कालावधी' : lang === 'hi' ? 'अवधि' : 'Duration'}
                    </p>
                    <p className="font-mono tabular-nums text-sm font-semibold mt-0.5 text-white">
                      {settings.fullMockDurationMins} min
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">
                      {lang === 'mr' ? 'न सोडवलेले' : lang === 'hi' ? 'अनुत्तरित' : 'Unattempted'}
                    </p>
                    <p className="font-mono tabular-nums text-sm font-semibold mt-0.5 text-white">
                      {maxQ - sampleCorrect - clampedWrong}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overlapping 4-column Architectural Proof Strip */}
        <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden shadow-lg shadow-slate-900/5">
            {[
              {
                value: '720',
                sub: 'Marks · 180 Qs',
                label:
                  lang === 'mr'
                    ? 'वास्तविक NEET-UG पॅटर्न'
                    : lang === 'hi'
                    ? 'वास्तविक NEET-UG पैटर्न'
                    : 'Authentic NEET-UG Pattern',
              },
              {
                value: '3',
                sub: 'EN · MR · HI',
                label:
                  lang === 'mr'
                    ? 'संपूर्ण त्रिभाषिक अभ्यासक्रम'
                    : lang === 'hi'
                    ? 'संपूर्ण त्रिभाषी पाठ्यक्रम'
                    : 'Complete Trilingual Support',
              },
              {
                value: '29',
                sub: 'Excel Columns',
                label:
                  lang === 'mr'
                    ? 'सुलभ प्रश्न बँक आयात'
                    : lang === 'hi'
                    ? 'सरल प्रश्न बैंक आयात'
                    : 'Validated Bulk Import Schema',
              },
              {
                value: 'PWA',
                sub: 'Installable App',
                label:
                  lang === 'mr'
                    ? 'मोबाईल अ‍ॅपसारखा अनुभव'
                    : lang === 'hi'
                    ? 'मोबाइल ऐप जैसा अनुभव'
                    : 'Offline-Ready Mobile Study',
              },
            ].map((item) => (
              <div key={item.value} className="bg-white p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-[#0F172A]">
                    {item.value}
                  </p>
                  <span className="text-[11px] font-mono text-emerald-700 font-medium">
                    {item.sub}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Live Multilingual MCQ Preview Showcase */}
        <section id="preview" className="surface-dot-grid py-16 lg:py-22 border-b border-slate-200 mt-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
                  {lang === 'mr'
                    ? 'थेट अनुभव घ्या'
                    : lang === 'hi'
                    ? 'लाइव अनुभव करें'
                    : 'Interactive Platform Preview'}
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                  {lang === 'mr'
                    ? 'एका क्लिकवर भाषा बदला आणि प्रश्न सोडवा'
                    : lang === 'hi'
                    ? 'एक क्लिक में भाषा बदलें और प्रश्न हल करें'
                    : 'Switch Languages Mid-Question Without Losing Progress'}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {lang === 'mr'
                    ? 'मराठी किंवा हिन्दी माध्यमातील विद्यार्थ्यांना कठीण शास्त्रीय शब्द इंग्रजीत लगेच तपासता येतात. खालील नमुना प्रश्न आता सोडवून पहा.'
                    : lang === 'hi'
                    ? 'हिंदी या मराठी माध्यम के छात्र कठिन वैज्ञानिक शब्द तुरंत अंग्रेज़ी में देख सकते हैं। नीचे दिया गया नमूना प्रश्न अभी हल करें।'
                    : 'Regional-medium aspirants can inspect exact NCERT terminology across English, Marathi, and Hindi in real time. Try answering a live sample below.'}
                </p>

                {/* Subject selector buttons */}
                <div className="mt-7 flex flex-wrap gap-2">
                  {DEMO_QUESTIONS.map((q) => {
                    const active = demoSubject === q.id;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setDemoSubject(q.id);
                          setDemoSelected(null);
                        }}
                        className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                        }`}
                      >
                        {q.subject[lang]}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200/90 text-xs text-slate-500 space-y-2">
                  <p className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#059669] shrink-0" />
                    <span>
                      {lang === 'mr'
                        ? 'त्वरित स्पष्टीकरण आणि NCERT संदर्भ'
                        : lang === 'hi'
                        ? 'तुरंत व्याख्या और NCERT संदर्भ'
                        : 'Instant step-by-step explanation & NCERT reference'}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#059669] shrink-0" />
                    <span>
                      {lang === 'mr'
                        ? 'अधिकृत IMPORTANT प्रश्न व वैयक्तिक बुकमार्क'
                        : lang === 'hi'
                        ? 'आधिकारिक IMPORTANT प्रश्न व व्यक्तिगत बुकमार्क'
                        : 'Official IMPORTANT tagging & personal bookmarks'}
                    </span>
                  </p>
                </div>
              </div>

              {/* Right Live MCQ Interactive Card */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-900/5 overflow-hidden">
                <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-600 flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#0F172A]">
                      {activeDemo.subject[lang]}
                    </span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span>{activeDemo.chapter[lang]}</span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {activeDemo.classTag}
                    </span>
                  </div>

                  {/* Quick inline language flipper */}
                  <div className="inline-flex items-center gap-0.5 p-0.5 bg-slate-200/80 rounded-md">
                    {(['en', 'mr', 'hi'] as Language[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onChangeLang(code)}
                        className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                          lang === code
                            ? 'bg-white text-[#0F172A] shadow-sm'
                            : 'text-slate-600 hover:text-[#0F172A]'
                        }`}
                      >
                        {code === 'en' ? 'EN' : code === 'mr' ? 'मराठी' : 'हिन्दी'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="text-base sm:text-lg font-semibold text-[#0F172A] leading-relaxed">
                    {activeDemo.question[lang]}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeDemo.options[lang].map((opt, idx) => {
                      const letter = ['A', 'B', 'C', 'D'][idx];
                      const isPicked = demoSelected === idx;
                      const isCorrect = idx === activeDemo.correctIndex;
                      const showResult = demoSelected !== null;

                      let btnStyle =
                        'bg-white border-slate-200 text-slate-800 hover:border-[#0F172A] hover:bg-slate-50';
                      if (showResult && isCorrect) {
                        btnStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                      } else if (showResult && isPicked && !isCorrect) {
                        btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                      } else if (showResult) {
                        btnStyle = 'bg-slate-50/60 border-slate-200 text-slate-500';
                      }

                      return (
                        <button
                          key={letter}
                          type="button"
                          onClick={() => setDemoSelected(idx)}
                          className={`text-left p-3.5 rounded-xl border text-sm font-medium flex items-start gap-3 transition-colors cursor-pointer ${btnStyle}`}
                        >
                          <span
                            className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                              showResult && isCorrect
                                ? 'bg-emerald-600 text-white'
                                : showResult && isPicked && !isCorrect
                                ? 'bg-rose-600 text-white'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="leading-snug flex-1">{opt}</span>
                          {showResult && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                          {showResult && isPicked && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {demoSelected !== null ? (
                    <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`font-semibold font-mono tabular-nums ${
                            demoSelected === activeDemo.correctIndex
                              ? 'text-emerald-700'
                              : 'text-rose-700'
                          }`}
                        >
                          {demoSelected === activeDemo.correctIndex
                            ? lang === 'mr'
                              ? 'अचूक उत्तर (+4 गुण)'
                              : lang === 'hi'
                              ? 'सही उत्तर (+4 अंक)'
                              : 'Correct (+4 marks)'
                            : lang === 'mr'
                            ? 'चूक उत्तर (−1 गुण)'
                            : lang === 'hi'
                            ? 'गलत उत्तर (−1 अंक)'
                            : 'Incorrect (−1 mark)'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setDemoSelected(null)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0F172A] cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{lang === 'mr' ? 'पुन्हा प्रयत्न' : lang === 'hi' ? 'पुनः प्रयास' : 'Reset'}</span>
                        </button>
                      </div>
                      <p className="text-slate-700 leading-relaxed">
                        {activeDemo.explanation[lang]}
                      </p>
                      <p className="mt-2 text-[11px] font-mono text-slate-500">
                        {activeDemo.reference}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-5 text-xs text-slate-500">
                      {lang === 'mr'
                        ? 'त्वरित उत्तर व स्पष्टीकरण पाहण्यासाठी वरीलपैकी कोणताही पर्याय निवडा.'
                        : lang === 'hi'
                        ? 'तुरंत उत्तर और व्याख्या देखने के लिए ऊपर कोई भी विकल्प चुनें।'
                        : 'Select any option above to verify your answer and view the NCERT explanation.'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum Section with Custom Scientific SVG Artwork */}
        <section id="curriculum" className="bg-white border-b border-slate-200 py-16 lg:py-22">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
                  {lang === 'mr' ? 'अभ्यासक्रम रचना' : lang === 'hi' ? 'पाठ्यक्रम संरचना' : 'Syllabus Architecture'}
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                  {lang === 'mr'
                    ? 'संपूर्ण NCERT-आधारित NEET-UG अभ्यासक्रम'
                    : lang === 'hi'
                    ? 'संपूर्ण NCERT-आधारित NEET-UG पाठ्यक्रम'
                    : 'Complete NCERT-Aligned NEET-UG Curriculum'}
                </h2>
                <p className="mt-3 text-slate-600 text-sm sm:text-base">
                  {lang === 'mr'
                    ? 'विषय → इयत्ता → प्रकरण → उपघटक → अभ्यास साहित्य → सराव प्रश्न अशी सुटसुटीत रचना.'
                    : lang === 'hi'
                    ? 'विषय → कक्षा → अध्याय → उपविषय → अध्ययन सामग्री → अभ्यास प्रश्न की व्यवस्थित संरचना।'
                    : 'Structured systematically from Subject to Class, Chapter, Topic, Study Notes, Formula Sheets, Interactive Diagrams, and Practice Questions.'}
                </p>
              </div>
              <p className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
                180 Questions · 720 Total Marks
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Atom,
                  art: <PhysicsArtwork />,
                  name: t.physics,
                  weightPct: 25,
                  meta: 'Class 11 & 12 · 45 Questions · 25% Weightage',
                  branches:
                    lang === 'mr'
                      ? 'यांत्रिकी · विद्युतगतिकी · प्रकाशशास्त्र · आधुनिक भौतिकशास्त्र'
                      : lang === 'hi'
                      ? 'यांत्रिकी · विद्युतगतिकी · प्रकाशिकी · आधुनिक भौतिकी'
                      : 'Mechanics · Electrodynamics · Optics · Modern Physics',
                  desc:
                    lang === 'mr'
                      ? 'संकल्पना स्पष्टीकरण, सूत्र तक्ते, सोडवलेली उदाहरणे, संवादात्मक परिपथ आकृत्या आणि संख्यात्मक सराव.'
                      : lang === 'hi'
                      ? 'अवधारणा व्याख्या, सूत्र तालिकाएँ, हल किए गए उदाहरण, इंटरैक्टिव आरेख और संख्यात्मक अभ्यास।'
                      : 'Concept explanations, formula sheets, solved numerical examples, interactive circuit & graph diagrams, and application MCQs.',
                },
                {
                  icon: FlaskConical,
                  art: <ChemistryArtwork />,
                  name: t.chemistry,
                  weightPct: 25,
                  meta: 'Class 11 & 12 · 45 Questions · 25% Weightage',
                  branches:
                    lang === 'mr'
                      ? 'भौतिक · सेंद्रिय · असेंद्रिय रसायनशास्त्र'
                      : lang === 'hi'
                      ? 'भौतिक · कार्बनिक · अकार्बनिक रसायन'
                      : 'Physical · Organic · Inorganic Chemistry',
                  desc:
                    lang === 'mr'
                      ? 'NCERT-आधारित स्पष्टीकरण, महत्त्वाच्या अभिक्रिया, रासायनिक समीकरणे, क्रियाविधी आणि अणू रचना.'
                      : lang === 'hi'
                      ? 'NCERT-आधारित व्याख्या, प्रमुख अभिक्रियाएँ, रासायनिक समीकरण, क्रियाविधि और परमाणु संरचना।'
                      : 'Divided into Physical, Organic, and Inorganic tracks with named reactions, chemical equations, mechanisms, and atomic models.',
                },
                {
                  icon: Microscope,
                  art: <BiologyArtwork />,
                  name: t.biology,
                  weightPct: 50,
                  meta: 'Class 11 & 12 · 90 Questions · 50% Weightage',
                  branches:
                    lang === 'mr'
                      ? 'वनस्पतिशास्त्र · प्राणिशास्त्र · आनुवंशिकता'
                      : lang === 'hi'
                      ? 'वनस्पति विज्ञान · प्राणी विज्ञान · आनुवंशिकी'
                      : 'Botany · Zoology · Genetics',
                  desc:
                    lang === 'mr'
                      ? 'NCERT ओळ-दर-ओळ सराव, व्याख्या, नामनिर्देशित आकृत्या, तक्ते आणि जलद उजळणी मुद्दे.'
                      : lang === 'hi'
                      ? 'NCERT पंक्ति-आधारित अभ्यास, परिभाषाएँ, नामांकित आरेख, तालिकाएँ और त्वरित पुनरावृत्ति।'
                      : 'Botany and Zoology modules featuring NCERT line-based practice, labelled cell & molecular diagrams, tables, and quick revision.',
                },
              ].map((subj) => {
                const Icon = subj.icon;
                return (
                  <div
                    key={subj.name}
                    className="card-lift rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:border-slate-300"
                  >
                    <div>
                      <div className="border-b border-slate-200 overflow-hidden">{subj.art}</div>
                      <div className="p-6">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#0F172A] flex items-center justify-center shrink-0">
                            <Icon className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-[#0F172A] leading-tight">
                              {subj.name}
                            </h3>
                            <p className="text-[11px] font-mono tabular-nums text-slate-500 mt-0.5">
                              {subj.meta}
                            </p>
                          </div>
                        </div>

                        {/* Exam weightage proportion bar */}
                        <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#059669]"
                            style={{ width: `${subj.weightPct}%` }}
                          />
                        </div>

                        <p className="mt-4 text-sm text-slate-600 leading-relaxed">{subj.desc}</p>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-200 text-xs text-slate-600">
                      {subj.branches}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Platform Capabilities */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-16 lg:py-22">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
              {lang === 'mr' ? 'प्रमुख वैशिष्ट्ये' : lang === 'hi' ? 'प्रमुख विशेषताएँ' : 'Platform Capabilities'}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              {lang === 'mr'
                ? 'विद्यार्थी आणि अ‍ॅडमिन दोघांसाठी संपूर्ण नियंत्रण'
                : lang === 'hi'
                ? 'छात्रों और एडमिन दोनों के लिए संपूर्ण नियंत्रण'
                : 'Built for Serious Students & Coaching Administrators'}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                icon: ShieldCheck,
                title:
                  lang === 'mr'
                    ? 'प्रवेश मंजुरी व गोपनीयता'
                    : lang === 'hi'
                    ? 'प्रवेश स्वीकृति व गोपनीयता'
                    : 'Admission Approval & Isolation',
                body:
                  lang === 'mr'
                    ? 'प्रत्येक नवीन विद्यार्थ्याला अद्वितीय Student ID मिळतो. अ‍ॅडमिन मंजुरीपर्यंत प्रवेश सुरक्षित राहतो व प्रत्येक विद्यार्थ्याचा डेटा स्वतंत्र असतो.'
                    : lang === 'hi'
                    ? 'प्रत्येक नए छात्र को विशिष्ट Student ID मिलता है। एडमिन स्वीकृति के बाद ही डैशबोर्ड खुलता है और डेटा पूर्णतः निजी रहता है।'
                    : 'Every new student receives a unique Student ID (STU000001) in PENDING state until approved. Database rules strictly isolate each student’s records.',
              },
              {
                num: '02',
                icon: FileSpreadsheet,
                title:
                  lang === 'mr'
                    ? 'Excel प्रश्न आयात मॉड्यूल'
                    : lang === 'hi'
                    ? 'Excel प्रश्न आयात मॉड्यूल'
                    : 'Bulk Excel Question Import',
                body:
                  lang === 'mr'
                    ? '29-स्तंभांचे त्रिभाषिक Excel टेम्पलेट डाउनलोड करा, चुका लाल रंगात तपासा, डुप्लिकेट ओळखा आणि हजारो प्रश्न एकाच वेळी अपलोड करा.'
                    : lang === 'hi'
                    ? '29-कॉलम त्रिभाषी Excel टेम्पलेट डाउनलोड करें, त्रुटियाँ लाल रंग में जांचें, डुप्लिकेट पहचानें और एक साथ प्रश्न अपलोड करें।'
                    : 'Download the 29-column trilingual template, upload Excel/CSV files, preview row-level validation errors in red, detect duplicates, and export error reports.',
              },
              {
                num: '03',
                icon: Timer,
                title:
                  lang === 'mr'
                    ? 'CBT ऑनलाइन मॉक परीक्षा'
                    : lang === 'hi'
                    ? 'CBT ऑनलाइन मॉक परीक्षा'
                    : 'CBT Mock Examination Engine',
                body:
                  lang === 'mr'
                    ? 'काउंटडाउन टाइमर, प्रश्न पॅलेट, Save & Next, Mark for Review, +4/−1 गुणांकन आणि परीक्षा संपताच सविस्तर स्कोअरकार्ड.'
                    : lang === 'hi'
                    ? 'काउंटडाउन टाइमर, प्रश्न पैलेट, Save & Next, Mark for Review, +4/−1 अंकन और तुरंत विस्तृत स्कोरकार्ड।'
                    : 'Countdown timer, question navigation palette, Save & Next, Mark for Review, editable positive/negative marking, and instant detailed scorecards.',
              },
              {
                num: '04',
                icon: BookOpen,
                title:
                  lang === 'mr'
                    ? 'अधिकृत महत्त्वाचे प्रश्न'
                    : lang === 'hi'
                    ? 'आधिकारिक महत्वपूर्ण प्रश्न'
                    : 'Official Important Questions',
                body:
                  lang === 'mr'
                    ? 'अ‍ॅडमिन महत्त्वाचे (IMPORTANT) प्रश्न चिन्हांकित करतात, तर विद्यार्थी स्वतःचे वैयक्तिक बुकमार्क व उजळणी चाचण्या तयार करू शकतात.'
                    : lang === 'hi'
                    ? 'एडमिन आधिकारिक IMPORTANT प्रश्न चिह्नित करते हैं, जबकि छात्र अपने व्यक्तिगत बुकमार्क और रिवीजन टेस्ट बना सकते हैं।'
                    : 'Authorized admins mark official IMPORTANT questions across subjects while students maintain separate personal bookmarks and revision tests.',
              },
              {
                num: '05',
                icon: LineChart,
                title:
                  lang === 'mr'
                    ? 'वैयक्तिक प्रगती विश्लेषण'
                    : lang === 'hi'
                    ? 'व्यक्तिगत प्रगति विश्लेषण'
                    : 'Personal Performance Analytics',
                body:
                  lang === 'mr'
                    ? 'अचूकता, विषयनिहाय कमकुवत व मजबूत प्रकरणे, चाचणीतील प्रगती आलेख आणि स्वयंचलित उजळणी सूचना.'
                    : lang === 'hi'
                    ? 'सटीकता, विषयवार कमजोर व मजबूत अध्याय, टेस्ट प्रगति चार्ट और स्वचालित रिवीजन सुझाव।'
                    : 'Track accuracy, subject strength & weakness, chapter mastery, test trends, and automatic weak-topic revision suggestions.',
              },
              {
                num: '06',
                icon: Globe,
                title:
                  lang === 'mr'
                    ? 'अखंड भाषा बदल'
                    : lang === 'hi'
                    ? 'सहज भाषा परिवर्तन'
                    : 'Progress-Safe Multilingual UI',
                body:
                  lang === 'mr'
                    ? 'मेनू, नोट्स, प्रश्न, पर्याय आणि स्पष्टीकरणे कधीही English, मराठी किंवा हिन्दीमध्ये बदला — तुमची प्रगती सुरक्षित राहते.'
                    : lang === 'hi'
                    ? 'मेनू, नोट्स, प्रश्न, विकल्प और व्याख्या कभी भी English, मराठी या हिन्दी में बदलें — आपकी प्रगति सुरक्षित रहती है।'
                    : 'Switch between English, मराठी, and हिन्दी anytime for menus, notes, questions, options, and explanations without losing your attempt history.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.num}
                  className="card-lift bg-white rounded-2xl border border-slate-200 p-6 hover:border-emerald-600/50 hover:shadow-md"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono tabular-nums text-slate-400 font-semibold">
                      {feat.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A]">{feat.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feat.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Free & Premium Plans */}
        <section id="plans" className="bg-white border-y border-slate-200 py-16 lg:py-22">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
                {lang === 'mr' ? 'सदस्यत्व योजना' : lang === 'hi' ? 'सदस्यता योजनाएँ' : 'Membership Tiers'}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                {lang === 'mr'
                  ? 'मोफत आणि प्रीमियम सदस्यत्व'
                  : lang === 'hi'
                  ? 'निःशुल्क एवं प्रीमियम सदस्यता'
                  : 'Free & Premium Membership Plans'}
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {lang === 'mr'
                  ? 'किंमती व मर्यादा अ‍ॅडमिनद्वारे बदलता येतात. प्रीमियम अ‍ॅक्सेस फक्त सर्व्हर/अ‍ॅडमिन पडताळणीनंतरच दिला जातो.'
                  : lang === 'hi'
                  ? 'मूल्य और सीमाएँ एडमिन द्वारा संपादनीय हैं। प्रीमियम एक्सेस केवल सत्यापन के बाद दिया जाता है।'
                  : 'Prices and daily limits are admin-configurable. Premium access is strictly granted via verified server/admin activation.'}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {[
                {
                  name: t.freePlan,
                  audience:
                    lang === 'mr'
                      ? 'सुरुवातीच्या अभ्यासासाठी'
                      : lang === 'hi'
                      ? 'शुरुआती तैयारी के लिए'
                      : 'For starting NEET prep',
                  price: '₹0',
                  cadence:
                    lang === 'mr' ? 'कोणतेही शुल्क नाही' : lang === 'hi' ? 'कोई शुल्क नहीं' : 'No payment required',
                  highlight: false,
                  items: [
                    'Student Registration & ID',
                    'Core NCERT Chapter Notes',
                    `${settings.freeDailyMcqLimit} Daily Practice MCQs`,
                    'Selected Chapter Tests',
                    'Basic Performance Summary',
                    'Basic Study Planner',
                  ],
                },
                {
                  name: 'Monthly Premium',
                  audience:
                    lang === 'mr'
                      ? 'मासिक उजळणीसाठी'
                      : lang === 'hi'
                      ? 'मासिक रिवीजन के लिए'
                      : 'For focused monthly revision',
                  price: `₹${settings.monthlyPriceInr}`,
                  cadence: lang === 'mr' ? 'प्रति महिना' : lang === 'hi' ? 'प्रति माह' : 'per month',
                  highlight: false,
                  items: [
                    'All Class 11 & 12 Chapters',
                    'Unlimited Daily MCQs',
                    'Full-Length Mock Tests',
                    'Important Question Revision',
                    'Detailed Weak-Topic Analytics',
                    'Complete Test History',
                  ],
                },
                {
                  name: 'Quarterly Premium',
                  audience:
                    lang === 'mr'
                      ? 'सर्वाधिक पसंतीची योजना'
                      : lang === 'hi'
                      ? 'सबसे लोकप्रिय विकल्प'
                      : 'Recommended · Exam cycle',
                  price: `₹${settings.quarterlyPriceInr}`,
                  cadence:
                    lang === 'mr' ? 'प्रति 3 महिने' : lang === 'hi' ? 'प्रति 3 माह' : 'per 3 months',
                  highlight: true,
                  items: [
                    'Everything in Monthly',
                    'Priority Mock Test Series',
                    'Custom Chapter & Topic Tests',
                    'Downloadable Revision Summary',
                    'Personal Chapter Notes',
                    'Personalized Study Timetable',
                  ],
                },
                {
                  name: 'Yearly Premium',
                  audience:
                    lang === 'mr'
                      ? 'संपूर्ण वर्षासाठी'
                      : lang === 'hi'
                      ? 'पूरे वर्ष की तैयारी'
                      : 'For full-year aspirants',
                  price: `₹${settings.yearlyPriceInr}`,
                  cadence: lang === 'mr' ? 'प्रति वर्ष' : lang === 'hi' ? 'प्रति वर्ष' : 'per year',
                  highlight: false,
                  items: [
                    'Everything in Quarterly',
                    'Full-Year Syllabus Coverage',
                    'All Trilingual PYQ & NCERT Sets',
                    'Long-Term Score Trend Reports',
                    'Revision Schedule Tracking',
                    'Best Value Annual Access',
                  ],
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`card-lift rounded-2xl p-6 flex flex-col justify-between border ${
                    plan.highlight
                      ? 'banner-navy-surface text-white border-[#1E3A5F] shadow-xl shadow-slate-900/15'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        plan.highlight ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                    >
                      {plan.audience}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold">{plan.name}</h3>
                    <div className="mt-4 pb-5 border-b border-current/10 flex items-baseline gap-1.5">
                      <span className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums">
                        {plan.price}
                      </span>
                      <span
                        className={`text-xs ${plan.highlight ? 'text-slate-300' : 'text-slate-500'}`}
                      >
                        {plan.cadence}
                      </span>
                    </div>
                    <ul className="mt-5 space-y-2.5 text-xs">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              plan.highlight ? 'text-emerald-400' : 'text-[#059669]'
                            }`}
                          />
                          <span className={plan.highlight ? 'text-slate-200' : 'text-slate-600'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('register')}
                    className={`mt-7 w-full py-2.5 px-4 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      plan.highlight
                        ? 'bg-[#059669] text-white hover:bg-[#047857]'
                        : 'bg-slate-100 text-[#0F172A] hover:bg-slate-200'
                    }`}
                  >
                    {t.applyAdmission}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Admission Workflow Banner */}
        <section id="admissions" className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="banner-navy-surface rounded-2xl text-white p-8 lg:p-12 border border-[#1E3A5F] shadow-xl shadow-slate-900/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                {lang === 'mr' ? 'प्रवेश प्रक्रिया' : lang === 'hi' ? 'प्रवेश प्रक्रिया' : 'Admissions Workflow'}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
                {lang === 'mr'
                  ? '3 सोप्या टप्प्यांत प्रवेश व अभ्यास सुरू करा'
                  : lang === 'hi'
                  ? '3 सरल चरणों में प्रवेश और अध्ययन शुरू करें'
                  : 'Simple 3-Step Admission & Approval Process'}
              </h2>
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-slate-300">
                <div className="pt-4 border-t border-white/15">
                  <p className="font-mono text-emerald-400 text-xs font-semibold mb-1.5">
                    01. {lang === 'mr' ? 'नोंदणी करा' : lang === 'hi' ? 'पंजीकरण करें' : 'Register'}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    {lang === 'mr'
                      ? 'Google खात्याने साइन इन करा आणि तुमची इयत्ता, NEET वर्ष, शहर व आवडती भाषा भरा.'
                      : lang === 'hi'
                      ? 'Google खाते से साइन इन करें और कक्षा, NEET वर्ष, शहर व भाषा दर्ज करें।'
                      : 'Sign in with your Google account and submit your class, NEET year, city, and preferred language.'}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/15">
                  <p className="font-mono text-emerald-400 text-xs font-semibold mb-1.5">
                    02. {lang === 'mr' ? 'पडताळणी' : lang === 'hi' ? 'सत्यापन' : 'Verification'}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    {lang === 'mr'
                      ? 'तुमचा अद्वितीय Student ID मिळवा आणि अ‍ॅडमिन मंजुरीची स्थिती थेट तपासा.'
                      : lang === 'hi'
                      ? 'अपना विशिष्ट Student ID प्राप्त करें और एडमिन स्वीकृति की स्थिति लाइव देखें।'
                      : 'Receive your unique Student ID (STU000001). Track live status while Admin reviews your application.'}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/15">
                  <p className="font-mono text-emerald-400 text-xs font-semibold mb-1.5">
                    03. {lang === 'mr' ? 'अभ्यास व परीक्षा' : lang === 'hi' ? 'अध्ययन व परीक्षा' : 'Learn & Test'}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    {lang === 'mr'
                      ? 'मंजुरी मिळताच वैयक्तिक डॅशबोर्ड, NCERT नोट्स, सराव व मॉक परीक्षा सुरू करा.'
                      : lang === 'hi'
                      ? 'स्वीकृति मिलते ही निजी डैशबोर्ड, NCERT नोट्स, अभ्यास और मॉक टेस्ट शुरू करें।'
                      : 'Once approved, unlock your private dashboard, NCERT notes, MCQ practice, and mock tests.'}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="w-full py-3.5 px-5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{t.applyAdmission}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="w-full py-3.5 px-5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {lang === 'mr'
                  ? 'अर्ज स्थिती तपासा / लॉगिन'
                  : lang === 'hi'
                  ? 'आवेदन स्थिति देखें / लॉगिन'
                  : 'Check Status / Student Login'}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="6" fill="#0F172A" />
              <path
                d="M9 19V9l10 10V9"
                stroke="#10B981"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="font-semibold text-slate-800">
              © {new Date().getFullYear()} {t.brand}
            </p>
          </div>
          <p className="text-center sm:text-right">
            Original NCERT-aligned educational content · English · मराठी · हिन्दी
          </p>
        </div>
      </footer>
    </div>
  );
};
