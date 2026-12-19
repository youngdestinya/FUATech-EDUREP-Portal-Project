import React, { useState, useMemo } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { Search, ArrowRight, GraduationCap, RotateCcw } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ACADEMIC_FACULTIES, ALL_PROGRAMMES } from '../data/institutionalData';
import { getProgrammeVisual } from '../data/programmeVisuals';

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
          {filtered.map((prog) => {
            const visual = getProgrammeVisual(prog.slug, GraduationCap);
            const ProgIcon = visual.icon;

            return (
              <Link
                key={prog.slug}
                to={`/programme/${prog.slug}`}
                className="group relative p-5 rounded-2xl border backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg flex flex-col justify-between gap-4 overflow-hidden min-w-0"
                style={{
                  background: `linear-gradient(145deg, rgba(${visual.rgb}, 0.14) 0%, rgba(255, 255, 255, 0.74) 56%, rgba(${visual.rgb}, 0.09) 100%)`,
                  borderColor: `rgba(${visual.rgb}, 0.26)`,
                  boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 6px 18px -12px rgba(${visual.rgb}, 0.35)`,
                }}
              >
                {/* Delicate top translucent color accent bar */}
                <span
                  className="absolute inset-x-0 top-0 h-[3px] opacity-85 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, ${visual.accent}, rgba(${visual.rgb}, 0.4))`,
                  }}
                />

                {/* Subtle ambient translucent color glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-45 group-hover:opacity-70 transition-opacity duration-300"
                  style={{ backgroundColor: `rgba(${visual.rgb}, 0.22)` }}
                />

                <div className="relative space-y-3 pt-0.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span
                      className="px-2.5 py-0.5 rounded-md font-bold shrink-0 backdrop-blur-xs"
                      style={{
                        backgroundColor: `rgba(${visual.rgb}, 0.14)`,
                        color: visual.deep,
                        border: `1px solid rgba(${visual.rgb}, 0.2)`,
                      }}
                    >
                      {prog.facultyCode} • {prog.degree}
                    </span>
                    <span className="font-semibold text-[#9a6e14] shrink-0">Cut-Off: {prog.utmeCutOff}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: `rgba(${visual.rgb}, 0.15)`,
                        color: visual.accent,
                        border: `1px solid rgba(${visual.rgb}, 0.24)`,
                        boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.65)',
                      }}
                    >
                      <ProgIcon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-[#14231b] leading-snug pt-0.5">
                      {prog.name}
                    </h3>
                  </div>

                  <p className="text-xs text-[#4a5a51] line-clamp-2 leading-relaxed">{prog.overview}</p>
                </div>

                <div
                  className="relative pt-3 border-t flex items-center justify-between text-xs"
                  style={{ borderColor: `rgba(${visual.rgb}, 0.16)` }}
                >
                  <span className="text-[#4a5a51] font-medium">{prog.duration.split('/')[0].trim()}</span>
                  <span
                    className="font-bold inline-flex items-center gap-1"
                    style={{ color: visual.accent }}
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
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
