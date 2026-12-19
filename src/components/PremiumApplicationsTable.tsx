import React from 'react';
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  FileText,
  FolderOpen,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import {
  eligibilityBadgeClass,
  formatDateTime,
  stageBadgeClass,
  type RecruitmentApplication,
} from '../types/recruitment';

interface Props {
  apps: RecruitmentApplication[];
  loading: boolean;
  blindMode: boolean;
  sortOrder: 'newest' | 'oldest';
  onToggleSortOrder: () => void;
  selectedIds?: string[];
  onToggleSelectAll?: () => void;
  onToggleSelectOne?: (refId: string) => void;
  onOpenDossier: (refId: string) => void;
  showSelection?: boolean;
}

function cadreBadgeClass(category: string): string {
  if (category === 'Academic Staff') {
    return 'bg-emerald-100 text-emerald-900 border-emerald-300';
  }
  if (category === 'Library Staff') {
    return 'bg-indigo-100 text-indigo-900 border-indigo-300';
  }
  return 'bg-amber-100 text-amber-950 border-amber-300';
}

function rowAccentBorder(status: string): string {
  switch (status) {
    case 'Recommended':
      return 'border-l-4 border-l-[#004d2b]';
    case 'Shortlisted':
      return 'border-l-4 border-l-emerald-500';
    case 'Interview Invited':
      return 'border-l-4 border-l-amber-500';
    case 'Under Review':
    case 'Screened':
      return 'border-l-4 border-l-sky-500';
    case 'Not Shortlisted':
      return 'border-l-4 border-l-rose-400';
    default:
      return 'border-l-4 border-l-[#C8962A]';
  }
}

function avatarColors(category: string): string {
  if (category === 'Academic Staff') return 'bg-[#004d2b] text-[#e8b84b]';
  if (category === 'Library Staff') return 'bg-indigo-700 text-white';
  return 'bg-[#C8962A] text-[#062516]';
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const PremiumApplicationsTable: React.FC<Props> = ({
  apps,
  loading,
  blindMode,
  sortOrder,
  onToggleSortOrder,
  selectedIds = [],
  onToggleSelectAll,
  onToggleSelectOne,
  onOpenDossier,
  showSelection = true,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-[#c5d9cd] shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1060px]">
          <thead>
            <tr className="bg-gradient-to-r from-[#062516] via-[#004d2b] to-[#006B3C] text-white text-[11px] font-bold tracking-wide">
              {showSelection && (
                <th className="py-3.5 px-3 w-10">
                  <input
                    type="checkbox"
                    checked={apps.length > 0 && selectedIds.length === apps.length}
                    onChange={onToggleSelectAll}
                    aria-label="Select all applications"
                    className="accent-[#e8b84b] w-4 h-4 cursor-pointer"
                  />
                </th>
              )}
              <th className="py-3.5 px-3 w-10 text-[#e8b84b]">#</th>
              <th className="py-3.5 px-3">
                <button
                  type="button"
                  onClick={onToggleSortOrder}
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#e8b84b] cursor-pointer"
                  title="Toggle sort by submission date & time"
                >
                  <span>Submitted Date &amp; Time</span>
                  {sortOrder === 'newest' ? (
                    <ArrowDownWideNarrow className="w-3.5 h-3.5 text-[#e8b84b]" />
                  ) : (
                    <ArrowUpNarrowWide className="w-3.5 h-3.5 text-[#e8b84b]" />
                  )}
                </button>
              </th>
              <th className="py-3.5 px-3">Applicant &amp; Contact</th>
              <th className="py-3.5 px-3">Cadre, Position &amp; Dept</th>
              <th className="py-3.5 px-3">Qualification &amp; Origin</th>
              <th className="py-3.5 px-3">Docs &amp; Referees</th>
              <th className="py-3.5 px-3">Screening &amp; A&amp;PC</th>
              <th className="py-3.5 px-3">Stage</th>
              <th className="py-3.5 px-3 text-right">Dossier</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#e3ece6] text-xs">
            {apps.length === 0 ? (
              <tr>
                <td colSpan={showSelection ? 10 : 9} className="py-14 text-center text-[#47594e]">
                  {loading
                    ? 'Loading submitted applications from SQLite WAL vault...'
                    : 'No recruitment applications match your current filter.'}
                </td>
              </tr>
            ) : (
              apps.map((app, index) => {
                const displayName = blindMode ? `Candidate ${app.refId}` : app.fullName;
                const docCount = [
                  app.documents?.applicationLetter,
                  app.documents?.cv,
                  app.documents?.supportingDocs,
                ].filter(Boolean).length;
                const refDone = app.referees.filter((r) => r.status === 'Submitted').length;
                const refTotal = app.referees.length;

                return (
                  <tr
                    key={app.refId}
                    onClick={() => onOpenDossier(app.refId)}
                    className={`${rowAccentBorder(app.status)} ${
                      index % 2 === 0 ? 'bg-white' : 'bg-[#f8fbf9]'
                    } hover:bg-[#e8f5ee]/80 transition-colors cursor-pointer group`}
                  >
                    {showSelection && (
                      <td
                        className="py-3.5 px-3"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(app.refId)}
                          onChange={() => onToggleSelectOne?.(app.refId)}
                          aria-label={`Select ${app.refId}`}
                          className="accent-[#004d2b] w-4 h-4 cursor-pointer"
                        />
                      </td>
                    )}

                    <td className="py-3.5 px-3 font-bold text-[#47594e] tabular-nums">
                      {index + 1}
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <div className="font-bold text-[#102419] tabular-nums">
                        {formatDateTime(app.submittedAt)}
                      </div>
                      <span className="inline-block mt-1 font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#e8f5ee] text-[#004d2b] border border-[#c5d9cd]">
                        {app.refId}
                      </span>
                    </td>

                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0 shadow-xs ${avatarColors(app.category)}`}
                        >
                          {blindMode ? 'BR' : getInitials(app.fullName)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-[#004d2b] group-hover:underline truncate max-w-[200px]">
                            {displayName}
                          </div>
                          <div className="text-[11px] text-[#47594e] truncate max-w-[210px]">
                            {blindMode ? 'Identity masked (Blind Review)' : app.email}
                          </div>
                          {!blindMode && app.phone && (
                            <div className="text-[10px] text-[#54685d] inline-flex items-center gap-1 mt-0.5">
                              <Phone className="w-2.5 h-2.5 text-[#006B3C]" />
                              {app.phone}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border ${cadreBadgeClass(app.category)}`}
                      >
                        {app.category}
                      </span>
                      <div className="font-bold text-[#102419] mt-1">
                        {app.position}{' '}
                        <span className="font-semibold text-[#006B3C]">({app.scale})</span>
                      </div>
                      {app.department && (
                        <div className="text-[11px] text-[#47594e]">Dept. of {app.department}</div>
                      )}
                    </td>

                    <td className="py-3.5 px-3">
                      <div className="font-semibold text-[#102419]">
                        {app.highestQualification || '—'}
                        {app.gradeClass ? ` (${app.gradeClass})` : ''}
                      </div>
                      <div className="text-[11px] text-[#47594e]">
                        {app.yearsExperience || '0'} yr(s) cognate exp
                        {app.professionalBody ? ` · ${app.professionalBody}` : ''}
                      </div>
                      {!blindMode && app.stateOfOrigin && (
                        <div className="text-[10px] text-[#006B3C] font-semibold inline-flex items-center gap-1 mt-0.5">
                          <MapPin className="w-2.5 h-2.5" />
                          {app.stateOfOrigin} · {app.geoZone}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 border border-sky-200 w-fit">
                          <FileText className="w-3 h-3" />
                          {docCount} File{docCount === 1 ? '' : 's'}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md border w-fit ${
                            refDone === refTotal && refTotal > 0
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-amber-50 text-amber-900 border-amber-200'
                          }`}
                        >
                          <Users className="w-3 h-3" />
                          {refDone}/{refTotal} Refs
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${eligibilityBadgeClass(app.eligibilityStatus)}`}
                      >
                        {app.eligibilityStatus} ({app.eligibilityScore}%)
                      </span>
                      <div className="w-28 h-1.5 rounded-full bg-[#e3ece6] overflow-hidden mt-1.5">
                        <div
                          className={`h-full rounded-full ${
                            app.eligibilityScore >= 80
                              ? 'bg-emerald-600'
                              : app.eligibilityScore >= 60
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                          }`}
                          style={{ width: `${app.eligibilityScore}%` }}
                        />
                      </div>
                      <div className="text-[10px] font-bold text-[#004d2b] mt-1 tabular-nums">
                        A&amp;PC: {app.compositeScore !== null ? `${app.compositeScore.toFixed(2)} / 5.00` : 'Unscored'}
                      </div>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold border ${stageBadgeClass(app.status)}`}
                      >
                        {app.status}
                      </span>
                    </td>

                    <td
                      className="py-3.5 px-3 text-right whitespace-nowrap"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenDossier(app.refId);
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenDossier(app.refId)}
                        className="min-h-[34px] px-3.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <FolderOpen className="w-3.5 h-3.5 text-[#e8b84b]" />
                        Full Dossier
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
