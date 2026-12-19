import React, { useMemo, useState, useRef } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import {
  GraduationCap,
  Search,
  ShieldCheck,
  Award,
  Building2,
  Calendar,
  Download,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Filter,
  Briefcase,
  Users,
  Hash,
} from 'lucide-react';
import { ALUMNI_GRADUATES, AlumniGraduate, DegreeClass } from '../data/alumniData';

const FACULTY_BADGE_STYLES: Record<
  AlumniGraduate['facultyCode'],
  { bg: string; text: string; border: string; dot: string; label: string }
> = {
  FCDT: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-800',
    border: 'border-indigo-200',
    dot: 'bg-indigo-500',
    label: 'Computing & Digital Trans.',
  },
  FAST: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500',
    label: 'Applied Sciences & Tech',
  },
  FENG: {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
    label: 'Engineering',
  },
  FAGR: {
    bg: 'bg-lime-50',
    text: 'text-lime-800',
    border: 'border-lime-200',
    dot: 'bg-lime-600',
    label: 'Agriculture',
  },
  FOHES: {
    bg: 'bg-cyan-50',
    text: 'text-cyan-800',
    border: 'border-cyan-200',
    dot: 'bg-cyan-500',
    label: 'Occ. Health & Env.',
  },
  FMGT: {
    bg: 'bg-rose-50',
    text: 'text-rose-800',
    border: 'border-rose-200',
    dot: 'bg-rose-500',
    label: 'Management Tech',
  },
};

const DEGREE_CLASS_STYLES: Record<DegreeClass, string> = {
  'First Class Honours':
    'bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-950 border-amber-300',
  'Second Class Upper (2:1)':
    'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-950 border-emerald-300',
  'Second Class Lower (2:2)':
    'bg-gradient-to-r from-sky-100 to-blue-100 text-sky-950 border-sky-300',
  Distinction:
    'bg-gradient-to-r from-violet-100 to-purple-100 text-violet-950 border-violet-300',
};

const NYSC_STYLES: Record<AlumniGraduate['nyscStatus'], string> = {
  Discharged: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'In Service': 'bg-sky-100 text-sky-800 border-sky-200',
  Exempted: 'bg-violet-100 text-violet-800 border-violet-200',
};

type SortKey = 'year_desc' | 'cgpa_desc' | 'name_asc' | 'matric_asc';

function buildPageRange(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  if (current > 3) pages.push('ellipsis');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let p = start; p <= end; p++) pages.push(p);
  if (current < total - 2) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export const AlumniPage: React.FC = () => {
  const tableTopRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [facultyFilter, setFacultyFilter] = useState<'ALL' | AlumniGraduate['facultyCode']>('ALL');
  const [yearFilter, setYearFilter] = useState<'ALL' | number>('ALL');
  const [classFilter, setClassFilter] = useState<'ALL' | DegreeClass>('ALL');
  const [sortBy, setSortBy] = useState<SortKey>('year_desc');
  const [pageSize, setPageSize] = useState<number>(10);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [jumpInput, setJumpInput] = useState<string>('');

  const years = useMemo(
    () => Array.from(new Set(ALUMNI_GRADUATES.map((g) => g.graduationYear))).sort((a, b) => b - a),
    []
  );

  const filteredGraduates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ALUMNI_GRADUATES.filter((g) => {
      if (facultyFilter !== 'ALL' && g.facultyCode !== facultyFilter) return false;
      if (yearFilter !== 'ALL' && g.graduationYear !== yearFilter) return false;
      if (classFilter !== 'ALL' && g.degreeClass !== classFilter) return false;
      if (!q) return true;
      return (
        g.fullName.toLowerCase().includes(q) ||
        g.matricNo.toLowerCase().includes(q) ||
        g.regNo.toLowerCase().includes(q) ||
        g.certId.toLowerCase().includes(q) ||
        g.certRegistryId.toLowerCase().includes(q) ||
        g.course.toLowerCase().includes(q) ||
        g.facultyName.toLowerCase().includes(q) ||
        g.facultyCode.toLowerCase().includes(q) ||
        g.currentAffiliation.toLowerCase().includes(q) ||
        String(g.graduationYear).includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'year_desc') {
        if (b.graduationYear !== a.graduationYear) return b.graduationYear - a.graduationYear;
        return b.cgpa - a.cgpa;
      }
      if (sortBy === 'cgpa_desc') return b.cgpa - a.cgpa;
      if (sortBy === 'name_asc') return a.fullName.localeCompare(b.fullName);
      return a.matricNo.localeCompare(b.matricNo);
    });
  }, [searchQuery, facultyFilter, yearFilter, classFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredGraduates.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const paginatedGraduates = filteredGraduates.slice(startIdx, startIdx + pageSize);

  const firstClassCount = useMemo(
    () => ALUMNI_GRADUATES.filter((g) => g.degreeClass === 'First Class Honours').length,
    []
  );

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    tableTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFacultyFilter('ALL');
    setYearFilter('ALL');
    setClassFilter('ALL');
    setSortBy('year_desc');
    setCurrentPage(1);
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!Number.isNaN(num)) {
      goToPage(num);
      setJumpInput('');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Reg No',
      'Matric No',
      'Full Name',
      'Faculty',
      'Degree',
      'Course',
      'Class of Degree',
      'CGPA',
      'Graduation Year',
      'Cert ID',
      'Cert Registry ID',
      'NYSC Status',
    ];
    const rows = filteredGraduates.map((g) => [
      g.regNo,
      g.matricNo,
      `"${g.fullName}"`,
      `"${g.facultyName}"`,
      g.degreeAward,
      `"${g.course}"`,
      `"${g.degreeClass}"`,
      g.cgpa.toFixed(2),
      g.graduationYear,
      g.certId,
      g.certRegistryId,
      g.nyscStatus,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FUATech-Alumni-Registry-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    facultyFilter !== 'ALL' ||
    yearFilter !== 'ALL' ||
    classFilter !== 'ALL';

  const verifyUrl = (identifier: string) =>
    `/verify?id=${encodeURIComponent(identifier)}&source=alumni`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4FAF7] via-[#FCFBF7] to-[#F3F6FA] pb-16">
      {/* PREMIUM COLORFUL HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#003a20] via-[#005e35] to-[#0f4c5c] text-white">
        {/* Ambient luminous color orbs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#C8962A]/30 blur-3xl" />
        <div className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-[#e8b84b]/50 text-[#fde68a] text-[11px] font-extrabold uppercase tracking-widest shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#e8b84b]" />
                Official FUATech Convocation Roll &amp; Alumni Registry
              </div>

              <h1 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight tracking-tight">
                Distinguished{' '}
                <span className="bg-gradient-to-r from-[#fde68a] via-[#f5c451] to-[#6ee7b7] bg-clip-text text-transparent">
                  Alumni &amp; Graduates
                </span>{' '}
                Directory
              </h1>

              <p className="text-sm sm:text-base text-emerald-100/95 leading-relaxed max-w-2xl">
                Explore Senate-conferred graduates of the Federal University of Agriculture and
                Technology, Obio Akpa. Click any{' '}
                <strong className="text-[#fde68a]">Matric No</strong>,{' '}
                <strong className="text-emerald-200">Cert ID</strong>, or{' '}
                <strong className="text-cyan-200">Cert Registry ID</strong> to launch instant
                cryptographic certificate verification.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/verify"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#C8962A] to-[#e8b84b] text-[#003a20] text-xs sm:text-sm font-extrabold shadow-lg hover:brightness-105 transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                Open Verification Engine
              </Link>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-bold cursor-pointer transition-all"
              >
                <Download className="w-4 h-4 text-[#fde68a]" />
                Export Roll (CSV)
              </button>
            </div>
          </div>

          {/* COLORFUL KPI STAT CARDS */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 flex items-center gap-4 shadow-lg">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-[#003a20] flex items-center justify-center shrink-0 shadow-md">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold">{ALUMNI_GRADUATES.length}</div>
                <div className="text-[11px] uppercase tracking-wider text-emerald-100 font-semibold">
                  Verified Graduates
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 flex items-center gap-4 shadow-lg">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-amber-300 to-yellow-500 text-[#003a20] flex items-center justify-center shrink-0 shadow-md">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold">{firstClassCount}</div>
                <div className="text-[11px] uppercase tracking-wider text-amber-100 font-semibold">
                  First Class Honours
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 flex items-center gap-4 shadow-lg">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 text-white flex items-center justify-center shrink-0 shadow-md">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold">6</div>
                <div className="text-[11px] uppercase tracking-wider text-indigo-100 font-semibold">
                  Academic Faculties
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 flex items-center gap-4 shadow-lg">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-400 to-sky-500 text-[#003a20] flex items-center justify-center shrink-0 shadow-md">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold">
                  {years[years.length - 1]}–{years[0]}
                </div>
                <div className="text-[11px] uppercase tracking-wider text-cyan-100 font-semibold">
                  Convocation Sets
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 space-y-6">
        {/* SEARCH & FILTER COMMAND CARD */}
        <div
          ref={tableTopRef}
          className="bg-white rounded-2xl border border-[#DCE7E1] shadow-xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Multi-field Search */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#006B3C] absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search graduate by Name, Matric No, Reg No, Cert ID, Cert Registry ID, Course, or Employer..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-[#DCE7E1] focus:border-[#006B3C] bg-[#FAFDFB] text-sm text-[#14281D] placeholder:text-[#6B8276] outline-none transition-colors"
              />
            </div>

            {/* Dropdown Filters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex gap-2.5">
              <select
                aria-label="Filter by Graduation Year"
                value={yearFilter}
                onChange={(e) => {
                  setYearFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-3 py-2.5 rounded-xl border border-[#D4E2DA] bg-white text-xs font-bold text-[#004d2b] outline-none cursor-pointer"
              >
                <option value="ALL">All Grad Years</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    Class of {y}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by Class of Degree"
                value={classFilter}
                onChange={(e) => {
                  setClassFilter(e.target.value as 'ALL' | DegreeClass);
                  setCurrentPage(1);
                }}
                className="px-3 py-2.5 rounded-xl border border-[#D4E2DA] bg-white text-xs font-bold text-[#004d2b] outline-none cursor-pointer"
              >
                <option value="ALL">All Honours Classes</option>
                <option value="First Class Honours">First Class Honours</option>
                <option value="Second Class Upper (2:1)">Second Class Upper (2:1)</option>
                <option value="Second Class Lower (2:2)">Second Class Lower (2:2)</option>
              </select>

              <select
                aria-label="Sort Graduates"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortKey);
                  setCurrentPage(1);
                }}
                className="px-3 py-2.5 rounded-xl border border-[#D4E2DA] bg-white text-xs font-bold text-[#004d2b] outline-none cursor-pointer"
              >
                <option value="year_desc">Sort: Newest Year</option>
                <option value="cgpa_desc">Sort: Highest CGPA</option>
                <option value="name_asc">Sort: Name (A–Z)</option>
                <option value="matric_asc">Sort: Matric No</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Colorful Faculty Quick-Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#5B6F65] mr-1">
              <Filter className="w-3.5 h-3.5 text-[#006B3C]" />
              Faculties:
            </span>
            <button
              type="button"
              onClick={() => {
                setFacultyFilter('ALL');
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                facultyFilter === 'ALL'
                  ? 'bg-[#004d2b] text-white border-[#004d2b] shadow-sm'
                  : 'bg-[#F5F8F6] text-[#355244] border-[#DCE7E1] hover:bg-[#EBF4EF]'
              }`}
            >
              All ({ALUMNI_GRADUATES.length})
            </button>
            {(Object.keys(FACULTY_BADGE_STYLES) as AlumniGraduate['facultyCode'][]).map((code) => {
              const st = FACULTY_BADGE_STYLES[code];
              const count = ALUMNI_GRADUATES.filter((g) => g.facultyCode === code).length;
              const active = facultyFilter === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setFacultyFilter(code);
                    setCurrentPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#004d2b] text-[#fde68a] border-[#004d2b] shadow-sm'
                      : `${st.bg} ${st.text} ${st.border} hover:brightness-95`
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${active ? 'bg-[#e8b84b]' : st.dot}`} />
                  <span>{code}</span>
                  <span className="opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Helper strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EDF3EF] text-xs text-[#4C6558]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#006B3C] shrink-0" />
              <span>
                Showing{' '}
                <strong className="text-[#004d2b]">
                  {filteredGraduates.length === 0 ? 0 : startIdx + 1}–
                  {Math.min(startIdx + pageSize, filteredGraduates.length)}
                </strong>{' '}
                of <strong className="text-[#004d2b]">{filteredGraduates.length}</strong> matching
                graduates • Click any{' '}
                <span className="font-mono font-bold text-amber-800">Matric No</span>,{' '}
                <span className="font-mono font-bold text-emerald-800">Cert ID</span>, or{' '}
                <span className="font-mono font-bold text-indigo-800">Cert Registry ID</span> to
                verify
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="alumni-page-size" className="text-[11px] font-bold uppercase text-[#5B6F65]">
                Rows / Page:
              </label>
              <select
                id="alumni-page-size"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-2.5 py-1 rounded-lg border border-[#D4E2DA] bg-[#FAFDFB] text-xs font-extrabold text-[#004d2b] cursor-pointer"
              >
                {[8, 10, 15, 25, 50].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* COLORFUL PREMIUM GRADUATE DIRECTORY TABLE */}
        {paginatedGraduates.length === 0 ? (
          <div className="bg-white rounded-2xl border-2 border-dashed border-[#CBE0D4] p-12 text-center space-y-3 shadow-sm">
            <div className="h-14 w-14 mx-auto rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <GraduationCap className="w-7 h-7" />
            </div>
            <h3 className="font-editorial text-xl font-bold text-[#004d2b]">
              No Matching Graduate Records Found
            </h3>
            <p className="text-xs sm:text-sm text-[#5B6F65] max-w-md mx-auto">
              Try adjusting your search keywords (Name, Matric No, Cert ID, Cert Registry ID) or
              clearing the active faculty/year filters.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#006B3C] text-white text-xs font-extrabold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#D5E3DB] shadow-xl overflow-hidden">
            {/* Desktop & Tablet Colorful Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-[#004225] via-[#006B3C] to-[#0e6b5c] text-white text-[11px] font-extrabold uppercase tracking-wider">
                    <th className="py-4 pl-5 pr-2 w-10">#</th>
                    <th className="py-4 px-3">Graduate &amp; Profile</th>
                    <th className="py-4 px-3">Reg No / Matric No</th>
                    <th className="py-4 px-3">Course &amp; Faculty</th>
                    <th className="py-4 px-3">Year &amp; Honours</th>
                    <th className="py-4 px-3">Cert ID (Verify)</th>
                    <th className="py-4 px-3">Cert Registry ID</th>
                    <th className="py-4 pl-3 pr-5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7EFEA] text-xs">
                  {paginatedGraduates.map((grad, idx) => {
                    const rowNum = startIdx + idx + 1;
                    const facStyle = FACULTY_BADGE_STYLES[grad.facultyCode];
                    return (
                      <tr
                        key={grad.id}
                        className="odd:bg-white even:bg-[#F7FCF9] hover:bg-gradient-to-r hover:from-emerald-50/90 hover:via-amber-50/40 hover:to-indigo-50/60 transition-colors"
                      >
                        {/* Row # */}
                        <td className="py-4 pl-5 pr-2 font-mono text-[11px] font-bold text-[#6B8276]">
                          {String(rowNum).padStart(2, '0')}
                        </td>

                        {/* Graduate Name & Affiliation */}
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-3 min-w-[210px]">
                            <div
                              className={`h-10 w-10 rounded-xl bg-gradient-to-br ${grad.avatarGradient} text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm`}
                            >
                              {grad.avatarInitials}
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-sm text-[#003a20] leading-snug">
                                {grad.fullName}
                              </div>
                              <div className="text-[11px] text-[#5B6F65] flex items-center gap-1 mt-0.5 truncate max-w-[220px]" title={grad.currentAffiliation}>
                                <Briefcase className="w-3 h-3 text-[#006B3C] shrink-0" />
                                <span className="truncate">{grad.currentAffiliation}</span>
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Reg No & Clickable Matric No */}
                        <td className="py-4 px-3 whitespace-nowrap">
                          <div className="space-y-1.5">
                            <Link
                              to={verifyUrl(grad.matricNo)}
                              title={`Click to verify certificate using Matric No ${grad.matricNo}`}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-mono text-[11px] font-extrabold transition-all shadow-xs"
                            >
                              <Hash className="w-3 h-3 text-amber-700" />
                              {grad.matricNo}
                              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                            </Link>
                            <div className="text-[10px] font-mono text-[#5B6F65]">
                              Reg: <span className="font-semibold text-[#2E4A3D]">{grad.regNo}</span>
                            </div>
                          </div>
                        </td>

                        {/* Course & Faculty */}
                        <td className="py-4 px-3 max-w-[240px]">
                          <div className="space-y-1">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${facStyle.bg} ${facStyle.text} ${facStyle.border}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${facStyle.dot}`} />
                              {grad.facultyCode} • {grad.degreeAward}
                            </span>
                            <div className="font-semibold text-[#163527] leading-snug">
                              {grad.course}
                            </div>
                          </div>
                        </td>

                        {/* Graduation Year & Honours */}
                        <td className="py-4 px-3 whitespace-nowrap">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-1.5">
                              <span className="px-2 py-0.5 rounded-md bg-[#004d2b] text-[#fde68a] font-extrabold text-[11px]">
                                {grad.graduationYear}
                              </span>
                              <span className="text-[11px] font-mono font-bold text-[#006B3C]">
                                CGPA {grad.cgpa.toFixed(2)}
                              </span>
                            </div>
                            <span
                              className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${DEGREE_CLASS_STYLES[grad.degreeClass]}`}
                            >
                              {grad.degreeClass}
                            </span>
                          </div>
                        </td>

                        {/* Clickable Cert ID */}
                        <td className="py-4 px-3 whitespace-nowrap">
                          <Link
                            to={verifyUrl(grad.certId)}
                            title={`Verify certificate ${grad.certId}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-600 hover:text-white border border-emerald-300 text-emerald-900 font-mono text-[11px] font-extrabold transition-all group"
                          >
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 group-hover:text-[#fde68a] shrink-0" />
                            <span>{grad.certId}</span>
                          </Link>
                        </td>

                        {/* Clickable Cert Registry ID */}
                        <td className="py-4 px-3 whitespace-nowrap">
                          <Link
                            to={verifyUrl(grad.certRegistryId)}
                            title={`Verify via Registry ID ${grad.certRegistryId}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-600 hover:text-white border border-indigo-200 text-indigo-900 font-mono text-[11px] font-bold transition-all group"
                          >
                            <span>{grad.certRegistryId}</span>
                            <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 shrink-0" />
                          </Link>
                        </td>

                        {/* Verified Status & NYSC */}
                        <td className="py-4 pl-3 pr-5 text-right whitespace-nowrap">
                          <div className="inline-flex flex-col items-end gap-1">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              Senate Verified
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${NYSC_STYLES[grad.nyscStatus]}`}
                            >
                              NYSC: {grad.nyscStatus}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card Layout */}
            <div className="md:hidden divide-y divide-[#E7EFEA]">
              {paginatedGraduates.map((grad, idx) => {
                const facStyle = FACULTY_BADGE_STYLES[grad.facultyCode];
                return (
                  <div key={grad.id} className="p-4 space-y-3 odd:bg-white even:bg-[#F7FCF9]">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-11 w-11 rounded-xl bg-gradient-to-br ${grad.avatarGradient} text-white font-extrabold text-xs flex items-center justify-center shrink-0`}
                        >
                          {grad.avatarInitials}
                        </div>
                        <div>
                          <div className="text-[10px] font-mono text-[#6B8276]">
                            #{String(startIdx + idx + 1).padStart(2, '0')} • Class of {grad.graduationYear}
                          </div>
                          <div className="font-bold text-sm text-[#003a20]">{grad.fullName}</div>
                          <div className="text-[11px] text-[#5B6F65]">{grad.currentAffiliation}</div>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-extrabold shrink-0 ${facStyle.bg} ${facStyle.text} ${facStyle.border}`}
                      >
                        {grad.facultyCode}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-[#163527]">
                      {grad.degreeAward} {grad.course}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${DEGREE_CLASS_STYLES[grad.degreeClass]}`}
                      >
                        {grad.degreeClass} • {grad.cgpa.toFixed(2)}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${NYSC_STYLES[grad.nyscStatus]}`}
                      >
                        NYSC: {grad.nyscStatus}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2 pt-1 text-[11px]">
                      <div className="text-[#5B6F65] font-mono">
                        Reg No: <strong className="text-[#163527]">{grad.regNo}</strong>
                      </div>
                      <Link
                        to={verifyUrl(grad.matricNo)}
                        className="flex items-center justify-between px-3 py-2 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 font-mono font-bold"
                      >
                        <span>Matric: {grad.matricNo}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to={verifyUrl(grad.certId)}
                        className="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-950 font-mono font-bold"
                      >
                        <span>Cert ID: {grad.certId}</span>
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      </Link>
                      <Link
                        to={verifyUrl(grad.certRegistryId)}
                        className="flex items-center justify-between px-3 py-2 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-950 font-mono font-bold"
                      >
                        <span className="truncate mr-2">Registry: {grad.certRegistryId}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* VIEWPORT-SAFE PAGINATION & PAGE NAVIGATION BAR */}
            <div className="bg-gradient-to-r from-[#F4FAF7] via-[#FCFBF7] to-[#F3F6FA] border-t border-[#D5E3DB] px-4 sm:px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#3C5649] font-medium">
                Page <strong className="text-[#004d2b]">{safePage}</strong> of{' '}
                <strong className="text-[#004d2b]">{totalPages}</strong> • Displaying{' '}
                <strong className="text-[#004d2b]">
                  {startIdx + 1}–{Math.min(startIdx + pageSize, filteredGraduates.length)}
                </strong>{' '}
                of <strong className="text-[#004d2b]">{filteredGraduates.length}</strong> graduates
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToPage(1)}
                  disabled={safePage === 1}
                  aria-label="First page"
                  className="p-2 rounded-lg border border-[#D4E2DA] bg-white text-[#004d2b] hover:bg-emerald-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronsLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToPage(safePage - 1)}
                  disabled={safePage === 1}
                  aria-label="Previous page"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#D4E2DA] bg-white text-xs font-bold text-[#004d2b] hover:bg-emerald-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>

                {buildPageRange(safePage, totalPages).map((item, idx) =>
                  item === 'ellipsis' ? (
                    <span key={`el-${idx}`} className="px-2 text-xs font-bold text-[#6B8276]">
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => goToPage(item)}
                      className={`min-w-[36px] h-9 px-2.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                        item === safePage
                          ? 'bg-gradient-to-r from-[#004d2b] to-[#006B3C] text-[#fde68a] shadow-md'
                          : 'border border-[#D4E2DA] bg-white text-[#004d2b] hover:bg-emerald-50'
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => goToPage(safePage + 1)}
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#D4E2DA] bg-white text-xs font-bold text-[#004d2b] hover:bg-emerald-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => goToPage(totalPages)}
                  disabled={safePage === totalPages}
                  aria-label="Last page"
                  className="p-2 rounded-lg border border-[#D4E2DA] bg-white text-[#004d2b] hover:bg-emerald-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronsRight className="w-4 h-4" />
                </button>
              </div>

              {/* Jump to page */}
              <form onSubmit={handleJumpSubmit} className="flex items-center gap-2">
                <label htmlFor="jump-page-input" className="text-[11px] font-bold text-[#5B6F65]">
                  Jump to:
                </label>
                <input
                  id="jump-page-input"
                  type="number"
                  min={1}
                  max={totalPages}
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  placeholder={`1-${totalPages}`}
                  className="w-16 px-2.5 py-1.5 rounded-lg border border-[#D4E2DA] bg-white text-xs font-bold text-[#004d2b] text-center outline-none focus:border-[#006B3C]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-[#C8962A] hover:bg-[#b58420] text-[#003a20] text-xs font-extrabold cursor-pointer transition-colors"
                >
                  Go
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlumniPage;
