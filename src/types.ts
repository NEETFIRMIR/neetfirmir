import type { Timestamp } from 'firebase/firestore';

export type Language = 'en' | 'mr' | 'hi';

export type UserRole = 'student' | 'content_admin' | 'super_admin';

export type AdmissionStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';

export type MembershipPlan = 'FREE' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';

export type CurrentClass = 'Class 11' | 'Class 12' | 'Class 12 Passed' | 'NEET Dropper';

export type SubjectName = 'Physics' | 'Chemistry' | 'Biology';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export type QuestionType = 'MCQ' | 'Numerical' | 'Assertion-Reason';

export type QuestionSource = 'NCERT' | 'Additional' | 'Verified PYQ';

export type CorrectOption = 'A' | 'B' | 'C' | 'D';

export type TestType =
  | 'Chapter Test'
  | 'Topic Test'
  | 'Subject Test'
  | 'Full-Length Mock Test'
  | 'Important Questions Test'
  | 'Revision Test'
  | 'Custom Test';

export interface LocalizedText {
  en: string;
  mr: string;
  hi: string;
}

export interface UserProfile {
  uid: string;
  studentId: string;
  applicationId: string;
  fullName: string;
  email: string;
  mobile: string;
  state: string;
  city: string;
  currentClass: CurrentClass;
  neetYear: number;
  preferredLanguage: Language;
  photoUrl?: string;
  role: UserRole;
  admissionStatus: AdmissionStatus;
  rejectionReason?: string;
  membershipPlan: MembershipPlan;
  dailyStudyTargetMins: number;
  todayStudyMins: number;
  approvedBy?: string;
  approvedAt?: string;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export interface Question {
  id: string;
  questionCode: string;
  subject: SubjectName;
  subBranch?: string;
  classLevel: '11' | '12';
  chapter: string;
  topic: string;
  questionEn: string;
  questionMr?: string;
  questionHi?: string;
  optionAEn: string;
  optionBEn: string;
  optionCEn: string;
  optionDEn: string;
  optionAMr?: string;
  optionBMr?: string;
  optionCMr?: string;
  optionDMr?: string;
  optionAHi?: string;
  optionBHi?: string;
  optionCHi?: string;
  optionDHi?: string;
  correctAnswer: CorrectOption;
  explanationEn: string;
  explanationMr?: string;
  explanationHi?: string;
  difficulty: DifficultyLevel;
  questionType: QuestionType;
  isImportant: boolean;
  isActive: boolean;
  isArchived: boolean;
  source: QuestionSource;
  imageUrl?: string;
  createdBy: string;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export interface ImportBatch {
  id: string;
  fileName: string;
  mode: 'insert_only' | 'update_existing' | 'skip_duplicates';
  totalRows: number;
  importedCount: number;
  updatedCount: number;
  duplicateCount: number;
  skippedCount: number;
  failedCount: number;
  importedBy: string;
  createdAt?: Timestamp | Date | null;
}

export interface TestTemplate {
  id: string;
  titleEn: string;
  titleMr?: string;
  titleHi?: string;
  testType: TestType;
  subject: 'All' | SubjectName;
  classLevel: 'All' | '11' | '12';
  chapter?: string;
  durationMins: number;
  marksCorrect: number;
  marksWrong: number;
  questionCount: number;
  shuffleQuestions?: boolean;
  shuffleOptions?: boolean;
  isPremium: boolean;
  isActive: boolean;
  createdBy: string;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export interface SubjectScoreBreakdown {
  attempted: number;
  correct: number;
  incorrect: number;
  marks: number;
  maxMarks: number;
}

export interface TestAttempt {
  id: string;
  userId: string;
  studentId: string;
  studentName?: string;
  testId: string;
  testTitle: string;
  testType: string;
  subject: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  totalMarks: number;
  maxMarks: number;
  accuracy: number;
  timeSpentSecs: number;
  subjectBreakdown?: Record<string, SubjectScoreBreakdown>;
  status: 'completed';
  createdAt?: Timestamp | Date | null;
}

export interface StudentAnswer {
  id: string;
  userId: string;
  questionId: string;
  subject: SubjectName;
  chapter: string;
  topic: string;
  selectedOption: CorrectOption;
  isCorrect: boolean;
  createdAt?: Timestamp | Date | null;
}

export interface StudentBookmark {
  id: string;
  userId: string;
  questionId: string;
  subject: SubjectName;
  chapter: string;
  createdAt?: Timestamp | Date | null;
}

export interface StudentNote {
  id: string;
  userId: string;
  subject: SubjectName;
  chapter: string;
  title: string;
  content: string;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export interface StudyPlan {
  id: string;
  userId: string;
  title: string;
  subject: SubjectName | 'Mock Test' | 'Revision';
  chapter?: string;
  planScope: 'daily' | 'weekly' | 'monthly';
  targetDate: string;
  targetMins: number;
  completedMins: number;
  isCompleted: boolean;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export interface Announcement {
  id: string;
  titleEn: string;
  titleMr?: string;
  titleHi?: string;
  bodyEn: string;
  bodyMr?: string;
  bodyHi?: string;
  isActive: boolean;
  createdBy: string;
  createdAt?: Timestamp | Date | null;
}

export interface AuditLog {
  id: string;
  actorUid: string;
  actorEmail: string;
  action: string;
  targetType: string;
  targetId: string;
  details: string;
  createdAt?: Timestamp | Date | null;
}

export interface PlatformSettings {
  examYear: number;
  defaultMarksCorrect: number;
  defaultMarksWrong: number;
  fullMockDurationMins: number;
  fullMockQuestions: number;
  freeDailyMcqLimit: number;
  monthlyPriceInr: number;
  quarterlyPriceInr: number;
  yearlyPriceInr: number;
  upiId?: string;
  upiPayeeName?: string;
  upiQrImageDataUrl?: string;
  upiPaymentInstructions?: string;
  upiSupportPhone?: string;
  updatedBy: string;
  updatedAt?: Timestamp | Date | null;
}

export interface ChapterMaterial {
  id: string;
  subject: SubjectName;
  subBranch: string;
  classLevel: '11' | '12';
  chapterNumber: number;
  chapterKey: string;
  title: LocalizedText;
  topics: LocalizedText[];
  weightageNote: LocalizedText;
  introduction: LocalizedText;
  objectives: LocalizedText[];
  detailedNotes: { heading: LocalizedText; body: LocalizedText }[];
  importantConcepts: LocalizedText[];
  definitions: { term: LocalizedText; meaning: LocalizedText }[];
  formulas: { label: LocalizedText; expression: string; unit?: string }[];
  quickRevision: LocalizedText[];
  solvedExample?: {
    problem: LocalizedText;
    solution: LocalizedText;
    answer: string;
  };
  diagramType?: 'circuit' | 'bohr' | 'vascular' | 'kinematics' | 'organic' | 'cell';
  hasHtmlBook?: boolean;
  htmlFileName?: string;
  isPremium?: boolean;
}

export interface StudyMaterialDoc {
  id: string;
  subject: SubjectName;
  subBranch?: string;
  classLevel: '11' | '12';
  chapterNumber: number;
  chapterKey: string;
  titleEn: string;
  titleMr?: string;
  titleHi?: string;
  weightageNoteEn?: string;
  introductionEn: string;
  introductionMr?: string;
  introductionHi?: string;
  topicsText?: string;
  detailedNotesEn: string;
  detailedNotesMr?: string;
  detailedNotesHi?: string;
  formulasText?: string;
  definitionsText?: string;
  quickRevisionEn?: string;
  quickRevisionMr?: string;
  quickRevisionHi?: string;
  hasHtmlBook?: boolean;
  htmlFileName?: string;
  isPremium: boolean;
  isActive: boolean;
  createdBy: string;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export interface SyllabusItemDoc {
  id: string;
  titleEn: string;
  titleMr?: string;
  titleHi?: string;
  subject: SubjectName | 'General';
  classLevel: 'All' | '11' | '12';
  contentHtml?: string;
  descriptionEn?: string;
  isPremium: boolean;
  isActive: boolean;
  updatedBy: string;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}
