import { Document, HeadingLevel, Packer, Paragraph, TextRun } from 'docx';
import mammoth from 'mammoth';
import * as XLSX from 'xlsx';
import type { ChapterMaterial, StudyMaterialDoc, SubjectName } from '../types';

export type StudyMaterialPayload = Omit<
  StudyMaterialDoc,
  'id' | 'createdBy' | 'createdAt' | 'updatedAt'
>;

export const STUDY_MATERIAL_EXCEL_COLUMNS = [
  'Subject',
  'Class',
  'Chapter_Number',
  'Chapter_Key',
  'Sub_Branch',
  'Title_English',
  'Title_Marathi',
  'Title_Hindi',
  'Weightage_Note',
  'Introduction_English',
  'Introduction_Marathi',
  'Introduction_Hindi',
  'Topics',
  'Detailed_Notes_English',
  'Detailed_Notes_Marathi',
  'Detailed_Notes_Hindi',
  'Formulas',
  'Definitions',
  'Quick_Revision_English',
  'Quick_Revision_Marathi',
  'Quick_Revision_Hindi',
  'Is_Premium',
  'Is_Active',
] as const;

function cleanStr(val: unknown, maxLen: number): string {
  if (val === null || val === undefined) return '';
  return String(val).trim().slice(0, maxLen);
}

function parseBool(val: unknown, defaultVal: boolean): boolean {
  const s = String(val ?? '').trim().toUpperCase();
  if (!s) return defaultVal;
  if (s === 'TRUE' || s === 'YES' || s === '1') return true;
  if (s === 'FALSE' || s === 'NO' || s === '0') return false;
  return defaultVal;
}

function getFlex(row: Record<string, unknown>, aliases: string[], maxLen: number): string {
  for (const key of aliases) {
    if (key in row && row[key] !== '' && row[key] !== null && row[key] !== undefined) {
      return cleanStr(row[key], maxLen);
    }
  }
  const map = new Map<string, unknown>();
  for (const [k, v] of Object.entries(row)) {
    map.set(k.toLowerCase().replace(/[^a-z0-9]/g, ''), v);
  }
  for (const key of aliases) {
    const val = map.get(key.toLowerCase().replace(/[^a-z0-9]/g, ''));
    if (val !== '' && val !== null && val !== undefined) {
      return cleanStr(val, maxLen);
    }
  }
  return '';
}

function parseSubject(raw: string): SubjectName {
  const s = raw.trim().toLowerCase();
  if (s.startsWith('phy') || s.includes('भौतिक')) return 'Physics';
  if (s.startsWith('chem') || s.includes('रसायन')) return 'Chemistry';
  return 'Biology';
}

function parseNotesSections(raw: string): Array<{ heading: string; body: string }> {
  const text = (raw || '').trim();
  if (!text) return [];
  const blocks = text.split(/\n(?=##\s+)/);
  const out: Array<{ heading: string; body: string }> = [];
  for (const block of blocks) {
    const lines = block.trim().split('\n');
    if (lines[0]?.startsWith('## ')) {
      const heading = lines[0].replace(/^##\s+/, '').trim();
      const body = lines.slice(1).join('\n').trim();
      if (heading || body) {
        out.push({ heading: heading || 'Notes', body: body || heading });
      }
    } else {
      const joined = block.trim();
      if (joined) {
        out.push({ heading: out.length === 0 ? 'Concept Notes' : `Section ${out.length + 1}`, body: joined });
      }
    }
  }
  return out;
}

export function chapterMaterialToPayload(ch: ChapterMaterial): StudyMaterialPayload {
  return {
    subject: ch.subject,
    subBranch: ch.subBranch || '',
    classLevel: ch.classLevel,
    chapterNumber: ch.chapterNumber,
    chapterKey: ch.chapterKey,
    titleEn: ch.title.en,
    titleMr: ch.title.mr || '',
    titleHi: ch.title.hi || '',
    weightageNoteEn: ch.weightageNote?.en || '',
    introductionEn: ch.introduction.en,
    introductionMr: ch.introduction.mr || '',
    introductionHi: ch.introduction.hi || '',
    topicsText: ch.topics.map((tp) => tp.en).join('\n'),
    detailedNotesEn: ch.detailedNotes.map((n) => `## ${n.heading.en}\n${n.body.en}`).join('\n\n'),
    detailedNotesMr: ch.detailedNotes.map((n) => `## ${n.heading.mr || n.heading.en}\n${n.body.mr || n.body.en}`).join('\n\n'),
    detailedNotesHi: ch.detailedNotes.map((n) => `## ${n.heading.hi || n.heading.en}\n${n.body.hi || n.body.en}`).join('\n\n'),
    formulasText: ch.formulas
      .map((f) => `${f.label.en} | ${f.expression}${f.unit ? ` | ${f.unit}` : ''}`)
      .join('\n'),
    definitionsText: ch.definitions.map((d) => `${d.term.en} | ${d.meaning.en}`).join('\n'),
    quickRevisionEn: ch.quickRevision.map((r) => r.en).join('\n'),
    quickRevisionMr: ch.quickRevision.map((r) => r.mr || r.en).join('\n'),
    quickRevisionHi: ch.quickRevision.map((r) => r.hi || r.en).join('\n'),
    isPremium: Boolean(ch.isPremium),
    isActive: true,
  };
}

export function studyMaterialDocToChapterMaterial(
  doc: StudyMaterialDoc,
  fallbackDiagram?: ChapterMaterial['diagramType']
): ChapterMaterial {
  const enSections = parseNotesSections(doc.detailedNotesEn);
  const mrSections = parseNotesSections(doc.detailedNotesMr || '');
  const hiSections = parseNotesSections(doc.detailedNotesHi || '');

  const maxSec = Math.max(enSections.length, mrSections.length, hiSections.length);
  const detailedNotes = Array.from({ length: maxSec }, (_, idx) => {
    const en = enSections[idx] || mrSections[idx] || hiSections[idx] || { heading: 'Notes', body: '' };
    const mr = mrSections[idx] || en;
    const hi = hiSections[idx] || en;
    return {
      heading: { en: en.heading, mr: mr.heading, hi: hi.heading },
      body: { en: en.body, mr: mr.body, hi: hi.body },
    };
  });

  const topics = (doc.topicsText || '')
    .split(/\n|\|/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((tp) => ({ en: tp, mr: tp, hi: tp }));

  const formulas = (doc.formulasText || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split('|').map((p) => p.trim());
      if (parts.length >= 2) {
        return {
          label: { en: parts[0], mr: parts[0], hi: parts[0] },
          expression: parts[1],
          unit: parts[2] || undefined,
        };
      }
      return {
        label: { en: 'Formula', mr: 'सूत्र', hi: 'सूत्र' },
        expression: line,
      };
    });

  const definitions = (doc.definitionsText || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split('|').map((p) => p.trim());
      const term = parts[0] || 'Term';
      const meaning = parts.slice(1).join(' | ') || line;
      return {
        term: { en: term, mr: term, hi: term },
        meaning: { en: meaning, mr: meaning, hi: meaning },
      };
    });

  const revEn = (doc.quickRevisionEn || '')
    .split('\n')
    .map((s) => s.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);
  const revMr = (doc.quickRevisionMr || '')
    .split('\n')
    .map((s) => s.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);
  const revHi = (doc.quickRevisionHi || '')
    .split('\n')
    .map((s) => s.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);
  const revCount = Math.max(revEn.length, revMr.length, revHi.length);
  const quickRevision = Array.from({ length: revCount }, (_, idx) => {
    const en = revEn[idx] || revMr[idx] || revHi[idx] || '';
    return {
      en,
      mr: revMr[idx] || en,
      hi: revHi[idx] || en,
    };
  });

  const weightText = doc.weightageNoteEn || 'NCERT NEET-UG Chapter';

  return {
    id: doc.id,
    subject: doc.subject,
    subBranch: doc.subBranch || doc.subject,
    classLevel: doc.classLevel,
    chapterNumber: doc.chapterNumber || 1,
    chapterKey: doc.chapterKey || doc.titleEn,
    title: {
      en: doc.titleEn,
      mr: doc.titleMr || doc.titleEn,
      hi: doc.titleHi || doc.titleEn,
    },
    topics: topics.length > 0 ? topics : [{ en: doc.titleEn, mr: doc.titleMr || doc.titleEn, hi: doc.titleHi || doc.titleEn }],
    weightageNote: { en: weightText, mr: weightText, hi: weightText },
    introduction: {
      en: doc.introductionEn || '',
      mr: doc.introductionMr || doc.introductionEn || '',
      hi: doc.introductionHi || doc.introductionEn || '',
    },
    objectives: topics.slice(0, 4),
    detailedNotes,
    importantConcepts: quickRevision.slice(0, 4),
    definitions,
    formulas,
    quickRevision,
    diagramType: fallbackDiagram,
    hasHtmlBook: Boolean(doc.hasHtmlBook),
    htmlFileName: doc.htmlFileName || undefined,
    isPremium: Boolean(doc.isPremium),
  };
}

export function mergeSyllabusWithFirestore(
  builtIn: ChapterMaterial[],
  customDocs: StudyMaterialDoc[]
): ChapterMaterial[] {
  const activeDocs = customDocs.filter((d) => d.isActive);
  if (activeDocs.length === 0) return builtIn;

  const builtInByKey = new Map<string, ChapterMaterial>();
  for (const ch of builtIn) {
    builtInByKey.set(`${ch.subject}::${ch.chapterKey.trim().toLowerCase()}`, ch);
  }

  const overriddenKeys = new Set<string>();
  const merged: ChapterMaterial[] = [];

  for (const ch of builtIn) {
    const key = `${ch.subject}::${ch.chapterKey.trim().toLowerCase()}`;
    const match = activeDocs.find(
      (d) => `${d.subject}::${d.chapterKey.trim().toLowerCase()}` === key
    );
    if (match) {
      overriddenKeys.add(key);
      merged.push(studyMaterialDocToChapterMaterial(match, ch.diagramType));
    } else {
      merged.push(ch);
    }
  }

  for (const d of activeDocs) {
    const key = `${d.subject}::${d.chapterKey.trim().toLowerCase()}`;
    if (!overriddenKeys.has(key)) {
      const ref = builtInByKey.get(key);
      merged.push(studyMaterialDocToChapterMaterial(d, ref?.diagramType));
    }
  }

  return merged.sort(
    (a, b) =>
      a.subject.localeCompare(b.subject) ||
      a.classLevel.localeCompare(b.classLevel) ||
      a.chapterNumber - b.chapterNumber
  );
}

// =====================================
// Excel Template, Import & Export
// =====================================
export function downloadStudyMaterialExcelTemplate(): void {
  const sampleRows = [
    {
      Subject: 'Physics',
      Class: '12',
      Chapter_Number: 4,
      Chapter_Key: 'Moving Charges and Magnetism',
      Sub_Branch: 'Electrodynamics',
      Title_English: 'Moving Charges and Magnetism',
      Title_Marathi: 'गतिमान प्रभार आणि चुंबकत्व',
      Title_Hindi: 'गतिमान आवेश और चुंबकत्व',
      Weightage_Note: 'High Weightage · 2–3 Questions in NEET',
      Introduction_English:
        'Moving electric charges and electric currents produce magnetic fields around them.',
      Introduction_Marathi:
        'गतिमान विद्युत प्रभार आणि विद्युत धारा त्यांच्या सभोवताली चुंबकीय क्षेत्र निर्माण करतात.',
      Introduction_Hindi:
        'गतिमान विद्युत आवेश और विद्युत धारा अपने चारों ओर चुंबकीय क्षेत्र उत्पन्न करते हैं।',
      Topics: 'Lorentz Force\nBiot-Savart Law\nAmpere Circuital Law\nSolenoid & Toroid',
      Detailed_Notes_English:
        '## Lorentz Force\nA charge q moving with velocity v in electric field E and magnetic field B experiences F = q(E + v × B).\n\n## Biot-Savart Law\nThe magnetic field dB due to current element I dl is proportional to I dl sinθ / r².',
      Detailed_Notes_Marathi:
        '## लॉरेन्झ बल\nविद्युत क्षेत्र E व चुंबकीय क्षेत्र B मध्ये v वेगाने जाणाऱ्या q प्रभारावर F = q(E + v × B) बल कार्य करते.',
      Detailed_Notes_Hindi:
        '## लॉरेंज़ बल\nविद्युत क्षेत्र E और चुंबकीय क्षेत्र B में गतिमान आवेश q पर F = q(E + v × B) बल लगता है।',
      Formulas: 'Magnetic Force | F = q v B sinθ | N\nLong Straight Wire | B = μ₀I / (2πr) | T',
      Definitions:
        'Tesla | SI unit of magnetic field equal to 1 N/(A·m)\nSolenoid | Long coil of tightly wound helical turns carrying current',
      Quick_Revision_English:
        'Magnetic force does zero work on a moving charge because F ⊥ v.\nRadius of circular path in uniform B is r = mv / (qB).',
      Quick_Revision_Marathi: 'चुंबकीय बल गतिमान प्रभारावर शून्य कार्य करते कारण F ⊥ v.',
      Quick_Revision_Hindi: 'चुंबकीय बल गतिमान आवेश पर शून्य कार्य करता है क्योंकि F ⊥ v।',
      Is_Premium: 'FALSE',
      Is_Active: 'TRUE',
    },
  ];
  const ws = XLSX.utils.json_to_sheet(sampleRows, { header: [...STUDY_MATERIAL_EXCEL_COLUMNS] });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Study_Materials');
  XLSX.writeFile(wb, 'NEET_Study_Material_Template.xlsx');
}

export function exportStudyMaterialsToExcel(
  materials: StudyMaterialDoc[],
  fileName = 'NEET_Study_Materials.xlsx'
): void {
  const rows = materials.map((m) => ({
    Subject: m.subject,
    Class: m.classLevel,
    Chapter_Number: m.chapterNumber,
    Chapter_Key: m.chapterKey,
    Sub_Branch: m.subBranch || '',
    Title_English: m.titleEn,
    Title_Marathi: m.titleMr || '',
    Title_Hindi: m.titleHi || '',
    Weightage_Note: m.weightageNoteEn || '',
    Introduction_English: m.introductionEn,
    Introduction_Marathi: m.introductionMr || '',
    Introduction_Hindi: m.introductionHi || '',
    Topics: m.topicsText || '',
    Detailed_Notes_English: m.detailedNotesEn,
    Detailed_Notes_Marathi: m.detailedNotesMr || '',
    Detailed_Notes_Hindi: m.detailedNotesHi || '',
    Formulas: m.formulasText || '',
    Definitions: m.definitionsText || '',
    Quick_Revision_English: m.quickRevisionEn || '',
    Quick_Revision_Marathi: m.quickRevisionMr || '',
    Quick_Revision_Hindi: m.quickRevisionHi || '',
    Is_Premium: m.isPremium ? 'TRUE' : 'FALSE',
    Is_Active: m.isActive ? 'TRUE' : 'FALSE',
  }));
  const ws = XLSX.utils.json_to_sheet(rows, { header: [...STUDY_MATERIAL_EXCEL_COLUMNS] });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Study_Materials');
  XLSX.writeFile(wb, fileName);
}

export async function parseStudyMaterialExcelFile(file: File): Promise<StudyMaterialPayload[]> {
  if (!/\.(xlsx|xls|csv)$/i.test(file.name)) {
    throw new Error('Please upload an .xlsx, .xls, or .csv file.');
  }
  const buffer = await file.arrayBuffer();
  const wb = XLSX.read(buffer, { type: 'array' });
  const sheetName = wb.SheetNames[0];
  if (!sheetName) throw new Error('The Excel file has no sheets.');
  const jsonRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets[sheetName], {
    defval: '',
  });
  if (jsonRows.length === 0) throw new Error('The uploaded sheet is empty.');
  if (jsonRows.length > 200) throw new Error('Maximum 200 chapters per Excel upload.');

  const out: StudyMaterialPayload[] = [];
  jsonRows.forEach((row, idx) => {
    const titleEn = getFlex(
      row,
      ['Title_English', 'Title', 'Chapter_Title', 'Chapter', 'Name'],
      180
    );
    const titleMr = getFlex(row, ['Title_Marathi', 'Title_MR'], 180);
    const titleHi = getFlex(row, ['Title_Hindi', 'Title_HI'], 180);
    const resolvedTitle = titleEn || titleMr || titleHi;
    if (resolvedTitle.length < 2) return;

    const subject = parseSubject(getFlex(row, ['Subject', 'Sub'], 40) || 'Biology');
    const rawClass = getFlex(row, ['Class', 'Class_Level', 'Std'], 20).replace(/class|std|th/gi, '').trim();
    const classLevel: '11' | '12' = rawClass === '11' ? '11' : '12';
    const chNum = Math.max(
      1,
      Math.min(100, Number(getFlex(row, ['Chapter_Number', 'Ch_No', 'Number'], 10)) || idx + 1)
    );
    const chapterKey = getFlex(row, ['Chapter_Key', 'Chapter'], 140) || resolvedTitle.slice(0, 140);
    const introEn =
      getFlex(row, ['Introduction_English', 'Introduction', 'Intro', 'Summary'], 6000) ||
      `NCERT-aligned study notes for ${resolvedTitle}.`;
    const notesEn =
      getFlex(row, ['Detailed_Notes_English', 'Detailed_Notes', 'Notes', 'Content'], 40000) ||
      introEn;

    out.push({
      subject,
      subBranch: getFlex(row, ['Sub_Branch', 'Branch', 'Unit'], 80),
      classLevel,
      chapterNumber: chNum,
      chapterKey,
      titleEn: resolvedTitle,
      titleMr,
      titleHi,
      weightageNoteEn: getFlex(row, ['Weightage_Note', 'Weightage'], 240),
      introductionEn: introEn,
      introductionMr: getFlex(row, ['Introduction_Marathi', 'Intro_MR'], 6000),
      introductionHi: getFlex(row, ['Introduction_Hindi', 'Intro_HI'], 6000),
      topicsText: getFlex(row, ['Topics', 'Subtopics'], 4000),
      detailedNotesEn: notesEn,
      detailedNotesMr: getFlex(row, ['Detailed_Notes_Marathi', 'Notes_MR'], 40000),
      detailedNotesHi: getFlex(row, ['Detailed_Notes_Hindi', 'Notes_HI'], 40000),
      formulasText: getFlex(row, ['Formulas', 'Formula_Sheet'], 12000),
      definitionsText: getFlex(row, ['Definitions', 'Terms'], 12000),
      quickRevisionEn: getFlex(row, ['Quick_Revision_English', 'Quick_Revision', 'Revision'], 12000),
      quickRevisionMr: getFlex(row, ['Quick_Revision_Marathi', 'Revision_MR'], 12000),
      quickRevisionHi: getFlex(row, ['Quick_Revision_Hindi', 'Revision_HI'], 12000),
      isPremium: parseBool(getFlex(row, ['Is_Premium', 'Premium'], 10), false),
      isActive: parseBool(getFlex(row, ['Is_Active', 'Active'], 10), true),
    });
  });

  if (out.length === 0) {
    throw new Error('No valid chapters found. Ensure a Title_English or Chapter column is filled.');
  }
  return out;
}

// =====================================
// Word (.docx) Import & Export
// =====================================
export async function parseStudyMaterialWordFile(file: File): Promise<Partial<StudyMaterialPayload>> {
  if (!/\.docx$/i.test(file.name)) {
    throw new Error('Please upload a .docx Word document (save legacy .doc files as .docx first).');
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Word file exceeds 15 MB limit.');
  }
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  const rawText = (result.value || '').replace(/\r\n/g, '\n').trim();
  if (!rawText) {
    throw new Error('The Word document appears to be empty.');
  }

  const lines = rawText.split('\n').map((l) => l.trim()).filter(Boolean);
  const fileBaseTitle = file.name.replace(/\.docx$/i, '').replace(/[_-]+/g, ' ').trim();

  // Detect optional structured headers (Subject:, Class:, Title:, Formulas:, Revision:, Definitions:)
  let subject: SubjectName = 'Biology';
  let classLevel: '11' | '12' = '12';
  let titleEn = fileBaseTitle || (lines[0] || 'Imported Chapter').slice(0, 140);
  const introLines: string[] = [];
  const notesLines: string[] = [];
  const formulaLines: string[] = [];
  const defLines: string[] = [];
  const revLines: string[] = [];

  type Bucket = 'auto' | 'intro' | 'notes' | 'formulas' | 'definitions' | 'revision';
  let bucket: Bucket = 'auto';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^subject\s*:/i.test(line)) {
      subject = parseSubject(line.replace(/^subject\s*:/i, ''));
      continue;
    }
    if (/^class\s*:/i.test(line)) {
      const c = line.replace(/^class\s*:/i, '').replace(/class|std|th/gi, '').trim();
      if (c === '11' || c === '12') classLevel = c;
      continue;
    }
    if (/^(title|chapter)\s*:/i.test(line)) {
      const t = line.replace(/^(title|chapter)\s*:/i, '').trim();
      if (t.length >= 2) titleEn = t.slice(0, 180);
      continue;
    }
    if (/^(introduction|intro|overview)\s*:?$/i.test(line)) {
      bucket = 'intro';
      continue;
    }
    if (/^(detailed\s*notes|notes|content|explanation)\s*:?$/i.test(line)) {
      bucket = 'notes';
      continue;
    }
    if (/^(formulas|formula\s*sheet|important\s*formulas)\s*:?$/i.test(line)) {
      bucket = 'formulas';
      continue;
    }
    if (/^(definitions|key\s*terms|glossary)\s*:?$/i.test(line)) {
      bucket = 'definitions';
      continue;
    }
    if (/^(quick\s*revision|revision|summary|key\s*points)\s*:?$/i.test(line)) {
      bucket = 'revision';
      continue;
    }

    if (bucket === 'intro') introLines.push(line);
    else if (bucket === 'formulas') formulaLines.push(line);
    else if (bucket === 'definitions') defLines.push(line);
    else if (bucket === 'revision') revLines.push(line);
    else if (bucket === 'notes') notesLines.push(line);
    else {
      if (i === 0 && line.length <= 120 && !line.endsWith('.')) {
        titleEn = line;
      } else if (introLines.length === 0) {
        introLines.push(line);
      } else {
        notesLines.push(line);
      }
    }
  }

  return {
    subject,
    classLevel,
    chapterKey: titleEn.slice(0, 140),
    titleEn: titleEn.slice(0, 180),
    introductionEn: (introLines.join('\n') || lines[0] || '').slice(0, 6000),
    detailedNotesEn: (notesLines.join('\n\n') || rawText).slice(0, 40000),
    formulasText: formulaLines.join('\n').slice(0, 12000),
    definitionsText: defLines.join('\n').slice(0, 12000),
    quickRevisionEn: revLines.join('\n').slice(0, 12000),
  };
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function exportStudyMaterialsToWord(
  materials: StudyMaterialDoc[],
  fileName = 'NEET_Study_Materials.docx'
): Promise<void> {
  const children: Paragraph[] = [
    new Paragraph({
      text: 'NEET Smart Learning System — Study Material',
      heading: HeadingLevel.TITLE,
      spacing: { after: 240 },
    }),
  ];

  for (const m of materials) {
    children.push(
      new Paragraph({
        text: `${m.subject} (Class ${m.classLevel}) — Ch. ${m.chapterNumber}: ${m.titleEn}`,
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 320, after: 120 },
      })
    );

    if (m.titleMr || m.titleHi) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: [m.titleMr ? `मराठी: ${m.titleMr}` : '', m.titleHi ? `हिन्दी: ${m.titleHi}` : '']
                .filter(Boolean)
                .join('  |  '),
              italics: true,
              color: '475569',
            }),
          ],
          spacing: { after: 120 },
        })
      );
    }

    if (m.weightageNoteEn) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: `Weightage: ${m.weightageNoteEn}`, bold: true })],
          spacing: { after: 100 },
        })
      );
    }

    if (m.introductionEn) {
      children.push(
        new Paragraph({ text: 'Introduction', heading: HeadingLevel.HEADING_2, spacing: { before: 160, after: 60 } }),
        new Paragraph({ text: m.introductionEn, spacing: { after: 100 } })
      );
      if (m.introductionMr) children.push(new Paragraph({ text: `[MR] ${m.introductionMr}`, spacing: { after: 80 } }));
      if (m.introductionHi) children.push(new Paragraph({ text: `[HI] ${m.introductionHi}`, spacing: { after: 80 } }));
    }

    if (m.topicsText?.trim()) {
      children.push(
        new Paragraph({ text: 'Topics Covered', heading: HeadingLevel.HEADING_2, spacing: { before: 160, after: 60 } }),
        new Paragraph({ text: m.topicsText.split(/\n|\|/).filter(Boolean).join(' • '), spacing: { after: 100 } })
      );
    }

    if (m.detailedNotesEn?.trim()) {
      children.push(
        new Paragraph({ text: 'Detailed Notes', heading: HeadingLevel.HEADING_2, spacing: { before: 160, after: 60 } })
      );
      for (const line of m.detailedNotesEn.split('\n')) {
        const clean = line.trim();
        if (!clean) continue;
        if (clean.startsWith('## ')) {
          children.push(
            new Paragraph({
              text: clean.replace(/^##\s+/, ''),
              heading: HeadingLevel.HEADING_3,
              spacing: { before: 120, after: 40 },
            })
          );
        } else {
          children.push(new Paragraph({ text: clean, spacing: { after: 80 } }));
        }
      }
    }

    if (m.formulasText?.trim()) {
      children.push(
        new Paragraph({ text: 'Formulas', heading: HeadingLevel.HEADING_2, spacing: { before: 160, after: 60 } })
      );
      for (const line of m.formulasText.split('\n').filter((l) => l.trim())) {
        children.push(new Paragraph({ text: `• ${line.trim()}`, spacing: { after: 40 } }));
      }
    }

    if (m.definitionsText?.trim()) {
      children.push(
        new Paragraph({ text: 'Definitions', heading: HeadingLevel.HEADING_2, spacing: { before: 160, after: 60 } })
      );
      for (const line of m.definitionsText.split('\n').filter((l) => l.trim())) {
        children.push(new Paragraph({ text: `• ${line.trim()}`, spacing: { after: 40 } }));
      }
    }

    if (m.quickRevisionEn?.trim()) {
      children.push(
        new Paragraph({ text: 'Quick Revision', heading: HeadingLevel.HEADING_2, spacing: { before: 160, after: 60 } })
      );
      for (const line of m.quickRevisionEn.split('\n').filter((l) => l.trim())) {
        children.push(new Paragraph({ text: `• ${line.trim()}`, spacing: { after: 40 } }));
      }
    }
  }

  const doc = new Document({
    sections: [{ properties: {}, children }],
  });
  const blob = await Packer.toBlob(doc);
  triggerBlobDownload(blob, fileName);
}

// =====================================
// HTML Book / Interactive App Helpers
// =====================================
export const MAX_HTML_BOOK_CHARS = 750_000;

export async function readHtmlBookFile(file: File): Promise<{
  htmlCode: string;
  fileName: string;
  extractedTitle: string;
}> {
  if (!/\.(html|htm)$/i.test(file.name)) {
    throw new Error('Please upload an .html or .htm file.');
  }
  if (file.size > 900 * 1024) {
    throw new Error('HTML file is too large. Please keep it under 750 KB.');
  }
  const text = (await file.text()).trim();
  if (!text) {
    throw new Error('The uploaded HTML file is empty.');
  }
  if (text.length > MAX_HTML_BOOK_CHARS) {
    throw new Error(
      `HTML code is ${(text.length / 1024).toFixed(0)} KB, which exceeds the 750 KB limit per chapter.`
    );
  }
  const titleMatch = text.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const rawTitle = titleMatch
    ? titleMatch[1].replace(/\s+/g, ' ').trim()
    : file.name.replace(/\.(html|htm)$/i, '').replace(/[_-]+/g, ' ').trim();
  return {
    htmlCode: text,
    fileName: file.name.slice(0, 180),
    extractedTitle: rawTitle.slice(0, 180) || 'HTML Interactive Book',
  };
}

export function downloadHtmlBookFile(htmlCode: string, fileName = 'NEET_Study_Book.html'): void {
  const safeName = fileName.endsWith('.html') || fileName.endsWith('.htm') ? fileName : `${fileName}.html`;
  const blob = new Blob([htmlCode], { type: 'text/html;charset=utf-8' });
  triggerBlobDownload(blob, safeName);
}

const SANDBOX_SHIM_SCRIPT = `<script>(function(){
try{var t='__ns_t__';window.localStorage.setItem(t,'1');window.localStorage.removeItem(t);}catch(e){
var mk=function(){var s=Object.create(null);return{getItem:function(k){return Object.prototype.hasOwnProperty.call(s,String(k))?s[String(k)]:null;},setItem:function(k,v){s[String(k)]=String(v);},removeItem:function(k){delete s[String(k)];},clear:function(){s=Object.create(null);},key:function(i){return Object.keys(s)[i]||null;},get length(){return Object.keys(s).length;}};};
try{Object.defineProperty(window,'localStorage',{value:mk(),configurable:true});}catch(_){}
try{Object.defineProperty(window,'sessionStorage',{value:mk(),configurable:true});}catch(_){}
}
try{
var op=history.pushState.bind(history);history.pushState=function(){try{return op.apply(history,arguments);}catch(_){}};
var or=history.replaceState.bind(history);history.replaceState=function(){try{return or.apply(history,arguments);}catch(_){}};
}catch(_){}
document.addEventListener('click',function(e){
var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
if(!a)return;
var h=(a.getAttribute('href')||'').trim();
if(/^(javascript:|mailto:|tel:|data:|blob:)/i.test(h))return;
if(h===''||h==='#'){e.preventDefault();return;}
if(h.charAt(0)==='#'){
e.preventDefault();
var id=decodeURIComponent(h.slice(1));
var el=document.getElementById(id)||document.querySelector('[name="'+id.replace(/"/g,'\\"')+'"]');
if(el&&el.scrollIntoView)el.scrollIntoView({behavior:'smooth'});
return;
}
if(/^https?:\\/\\//i.test(h)){
a.setAttribute('target','_blank');
a.setAttribute('rel','noopener noreferrer');
return;
}
e.preventDefault();
},true);
document.addEventListener('submit',function(e){
if(e.defaultPrevented)return;
var f=e.target;
var act=(f&&f.getAttribute?f.getAttribute('action')||'':'').trim();
if(!/^https?:\\/\\//i.test(act)){e.preventDefault();}
},false);
})();<\/script>`;

/**
 * Prepares admin-uploaded HTML notes/books for safe rendering inside a sandboxed
 * iframe (about:srcdoc without allow-same-origin). Prevents relative links, hash
 * anchors, <base href="/">, or form submits from navigating the iframe to the
 * parent app's landing/login page, and polyfills in-memory storage so interactive
 * HTML study apps do not throw SecurityError.
 */
export function prepareSandboxedHtml(rawHtml: string): string {
  if (!rawHtml || !rawHtml.trim()) return '';
  let html = rawHtml
    // Strip <base> tags with non-http(s) hrefs (e.g. <base href="/">) that hijack relative/hash links to parent origin
    .replace(/<base\b[^>]*href\s*=\s*(?:"(?!https?:\/\/)[^"]*"|'(?!https?:\/\/)[^']*'|(?!(?:https?:\/\/))[^\s>]+)[^>]*>/gi, '')
    // Strip <meta http-equiv="refresh"> tags that point to empty/relative URLs
    .replace(/<meta\b[^>]*http-equiv\s*=\s*["']?refresh["']?[^>]*>/gi, '');

  if (/<head\b[^>]*>/i.test(html)) {
    return html.replace(/<head\b[^>]*>/i, (m) => `${m}\n${SANDBOX_SHIM_SCRIPT}`);
  }
  if (/<html\b[^>]*>/i.test(html)) {
    return html.replace(/<html\b[^>]*>/i, (m) => `${m}\n<head><meta charset="utf-8">${SANDBOX_SHIM_SCRIPT}</head>`);
  }
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${SANDBOX_SHIM_SCRIPT}</head><body>${html}</body></html>`;
}
