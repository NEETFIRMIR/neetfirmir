import React, { useEffect, useMemo, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, getDoc, serverTimestamp } from 'firebase/firestore';
import { BookOpen, ChevronRight, Code2, Lock, Maximize2, Plus, RotateCw, Trash2, X } from 'lucide-react';
import { pickText, SYLLABUS_CHAPTERS } from '../../data/syllabus';
import { subjectLabel, TRANSLATIONS } from '../../i18n/translations';
import { db, formatFirestoreDate, handleFirestoreError } from '../../lib/firebase';
import {
  OperationType,
  type ChapterMaterial,
  type Language,
  type StudentNote,
  type StudyMaterialDoc,
  type SubjectName,
  type UserProfile,
} from '../../types';
import { mergeSyllabusWithFirestore, prepareSandboxedHtml } from '../../utils/studyMaterialIO';
import { ScientificDiagram } from '../ScientificDiagrams';

interface Props {
  lang: Language;
  profile: UserProfile;
  notes: StudentNote[];
  customMaterials?: StudyMaterialDoc[];
  onNotesChanged: () => Promise<void>;
  onStartPractice: (subject: SubjectName, chapter: string) => void;
  onStartChapterTest: (subject: SubjectName, chapter: string) => void;
  onOpenPlans: () => void;
}

type ReaderTab = 'html_book' | 'notes' | 'formulas' | 'definitions' | 'revision' | 'my_notes';

export const StudyMaterialView: React.FC<Props> = ({
  lang,
  profile,
  notes,
  customMaterials,
  onNotesChanged,
  onStartPractice,
  onStartChapterTest,
  onOpenPlans,
}) => {
  const t = TRANSLATIONS[lang];
  const isPremium = profile.membershipPlan !== 'FREE' || profile.role !== 'student';

  const allChapters = useMemo(
    () => mergeSyllabusWithFirestore(SYLLABUS_CHAPTERS, customMaterials || []),
    [customMaterials]
  );

  const [subjectFilter, setSubjectFilter] = useState<'All' | SubjectName>('All');
  const [classFilter, setClassFilter] = useState<'All' | '11' | '12'>('All');
  const [selectedChapter, setSelectedChapter] = useState<ChapterMaterial>(allChapters[0]);
  const [tab, setTab] = useState<ReaderTab>(allChapters[0]?.hasHtmlBook ? 'html_book' : 'notes');

  const [htmlBookCache, setHtmlBookCache] = useState<Record<string, string>>({});
  const [htmlBookLoading, setHtmlBookLoading] = useState(false);
  const [htmlBookError, setHtmlBookError] = useState<string | null>(null);
  const [htmlReloadKey, setHtmlReloadKey] = useState(0);
  const [htmlFullscreen, setHtmlFullscreen] = useState(false);

  useEffect(() => {
    setSelectedChapter((prev) => {
      const updated = allChapters.find(
        (c) => c.subject === prev.subject && c.chapterKey === prev.chapterKey
      );
      return updated || allChapters[0];
    });
  }, [allChapters]);

  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const filteredChapters = useMemo(() => {
    return allChapters.filter((ch) => {
      if (subjectFilter !== 'All' && ch.subject !== subjectFilter) return false;
      if (classFilter !== 'All' && ch.classLevel !== classFilter) return false;
      return true;
    });
  }, [allChapters, subjectFilter, classFilter]);

  const chapterNotes = useMemo(
    () => notes.filter((n) => n.chapter === selectedChapter.chapterKey),
    [notes, selectedChapter.chapterKey]
  );

  const locked = Boolean(selectedChapter.isPremium && !isPremium);
  const selectedHtmlCode = selectedChapter.hasHtmlBook ? htmlBookCache[selectedChapter.id] : undefined;
  const safeHtmlCode = useMemo(
    () => (selectedHtmlCode ? prepareSandboxedHtml(selectedHtmlCode) : undefined),
    [selectedHtmlCode]
  );

  useEffect(() => {
    if (!selectedChapter.hasHtmlBook || locked) {
      setHtmlBookError(null);
      setHtmlBookLoading(false);
      return;
    }
    if (htmlBookCache[selectedChapter.id]) {
      setHtmlBookError(null);
      return;
    }

    let cancelled = false;
    setHtmlBookLoading(true);
    setHtmlBookError(null);

    getDoc(doc(db, 'study_material_html', selectedChapter.id))
      .then((snap) => {
        if (cancelled) return;
        if (snap.exists()) {
          const data = snap.data() as { htmlCode?: string };
          if (data.htmlCode) {
            setHtmlBookCache((prev) => ({ ...prev, [selectedChapter.id]: data.htmlCode as string }));
            return;
          }
        }
        setHtmlBookError('HTML book content is not available for this chapter yet.');
      })
      .catch(() => {
        if (cancelled) return;
        setHtmlBookError(
          'Unable to open this HTML book. If it is a Premium chapter, please upgrade your plan.'
        );
      })
      .finally(() => {
        if (!cancelled) setHtmlBookLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedChapter.id, selectedChapter.hasHtmlBook, locked, htmlBookCache]);

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteBody.trim()) return;
    setSavingNote(true);
    try {
      await addDoc(collection(db, 'student_notes'), {
        userId: profile.uid,
        subject: selectedChapter.subject,
        chapter: selectedChapter.chapterKey,
        title: noteTitle.trim().slice(0, 160),
        content: noteBody.trim().slice(0, 4000),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setNoteTitle('');
      setNoteBody('');
      await onNotesChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'student_notes');
    } finally {
      setSavingNote(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    try {
      await deleteDoc(doc(db, 'student_notes', noteId));
      await onNotesChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `student_notes/${noteId}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">{t.studyMaterial}</h1>
          <p className="text-sm text-slate-600 mt-1">
            Original NCERT-aligned notes, formulas, definitions, and interactive diagrams.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {(['All', 'Physics', 'Chemistry', 'Biology'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubjectFilter(s)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  subjectFilter === s ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {subjectLabel(s, lang)}
              </button>
            ))}
          </div>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {(['All', '11', '12'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setClassFilter(c)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  classFilter === c ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {c === 'All' ? '11 & 12' : c === '11' ? t.class11 : t.class12}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chapter List */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
          {filteredChapters.map((ch) => {
            const active = ch.id === selectedChapter.id;
            const isChLocked = Boolean(ch.isPremium && !isPremium);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setSelectedChapter(ch);
                  setTab(ch.hasHtmlBook ? 'html_book' : 'notes');
                  setHtmlFullscreen(false);
                }}
                className={`w-full text-left p-4 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                  active ? 'bg-[#0F172A] text-white' : 'hover:bg-slate-50 text-slate-900'
                }`}
              >
                <div className="min-w-0">
                  <div className={`text-xs ${active ? 'text-emerald-300' : 'text-slate-500'}`}>
                    {subjectLabel(ch.subject, lang)} · {ch.subBranch} · Class {ch.classLevel}
                    {ch.hasHtmlBook && (
                      <span className={active ? 'text-indigo-200 font-semibold' : 'text-indigo-700 font-semibold'}>
                        {' '}· HTML Book
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-sm mt-1 truncate">
                    {ch.chapterNumber}. {pickText(ch.title, lang)}
                  </p>
                  <p className={`text-xs mt-1 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                    {pickText(ch.weightageNote, lang)}
                    {' · '}
                    <span className={ch.isPremium ? (active ? 'text-amber-300 font-semibold' : 'text-amber-700 font-semibold') : ''}>
                      {ch.isPremium ? 'Premium' : 'Free'}
                    </span>
                  </p>
                </div>
                {isChLocked ? (
                  <Lock className={`w-4 h-4 shrink-0 mt-1 ${active ? 'text-amber-300' : 'text-amber-600'}`} />
                ) : (
                  <ChevronRight className={`w-4 h-4 shrink-0 mt-1 ${active ? 'text-white' : 'text-slate-400'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Chapter Content Reader */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs text-slate-500">
                {subjectLabel(selectedChapter.subject, lang)} / {selectedChapter.subBranch} / Class {selectedChapter.classLevel} · Ch. {selectedChapter.chapterNumber}
              </p>
              <h2 className="text-2xl font-bold text-[#0F172A] mt-1">
                {pickText(selectedChapter.title, lang)}
              </h2>
              <p className="text-xs text-[#059669] font-medium mt-1">
                {pickText(selectedChapter.weightageNote, lang)}
              </p>
            </div>
            {!locked && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onStartPractice(selectedChapter.subject, selectedChapter.chapterKey)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#059669] text-white hover:bg-[#047857] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {t.startChapterPractice}
                </button>
                <button
                  type="button"
                  onClick={() => onStartChapterTest(selectedChapter.subject, selectedChapter.chapterKey)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 text-[#0F172A] hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {t.startChapterTest}
                </button>
              </div>
            )}
          </div>

          {locked ? (
            <div className="py-12 text-center max-w-md mx-auto">
              <Lock className="w-10 h-10 text-amber-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#0F172A]">
                {selectedChapter.hasHtmlBook ? 'Premium Interactive HTML Book' : 'Premium Chapter Material'}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                This complete Class {selectedChapter.classLevel} {selectedChapter.hasHtmlBook ? 'HTML study book' : 'chapter'} is reserved for Monthly, Quarterly, and Yearly Premium students. Upgrade your membership to open it immediately.
              </p>
              <button
                type="button"
                onClick={onOpenPlans}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#0F172A] text-white text-sm font-medium hover:bg-[#16243B] cursor-pointer"
              >
                View Membership Plans
              </button>
            </div>
          ) : (
            <>
              {/* Section Tabs */}
              <div className="mt-5 flex items-center gap-1 overflow-x-auto pb-1 border-b border-slate-200">
                {(
                  [
                    ...(selectedChapter.hasHtmlBook
                      ? ([['html_book', lang === 'mr' ? 'HTML बुक अ‍ॅप' : lang === 'hi' ? 'HTML बुक ऐप' : 'HTML Book App']] as [ReaderTab, string][])
                      : []),
                    ['notes', t.chapterNotes],
                    ['formulas', t.formulas],
                    ['definitions', t.definitions],
                    ['revision', t.quickRevision],
                    ['my_notes', `${t.personalNotes} (${chapterNotes.length})`],
                  ] as [ReaderTab, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      tab === key
                        ? key === 'html_book'
                          ? 'border-indigo-700 text-indigo-800'
                          : 'border-[#059669] text-[#0F172A]'
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="mt-6 space-y-6">
                {tab === 'html_book' && selectedChapter.hasHtmlBook && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <Code2 className="w-4 h-4 text-indigo-700" />
                        <span>Interactive HTML Study Book</span>
                        <span className="text-slate-300">·</span>
                        <span className={selectedChapter.isPremium ? 'text-amber-700' : 'text-emerald-700'}>
                          {selectedChapter.isPremium ? 'Premium' : 'Free'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setHtmlReloadKey((k) => k + 1)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          Reload
                        </button>
                        {selectedHtmlCode && (
                          <button
                            type="button"
                            onClick={() => setHtmlFullscreen(true)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] rounded-lg hover:bg-slate-800 cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                            Full Screen
                          </button>
                        )}
                      </div>
                    </div>

                    {htmlBookLoading ? (
                      <div className="h-[460px] flex items-center justify-center border border-slate-200 rounded-xl bg-slate-50 text-sm text-slate-500">
                        Loading interactive HTML book...
                      </div>
                    ) : htmlBookError ? (
                      <div className="p-8 text-center border border-rose-200 rounded-xl bg-rose-50 text-sm text-rose-800">
                        {htmlBookError}
                      </div>
                    ) : selectedHtmlCode ? (
                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                        <iframe
                          key={`${selectedChapter.id}-${htmlReloadKey}`}
                          title={pickText(selectedChapter.title, lang)}
                          srcDoc={safeHtmlCode}
                          sandbox="allow-scripts allow-forms allow-popups allow-modals"
                          referrerPolicy="no-referrer"
                          className="w-full h-[600px] bg-white border-0"
                        />
                      </div>
                    ) : null}
                  </div>
                )}

                {tab === 'notes' && (
                  <>
                    <div>
                      <h3 className="text-sm font-semibold text-[#0F172A]">Chapter Introduction</h3>
                      <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                        {pickText(selectedChapter.introduction, lang)}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                      <div>
                        <h3 className="text-sm font-semibold text-[#0F172A]">Syllabus Topics</h3>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                          {selectedChapter.topics.map((tp, i) => (
                            <li key={i}>{pickText(tp, lang)}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#0F172A]">Learning Objectives</h3>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                          {selectedChapter.objectives.map((ob, i) => (
                            <li key={i}>{pickText(ob, lang)}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <ScientificDiagram type={selectedChapter.diagramType} />

                    <div className="space-y-5 pt-2">
                      {selectedChapter.detailedNotes.map((sec, i) => (
                        <div key={i} className="pt-4 border-t border-slate-200">
                          <h3 className="text-base font-semibold text-[#0F172A]">
                            {pickText(sec.heading, lang)}
                          </h3>
                          <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                            {pickText(sec.body, lang)}
                          </p>
                        </div>
                      ))}
                    </div>

                    {selectedChapter.solvedExample && (
                      <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-5">
                        <p className="text-xs font-semibold text-[#047857]">Solved Numerical Example</p>
                        <p className="mt-1.5 text-sm font-medium text-[#0F172A]">
                          {pickText(selectedChapter.solvedExample.problem, lang)}
                        </p>
                        <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                          {pickText(selectedChapter.solvedExample.solution, lang)}
                        </p>
                        <p className="mt-2 text-xs font-mono font-semibold text-[#047857]">
                          Answer: {selectedChapter.solvedExample.answer}
                        </p>
                      </div>
                    )}
                  </>
                )}

                {tab === 'formulas' && (
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                    {selectedChapter.formulas.map((f, i) => (
                      <div key={i} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white">
                        <div>
                          <p className="text-sm font-medium text-[#0F172A]">{pickText(f.label, lang)}</p>
                          {f.unit && <p className="text-xs text-slate-500">Unit: {f.unit}</p>}
                        </div>
                        <code className="formula-box text-sm font-semibold text-[#047857] bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg">
                          {f.expression}
                        </code>
                      </div>
                    ))}
                  </div>
                )}

                {tab === 'definitions' && (
                  <div className="space-y-4">
                    {selectedChapter.definitions.map((d, i) => (
                      <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60">
                        <p className="text-sm font-bold text-[#0F172A]">{pickText(d.term, lang)}</p>
                        <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                          {pickText(d.meaning, lang)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {tab === 'revision' && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-[#0F172A] mb-2">Important Concepts</h3>
                      <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                        {selectedChapter.importantConcepts.map((c, i) => (
                          <li key={i}>{pickText(c, lang)}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t border-slate-200">
                      <h3 className="text-sm font-semibold text-[#0F172A] mb-2">High-Speed Revision Points</h3>
                      <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                        {selectedChapter.quickRevision.map((r, i) => (
                          <li key={i}>{pickText(r, lang)}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {tab === 'my_notes' && (
                  <div className="space-y-6">
                    <form onSubmit={handleSaveNote} className="space-y-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
                      <p className="text-xs font-semibold text-[#0F172A]">Add Private Note (visible only to you)</p>
                      <input
                        type="text"
                        required
                        maxLength={160}
                        value={noteTitle}
                        onChange={(e) => setNoteTitle(e.target.value)}
                        placeholder="Note title (e.g. Kirchhoff sign convention)"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      <textarea
                        required
                        rows={3}
                        maxLength={4000}
                        value={noteBody}
                        onChange={(e) => setNoteBody(e.target.value)}
                        placeholder="Write key formulas, mistakes to avoid, or NCERT lines..."
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      <button
                        type="submit"
                        disabled={savingNote}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-semibold hover:bg-[#16243B] disabled:opacity-60 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{savingNote ? 'Saving...' : 'Save Note'}</span>
                      </button>
                    </form>

                    {chapterNotes.length === 0 ? (
                      <div className="text-center py-8 text-sm text-slate-500">
                        <BookOpen className="w-6 h-6 mx-auto mb-2 text-slate-400" />
                        No personal notes saved for this chapter yet.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {chapterNotes.map((n) => (
                          <div key={n.id} className="border border-slate-200 rounded-xl p-4 bg-white">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h4 className="text-sm font-semibold text-[#0F172A]">{n.title}</h4>
                                <p className="text-xs text-slate-400 mt-0.5">{formatFirestoreDate(n.createdAt)}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDeleteNote(n.id)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                                aria-label="Delete note"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="mt-2 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
                              {n.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Fullscreen Sandboxed HTML Book Reader */}
      {htmlFullscreen && !locked && selectedHtmlCode && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-[1px] flex flex-col p-2 sm:p-4">
          <div className="bg-white rounded-2xl border border-slate-200 flex-1 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-4 py-2.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0F172A] truncate">
                  {pickText(selectedChapter.title, lang)}
                </p>
                <p className="text-[11px] text-slate-500">
                  {subjectLabel(selectedChapter.subject, lang)} · Class {selectedChapter.classLevel} · Interactive HTML Book
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHtmlReloadKey((k) => k + 1)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Reload
                </button>
                <button
                  type="button"
                  onClick={() => setHtmlFullscreen(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] rounded-lg hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Exit Full Screen
                </button>
              </div>
            </div>
            <iframe
              key={`fs-${selectedChapter.id}-${htmlReloadKey}`}
              title={`Fullscreen: ${pickText(selectedChapter.title, lang)}`}
              srcDoc={safeHtmlCode}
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
