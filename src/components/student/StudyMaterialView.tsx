import React, { useEffect, useMemo, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { BookOpen, ChevronRight, Lock, Plus, Trash2 } from 'lucide-react';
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
import { mergeSyllabusWithFirestore } from '../../utils/studyMaterialIO';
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

type ReaderTab = 'notes' | 'formulas' | 'definitions' | 'revision' | 'my_notes';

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
  const [tab, setTab] = useState<ReaderTab>('notes');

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
                  setTab('notes');
                }}
                className={`w-full text-left p-4 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                  active ? 'bg-[#0F172A] text-white' : 'hover:bg-slate-50 text-slate-900'
                }`}
              >
                <div className="min-w-0">
                  <div className={`text-xs ${active ? 'text-emerald-300' : 'text-slate-500'}`}>
                    {subjectLabel(ch.subject, lang)} · {ch.subBranch} · Class {ch.classLevel}
                  </div>
                  <p className="font-semibold text-sm mt-1 truncate">
                    {ch.chapterNumber}. {pickText(ch.title, lang)}
                  </p>
                  <p className={`text-xs mt-1 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                    {pickText(ch.weightageNote, lang)}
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
              <h3 className="text-lg font-bold text-[#0F172A]">Premium Chapter Material</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                This complete Class {selectedChapter.classLevel} chapter is included in Monthly, Quarterly, and Yearly Premium plans. Request an upgrade or contact your administrator to activate Premium access.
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
                        ? 'border-[#059669] text-[#0F172A]'
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="mt-6 space-y-6">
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
    </div>
  );
};
