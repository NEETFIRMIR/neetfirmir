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
    const raw: Record<string, string> = {};
    for (const col of EXCEL_TEMPLATE_COLUMNS) {
      raw[col] = cleanStr(rowObj[col], 3000);
    }

    const errors: string[] = [];

    const subject = VALID_SUBJECTS.find((s) => s.toLowerCase() === raw.Subject.toLowerCase());
    if (!subject) errors.push('Subject must be Physics, Chemistry, or Biology');

    const classStr = raw.Class.replace(/class/i, '').trim();
    const classLevel: '11' | '12' | null = classStr === '11' || classStr === '12' ? classStr : null;
    if (!classLevel) errors.push('Class must be 11 or 12');

    if (!raw.Chapter) errors.push('Chapter is required');
    if (!raw.Topic) errors.push('Topic is required');
    if (raw.Question_English.length < 3) errors.push('Question_English is required (min 3 chars)');
    if (!raw.Option_A_English) errors.push('Option_A_English is required');
    if (!raw.Option_B_English) errors.push('Option_B_English is required');
    if (!raw.Option_C_English) errors.push('Option_C_English is required');
    if (!raw.Option_D_English) errors.push('Option_D_English is required');

    const ans = raw.Correct_Answer.toUpperCase() as CorrectOption;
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
            topic: raw.Topic.slice(0, 140),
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
