import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  GraduationCap,
  Building2,
  FlaskConical,
  BookOpen,
  FileText,
  Layers,
  ShieldCheck,
  ArrowRight,
  Compass,
  MapPin,
} from 'lucide-react';
import {
  ACADEMIC_FACULTIES,
  ALL_PROGRAMMES,
  DIRECTORATES,
  RESEARCH_CENTRES,
} from '../data/institutionalData';
import { IS_PORTAL_APP, MAIN_SITE_ORIGIN, PORTAL_SITE_ORIGIN, isPortalRoute } from '../config/siteConfig';

export interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: 'Programmes' | 'Faculties' | 'Research & Directorates' | 'Study Guides' | 'Portals & Pages';
  to: string;
  keywords: string;
  externalPdf?: boolean;
}

const STUDY_GUIDE_ENTRIES: SearchEntry[] = [
  { id: 'sg-gst111', title: 'GST 111 — Communication in English (100L Study Guide)', subtitle: 'Official FUATech PDF Study Guide • Alegreya Sans Edition', category: 'Study Guides', to: '/courseware/GST111-Study-Guide-FUATech.pdf', keywords: 'gst111 english communication study guide pdf 100l', externalPdf: true },
  { id: 'sg-agr101', title: 'AGR 101 — Introduction to Agriculture (100L Study Guide)', subtitle: 'Official FUATech PDF Study Guide • Faculty of Agriculture', category: 'Study Guides', to: '/courseware/AGR101-Study-Guide-FUATech.pdf', keywords: 'agr101 agriculture study guide pdf 100l', externalPdf: true },
  { id: 'sg-csc101', title: 'CSC 101 — Introduction to Computing (100L Study Guide)', subtitle: 'Official FUATech PDF Study Guide • Computing Technology', category: 'Study Guides', to: '/courseware/CSC101-Study-Guide-FUATech.pdf', keywords: 'csc101 computer science computing study guide pdf 100l', externalPdf: true },
  { id: 'sg-mth101', title: 'MTH 101 — Elementary Mathematics I (100L Study Guide)', subtitle: 'Official FUATech PDF Study Guide • Applied Science', category: 'Study Guides', to: '/courseware/MTH101-Study-Guide-FUATech.pdf', keywords: 'mth101 mathematics algebra calculus study guide pdf 100l', externalPdf: true },
  { id: 'sg-phy101', title: 'PHY 101 — General Physics I (100L Study Guide)', subtitle: 'Official FUATech PDF Study Guide • Applied Science', category: 'Study Guides', to: '/courseware/PHY101-Study-Guide-FUATech.pdf', keywords: 'phy101 physics mechanics study guide pdf 100l', externalPdf: true },
  { id: 'sg-chm101', title: 'CHM 101 — General Chemistry I (100L Study Guide)', subtitle: 'Official FUATech PDF Study Guide • Applied Science', category: 'Study Guides', to: '/courseware/CHM101-Study-Guide-FUATech.pdf', keywords: 'chm101 chemistry study guide pdf 100l', externalPdf: true },
  { id: 'sg-bio101', title: 'BIO 101 — General Biology I (100L Study Guide)', subtitle: 'Official FUATech PDF Study Guide • Life Sciences', category: 'Study Guides', to: '/courseware/BIO101-Study-Guide-FUATech.pdf', keywords: 'bio101 biology study guide pdf 100l', externalPdf: true },
  { id: 'sg-eng101', title: 'ENG 101 — Engineering Workshop & Drawing (100L Study Guide)', subtitle: 'Official FUATech PDF Study Guide • Engineering', category: 'Study Guides', to: '/courseware/ENG101-Study-Guide-FUATech.pdf', keywords: 'eng101 engineering workshop drawing study guide pdf 100l', externalPdf: true },
  { id: 'sg-ehs101', title: 'EHS 101 — Environmental Health & Safety (100L Study Guide)', subtitle: 'Official FUATech PDF Study Guide • Occupational Health', category: 'Study Guides', to: '/courseware/EHS101-Study-Guide-FUATech.pdf', keywords: 'ehs101 environmental health safety study guide pdf 100l', externalPdf: true },
  { id: 'sg-abm101', title: 'ABM 101 — Principles of Agribusiness (100L Study Guide)', subtitle: 'Official FUATech PDF Study Guide • Agribusiness', category: 'Study Guides', to: '/courseware/ABM101-Study-Guide-FUATech.pdf', keywords: 'abm101 agribusiness management study guide pdf 100l', externalPdf: true },
];

const CORE_PAGE_ENTRIES: SearchEntry[] = [
  { id: 'pg-admissions', title: 'Admissions Hub & UTME Eligibility Estimator', subtitle: '2026/2027 cut-offs, fee estimator, NELFUND & JAMB CAPS', category: 'Portals & Pages', to: '/admissions', keywords: 'admissions utme jamb cut-off fees tuition nelfund apply' },
  { id: 'pg-ug-apply', title: 'Undergraduate Application Portal (2026/2027)', subtitle: 'Start or continue your online FUATech application', category: 'Portals & Pages', to: '/undergraduate-admission', keywords: 'apply undergraduate admission form portal' },
  { id: 'pg-campus', title: 'Campus Life, Hostels & Obio Akpa Campus Map', subtitle: 'Obong Attah Hall, smart-agri farms, CBT halls, health & directions', category: 'Portals & Pages', to: '/campus-life', keywords: 'campus life hostels accommodation obio akpa map tour directions security clinic' },
  { id: 'pg-eportal', title: 'Integrated ePortal Hub', subtitle: 'Single launchpad for EduERP, LMS, M365, Transcripts & Verify', category: 'Portals & Pages', to: '/eportal', keywords: 'eportal portals login student staff dashboard' },
  { id: 'pg-eduerp', title: 'Enterprise EduERP (Student & Staff Portal)', subtitle: 'Course reg, Remita fees, timetable, CGPA simulator & Digital ID', category: 'Portals & Pages', to: '/student-portal', keywords: 'eduerp student portal timetable cgpa id card results fees' },
  { id: 'pg-elibrary', title: 'E-Library & Open Access Commons', subtitle: 'Live OpenAlex, Open Library, Europe PMC & AGORA search', category: 'Portals & Pages', to: '/e-library', keywords: 'library elibrary journals books openalex research papers' },
  { id: 'pg-elibrary-lms', title: 'E-Library Open Courseware Classroom', subtitle: 'Chaptered lectures, PDF guides & study notebook', category: 'Portals & Pages', to: '/e-library/courses', keywords: 'elibrary courses lms video lectures gst111 classroom' },
  { id: 'pg-lms', title: 'Hybrid LMS Virtual Classroom', subtitle: 'Interactive courses, assessments & Obio-AI study assistant', category: 'Portals & Pages', to: '/lms', keywords: 'lms elearning virtual classroom courses' },
  { id: 'pg-ocw', title: 'Open Courseware Catalogue', subtitle: 'Free NUC CCMAS syllabi & 100L course outlines', category: 'Portals & Pages', to: '/open-courseware', keywords: 'open courseware syllabi curriculum' },
  { id: 'pg-verify', title: 'Certificate, Transcript & Studentship Verification', subtitle: 'SHA-256 QR verification for employers, WES & embassies', category: 'Portals & Pages', to: '/verification', keywords: 'verify verification certificate transcript studentship qr' },
  { id: 'pg-transcript', title: 'Official iTranscript Portal', subtitle: 'Apply & track Senate-sealed academic transcripts', category: 'Portals & Pages', to: '/transcript', keywords: 'transcript itranscript academic record' },
  { id: 'pg-m365', title: 'Microsoft 365 & Institutional Webmail', subtitle: 'Staff @fuatech.edu.ng & Student @student.fuatech.edu.ng', category: 'Portals & Pages', to: '/m365', keywords: 'm365 email webmail outlook teams onedrive office' },
  { id: 'pg-vacancies', title: 'Staff Recruitment & Vacancies Application', subtitle: 'Academic, Library & Non-Teaching career openings', category: 'Portals & Pages', to: '/vacancies', keywords: 'vacancies jobs recruitment career apply staff' },
  { id: 'pg-complaints', title: 'Student Complaints & SERVICOM Ombudsman Desk', subtitle: 'Confidential grievance & whistleblower reporting', category: 'Portals & Pages', to: '/student-complaints', keywords: 'complaints servicom grievance helpdesk ombudsman' },
  { id: 'pg-people', title: 'Principal Officers & Leadership Directory', subtitle: 'Vice-Chancellor, Registrar, Bursar, Librarian & Deans', category: 'Portals & Pages', to: '/people', keywords: 'people leadership vc vice chancellor registrar bursar deans' },
  { id: 'pg-faq', title: 'Frequently Asked Questions (FAQ)', subtitle: 'Searchable admissions, fees, portal & campus guide', category: 'Portals & Pages', to: '/faq', keywords: 'faq help questions answers' },
  { id: 'pg-cookie', title: 'Cookie Policy & Privacy Preferences', subtitle: 'NDPA 2023 / GAID 2025 storage register & consent controls', category: 'Portals & Pages', to: '/cookie-policy', keywords: 'cookie policy privacy ndpa consent' },
  { id: 'pg-privacy', title: 'Privacy & Data Protection Policy', subtitle: '12-clause NDPA 2023 institutional privacy governance', category: 'Portals & Pages', to: '/privacy', keywords: 'privacy policy data protection dpo' },
  { id: 'pg-ai-policy', title: 'AI Safety & Academic Integrity Policy', subtitle: 'Ethical generative AI usage for staff & students', category: 'Portals & Pages', to: '/ai-policy', keywords: 'ai policy safety integrity ethics' },
  { id: 'pg-contact', title: 'Contact Directory & Official Desks', subtitle: 'Obio Akpa campus address, phone & official emails', category: 'Portals & Pages', to: '/contact', keywords: 'contact phone email address obio akpa' },
];

const CATEGORIES = ['All', 'Programmes', 'Faculties', 'Research & Directorates', 'Study Guides', 'Portals & Pages'] as const;

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const faculties: SearchEntry[] = ACADEMIC_FACULTIES.map((f) => ({
      id: `fac-${f.id}`,
      title: f.name,
      subtitle: `${f.code} • ${f.degreeAward} • ${f.programmes.length} Programmes • UTME ${f.utmeCutOff}+`,
      category: 'Faculties',
      to: `/faculties/${f.id}`,
      keywords: `${f.name} ${f.shortName} ${f.code} ${f.dean} faculty school`,
    }));

    const programmes: SearchEntry[] = ALL_PROGRAMMES.map((p) => ({
      id: `prog-${p.slug}`,
      title: `${p.degree} ${p.name}`,
      subtitle: `${p.facultyName} • UTME ${p.utmeCutOff}+ • ${p.tuitionEstimate}`,
      category: 'Programmes',
      to: `/programme/${p.slug}`,
      keywords: `${p.name} ${p.degree} ${p.facultyCode} ${p.facultyName} ${p.utmeSubjects.join(' ')} programme course degree`,
    }));

    const centres: SearchEntry[] = RESEARCH_CENTRES.map((c) => ({
      id: `rc-${c.id}`,
      title: `${c.acronym} — ${c.name}`,
      subtitle: `Research Centre • ${c.focusArea}`,
      category: 'Research & Directorates',
      to: `/research/${c.id}`,
      keywords: `${c.acronym} ${c.name} ${c.focusArea} ${c.director} research centre`,
    }));

    const directorates: SearchEntry[] = DIRECTORATES.map((d) => ({
      id: `dir-${d.slug}`,
      title: `${d.acronym} — ${d.name}`,
      subtitle: `University Directorate • ${d.director}`,
      category: 'Research & Directorates',
      to: `/directorates/${d.slug}`,
      keywords: `${d.acronym} ${d.name} ${d.director} ${d.mandate} directorate`,
    }));

    return [...CORE_PAGE_ENTRIES, ...faculties, ...programmes, ...centres, ...directorates, ...STUDY_GUIDE_ENTRIES];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = activeCategory === 'All' ? allEntries : allEntries.filter((e) => e.category === activeCategory);
    if (!q) return pool.slice(0, 12);
    const terms = q.split(/\s+/).filter(Boolean);
    return pool
      .filter((entry) => {
        const hay = `${entry.title} ${entry.subtitle} ${entry.keywords}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 20);
  }, [allEntries, query, activeCategory]);

  useEffect(() => {
    if (open) {
      setSelectedIndex(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(t);
    } else {
      setQuery('');
      setActiveCategory('All');
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, activeCategory]);

  const handleSelect = (entry: SearchEntry) => {
    onClose();
    if (entry.externalPdf) {
      const target = IS_PORTAL_APP ? `${MAIN_SITE_ORIGIN}${entry.to}` : entry.to;
      window.open(target, '_blank', 'noopener,noreferrer');
      return;
    }
    const targetIsPortal = isPortalRoute(entry.to);
    if (IS_PORTAL_APP && !targetIsPortal) {
      window.location.assign(`${MAIN_SITE_ORIGIN}${entry.to}`);
      return;
    }
    if (!IS_PORTAL_APP && targetIsPortal) {
      window.location.assign(`${PORTAL_SITE_ORIGIN}${entry.to}`);
      return;
    }
    navigate(entry.to);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      handleSelect(results[selectedIndex]);
    }
  };

  if (!open) return null;

  const getIcon = (cat: SearchEntry['category'], to: string) => {
    if (to === '/campus-life') return <MapPin className="w-4 h-4 text-[#006B3C]" />;
    if (to === '/verification') return <ShieldCheck className="w-4 h-4 text-[#006B3C]" />;
    switch (cat) {
      case 'Programmes':
        return <GraduationCap className="w-4 h-4 text-[#006B3C]" />;
      case 'Faculties':
        return <Building2 className="w-4 h-4 text-[#C8962A]" />;
      case 'Research & Directorates':
        return <FlaskConical className="w-4 h-4 text-teal-700" />;
      case 'Study Guides':
        return <FileText className="w-4 h-4 text-amber-700" />;
      default:
        return <Layers className="w-4 h-4 text-[#004d2b]" />;
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-[100] bg-[#062516]/60 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 pt-12 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Global FUATech Search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-[#c5d9cd] shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#d9e5dd] bg-[#f8fbf9]">
          <Search className="w-5 h-5 text-[#006B3C] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 40 programmes, faculties, research centres, 100L guides, or portals..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#102419] placeholder:text-[#6b7d72] focus:outline-none min-w-0"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-semibold text-[#47594e] hover:text-[#004d2b] px-2 py-1 rounded-lg hover:bg-[#e8f5ee] cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#47594e] hover:text-[#004d2b] hover:bg-[#e8f5ee] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[#e8efe9] overflow-x-auto no-scrollbar bg-white">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#004d2b] text-white'
                  : 'bg-[#f1f6f3] text-[#3d5246] hover:bg-[#e2efe8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="overflow-y-auto divide-y divide-[#eef3f0] flex-1">
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-2">
              <Compass className="w-8 h-8 text-[#C8962A] mx-auto" />
              <div className="text-sm font-bold text-[#004d2b]">No matching FUATech pages or programmes</div>
              <p className="text-xs text-[#525e57]">
                Try searching for &ldquo;Computer Science&rdquo;, &ldquo;GST 111&rdquo;, &ldquo;Hostels&rdquo;, &ldquo;EduERP&rdquo;, or &ldquo;CRAFT&rdquo;.
              </p>
            </div>
          ) : (
            results.map((entry, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => handleSelect(entry)}
                  className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#e8f5ee]' : 'bg-white hover:bg-[#f6faf7]'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#f3f8f5] border border-[#d6e5dc] flex items-center justify-center shrink-0">
                    {getIcon(entry.category, entry.to)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#004d2b] truncate">{entry.title}</span>
                      <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#faf3e1] text-[#8a6314] shrink-0">
                        {entry.category}
                      </span>
                    </div>
                    <div className="text-xs text-[#525e57] truncate mt-0.5">{entry.subtitle}</div>
                  </div>
                  <ArrowRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#004d2b]' : 'text-[#9bb0a3]'}`} />
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-4 py-2.5 bg-[#f8fbf9] border-t border-[#e2ece6] flex items-center justify-between text-[11px] text-[#525e57]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-[#006B3C]" />
              <span>{allEntries.length} indexed university items</span>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 font-mono text-[10px]">
            <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#cddbd3]">↑↓</kbd>
            <span>navigate</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#cddbd3]">Enter</kbd>
            <span>open</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#cddbd3]">Esc</kbd>
            <span>close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
