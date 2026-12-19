import React, { useState, useMemo } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { Search, ArrowRight, GraduationCap, RotateCcw } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ACADEMIC_FACULTIES, ALL_PROGRAMMES } from '../data/institutionalData';

export const ProgrammesPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [facultyFilter, setFacultyFilter] = useState('ALL');
  const [degreeFilter, setDegreeFilter] = useState('ALL');

  const degrees = useMemo(() => Array.from(new Set(ALL_PROGRAMMES.map((p) => p.degree))), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PROGRAMMES.filter((p) => {
      if (facultyFilter !== 'ALL' && p.facultyId !== facultyFilter) return false;
      if (degreeFilter !== 'ALL' && p.degree !== degreeFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.facultyName.toLowerCase().includes(q) ||
        p.overview.toLowerCase().includes(q) ||
        p.careerPaths.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [query, facultyFilter, degreeFilter]);

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Academics', to: '/faculties' }, { label: 'Programmes Catalogue' }]}
        badge={`${ALL_PROGRAMMES.length} NUC CCMAS Degree Programmes`}
        title="Undergraduate Degree Programmes"
        subtitle="Search and filter every degree programme offered across FUATech’s seven academic faculties, including UTME subject combinations, cut-off marks, and career pathways."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Filter Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#d9dfd9] grid sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-5 relative">
            <Search className="w-4 h-4 text-[#525e57] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by programme, skill, or career..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-sm focus:border-[#006B3C] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-4">
            <select
              value={facultyFilter}
              onChange={(e) => setFacultyFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-sm font-medium focus:border-[#006B3C] focus:outline-none"
            >
              <option value="ALL">All 7 Faculties ({ALL_PROGRAMMES.length})</option>
              {ACADEMIC_FACULTIES.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.shortName} ({f.programmes.length})
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <select
              value={degreeFilter}
              onChange={(e) => setDegreeFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-sm font-medium focus:border-[#006B3C] focus:outline-none"
            >
              <option value="ALL">All Degrees</option>
              {degrees.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-1 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFacultyFilter('ALL');
                setDegreeFilter('ALL');
              }}
              className="p-2.5 rounded-xl border border-[#d9dfd9] text-[#525e57] hover:text-[#004d2b] hover:border-[#006B3C] cursor-pointer"
              title="Reset filters"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="text-xs font-semibold text-[#525e57]">
          Showing <strong className="text-[#004d2b]">{filtered.length}</strong> of {ALL_PROGRAMMES.length} accredited programmes
        </div>

        {/* Programme Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((prog) => (
            <Link
              key={prog.slug}
              to={`/programme/${prog.slug}`}
              className="group p-5 rounded-2xl bg-white border border-[#d9dfd9] hover:border-[#006B3C] transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-[#e8f5ee] text-[#006B3C] font-bold">
                    {prog.facultyCode} • {prog.degree}
                  </span>
                  <span className="font-semibold text-[#C8962A]">Cut-Off: {prog.utmeCutOff}</span>
                </div>
                <h3 className="font-editorial text-xl font-semibold text-[#004d2b] group-hover:text-[#006B3C] leading-snug">
                  {prog.name}
                </h3>
                <p className="text-xs text-[#525e57] line-clamp-2 leading-relaxed">{prog.overview}</p>
              </div>
              <div className="pt-3 border-t border-[#eceee9] flex items-center justify-between text-xs">
                <span className="text-[#525e57]">{prog.duration.split('/')[0].trim()}</span>
                <span className="font-bold text-[#006B3C] inline-flex items-center gap-1">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="p-10 text-center rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
            <GraduationCap className="w-8 h-8 text-[#C8962A] mx-auto" />
            <div className="font-editorial text-xl font-semibold text-[#004d2b]">No matching programmes found</div>
            <p className="text-xs text-[#525e57]">Try broadening your search keyword or switching faculty filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};
