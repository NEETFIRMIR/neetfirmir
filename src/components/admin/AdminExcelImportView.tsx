import React, { useMemo, useRef, useState } from 'react';
import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Upload,
} from 'lucide-react';
import { db, formatFirestoreDate, handleFirestoreError } from '../../lib/firebase';
import {
  OperationType,
  type ImportBatch,
  type Question,
  type UserProfile,
} from '../../types';
import {
  downloadErrorReport,
  downloadExcelTemplate,
  parseAndValidateExcelFile,
  type ParsedExcelRow,
} from '../../utils/excelImport';

interface Props {
  profile: UserProfile;
  existingQuestions: Question[];
  importBatches: ImportBatch[];
  onImportComplete: () => Promise<void>;
}

type ImportMode = 'skip_duplicates' | 'update_existing' | 'insert_only';

interface ImportReport {
  fileName: string;
  totalRows: number;
  importedCount: number;
  updatedCount: number;
  duplicateCount: number;
  skippedCount: number;
  failedCount: number;
}

export const AdminExcelImportView: React.FC<Props> = ({
  profile,
  existingQuestions,
  importBatches,
  onImportComplete,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [mode, setMode] = useState<ImportMode>('skip_duplicates');
  const [fileName, setFileName] = useState<string>('');
  const [rows, setRows] = useState<ParsedExcelRow[]>([]);
  const [parseError, setParseError] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const [report, setReport] = useState<ImportReport | null>(null);
  const [showOnlyIssues, setShowOnlyIssues] = useState(false);

  const summary = useMemo(() => {
    const total = rows.length;
    const withErrors = rows.filter((r) => r.errors.length > 0).length;
    const duplicates = rows.filter((r) => r.errors.length === 0 && (r.isDuplicateCode || r.isDuplicateText)).length;
    const skipped = rows.filter((r) => r.skip).length;
    const readyInsert = rows.filter(
      (r) => !r.skip && r.errors.length === 0 && !r.isDuplicateCode && !r.isDuplicateText
    ).length;
    const readyUpdate =
      mode === 'update_existing'
        ? rows.filter((r) => !r.skip && r.errors.length === 0 && r.existingDocId).length
        : 0;
    return { total, withErrors, duplicates, skipped, readyInsert, readyUpdate };
  }, [rows, mode]);

  const visibleRows = useMemo(() => {
    if (!showOnlyIssues) return rows;
    return rows.filter((r) => r.errors.length > 0 || r.isDuplicateCode || r.isDuplicateText);
  }, [rows, showOnlyIssues]);

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    setParseError(null);
    setReport(null);
    try {
      const parsed = await parseAndValidateExcelFile(file, existingQuestions);
      setFileName(file.name);
      setRows(parsed);
    } catch (err) {
      setRows([]);
      setFileName('');
      setParseError(err instanceof Error ? err.message : 'Unable to parse uploaded file.');
    }
  };

  const toggleSkipRow = (rowNumber: number) => {
    setRows((prev) =>
      prev.map((r) => (r.rowNumber === rowNumber ? { ...r, skip: !r.skip } : r))
    );
  };

  const handleConfirmImport = async () => {
    if (rows.length === 0 || importing) return;
    setImporting(true);
    setParseError(null);

    let importedCount = 0;
    let updatedCount = 0;
    let duplicateCount = 0;
    let skippedCount = 0;
    let failedCount = 0;

    try {
      const operations: Array<
        | { type: 'create'; data: Record<string, unknown> }
        | { type: 'update'; docId: string; data: Record<string, unknown> }
      > = [];

      for (const row of rows) {
        if (row.errors.length > 0 || !row.normalized) {
          failedCount += 1;
          continue;
        }
        if (row.skip) {
          skippedCount += 1;
          continue;
        }

        const isDup = row.isDuplicateCode || row.isDuplicateText;
        if (isDup) {
          duplicateCount += 1;
          if (mode === 'update_existing' && row.existingDocId) {
            const existing = existingQuestions.find((q) => q.id === row.existingDocId);
            if (!existing) {
              skippedCount += 1;
              continue;
            }
            const updatePayload: Record<string, unknown> = {
              ...row.normalized,
              createdBy: existing.createdBy,
              createdAt: existing.createdAt,
              updatedAt: serverTimestamp(),
            };
            operations.push({ type: 'update', docId: row.existingDocId, data: updatePayload });
            updatedCount += 1;
          } else {
            skippedCount += 1;
          }
          continue;
        }

        operations.push({
          type: 'create',
          data: {
            ...row.normalized,
            createdBy: profile.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
        importedCount += 1;
      }

      // Safe batched processing in chunks of 200 (well under Firestore 500 limit)
      const CHUNK_SIZE = 200;
      for (let i = 0; i < operations.length; i += CHUNK_SIZE) {
        const chunk = operations.slice(i, i + CHUNK_SIZE);
        const batch = writeBatch(db);
        for (const op of chunk) {
          if (op.type === 'create') {
            const ref = doc(collection(db, 'questions'));
            batch.set(ref, op.data);
          } else {
            const ref = doc(db, 'questions', op.docId);
            batch.set(ref, op.data);
          }
        }
        await batch.commit();
      }

      const safeFileName = (fileName || 'import.xlsx').slice(0, 200);
      await addDoc(collection(db, 'import_batches'), {
        fileName: safeFileName,
        mode,
        totalRows: rows.length,
        importedCount,
        updatedCount,
        duplicateCount,
        skippedCount,
        failedCount,
        importedBy: profile.email.slice(0, 160),
        createdAt: serverTimestamp(),
      });

      await addDoc(collection(db, 'audit_logs'), {
        actorUid: profile.uid,
        actorEmail: profile.email.slice(0, 160),
        action: 'EXCEL_QUESTION_IMPORT',
        targetType: 'questions',
        targetId: safeFileName.slice(0, 128),
        details: `Mode: ${mode} | Total: ${rows.length}, Imported: ${importedCount}, Updated: ${updatedCount}, Duplicates: ${duplicateCount}, Skipped: ${skippedCount}, Failed: ${failedCount}`.slice(
          0,
          600
        ),
        createdAt: serverTimestamp(),
      });

      setReport({
        fileName: safeFileName,
        totalRows: rows.length,
        importedCount,
        updatedCount,
        duplicateCount,
        skippedCount,
        failedCount,
      });

      await onImportComplete();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'questions');
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Template Download */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Excel Question Import</h2>
          <p className="mt-1 text-sm text-slate-600">
            Bulk-import multilingual NEET-UG questions (English, मराठी, हिन्दी) via .xlsx, .xls, or .csv with row validation, duplicate detection, and explicit update control.
          </p>
        </div>
        <button
          type="button"
          onClick={downloadExcelTemplate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F172A] text-white text-sm font-medium hover:bg-[#16243B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download Excel Template</span>
        </button>
      </div>

      {/* Upload & Import Mode */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFileChange(e.dataTransfer.files?.[0]);
            }}
            className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center space-y-3 hover:border-emerald-600 transition-colors"
          >
            <FileSpreadsheet className="w-10 h-10 text-slate-400 mx-auto" />
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {fileName ? `Loaded: ${fileName}` : 'Drop your Excel or CSV file here'}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Accepted: .xlsx, .xls, .csv · Max size 10 MB · Up to 2,000 rows per batch
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              className="hidden"
              onChange={(e) => handleFileChange(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Choose File</span>
            </button>
          </div>

          {parseError && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{parseError}</span>
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-semibold text-slate-900">Duplicate Handling Mode</h3>
          <div className="space-y-2.5 text-sm">
            {[
              {
                id: 'skip_duplicates' as const,
                title: 'Skip Duplicates (Safe Default)',
                desc: 'Imports new unique rows and skips matching Question_ID or English text.',
              },
              {
                id: 'update_existing' as const,
                title: 'Update Existing by Question_ID',
                desc: 'Explicitly updates questions whose Question_ID matches the bank.',
              },
              {
                id: 'insert_only' as const,
                title: 'Insert New Questions Only',
                desc: 'Never overwrites existing questions; duplicates are reported & skipped.',
              },
            ].map((opt) => (
              <label
                key={opt.id}
                className={`block p-3 rounded-lg border cursor-pointer transition-colors ${
                  mode === opt.id
                    ? 'border-emerald-600 bg-emerald-50/40'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="importMode"
                    checked={mode === opt.id}
                    onChange={() => setMode(opt.id)}
                  />
                  <span className="font-medium text-slate-900 text-xs">{opt.title}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 pl-5">{opt.desc}</p>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Post-Import Report */}
      {report && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
              <span>Import Completed — {report.fileName}</span>
            </div>
            {(report.failedCount > 0 || report.duplicateCount > 0) && (
              <button
                type="button"
                onClick={() => downloadErrorReport(rows)}
                className="text-xs font-semibold text-emerald-800 underline cursor-pointer"
              >
                Download Error Report (.xlsx)
              </button>
            )}
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 text-xs tabular-nums">
            <div>Total: <strong>{report.totalRows}</strong></div>
            <div>Imported: <strong className="text-emerald-800">{report.importedCount}</strong></div>
            <div>Updated: <strong className="text-sky-800">{report.updatedCount}</strong></div>
            <div>Duplicates: <strong className="text-amber-800">{report.duplicateCount}</strong></div>
            <div>Skipped: <strong>{report.skippedCount}</strong></div>
            <div>Failed: <strong className="text-rose-700">{report.failedCount}</strong></div>
          </div>
        </div>
      )}

      {/* Preview Table */}
      {rows.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Import Preview</h3>
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                {summary.total} rows · <span className="text-emerald-700 font-medium">{summary.readyInsert} insert</span>
                {mode === 'update_existing' && (
                  <> · <span className="text-sky-700 font-medium">{summary.readyUpdate} update</span></>
                )}
                {' · '}
                <span className="text-amber-700 font-medium">{summary.duplicates} duplicates</span>
                {' · '}
                <span className="text-rose-700 font-medium">{summary.withErrors} errors</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowOnlyIssues((v) => !v)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {showOnlyIssues ? 'Show All Rows' : 'Show Errors & Duplicates Only'}
              </button>
              {(summary.withErrors > 0 || summary.duplicates > 0) && (
                <button
                  type="button"
                  onClick={() => downloadErrorReport(rows)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-rose-300 text-rose-700 hover:bg-rose-50 cursor-pointer"
                >
                  Download Error Report
                </button>
              )}
              <button
                type="button"
                disabled={importing || (summary.readyInsert === 0 && summary.readyUpdate === 0)}
                onClick={handleConfirmImport}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer whitespace-nowrap"
              >
                {importing
                  ? 'Importing...'
                  : `Confirm Import (${summary.readyInsert + summary.readyUpdate})`}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto max-h-[460px] overflow-y-auto border border-slate-200 rounded-lg">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 sticky top-0">
                <tr>
                  <th className="p-2.5 font-medium">Skip</th>
                  <th className="p-2.5 font-medium">Row</th>
                  <th className="p-2.5 font-medium">ID / Subject</th>
                  <th className="p-2.5 font-medium">Chapter & Topic</th>
                  <th className="p-2.5 font-medium">Question & Explanation</th>
                  <th className="p-2.5 font-medium">Key</th>
                  <th className="p-2.5 font-medium">Validation Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleRows.map((row) => {
                  const hasErr = row.errors.length > 0;
                  const isDup = row.isDuplicateCode || row.isDuplicateText;
                  return (
                    <tr
                      key={row.rowNumber}
                      className={
                        hasErr
                          ? 'bg-rose-50/80'
                          : isDup
                          ? 'bg-amber-50/70'
                          : row.skip
                          ? 'opacity-50'
                          : ''
                      }
                    >
                      <td className="p-2.5">
                        <input
                          type="checkbox"
                          checked={row.skip}
                          disabled={hasErr}
                          onChange={() => toggleSkipRow(row.rowNumber)}
                        />
                      </td>
                      <td className="p-2.5 font-mono tabular-nums text-slate-500">{row.rowNumber}</td>
                      <td className="p-2.5 whitespace-nowrap">
                        <p className="font-mono text-slate-800">{row.raw.Question_ID || '(auto)'}</p>
                        <p className="text-slate-500">
                          {row.raw.Subject || '—'} · Cl. {row.raw.Class || '—'}
                        </p>
                      </td>
                      <td className="p-2.5 max-w-[180px]">
                        <p className="font-medium text-slate-900 truncate">{row.raw.Chapter || '—'}</p>
                        <p className="text-slate-500 truncate">{row.raw.Topic || '—'}</p>
                      </td>
                      <td className="p-2.5 max-w-[300px]">
                        <p className="text-slate-900 line-clamp-2">{row.raw.Question_English || '—'}</p>
                        <p className="text-slate-500 line-clamp-1 mt-0.5">
                          {row.raw.Explanation_English || 'No explanation'}
                        </p>
                      </td>
                      <td className="p-2.5 font-mono font-bold text-slate-900">
                        {row.raw.Correct_Answer || '—'}
                      </td>
                      <td className="p-2.5 max-w-[240px]">
                        {hasErr ? (
                          <span className="text-rose-700 font-medium">{row.errors.join('; ')}</span>
                        ) : isDup ? (
                          <span className="text-amber-800 font-medium">
                            {row.isDuplicateCode
                              ? mode === 'update_existing' && row.existingDocId
                                ? 'Will update existing Question_ID'
                                : 'Duplicate Question_ID (skipped)'
                              : 'Duplicate question text (skipped)'}
                          </span>
                        ) : (
                          <span className="text-emerald-700 font-medium">Valid · Ready</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Past Import Batches */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h3 className="text-base font-semibold text-slate-900">Recent Import History</h3>
        {importBatches.length === 0 ? (
          <p className="text-sm text-slate-500">No Excel import batches recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-slate-200 text-xs text-slate-500">
                <tr>
                  <th className="py-2 pr-4 font-medium">File</th>
                  <th className="py-2 pr-4 font-medium">Mode</th>
                  <th className="py-2 pr-4 font-medium text-right">Total</th>
                  <th className="py-2 pr-4 font-medium text-right">Imported</th>
                  <th className="py-2 pr-4 font-medium text-right">Updated</th>
                  <th className="py-2 pr-4 font-medium text-right">Dup / Skip / Fail</th>
                  <th className="py-2 pr-4 font-medium">By</th>
                  <th className="py-2 font-medium text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {importBatches.map((b) => (
                  <tr key={b.id}>
                    <td className="py-2.5 pr-4 font-medium text-slate-900">{b.fileName}</td>
                    <td className="py-2.5 pr-4 text-xs text-slate-600">{b.mode}</td>
                    <td className="py-2.5 pr-4 text-right font-mono">{b.totalRows}</td>
                    <td className="py-2.5 pr-4 text-right font-mono text-emerald-700">{b.importedCount}</td>
                    <td className="py-2.5 pr-4 text-right font-mono text-sky-700">{b.updatedCount}</td>
                    <td className="py-2.5 pr-4 text-right font-mono text-xs text-slate-600">
                      {b.duplicateCount} / {b.skippedCount} / {b.failedCount}
                    </td>
                    <td className="py-2.5 pr-4 text-xs text-slate-600">{b.importedBy}</td>
                    <td className="py-2.5 text-right text-xs text-slate-500 whitespace-nowrap">
                      {formatFirestoreDate(b.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
