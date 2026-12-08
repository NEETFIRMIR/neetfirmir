import React, { useRef, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Code2, Plus, Trash2, Upload, X } from 'lucide-react';
import { db, handleFirestoreError } from '../../lib/firebase';
import { OperationType, type SubjectName, type TestTemplate, type TestType, type UserProfile } from '../../types';
import { readHtmlBookFile } from '../../utils/studyMaterialIO';

interface Props {
  profile: UserProfile;
  templates: TestTemplate[];
  onTemplatesChanged: () => Promise<void>;
}

const TEST_TYPES: TestType[] = [
  'Chapter Test',
  'Topic Test',
  'Subject Test',
  'Full-Length Mock Test',
  'Important Questions Test',
  'Revision Test',
  'Custom Test',
];

export const AdminTestUploadView: React.FC<Props> = ({ profile, templates, onTemplatesChanged }) => {
  const htmlInputRef = useRef<HTMLInputElement | null>(null);

  const [title, setTitle] = useState('');
  const [testType, setTestType] = useState<TestType>('Full-Length Mock Test');
  const [subject, setSubject] = useState<'All' | SubjectName>('All');
  const [classLevel, setClassLevel] = useState<'All' | '11' | '12'>('12');
  const [durationMins, setDurationMins] = useState(180);
  const [questionCount, setQuestionCount] = useState(45);
  const [marksCorrect, setMarksCorrect] = useState(4);
  const [marksWrong, setMarksWrong] = useState(1);
  const [isPremium, setIsPremium] = useState(false);
  const [htmlContent, setHtmlContent] = useState('');
  const [description, setDescription] = useState('');

  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const parsed = await readHtmlBookFile(file);
      setTitle((prev) => prev || parsed.extractedTitle);
      setHtmlContent(parsed.htmlCode);
      setDescription((prev) => prev || `Uploaded from "${parsed.fileName}"`);
      setStatusMsg(`Attached HTML file "${parsed.fileName}" (${(parsed.htmlCode.length / 1024).toFixed(1)} KB).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to read HTML file.');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Please enter a test or practice set title in English.');
      return;
    }

    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await addDoc(collection(db, 'test_templates'), {
        titleEn: title.trim().slice(0, 180),
        testType,
        subject,
        classLevel,
        durationMins: Number(durationMins) || 180,
        questionCount: Number(questionCount) || 45,
        marksCorrect: Number(marksCorrect) || 4,
        marksWrong: Number(marksWrong) || 1,
        isPremium,
        isActive: true,
        htmlContent: htmlContent.trim(),
        description: description.trim().slice(0, 2000),
        createdBy: profile.email.slice(0, 160),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setTitle('');
      setHtmlContent('');
      setDescription('');
      setStatusMsg('Test / Practice set uploaded successfully in English!');
      await onTemplatesChanged();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'test_templates');
      setErrorMsg('Failed to create test template.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
            Quick Test & Practice Set Uploader (English)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Easily upload NEET tests, practice sets, and HTML study books/notes in English without complicated multi-language forms.
          </p>
        </div>
      </div>

      {statusMsg && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            {statusMsg}
          </span>
          <button type="button" onClick={() => setStatusMsg(null)} className="text-emerald-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-rose-900 bg-rose-50 border border-rose-200 rounded-xl">
          <span>{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg(null)} className="text-rose-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <form onSubmit={handleCreate} className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 space-y-6 max-w-4xl shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Test / Practice Set Title (English) *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. NEET Physics Full Mock Test #1 or Chapter Practice Set"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Test Type</label>
            <select
              value={testType}
              onChange={(e) => setTestType(e.target.value as TestType)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
            >
              {TEST_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value as 'All' | SubjectName)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
            >
              <option value="All">All (Physics, Chemistry, Biology)</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Biology">Biology</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Class Level</label>
            <select
              value={classLevel}
              onChange={(e) => setClassLevel(e.target.value as 'All' | '11' | '12')}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
            >
              <option value="All">All / Both</option>
              <option value="11">Class 11</option>
              <option value="12">Class 12</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Duration (minutes)</label>
            <input
              type="number"
              min={5}
              max={360}
              value={durationMins}
              onChange={(e) => setDurationMins(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Question Count</label>
            <input
              type="number"
              min={1}
              max={250}
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">+ Correct Marks</label>
              <input
                type="number"
                min={1}
                max={10}
                value={marksCorrect}
                onChange={(e) => setMarksCorrect(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">- Wrong Marks</label>
              <input
                type="number"
                min={0}
                max={5}
                step={0.5}
                value={marksWrong}
                onChange={(e) => setMarksWrong(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Description / Instructions</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add test syllabus, guidelines, or instructions..."
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>

        {/* HTML Upload Section */}
        <div className="space-y-3 pt-4 border-t border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2 p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-indigo-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Attach HTML Study Book or Test Viewer (.html)</p>
                <p className="text-xs text-slate-500">Optional: Upload an interactive HTML test/notes app built for students.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => htmlInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-indigo-800 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                Upload .html File
              </button>
              {htmlContent && (
                <button
                  type="button"
                  onClick={() => setHtmlContent('')}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Remove HTML
                </button>
              )}
              <input
                ref={htmlInputRef}
                type="file"
                accept=".html,.htm"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </div>
          {htmlContent && (
            <div className="p-3 bg-indigo-50/50 border border-indigo-200 rounded-lg text-xs text-indigo-900 flex items-center justify-between">
              <span>HTML file attached successfully ({(htmlContent.length / 1024).toFixed(1)} KB)</span>
              <span className="font-semibold">Ready to publish</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer font-medium">
            <input
              type="checkbox"
              checked={isPremium}
              onChange={(e) => setIsPremium(e.target.checked)}
              className="rounded border-slate-300 accent-emerald-600 w-4 h-4"
            />
            <span>Mark as Premium Only</span>
          </label>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0F172A] text-white text-sm font-semibold rounded-lg hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{busy ? 'Uploading...' : 'Publish Test / Practice Set'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
