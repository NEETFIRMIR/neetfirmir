import React, { useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  Archive,
  Database,
  Download,
  Edit3,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { STARTER_QUESTIONS } from '../../data/starterQuestions';
import { db, handleFirestoreError } from '../../lib/firebase';
import {
  OperationType,
  type CorrectOption,
  type DifficultyLevel,
  type ImportBatch,
  type Question,
  type QuestionSource,
  type QuestionType,
  type SubjectName,
  type UserProfile,
} from '../../types';
import { exportQuestionsToExcel } from '../../utils/excelImport';
import { AdminExcelImportView } from './AdminExcelImportView';

interface Props {
  profile: UserProfile;
  questions: Question[];
  importBatches?: ImportBatch[];
  importantOnlyMode?: boolean;
  onQuestionsChanged: () => Promise<void>;
}

interface QuestionFormState {
  questionCode: string;
  subject: SubjectName;
  subBranch: string;
  classLevel: '11' | '12';
  chapter: string;
  topic: string;
  questionEn: string;
  questionMr: string;
  questionHi: string;
  optionAEn: string;
  optionBEn: string;
  optionCEn: string;
  optionDEn: string;
  optionAMr: string;
  optionBMr: string;
  optionCMr: string;
  optionDMr: string;
  optionAHi: string;
  optionBHi: string;
  optionCHi: string;
  optionDHi: string;
  correctAnswer: CorrectOption;
  explanationEn: string;
  explanationMr: string;
  explanationHi: string;
  difficulty: DifficultyLevel;
  questionType: QuestionType;
  source: QuestionSource;
  isImportant: boolean;
  isActive: boolean;
  imageUrl: string;
}

function emptyForm(): QuestionFormState {
  return {
    questionCode: `PHY-12-${String(Date.now()).slice(-4)}`,
    subject: 'Physics',
    subBranch: '',
    classLevel: '12',
    chapter: '',
    topic: '',
    questionEn: '',
    questionMr: '',
    questionHi: '',
    optionAEn: '',
    optionBEn: '',
    optionCEn: '',
    optionDEn: '',
    optionAMr: '',
    optionBMr: '',
    optionCMr: '',
    optionDMr: '',
    optionAHi: '',
    optionBHi: '',
    optionCHi: '',
    optionDHi: '',
    correctAnswer: 'A',
    explanationEn: '',
    explanationMr: '',
    explanationHi: '',
    difficulty: 'Medium',
    questionType: 'MCQ',
    source: 'NCERT',
    isImportant: false,
    isActive: true,
    imageUrl: '',
  };
}

function isSafeHttpUrl(url: string): boolean {
  if (!url.trim()) return true;
  try {
    const u = new URL(url.trim());
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export const AdminQuestionBankView: React.FC<Props> = ({
  profile,
  questions,
  importBatches = [],
  importantOnlyMode = false,
  onQuestionsChanged,
}) => {
  const isSuperAdmin = profile.role === 'super_admin';
  const [showImportPanel, setShowImportPanel] = useState(false);

  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<'All' | SubjectName>('All');
  const [classFilter, setClassFilter] = useState<'All' | '11' | '12'>('All');
  const [diffFilter, setDiffFilter] = useState<'All' | DifficultyLevel>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | QuestionType>('All');
  const [sourceFilter, setSourceFilter] = useState<'All' | QuestionSource>('All');
  const [importantFilter, setImportantFilter] = useState<'all' | 'important' | 'regular'>(
    importantOnlyMode ? 'important' : 'all'
  );
  const [statusFilter, setStatusFilter] = useState<'active' | 'inactive' | 'archived' | 'all'>('active');

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<Question | null>(null);
  const [form, setForm] = useState<QuestionFormState>(emptyForm);
  const [formError, setFormError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return questions.filter((item) => {
      if (importantOnlyMode && !item.isImportant) return false;
      if (!importantOnlyMode && importantFilter === 'important' && !item.isImportant) return false;
      if (!importantOnlyMode && importantFilter === 'regular' && item.isImportant) return false;
      if (subjectFilter !== 'All' && item.subject !== subjectFilter) return false;
      if (classFilter !== 'All' && item.classLevel !== classFilter) return false;
      if (diffFilter !== 'All' && item.difficulty !== diffFilter) return false;
      if (typeFilter !== 'All' && item.questionType !== typeFilter) return false;
      if (sourceFilter !== 'All' && item.source !== sourceFilter) return false;
      if (statusFilter === 'active' && (!item.isActive || item.isArchived)) return false;
      if (statusFilter === 'inactive' && (item.isActive || item.isArchived)) return false;
      if (statusFilter === 'archived' && !item.isArchived) return false;
      if (q) {
        const hay = `${item.questionCode} ${item.chapter} ${item.topic} ${item.questionEn} ${item.questionMr || ''} ${item.questionHi || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    questions,
    search,
    subjectFilter,
    classFilter,
    diffFilter,
    typeFilter,
    sourceFilter,
    importantFilter,
    importantOnlyMode,
    statusFilter,
  ]);

  const logAudit = async (action: string, targetId: string, details: string) => {
    await addDoc(collection(db, 'audit_logs'), {
      actorUid: profile.uid,
      actorEmail: profile.email.slice(0, 160),
      action: action.slice(0, 80),
      targetType: 'question',
      targetId: targetId.slice(0, 128),
      details: details.slice(0, 600),
      createdAt: serverTimestamp(),
    });
  };

  const handleSeedStarterQuestions = async () => {
    if (busy) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      const existingCodes = new Set(questions.map((q) => q.questionCode.trim().toLowerCase()));
      const toInsert = STARTER_QUESTIONS.filter(
        (q) => !existingCodes.has(q.questionCode.trim().toLowerCase())
      );
      if (toInsert.length === 0) {
        setStatusMsg('All starter NEET-UG questions are already in the question bank.');
        return;
      }
      const batch = writeBatch(db);
      for (const seed of toInsert) {
        const ref = doc(collection(db, 'questions'));
        const payload: Record<string, unknown> = {
          questionCode: seed.questionCode,
          subject: seed.subject,
          classLevel: seed.classLevel,
          chapter: seed.chapter,
          topic: seed.topic,
          questionEn: seed.questionEn,
          questionMr: seed.questionMr || '',
          questionHi: seed.questionHi || '',
          optionAEn: seed.optionAEn,
          optionBEn: seed.optionBEn,
          optionCEn: seed.optionCEn,
          optionDEn: seed.optionDEn,
          optionAMr: seed.optionAMr || '',
          optionBMr: seed.optionBMr || '',
          optionCMr: seed.optionCMr || '',
          optionDMr: seed.optionDMr || '',
          optionAHi: seed.optionAHi || '',
          optionBHi: seed.optionBHi || '',
          optionCHi: seed.optionCHi || '',
          optionDHi: seed.optionDHi || '',
          correctAnswer: seed.correctAnswer,
          explanationEn: seed.explanationEn,
          explanationMr: seed.explanationMr || '',
          explanationHi: seed.explanationHi || '',
          difficulty: seed.difficulty,
          questionType: seed.questionType,
          isImportant: seed.isImportant,
          isActive: seed.isActive,
          isArchived: false,
          source: seed.source,
          createdBy: profile.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (seed.subBranch) payload.subBranch = seed.subBranch.slice(0, 48);
        batch.set(ref, payload);
      }
      await batch.commit();
      await logAudit('SEED_STARTER_QUESTIONS', 'bulk', `Added ${toInsert.length} starter multilingual NEET questions.`);
      setStatusMsg(`Added ${toInsert.length} starter multilingual NEET questions.`);
      await onQuestionsChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'questions');
    } finally {
      setBusy(false);
    }
  };

  const openAddModal = () => {
    setEditingDoc(null);
    setForm({ ...emptyForm(), isImportant: importantOnlyMode });
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (q: Question) => {
    setEditingDoc(q);
    setForm({
      questionCode: q.questionCode,
      subject: q.subject,
      subBranch: q.subBranch || '',
      classLevel: q.classLevel,
      chapter: q.chapter,
      topic: q.topic,
      questionEn: q.questionEn,
      questionMr: q.questionMr || '',
      questionHi: q.questionHi || '',
      optionAEn: q.optionAEn,
      optionBEn: q.optionBEn,
      optionCEn: q.optionCEn,
      optionDEn: q.optionDEn,
      optionAMr: q.optionAMr || '',
      optionBMr: q.optionBMr || '',
      optionCMr: q.optionCMr || '',
      optionDMr: q.optionDMr || '',
      optionAHi: q.optionAHi || '',
      optionBHi: q.optionBHi || '',
      optionCHi: q.optionCHi || '',
      optionDHi: q.optionDHi || '',
      correctAnswer: q.correctAnswer,
      explanationEn: q.explanationEn,
      explanationMr: q.explanationMr || '',
      explanationHi: q.explanationHi || '',
      difficulty: q.difficulty,
      questionType: q.questionType,
      source: q.source,
      isImportant: q.isImportant,
      isActive: q.isActive,
      imageUrl: q.imageUrl || '',
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (form.questionEn.trim().length < 3) {
      setFormError('English question text must be at least 3 characters.');
      return;
    }
    if (!isSafeHttpUrl(form.imageUrl)) {
      setFormError('Image URL must start with http:// or https://.');
      return;
    }

    setBusy(true);
    try {
      const base: Record<string, unknown> = {
        questionCode: form.questionCode.trim().slice(0, 48),
        subject: form.subject,
        subBranch: form.subBranch.trim().slice(0, 48),
        classLevel: form.classLevel,
        chapter: form.chapter.trim().slice(0, 140),
        topic: form.topic.trim().slice(0, 140),
        questionEn: form.questionEn.trim().slice(0, 2000),
        questionMr: form.questionMr.trim().slice(0, 2000),
        questionHi: form.questionHi.trim().slice(0, 2000),
        optionAEn: form.optionAEn.trim().slice(0, 600),
        optionBEn: form.optionBEn.trim().slice(0, 600),
        optionCEn: form.optionCEn.trim().slice(0, 600),
        optionDEn: form.optionDEn.trim().slice(0, 600),
        optionAMr: form.optionAMr.trim().slice(0, 600),
        optionBMr: form.optionBMr.trim().slice(0, 600),
        optionCMr: form.optionCMr.trim().slice(0, 600),
        optionDMr: form.optionDMr.trim().slice(0, 600),
        optionAHi: form.optionAHi.trim().slice(0, 600),
        optionBHi: form.optionBHi.trim().slice(0, 600),
        optionCHi: form.optionCHi.trim().slice(0, 600),
        optionDHi: form.optionDHi.trim().slice(0, 600),
        correctAnswer: form.correctAnswer,
        explanationEn: form.explanationEn.trim().slice(0, 3000),
        explanationMr: form.explanationMr.trim().slice(0, 3000),
        explanationHi: form.explanationHi.trim().slice(0, 3000),
        difficulty: form.difficulty,
        questionType: form.questionType,
        isImportant: form.isImportant,
        isActive: form.isActive,
        isArchived: editingDoc ? editingDoc.isArchived : false,
        source: form.source,
        imageUrl: form.imageUrl.trim().slice(0, 500),
        updatedAt: serverTimestamp(),
      };

      if (editingDoc) {
        await updateDoc(doc(db, 'questions', editingDoc.id), base);
        await logAudit('UPDATE_QUESTION', editingDoc.id, `Updated ${form.questionCode}`);
        setStatusMsg(`Updated question ${form.questionCode}.`);
      } else {
        const ref = await addDoc(collection(db, 'questions'), {
          ...base,
          createdBy: profile.uid,
          createdAt: serverTimestamp(),
        });
        await logAudit('CREATE_QUESTION', ref.id, `Created ${form.questionCode}`);
        setStatusMsg(`Added question ${form.questionCode}.`);
      }

      setModalOpen(false);
      await onQuestionsChanged();
    } catch (err) {
      handleFirestoreError(err, editingDoc ? OperationType.UPDATE : OperationType.CREATE, 'questions');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleField = async (
    q: Question,
    patch: Partial<Pick<Question, 'isImportant' | 'isActive' | 'isArchived'>>,
    auditAction: string
  ) => {
    setBusy(true);
    try {
      await updateDoc(doc(db, 'questions', q.id), {
        ...patch,
        updatedAt: serverTimestamp(),
      });
      await logAudit(auditAction, q.id, `${q.questionCode}: ${JSON.stringify(patch)}`);
      await onQuestionsChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `questions/${q.id}`);
    } finally {
      setBusy(false);
    }
  };

  const handlePermanentDelete = async (q: Question) => {
    if (!isSuperAdmin) return;
    setBusy(true);
    try {
      await deleteDoc(doc(db, 'questions', q.id));
      await logAudit('DELETE_QUESTION_PERMANENT', q.id, `Permanently deleted ${q.questionCode}`);
      setConfirmDeleteId(null);
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(q.id);
        return next;
      });
      await onQuestionsChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `questions/${q.id}`);
    } finally {
      setBusy(false);
    }
  };

  const handleBulkUpdate = async (
    patch: Partial<Pick<Question, 'isImportant' | 'isActive' | 'isArchived'>>,
    label: string
  ) => {
    const ids = Array.from(selectedIds);
    if (ids.length === 0 || busy) return;
    setBusy(true);
    try {
      const batch = writeBatch(db);
      for (const id of ids) {
        batch.update(doc(db, 'questions', id), { ...patch, updatedAt: serverTimestamp() });
      }
      await batch.commit();
      await logAudit('BULK_UPDATE_QUESTIONS', 'bulk', `${label} applied to ${ids.length} questions.`);
      setStatusMsg(`${label} applied to ${ids.length} questions.`);
      setSelectedIds(new Set());
      await onQuestionsChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, 'questions');
    } finally {
      setBusy(false);
    }
  };

  const handleBulkPermanentDelete = async () => {
    if (!isSuperAdmin || selectedIds.size === 0 || busy) return;
    const ids = Array.from(selectedIds);
    setBusy(true);
    try {
      const batch = writeBatch(db);
      for (const id of ids) {
        batch.delete(doc(db, 'questions', id));
      }
      await batch.commit();
      await logAudit('BULK_DELETE_QUESTIONS', 'bulk', `Permanently deleted ${ids.length} questions.`);
      setStatusMsg(`Permanently deleted ${ids.length} questions.`);
      setSelectedIds(new Set());
      setConfirmBulkDelete(false);
      await onQuestionsChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, 'questions');
    } finally {
      setBusy(false);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filtered.length && filtered.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((q) => q.id)));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {importantOnlyMode ? 'Official Important Questions' : 'Question Bank Management'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            Showing {filtered.length} of {questions.length} total questions ·{' '}
            {questions.filter((q) => q.isImportant && !q.isArchived).length} marked IMPORTANT
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={handleSeedStarterQuestions}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 cursor-pointer whitespace-nowrap disabled:opacity-50"
          >
            <Database className="w-3.5 h-3.5" />
            <span>Load Starter Questions</span>
          </button>
          <button
            type="button"
            onClick={() => setShowImportPanel((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap transition-colors ${
              showImportPanel
                ? 'bg-emerald-700 text-white'
                : 'bg-[#059669] text-white hover:bg-[#047857]'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{showImportPanel ? 'Close Excel Import' : 'Import Excel'}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              exportQuestionsToExcel(
                filtered,
                importantOnlyMode ? 'NEET_Important_Questions.xlsx' : 'NEET_Question_Bank.xlsx'
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Excel</span>
          </button>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F172A] text-white hover:bg-[#16243B] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Question</span>
          </button>
        </div>
      </div>

      {showImportPanel && (
        <div className="rounded-2xl border-2 border-emerald-600/30 bg-emerald-50/30 p-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs font-semibold text-emerald-900">
              Quick Excel / CSV Question Import (Easy 12-Col or Full Trilingual Template)
            </p>
            <button
              type="button"
              onClick={() => setShowImportPanel(false)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Hide</span>
            </button>
          </div>
          <AdminExcelImportView
            profile={profile}
            existingQuestions={questions}
            importBatches={importBatches}
            onImportComplete={async () => {
              await onQuestionsChanged();
              setStatusMsg('Excel questions imported and question bank refreshed.');
            }}
          />
        </div>
      )}

      {statusMsg && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5 text-xs font-medium text-emerald-800 flex items-center justify-between">
          <span>{statusMsg}</span>
          <button type="button" onClick={() => setStatusMsg(null)} className="text-emerald-700 cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
        <div className="sm:col-span-2 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, chapter, topic, question..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
        </div>
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value as 'All' | SubjectName)}
          className="px-2.5 py-2 text-xs border border-slate-300 rounded-lg bg-white"
        >
          <option value="All">All Subjects</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Biology">Biology</option>
        </select>
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value as 'All' | '11' | '12')}
          className="px-2.5 py-2 text-xs border border-slate-300 rounded-lg bg-white"
        >
          <option value="All">All Classes</option>
          <option value="11">Class 11</option>
          <option value="12">Class 12</option>
        </select>
        <select
          value={diffFilter}
          onChange={(e) => setDiffFilter(e.target.value as 'All' | DifficultyLevel)}
          className="px-2.5 py-2 text-xs border border-slate-300 rounded-lg bg-white"
        >
          <option value="All">All Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value as 'All' | QuestionSource)}
          className="px-2.5 py-2 text-xs border border-slate-300 rounded-lg bg-white"
        >
          <option value="All">All Sources</option>
          <option value="NCERT">NCERT</option>
          <option value="Additional">Additional</option>
          <option value="Verified PYQ">Verified PYQ</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'active' | 'inactive' | 'archived' | 'all')}
          className="px-2.5 py-2 text-xs border border-slate-300 rounded-lg bg-white"
        >
          <option value="active">Active Only</option>
          <option value="inactive">Inactive</option>
          <option value="archived">Archived</option>
          <option value="all">All Status</option>
        </select>

        {!importantOnlyMode && (
          <div className="sm:col-span-2 lg:col-span-7 flex flex-wrap items-center gap-2 pt-1">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'All' | QuestionType)}
              className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
            >
              <option value="All">All Types</option>
              <option value="MCQ">MCQ</option>
              <option value="Numerical">Numerical</option>
              <option value="Assertion-Reason">Assertion-Reason</option>
            </select>
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg">
              {(['all', 'important', 'regular'] as const).map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setImportantFilter(val)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize cursor-pointer ${
                    importantFilter === val
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {val === 'important' ? 'Important Only' : val}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedIds.size > 0 && (
        <div className="bg-[#0F172A] text-white rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold tabular-nums">{selectedIds.size} selected</span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => handleBulkUpdate({ isImportant: true }, 'Marked IMPORTANT')}
              className="px-2.5 py-1.5 text-xs rounded-md bg-amber-600 hover:bg-amber-700 cursor-pointer"
            >
              Mark Important
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => handleBulkUpdate({ isImportant: false }, 'Removed IMPORTANT')}
              className="px-2.5 py-1.5 text-xs rounded-md bg-slate-700 hover:bg-slate-600 cursor-pointer"
            >
              Remove Important
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => handleBulkUpdate({ isActive: true, isArchived: false }, 'Activated')}
              className="px-2.5 py-1.5 text-xs rounded-md bg-emerald-600 hover:bg-emerald-700 cursor-pointer"
            >
              Activate
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => handleBulkUpdate({ isActive: false }, 'Deactivated')}
              className="px-2.5 py-1.5 text-xs rounded-md bg-slate-700 hover:bg-slate-600 cursor-pointer"
            >
              Deactivate
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => handleBulkUpdate({ isArchived: true, isActive: false }, 'Archived')}
              className="px-2.5 py-1.5 text-xs rounded-md bg-slate-700 hover:bg-slate-600 cursor-pointer"
            >
              Archive
            </button>
            <button
              type="button"
              onClick={() =>
                exportQuestionsToExcel(
                  questions.filter((q) => selectedIds.has(q.id)),
                  'NEET_Selected_Questions.xlsx'
                )
              }
              className="px-2.5 py-1.5 text-xs rounded-md bg-slate-700 hover:bg-slate-600 cursor-pointer"
            >
              Export Selected
            </button>
            {isSuperAdmin && !confirmBulkDelete && (
              <button
                type="button"
                onClick={() => setConfirmBulkDelete(true)}
                className="px-2.5 py-1.5 text-xs rounded-md bg-rose-700 hover:bg-rose-800 cursor-pointer"
              >
                Delete Permanently
              </button>
            )}
            {isSuperAdmin && confirmBulkDelete && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleBulkPermanentDelete}
                  className="px-2.5 py-1.5 text-xs font-semibold rounded-md bg-rose-600 hover:bg-rose-700 cursor-pointer"
                >
                  Confirm Delete ({selectedIds.size})
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmBulkDelete(false)}
                  className="px-2 py-1.5 text-xs rounded-md bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm text-slate-600">No questions match your current filters.</p>
            {questions.length === 0 && (
              <button
                type="button"
                disabled={busy}
                onClick={handleSeedStarterQuestions}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
              >
                Load Starter Multilingual NEET Questions
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="p-3 w-8">
                    <input
                      type="checkbox"
                      checked={selectedIds.size === filtered.length && filtered.length > 0}
                      onChange={toggleSelectAll}
                      aria-label="Select all"
                    />
                  </th>
                  <th className="p-3 font-medium">Code & Meta</th>
                  <th className="p-3 font-medium">Chapter / Topic</th>
                  <th className="p-3 font-medium">Question (EN / MR / HI)</th>
                  <th className="p-3 font-medium">Key</th>
                  <th className="p-3 font-medium">Status</th>
                  <th className="p-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((q) => (
                  <tr key={q.id} className="hover:bg-slate-50/70 align-top">
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.has(q.id)}
                        onChange={() => toggleSelectOne(q.id)}
                        aria-label={`Select ${q.questionCode}`}
                      />
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <p className="font-mono font-semibold text-slate-900">{q.questionCode}</p>
                      <p className="text-slate-500 mt-0.5">
                        {q.subject} · Cl. {q.classLevel}
                      </p>
                      <p className="text-slate-500">
                        {q.difficulty} · {q.source}
                      </p>
                    </td>
                    <td className="p-3 max-w-[180px]">
                      <p className="font-medium text-slate-900">{q.chapter}</p>
                      <p className="text-slate-500 mt-0.5">{q.topic}</p>
                    </td>
                    <td className="p-3 max-w-[360px]">
                      <p className="text-slate-900 line-clamp-2">{q.questionEn}</p>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {q.questionMr ? 'MR ✓' : 'MR —'} · {q.questionHi ? 'HI ✓' : 'HI —'} · {q.questionType}
                        {q.isImportant && (
                          <span className="text-amber-700 font-semibold"> · IMPORTANT</span>
                        )}
                      </p>
                    </td>
                    <td className="p-3 font-mono font-bold text-emerald-700">{q.correctAnswer}</td>
                    <td className="p-3 whitespace-nowrap">
                      {q.isArchived ? (
                        <span className="text-slate-500 font-medium">Archived</span>
                      ) : q.isActive ? (
                        <span className="text-emerald-700 font-medium">Active</span>
                      ) : (
                        <span className="text-amber-700 font-medium">Inactive</span>
                      )}
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          title={q.isImportant ? 'Remove IMPORTANT' : 'Mark IMPORTANT'}
                          onClick={() =>
                            handleToggleField(
                              q,
                              { isImportant: !q.isImportant },
                              q.isImportant ? 'UNMARK_IMPORTANT' : 'MARK_IMPORTANT'
                            )
                          }
                          className={`p-1.5 rounded hover:bg-slate-100 cursor-pointer ${
                            q.isImportant ? 'text-amber-500' : 'text-slate-400'
                          }`}
                        >
                          <Star className={`w-4 h-4 ${q.isImportant ? 'fill-amber-500' : ''}`} />
                        </button>
                        <button
                          type="button"
                          title="Edit question"
                          onClick={() => openEditModal(q)}
                          className="p-1.5 rounded text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          title={q.isArchived ? 'Restore question' : 'Archive (soft delete)'}
                          onClick={() =>
                            handleToggleField(
                              q,
                              { isArchived: !q.isArchived, isActive: q.isArchived },
                              q.isArchived ? 'RESTORE_QUESTION' : 'ARCHIVE_QUESTION'
                            )
                          }
                          className="p-1.5 rounded text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          <Archive className="w-4 h-4" />
                        </button>
                        {isSuperAdmin &&
                          (confirmDeleteId === q.id ? (
                            <button
                              type="button"
                              onClick={() => handlePermanentDelete(q)}
                              className="px-2 py-1 rounded bg-rose-600 text-white text-[11px] font-semibold cursor-pointer"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              title="Permanent delete (Super Admin)"
                              onClick={() => setConfirmDeleteId(q.id)}
                              className="p-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSaveQuestion}
            className="bg-white border border-slate-200 rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editingDoc ? `Edit Question (${editingDoc.questionCode})` : 'Add New Question'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
                {formError}
              </p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block font-medium text-slate-700 mb-1">Question ID</label>
                <input
                  required
                  maxLength={48}
                  value={form.questionCode}
                  onChange={(e) => setForm({ ...form, questionCode: e.target.value })}
                  className="w-full px-2.5 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Subject</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value as SubjectName })}
                  className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Biology">Biology</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Class</label>
                <select
                  value={form.classLevel}
                  onChange={(e) => setForm({ ...form, classLevel: e.target.value as '11' | '12' })}
                  className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="11">11</option>
                  <option value="12">12</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Correct Answer</label>
                <select
                  value={form.correctAnswer}
                  onChange={(e) => setForm({ ...form, correctAnswer: e.target.value as CorrectOption })}
                  className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white font-mono font-bold"
                >
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block font-medium text-slate-700 mb-1">Chapter</label>
                <input
                  required
                  maxLength={140}
                  value={form.chapter}
                  onChange={(e) => setForm({ ...form, chapter: e.target.value })}
                  className="w-full px-2.5 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="col-span-2">
                <label className="block font-medium text-slate-700 mb-1">Topic</label>
                <input
                  required
                  maxLength={140}
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full px-2.5 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Difficulty</label>
                <select
                  value={form.difficulty}
                  onChange={(e) => setForm({ ...form, difficulty: e.target.value as DifficultyLevel })}
                  className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Type</label>
                <select
                  value={form.questionType}
                  onChange={(e) => setForm({ ...form, questionType: e.target.value as QuestionType })}
                  className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="MCQ">MCQ</option>
                  <option value="Numerical">Numerical</option>
                  <option value="Assertion-Reason">Assertion-Reason</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Source</label>
                <select
                  value={form.source}
                  onChange={(e) => setForm({ ...form, source: e.target.value as QuestionSource })}
                  className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="NCERT">NCERT</option>
                  <option value="Additional">Additional</option>
                  <option value="Verified PYQ">Verified PYQ</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Sub-branch</label>
                <input
                  maxLength={48}
                  value={form.subBranch}
                  onChange={(e) => setForm({ ...form, subBranch: e.target.value })}
                  placeholder="Botany / Organic..."
                  className="w-full px-2.5 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-4 text-xs">
              <p className="font-semibold text-slate-900">English (Required)</p>
              <textarea
                required
                rows={2}
                maxLength={2000}
                value={form.questionEn}
                onChange={(e) => setForm({ ...form, questionEn: e.target.value })}
                placeholder="Question in English"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                  const key = `option${opt}En` as keyof QuestionFormState;
                  return (
                    <input
                      key={opt}
                      required
                      maxLength={600}
                      value={form[key] as string}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      placeholder={`Option ${opt} (English)`}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  );
                })}
              </div>
              <textarea
                required
                rows={2}
                maxLength={3000}
                value={form.explanationEn}
                onChange={(e) => setForm({ ...form, explanationEn: e.target.value })}
                placeholder="Answer explanation in English"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>

            <div className="space-y-2.5 border-t border-slate-100 pt-4 text-xs">
              <p className="font-semibold text-slate-900">मराठी (Optional)</p>
              <textarea
                rows={2}
                maxLength={2000}
                value={form.questionMr}
                onChange={(e) => setForm({ ...form, questionMr: e.target.value })}
                placeholder="मराठी प्रश्न"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                  const key = `option${opt}Mr` as keyof QuestionFormState;
                  return (
                    <input
                      key={opt}
                      maxLength={600}
                      value={form[key] as string}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      placeholder={`पर्याय ${opt} (मराठी)`}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  );
                })}
              </div>
              <textarea
                rows={2}
                maxLength={3000}
                value={form.explanationMr}
                onChange={(e) => setForm({ ...form, explanationMr: e.target.value })}
                placeholder="स्पष्टीकरण (मराठी)"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>

            <div className="space-y-2.5 border-t border-slate-100 pt-4 text-xs">
              <p className="font-semibold text-slate-900">हिन्दी (Optional)</p>
              <textarea
                rows={2}
                maxLength={2000}
                value={form.questionHi}
                onChange={(e) => setForm({ ...form, questionHi: e.target.value })}
                placeholder="हिन्दी प्रश्न"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                  const key = `option${opt}Hi` as keyof QuestionFormState;
                  return (
                    <input
                      key={opt}
                      maxLength={600}
                      value={form[key] as string}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      placeholder={`विकल्प ${opt} (हिन्दी)`}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  );
                })}
              </div>
              <textarea
                rows={2}
                maxLength={3000}
                value={form.explanationHi}
                onChange={(e) => setForm({ ...form, explanationHi: e.target.value })}
                placeholder="व्याख्या (हिन्दी)"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>

            <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-5">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isImportant}
                    onChange={(e) => setForm({ ...form, isImportant: e.target.checked })}
                  />
                  <span className="font-medium text-slate-800">Mark as IMPORTANT</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  <span className="font-medium text-slate-800">Active</span>
                </label>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="px-5 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
                >
                  {busy ? 'Saving...' : editingDoc ? 'Save Changes' : 'Create Question'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
