import React, { useState } from 'react';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Check,
  FileSpreadsheet,
  FlaskConical,
  Globe,
  LineChart,
  Microscope,
  ShieldCheck,
  Timer,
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

export const LandingPage: React.FC<Props> = ({ lang, onChangeLang, settings, onOpenAuth }) => {
  const t = TRANSLATIONS[lang];
  const [sampleCorrect, setSampleCorrect] = useState(145);
  const [sampleWrong, setSampleWrong] = useState(15);
  const maxQ = settings.fullMockQuestions || 180;
  const clampedWrong = Math.min(sampleWrong, maxQ - sampleCorrect);
  const projectedScore =
    sampleCorrect * settings.defaultMarksCorrect - clampedWrong * settings.defaultMarksWrong;
  const maxMarks = maxQ * settings.defaultMarksCorrect;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
          >
            {t.brandShort}
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#curriculum" className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0">
              {t.navCurriculum}
            </a>
            <a href="#features" className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0">
              {t.navFeatures}
            </a>
            <a href="#plans" className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0">
              {t.navPlans}
            </a>
            <a href="#admissions" className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0">
              {t.navStatus}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="px-4 py-2 text-sm font-medium text-white bg-[#0F172A] rounded-lg hover:bg-[#16243B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.signIn}
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero Split Section */}
        <section className="max-w-7xl mx-auto px-6 pt-10 pb-16 lg:pt-14 lg:pb-20">
          {/* Language & PWA Utility Strip below header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200">
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <Globe className="w-4 h-4 text-[#059669] shrink-0" />
              <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                {(['en', 'mr', 'hi'] as Language[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === code
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {LANGUAGE_LABELS[code]}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span>NEET-UG {settings.examYear}</span>
              <span aria-hidden="true">·</span>
              <span>Physics / Chemistry / Biology</span>
              <PWAInstallButton lang={lang} compact />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#059669] mb-3">{t.tagline}</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.12] max-w-2xl">
                {t.heroTitle}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {t.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#059669] rounded-lg hover:bg-[#047857] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.startFreeAdmission}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="px-6 py-3 text-sm font-semibold text-[#0F172A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.studentLogin}
                </button>
              </div>
            </div>

            {/* Interactive NEET Score Estimator Card (Real Interactive Focal Visual) */}
            <div className="lg:col-span-5 bg-[#0F172A] text-white rounded-xl p-7 flex flex-col justify-between border border-[#1E3A5F]">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-300 pb-4 border-b border-white/10">
                  <span className="font-medium">
                    {lang === 'mr'
                      ? 'NEET-UG गुणांकन कॅल्क्युलेटर'
                      : lang === 'hi'
                      ? 'NEET-UG स्कोर कैलकुलेटर'
                      : 'NEET-UG Marking Simulator'}
                  </span>
                  <span className="font-mono tabular-nums">
                    +{settings.defaultMarksCorrect} / −{settings.defaultMarksWrong}
                  </span>
                </div>

                <div className="mt-6 flex items-baseline justify-between">
                  <div>
                    <p className="text-xs text-slate-400">
                      {lang === 'mr' ? 'अंदाजित गुण' : lang === 'hi' ? 'अनुमानित अंक' : 'Projected Score'}
                    </p>
                    <p className="text-5xl font-bold font-mono tabular-nums tracking-tight mt-1 text-white">
                      {projectedScore}
                      <span className="text-xl font-normal text-slate-400"> / {maxMarks}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">{t.accuracy}</p>
                    <p className="text-2xl font-semibold font-mono tabular-nums text-emerald-400 mt-1">
                      {sampleCorrect + clampedWrong > 0
                        ? Math.round((sampleCorrect / (sampleCorrect + clampedWrong)) * 100)
                        : 0}
                      %
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-5">
                  <label className="block text-xs">
                    <span className="flex justify-between text-slate-300 mb-1.5">
                      <span>{t.correct}</span>
                      <span className="font-mono tabular-nums text-emerald-400">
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
                      className="w-full accent-emerald-500"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="flex justify-between text-slate-300 mb-1.5">
                      <span>{t.incorrect}</span>
                      <span className="font-mono tabular-nums text-rose-300">
                        {clampedWrong} (−{clampedWrong * settings.defaultMarksWrong})
                      </span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={maxQ - sampleCorrect}
                      value={clampedWrong}
                      onChange={(e) => setSampleWrong(Number(e.target.value))}
                      className="w-full accent-rose-400"
                    />
                  </label>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="text-slate-400">{t.attempted}</p>
                  <p className="font-mono tabular-nums text-sm font-semibold mt-0.5">
                    {sampleCorrect + clampedWrong} / {maxQ}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">
                    {lang === 'mr' ? 'कालावधी' : lang === 'hi' ? 'अवधि' : 'Duration'}
                  </p>
                  <p className="font-mono tabular-nums text-sm font-semibold mt-0.5">
                    {settings.fullMockDurationMins} min
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">
                    {lang === 'mr' ? 'न सोडवलेले' : lang === 'hi' ? 'अनुत्तरित' : 'Unattempted'}
                  </p>
                  <p className="font-mono tabular-nums text-sm font-semibold mt-0.5">
                    {maxQ - sampleCorrect - clampedWrong}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column quantitative proof strip below hero split */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {[
              { value: '3', label: lang === 'mr' ? 'पूर्ण भाषा (EN / MR / HI)' : lang === 'hi' ? 'पूर्ण भाषाएँ (EN / MR / HI)' : 'Complete Languages (EN · MR · HI)' },
              { value: '29', label: lang === 'mr' ? 'Excel आयात स्तंभ' : lang === 'hi' ? 'Excel आयात कॉलम' : 'Excel Template Import Columns' },
              { value: '100%', label: lang === 'mr' ? 'विद्यार्थी डेटा गोपनीयता' : lang === 'hi' ? 'छात्र डेटा गोपनीयता' : 'Private Student Data Isolation' },
              { value: 'PWA', label: lang === 'mr' ? 'मोबाईल अ‍ॅप अनुभव' : lang === 'hi' ? 'मोबाइल ऐप अनुभव' : 'Installable Offline-Ready App' },
            ].map((item) => (
              <div key={item.label} className="bg-white p-5">
                <p className="text-2xl font-bold font-mono tabular-nums text-[#0F172A]">{item.value}</p>
                <p className="mt-1 text-xs text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Curriculum Section */}
        <section id="curriculum" className="bg-white border-y border-slate-200 py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-[#0F172A]">
                {lang === 'mr'
                  ? 'संपूर्ण NCERT-आधारित NEET-UG अभ्यासक्रम'
                  : lang === 'hi'
                  ? 'संपूर्ण NCERT-आधारित NEET-UG पाठ्यक्रम'
                  : 'Complete NCERT-Aligned NEET-UG Curriculum'}
              </h2>
              <p className="mt-3 text-slate-600">
                {lang === 'mr'
                  ? 'विषय → इयत्ता → प्रकरण → उपघटक → अभ्यास साहित्य → सराव प्रश्न अशी सुटसुटीत रचना.'
                  : lang === 'hi'
                  ? 'विषय → कक्षा → अध्याय → उपविषय → अध्ययन सामग्री → अभ्यास प्रश्न की व्यवस्थित संरचना।'
                  : 'Structured systematically from Subject to Class, Chapter, Topic, Study Notes, Formula Sheets, Interactive Diagrams, and Practice Questions.'}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Atom,
                  name: t.physics,
                  meta: 'Class 11 & 12 · 45 Questions · 180 Marks',
                  branches: 'Mechanics · Electrodynamics · Optics · Modern Physics',
                  desc:
                    lang === 'mr'
                      ? 'संकल्पना स्पष्टीकरण, सूत्र तक्ते, सोडवलेली उदाहरणे, संवादात्मक परिपथ आकृत्या आणि संख्यात्मक सराव.'
                      : lang === 'hi'
                      ? 'अवधारणा व्याख्या, सूत्र तालिकाएँ, हल किए गए उदाहरण, इंटरैक्टिव आरेख और संख्यात्मक अभ्यास।'
                      : 'Concept explanations, formula sheets, solved numerical examples, interactive circuit & graph diagrams, and application MCQs.',
                },
                {
                  icon: FlaskConical,
                  name: t.chemistry,
                  meta: 'Class 11 & 12 · 45 Questions · 180 Marks',
                  branches: 'Physical · Organic · Inorganic Chemistry',
                  desc:
                    lang === 'mr'
                      ? 'NCERT-आधारित स्पष्टीकरण, महत्त्वाच्या अभिक्रिया, रासायनिक समीकरणे, क्रियाविधी आणि अणू रचना.'
                      : lang === 'hi'
                      ? 'NCERT-आधारित व्याख्या, प्रमुख अभिक्रियाएँ, रासायनिक समीकरण, क्रियाविधि और परमाणु संरचना।'
                      : 'Divided into Physical, Organic, and Inorganic tracks with named reactions, chemical equations, mechanisms, and atomic models.',
                },
                {
                  icon: Microscope,
                  name: t.biology,
                  meta: 'Class 11 & 12 · 90 Questions · 360 Marks',
                  branches: 'Botany · Zoology · Genetics',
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
                  <div key={subj.name} className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-[#0F172A] text-white flex items-center justify-center mb-5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0F172A]">{subj.name}</h3>
                      <p className="mt-1 text-xs font-mono tabular-nums text-slate-500">{subj.meta}</p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">{subj.desc}</p>
                    </div>
                    <p className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500">
                      {subj.branches}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Platform Capabilities */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#0F172A]">
              {lang === 'mr'
                ? 'विद्यार्थी आणि अ‍ॅडमिन दोघांसाठी संपूर्ण नियंत्रण'
                : lang === 'hi'
                ? 'छात्रों और एडमिन दोनों के लिए संपूर्ण नियंत्रण'
                : 'Built for Serious Students & Coaching Administrators'}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {[
              {
                icon: ShieldCheck,
                title: lang === 'mr' ? 'प्रवेश मंजुरी व गोपनीयता' : lang === 'hi' ? 'प्रवेश स्वीकृति व गोपनीयता' : 'Admission Approval & Isolation',
                body: 'Every new student receives a unique Student ID (STU000001) in PENDING state until approved. Database rules strictly isolate each student’s records.',
              },
              {
                icon: FileSpreadsheet,
                title: lang === 'mr' ? 'Excel प्रश्न आयात मॉड्यूल' : lang === 'hi' ? 'Excel प्रश्न आयात मॉड्यूल' : 'Bulk Excel Question Import',
                body: 'Download the 29-column trilingual template, upload Excel/CSV files, preview row-level validation errors in red, detect duplicates, and export error reports.',
              },
              {
                icon: Timer,
                title: lang === 'mr' ? 'CBT ऑनलाइन मॉक परीक्षा' : lang === 'hi' ? 'CBT ऑनलाइन मॉक परीक्षा' : 'CBT Mock Examination Engine',
                body: 'Countdown timer, question navigation palette, Save & Next, Mark for Review, editable positive/negative marking, and instant detailed scorecards.',
              },
              {
                icon: BookOpen,
                title: lang === 'mr' ? 'अधिकृत महत्त्वाचे प्रश्न' : lang === 'hi' ? 'आधिकारिक महत्वपूर्ण प्रश्न' : 'Official Important Questions',
                body: 'Authorized admins mark official IMPORTANT questions across subjects while students maintain separate personal bookmarks and revision tests.',
              },
              {
                icon: LineChart,
                title: lang === 'mr' ? 'वैयक्तिक प्रगती विश्लेषण' : lang === 'hi' ? 'व्यक्तिगत प्रगति विश्लेषण' : 'Personal Performance Analytics',
                body: 'Track accuracy, subject strength & weakness, chapter mastery, test trends, and automatic weak-topic revision suggestions.',
              },
              {
                icon: Globe,
                title: lang === 'mr' ? 'अखंड भाषा बदल' : lang === 'hi' ? 'सहज भाषा परिवर्तन' : 'Progress-Safe Multilingual UI',
                body: 'Switch between English, मराठी, and हिन्दी anytime for menus, notes, questions, options, and explanations without losing your attempt history.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="pt-5 border-t border-slate-200">
                  <Icon className="w-5 h-5 text-[#059669] mb-3" />
                  <h3 className="text-base font-semibold text-[#0F172A]">{feat.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feat.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Free & Premium Plans */}
        <section id="plans" className="bg-white border-y border-slate-200 py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-[#0F172A]">
                {lang === 'mr' ? 'मोफत आणि प्रीमियम सदस्यत्व' : lang === 'hi' ? 'निःशुल्क एवं प्रीमियम सदस्यता' : 'Free & Premium Membership Plans'}
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                {lang === 'mr'
                  ? 'किंमती व मर्यादा अ‍ॅडमिनद्वारे बदलता येतात. प्रीमियम अ‍ॅक्सेस फक्त सर्व्हर/अ‍ॅडमिन पडताळणीनंतरच दिला जातो.'
                  : lang === 'hi'
                  ? 'मूल्य और सीमाएँ एडमिन द्वारा संपादनीय हैं। प्रीमियम एक्सेस केवल सत्यापन के बाद दिया जाता है।'
                  : 'Prices and daily limits are admin-configurable. Premium access is strictly granted via verified server/admin activation—never fake frontend flags.'}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  name: t.freePlan,
                  audience: 'For starting NEET prep',
                  price: '₹0',
                  cadence: 'No payment required',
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
                  audience: 'For focused monthly revision',
                  price: `₹${settings.monthlyPriceInr}`,
                  cadence: 'per month',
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
                  audience: 'For structured exam cycles',
                  price: `₹${settings.quarterlyPriceInr}`,
                  cadence: 'per 3 months',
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
                  audience: 'For full-year aspirants',
                  price: `₹${settings.yearlyPriceInr}`,
                  cadence: 'per year',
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
                  className={`rounded-xl p-6 flex flex-col justify-between border ${
                    plan.highlight
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-white text-slate-900 border-slate-200'
                  }`}
                >
                  <div>
                    <p className={`text-xs ${plan.highlight ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {plan.audience}
                    </p>
                    <h3 className="mt-1 text-lg font-bold">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold font-mono tabular-nums">{plan.price}</span>
                      <span className={`text-xs ${plan.highlight ? 'text-slate-300' : 'text-slate-500'}`}>
                        {plan.cadence}
                      </span>
                    </div>
                    <ul className="mt-6 space-y-2.5 text-xs">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.highlight ? 'text-emerald-400' : 'text-[#059669]'}`} />
                          <span className={plan.highlight ? 'text-slate-200' : 'text-slate-600'}>{item}</span>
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

        {/* Admission Workflow Section */}
        <section id="admissions" className="max-w-7xl mx-auto px-6 py-16">
          <div className="rounded-xl bg-[#0F172A] text-white p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {lang === 'mr'
                  ? '3 सोप्या टप्प्यांत प्रवेश व अभ्यास सुरू करा'
                  : lang === 'hi'
                  ? '3 सरल चरणों में प्रवेश और अध्ययन शुरू करें'
                  : 'Simple 3-Step Admission & Approval Process'}
              </h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-slate-300">
                <div>
                  <p className="font-mono text-emerald-400 text-xs mb-1">01. Register</p>
                  <p>Sign in with your account and submit your class, NEET year, city, and preferred language.</p>
                </div>
                <div>
                  <p className="font-mono text-emerald-400 text-xs mb-1">02. Verification</p>
                  <p>Receive your unique Student ID (STU000001). Track live status while Admin reviews your application.</p>
                </div>
                <div>
                  <p className="font-mono text-emerald-400 text-xs mb-1">03. Learn &amp; Test</p>
                  <p>Once approved, unlock your private dashboard, NCERT notes, MCQ practice, and mock tests.</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="w-full py-3 px-5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.applyAdmission}
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="w-full py-3 px-5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {lang === 'mr' ? 'अर्ज स्थिती तपासा / लॉगिन' : lang === 'hi' ? 'आवेदन स्थिति देखें / लॉगिन' : 'Check Status / Student Login'}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="font-medium text-slate-700">
            © {new Date().getFullYear()} {t.brand}
          </p>
          <p>
            Original NCERT-aligned educational content · English · मराठी · हिन्दी
          </p>
        </div>
      </footer>
    </div>
  );
};
