import React, { useMemo, useRef, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  BookOpen,
  CheckCircle2,
  Code2,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Lock,
  Maximize2,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import { SYLLABUS_CHAPTERS } from '../../data/syllabus';
import { db, formatFirestoreDate, handleFirestoreError } from '../../lib/firebase';
import {
  OperationType,
  type StudyMaterialDoc,
  type SubjectName,
  type UserProfile,
} from '../../types';
import {
  chapterMaterialToPayload,
  downloadHtmlBookFile,
  downloadStudyMaterialExcelTemplate,
  exportStudyMaterialsToExcel,
  exportStudyMaterialsToWord,
  MAX_HTML_BOOK_CHARS,
  parseStudyMaterialExcelFile,
  parseStudyMaterialWordFile,
  prepareSandboxedHtml,
  readHtmlBookFile,
  type StudyMaterialPayload,
} from '../../utils/studyMaterialIO';

interface Props {
  profile: UserProfile;
  materials: StudyMaterialDoc[];
  onMaterialsChanged: () => Promise<void>;
}

const EMPTY_FORM: StudyMaterialPayload = {
  subject: 'Physics',
  subBranch: '',
  classLevel: '12',
  chapterNumber: 1,
  chapterKey: '',
  titleEn: '',
  titleMr: '',
  titleHi: '',
  weightageNoteEn: '',
  introductionEn: '',
  introductionMr: '',
  introductionHi: '',
  topicsText: '',
  detailedNotesEn: '',
  detailedNotesMr: '',
  detailedNotesHi: '',
  formulasText: '',
  definitionsText: '',
  quickRevisionEn: '',
  quickRevisionMr: '',
  quickRevisionHi: '',
  isPremium: false,
  isActive: true,
};

function sanitizePayload(raw: StudyMaterialPayload): StudyMaterialPayload {
  const titleEn = raw.titleEn.trim().slice(0, 180);
  const chapterKey = (raw.chapterKey.trim() || titleEn).slice(0, 140);
  const chapterNumber = Math.max(1, Math.min(100, Math.round(Number(raw.chapterNumber) || 1)));
  return {
    subject: raw.subject === 'Physics' || raw.subject === 'Chemistry' ? raw.subject : 'Biology',
    subBranch: (raw.subBranch || '').trim().slice(0, 80),
    classLevel: raw.classLevel === '11' ? '11' : '12',
    chapterNumber,
    chapterKey,
    titleEn,
    titleMr: (raw.titleMr || '').trim().slice(0, 180),
    titleHi: (raw.titleHi || '').trim().slice(0, 180),
    weightageNoteEn: (raw.weightageNoteEn || '').trim().slice(0, 240),
    introductionEn: (raw.introductionEn || '').trim().slice(0, 6000),
    introductionMr: (raw.introductionMr || '').trim().slice(0, 6000),
    introductionHi: (raw.introductionHi || '').trim().slice(0, 6000),
    topicsText: (raw.topicsText || '').trim().slice(0, 4000),
    detailedNotesEn: (raw.detailedNotesEn || '').trim().slice(0, 40000),
    detailedNotesMr: (raw.detailedNotesMr || '').trim().slice(0, 40000),
    detailedNotesHi: (raw.detailedNotesHi || '').trim().slice(0, 40000),
    formulasText: (raw.formulasText || '').trim().slice(0, 12000),
    definitionsText: (raw.definitionsText || '').trim().slice(0, 12000),
    quickRevisionEn: (raw.quickRevisionEn || '').trim().slice(0, 12000),
    quickRevisionMr: (raw.quickRevisionMr || '').trim().slice(0, 12000),
    quickRevisionHi: (raw.quickRevisionHi || '').trim().slice(0, 12000),
    isPremium: Boolean(raw.isPremium),
    isActive: Boolean(raw.isActive),
  };
}

function materialKey(subject: string, chapterKey: string): string {
  return `${subject.toLowerCase()}::${chapterKey.trim().toLowerCase()}`;
}

export const AdminStudyMaterialView: React.FC<Props> = ({
  profile,
  materials,
  onMaterialsChanged,
}) => {
  const excelInputRef = useRef<HTMLInputElement | null>(null);
  const wordInputRef = useRef<HTMLInputElement | null>(null);
  const htmlQuickInputRef = useRef<HTMLInputElement | null>(null);
  const htmlModalInputRef = useRef<HTMLInputElement | null>(null);

  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<'All' | SubjectName>('All');
  const [classFilter, setClassFilter] = useState<'All' | '11' | '12'>('All');

  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingHadHtml, setEditingHadHtml] = useState(false);
  const [editorSourceNote, setEditorSourceNote] = useState<string | null>(null);
  const [langTab, setLangTab] = useState<'en' | 'mr' | 'hi' | 'html'>('en');
  const [form, setForm] = useState<StudyMaterialPayload>(EMPTY_FORM);

  const [htmlCode, setHtmlCode] = useState('');
  const [htmlFileName, setHtmlFileName] = useState('');
  const [loadingHtml, setLoadingHtml] = useState(false);
  const [showEditorHtmlPreview, setShowEditorHtmlPreview] = useState(false);
  const [previewModal, setPreviewModal] = useState<{
    title: string;
    isPremium: boolean;
    code: string;
  } | null>(null);

  const writeAudit = async (action: string, targetId: string, details: string) => {
    try {
      await addDoc(collection(db, 'audit_logs'), {
        actorUid: profile.uid,
        actorEmail: profile.email.slice(0, 160),
        action: action.slice(0, 80),
        targetType: 'study_material',
        targetId: targetId.slice(0, 128),
        details: details.slice(0, 600),
        createdAt: serverTimestamp(),
      });
    } catch {
      // Do not fail content operations if audit log write is restricted
    }
  };

  const notify = (msg: string) => {
    setErrorMsg(null);
    setStatusMsg(msg);
  };

  const fail = (msg: string) => {
    setStatusMsg(null);
    setErrorMsg(msg);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...materials]
      .filter((m) => {
        if (subjectFilter !== 'All' && m.subject !== subjectFilter) return false;
        if (classFilter !== 'All' && m.classLevel !== classFilter) return false;
        if (!q) return true;
        return (
          m.titleEn.toLowerCase().includes(q) ||
          (m.titleMr || '').toLowerCase().includes(q) ||
          (m.titleHi || '').toLowerCase().includes(q) ||
          m.chapterKey.toLowerCase().includes(q) ||
          (m.subBranch || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
        if (a.classLevel !== b.classLevel) return a.classLevel.localeCompare(b.classLevel);
        return a.chapterNumber - b.chapterNumber;
      });
  }, [materials, search, subjectFilter, classFilter]);

  const stats = useMemo(() => {
    const active = materials.filter((m) => m.isActive).length;
    const premium = materials.filter((m) => m.isPremium).length;
    const htmlBooks = materials.filter((m) => m.hasHtmlBook).length;
    return { total: materials.length, active, premium, htmlBooks };
  }, [materials]);

  const openCreateModal = (
    prefill?: Partial<StudyMaterialPayload>,
    sourceNote?: string,
    initialTab: 'en' | 'mr' | 'hi' | 'html' = 'en',
    initialHtml?: { code: string; fileName: string }
  ) => {
    setEditingId(null);
    setEditingHadHtml(false);
    setEditorSourceNote(sourceNote || null);
    setLangTab(initialTab);
    setHtmlCode(initialHtml?.code || '');
    setHtmlFileName(initialHtml?.fileName || '');
    setShowEditorHtmlPreview(false);
    setForm({
      ...EMPTY_FORM,
      chapterNumber: materials.length + 1,
      ...prefill,
    });
    setEditorOpen(true);
  };

  const openEditModal = async (docItem: StudyMaterialDoc) => {
    setEditingId(docItem.id);
    setEditingHadHtml(Boolean(docItem.hasHtmlBook));
    setEditorSourceNote(null);
    setLangTab(docItem.hasHtmlBook ? 'html' : 'en');
    setHtmlCode('');
    setHtmlFileName(docItem.htmlFileName || '');
    setShowEditorHtmlPreview(false);
    setForm({
      subject: docItem.subject,
      subBranch: docItem.subBranch || '',
      classLevel: docItem.classLevel,
      chapterNumber: docItem.chapterNumber,
      chapterKey: docItem.chapterKey,
      titleEn: docItem.titleEn,
      titleMr: docItem.titleMr || '',
      titleHi: docItem.titleHi || '',
      weightageNoteEn: docItem.weightageNoteEn || '',
      introductionEn: docItem.introductionEn,
      introductionMr: docItem.introductionMr || '',
      introductionHi: docItem.introductionHi || '',
      topicsText: docItem.topicsText || '',
      detailedNotesEn: docItem.detailedNotesEn,
      detailedNotesMr: docItem.detailedNotesMr || '',
      detailedNotesHi: docItem.detailedNotesHi || '',
      formulasText: docItem.formulasText || '',
      definitionsText: docItem.definitionsText || '',
      quickRevisionEn: docItem.quickRevisionEn || '',
      quickRevisionMr: docItem.quickRevisionMr || '',
      quickRevisionHi: docItem.quickRevisionHi || '',
      isPremium: docItem.isPremium,
      isActive: docItem.isActive,
    });
    setEditorOpen(true);

    if (docItem.hasHtmlBook) {
      setLoadingHtml(true);
      try {
        const snap = await getDoc(doc(db, 'study_material_html', docItem.id));
        if (snap.exists()) {
          const data = snap.data() as { htmlCode?: string; fileName?: string };
          setHtmlCode(data.htmlCode || '');
          setHtmlFileName(data.fileName || docItem.htmlFileName || '');
        }
      } catch {
        fail('Could not load saved HTML book code for editing.');
      } finally {
        setLoadingHtml(false);
      }
    }
  };

  const handleSaveChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizePayload(form);
    const trimmedHtml = htmlCode.trim();
    if (cleaned.titleEn.length < 2) {
      fail('Chapter English title must be at least 2 characters.');
      return;
    }
    if (trimmedHtml.length > MAX_HTML_BOOK_CHARS) {
      fail(
        `HTML Book code is ${(trimmedHtml.length / 1024).toFixed(0)} KB. Maximum allowed size is 750 KB per chapter.`
      );
      return;
    }
    if (!cleaned.introductionEn) {
      cleaned.introductionEn = trimmedHtml
        ? `Interactive HTML Study Book for ${cleaned.titleEn}.`
        : `NCERT-aligned study notes for ${cleaned.titleEn}.`;
    }
    if (!cleaned.detailedNotesEn) {
      cleaned.detailedNotesEn = cleaned.introductionEn;
    }

    const hasHtmlBook = trimmedHtml.length > 0;
    const safeFileName = hasHtmlBook
      ? (htmlFileName.trim() || `${cleaned.titleEn.replace(/[^a-z0-9]+/gi, '_')}.html`).slice(0, 180)
      : '';

    setBusy(true);
    setErrorMsg(null);
    try {
      let targetId = editingId;
      if (editingId) {
        const ref = doc(db, 'study_materials', editingId);
        await updateDoc(ref, {
          ...cleaned,
          hasHtmlBook,
          htmlFileName: safeFileName,
          updatedAt: serverTimestamp(),
        });
      } else {
        const ref = await addDoc(collection(db, 'study_materials'), {
          ...cleaned,
          hasHtmlBook,
          htmlFileName: safeFileName,
          createdBy: profile.email.slice(0, 160),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        targetId = ref.id;
      }

      if (targetId) {
        if (hasHtmlBook) {
          await setDoc(doc(db, 'study_material_html', targetId), {
            htmlCode: trimmedHtml,
            fileName: safeFileName,
            isPremium: cleaned.isPremium,
            isActive: cleaned.isActive,
            updatedBy: profile.email.slice(0, 160),
            updatedAt: serverTimestamp(),
          });
        } else if (editingHadHtml) {
          try {
            await deleteDoc(doc(db, 'study_material_html', targetId));
          } catch {
            // ignore if already removed
          }
        }
      }

      await writeAudit(
        editingId ? 'UPDATE_STUDY_MATERIAL' : 'CREATE_STUDY_MATERIAL',
        targetId || 'unknown',
        `${cleaned.subject} Cl.${cleaned.classLevel} — ${cleaned.titleEn}${hasHtmlBook ? ' [HTML Book]' : ''} (${cleaned.isPremium ? 'Premium' : 'Free'})`
      );
      notify(
        editingId
          ? `Updated "${cleaned.titleEn}" (${cleaned.isPremium ? 'Premium' : 'Free'}). Students now see the latest version.`
          : `Added "${cleaned.titleEn}" (${cleaned.isPremium ? 'Premium' : 'Free'})${hasHtmlBook ? ' with HTML Book' : ''}.`
      );
      setEditorOpen(false);
      await onMaterialsChanged();
    } catch (err) {
      handleFirestoreError(
        err,
        editingId ? OperationType.UPDATE : OperationType.CREATE,
        editingId ? `study_materials/${editingId}` : 'study_materials'
      );
      fail('Failed to save chapter. Please verify your admin permissions and try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteChapter = async (item: StudyMaterialDoc) => {
    setBusy(true);
    setErrorMsg(null);
    try {
      await deleteDoc(doc(db, 'study_materials', item.id));
      if (item.hasHtmlBook) {
        try {
          await deleteDoc(doc(db, 'study_material_html', item.id));
        } catch {
          // ignore if missing
        }
      }
      await writeAudit('DELETE_STUDY_MATERIAL', item.id, `${item.subject} — ${item.titleEn}`);
      setConfirmDeleteId(null);
      notify(`Deleted "${item.titleEn}".`);
      await onMaterialsChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `study_materials/${item.id}`);
      fail('Could not delete chapter.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleField = async (item: StudyMaterialDoc, field: 'isActive' | 'isPremium') => {
    setBusy(true);
    setErrorMsg(null);
    try {
      const nextVal = !item[field];
      await updateDoc(doc(db, 'study_materials', item.id), {
        [field]: nextVal,
        updatedAt: serverTimestamp(),
      });
      if (item.hasHtmlBook) {
        try {
          await updateDoc(doc(db, 'study_material_html', item.id), {
            [field]: nextVal,
            updatedBy: profile.email.slice(0, 160),
            updatedAt: serverTimestamp(),
          });
        } catch {
          // ignore if HTML payload doc does not exist
        }
      }
      await writeAudit(
        'UPDATE_STUDY_MATERIAL',
        item.id,
        `${item.titleEn}: ${field} -> ${String(nextVal)}`
      );
      await onMaterialsChanged();
      notify(
        field === 'isActive'
          ? `"${item.titleEn}" is now ${nextVal ? 'visible to students' : 'hidden'}.`
          : `"${item.titleEn}" marked as ${nextVal ? 'Premium (Paid Students Only)' : 'Free (All Students)'}.`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `study_materials/${item.id}`);
      fail('Failed to update chapter flag.');
    } finally {
      setBusy(false);
    }
  };

  const handleQuickUploadHtml = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErrorMsg(null);
    try {
      const parsed = await readHtmlBookFile(file);
      openCreateModal(
        {
          titleEn: parsed.extractedTitle,
          chapterKey: parsed.extractedTitle.slice(0, 140),
          introductionEn: `Interactive HTML Study Book (${parsed.fileName}).`,
          weightageNoteEn: 'Interactive HTML Book',
        },
        `Loaded "${parsed.fileName}" (${(parsed.htmlCode.length / 1024).toFixed(1)} KB). Choose Subject, Class & Free/Premium access, then click Save Chapter.`,
        'html',
        { code: parsed.htmlCode, fileName: parsed.fileName }
      );
    } catch (err) {
      fail(err instanceof Error ? err.message : 'Could not read HTML file.');
    }
  };

  const handleModalUploadHtml = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErrorMsg(null);
    try {
      const parsed = await readHtmlBookFile(file);
      setHtmlCode(parsed.htmlCode);
      setHtmlFileName(parsed.fileName);
      if (!form.titleEn.trim()) {
        setForm((prev) => ({
          ...prev,
          titleEn: parsed.extractedTitle,
          chapterKey: prev.chapterKey || parsed.extractedTitle.slice(0, 140),
        }));
      }
      setEditorSourceNote(
        `Attached "${parsed.fileName}" (${(parsed.htmlCode.length / 1024).toFixed(1)} KB). Click Live Preview or Save Chapter.`
      );
    } catch (err) {
      fail(err instanceof Error ? err.message : 'Could not read HTML file.');
    }
  };

  const handleOpenRowHtmlPreview = async (item: StudyMaterialDoc) => {
    setBusy(true);
    setErrorMsg(null);
    try {
      const snap = await getDoc(doc(db, 'study_material_html', item.id));
      if (!snap.exists()) {
        fail('HTML book code was not found for this chapter.');
        return;
      }
      const data = snap.data() as { htmlCode?: string };
      if (!data.htmlCode) {
        fail('HTML book code is empty.');
        return;
      }
      setPreviewModal({
        title: item.titleEn,
        isPremium: item.isPremium,
        code: data.htmlCode,
      });
    } catch {
      fail('Failed to load HTML book preview.');
    } finally {
      setBusy(false);
    }
  };

  const handleLoadStarterChapters = async () => {
    setBusy(true);
    setErrorMsg(null);
    try {
      const existing = new Set(materials.map((m) => materialKey(m.subject, m.chapterKey)));
      let added = 0;
      for (const ch of SYLLABUS_CHAPTERS) {
        const key = materialKey(ch.subject, ch.chapterKey);
        if (existing.has(key)) continue;
        const payload = sanitizePayload(chapterMaterialToPayload(ch));
        await addDoc(collection(db, 'study_materials'), {
          ...payload,
          createdBy: profile.email.slice(0, 160),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        added += 1;
      }
      if (added > 0) {
        await writeAudit(
          'LOAD_STARTER_STUDY_MATERIALS',
          'batch',
          `Loaded ${added} built-in NCERT chapters into Firestore`
        );
        await onMaterialsChanged();
        notify(`Loaded ${added} starter NCERT chapters. You can now edit or export them.`);
      } else {
        notify('All built-in NCERT starter chapters are already in Firestore.');
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'study_materials');
      fail('Failed to load starter chapters.');
    } finally {
      setBusy(false);
    }
  };

  const handleImportExcel = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setBusy(true);
    setErrorMsg(null);
    try {
      const rows = await parseStudyMaterialExcelFile(file);
      const existingMap = new Map<string, StudyMaterialDoc>();
      for (const m of materials) {
        existingMap.set(materialKey(m.subject, m.chapterKey), m);
      }

      let created = 0;
      let updated = 0;
      for (const row of rows) {
        const cleaned = sanitizePayload(row);
        const key = materialKey(cleaned.subject, cleaned.chapterKey);
        const match = existingMap.get(key);
        if (match) {
          await updateDoc(doc(db, 'study_materials', match.id), {
            ...cleaned,
            updatedAt: serverTimestamp(),
          });
          updated += 1;
        } else {
          await addDoc(collection(db, 'study_materials'), {
            ...cleaned,
            createdBy: profile.email.slice(0, 160),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          created += 1;
        }
      }
      await writeAudit(
        'IMPORT_STUDY_MATERIAL_EXCEL',
        file.name,
        `Imported ${file.name}: ${created} created, ${updated} updated`
      );
      await onMaterialsChanged();
      notify(`Excel import complete: ${created} created, ${updated} updated from "${file.name}".`);
    } catch (err) {
      fail(err instanceof Error ? err.message : 'Failed to import Excel file.');
    } finally {
      setBusy(false);
    }
  };

  const handleImportWord = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setBusy(true);
    setErrorMsg(null);
    try {
      const parsed = await parseStudyMaterialWordFile(file);
      openCreateModal(
        parsed,
        `Imported from "${file.name}". Review the auto-detected sections below and click Save Chapter.`
      );
    } catch (err) {
      fail(err instanceof Error ? err.message : 'Failed to read Word (.docx) file.');
    } finally {
      setBusy(false);
    }
  };

  const handleExportExcel = () => {
    const target = filtered.length > 0 ? filtered : materials;
    if (target.length === 0) {
      fail('No saved chapters to export. Click "Load Starter Chapters" or add a chapter first.');
      return;
    }
    exportStudyMaterialsToExcel(target);
    notify(`Exported ${target.length} chapters to Excel (.xlsx).`);
  };

  const handleExportWordAll = async () => {
    const target = filtered.length > 0 ? filtered : materials;
    if (target.length === 0) {
      fail('No saved chapters to export. Click "Load Starter Chapters" or add a chapter first.');
      return;
    }
    setBusy(true);
    try {
      await exportStudyMaterialsToWord(target);
      notify(`Exported ${target.length} chapters to Word (.docx).`);
    } catch {
      fail('Could not generate Word document.');
    } finally {
      setBusy(false);
    }
  };

  const handleExportWordSingle = async (item: StudyMaterialDoc) => {
    setBusy(true);
    try {
      const safeName = item.titleEn.replace(/[^a-z0-9]+/gi, '_').slice(0, 60) || 'chapter';
      await exportStudyMaterialsToWord([item], `${item.subject}_Ch${item.chapterNumber}_${safeName}.docx`);
      notify(`Exported "${item.titleEn}" to Word (.docx).`);
    } catch {
      fail('Could not export Word document.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
            Study Material Manager
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Add, edit, or delete trilingual NCERT chapters. Import & export via Excel (.xlsx) or Word (.docx). Changes sync immediately to students.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={handleLoadStarterChapters}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Load Starter Chapters
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => openCreateModal()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F172A] rounded-lg hover:bg-slate-800 disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            Add Chapter
          </button>
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">Saved Chapters</p>
          <p className="text-2xl font-bold text-[#0F172A] tabular-nums mt-1">{stats.total}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">Live for Students</p>
          <p className="text-2xl font-bold text-emerald-700 tabular-nums mt-1">{stats.active}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">Premium Chapters</p>
          <p className="text-2xl font-bold text-amber-700 tabular-nums mt-1">{stats.premium}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">HTML Books</p>
          <p className="text-2xl font-bold text-indigo-700 tabular-nums mt-1">{stats.htmlBooks}</p>
        </div>
      </div>

      {/* Excel, Word & HTML Book Import / Export Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide mr-1">
            Excel
          </span>
          <button
            type="button"
            onClick={() => {
              downloadStudyMaterialExcelTemplate();
              notify('Downloaded Excel study material template.');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100"
          >
            <Download className="w-3.5 h-3.5" />
            Template
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => excelInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 disabled:opacity-50"
          >
            <Upload className="w-3.5 h-3.5" />
            Import
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={handleExportExcel}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
            Export
          </button>
          <input
            ref={excelInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleImportExcel}
            className="hidden"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide mr-1">
            Word
          </span>
          <button
            type="button"
            disabled={busy}
            onClick={() => wordInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 disabled:opacity-50"
          >
            <Upload className="w-3.5 h-3.5" />
            Import
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={handleExportWordAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50"
          >
            <FileText className="w-3.5 h-3.5 text-blue-700" />
            Export
          </button>
          <input
            ref={wordInputRef}
            type="file"
            accept=".docx"
            onChange={handleImportWord}
            className="hidden"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide mr-1">
            HTML Book
          </span>
          <button
            type="button"
            disabled={busy}
            onClick={() => htmlQuickInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-800 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 disabled:opacity-50"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload .html
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              openCreateModal(
                { weightageNoteEn: 'Interactive HTML Book' },
                'Paste your HTML / CSS / JS book code below and choose Free or Premium student access.',
                'html'
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50"
          >
            <Code2 className="w-3.5 h-3.5 text-indigo-700" />
            Paste HTML Code
          </button>
          <input
            ref={htmlQuickInputRef}
            type="file"
            accept=".html,.htm"
            onChange={handleQuickUploadHtml}
            className="hidden"
          />
        </div>
      </div>

      {/* Feedback messages */}
      {statusMsg && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            {statusMsg}
          </span>
          <button type="button" onClick={() => setStatusMsg(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-rose-900 bg-rose-50 border border-rose-200 rounded-xl">
          <span>{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg(null)} className="text-rose-700 hover:text-rose-900">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chapter title (EN / MR / HI) or branch..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15"
          />
        </div>
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value as 'All' | SubjectName)}
          className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
        >
          <option value="All">All Subjects</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Biology">Biology</option>
        </select>
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value as 'All' | '11' | '12')}
          className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
        >
          <option value="All">All Classes</option>
          <option value="11">Class 11</option>
          <option value="12">Class 12</option>
        </select>
      </div>

      {/* Chapters Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-800">
              {materials.length === 0
                ? 'No custom study material saved in Firestore yet.'
                : 'No chapters match your search or filters.'}
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {materials.length === 0
                ? 'Students currently see the built-in NCERT chapters. Click "Load Starter Chapters" to copy them here for editing, or import Excel / Word files.'
                : 'Try clearing the search box or switching Subject/Class filters.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  <th className="py-3 px-4">Subject / Class</th>
                  <th className="py-3 px-4">Chapter Title</th>
                  <th className="py-3 px-4">Access & Status</th>
                  <th className="py-3 px-4">Updated</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 align-top">
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-600">
                      <div className="font-semibold text-[#0F172A]">{item.subject}</div>
                      <div className="tabular-nums mt-0.5">
                        Class {item.classLevel} · Ch. {item.chapterNumber}
                      </div>
                      {item.subBranch && (
                        <div className="text-slate-400 mt-0.5">{item.subBranch}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 min-w-[240px]">
                      <div className="font-semibold text-[#0F172A]">
                        {item.titleEn}
                        {item.hasHtmlBook && (
                          <span className="ml-2 text-xs font-semibold text-indigo-700">
                            · HTML Book
                          </span>
                        )}
                      </div>
                      {(item.titleMr || item.titleHi) && (
                        <div className="text-xs text-slate-500 mt-0.5">
                          {[item.titleMr, item.titleHi].filter(Boolean).join(' · ')}
                        </div>
                      )}
                      {item.weightageNoteEn && (
                        <div className="text-xs text-slate-400 mt-0.5">{item.weightageNoteEn}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={
                            item.isActive
                              ? 'font-semibold text-emerald-700'
                              : 'font-semibold text-slate-400'
                          }
                        >
                          {item.isActive ? 'Active' : 'Hidden'}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span
                          className={
                            item.isPremium
                              ? 'font-semibold text-amber-700'
                              : 'font-medium text-slate-600'
                          }
                        >
                          {item.isPremium ? 'Premium' : 'Free'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-500 tabular-nums">
                      {formatFirestoreDate(item.updatedAt || item.createdAt)}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-right">
                      {confirmDeleteId === item.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleDeleteChapter(item)}
                            className="px-2.5 py-1 text-xs font-semibold text-white bg-rose-600 rounded-md hover:bg-rose-700"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1 text-xs font-medium text-slate-600 bg-slate-100 rounded-md hover:bg-slate-200"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1">
                          {item.hasHtmlBook && (
                            <button
                              type="button"
                              disabled={busy}
                              title="Preview HTML Book"
                              onClick={() => handleOpenRowHtmlPreview(item)}
                              className="p-1.5 text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50 rounded-md"
                            >
                              <Code2 className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={busy}
                            title={item.isActive ? 'Hide from students' : 'Publish to students'}
                            onClick={() => handleToggleField(item, 'isActive')}
                            className="p-1.5 text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 rounded-md"
                          >
                            {item.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            title={item.isPremium ? 'Make Free' : 'Make Premium'}
                            onClick={() => handleToggleField(item, 'isPremium')}
                            className="p-1.5 text-slate-600 hover:text-amber-700 hover:bg-amber-50 rounded-md"
                          >
                            {item.isPremium ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            title="Export chapter as Word (.docx)"
                            onClick={() => handleExportWordSingle(item)}
                            className="p-1.5 text-slate-600 hover:text-blue-700 hover:bg-blue-50 rounded-md"
                          >
                            <FileText className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            title="Edit chapter"
                            onClick={() => openEditModal(item)}
                            className="p-1.5 text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 rounded-md"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            title="Delete chapter"
                            onClick={() => setConfirmDeleteId(item.id)}
                            className="p-1.5 text-slate-500 hover:text-rose-700 hover:bg-rose-50 rounded-md"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  {editingId ? 'Edit Study Material Chapter' : 'Add Study Material Chapter'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Use <code className="px-1 bg-slate-100 rounded">## Heading</code> in Detailed Notes to create titled sections.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="p-1.5 text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveChapter} className="overflow-y-auto p-6 space-y-5 flex-1">
              {editorSourceNote && (
                <div className="px-4 py-2.5 text-xs font-medium text-blue-900 bg-blue-50 border border-blue-200 rounded-lg">
                  {editorSourceNote}
                </div>
              )}

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value as SubjectName })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Class</label>
                  <select
                    value={form.classLevel}
                    onChange={(e) => setForm({ ...form, classLevel: e.target.value as '11' | '12' })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Chapter No.</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={form.chapterNumber}
                    onChange={(e) => setForm({ ...form, chapterNumber: Number(e.target.value) || 1 })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Sub-Branch / Unit</label>
                  <input
                    type="text"
                    value={form.subBranch || ''}
                    onChange={(e) => setForm({ ...form, subBranch: e.target.value })}
                    placeholder="e.g. Botany / Organic"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Chapter Key (links practice MCQs)
                  </label>
                  <input
                    type="text"
                    value={form.chapterKey}
                    onChange={(e) => setForm({ ...form, chapterKey: e.target.value })}
                    placeholder="Leave blank to match English title"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    NEET Weightage Note
                  </label>
                  <input
                    type="text"
                    value={form.weightageNoteEn || ''}
                    onChange={(e) => setForm({ ...form, weightageNoteEn: e.target.value })}
                    placeholder="e.g. High Yield · 3–4 Questions / year"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Student Access Selector (Free vs Premium) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, isPremium: false })}
                  className={`text-left p-3 rounded-xl border transition-colors ${
                    !form.isPremium
                      ? 'border-emerald-600 bg-emerald-50/70'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                    <Unlock className="w-4 h-4 text-emerald-700" />
                    Free — All Approved Students
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1">
                    Open to both Free and Premium students immediately.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, isPremium: true })}
                  className={`text-left p-3 rounded-xl border transition-colors ${
                    form.isPremium
                      ? 'border-amber-600 bg-amber-50/70'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                    <Lock className="w-4 h-4 text-amber-700" />
                    Premium — Paid Students Only
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1">
                    Locked for Free students (enforced by server rules). Only Premium members can open it.
                  </p>
                </button>
              </div>

              {/* Language & HTML Book Tabs */}
              <div className="border-t border-slate-200 pt-4">
                <div className="flex items-center gap-2 border-b border-slate-200 mb-4 overflow-x-auto">
                  {(
                    [
                      { id: 'en', label: 'English (Title required)' },
                      { id: 'mr', label: 'मराठी (Marathi)' },
                      { id: 'hi', label: 'हिन्दी (Hindi)' },
                      {
                        id: 'html',
                        label: htmlCode.trim() ? 'HTML Book App (Attached)' : 'HTML Book App (.html)',
                      },
                    ] as const
                  ).map((tItem) => (
                    <button
                      key={tItem.id}
                      type="button"
                      onClick={() => setLangTab(tItem.id)}
                      className={`px-3 py-2 text-xs font-semibold border-b-2 -mb-px whitespace-nowrap transition-colors ${
                        langTab === tItem.id
                          ? tItem.id === 'html'
                            ? 'border-indigo-700 text-indigo-800'
                            : 'border-[#0F172A] text-[#0F172A]'
                          : 'border-transparent text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {tItem.label}
                    </button>
                  ))}
                </div>

                {langTab === 'en' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Title (English) *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.titleEn}
                        onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                        placeholder="e.g. Current Electricity"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Introduction (English)
                      </label>
                      <textarea
                        rows={3}
                        value={form.introductionEn}
                        onChange={(e) => setForm({ ...form, introductionEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Detailed Notes (English — supports ## Section Heading)
                      </label>
                      <textarea
                        rows={7}
                        value={form.detailedNotesEn}
                        onChange={(e) => setForm({ ...form, detailedNotesEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Quick Revision Points (English — one bullet per line)
                      </label>
                      <textarea
                        rows={3}
                        value={form.quickRevisionEn || ''}
                        onChange={(e) => setForm({ ...form, quickRevisionEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>
                )}

                {langTab === 'mr' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        शीर्षक (Marathi)
                      </label>
                      <input
                        type="text"
                        value={form.titleMr || ''}
                        onChange={(e) => setForm({ ...form, titleMr: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        प्रस्तावना (Marathi)
                      </label>
                      <textarea
                        rows={3}
                        value={form.introductionMr || ''}
                        onChange={(e) => setForm({ ...form, introductionMr: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        सविस्तर नोट्स (Marathi — ## विभाग शीर्षक वापरा)
                      </label>
                      <textarea
                        rows={7}
                        value={form.detailedNotesMr || ''}
                        onChange={(e) => setForm({ ...form, detailedNotesMr: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        जलद उजळणी मुद्दे (Marathi — प्रत्येक ओळीत एक मुद्दा)
                      </label>
                      <textarea
                        rows={3}
                        value={form.quickRevisionMr || ''}
                        onChange={(e) => setForm({ ...form, quickRevisionMr: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>
                )}

                {langTab === 'hi' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        शीर्षक (Hindi)
                      </label>
                      <input
                        type="text"
                        value={form.titleHi || ''}
                        onChange={(e) => setForm({ ...form, titleHi: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        परिचय (Hindi)
                      </label>
                      <textarea
                        rows={3}
                        value={form.introductionHi || ''}
                        onChange={(e) => setForm({ ...form, introductionHi: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        विस्तृत नोट्स (Hindi — ## अनुभाग शीर्षक)
                      </label>
                      <textarea
                        rows={7}
                        value={form.detailedNotesHi || ''}
                        onChange={(e) => setForm({ ...form, detailedNotesHi: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        त्वरित पुनरावृत्ति (Hindi — प्रति पंक्ति एक बिंदु)
                      </label>
                      <textarea
                        rows={3}
                        value={form.quickRevisionHi || ''}
                        onChange={(e) => setForm({ ...form, quickRevisionHi: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>
                )}

                {langTab === 'html' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Chapter / Book Title (English) *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.titleEn}
                        onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                        placeholder="e.g. Human Physiology Interactive Book"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => htmlModalInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-800 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          Upload .html File
                        </button>
                        {htmlCode.trim() && (
                          <>
                            <button
                              type="button"
                              onClick={() => setShowEditorHtmlPreview((v) => !v)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                              {showEditorHtmlPreview ? 'Hide Preview' : 'Live Preview'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                downloadHtmlBookFile(
                                  htmlCode,
                                  htmlFileName || `${form.titleEn || 'study_book'}.html`
                                )
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                            >
                              <Download className="w-3.5 h-3.5" />
                              Download .html
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setHtmlCode('');
                                setHtmlFileName('');
                                setShowEditorHtmlPreview(false);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Remove
                            </button>
                          </>
                        )}
                        <input
                          ref={htmlModalInputRef}
                          type="file"
                          accept=".html,.htm"
                          onChange={handleModalUploadHtml}
                          className="hidden"
                        />
                      </div>
                      <span
                        className={`text-xs tabular-nums font-medium ${
                          htmlCode.length > MAX_HTML_BOOK_CHARS
                            ? 'text-rose-700 font-bold'
                            : 'text-slate-500'
                        }`}
                      >
                        {(htmlCode.length / 1024).toFixed(1)} KB / 750 KB
                      </span>
                    </div>

                    {loadingHtml ? (
                      <div className="p-6 text-center text-xs text-slate-500 border border-dashed border-slate-300 rounded-lg">
                        Loading saved HTML book code...
                      </div>
                    ) : showEditorHtmlPreview && htmlCode.trim() ? (
                      <div className="border border-slate-300 rounded-xl overflow-hidden bg-white">
                        <div className="px-3 py-1.5 bg-slate-100 border-b border-slate-200 text-[11px] font-semibold text-slate-600 flex items-center justify-between">
                          <span>Sandboxed Student Preview ({form.isPremium ? 'Premium' : 'Free'})</span>
                          <span>{htmlFileName || 'inline.html'}</span>
                        </div>
                        <iframe
                          title="HTML Book Live Preview"
                          srcDoc={prepareSandboxedHtml(htmlCode)}
                          sandbox="allow-scripts allow-forms allow-popups allow-modals"
                          referrerPolicy="no-referrer"
                          className="w-full h-[380px] bg-white border-0"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          HTML Book / Interactive App Code (complete HTML with CSS &amp; JS)
                        </label>
                        <textarea
                          rows={12}
                          value={htmlCode}
                          onChange={(e) => setHtmlCode(e.target.value)}
                          placeholder="<!DOCTYPE html>&#10;<html>&#10;  <head><style>body{font-family:sans-serif;padding:24px}</style></head>&#10;  <body><h1>Interactive NEET Chapter</h1>...</body>&#10;</html>"
                          spellCheck={false}
                          className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                        <p className="text-[11px] text-slate-500 mt-1">
                          Runs safely inside an isolated sandbox frame for students. Only authorized {form.isPremium ? 'Premium' : 'Approved'} students can open this book.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Topics, Formulas, Definitions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-t border-slate-200 pt-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Key Topics (1 per line)
                  </label>
                  <textarea
                    rows={4}
                    value={form.topicsText || ''}
                    onChange={(e) => setForm({ ...form, topicsText: e.target.value })}
                    placeholder="Ohm's Law&#10;Kirchhoff's Rules"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Formulas (Label | Expr | Unit)
                  </label>
                  <textarea
                    rows={4}
                    value={form.formulasText || ''}
                    onChange={(e) => setForm({ ...form, formulasText: e.target.value })}
                    placeholder="Ohm's Law | V = IR | Volt"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Definitions (Term | Meaning)
                  </label>
                  <textarea
                    rows={4}
                    value={form.definitionsText || ''}
                    onChange={(e) => setForm({ ...form, definitionsText: e.target.value })}
                    placeholder="Drift Velocity | Average velocity of electrons"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Flags */}
              <div className="flex flex-wrap items-center gap-6 border-t border-slate-200 pt-4">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="rounded border-slate-300"
                  />
                  Published (visible to students)
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isPremium}
                    onChange={(e) => setForm({ ...form, isPremium: e.target.checked })}
                    className="rounded border-slate-300"
                  />
                  Premium members only
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] rounded-lg hover:bg-slate-800 disabled:opacity-50"
                >
                  {busy ? 'Saving...' : editingId ? 'Update Chapter' : 'Save Chapter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Fullscreen Admin HTML Book Preview Modal */}
      {previewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-[1px] flex flex-col p-3 sm:p-5">
          <div className="bg-white rounded-2xl border border-slate-200 flex-1 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#0F172A] truncate">
                  {previewModal.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Admin Sandboxed Preview · {previewModal.isPremium ? 'Premium Students Only' : 'Free (All Students)'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewModal(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
                Close
              </button>
            </div>
            <iframe
              title={`Preview: ${previewModal.title}`}
              srcDoc={prepareSandboxedHtml(previewModal.code)}
              sandbox="allow-scripts allow-forms allow-popups allow-modals"
              referrerPolicy="no-referrer"
              className="w-full flex-1 bg-white border-0"
            />
          </div>
        </div>
      )}
    </div>
  );
};
