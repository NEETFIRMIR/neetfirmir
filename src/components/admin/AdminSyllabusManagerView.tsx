import React, { useMemo, useRef, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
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
  FileText,
  Lock,
  Maximize2,
  Plus,
  Search,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import { db, formatFirestoreDate, handleFirestoreError } from '../../lib/firebase';
import {
  OperationType,
  type SubjectName,
  type SyllabusItemDoc,
  type UserProfile,
} from '../../types';
import {
  downloadHtmlBookFile,
  MAX_HTML_BOOK_CHARS,
  prepareSandboxedHtml,
  readHtmlBookFile,
} from '../../utils/studyMaterialIO';

interface Props {
  profile: UserProfile;
  syllabusItems: SyllabusItemDoc[];
  onSyllabusChanged: () => Promise<void>;
}

const EMPTY_FORM: Omit<SyllabusItemDoc, 'id' | 'updatedBy' | 'createdAt' | 'updatedAt'> = {
  titleEn: '',
  titleMr: '',
  titleHi: '',
  subject: 'Physics',
  classLevel: '12',
  contentHtml: '',
  descriptionEn: '',
  isPremium: false,
  isActive: true,
};

export const AdminSyllabusManagerView: React.FC<Props> = ({
  profile,
  syllabusItems,
  onSyllabusChanged,
}) => {
  const htmlInputRef = useRef<HTMLInputElement | null>(null);

  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<'All' | SubjectName | 'General'>('All');
  const [classFilter, setClassFilter] = useState<'All' | '11' | '12'>('All');

  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [langTab, setLangTab] = useState<'en' | 'mr' | 'hi' | 'html'>('en');
  const [form, setForm] = useState(EMPTY_FORM);
  const [showPreview, setShowPreview] = useState(false);
  const [previewModal, setPreviewModal] = useState<{ title: string; code: string } | null>(null);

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
    return [...syllabusItems]
      .filter((item) => {
        if (subjectFilter !== 'All' && item.subject !== subjectFilter) return false;
        if (classFilter !== 'All' && item.classLevel !== classFilter) return false;
        if (!q) return true;
        return (
          item.titleEn.toLowerCase().includes(q) ||
          (item.titleMr || '').toLowerCase().includes(q) ||
          (item.titleHi || '').toLowerCase().includes(q) ||
          (item.descriptionEn || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.titleEn.localeCompare(b.titleEn));
  }, [syllabusItems, search, subjectFilter, classFilter]);

  const stats = useMemo(() => {
    const active = syllabusItems.filter((i) => i.isActive).length;
    const premium = syllabusItems.filter((i) => i.isPremium).length;
    const withHtml = syllabusItems.filter((i) => Boolean(i.contentHtml?.trim())).length;
    return { total: syllabusItems.length, active, premium, withHtml };
  }, [syllabusItems]);

  const openCreateModal = (prefill?: Partial<typeof EMPTY_FORM>, initialTab: 'en' | 'mr' | 'hi' | 'html' = 'en') => {
    setEditingId(null);
    setLangTab(initialTab);
    setShowPreview(false);
    setForm({
      ...EMPTY_FORM,
      ...prefill,
    });
    setEditorOpen(true);
  };

  const openEditModal = (item: SyllabusItemDoc) => {
    setEditingId(item.id);
    setLangTab(item.contentHtml ? 'html' : 'en');
    setShowPreview(false);
    setForm({
      titleEn: item.titleEn,
      titleMr: item.titleMr || '',
      titleHi: item.titleHi || '',
      subject: item.subject,
      classLevel: item.classLevel,
      contentHtml: item.contentHtml || '',
      descriptionEn: item.descriptionEn || '',
      isPremium: item.isPremium,
      isActive: item.isActive,
    });
    setEditorOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const contentHtml = (form.contentHtml || '').trim();
    let titleEn = form.titleEn.trim().slice(0, 180);
    if (titleEn.length < 2 && contentHtml) {
      const titleMatch = contentHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const extracted = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim().slice(0, 180) : '';
      if (extracted.length >= 2) {
        titleEn = extracted;
        setForm((prev) => ({ ...prev, titleEn: extracted }));
      }
    }
    if (titleEn.length < 2) {
      setLangTab('en');
      fail('Syllabus title (English) must be at least 2 characters.');
      return;
    }
    if (contentHtml.length > MAX_HTML_BOOK_CHARS) {
      fail('HTML content exceeds 750 KB character limit.');
      return;
    }
    const byteSize = new Blob([contentHtml]).size;
    if (byteSize > 950_000) {
      fail(`HTML file is ${(byteSize / 1024).toFixed(0)} KB (UTF-8), which exceeds the 950 KB Firestore limit. Please reduce file size or remove embedded images.`);
      return;
    }

    setBusy(true);
    setErrorMsg(null);
    try {
      const payload = {
        titleEn,
        titleMr: (form.titleMr || '').trim().slice(0, 180),
        titleHi: (form.titleHi || '').trim().slice(0, 180),
        subject: form.subject,
        classLevel: form.classLevel,
        contentHtml,
        descriptionEn: (form.descriptionEn || '').trim().slice(0, 4000),
        isPremium: Boolean(form.isPremium),
        isActive: Boolean(form.isActive),
        updatedBy: (profile.email || profile.uid).slice(0, 160),
        updatedAt: serverTimestamp(),
      };

      if (editingId) {
        await updateDoc(doc(db, 'syllabus_items', editingId), payload);
        notify(`Updated syllabus item "${titleEn}". Students see changes instantly.`);
      } else {
        await addDoc(collection(db, 'syllabus_items'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        notify(`Added syllabus item "${titleEn}".`);
      }
      setEditorOpen(false);
      await onSyllabusChanged();
    } catch (err) {
      try {
        handleFirestoreError(
          err,
          editingId ? OperationType.UPDATE : OperationType.CREATE,
          editingId ? `syllabus_items/${editingId}` : 'syllabus_items'
        );
      } catch {
        // Structured error logged to console; display user-friendly message in modal
      }
      const raw = err instanceof Error ? err.message : 'Unknown error';
      fail(`Failed to save syllabus item: ${raw}`);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (item: SyllabusItemDoc) => {
    setBusy(true);
    setErrorMsg(null);
    try {
      await deleteDoc(doc(db, 'syllabus_items', item.id));
      setConfirmDeleteId(null);
      notify(`Deleted "${item.titleEn}".`);
      await onSyllabusChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `syllabus_items/${item.id}`);
      fail('Could not delete item.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleField = async (item: SyllabusItemDoc, field: 'isActive' | 'isPremium') => {
    setBusy(true);
    setErrorMsg(null);
    try {
      const nextVal = !item[field];
      await updateDoc(doc(db, 'syllabus_items', item.id), {
        [field]: nextVal,
        updatedBy: profile.email.slice(0, 160),
        updatedAt: serverTimestamp(),
      });
      await onSyllabusChanged();
      notify(
        field === 'isActive'
          ? `"${item.titleEn}" is now ${nextVal ? 'visible to students' : 'hidden'}.`
          : `"${item.titleEn}" marked as ${nextVal ? 'Premium' : 'Free'}.`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `syllabus_items/${item.id}`);
      fail('Failed to update status.');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadHtml = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const parsed = await readHtmlBookFile(file);
      setForm((prev) => ({
        ...prev,
        titleEn: prev.titleEn || parsed.extractedTitle,
        contentHtml: parsed.htmlCode,
        descriptionEn: prev.descriptionEn || `Uploaded from "${parsed.fileName}"`,
      }));
      setLangTab('html');
      notify(`Attached "${parsed.fileName}" (${(parsed.htmlCode.length / 1024).toFixed(1)} KB).`);
    } catch (err) {
      fail(err instanceof Error ? err.message : 'Could not read HTML file.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
            Syllabus & HTML Notes Manager
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Publish live syllabus topics, chapter roadmaps, or custom HTML study pages. Changes sync instantly across all student logins.
          </p>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() => openCreateModal()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F172A] rounded-lg hover:bg-slate-800 disabled:opacity-50"
        >
          <Plus className="w-4 h-4" />
          Add Syllabus Item
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">Total Items</p>
          <p className="text-2xl font-bold text-[#0F172A] tabular-nums mt-1">{stats.total}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">Active for Students</p>
          <p className="text-2xl font-bold text-emerald-700 tabular-nums mt-1">{stats.active}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">Premium Only</p>
          <p className="text-2xl font-bold text-amber-700 tabular-nums mt-1">{stats.premium}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">With HTML Content</p>
          <p className="text-2xl font-bold text-indigo-700 tabular-nums mt-1">{stats.withHtml}</p>
        </div>
      </div>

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

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search syllabus title or description..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15"
          />
        </div>
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value as 'All' | SubjectName | 'General')}
          className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
        >
          <option value="All">All Subjects</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Biology">Biology</option>
          <option value="General">General</option>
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

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-800">No syllabus items found.</p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Click "Add Syllabus Item" to publish exam roadmaps or custom HTML notes for students.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  <th className="py-3 px-4">Subject / Class</th>
                  <th className="py-3 px-4">Syllabus Title & Description</th>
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
                      <div className="tabular-nums mt-0.5">Class {item.classLevel}</div>
                    </td>
                    <td className="py-3.5 px-4 min-w-[260px]">
                      <div className="font-semibold text-[#0F172A]">
                        {item.titleEn}
                        {item.contentHtml && (
                          <span className="ml-2 text-xs font-semibold text-indigo-700">· HTML Note</span>
                        )}
                      </div>
                      {(item.titleMr || item.titleHi) && (
                        <div className="text-xs text-slate-500 mt-0.5">
                          {[item.titleMr, item.titleHi].filter(Boolean).join(' · ')}
                        </div>
                      )}
                      {item.descriptionEn && (
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.descriptionEn}</p>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className={item.isActive ? 'font-semibold text-emerald-700' : 'font-semibold text-slate-400'}>
                          {item.isActive ? 'Active' : 'Hidden'}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className={item.isPremium ? 'font-semibold text-amber-700' : 'font-medium text-slate-600'}>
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
                            onClick={() => handleDelete(item)}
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
                          {item.contentHtml && (
                            <button
                              type="button"
                              disabled={busy}
                              title="Preview HTML"
                              onClick={() => setPreviewModal({ title: item.titleEn, code: item.contentHtml || '' })}
                              className="p-1.5 text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50 rounded-md"
                            >
                              <Code2 className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={busy}
                            title={item.isActive ? 'Hide' : 'Publish'}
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
                            title="Edit"
                            onClick={() => openEditModal(item)}
                            className="p-1.5 text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 rounded-md"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            title="Delete"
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

      {editorOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  {editingId ? 'Edit Syllabus & HTML Item' : 'Add Syllabus & HTML Item'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Publish syllabus details or full HTML study pages instantly to all student logins.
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

            <form onSubmit={handleSave} className="overflow-y-auto p-6 space-y-5 flex-1">
              {errorMsg && (
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs text-rose-900 bg-rose-50 border border-rose-200 rounded-xl">
                  <span>{errorMsg}</span>
                  <button type="button" onClick={() => setErrorMsg(null)} className="text-rose-700 hover:text-rose-900 shrink-0">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              {statusMsg && (
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    {statusMsg}
                  </span>
                  <button type="button" onClick={() => setStatusMsg(null)} className="text-emerald-700 hover:text-emerald-900 shrink-0">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value as SubjectName | 'General' })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                    <option value="General">General / NEET Exam</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Class Level</label>
                  <select
                    value={form.classLevel}
                    onChange={(e) => setForm({ ...form, classLevel: e.target.value as 'All' | '11' | '12' })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="All">All / Both</option>
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-2 border-b border-slate-200">
                {(
                  [
                    { id: 'en', label: 'English (Title required)' },
                    { id: 'mr', label: 'मराठी (Marathi)' },
                    { id: 'hi', label: 'हिन्दी (Hindi)' },
                    { id: 'html', label: form.contentHtml ? 'HTML Content (Attached)' : 'HTML Content (.html)' },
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
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Title (English) *</label>
                    <input
                      type="text"
                      required
                      value={form.titleEn}
                      onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                      placeholder="e.g. NEET-UG 2026 Complete Physics Syllabus & Weightage"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Description / Summary (English)</label>
                    <textarea
                      rows={4}
                      value={form.descriptionEn || ''}
                      onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })}
                      placeholder="Brief overview or exam guidelines..."
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
              )}

              {langTab === 'mr' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">शीर्षक (Marathi)</label>
                    <input
                      type="text"
                      value={form.titleMr || ''}
                      onChange={(e) => setForm({ ...form, titleMr: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
              )}

              {langTab === 'hi' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">शीर्षक (Hindi)</label>
                    <input
                      type="text"
                      value={form.titleHi || ''}
                      onChange={(e) => setForm({ ...form, titleHi: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
              )}

              {langTab === 'html' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-lg p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => htmlInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-800 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Upload .html File
                      </button>
                      {form.contentHtml && (
                        <>
                          <button
                            type="button"
                            onClick={() => setShowPreview((v) => !v)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                            {showPreview ? 'Hide Preview' : 'Live Preview'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              downloadHtmlBookFile(
                                form.contentHtml || '',
                                `${(form.titleEn || 'syllabus').replace(/[^a-z0-9]+/gi, '_')}.html`
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Download
                          </button>
                          <button
                            type="button"
                            onClick={() => setForm({ ...form, contentHtml: '' })}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                        </>
                      )}
                      <input
                        ref={htmlInputRef}
                        type="file"
                        accept=".html,.htm"
                        onChange={handleUploadHtml}
                        className="hidden"
                      />
                    </div>
                    <span className="text-xs tabular-nums text-slate-500 font-medium">
                      {((form.contentHtml || '').length / 1024).toFixed(1)} KB / 750 KB
                    </span>
                  </div>

                  {showPreview && form.contentHtml ? (
                    <div className="border border-slate-300 rounded-xl overflow-hidden bg-white">
                      <iframe
                        title="Syllabus Preview"
                        srcDoc={prepareSandboxedHtml(form.contentHtml)}
                        sandbox="allow-scripts allow-forms allow-popups allow-modals"
                        referrerPolicy="no-referrer"
                        className="w-full h-[360px] bg-white border-0"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        HTML Syllabus / Notes Code (complete HTML with CSS &amp; JS)
                      </label>
                      <textarea
                        rows={10}
                        value={form.contentHtml || ''}
                        onChange={(e) => setForm({ ...form, contentHtml: e.target.value })}
                        placeholder="<!DOCTYPE html><html>...</html>"
                        spellCheck={false}
                        className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg bg-slate-50"
                      />
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, isPremium: false })}
                  className={`text-left p-3 rounded-xl border transition-colors ${
                    !form.isPremium ? 'border-emerald-600 bg-emerald-50/70' : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                    <Unlock className="w-4 h-4 text-emerald-700" />
                    Free — All Students
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, isPremium: true })}
                  className={`text-left p-3 rounded-xl border transition-colors ${
                    form.isPremium ? 'border-amber-600 bg-amber-50/70' : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                    <Lock className="w-4 h-4 text-amber-700" />
                    Premium — Paid Students Only
                  </div>
                </button>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="rounded border-slate-300"
                  />
                  Published (visible to students)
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
                  {busy ? 'Saving...' : editingId ? 'Update Syllabus Item' : 'Save Syllabus Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {previewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-[1px] flex flex-col p-3 sm:p-5">
          <div className="bg-white rounded-2xl border border-slate-200 flex-1 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
              <h3 className="text-sm font-bold text-[#0F172A] truncate">{previewModal.title}</h3>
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
              title={previewModal.title}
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
