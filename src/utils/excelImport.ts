import * as XLSX from 'xlsx';
import type {
  CorrectOption,
  DifficultyLevel,
  Question,
  QuestionSource,
  QuestionType,
  SubjectName,
} from '../types';

export const EXCEL_TEMPLATE_COLUMNS = [
  'Question_ID',
  'Subject',
  'Class',
  'Chapter',
  'Topic',
  'Question_English',
  'Question_Marathi',
  'Question_Hindi',
  'Option_A_English',
  'Option_B_English',
  'Option_C_English',
  'Option_D_English',
  'Option_A_Marathi',
  'Option_B_Marathi',
  'Option_C_Marathi',
  'Option_D_Marathi',
  'Option_A_Hindi',
  'Option_B_Hindi',
  'Option_C_Hindi',
  'Option_D_Hindi',
  'Correct_Answer',
  'Explanation_English',
  'Explanation_Marathi',
  'Explanation_Hindi',
  'Difficulty',
  'Question_Type',
  'Is_Important',
  'Is_Active',
  'Source',
  'Image_URL',
] as const;

export interface ParsedExcelRow {
  rowNumber: number;
  raw: Record<string, string>;
  errors: string[];
  isDuplicateCode: boolean;
  isDuplicateText: boolean;
  existingDocId?: string;
  skip: boolean;
  normalized?: Omit<Question, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>;
}

function cleanStr(val: unknown, maxLen: number): string {
  if (val === null || val === undefined) return '';
  return String(val).trim().slice(0, maxLen);
}

function parseBool(val: unknown, defaultVal: boolean): boolean | null {
  const s = String(val ?? '').trim().toUpperCase();
  if (!s) return defaultVal;
  if (s === 'TRUE' || s === 'YES' || s === '1') return true;
  if (s === 'FALSE' || s === 'NO' || s === '0') return false;
  return null;
}

function isSafeHttpUrl(url: string): boolean {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function downloadExcelTemplate(): void {
  const sampleRows = [
    {
      Question_ID: '',
      Subject: 'Physics',
      Class: '12',
      Chapter: 'Current Electricity',
      Topic: 'Ohm’s Law & Drift Velocity',
      Question_English: 'What is the SI unit of electrical resistivity?',
      Question_Marathi: 'विद्युत रोधकतेचे SI एकक कोणते आहे?',
      Question_Hindi: 'विद्युत प्रतिरोधकता का SI मात्रक क्या है?',
      Option_A_English: 'Ohm',
      Option_B_English: 'Ohm-metre',
      Option_C_English: 'Siemens',
      Option_D_English: 'Volt per ampere',
      Option_A_Marathi: 'ओहम',
      Option_B_Marathi: 'ओहम-मीटर',
      Option_C_Marathi: 'सीमेन्स',
      Option_D_Marathi: 'व्होल्ट प्रति अँपिअर',
      Option_A_Hindi: 'ओम',
      Option_B_Hindi: 'ओम-मीटर',
      Option_C_Hindi: 'सीमेंस',
      Option_D_Hindi: 'वोल्ट प्रति ऐम्पियर',
      Correct_Answer: 'B',
      Explanation_English: 'Since R = ρ(L/A), ρ = R·A/L has SI unit Ω·m²/m = Ω·m (Ohm-metre).',
      Explanation_Marathi: 'R = ρ(L/A) असल्याने ρ चे SI एकक Ω·m (ओहम-मीटर) आहे.',
      Explanation_Hindi: 'R = ρ(L/A) से ρ का SI मात्रक Ω·m (ओम-मीटर) होता है।',
      Difficulty: 'Easy',
      Question_Type: 'MCQ',
      Is_Important: 'TRUE',
      Is_Active: 'TRUE',
      Source: 'NCERT',
      Image_URL: '',
    },
    {
      Question_ID: '',
      Subject: 'Biology',
      Class: '11',
      Chapter: 'Cell: The Unit of Life',
      Topic: 'Mitochondria, Plastids & Ribosomes',
      Question_English: 'Which organelle is known as the powerhouse of the cell because it synthesises ATP?',
      Question_Marathi: 'ATP निर्मितीमुळे कोणत्या पेशीअंगकाला पेशीचे ऊर्जाकेंद्र म्हणतात?',
      Question_Hindi: 'ATP संश्लेषण के कारण किस कोशिकांग को कोशिका का ऊर्जागृह कहा जाता है?',
      Option_A_English: 'Mitochondria',
      Option_B_English: 'Lysosome',
      Option_C_English: 'Centriole',
      Option_D_English: 'Vacuole',
      Option_A_Marathi: 'तंतुकणिका',
      Option_B_Marathi: 'लायसोझोम',
      Option_C_Marathi: 'तारककेंद्र',
      Option_D_Marathi: 'रिक्तिका',
      Option_A_Hindi: 'माइटोकॉन्ड्रिया',
      Option_B_Hindi: 'लाइसोसोम',
      Option_C_Hindi: 'तारककेंद्र',
      Option_D_Hindi: 'रसधानी',
      Correct_Answer: 'A',
      Explanation_English: 'Mitochondria are sites of aerobic respiration producing cellular energy in the form of ATP.',
      Explanation_Marathi: 'तंतुकणिकांमध्ये ऑक्सिश्वसन होऊन ATP च्या स्वरूपात ऊर्जा तयार होते.',
      Explanation_Hindi: 'माइटोकॉन्ड्रिया वायवीय श्वसन का स्थल है जहाँ ATP के रूप में ऊर्जा बनती है।',
      Difficulty: 'Easy',
      Question_Type: 'MCQ',
      Is_Important: 'FALSE',
      Is_Active: 'TRUE',
      Source: 'NCERT',
      Image_URL: '',
    },
  ];

  const ws = XLSX.utils.json_to_sheet(sampleRows, { header: [...EXCEL_TEMPLATE_COLUMNS] });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Questions');
  XLSX.writeFile(wb, 'NEET_Smart_Question_Import_Template.xlsx');
}

export function exportQuestionsToExcel(questions: Question[], fileName = 'NEET_Smart_Question_Bank.xlsx'): void {
  const rows = questions.map((q) => ({
    Question_ID: q.questionCode,
    Subject: q.subject,
    Class: q.classLevel,
    Chapter: q.chapter,
    Topic: q.topic,
    Question_English: q.questionEn,
    Question_Marathi: q.questionMr || '',
    Question_Hindi: q.questionHi || '',
    Option_A_English: q.optionAEn,
    Option_B_English: q.optionBEn,
    Option_C_English: q.optionCEn,
    Option_D_English: q.optionDEn,
    Option_A_Marathi: q.optionAMr || '',
    Option_B_Marathi: q.optionBMr || '',
    Option_C_Marathi: q.optionCMr || '',
    Option_D_Marathi: q.optionDMr || '',
    Option_A_Hindi: q.optionAHi || '',
    Option_B_Hindi: q.optionBHi || '',
    Option_C_Hindi: q.optionCHi || '',
    Option_D_Hindi: q.optionDHi || '',
    Correct_Answer: q.correctAnswer,
    Explanation_English: q.explanationEn,
    Explanation_Marathi: q.explanationMr || '',
    Explanation_Hindi: q.explanationHi || '',
    Difficulty: q.difficulty,
    Question_Type: q.questionType,
    Is_Important: q.isImportant ? 'TRUE' : 'FALSE',
    Is_Active: q.isActive ? 'TRUE' : 'FALSE',
    Source: q.source,
    Image_URL: q.imageUrl || '',
  }));

  const ws = XLSX.utils.json_to_sheet(rows, { header: [...EXCEL_TEMPLATE_COLUMNS] });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Questions');
  XLSX.writeFile(wb, fileName);
}

export function downloadErrorReport(rows: ParsedExcelRow[]): void {
  const failed = rows.filter((r) => r.errors.length > 0 || r.isDuplicateCode || r.isDuplicateText);
  const report = failed.map((r) => ({
    Row_Number: r.rowNumber,
    Question_ID: r.raw.Question_ID || '',
    Subject: r.raw.Subject || '',
    Chapter: r.raw.Chapter || '',
    Question_English: (r.raw.Question_English || '').slice(0, 120),
    Errors: r.errors.join(' | '),
    Duplicate_Status: r.isDuplicateCode
      ? 'Duplicate Question_ID'
      : r.isDuplicateText
      ? 'Duplicate Question Text'
      : 'None',
  }));
  const ws = XLSX.utils.json_to_sheet(report);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Import_Errors');
  XLSX.writeFile(wb, 'NEET_Import_Error_Report.xlsx');
}

export function downloadSimpleExcelTemplate(): void {
  const simpleCols = [
    'Subject',
    'Class',
    'Chapter',
    'Question',
    'Option_A',
    'Option_B',
    'Option_C',
    'Option_D',
    'Correct_Answer',
    'Explanation',
    'Difficulty',
    'Is_Important',
  ];
  const sampleRows = [
    {
      Subject: 'Physics',
      Class: '12',
      Chapter: 'Current Electricity',
      Question: 'What is the SI unit of electrical conductance?',
      Option_A: 'Ohm',
      Option_B: 'Siemens',
      Option_C: 'Volt',
      Option_D: 'Watt',
      Correct_Answer: 'B',
      Explanation: 'Conductance G = 1/R, and its SI unit is Siemens (S) or Ω⁻¹.',
      Difficulty: 'Easy',
      Is_Important: 'FALSE',
    },
    {
      Subject: 'Biology',
      Class: '12',
      Chapter: 'Molecular Basis of Inheritance',
      Question: 'Which nitrogenous base is present in RNA instead of thymine?',
      Option_A: 'Adenine',
      Option_B: 'Guanine',
      Option_C: 'Uracil',
      Option_D: 'Cytosine',
      Correct_Answer: 'C',
      Explanation: 'RNA contains uracil (U) in place of thymine (T), which is present in DNA.',
      Difficulty: 'Easy',
      Is_Important: 'TRUE',
    },
  ];
  const ws = XLSX.utils.json_to_sheet(sampleRows, { header: simpleCols });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Easy_Questions');
  XLSX.writeFile(wb, 'NEET_Easy_Question_Template.xlsx');
}

function getFlexibleCell(rowObj: Record<string, unknown>, aliases: string[], maxLen: number): string {
  for (const key of aliases) {
    if (key in rowObj && rowObj[key] !== '' && rowObj[key] !== null && rowObj[key] !== undefined) {
      return cleanStr(rowObj[key], maxLen);
    }
  }
  const normalizedMap = new Map<string, unknown>();
  for (const [k, v] of Object.entries(rowObj)) {
    normalizedMap.set(k.toLowerCase().replace(/[^a-z0-9]/g, ''), v);
  }
  for (const key of aliases) {
    const norm = key.toLowerCase().replace(/[^a-z0-9]/g, '');
    const val = normalizedMap.get(norm);
    if (val !== '' && val !== null && val !== undefined) {
      return cleanStr(val, maxLen);
    }
  }
  return '';
}

export async function parseAndValidateExcelFile(
  file: File,
  existingQuestions: Question[]
): Promise<ParsedExcelRow[]> {
  const validExt = /\.(xlsx|xls|csv)$/i.test(file.name);
  if (!validExt) {
    throw new Error('Invalid file format. Please upload an .xlsx, .xls, or .csv file.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('File exceeds the 10 MB safety limit.');
  }

  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error('The uploaded workbook contains no sheets.');
  }
  const sheet = workbook.Sheets[firstSheetName];
  const jsonRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });

  if (jsonRows.length === 0) {
    throw new Error('The sheet is empty. Add question rows below the header row.');
  }
  if (jsonRows.length > 2000) {
    throw new Error('Maximum 2,000 rows per upload batch for safe processing.');
  }

  const codeMap = new Map<string, string>();
  const textSet = new Set<string>();
  for (const q of existingQuestions) {
    codeMap.set(q.questionCode.trim().toLowerCase(), q.id);
    textSet.add(q.questionEn.trim().toLowerCase().replace(/\s+/g, ' '));
  }

  const seenBatchCodes = new Set<string>();
  const seenBatchTexts = new Set<string>();

  const VALID_SUBJECTS: SubjectName[] = ['Physics', 'Chemistry', 'Biology'];
  const VALID_ANSWERS: CorrectOption[] = ['A', 'B', 'C', 'D'];
  const VALID_DIFF: DifficultyLevel[] = ['Easy', 'Medium', 'Hard'];
  const VALID_TYPES: QuestionType[] = ['MCQ', 'Numerical', 'Assertion-Reason'];
  const VALID_SOURCES: QuestionSource[] = ['NCERT', 'Additional', 'Verified PYQ'];

  return jsonRows.map((rowObj, idx) => {
    const rowNumber = idx + 2;
    const raw: Record<string, string> = {
      Question_ID: getFlexibleCell(rowObj, ['Question_ID', 'ID', 'Code', 'Q_ID'], 48),
      Subject: getFlexibleCell(rowObj, ['Subject', 'Sub', 'subject_name'], 60),
      Class: getFlexibleCell(rowObj, ['Class', 'Class_Level', 'Std', 'Standard'], 20),
      Chapter: getFlexibleCell(rowObj, ['Chapter', 'Chapter_Name', 'Unit'], 140),
      Topic: getFlexibleCell(rowObj, ['Topic', 'Subtopic', 'Topic_Name'], 140),
      Question_English: getFlexibleCell(rowObj, ['Question_English', 'Question', 'Question_Text', 'Q', 'Prashn'], 2000),
      Question_Marathi: getFlexibleCell(rowObj, ['Question_Marathi', 'Question_MR', 'Marathi_Question'], 2000),
      Question_Hindi: getFlexibleCell(rowObj, ['Question_Hindi', 'Question_HI', 'Hindi_Question'], 2000),
      Option_A_English: getFlexibleCell(rowObj, ['Option_A_English', 'Option_A', 'OptionA', 'A'], 600),
      Option_B_English: getFlexibleCell(rowObj, ['Option_B_English', 'Option_B', 'OptionB', 'B'], 600),
      Option_C_English: getFlexibleCell(rowObj, ['Option_C_English', 'Option_C', 'OptionC', 'C'], 600),
      Option_D_English: getFlexibleCell(rowObj, ['Option_D_English', 'Option_D', 'OptionD', 'D'], 600),
      Option_A_Marathi: getFlexibleCell(rowObj, ['Option_A_Marathi', 'Option_A_MR'], 600),
      Option_B_Marathi: getFlexibleCell(rowObj, ['Option_B_Marathi', 'Option_B_MR'], 600),
      Option_C_Marathi: getFlexibleCell(rowObj, ['Option_C_Marathi', 'Option_C_MR'], 600),
      Option_D_Marathi: getFlexibleCell(rowObj, ['Option_D_Marathi', 'Option_D_MR'], 600),
      Option_A_Hindi: getFlexibleCell(rowObj, ['Option_A_Hindi', 'Option_A_HI'], 600),
      Option_B_Hindi: getFlexibleCell(rowObj, ['Option_B_Hindi', 'Option_B_HI'], 600),
      Option_C_Hindi: getFlexibleCell(rowObj, ['Option_C_Hindi', 'Option_C_HI'], 600),
      Option_D_Hindi: getFlexibleCell(rowObj, ['Option_D_Hindi', 'Option_D_HI'], 600),
      Correct_Answer: getFlexibleCell(rowObj, ['Correct_Answer', 'Correct_Option', 'Answer', 'Ans', 'Correct'], 10),
      Explanation_English: getFlexibleCell(rowObj, ['Explanation_English', 'Explanation', 'Solution', 'Hint'], 3000),
      Explanation_Marathi: getFlexibleCell(rowObj, ['Explanation_Marathi', 'Explanation_MR'], 3000),
      Explanation_Hindi: getFlexibleCell(rowObj, ['Explanation_Hindi', 'Explanation_HI'], 3000),
      Difficulty: getFlexibleCell(rowObj, ['Difficulty', 'Level'], 20),
      Question_Type: getFlexibleCell(rowObj, ['Question_Type', 'Type'], 30),
      Is_Important: getFlexibleCell(rowObj, ['Is_Important', 'Important', 'IMP'], 10),
      Is_Active: getFlexibleCell(rowObj, ['Is_Active', 'Active'], 10),
      Source: getFlexibleCell(rowObj, ['Source'], 30),
      Image_URL: getFlexibleCell(rowObj, ['Image_URL', 'Image'], 500),
    };

    // Fallback to Marathi/Hindi question if only regional text was supplied in easy mode
    if (!raw.Question_English && (raw.Question_Marathi || raw.Question_Hindi)) {
      raw.Question_English = raw.Question_Marathi || raw.Question_Hindi;
    }
    if (!raw.Option_A_English) raw.Option_A_English = raw.Option_A_Marathi || raw.Option_A_Hindi;
    if (!raw.Option_B_English) raw.Option_B_English = raw.Option_B_Marathi || raw.Option_B_Hindi;
    if (!raw.Option_C_English) raw.Option_C_English = raw.Option_C_Marathi || raw.Option_C_Hindi;
    if (!raw.Option_D_English) raw.Option_D_English = raw.Option_D_Marathi || raw.Option_D_Hindi;

    // Auto-fill Topic from Chapter when using Easy 11-column template
    if (!raw.Topic && raw.Chapter) {
      raw.Topic = raw.Chapter;
    }

    const errors: string[] = [];

    const subjLower = raw.Subject.toLowerCase();
    const subject: SubjectName | undefined =
      VALID_SUBJECTS.find((s) => s.toLowerCase() === subjLower) ||
      (subjLower.startsWith('phy') || subjLower.includes('भौतिक') ? 'Physics' : undefined) ||
      (subjLower.startsWith('chem') || subjLower.includes('रसायन') ? 'Chemistry' : undefined) ||
      (subjLower.startsWith('bio') || subjLower.startsWith('bot') || subjLower.startsWith('zoo') || subjLower.includes('जीव')
        ? 'Biology'
        : undefined);
    if (!subject) errors.push('Subject must be Physics, Chemistry, or Biology');

    const classStr = raw.Class.replace(/class|std|th/gi, '').trim();
    const classLevel: '11' | '12' | null = classStr === '11' || classStr === '12' ? classStr : null;
    if (!classLevel) errors.push('Class must be 11 or 12');

    if (!raw.Chapter) errors.push('Chapter is required');
    if (raw.Question_English.length < 3) errors.push('Question text is required (min 3 chars)');
    if (!raw.Option_A_English) errors.push('Option A is required');
    if (!raw.Option_B_English) errors.push('Option B is required');
    if (!raw.Option_C_English) errors.push('Option C is required');
    if (!raw.Option_D_English) errors.push('Option D is required');

    const cleanedAns = raw.Correct_Answer.replace(/option/i, '').trim().toUpperCase().slice(0, 1);
    const ansMap: Record<string, CorrectOption> = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', A: 'A', B: 'B', C: 'C', D: 'D' };
    const ans = ansMap[cleanedAns] as CorrectOption;
    if (!VALID_ANSWERS.includes(ans)) errors.push('Correct_Answer must be A, B, C, or D');

    const diff = VALID_DIFF.find((d) => d.toLowerCase() === (raw.Difficulty || 'Medium').toLowerCase());
    if (!diff) errors.push('Difficulty must be Easy, Medium, or Hard');

    const qType = VALID_TYPES.find((t) => t.toLowerCase() === (raw.Question_Type || 'MCQ').toLowerCase());
    if (!qType) errors.push('Question_Type must be MCQ, Numerical, or Assertion-Reason');

    const source = VALID_SOURCES.find((s) => s.toLowerCase() === (raw.Source || 'NCERT').toLowerCase());
    if (!source) errors.push('Source must be NCERT, Additional, or Verified PYQ');

    const isImportant = parseBool(raw.Is_Important, false);
    if (isImportant === null) errors.push('Is_Important must be TRUE or FALSE');

    const isActive = parseBool(raw.Is_Active, true);
    if (isActive === null) errors.push('Is_Active must be TRUE or FALSE');

    if (raw.Image_URL && !isSafeHttpUrl(raw.Image_URL)) {
      errors.push('Image_URL must be a valid http(s) URL');
    }

    const prefix = subject ? subject.slice(0, 3).toUpperCase() : 'QST';
    const generatedCode = `${prefix}-${classLevel || '11'}-${Date.now().toString().slice(-4)}${String(idx + 1).padStart(3, '0')}`;
    const questionCode = raw.Question_ID ? raw.Question_ID.slice(0, 48) : generatedCode;

    const codeKey = questionCode.toLowerCase();
    const textKey = raw.Question_English.toLowerCase().replace(/\s+/g, ' ');

    const existingDocId = raw.Question_ID ? codeMap.get(codeKey) : undefined;
    const isDuplicateCode = Boolean(existingDocId) || (Boolean(raw.Question_ID) && seenBatchCodes.has(codeKey));
    const isDuplicateText = Boolean(textKey) && (textSet.has(textKey) || seenBatchTexts.has(textKey));

    if (raw.Question_ID) seenBatchCodes.add(codeKey);
    if (textKey) seenBatchTexts.add(textKey);

    const normalized =
      errors.length === 0 && subject && classLevel && diff && qType && source && isImportant !== null && isActive !== null
        ? {
            questionCode,
            subject,
            classLevel,
            chapter: raw.Chapter.slice(0, 140),
            topic: (raw.Topic || raw.Chapter).slice(0, 140),
            questionEn: raw.Question_English.slice(0, 2000),
            questionMr: raw.Question_Marathi.slice(0, 2000),
            questionHi: raw.Question_Hindi.slice(0, 2000),
            optionAEn: raw.Option_A_English.slice(0, 600),
            optionBEn: raw.Option_B_English.slice(0, 600),
            optionCEn: raw.Option_C_English.slice(0, 600),
            optionDEn: raw.Option_D_English.slice(0, 600),
            optionAMr: raw.Option_A_Marathi.slice(0, 600),
            optionBMr: raw.Option_B_Marathi.slice(0, 600),
            optionCMr: raw.Option_C_Marathi.slice(0, 600),
            optionDMr: raw.Option_D_Marathi.slice(0, 600),
            optionAHi: raw.Option_A_Hindi.slice(0, 600),
            optionBHi: raw.Option_B_Hindi.slice(0, 600),
            optionCHi: raw.Option_C_Hindi.slice(0, 600),
            optionDHi: raw.Option_D_Hindi.slice(0, 600),
            correctAnswer: ans,
            explanationEn: (raw.Explanation_English || 'Refer to NCERT textbook explanation.').slice(0, 3000),
            explanationMr: raw.Explanation_Marathi.slice(0, 3000),
            explanationHi: raw.Explanation_Hindi.slice(0, 3000),
            difficulty: diff,
            questionType: qType,
            isImportant,
            isActive,
            isArchived: false,
            source,
            imageUrl: raw.Image_URL.slice(0, 500),
          }
        : undefined;

    return {
      rowNumber,
      raw,
      errors,
      isDuplicateCode,
      isDuplicateText,
      existingDocId,
      skip: errors.length > 0,
      normalized,
    };
  });
}

// ==========================================
// Test Template Bulk Excel Upload Utilities
// ==========================================
export interface ParsedTestExcelRow {
  rowNumber: number;
  titleEn: string;
  errors: string[];
  normalized?: {
    titleEn: string;
    titleMr: string;
    titleHi: string;
    testType:
      | 'Chapter Test'
      | 'Topic Test'
      | 'Subject Test'
      | 'Full-Length Mock Test'
      | 'Important Questions Test'
      | 'Revision Test'
      | 'Custom Test';
    subject: 'All' | SubjectName;
    classLevel: 'All' | '11' | '12';
    chapter: string;
    durationMins: number;
    marksCorrect: number;
    marksWrong: number;
    questionCount: number;
    shuffleQuestions: boolean;
    shuffleOptions: boolean;
    isPremium: boolean;
    isActive: boolean;
  };
}

export function downloadTestExcelTemplate(): void {
  const cols = [
    'Test_Title_English',
    'Test_Title_Marathi',
    'Test_Title_Hindi',
    'Test_Type',
    'Subject',
    'Class',
    'Chapter',
    'Question_Count',
    'Duration_Mins',
    'Marks_Correct',
    'Marks_Wrong',
    'Is_Premium',
    'Shuffle_Questions',
    'Shuffle_Options',
  ];
  const sampleRows = [
    {
      Test_Title_English: 'Physics Weekly Test — Current Electricity',
      Test_Title_Marathi: 'भौतिकशास्त्र साप्ताहिक चाचणी — विद्युत धारा',
      Test_Title_Hindi: 'भौतिकी साप्ताहिक टेस्ट — विद्युत धारा',
      Test_Type: 'Chapter Test',
      Subject: 'Physics',
      Class: '12',
      Chapter: 'Current Electricity',
      Question_Count: 20,
      Duration_Mins: 30,
      Marks_Correct: 4,
      Marks_Wrong: 1,
      Is_Premium: 'FALSE',
      Shuffle_Questions: 'TRUE',
      Shuffle_Options: 'TRUE',
    },
    {
      Test_Title_English: 'Full Syllabus Random Mock — Series 01',
      Test_Title_Marathi: 'संपूर्ण अभ्यासक्रम मॉक चाचणी — मालिका 01',
      Test_Title_Hindi: 'पूर्ण पाठ्यक्रम मॉक टेस्ट — श्रृंखला 01',
      Test_Type: 'Full-Length Mock Test',
      Subject: 'All',
      Class: 'All',
      Chapter: '',
      Question_Count: 60,
      Duration_Mins: 90,
      Marks_Correct: 4,
      Marks_Wrong: 1,
      Is_Premium: 'TRUE',
      Shuffle_Questions: 'TRUE',
      Shuffle_Options: 'TRUE',
    },
  ];
  const ws = XLSX.utils.json_to_sheet(sampleRows, { header: cols });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Tests');
  XLSX.writeFile(wb, 'NEET_Test_Upload_Template.xlsx');
}

export async function parseAndValidateTestExcelFile(
  file: File,
  defaults: { marksCorrect: number; marksWrong: number }
): Promise<ParsedTestExcelRow[]> {
  const validExt = /\.(xlsx|xls|csv)$/i.test(file.name);
  if (!validExt) {
    throw new Error('Invalid file format. Please upload an .xlsx, .xls, or .csv file.');
  }
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) throw new Error('The uploaded workbook contains no sheets.');
  const jsonRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(workbook.Sheets[sheetName], {
    defval: '',
  });
  if (jsonRows.length === 0) throw new Error('The test sheet is empty.');
  if (jsonRows.length > 200) throw new Error('Maximum 200 tests per Excel batch.');

  const VALID_TEST_TYPES = [
    'Chapter Test',
    'Topic Test',
    'Subject Test',
    'Full-Length Mock Test',
    'Important Questions Test',
    'Revision Test',
    'Custom Test',
  ] as const;

  return jsonRows.map((rowObj, idx) => {
    const rowNumber = idx + 2;
    const errors: string[] = [];

    const titleEn = getFlexibleCell(rowObj, ['Test_Title_English', 'Test_Title', 'Title', 'Name'], 160);
    const titleMr = getFlexibleCell(rowObj, ['Test_Title_Marathi', 'Title_MR'], 160);
    const titleHi = getFlexibleCell(rowObj, ['Test_Title_Hindi', 'Title_HI'], 160);
    const finalTitleEn = titleEn || titleMr || titleHi;
    if (finalTitleEn.length < 2) errors.push('Test title is required (min 2 chars)');

    const rawType = getFlexibleCell(rowObj, ['Test_Type', 'Type'], 60) || 'Chapter Test';
    const testType =
      VALID_TEST_TYPES.find((t) => t.toLowerCase() === rawType.toLowerCase()) || 'Custom Test';

    const rawSubj = (getFlexibleCell(rowObj, ['Subject', 'Sub'], 40) || 'All').toLowerCase();
    const subject: 'All' | SubjectName =
      rawSubj === 'all' || rawSubj === ''
        ? 'All'
        : rawSubj.startsWith('phy')
        ? 'Physics'
        : rawSubj.startsWith('chem')
        ? 'Chemistry'
        : rawSubj.startsWith('bio')
        ? 'Biology'
        : 'All';

    const rawClass = getFlexibleCell(rowObj, ['Class', 'Class_Level'], 20).replace(/class/i, '').trim();
    const classLevel: 'All' | '11' | '12' =
      rawClass === '11' ? '11' : rawClass === '12' ? '12' : 'All';

    const chapter = getFlexibleCell(rowObj, ['Chapter', 'Chapter_Name'], 140);

    const qCountNum = Number(getFlexibleCell(rowObj, ['Question_Count', 'Questions', 'Total_Questions'], 10)) || 20;
    const questionCount = Math.max(1, Math.min(200, Math.round(qCountNum)));

    const durNum = Number(getFlexibleCell(rowObj, ['Duration_Mins', 'Duration', 'Minutes', 'Time'], 10)) || 30;
    const durationMins = Math.max(5, Math.min(300, Math.round(durNum)));

    const mcRaw = getFlexibleCell(rowObj, ['Marks_Correct', 'Positive_Marks'], 10);
    const marksCorrect = Math.max(1, Math.min(10, mcRaw ? Number(mcRaw) : defaults.marksCorrect));

    const mwRaw = getFlexibleCell(rowObj, ['Marks_Wrong', 'Negative_Marks'], 10);
    const marksWrong = Math.max(0, Math.min(5, mwRaw !== '' ? Number(mwRaw) : defaults.marksWrong));

    const isPremium = parseBool(getFlexibleCell(rowObj, ['Is_Premium', 'Premium'], 10), false) ?? false;
    const shuffleQuestions =
      parseBool(getFlexibleCell(rowObj, ['Shuffle_Questions', 'Shuffle', 'Random_Questions'], 10), true) ?? true;
    const shuffleOptions =
      parseBool(getFlexibleCell(rowObj, ['Shuffle_Options', 'Random_Options'], 10), true) ?? true;

    return {
      rowNumber,
      titleEn: finalTitleEn,
      errors,
      normalized:
        errors.length === 0
          ? {
              titleEn: finalTitleEn,
              titleMr,
              titleHi,
              testType,
              subject,
              classLevel,
              chapter,
              durationMins,
              marksCorrect,
              marksWrong,
              questionCount,
              shuffleQuestions,
              shuffleOptions,
              isPremium,
              isActive: true,
            }
          : undefined,
    };
  });
}
