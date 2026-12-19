import React, { useMemo, useState } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Printer,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ACADEMIC_POSITIONS,
  HIRING_DEPARTMENTS,
  LIBRARY_POSITIONS,
  NON_TEACHING_POSITIONS,
  type RecruitmentCategory,
} from '../data/recruitmentData';

type SectionFilter = 'all' | 'academic' | 'library' | 'non-teaching' | 'departments' | 'apply';
type ScaleFilter = 'ALL' | 'CONTISS' | 'CONMESS' | 'CONHESS';

function applyHref(category: RecruitmentCategory, position: string): string {
  return `/vacancies?category=${encodeURIComponent(category)}&position=${encodeURIComponent(position)}`;
}

export const CareerPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState<SectionFilter>('all');
  const [scaleFilter, setScaleFilter] = useState<ScaleFilter>('ALL');

  const q = searchQuery.trim().toLowerCase();

  const filteredAcademic = useMemo(
    () =>
      ACADEMIC_POSITIONS.filter(
        (p) => !q || `${p.position} ${p.scale} ${p.qualification}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredLibrary = useMemo(
    () =>
      LIBRARY_POSITIONS.filter(
        (p) => !q || `${p.position} ${p.scale} ${p.qualification}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredNonTeaching = useMemo(
    () =>
      NON_TEACHING_POSITIONS.filter((p) => {
        if (scaleFilter !== 'ALL' && p.scale !== scaleFilter) return false;
        if (!q) return true;
        return `${p.position} ${p.scale} GL ${p.gl} ${p.scale} ${p.gl} ${p.qualification}`
          .toLowerCase()
          .includes(q);
      }),
    [q, scaleFilter]
  );

  const filteredDepartments = useMemo(
    () => HIRING_DEPARTMENTS.filter((d) => !q || d.toLowerCase().includes(q)),
    [q]
  );

  const showSection = (sec: Exclude<SectionFilter, 'all'>) =>
    activeSection === 'all' || activeSection === sec;

  return (
    <div className="bg-[#f5f5f2] text-[#102419] overflow-x-clip">
      <PageHero
        crumbs={[{ label: 'Administration', to: '/about' }, { label: 'Careers & Staff Vacancies' }]}
        badge="Office of the Registrar · Official Recruitment Advertisement"
        title="Advertisement for Academic & Non-Teaching Staff Vacancies"
        subtitle="Applications are invited from suitably qualified candidates to fill vacancies in the indicated Academic Departments and Non-Teaching positions of the Federal University of Agriculture and Technology (FUATech), Obio Akpa, Akwa Ibom State."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Executive Recruitment Snapshot */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {[
            { label: 'Academic Staff', value: '6 Ranks', sub: 'CONUASS 2 – 7', icon: GraduationCap, tab: 'academic' as SectionFilter },
            { label: 'Library Staff', value: '4 Cadres', sub: 'CONUASS 2 – 5', icon: BookOpen, tab: 'library' as SectionFilter },
            { label: 'Non-Teaching', value: '36 Roles', sub: 'CONTISS / CONMESS / CONHESS', icon: Briefcase, tab: 'non-teaching' as SectionFilter },
            { label: 'Hiring Depts', value: '25 Depts', sub: 'Across 7 Faculties', icon: Building2, tab: 'departments' as SectionFilter },
            { label: 'Closing Window', value: '6 Weeks', sub: 'From Date of Advert', icon: Clock, tab: 'apply' as SectionFilter },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <button
                key={stat.label}
                type="button"
                onClick={() => setActiveSection(stat.tab)}
                className="p-4 sm:p-5 rounded-2xl bg-white border border-[#d9dfd9] hover:border-[#006B3C]/60 transition-colors text-left cursor-pointer shadow-xs"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#47594e]">
                    {stat.label}
                  </span>
                  <Icon className="w-4 h-4 text-[#006B3C] shrink-0" />
                </div>
                <div className="font-editorial text-xl sm:text-2xl font-bold text-[#004d2b]">{stat.value}</div>
                <div className="text-[11px] text-[#525e57] mt-0.5 truncate">{stat.sub}</div>
              </button>
            );
          })}
        </div>

        {/* Search, Section Tabs & Online Application CTA Bar */}
        <div className="no-print p-4 sm:p-5 rounded-2xl bg-white border border-[#d9dfd9] shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#47594e] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search positions, scales (CONUASS, CONTISS, CONMESS, CONHESS), or departments..."
                className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm text-[#102419] focus:outline-none focus:border-[#006B3C]"
              />
            </div>

            <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
              <Link
                to="/vacancies"
                className="min-h-[46px] px-4 rounded-xl bg-[#006B3C] hover:bg-[#004d2b] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <ClipboardCheck className="w-4 h-4 text-[#e8b84b] shrink-0" />
                <span>Apply Online</span>
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[46px] px-4 rounded-xl bg-[#f4f7f5] hover:bg-[#e8f5ee] border border-[#c5d9cd] text-[#004d2b] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-[#006B3C] shrink-0" />
                <span>Print Notice</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#e5ece7]">
            {[
              { id: 'all' as SectionFilter, label: 'All Sections' },
              { id: 'academic' as SectionFilter, label: `A. Academic (${filteredAcademic.length})` },
              { id: 'library' as SectionFilter, label: `B. Library (${filteredLibrary.length})` },
              { id: 'non-teaching' as SectionFilter, label: `C. Non-Teaching (${filteredNonTeaching.length})` },
              { id: 'departments' as SectionFilter, label: `D. Departments (${filteredDepartments.length})` },
              { id: 'apply' as SectionFilter, label: 'E. How to Apply' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  activeSection === tab.id
                    ? 'bg-[#004d2b] text-white shadow-xs'
                    : 'bg-[#f4f7f5] text-[#004d2b] hover:bg-[#e8f5ee]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* =================================================================
            SECTION A: ACADEMIC STAFF POSITIONS
           ================================================================= */}
        {showSection('academic') && (
          <section className="rounded-2xl bg-white border border-[#d9dfd9] overflow-hidden shadow-xs">
            <div className="bg-[#004d2b] text-white px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-[#e8b84b]" />
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold">
                  A. Academic Staff Positions
                </h2>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/15 text-emerald-100">
                CONUASS 2 – CONUASS 7
              </span>
            </div>

            <div className="p-4 sm:p-6 space-y-5">
              {filteredAcademic.length === 0 ? (
                <p className="text-sm text-[#525e57]">No academic positions match your search query.</p>
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="md:hidden space-y-3">
                    {filteredAcademic.map((item) => (
                      <div key={item.position} className="p-4 rounded-xl bg-[#f7faf8] border border-[#d9dfd9] space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-xs font-bold text-[#525e57] mr-1.5">{item.sn}</span>
                            <span className="text-base font-bold text-[#004d2b]">{item.position}</span>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-md bg-[#e8f5ee] text-[#004d2b] text-xs font-bold shrink-0">
                            {item.scale}
                          </span>
                        </div>
                        <p className="text-sm text-[#425248] leading-relaxed">{item.qualification}</p>
                        <Link
                          to={applyHref('Academic Staff', item.position)}
                          className="no-print inline-flex items-center gap-1.5 text-xs font-bold text-[#006B3C] hover:text-[#004d2b]"
                        >
                          <span>Apply for {item.position}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block overflow-x-auto rounded-xl border border-[#d9dfd9]">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#006B3C] text-white text-xs uppercase tracking-wider">
                          <th className="py-3 px-4 font-bold w-16">S/N</th>
                          <th className="py-3 px-4 font-bold min-w-[170px]">Position</th>
                          <th className="py-3 px-4 font-bold w-32">Salary Scale</th>
                          <th className="py-3 px-4 font-bold">Qualification Requirements</th>
                          <th className="no-print py-3 px-4 font-bold w-28 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e5ece7] text-sm">
                        {filteredAcademic.map((item, idx) => (
                          <tr key={item.position} className={idx % 2 === 1 ? 'bg-[#f7faf8]' : 'bg-white'}>
                            <td className="py-3.5 px-4 font-semibold text-[#004d2b] align-top">{item.sn}</td>
                            <td className="py-3.5 px-4 font-bold text-[#004d2b] align-top">{item.position}</td>
                            <td className="py-3.5 px-4 align-top">
                              <span className="inline-block px-2.5 py-1 rounded-md bg-[#e8f5ee] text-[#004d2b] text-xs font-bold whitespace-nowrap">
                                {item.scale}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-[#425248] leading-relaxed align-top">
                              {item.qualification}
                            </td>
                            <td className="no-print py-3.5 px-4 text-right align-top">
                              <Link
                                to={applyHref('Academic Staff', item.position)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold whitespace-nowrap"
                              >
                                Apply <ArrowRight className="w-3 h-3 text-[#e8b84b]" />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#faf6ea] border border-[#C8962A]/40 text-sm text-[#004d2b]">
                <Sparkles className="w-4 h-4 text-[#C8962A] shrink-0" />
                <span className="italic font-medium">
                  Evidence of global visibility will be an added advantage.
                </span>
              </div>
            </div>
          </section>
        )}

        {/* =================================================================
            SECTION B: LIBRARY STAFF POSITIONS
           ================================================================= */}
        {showSection('library') && (
          <section className="rounded-2xl bg-white border border-[#d9dfd9] overflow-hidden shadow-xs">
            <div className="bg-[#004d2b] text-white px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#e8b84b]" />
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold">
                  B. Library Staff Positions
                </h2>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/15 text-emerald-100">
                CONUASS 2 – CONUASS 5 · LRCN
              </span>
            </div>

            <div className="p-4 sm:p-6">
              {filteredLibrary.length === 0 ? (
                <p className="text-sm text-[#525e57]">No library positions match your search query.</p>
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="md:hidden space-y-3">
                    {filteredLibrary.map((item) => (
                      <div key={item.position} className="p-4 rounded-xl bg-[#f7faf8] border border-[#d9dfd9] space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-xs font-bold text-[#525e57] mr-1.5">{item.sn}.</span>
                            <span className="text-base font-bold text-[#004d2b]">{item.position}</span>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-md bg-[#e8f5ee] text-[#004d2b] text-xs font-bold shrink-0">
                            {item.scale}
                          </span>
                        </div>
                        <p className="text-sm text-[#425248] leading-relaxed">{item.qualification}</p>
                        <Link
                          to={applyHref('Library Staff', item.position)}
                          className="no-print inline-flex items-center gap-1.5 text-xs font-bold text-[#006B3C] hover:text-[#004d2b]"
                        >
                          <span>Apply for {item.position}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block overflow-x-auto rounded-xl border border-[#d9dfd9]">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#006B3C] text-white text-xs uppercase tracking-wider">
                          <th className="py-3 px-4 font-bold w-16">S/N</th>
                          <th className="py-3 px-4 font-bold min-w-[170px]">Position</th>
                          <th className="py-3 px-4 font-bold w-32">Salary Scale</th>
                          <th className="py-3 px-4 font-bold">Qualification Requirements</th>
                          <th className="no-print py-3 px-4 font-bold w-28 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e5ece7] text-sm">
                        {filteredLibrary.map((item, idx) => (
                          <tr key={item.position} className={idx % 2 === 1 ? 'bg-[#f7faf8]' : 'bg-white'}>
                            <td className="py-3.5 px-4 font-semibold text-[#004d2b] align-top">{item.sn}</td>
                            <td className="py-3.5 px-4 font-bold text-[#004d2b] align-top">{item.position}</td>
                            <td className="py-3.5 px-4 align-top">
                              <span className="inline-block px-2.5 py-1 rounded-md bg-[#e8f5ee] text-[#004d2b] text-xs font-bold whitespace-nowrap">
                                {item.scale}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-[#425248] leading-relaxed align-top">
                              {item.qualification}
                            </td>
                            <td className="no-print py-3.5 px-4 text-right align-top">
                              <Link
                                to={applyHref('Library Staff', item.position)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold whitespace-nowrap"
                              >
                                Apply <ArrowRight className="w-3 h-3 text-[#e8b84b]" />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        {/* =================================================================
            SECTION C: NON-TEACHING STAFF POSITIONS
           ================================================================= */}
        {showSection('non-teaching') && (
          <section className="rounded-2xl bg-white border border-[#d9dfd9] overflow-hidden shadow-xs">
            <div className="bg-[#004d2b] text-white px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-[#e8b84b]" />
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold">
                  C. Non-Teaching Staff Positions
                </h2>
              </div>
              <div className="no-print flex flex-wrap items-center gap-1.5">
                {(['ALL', 'CONTISS', 'CONMESS', 'CONHESS'] as ScaleFilter[]).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setScaleFilter(sc)}
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      scaleFilter === sc
                        ? 'bg-[#e8b84b] text-[#062516]'
                        : 'bg-white/15 text-emerald-100 hover:bg-white/25'
                    }`}
                  >
                    {sc === 'ALL' ? 'All Scales (36)' : sc}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {filteredNonTeaching.length === 0 ? (
                <p className="text-sm text-[#525e57]">No non-teaching positions match your search filter.</p>
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="md:hidden space-y-3">
                    {filteredNonTeaching.map((item) => (
                      <div key={item.sn} className="p-4 rounded-xl bg-[#f7faf8] border border-[#d9dfd9] space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-xs font-bold text-[#525e57] mr-1.5">{item.sn}.</span>
                            <span className="text-base font-bold text-[#004d2b]">{item.position}</span>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-xs font-bold shrink-0 ${
                              item.scale === 'CONMESS'
                                ? 'bg-amber-50 text-amber-900 border border-amber-200'
                                : item.scale === 'CONHESS'
                                  ? 'bg-sky-50 text-sky-900 border border-sky-200'
                                  : 'bg-[#e8f5ee] text-[#004d2b]'
                            }`}
                          >
                            {item.scale} {item.gl}
                          </span>
                        </div>
                        <p className="text-sm text-[#425248] leading-relaxed">{item.qualification}</p>
                        <Link
                          to={applyHref('Non-Teaching Staff', item.position)}
                          className="no-print inline-flex items-center gap-1.5 text-xs font-bold text-[#006B3C] hover:text-[#004d2b]"
                        >
                          <span>Apply Online</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block overflow-x-auto rounded-xl border border-[#d9dfd9]">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#006B3C] text-white text-xs uppercase tracking-wider">
                          <th className="py-3 px-4 font-bold w-14">S/N</th>
                          <th className="py-3 px-4 font-bold min-w-[200px]">Position</th>
                          <th className="py-3 px-4 font-bold w-16 text-center">GL</th>
                          <th className="py-3 px-4 font-bold w-28">Scale</th>
                          <th className="py-3 px-4 font-bold">Qualification Requirements</th>
                          <th className="no-print py-3 px-4 font-bold w-28 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e5ece7] text-sm">
                        {filteredNonTeaching.map((item, idx) => (
                          <tr key={item.sn} className={idx % 2 === 1 ? 'bg-[#f7faf8]' : 'bg-white'}>
                            <td className="py-3.5 px-4 font-semibold text-[#004d2b] align-top tabular-nums">
                              {item.sn}
                            </td>
                            <td className="py-3.5 px-4 font-bold text-[#004d2b] align-top">
                              {item.position}
                            </td>
                            <td className="py-3.5 px-4 text-center font-bold text-[#102419] align-top tabular-nums">
                              {item.gl}
                            </td>
                            <td className="py-3.5 px-4 align-top">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-md text-xs font-bold whitespace-nowrap ${
                                  item.scale === 'CONMESS'
                                    ? 'bg-amber-50 text-amber-900 border border-amber-200'
                                    : item.scale === 'CONHESS'
                                      ? 'bg-sky-50 text-sky-900 border border-sky-200'
                                      : 'bg-[#e8f5ee] text-[#004d2b]'
                                }`}
                              >
                                {item.scale}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-[#425248] leading-relaxed align-top">
                              {item.qualification}
                            </td>
                            <td className="no-print py-3.5 px-4 text-right align-top">
                              <Link
                                to={applyHref('Non-Teaching Staff', item.position)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold whitespace-nowrap"
                              >
                                Apply <ArrowRight className="w-3 h-3 text-[#e8b84b]" />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        {/* =================================================================
            SECTION D: HIRING ACADEMIC DEPARTMENTS
           ================================================================= */}
        {showSection('departments') && (
          <section className="rounded-2xl bg-white border border-[#d9dfd9] overflow-hidden shadow-xs">
            <div className="bg-[#004d2b] text-white px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-[#e8b84b]" />
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold">
                  D. Departments
                </h2>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/15 text-emerald-100">
                25 Academic Departments
              </span>
            </div>

            <div className="p-4 sm:p-6">
              {filteredDepartments.length === 0 ? (
                <p className="text-sm text-[#525e57]">No departments match your search query.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredDepartments.map((dept) => {
                    const originalNumber = HIRING_DEPARTMENTS.indexOf(dept) + 1;
                    return (
                      <div
                        key={dept}
                        className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f7faf8] border border-[#d9dfd9] hover:border-[#006B3C]/50 transition-colors"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#006B3C] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                          {originalNumber}
                        </span>
                        <span className="text-sm font-semibold text-[#004d2b] leading-snug">
                          {dept}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}

        {/* =================================================================
            SECTION E: METHOD OF APPLICATION
           ================================================================= */}
        {showSection('apply') && (
          <section
            id="method-of-application"
            className="rounded-2xl bg-white border border-[#d9dfd9] overflow-hidden shadow-xs"
          >
            <div className="bg-[#004d2b] text-white px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-[#e8b84b]" />
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold">
                  E. Method of Application
                </h2>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#e8b84b] text-[#062516]">
                Deadline: Within 6 Weeks of Advertisement
              </span>
            </div>

            <div className="p-5 sm:p-8 space-y-6">
              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 space-y-4">
                  <h3 className="font-editorial text-xl font-semibold text-[#004d2b]">
                    Interested and qualified candidates should submit the following:
                  </h3>

                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 p-4 rounded-xl bg-[#f7faf8] border border-[#d9dfd9]">
                      <CheckCircle2 className="w-5 h-5 text-[#006B3C] shrink-0 mt-0.5" />
                      <div className="text-sm text-[#102419]">
                        <span className="font-bold text-[#004d2b]">(a) Application Letter:</span> An application letter clearly indicating the position applied for.
                      </div>
                    </li>
                    <li className="flex items-start gap-3 p-4 rounded-xl bg-[#f7faf8] border border-[#d9dfd9]">
                      <Users className="w-5 h-5 text-[#006B3C] shrink-0 mt-0.5" />
                      <div className="text-sm text-[#102419]">
                        <span className="font-bold text-[#004d2b]">(b) Curriculum Vitae (CV):</span> A detailed Curriculum Vitae (CV) with names and contact details of three (3) referees.
                      </div>
                    </li>
                  </ul>

                  <div className="p-4 rounded-xl bg-[#faf6ea] border border-[#C8962A]/50 flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#8a6112] shrink-0 mt-0.5" />
                    <p className="text-sm font-semibold text-[#004d2b] leading-relaxed">
                      Applications must be submitted not later than six (6) weeks from the date of this advertisement.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-2xl bg-[#f7faf8] border border-[#c5d9cd] p-5 sm:p-6 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#8a6112]">
                      Applications should be submitted online or to:
                    </div>

                    <div className="flex items-start gap-3 text-sm text-[#102419]">
                      <MapPin className="w-5 h-5 text-[#006B3C] shrink-0 mt-0.5" />
                      <div className="space-y-0.5 leading-relaxed">
                        <div className="font-bold text-[#004d2b]">MfonAbasi Isaiah, Esq.</div>
                        <div>The Registrar, Federal University of Agriculture and Technology (FUATech),</div>
                        <div>P.M.B. 1920, Obio Akpa, Akwa Ibom State.</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="w-4 h-4 text-[#006B3C] shrink-0" />
                      <a
                        href="tel:+2348034616195"
                        className="font-semibold text-[#004d2b] hover:text-[#006B3C] transition-colors"
                      >
                        +2348034616195
                      </a>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="w-4 h-4 text-[#006B3C] shrink-0" />
                      <div className="min-w-0">
                        <span className="text-[#525e57] mr-1.5">OR Via email:</span>
                        <a
                          href="mailto:recruitment.fuatech@gmail.com?subject=FUATech%20Staff%20Vacancy%20Application"
                          className="font-bold text-[#006B3C] hover:text-[#004d2b] transition-colors break-all"
                        >
                          recruitment.fuatech@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#d3e0d7] flex flex-col sm:flex-row flex-wrap gap-3">
                    <Link
                      to="/vacancies"
                      className="min-h-[46px] px-5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-xs"
                    >
                      <ClipboardCheck className="w-4 h-4 text-[#e8b84b]" />
                      <span>Apply Online Now</span>
                    </Link>
                    <a
                      href="mailto:recruitment.fuatech@gmail.com?subject=FUATech%20Staff%20Vacancy%20Application"
                      className="min-h-[46px] px-4 rounded-xl bg-white hover:bg-[#e8f5ee] border border-[#c5d9cd] text-[#004d2b] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#006B3C]" />
                      <span>Email Application</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#e5ece7] text-center space-y-1">
                <div className="font-editorial text-xl font-bold text-[#004d2b]">
                  MfonAbasi Isaiah, Esq.
                </div>
                <div className="text-sm font-semibold text-[#47594e]">Registrar</div>
                <div className="text-xs font-mono font-semibold text-[#006B3C]">+2348034616195</div>
              </div>
            </div>

            <div className="bg-[#004d2b] text-[#e8b84b] text-center py-3 px-4 text-xs sm:text-sm font-semibold tracking-wide">
              ...Eco-innovation and Food Sustainability
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
