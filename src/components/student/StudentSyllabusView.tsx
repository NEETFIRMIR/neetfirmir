import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronRight, Code2, Lock, Maximize2, RotateCw, X } from 'lucide-react';
import { formatFirestoreDate } from '../../lib/firebase';
import type { Language, SubjectName, SyllabusItemDoc, UserProfile } from '../../types';
import { prepareSandboxedHtml } from '../../utils/studyMaterialIO';

interface Props {
  lang: Language;
  profile: UserProfile;
  syllabusItems: SyllabusItemDoc[];
  onOpenPlans: () => void;
}

export const StudentSyllabusView: React.FC<Props> = ({
  lang,
  profile,
  syllabusItems,
  onOpenPlans,
}) => {
  const isPremium = profile.membershipPlan !== 'FREE' || profile.role !== 'student';

  const [subjectFilter, setSubjectFilter] = useState<'All' | SubjectName | 'General'>('All');
  const [classFilter, setClassFilter] = useState<'All' | '11' | '12'>('All');

  const activeItems = useMemo(
    () => syllabusItems.filter((i) => i.isActive),
    [syllabusItems]
  );

  const filtered = useMemo(() => {
    return activeItems.filter((item) => {
      if (subjectFilter !== 'All' && item.subject !== subjectFilter && item.subject !== 'General') return false;
      if (classFilter !== 'All' && item.classLevel !== 'All' && item.classLevel !== classFilter) return false;
      return true;
    });
  }, [activeItems, subjectFilter, classFilter]);

  const [selectedItem, setSelectedItem] = useState<SyllabusItemDoc | null>(filtered[0] || null);
  const [htmlReloadKey, setHtmlReloadKey] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  // Keep selected item synchronized
  React.useEffect(() => {
    if (!selectedItem && filtered.length > 0) {
      setSelectedItem(filtered[0]);
    } else if (selectedItem && !filtered.some((i) => i.id === selectedItem.id)) {
      setSelectedItem(filtered[0] || null);
    }
  }, [filtered, selectedItem]);

  const locked = Boolean(selectedItem?.isPremium && !isPremium);
  const safeHtml = useMemo(
    () => (selectedItem?.contentHtml ? prepareSandboxedHtml(selectedItem.contentHtml) : ''),
    [selectedItem?.contentHtml]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
            {lang === 'mr' ? 'अभ्यासक्रम व नोट्स (Syllabus)' : lang === 'hi' ? 'पाठ्यक्रम एवं नोट्स' : 'Syllabus & Live Notes'}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {lang === 'mr'
              ? 'अधिकृत अभ्यासक्रम, वेळापत्रक आणि अ‍ॅडमिनने प्रकाशित केलेल्या थेट HTML नोट्स।'
              : 'Official exam syllabus, roadmaps, and live HTML study notes published by administrators.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as 'All' | SubjectName | 'General')}
            className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg font-medium"
          >
            <option value="All">All Subjects</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Biology">Biology</option>
            <option value="General">General / NEET</option>
          </select>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value as 'All' | '11' | '12')}
            className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg font-medium"
          >
            <option value="All">All Classes</option>
            <option value="11">Class 11</option>
            <option value="12">Class 12</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No syllabus items published for these filters yet.
            </div>
          ) : (
            filtered.map((item) => {
              const active = item.id === selectedItem?.id;
              const isLocked = Boolean(item.isPremium && !isPremium);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedItem(item);
                    setFullscreen(false);
                  }}
                  className={`w-full text-left p-4 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                    active ? 'bg-[#0F172A] text-white' : 'hover:bg-slate-50 text-slate-900'
                  }`}
                >
                  <div className="min-w-0">
                    <div className={`text-xs ${active ? 'text-emerald-300' : 'text-slate-500'}`}>
                      {item.subject} · Class {item.classLevel}
                      {item.contentHtml && (
                        <span className={active ? 'text-indigo-200 font-semibold' : 'text-indigo-700 font-semibold'}>
                          {' '}· HTML Note
                        </span>
                      )}
                    </div>
                    <p className="font-semibold text-sm mt-1 truncate">{item.titleEn}</p>
                    {item.descriptionEn && (
                      <p className={`text-xs mt-1 line-clamp-1 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                        {item.descriptionEn}
                      </p>
                    )}
                  </div>
                  {isLocked ? (
                    <Lock className={`w-4 h-4 shrink-0 mt-1 ${active ? 'text-amber-300' : 'text-amber-600'}`} />
                  ) : (
                    <ChevronRight className={`w-4 h-4 shrink-0 mt-1 ${active ? 'text-white' : 'text-slate-400'}`} />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          {!selectedItem ? (
            <div className="py-16 text-center space-y-3">
              <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">Select a syllabus topic from the list.</p>
            </div>
          ) : locked ? (
            <div className="py-12 text-center max-w-md mx-auto">
              <Lock className="w-10 h-10 text-amber-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#0F172A]">Premium Syllabus Item</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                This syllabus item is reserved for Monthly, Quarterly, and Yearly Premium members. Upgrade your membership to view it immediately.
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
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <p className="text-xs text-slate-500">
                    {selectedItem.subject} / Class {selectedItem.classLevel}
                    {selectedItem.updatedAt && (
                      <span className="ml-2 text-slate-400">· Updated {formatFirestoreDate(selectedItem.updatedAt)}</span>
                    )}
                  </p>
                  <h2 className="text-2xl font-bold text-[#0F172A] mt-1">
                    {selectedItem.titleEn}
                  </h2>
                </div>
                {selectedItem.contentHtml && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setHtmlReloadKey((k) => k + 1)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      Reload
                    </button>
                    <button
                      type="button"
                      onClick={() => setFullscreen(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] rounded-lg hover:bg-slate-800 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      Full Screen
                    </button>
                  </div>
                )}
              </div>

              {selectedItem.descriptionEn && (
                <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {selectedItem.descriptionEn}
                </div>
              )}

              {selectedItem.contentHtml && (
                <div className="border border-slate-200 rounded-xl overflow-hidden bg-white mt-4">
                  <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Code2 className="w-4 h-4 text-indigo-700" />
                      Live HTML Study Notes
                    </span>
                    <span className={selectedItem.isPremium ? 'text-amber-700' : 'text-emerald-700'}>
                      {selectedItem.isPremium ? 'Premium' : 'Free'}
                    </span>
                  </div>
                  <iframe
                    key={`${selectedItem.id}-${htmlReloadKey}`}
                    title={selectedItem.titleEn}
                    srcDoc={safeHtml}
                    sandbox="allow-scripts allow-forms allow-popups allow-modals"
                    referrerPolicy="no-referrer"
                    className="w-full h-[540px] bg-white border-0"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {fullscreen && selectedItem?.contentHtml && !locked && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-[1px] flex flex-col p-2 sm:p-4">
          <div className="bg-white rounded-2xl border border-slate-200 flex-1 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-4 py-2.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
              <p className="text-sm font-bold text-[#0F172A] truncate">{selectedItem.titleEn}</p>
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
                  onClick={() => setFullscreen(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] rounded-lg hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Exit Full Screen
                </button>
              </div>
            </div>
            <iframe
              key={`fs-syl-${selectedItem.id}-${htmlReloadKey}`}
              title={selectedItem.titleEn}
              srcDoc={safeHtml}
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
