import type { Language } from '../types';

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'English',
  mr: 'मराठी',
  hi: 'हिन्दी',
};

export interface Translations {
  brand: string;
  brandShort: string;
  tagline: string;
  navCurriculum: string;
  navFeatures: string;
  navPlans: string;
  navStatus: string;
  signIn: string;
  applyAdmission: string;
  heroTitle: string;
  heroSubtitle: string;
  startFreeAdmission: string;
  studentLogin: string;
  adminConsole: string;
  logout: string;
  physics: string;
  chemistry: string;
  biology: string;
  dashboard: string;
  studyMaterial: string;
  practice: string;
  importantQuestions: string;
  mockTests: string;
  analytics: string;
  studyPlanner: string;
  membership: string;
  welcomeBack: string;
  studentId: string;
  admissionStatus: string;
  membershipPlan: string;
  neetYear: string;
  preferredLanguage: string;
  dailyTarget: string;
  todayStudyTime: string;
  attempted: string;
  correct: string;
  incorrect: string;
  accuracy: string;
  pendingTitle: string;
  pendingMsg: string;
  rejectedTitle: string;
  suspendedTitle: string;
  saveAndNext: string;
  previous: string;
  clearResponse: string;
  markForReview: string;
  submitTest: string;
  explanation: string;
  bookmark: string;
  bookmarked: string;
  important: string;
  freePlan: string;
  premiumPlan: string;
  allSubjects: string;
  class11: string;
  class12: string;
  easy: string;
  medium: string;
  hard: string;
  chapterNotes: string;
  formulas: string;
  definitions: string;
  quickRevision: string;
  personalNotes: string;
  startChapterPractice: string;
  startChapterTest: string;
  recentTests: string;
  recommendations: string;
  announcements: string;
  noDataYet: string;
  testInstructionsTitle: string;
  testInstructionsList: string[];
  switchToStudent: string;
  switchToAdmin: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brand: 'NEET Smart Learning System',
    brandShort: 'NEET Smart',
    tagline: 'Learn Smart. Practice More. Achieve Your NEET Dream.',
    navCurriculum: 'Curriculum',
    navFeatures: 'Features',
    navPlans: 'Plans',
    navStatus: 'Admissions',
    signIn: 'Sign In',
    applyAdmission: 'Apply for Admission',
    heroTitle: 'Focused NEET-UG preparation in English, Marathi, and Hindi.',
    heroSubtitle:
      'NCERT-aligned notes, multilingual MCQ practice, official Important Questions, computer-based mock examinations, and personal performance analytics—with verified admission approval and student privacy.',
    startFreeAdmission: 'Apply for Admission',
    studentLogin: 'Student Login',
    adminConsole: 'Admin Console',
    logout: 'Sign Out',
    physics: 'Physics',
    chemistry: 'Chemistry',
    biology: 'Biology',
    dashboard: 'Dashboard',
    studyMaterial: 'Study Material',
    practice: 'MCQ Practice',
    importantQuestions: 'Important Questions',
    mockTests: 'Online Tests',
    analytics: 'Analytics',
    studyPlanner: 'Study Planner',
    membership: 'Plans',
    welcomeBack: 'Welcome back',
    studentId: 'Student ID',
    admissionStatus: 'Admission Status',
    membershipPlan: 'Plan',
    neetYear: 'NEET Year',
    preferredLanguage: 'Language',
    dailyTarget: 'Daily Target',
    todayStudyTime: "Today's Study",
    attempted: 'Attempted',
    correct: 'Correct',
    incorrect: 'Incorrect',
    accuracy: 'Accuracy',
    pendingTitle: 'Admission Application Submitted',
    pendingMsg:
      'Your admission application has been submitted successfully. Please wait for Admin approval.',
    rejectedTitle: 'Admission Application Rejected',
    suspendedTitle: 'Account Temporarily Suspended',
    saveAndNext: 'Save & Next',
    previous: 'Previous',
    clearResponse: 'Clear Response',
    markForReview: 'Mark for Review',
    submitTest: 'Submit Test',
    explanation: 'Answer Explanation',
    bookmark: 'Bookmark',
    bookmarked: 'Bookmarked',
    important: 'IMPORTANT',
    freePlan: 'Free Plan',
    premiumPlan: 'Premium Plan',
    allSubjects: 'All Subjects',
    class11: 'Class 11',
    class12: 'Class 12',
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    chapterNotes: 'Detailed Notes',
    formulas: 'Formula Sheet',
    definitions: 'Key Definitions',
    quickRevision: 'Quick Revision',
    personalNotes: 'My Notes',
    startChapterPractice: 'Practice Chapter MCQs',
    startChapterTest: 'Take Chapter Test',
    recentTests: 'Recent Test Results',
    recommendations: 'Revision Recommendations',
    announcements: 'Announcements',
    noDataYet: 'No records yet. Start practicing to build your personal analytics.',
    testInstructionsTitle: 'Examination Instructions',
    testInstructionsList: [
      'Each question has four options (A, B, C, D) with one single correct answer.',
      'Use Save & Next to record your answer and move forward.',
      'Marked for Review questions with a selected answer are evaluated on submission.',
      'The test auto-submits when the countdown timer reaches zero.',
      'Marks are calculated strictly using the configured NEET-UG positive and negative marking scheme.',
    ],
    switchToStudent: 'Student View',
    switchToAdmin: 'Admin Console',
  },
  mr: {
    brand: 'NEET स्मार्ट लर्निंग सिस्टम',
    brandShort: 'NEET स्मार्ट',
    tagline: 'स्मार्ट शिका. अधिक सराव करा. तुमचे NEET स्वप्न पूर्ण करा.',
    navCurriculum: 'अभ्यासक्रम',
    navFeatures: 'वैशिष्ट्ये',
    navPlans: 'योजना',
    navStatus: 'प्रवेश',
    signIn: 'लॉगिन',
    applyAdmission: 'प्रवेश अर्ज करा',
    heroTitle: 'इंग्रजी, मराठी आणि हिंदीमध्ये अचूक NEET-UG तयारी.',
    heroSubtitle:
      'NCERT-आधारित अभ्यास साहित्य, बहुभाषिक MCQ सराव, अधिकृत महत्त्वाचे प्रश्न, संगणक-आधारित मॉक परीक्षा आणि वैयक्तिक प्रगती विश्लेषण—प्रशासकीय प्रवेश मंजुरी आणि संपूर्ण विद्यार्थी गोपनीयतेसह.',
    startFreeAdmission: 'प्रवेश अर्ज करा',
    studentLogin: 'विद्यार्थी लॉगिन',
    adminConsole: 'अ‍ॅडमिन पॅनेल',
    logout: 'बाहेर पडा',
    physics: 'भौतिकशास्त्र',
    chemistry: 'रसायनशास्त्र',
    biology: 'जीवशास्त्र',
    dashboard: 'डॅशबोर्ड',
    studyMaterial: 'अभ्यास साहित्य',
    practice: 'MCQ सराव',
    importantQuestions: 'महत्त्वाचे प्रश्न',
    mockTests: 'ऑनलाइन परीक्षा',
    analytics: 'प्रगती विश्लेषण',
    studyPlanner: 'अभ्यास वेळापत्रक',
    membership: 'सदस्यत्व योजना',
    welcomeBack: 'पुन्हा स्वागत आहे',
    studentId: 'विद्यार्थी आयडी',
    admissionStatus: 'प्रवेश स्थिती',
    membershipPlan: 'योजना',
    neetYear: 'NEET वर्ष',
    preferredLanguage: 'भाषा',
    dailyTarget: 'दैनिक लक्ष्य',
    todayStudyTime: 'आजचा अभ्यास',
    attempted: 'सोडवलेले',
    correct: 'बरोबर',
    incorrect: 'चूक',
    accuracy: 'अचूकता',
    pendingTitle: 'प्रवेश अर्ज सादर झाला आहे',
    pendingMsg:
      'तुमचा प्रवेश अर्ज यशस्वीरित्या सादर झाला आहे. कृपया अ‍ॅडमिनच्या मंजुरीची प्रतीक्षा करा.',
    rejectedTitle: 'प्रवेश अर्ज नाकारण्यात आला',
    suspendedTitle: 'खाते तात्पुरते स्थगित केले आहे',
    saveAndNext: 'जतन करा व पुढे',
    previous: 'मागील',
    clearResponse: 'उत्तर पुसा',
    markForReview: 'पुनरावलोकनासाठी चिन्हांकित करा',
    submitTest: 'परीक्षा सबमिट करा',
    explanation: 'उत्तराचे स्पष्टीकरण',
    bookmark: 'बुकमार्क',
    bookmarked: 'बुकमार्क केले',
    important: 'महत्त्वाचे',
    freePlan: 'मोफत योजना',
    premiumPlan: 'प्रीमियम योजना',
    allSubjects: 'सर्व विषय',
    class11: 'इयत्ता 11 वी',
    class12: 'इयत्ता 12 वी',
    easy: 'सोपे',
    medium: 'मध्यम',
    hard: 'कठीण',
    chapterNotes: 'सविस्तर नोट्स',
    formulas: 'सूत्र तक्ता',
    definitions: 'महत्त्वाच्या व्याख्या',
    quickRevision: 'जलद उजळणी',
    personalNotes: 'माझ्या नोट्स',
    startChapterPractice: 'प्रकरण MCQ सराव',
    startChapterTest: 'प्रकरण परीक्षा द्या',
    recentTests: 'अलीकडील परीक्षा निकाल',
    recommendations: 'उजळणी शिफारसी',
    announcements: 'सूचना',
    noDataYet: 'अद्याप नोंद नाही. वैयक्तिक विश्लेषणासाठी सराव सुरू करा.',
    testInstructionsTitle: 'परीक्षा सूचना',
    testInstructionsList: [
      'प्रत्येक प्रश्नासाठी चार पर्याय (A, B, C, D) असून एकच अचूक उत्तर आहे.',
      'उत्तर जतन करून पुढील प्रश्नावर जाण्यासाठी "जतन करा व पुढे" दाबा.',
      'पर्याय निवडलेले आणि पुनरावलोकनासाठी चिन्हांकित केलेले प्रश्न तपासले जातील.',
      'वेळ संपल्यावर परीक्षा आपोआप सबमिट होईल.',
      'अधिकृत NEET-UG गुणांकन व निगेटिव्ह मार्किंगनुसार गुण मोजले जातील.',
    ],
    switchToStudent: 'विद्यार्थी दृश्य',
    switchToAdmin: 'अ‍ॅडमिन पॅनेल',
  },
  hi: {
    brand: 'NEET स्मार्ट लर्निंग सिस्टम',
    brandShort: 'NEET स्मार्ट',
    tagline: 'स्मार्ट सीखें। अधिक अभ्यास करें। अपना NEET सपना पूरा करें।',
    navCurriculum: 'पाठ्यक्रम',
    navFeatures: 'विशेषताएँ',
    navPlans: 'योजनाएँ',
    navStatus: 'प्रवेश',
    signIn: 'लॉगिन',
    applyAdmission: 'प्रवेश आवेदन करें',
    heroTitle: 'अंग्रेज़ी, मराठी और हिन्दी में सटीक NEET-UG तैयारी।',
    heroSubtitle:
      'NCERT-आधारित अध्ययन सामग्री, बहुभाषी MCQ अभ्यास, आधिकारिक महत्वपूर्ण प्रश्न, कंप्यूटर-आधारित मॉक परीक्षाएँ और व्यक्तिगत प्रगति विश्लेषण—प्रवेश स्वीकृति व छात्र गोपनीयता के साथ।',
    startFreeAdmission: 'प्रवेश आवेदन करें',
    studentLogin: 'छात्र लॉगिन',
    adminConsole: 'एडमिन पैनल',
    logout: 'लॉगआउट',
    physics: 'भौतिक विज्ञान',
    chemistry: 'रसायन विज्ञान',
    biology: 'जीव विज्ञान',
    dashboard: 'डैशबोर्ड',
    studyMaterial: 'अध्ययन सामग्री',
    practice: 'MCQ अभ्यास',
    importantQuestions: 'महत्वपूर्ण प्रश्न',
    mockTests: 'ऑनलाइन परीक्षा',
    analytics: 'प्रगति विश्लेषण',
    studyPlanner: 'अध्ययन योजना',
    membership: 'सदस्यता योजना',
    welcomeBack: 'पुनः स्वागत है',
    studentId: 'छात्र आईडी',
    admissionStatus: 'प्रवेश स्थिति',
    membershipPlan: 'योजना',
    neetYear: 'NEET वर्ष',
    preferredLanguage: 'भाषा',
    dailyTarget: 'दैनिक लक्ष्य',
    todayStudyTime: 'आज का अध्ययन',
    attempted: 'प्रयास किए',
    correct: 'सही',
    incorrect: 'गलत',
    accuracy: 'सटीकता',
    pendingTitle: 'प्रवेश आवेदन जमा हो गया है',
    pendingMsg:
      'आपका प्रवेश आवेदन सफलतापूर्वक जमा हो गया है। कृपया एडमिन की स्वीकृति की प्रतीक्षा करें।',
    rejectedTitle: 'प्रवेश आवेदन अस्वीकृत',
    suspendedTitle: 'खाता अस्थायी रूप से निलंबित है',
    saveAndNext: 'सहेजें और आगे बढ़ें',
    previous: 'पिछला',
    clearResponse: 'उत्तर हटाएँ',
    markForReview: 'समीक्षा हेतु चिह्नित करें',
    submitTest: 'परीक्षा सबमिट करें',
    explanation: 'उत्तर व्याख्या',
    bookmark: 'बुकमार्क',
    bookmarked: 'बुकमार्क किया गया',
    important: 'महत्वपूर्ण',
    freePlan: 'निःशुल्क योजना',
    premiumPlan: 'प्रीमियम योजना',
    allSubjects: 'सभी विषय',
    class11: 'कक्षा 11',
    class12: 'कक्षा 12',
    easy: 'आसान',
    medium: 'मध्यम',
    hard: 'कठिन',
    chapterNotes: 'विस्तृत नोट्स',
    formulas: 'सूत्र तालिका',
    definitions: 'मुख्य परिभाषाएँ',
    quickRevision: 'त्वरित पुनरावृत्ति',
    personalNotes: 'मेरे नोट्स',
    startChapterPractice: 'अध्याय MCQ अभ्यास',
    startChapterTest: 'अध्याय परीक्षा दें',
    recentTests: 'हाल के परीक्षा परिणाम',
    recommendations: 'पुनरावृत्ति सुझाव',
    announcements: 'घोषणाएँ',
    noDataYet: 'अभी कोई रिकॉर्ड नहीं है। व्यक्तिगत विश्लेषण के लिए अभ्यास शुरू करें।',
    testInstructionsTitle: 'परीक्षा निर्देश',
    testInstructionsList: [
      'प्रत्येक प्रश्न के चार विकल्प (A, B, C, D) हैं और केवल एक सही उत्तर है।',
      'उत्तर सहेजकर अगले प्रश्न पर जाने के लिए "सहेजें और आगे बढ़ें" दबाएँ।',
      'समीक्षा के लिए चिह्नित प्रश्न जिनमें विकल्प चुना गया है, उनका मूल्यांकन होगा।',
      'समय समाप्त होने पर परीक्षा स्वतः सबमिट हो जाएगी।',
      'अंक आधिकारिक NEET-UG सकारात्मक एवं नकारात्मक अंकन नियम के अनुसार गिने जाएँगे।',
    ],
    switchToStudent: 'छात्र दृश्य',
    switchToAdmin: 'एडमिन पैनल',
  },
};

export function subjectLabel(subject: string, lang: Language): string {
  const t = TRANSLATIONS[lang];
  if (subject === 'Physics') return t.physics;
  if (subject === 'Chemistry') return t.chemistry;
  if (subject === 'Biology') return t.biology;
  if (subject === 'All') return t.allSubjects;
  return subject;
}
