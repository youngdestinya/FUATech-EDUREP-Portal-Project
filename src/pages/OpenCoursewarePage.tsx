import React, { useState, useMemo, useRef, useEffect } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import {
  Search,
  BookOpen,
  CheckCircle2,
  X,
  ExternalLink,
  RotateCcw,
  GraduationCap,
  FileText,
  Download,
  PlayCircle,
  LogIn,
  Sparkles,
  Layers,
  Award,
  ArrowRight,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { OPEN_COURSEWARE, OpenCoursewareItem } from '../data/institutionalData';
import { PORTAL_SITE_ORIGIN } from '../config/siteConfig';

const GST111_PDF_URL = '/courseware/GST111-Study-Guide-FUATech.pdf';

const compactCode = (code: string) => code.replace(/\s+/g, '').toUpperCase();

const getStudentLmsLoginUrl = (courseCode: string, tab?: string) => {
  const target = `/lms?course=${compactCode(courseCode)}${tab ? `&tab=${tab}` : ''}`;
  return `${PORTAL_SITE_ORIGIN}/login?redirect=${encodeURIComponent(target)}`;
};

const getOpenLmsStudyPath = (courseCode: string, tab?: string) =>
  `/open-courseware/study?course=${compactCode(courseCode)}${tab ? `&tab=${tab}` : ''}`;

export const OpenCoursewarePage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [facFilter, setFacFilter] = useState('ALL');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [selected, setSelected] = useState<OpenCoursewareItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Guarantee GST 111 (Official Study Guide eBook) is ALWAYS Course #1
  const orderedCourses = useMemo(() => {
    const gst = OPEN_COURSEWARE.find((c) => c.code === 'GST 111');
    const others = OPEN_COURSEWARE.filter((c) => c.code !== 'GST 111');
    return gst ? [gst, ...others] : OPEN_COURSEWARE;
  }, []);

  const flagshipCourse = orderedCourses[0];

  const faculties = [
    { code: 'ALL', label: 'All Faculties & GST' },
    { code: 'GST', label: 'GST' },
    { code: 'FAGR', label: 'Agriculture' },
    { code: 'FCMP', label: 'Computing' },
    { code: 'FENG', label: 'Engineering' },
    { code: 'FFSN', label: 'Food Science' },
    { code: 'FOHES', label: 'Env. & Health' },
    { code: 'FAST', label: 'Applied Sci.' },
    { code: 'FAMT', label: 'Agribusiness' },
  ];

  const levels = ['ALL', '100 Level', '200 Level', '300 Level', '400 Level', '500 Level'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orderedCourses.filter((c) => {
      if (facFilter !== 'ALL' && c.facultyCode !== facFilter) return false;
      if (levelFilter !== 'ALL' && c.level !== levelFilter) return false;
      if (!q) return true;
      return (
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [orderedCourses, query, facFilter, levelFilter]);

  // Native <dialog> modal lifecycle + light-dismiss fallback for browsers without closedby
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelected(null);
    };

    dialog.addEventListener('close', handleClose);

    // Progressive light-dismiss fallback where closedBy is not yet natively supported
    let cleanupFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback?.();
    };
  }, []);

  const totalUnits = useMemo(
    () => orderedCourses.reduce((sum, c) => sum + c.units, 0),
    [orderedCourses]
  );

  return (
    <div className="bg-[#f4f7f5] min-h-screen">
      {/* ================================================================= */}
      {/* PREMIUM EDITORIAL HERO                                            */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#042818] via-[#004d2b] to-[#0a683e] text-white border-b border-[#C8962A]/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 88% 18%, rgba(232,184,75,0.45), transparent 42%), radial-gradient(circle at 12% 85%, rgba(0,143,82,0.5), transparent 45%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
          {/* Breadcrumbs + Top Pill */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#C2D8CE]">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link to="/faculties" className="hover:text-white transition-colors">
                Academics
              </Link>
              <span>/</span>
              <span className="text-[#e8b84b] font-semibold">Open Courseware &amp; Study Hub</span>
            </nav>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#e8b84b]/40 text-[11px] font-bold text-[#e8b84b]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% NUC CCMAS Aligned • Open Access &amp; Hybrid LMS Synced</span>
            </div>
          </div>

          {/* Hero Copy & CTA Row */}
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
                FUATech Open Courseware &amp; <span className="text-[#e8b84b]">Digital Study Hub</span>
              </h1>
              <p className="text-sm sm:text-base text-[#D7E8DF] leading-relaxed max-w-3xl">
                Study verified undergraduate syllabi, official FUATech Study Guide eBooks, interactive video lectures, and practice labs across all seven faculties and General Studies—directly in our replicated Hybrid LMS or by signing in to your personal Student LMS account.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={getOpenLmsStudyPath('GST 111', 'guide')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C8962A] hover:bg-[#e8b84b] text-[#062516] text-xs sm:text-sm font-extrabold shadow-lg transition-colors"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>Start Studying GST 111 in Open LMS</span>
                </Link>
                <a
                  href={getStudentLmsLoginUrl('GST 111', 'guide')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/25 text-xs sm:text-sm font-bold transition-colors"
                >
                  <LogIn className="w-4 h-4 text-[#e8b84b]" />
                  <span>Sign In to Student Hybrid LMS</span>
                </a>
                <Link
                  to="/e-library"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-black/20 hover:bg-black/30 text-[#D7E8DF] hover:text-white border border-white/15 text-xs font-semibold transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[#e8b84b]" />
                  <span>Open Access E-Library</span>
                </Link>
              </div>
            </div>

            {/* Institutional Telemetry Strip */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              {[
                { label: 'Open Courses', value: `${orderedCourses.length}`, sub: `${totalUnits} Credit Units` },
                { label: 'LMS Classroom', value: '10 Tabs', sub: 'Video, Guide, Lab, Quiz' },
                { label: 'Study Guide #1', value: 'GST 111', sub: '12-Page Alegreya PDF' },
                { label: 'Access License', value: 'Free', sub: 'CC BY-NC-SA 4.0' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-3.5 rounded-xl bg-white/8 border border-white/15 backdrop-blur-xs"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8b84b]">
                    {stat.label}
                  </div>
                  <div className="font-editorial text-xl sm:text-2xl font-bold text-white mt-0.5">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-[#C2D8CE]">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* ================================================================= */}
        {/* FEATURED FLAGSHIP COURSE #1: GST 111 OFFICIAL STUDY GUIDE         */}
        {/* ================================================================= */}
        {flagshipCourse && (
          <section
            aria-labelledby="flagship-course-heading"
            className="relative overflow-hidden rounded-3xl bg-white border border-[#C8962A]/45 shadow-xl"
          >
            <div className="grid lg:grid-cols-12">
              {/* Left: Editorial Content */}
              <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#004d2b] text-[#e8b84b] text-[11px] font-extrabold uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5" /> Course #01 • Flagship Study Guide
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#faf3e1] border border-[#C8962A]/40 text-[#8a6010] text-[11px] font-bold">
                    2026 Official eBook PDF Attached
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#e8f5ee] text-[#006B3C] text-[11px] font-bold">
                    {flagshipCourse.level} • {flagshipCourse.units} Units
                  </span>
                </div>

                <div>
                  <div className="text-xs font-mono font-bold text-[#006B3C] tracking-wide">
                    {flagshipCourse.code} • {flagshipCourse.facultyName}
                  </div>
                  <h2
                    id="flagship-course-heading"
                    className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] mt-1 leading-tight"
                  >
                    {flagshipCourse.title}
                  </h2>
                  <p className="text-sm text-[#47594e] leading-relaxed mt-2.5">
                    {flagshipCourse.summary} Includes the complete <strong>12-page Alegreya Sans Study Guide eBook</strong> attached directly inside Activity <strong>04 / Study Guide</strong> of the Hybrid LMS—covering IMRaD scientific writing, Keshav 3-Pass reading, APA 7th vs. IEEE citations, the 10-minute seminar blueprint, and a 10-question practice exam with Answer Key.
                  </p>
                </div>

                {/* 4 Module Pills */}
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {flagshipCourse.topics.map((topic, idx) => (
                    <div
                      key={topic}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-[#f4f8f5] border border-[#d8e6dd] text-xs"
                    >
                      <span className="w-6 h-6 rounded-lg bg-[#004d2b] text-[#e8b84b] font-mono font-bold flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-semibold text-[#102419]">{topic}</span>
                    </div>
                  ))}
                </div>

                {/* Coordinator + Primary Actions */}
                <div className="pt-3 border-t border-[#e5ece7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-[#47594e]">
                    Course Coordinator:{' '}
                    <strong className="text-[#102419]">{flagshipCourse.instructor}</strong> •{' '}
                    {flagshipCourse.semester}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      to={getOpenLmsStudyPath(flagshipCourse.code, 'guide')}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-extrabold transition-colors"
                    >
                      <PlayCircle className="w-4 h-4 text-[#e8b84b]" />
                      <span>Open Study Guide in LMS</span>
                    </Link>
                    <a
                      href={GST111_PDF_URL}
                      download
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C8962A] hover:bg-[#e8b84b] text-[#062516] text-xs font-extrabold transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF (Alegreya Sans)</span>
                    </a>
                    <a
                      href={getStudentLmsLoginUrl(flagshipCourse.code, 'guide')}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#e8f5ee] hover:bg-[#d2ecdd] text-[#004d2b] border border-[#b9dcc7] text-xs font-bold transition-colors"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      <span>Student LMS Login</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right: Visual eBook Cover Showcase */}
              <div className="lg:col-span-4 bg-gradient-to-br from-[#042818] via-[#004d2b] to-[#0a633b] p-6 sm:p-8 text-white flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-l border-[#C8962A]/35">
                <div className="rounded-2xl border border-[#e8b84b]/45 bg-black/20 p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-[#C8962A] text-[#062516] text-[10px] font-extrabold uppercase tracking-wider">
                      Official Study Guide
                    </span>
                    <span className="text-[10px] font-mono text-[#e8b84b]">12 PAGES • A4</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#e8b84b]">
                      GST 111 • 100 Level • Core
                    </div>
                    <div className="font-editorial text-xl font-bold leading-snug text-white">
                      Communication in English &amp; Scientific Academic Writing
                    </div>
                    <p className="text-[11.5px] text-[#C2D8CE] leading-relaxed">
                      Typeset in Alegreya Sans • Paired directly with the FUATech Hybrid LMS Study Guide tab.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-[#D7E8DF]">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#e8b84b]" /> Verified 2026 Edition
                    </span>
                    <a
                      href={GST111_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#e8b84b] hover:underline font-bold"
                    >
                      Preview <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-[#D7E8DF]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#e8b84b] shrink-0" />
                    <span>Attached inside LMS Tab 04 (Study Guide)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#e8b84b] shrink-0" />
                    <span>Syncs progress with your Student LMS Login</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#e8b84b] shrink-0" />
                    <span>Includes Practice Lab, Flashcards &amp; Obio-AI Tutor</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================= */}
        {/* FILTER & SEARCH BAR                                               */}
        {/* ================================================================= */}
        <section aria-label="Filter open courses" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#006B3C]">
                Complete Open Courseware Catalog
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b]">
                Explore All {orderedCourses.length} Open Courses ({filtered.length} Shown)
              </h2>
            </div>
            <p className="text-xs text-[#47594e]">
              Every course launches in the replicated <strong>Open LMS</strong> and connects directly to your <strong>Student LMS Login</strong>.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#d3e0d7] shadow-xs space-y-3.5">
            <div className="grid sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-7 relative">
                <Search className="w-4 h-4 text-[#47594e] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search open courses"
                  placeholder="Search by course code (e.g. GST 111, AGR 101), topic, title, or lecturer..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f4f8f5] border border-[#d3e0d7] text-sm focus:border-[#006B3C] focus:bg-white focus:outline-none transition-colors"
                />
              </div>
              <div className="sm:col-span-4">
                <select
                  aria-label="Filter by academic level"
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f8f5] border border-[#d3e0d7] text-xs font-semibold text-[#102419] focus:border-[#006B3C] focus:outline-none"
                >
                  {levels.map((l) => (
                    <option key={l} value={l}>
                      {l === 'ALL' ? 'All Levels (100L–500L)' : l}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setFacFilter('ALL');
                    setLevelFilter('ALL');
                  }}
                  className="w-full sm:w-auto px-3 py-2.5 rounded-xl border border-[#d3e0d7] text-[#47594e] hover:text-[#004d2b] hover:border-[#006B3C] cursor-pointer inline-flex items-center justify-center gap-1.5 text-xs font-semibold"
                  title="Reset filters"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="sm:hidden">Reset</span>
                </button>
              </div>
            </div>

            {/* Faculty Filter Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {faculties.map((f) => {
                const active = facFilter === f.code;
                return (
                  <button
                    key={f.code}
                    type="button"
                    onClick={() => setFacFilter(f.code)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#004d2b] text-[#e8b84b] shadow-xs'
                        : 'bg-[#f4f8f5] text-[#47594e] hover:bg-[#e8f5ee] hover:text-[#004d2b] border border-[#dce7df]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* COURSEWARE GRID (GST 111 ALWAYS FIRST)                            */}
        {/* ================================================================= */}
        {filtered.length === 0 ? (
          <div className="p-10 rounded-2xl bg-white border border-[#d3e0d7] text-center space-y-3">
            <BookOpen className="w-8 h-8 text-[#006B3C] mx-auto" />
            <div className="font-editorial text-xl font-bold text-[#004d2b]">
              No matching open courses found
            </div>
            <p className="text-xs text-[#47594e]">
              Try clearing your search or selecting &ldquo;All Faculties &amp; GST&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFacFilter('ALL');
                setLevelFilter('ALL');
              }}
              className="px-4 py-2 rounded-xl bg-[#004d2b] text-white text-xs font-bold cursor-pointer"
            >
              Show All Courses
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {filtered.map((item) => {
              const catalogIdx = orderedCourses.findIndex((c) => c.code === item.code) + 1;
              const isFlagship = item.code === 'GST 111';
              return (
                <article
                  key={item.code}
                  className={`group rounded-2xl bg-white border transition-all flex flex-col justify-between overflow-hidden ${
                    isFlagship
                      ? 'border-[#C8962A] ring-1 ring-[#C8962A]/35 shadow-md'
                      : 'border-[#d3e0d7] hover:border-[#006B3C]/60 hover:shadow-md'
                  }`}
                >
                  {isFlagship && (
                    <div className="px-5 py-2 bg-gradient-to-r from-[#004d2b] to-[#006B3C] text-white flex items-center justify-between text-[11px] font-bold">
                      <span className="inline-flex items-center gap-1.5 text-[#e8b84b]">
                        <Sparkles className="w-3.5 h-3.5" /> Course #01 • Official Study Guide eBook Attached
                      </span>
                      <a
                        href={GST111_PDF_URL}
                        download
                        className="inline-flex items-center gap-1 text-white hover:text-[#e8b84b] underline underline-offset-2"
                      >
                        <Download className="w-3 h-3" /> PDF
                      </a>
                    </div>
                  )}

                  <div className="p-6 space-y-3.5 flex-1">
                    {/* Top Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-[#f4f8f5] border border-[#d3e0d7] text-[#47594e] font-mono font-bold">
                          #{String(catalogIdx).padStart(2, '0')}
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-[#004d2b] text-[#e8b84b] font-mono font-bold">
                          {item.code}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#e8f5ee] text-[#006B3C] font-bold">
                          {item.facultyCode}
                        </span>
                        <span className="text-[#47594e] font-semibold">{item.level}</span>
                      </div>
                      <span className="font-extrabold text-[#9a701c]">{item.units} Units</span>
                    </div>

                    {/* Title & Summary */}
                    <div>
                      <h3 className="font-editorial text-xl font-bold text-[#004d2b] group-hover:text-[#006B3C] transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#47594e] leading-relaxed mt-1.5">{item.summary}</p>
                    </div>

                    {/* Module Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {item.topics.map((topic) => (
                        <span
                          key={topic}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f4f8f5] border border-[#e0ebe4] text-[11px] font-medium text-[#1e3528]"
                        >
                          <Layers className="w-3 h-3 text-[#006B3C] shrink-0" />
                          <span>{topic}</span>
                        </span>
                      ))}
                    </div>

                    {/* Coordinator & Prereq */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#47594e] pt-1">
                      <span>
                        Lecturer: <strong className="text-[#102419]">{item.instructor}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#006B3C]" /> {item.semester}
                      </span>
                    </div>
                  </div>

                  {/* LMS Connections & Syllabus Footer */}
                  <div className="px-6 py-4 bg-[#f8fbf9] border-t border-[#e5ece7] space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={getOpenLmsStudyPath(item.code, 'guide')}
                        className="flex-1 min-w-[145px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-extrabold transition-colors"
                      >
                        <GraduationCap className="w-4 h-4 text-[#e8b84b]" />
                        <span>Study Guide in LMS</span>
                      </Link>
                      <a
                        href={getStudentLmsLoginUrl(item.code, 'guide')}
                        className="flex-1 min-w-[145px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#faf3e1] hover:bg-[#f2e2ba] text-[#6d4906] border border-[#C8962A]/45 text-xs font-extrabold transition-colors"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        <span>Student LMS Login</span>
                      </a>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                      <a
                        href={`/courseware/${compactCode(item.code)}-Study-Guide-FUATech.pdf`}
                        download
                        className="inline-flex items-center gap-1 text-[#9a701c] hover:text-[#6d4906] font-extrabold"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Study Guide PDF</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelected(item)}
                        className="inline-flex items-center gap-1 text-[#006B3C] hover:text-[#004d2b] font-bold cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>View Syllabus</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* ================================================================= */}
        {/* GLOBAL OER PARTNERS                                               */}
        {/* ================================================================= */}
        <section className="p-6 sm:p-8 rounded-3xl bg-[#004d2b] text-white space-y-4 border border-[#C8962A]/35 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#e8b84b]">
                Global Open Educational Resources
              </div>
              <h3 className="font-editorial text-2xl font-bold mt-0.5">
                Partner Technology &amp; Agriculture OCW Portals
              </h3>
            </div>
            <Link
              to="/e-library"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-[#e8b84b] w-fit"
            >
              <span>Explore 20+ Repositories in E-Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            {[
              { name: 'MIT OpenCourseWare', desc: 'STEM & Engineering Lectures', url: 'https://ocw.mit.edu/' },
              { name: 'FAO eLearning Academy', desc: 'Agriculture & Food Security', url: 'https://elearning.fao.org/' },
              { name: 'OpenStax STEM Textbooks', desc: 'Free Peer-Reviewed eBooks', url: 'https://openstax.org/' },
            ].map((oer) => (
              <a
                key={oer.name}
                href={oer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 flex items-center justify-between gap-3 transition-colors"
              >
                <div>
                  <div className="font-bold text-white">{oer.name}</div>
                  <div className="text-[11px] text-[#C2D8CE] mt-0.5">{oer.desc}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#e8b84b] shrink-0" />
              </a>
            ))}
          </div>
        </section>
      </div>

      {/* ================================================================= */}
      {/* ACCESSIBLE NATIVE <dialog> SYLLABUS MODAL                         */}
      {/* ================================================================= */}
      <dialog
        ref={dialogRef}
        aria-labelledby="ocw-syllabus-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto p-0 bg-transparent max-w-xl w-[calc(100%-2rem)] rounded-2xl shadow-2xl border-0"
      >
        {selected && (
          <div className="bg-white rounded-2xl w-full border border-[#d3e0d7] overflow-hidden">
            <div className="p-5 sm:p-6 bg-[#004d2b] text-white flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono font-bold text-[#e8b84b]">
                  {selected.code} • {selected.level} • {selected.units} Units
                </div>
                <h1 id="ocw-syllabus-title" className="font-editorial text-2xl font-bold mt-1">
                  {selected.title}
                </h1>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close syllabus dialog"
                  className="p-1.5 rounded-lg hover:bg-white/15 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <p className="text-[#47594e] text-xs sm:text-sm leading-relaxed">{selected.summary}</p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#f4f8f5] border border-[#e0ebe4]">
                  <div className="text-[#47594e]">Faculty / Directorate</div>
                  <div className="font-bold text-[#004d2b] mt-0.5">{selected.facultyName}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#f4f8f5] border border-[#e0ebe4]">
                  <div className="text-[#47594e]">Course Coordinator</div>
                  <div className="font-bold text-[#004d2b] mt-0.5">{selected.instructor}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#004d2b]">
                  Core Weekly Modules
                </div>
                {selected.topics.map((t, i) => (
                  <div key={t} className="flex items-center gap-2.5 text-xs text-[#102419] p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e5ece7]">
                    <CheckCircle2 className="w-4 h-4 text-[#006B3C] shrink-0" />
                    <span className="font-semibold">
                      Module 0{i + 1}: {t}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#e5ece7] flex flex-wrap justify-end gap-2">
                <a
                  href={`/courseware/${compactCode(selected.code)}-Study-Guide-FUATech.pdf`}
                  download
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#062516] text-xs font-extrabold hover:bg-[#e8b84b]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Download Study Guide PDF</span>
                </a>
                <Link
                  to={getOpenLmsStudyPath(selected.code, 'guide')}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C]"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-[#e8b84b]" />
                  <span>Study Guide in LMS</span>
                </Link>
                <a
                  href={getStudentLmsLoginUrl(selected.code, 'guide')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#e8f5ee] text-[#004d2b] border border-[#b9dcc7] text-xs font-bold hover:bg-[#d2ecdd]"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Student LMS Login</span>
                </a>
                <form method="dialog">
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl border border-[#d3e0d7] text-xs font-bold text-[#47594e] hover:text-[#102419] cursor-pointer"
                  >
                    Close
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
