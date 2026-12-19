import React, { useState, useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { SiteLink as Link } from './SiteLink';
import { IS_PORTAL_APP, OFFICIAL_MAIN_DOMAIN } from '../config/siteConfig';
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  MapPin,
  Mail,
  Layers,
  ShieldCheck,
  GraduationCap,
  LayoutDashboard,
  Laptop,
  BookOpen,
  FileText,
  Award,
  Calendar,
  Users,
  Building2,
  FlaskConical,
  Scale,
  Newspaper,
  Lock,
  Landmark,
  MessageSquareWarning,
  ArrowRight,
  Cpu,
  Briefcase,
  Atom,
  Sprout,
  Cog,
  Leaf,
  Wheat,
  CheckCircle2,
  Send,
  LogOut,
  Download,
  Search,
  PhoneCall,
  HelpCircle,
  type LucideIcon,
} from 'lucide-react';
import {
  ACADEMIC_FACULTIES,
  ALL_PROGRAMMES,
  DIRECTORATES,
  FUATECH_IDENTITY,
  RESEARCH_CENTRES,
} from '../data/institutionalData';
import { usePortal } from '../context/PortalContext';
import { useInstitution } from '../context/InstitutionContext';
import { FloatingCookieBadge } from './FloatingCookieBadge';
import { GlobalSearchModal } from './GlobalSearchModal';

interface NavDropdownItem {
  label: string;
  desc?: string;
  to?: string;
  locked?: boolean;
  submenuTitle?: string;
  children?: NavDropdownItem[];
}

const INSTITUTIONAL_POLICY_LINKS: NavDropdownItem[] = [
  { label: 'AI Use & Safety Policy', desc: 'NDPA 2023, Traffic-Light tiers & Obio-AI', to: '/ai-policy' },
  { label: 'Information Security Policy', desc: 'ISO 27001, NDPA 2023 & 5-Tier RBAC', to: '/information-security-policy' },
  { label: 'Network Use Policy', desc: 'Campus fiber, Wi-Fi, NgREN & IoT telemetry', to: '/network-use-policy' },
  { label: 'Computer Use Policy', desc: 'Workstations, CBT labs & licensing', to: '/computer-use-policy' },
  { label: 'University Email Use Policy', desc: '@fuatech.edu.ng M365 & anti-phishing', to: '/email-use-policy' },
];

export const Layout: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { session, logout } = usePortal();
  const { announcement } = useInstitution();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [openSubSubmenu, setOpenSubSubmenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [mobileSubGroup, setMobileSubGroup] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<(Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }) | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> });
    };
    const onInstalled = () => setInstallPrompt(null);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setOpenSubmenu(null);
    setOpenSubSubmenu(null);
    setMobileOpen(false);
    setMobileSubGroup(null);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setOpenSubmenu(null);
        setOpenSubSubmenu(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setOpenSubmenu(null);
        setOpenSubSubmenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  // Full-screen LMS mode keeps its dedicated classroom chrome
  const isFullScreenLms = pathname === '/lms' || pathname === '/e-learning' || pathname === '/e-learning/lms';
  if (isFullScreenLms) {
    return <Outlet />;
  }

  const menuGroups: Record<string, { title: string; to: string; items: NavDropdownItem[] }> = {
    administration: {
      title: 'Administration & Governance',
      to: '/about',
      items: [
        { label: 'About FUATech Obio Akpa', desc: 'Heritage, mission, crest & vision', to: '/about' },
        { label: 'Governing Council', desc: 'Statutory Council & Mandate', to: '/page/governing-council' },
        { label: 'University Organogram', desc: 'Visitor, Pro-Chancellor, VC & Principal Officers', to: '/page/organogram' },
        { label: 'People & Staff Directory', desc: 'Principal Officers, Deans & Registry', to: '/people' },
        { label: 'Careers & Staff Vacancies', desc: 'Academic, Library & Non-Teaching recruitment', to: '/career' },
        { label: 'Transparency & FOI Disclosures', desc: 'FTIGTP, FOIA 2011, NUC & ACTU', to: '/transparency' },
        {
          label: 'Institutional Policies',
          desc: 'Senate-ratified ICT, Security & AI policies',
          submenuTitle: 'Senate Institutional Policies',
          children: INSTITUTIONAL_POLICY_LINKS,
        },
        { label: 'Contact & Helpdesk', desc: 'Official @fuatech.edu.ng desks', to: '/contact' },
      ],
    },
    academics: {
      title: 'Faculties, Programmes & Calendar',
      to: '/faculties',
      items: [
        {
          label: `All ${ACADEMIC_FACULTIES.length} Faculties`,
          desc: 'Hover to browse faculties & programmes',
          to: '/faculties',
          submenuTitle: `${ACADEMIC_FACULTIES.length} Academic Faculties`,
          children: ACADEMIC_FACULTIES.map((fac) => ({
            label: fac.name,
            desc: `${fac.code} · ${fac.degreeAward} · ${fac.programmes.length} Programmes`,
            to: `/faculties/${fac.id}`,
            submenuTitle: `${fac.shortName} Programmes`,
            children: fac.programmes.map((prog) => ({
              label: prog.name,
              desc: `${prog.degree} · ${prog.duration.split('/')[0].trim()}`,
              to: `/programme/${prog.slug}`,
            })),
          })),
        },
        { label: `${ALL_PROGRAMMES.length} Accredited Programmes`, desc: 'NUC CCMAS searchable catalogue', to: '/programmes' },
        { label: 'Senate Academic Calendar', desc: '2026/2027 official session dates', to: '/academic-calendar' },
        { label: 'Hybrid LMS Classroom', desc: 'CCMAS video lectures, labs & Obio-AI', to: '/lms' },
        { label: 'E-Library Commons', desc: 'AGORA, ScienceDirect, IEEE & JSTOR', to: '/e-library' },
        { label: 'Open Courseware', desc: 'Free syllabi & study outlines', to: '/open-courseware' },
        { label: 'Certificate & Transcript Verification', desc: 'Employer, WES & Embassy QR check', to: '/verification' },
        { label: 'Official Transcript Portal', desc: 'Apply & track Senate-sealed transcripts', to: '/transcript' },
        { label: 'Alumni & Graduates Directory', desc: 'Convocation roll & verification', to: '/alumni' },
      ],
    },
    admissions: {
      title: 'Admissions & Aid',
      to: '/admissions',
      items: [
        { label: 'Admissions Central Hub', desc: 'Requirements, cut-offs & fee schedules', to: '/admissions' },
        { label: 'Undergraduate Admission (2026/27)', desc: 'JAMB CAPS & Remita TSA screening', to: '/undergraduate-admission' },
        { label: 'Enterprise EduERP & ePortal', desc: 'Student portal, courses & Remita RRR', to: '/eportal' },
        { label: 'Scholarships & NELFUND Aid', desc: 'Federal student loan & bursaries', to: '/page/scholarships' },
        { label: 'Admissions & Portal FAQs', desc: 'Searchable applicant & student guide', to: '/faq' },
      ],
    },
    research: {
      title: 'Research & Directorates',
      to: '/research',
      items: [
        { label: 'Research & Innovation Hub', desc: `${RESEARCH_CENTRES.length} specialized agri-tech centres`, to: '/research' },
        ...DIRECTORATES.map((d) => ({
          label: `${d.acronym} — ${d.name}`,
          desc: d.director,
          to: `/directorates/${d.slug}`,
        })),
      ],
    },
    media: {
      title: 'Media, Campus & Publishing',
      to: '/media',
      items: [
        { label: 'News, Press & Bulletins', desc: 'Official statements, gallery & circulars', to: '/media' },
        { label: 'Campus Life & Obio Akpa Map', desc: 'Hostels, smart-agri farms, CBT halls & map', to: '/campus-life' },
        { label: 'Sports & Athletics', desc: 'VC’s Cup, NUGA & 10 disciplines', to: '/sports' },
        { label: 'Student Complaints & SERVICOM', desc: 'Confidential & whistleblower desk', to: '/student-complaints' },
        { label: 'Microsoft 365 & Webmail', desc: '@fuatech.edu.ng & @student.fuatech.edu.ng', to: '/m365' },
        { label: 'Editorial CMS Studio', desc: 'Gated university publishing console', to: '/cms', locked: true },
      ],
    },
  };

  const navOrder: { key: string; label: string; Icon: LucideIcon }[] = [
    { key: 'administration', label: 'Administration', Icon: Building2 },
    { key: 'academics', label: 'Academics', Icon: BookOpen },
    { key: 'admissions', label: 'Admissions', Icon: GraduationCap },
    { key: 'research', label: 'Research', Icon: FlaskConical },
    { key: 'media', label: 'Media', Icon: Newspaper },
  ];

  const facultyIcons: Record<string, LucideIcon> = {
    fa: Sprout,
    fag: Sprout,
    fane: Leaf,
    fe: Cog,
    fet: Cog,
    fcdt: Cpu,
    fcs: Cpu,
    fmss: Briefcase,
    fms: Briefcase,
    fas: Atom,
    fbas: Atom,
    fbms: FlaskConical,
    fset: Wheat,
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim().includes('@')) return;
    try {
      const raw = localStorage.getItem('fuatech_newsletter_subscribers_v1');
      const arr: string[] = raw ? JSON.parse(raw) : [];
      if (!arr.includes(newsletterEmail.trim().toLowerCase())) {
        arr.push(newsletterEmail.trim().toLowerCase());
        localStorage.setItem('fuatech_newsletter_subscribers_v1', JSON.stringify(arr));
      }
    } catch {
      // ignore storage errors
    }
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen flex flex-col text-[#102419]">
      {/* Quiet Top Institutional Utility Bar */}
      <div className="no-print bg-[#00361e] text-emerald-100 text-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-x-5">
            {!IS_PORTAL_APP && (
              <span className="inline-flex items-center gap-1.5 text-emerald-100/90">
                <MapPin className="w-4 h-4 text-[#e8b84b] shrink-0" />
                <span>Obio Akpa, Akwa Ibom State</span>
              </span>
            )}
            <a
              href="mailto:contact@fuatech.edu.ng"
              className="hidden md:inline-flex items-center gap-1.5 text-emerald-100/85 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#e8b84b] shrink-0" />
              <span>contact@fuatech.edu.ng</span>
            </a>
          </div>

          <div className="flex items-center gap-x-5">
            {IS_PORTAL_APP && (
              <Link to="/" targetSite="main" className="inline-flex items-center gap-1 text-[#e8b84b] hover:text-white font-semibold transition-colors">
                <span>← Main Website ({OFFICIAL_MAIN_DOMAIN})</span>
              </Link>
            )}
            {!IS_PORTAL_APP && (
              <Link to="/transparency" className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <Scale className="w-3.5 h-3.5 text-[#e8b84b]" />
                <span>Transparency &amp; FOI</span>
              </Link>
            )}
            <Link to="/e-library" className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <BookOpen className="w-3.5 h-3.5 text-[#e8b84b]" />
              <span>E-Library</span>
            </Link>
            <Link to="/open-courseware" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <FileText className="w-3.5 h-3.5 text-[#e8b84b]" />
              <span>Open Course</span>
            </Link>
            <Link to="/lms" className="inline-flex items-center gap-1.5 text-[#e8b84b] hover:text-white font-semibold transition-colors">
              <Laptop className="w-3.5 h-3.5" />
              <span>LMS</span>
            </Link>
            {installPrompt && (
              <button
                type="button"
                onClick={async () => {
                  await installPrompt.prompt();
                  await installPrompt.userChoice;
                  setInstallPrompt(null);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#C8962A] hover:bg-[#e8b84b] text-[#062516] text-xs font-bold transition-colors cursor-pointer"
              >
                <Download className="w-3 h-3" />
                <span>{IS_PORTAL_APP ? 'Install Portal App' : 'Install App'}</span>
              </button>
            )}
            {session && (
              <div className="hidden sm:inline-flex items-center gap-2 pl-3 border-l border-white/20">
                <Link
                  to="/student-portal"
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#C8962A] text-[#062516] text-xs font-bold hover:bg-[#e8b84b] transition-colors"
                >
                  <LayoutDashboard className="w-3 h-3" />
                  <span className="max-w-[120px] truncate">{session.fullName.split(' ')[0]}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  aria-label="Sign out of portal session"
                  className="text-emerald-200 hover:text-white cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Two-Row Solid Opaque Sticky Header (Zero Scroll Bleed-Through) */}
      <header ref={navRef} className="no-print sticky top-0 z-50 liquid-glass-nav border-t-[3px] border-[#C8962A]">
        {/* Row 1 (#ffffff solid): FUATech Crest + Full University Name & Location + Direct Action Pills */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-3 bg-white">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 lg:flex-initial lg:shrink-0 group min-h-[44px]">
            <img
              src="/fuatech-logo.png"
              alt="FUATech Official Crest"
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain rounded-full border border-[#006B3C]/20 bg-white p-0.5 shrink-0 shadow-xs"
            />
            <div
              className="leading-tight min-w-0 font-bold"
              style={{ fontFamily: "'Alegreya Sans', sans-serif" }}
            >
              <div className="text-[15px] sm:text-[19px] lg:text-[21px] font-bold text-[#004d2b] tracking-tight group-hover:text-[#006B3C] transition-colors truncate sm:whitespace-nowrap">
                Federal University of Agriculture and Technology
              </div>
              <span className="block text-[11.5px] sm:text-[13px] font-bold text-[#47594e] truncate sm:whitespace-nowrap">
                Obio Akpa, Akwa Ibom State
              </span>
            </div>
          </Link>

          {/* Desktop Direct Action Pills */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search FUATech website and portals"
              className="inline-flex items-center gap-2 min-h-[40px] px-3 py-2 rounded-xl border border-[#c5d9cd] bg-[#f7fbf9] hover:bg-[#e8f5ee] text-[#004d2b] text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#006B3C]" />
              <span>Search</span>
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white border border-[#cddbd3] text-[#47594e]">
                Ctrl K
              </kbd>
            </button>
            <Link
              to="/eportal"
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border text-[13px] font-semibold whitespace-nowrap transition-colors ${
                pathname === '/eportal' || pathname === '/portals'
                  ? 'bg-[#004d2b] text-white border-[#004d2b]'
                  : 'border-[#c5d9cd] bg-white text-[#004d2b] hover:bg-[#e8f5ee]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>ePortal</span>
            </Link>
            <Link
              to="/verification"
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border text-[13px] font-semibold whitespace-nowrap transition-colors ${
                pathname === '/verification' || pathname === '/transcript' || pathname === '/credential-confirmation'
                  ? 'bg-[#004d2b] text-white border-[#004d2b]'
                  : 'border-[#c5d9cd] bg-white text-[#004d2b] hover:bg-[#e8f5ee]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verification</span>
            </Link>
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[#004d2b] text-white text-[13px] font-semibold whitespace-nowrap hover:bg-[#006B3C] transition-colors"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#e8b84b]" />
              <span>Apply</span>
            </Link>
          </div>

          {/* Mobile & Tablet Search + Menu Toggle */}
          <div className="lg:hidden flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search FUATech"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#004d2b] hover:bg-[#e8f5ee] transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#004d2b] hover:bg-[#e8f5ee] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Row 2 (Solid Tinted Bar): Dedicated Desktop Main Navigation Row */}
        <div className="hidden lg:block border-t border-[#d3e0d7] bg-[#f2f8f4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[48px] flex items-center justify-between gap-4">
            <nav className="flex items-center gap-1.5" aria-label="Primary Navigation">
              {navOrder.map(({ key, label, Icon }) => {
                const isOpen = openMenu === key;
                const group = menuGroups[key];
                return (
                  <div
                    key={key}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(key)}
                    onMouseLeave={() => {
                      setOpenMenu(null);
                      setOpenSubmenu(null);
                      setOpenSubSubmenu(null);
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenMenu(isOpen ? null : key)}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl text-[14px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        isOpen
                          ? 'text-[#004d2b] bg-[#e2f2e9]'
                          : 'text-[#102419] hover:text-[#004d2b] hover:bg-[#006B3C]/[0.07]'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#006B3C] shrink-0" />
                      <span>{label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#006B3C]' : 'text-[#47594e]'
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="absolute left-0 top-full pt-2 w-[345px] z-50">
                        <div className="liquid-glass-popover rounded-2xl p-2.5">
                          <div className="px-3 py-2 mb-1 border-b border-[#d3e0d7] flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[#004d2b]">{group.title}</span>
                            <Link to={group.to} className="text-xs font-semibold text-[#006B3C] hover:underline">
                              Overview
                            </Link>
                          </div>
                          <div className="space-y-0.5">
                            {group.items.map((item) => {
                              if (item.children?.length) {
                                const subOpen = openSubmenu === item.label;
                                return (
                                  <div
                                    key={item.label}
                                    className="relative"
                                    onMouseEnter={() => {
                                      setOpenSubmenu(item.label);
                                      setOpenSubSubmenu(null);
                                    }}
                                    onMouseLeave={() => {
                                      setOpenSubmenu(null);
                                      setOpenSubSubmenu(null);
                                    }}
                                  >
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenSubmenu(subOpen ? null : item.label);
                                        setOpenSubSubmenu(null);
                                      }}
                                      className={`w-full min-h-[44px] text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[#102419] transition-colors cursor-pointer ${
                                        subOpen ? 'bg-[#e8f5ee] text-[#004d2b]' : 'hover:bg-[#e8f5ee]'
                                      }`}
                                    >
                                      <div>
                                        <div className="text-[14px] font-semibold">{item.label}</div>
                                        {item.desc && <div className="text-xs text-[#47594e]">{item.desc}</div>}
                                      </div>
                                      <ChevronRight className="w-4 h-4 text-[#47594e] shrink-0" />
                                    </button>
                                    {subOpen && (
                                      <div className="absolute top-0 left-full pl-2 w-[335px] z-50">
                                        <div
                                          className={`liquid-glass-popover rounded-2xl p-2 ${
                                            item.children.some((ch) => ch.children?.length)
                                              ? 'overflow-visible'
                                              : 'max-h-[calc(100vh-160px)] overflow-y-auto'
                                          }`}
                                        >
                                          <div className="px-3 py-1.5 mb-1 border-b border-[#d3e0d7] flex items-center justify-between gap-2">
                                            <span className="text-xs font-semibold text-[#004d2b]">
                                              {item.submenuTitle || item.label}
                                            </span>
                                            {item.to && (
                                              <Link
                                                to={item.to}
                                                className="text-[11px] font-semibold text-[#006B3C] hover:underline shrink-0"
                                              >
                                                View All
                                              </Link>
                                            )}
                                          </div>
                                          <div className="space-y-0.5">
                                            {item.children.map((ch) => {
                                              if (ch.children?.length) {
                                                const subSubOpen = openSubSubmenu === ch.label;
                                                return (
                                                  <div
                                                    key={ch.label}
                                                    className="relative"
                                                    onMouseEnter={() => setOpenSubSubmenu(ch.label)}
                                                    onMouseLeave={() => setOpenSubSubmenu(null)}
                                                  >
                                                    <div
                                                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl transition-colors ${
                                                        subSubOpen ? 'bg-[#e8f5ee]' : 'hover:bg-[#e8f5ee]'
                                                      }`}
                                                    >
                                                      <Link
                                                        to={ch.to || '/'}
                                                        className="min-w-0 flex-1"
                                                      >
                                                        <div className="text-[13.5px] font-semibold text-[#102419] leading-snug">
                                                          {ch.label}
                                                        </div>
                                                        {ch.desc && (
                                                          <div className="text-[11.5px] text-[#47594e] mt-0.5">
                                                            {ch.desc}
                                                          </div>
                                                        )}
                                                      </Link>
                                                      <ChevronRight className="w-4 h-4 text-[#006B3C] shrink-0" />
                                                    </div>

                                                    {subSubOpen && (
                                                      <div className="absolute top-0 left-full pl-2 w-[315px] z-50">
                                                        <div className="liquid-glass-popover rounded-2xl p-2 max-h-[calc(100vh-160px)] overflow-y-auto">
                                                          <div className="px-3 py-1.5 mb-1 border-b border-[#d3e0d7] flex items-center justify-between gap-2">
                                                            <span className="text-xs font-semibold text-[#004d2b] truncate">
                                                              {ch.submenuTitle || ch.label}
                                                            </span>
                                                            {ch.to && (
                                                              <Link
                                                                to={ch.to}
                                                                className="text-[11px] font-semibold text-[#006B3C] hover:underline shrink-0"
                                                              >
                                                                Faculty Page
                                                              </Link>
                                                            )}
                                                          </div>
                                                          <div className="space-y-0.5">
                                                            {ch.children.map((prog) => (
                                                              <Link
                                                                key={prog.to}
                                                                to={prog.to || '/'}
                                                                className="block px-3 py-2 rounded-xl hover:bg-[#e8f5ee] transition-colors"
                                                              >
                                                                <div className="text-[13.5px] font-semibold text-[#102419] leading-snug">
                                                                  {prog.label}
                                                                </div>
                                                                {prog.desc && (
                                                                  <div className="text-[11.5px] text-[#47594e] mt-0.5">
                                                                    {prog.desc}
                                                                  </div>
                                                                )}
                                                              </Link>
                                                            ))}
                                                          </div>
                                                        </div>
                                                      </div>
                                                    )}
                                                  </div>
                                                );
                                              }

                                              return (
                                                <Link
                                                  key={ch.to}
                                                  to={ch.to || '/'}
                                                  className="block px-3 py-2 rounded-xl hover:bg-[#e8f5ee] transition-colors"
                                                >
                                                  <div className="text-sm font-semibold text-[#102419]">{ch.label}</div>
                                                  {ch.desc && <div className="text-xs text-[#47594e]">{ch.desc}</div>}
                                                </Link>
                                              );
                                            })}
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                );
                              }

                              return (
                                <Link
                                  key={item.to}
                                  to={item.to || '/'}
                                  className={`flex items-start justify-between gap-2 px-3 py-2 rounded-xl hover:bg-[#e8f5ee] transition-colors ${
                                    item.locked ? 'mt-1 pt-2.5 border-t border-[#d3e0d7]' : ''
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <div className="text-[14px] font-semibold text-[#102419] flex items-center gap-1.5">
                                      {item.locked && <Lock className="w-3.5 h-3.5 text-[#006B3C]" />}
                                      <span className="truncate">{item.label}</span>
                                    </div>
                                    {item.desc && <div className="text-xs text-[#47594e] truncate">{item.desc}</div>}
                                  </div>
                                  {item.locked && (
                                    <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#e8f5ee] text-[#006B3C]">
                                      Gated
                                    </span>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Direct Main Nav Links after Media: Contact Us & FAQ */}
              <Link
                to="/contact"
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl text-[14px] font-bold whitespace-nowrap transition-colors ${
                  pathname === '/contact'
                    ? 'text-[#004d2b] bg-[#e2f2e9]'
                    : 'text-[#102419] hover:text-[#004d2b] hover:bg-[#006B3C]/[0.07]'
                }`}
              >
                <PhoneCall className="w-4 h-4 text-[#006B3C] shrink-0" />
                <span>Contact Us</span>
              </Link>
              <Link
                to="/faq"
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl text-[14px] font-bold whitespace-nowrap transition-colors ${
                  pathname === '/faq' || pathname === '/faqs'
                    ? 'text-[#004d2b] bg-[#e2f2e9]'
                    : 'text-[#102419] hover:text-[#004d2b] hover:bg-[#006B3C]/[0.07]'
                }`}
              >
                <HelpCircle className="w-4 h-4 text-[#006B3C] shrink-0" />
                <span>FAQ</span>
              </Link>
            </nav>

            <div className="hidden xl:flex items-center gap-3 text-xs font-medium text-[#47594e]">
              <span>Est 2025 | A Federal University of Agriculture &amp; Technology</span>
            </div>
          </div>
        </div>

        {/* CMS-Managed Site Green Alert/Notice Bar */}
        {announcement.enabled && announcement.text.trim() && (
          <div className="bg-[#006B3C] text-white border-t border-[#004d2b]/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap sm:flex-nowrap items-start sm:items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm leading-snug">
              <span className="font-bold text-[#e8b84b] shrink-0">Alert/Notice:</span>
              {announcement.hasLink && announcement.linkUrl.trim() ? (
                /^https?:\/\//i.test(announcement.linkUrl.trim()) ? (
                  <a
                    href={announcement.linkUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white no-underline hover:no-underline hover:text-[#e8b84b] transition-colors font-medium break-words"
                  >
                    {announcement.text.trim()}
                  </a>
                ) : (
                  <Link
                    to={announcement.linkUrl.trim()}
                    className="text-white no-underline hover:no-underline hover:text-[#e8b84b] transition-colors font-medium break-words"
                  >
                    {announcement.text.trim()}
                  </Link>
                )
              ) : (
                <span className="text-white no-underline hover:text-[#e8b84b] transition-colors font-medium cursor-default break-words">
                  {announcement.text.trim()}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Mobile & Tablet Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#d3e0d7] shadow-xl max-h-[82vh] overflow-y-auto">
            <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-3">
              <div className="grid grid-cols-2 gap-3 pb-4 border-b border-[#d3e0d7]">
                <Link
                  to="/eportal"
                  className="flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-xl bg-[#004d2b] text-white text-sm font-semibold"
                >
                  <Layers className="w-4 h-4 text-[#e8b84b]" />
                  <span>ePortal Hub</span>
                </Link>
                <Link
                  to="/verification"
                  className="flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-xl bg-[#e8f5ee] text-[#004d2b] border border-[#c5d9cd] text-sm font-semibold"
                >
                  <ShieldCheck className="w-4 h-4 text-[#006B3C]" />
                  <span>Verification</span>
                </Link>
              </div>

              {navOrder.map(({ key, label, Icon }) => {
                const expanded = mobileGroup === key;
                const group = menuGroups[key];
                return (
                  <div key={key} className="border-b border-[#d3e0d7]/70 pb-1">
                    <button
                      type="button"
                      onClick={() => setMobileGroup(expanded ? null : key)}
                      className="w-full min-h-[46px] flex items-center justify-between px-2 text-base font-semibold text-[#004d2b] cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#006B3C]" />
                        <span>{label}</span>
                      </span>
                      <ChevronDown className={`w-5 h-5 transition-transform ${expanded ? 'rotate-180 text-[#006B3C]' : 'text-[#47594e]'}`} />
                    </button>
                    {expanded && (
                      <div className="pl-2 pb-2 space-y-1">
                        {group.items.map((item) =>
                          item.children ? (
                            <div key={item.label} className="space-y-1 pl-2 border-l-2 border-[#c5d9cd]">
                              <div className="px-3 py-1 flex items-center justify-between gap-2">
                                <span className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">
                                  {item.label}
                                </span>
                                {item.to && (
                                  <Link
                                    to={item.to}
                                    className="text-xs font-semibold text-[#006B3C] underline"
                                  >
                                    View All
                                  </Link>
                                )}
                              </div>
                              {item.children.map((ch) =>
                                ch.children?.length ? (
                                  <div key={ch.label} className="space-y-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setMobileSubGroup(mobileSubGroup === ch.label ? null : ch.label)
                                      }
                                      className="w-full flex items-center justify-between gap-2 min-h-[42px] px-3 py-1.5 rounded-lg text-left text-sm font-semibold text-[#102419] hover:bg-[#e8f5ee] cursor-pointer"
                                    >
                                      <span className="leading-snug">{ch.label}</span>
                                      <ChevronDown
                                        className={`w-4 h-4 shrink-0 transition-transform ${
                                          mobileSubGroup === ch.label
                                            ? 'rotate-180 text-[#006B3C]'
                                            : 'text-[#47594e]'
                                        }`}
                                      />
                                    </button>
                                    {mobileSubGroup === ch.label && (
                                      <div className="pl-3 ml-2 border-l-2 border-[#e2ece5] space-y-0.5 pb-1">
                                        {ch.to && (
                                          <Link
                                            to={ch.to}
                                            className="flex items-center min-h-[38px] px-2.5 rounded-lg text-xs font-bold text-[#006B3C] hover:bg-[#e8f5ee]"
                                          >
                                            Open Faculty Portal →
                                          </Link>
                                        )}
                                        {ch.children.map((prog) => (
                                          <Link
                                            key={prog.to}
                                            to={prog.to || '/'}
                                            className="flex items-center min-h-[40px] px-2.5 py-1 rounded-lg text-[13.5px] font-medium text-[#1b2e23] hover:bg-[#e8f5ee] leading-snug"
                                          >
                                            {prog.label}
                                          </Link>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  <Link
                                    key={ch.to}
                                    to={ch.to || '/'}
                                    className="flex items-center min-h-[42px] px-3 rounded-lg text-sm font-medium text-[#102419] hover:bg-[#e8f5ee]"
                                  >
                                    {ch.label}
                                  </Link>
                                )
                              )}
                            </div>
                          ) : (
                            <Link
                              key={item.to}
                              to={item.to || '/'}
                              className="flex items-center justify-between min-h-[42px] px-3 rounded-lg text-sm font-medium text-[#102419] hover:bg-[#e8f5ee]"
                            >
                              <span>{item.label}</span>
                              {item.locked && <Lock className="w-3.5 h-3.5 text-[#006B3C]" />}
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="border-b border-[#d3e0d7]/70 pb-1">
                <Link
                  to="/contact"
                  className="w-full min-h-[46px] flex items-center justify-between px-2 text-base font-semibold text-[#004d2b] hover:bg-[#e8f5ee] rounded-lg transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-[#006B3C]" />
                    <span>Contact Us</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#47594e]" />
                </Link>
              </div>
              <div className="border-b border-[#d3e0d7]/70 pb-1">
                <Link
                  to="/faq"
                  className="w-full min-h-[46px] flex items-center justify-between px-2 text-base font-semibold text-[#004d2b] hover:bg-[#e8f5ee] rounded-lg transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#006B3C]" />
                    <span>FAQ</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#47594e]" />
                </Link>
              </div>

              <div className="pt-2">
                <Link
                  to="/admissions"
                  className="w-full flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-xl bg-[#C8962A] text-[#062516] text-sm font-bold"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Apply for 2026/2027 Admission</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>

      {/* Bottom-left Cookie Policy link button (renders ONLY on data-collection pages) */}
      <FloatingCookieBadge />

      {/* Original FUATech Two-Tone Architectural Footer */}
      <footer className="no-print relative">
        {/* Band 1: Warm Ivory Public-Domain Statutory Service & Enquiry Desks */}
        <div className="bg-[#f4f1e8] border-t-2 border-[#C8962A]/45 text-[#102419]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 mb-5 border-b border-[#d8d2c0]">
              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#8a6112]">
                  Direct Institutional Channels
                </div>
                <h4 className="font-editorial text-xl sm:text-2xl font-bold text-[#004d2b] mt-0.5">
                  Public-Domain Statutory Service &amp; Enquiry Desks
                </h4>
              </div>
              <span className="text-xs font-medium text-[#47594e]">
                Service Hours: Mon–Fri, 8:00 AM – 4:00 PM WAT
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  title: 'Admissions & Screening Desk',
                  email: 'admissions@fuatech.edu.ng',
                  sub: 'UTME/DE screening, JAMB CAPS & quotas',
                  to: '/admissions',
                  Icon: GraduationCap,
                },
                {
                  title: 'Transcripts & Verification Desk',
                  email: 'transcripts@fuatech.edu.ng',
                  sub: 'Official transcripts, WES & embassy checks',
                  to: '/verification',
                  Icon: FileText,
                },
                {
                  title: 'ICT & Microsoft 365 Helpdesk',
                  email: 'dict@fuatech.edu.ng',
                  sub: 'EduERP, @fuatech.edu.ng email & MFA',
                  to: '/m365',
                  Icon: Mail,
                },
                {
                  title: 'Student Complaints & SERVICOM',
                  email: 'servicom@fuatech.edu.ng',
                  sub: 'Identified & whistleblower ombudsman',
                  to: '/student-complaints',
                  Icon: MessageSquareWarning,
                },
              ].map(({ title, email, sub, to, Icon }) => (
                <Link
                  key={title}
                  to={to}
                  className="group rounded-2xl bg-white border border-[#d9d4c5] hover:border-[#004d2b] border-t-[3px] border-t-[#006B3C] hover:border-t-[#C8962A] p-4 space-y-1.5 shadow-xs hover:shadow-md transition-all block min-w-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#004d2b] truncate">{title}</span>
                    <Icon className="w-4 h-4 text-[#C8962A] shrink-0" />
                  </div>
                  <div className="text-xs font-mono font-semibold text-[#006B3C] truncate">{email}</div>
                  <div className="text-[11px] text-[#47594e] leading-snug">{sub}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Band 2: Deep Forest-Canopy Institutional Footer Body */}
        <div className="bg-[#062115] text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-fua-grid opacity-20 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
            {/* Asymmetric Split Masthead: Left Crest Lockup + Right Official Dispatch Subscription */}
            <div className="grid lg:grid-cols-12 gap-8 items-center pb-10 border-b border-white/10">
              <div className="lg:col-span-6 min-w-0 flex items-start gap-4">
                <Link to="/" className="w-16 h-16 rounded-2xl bg-white p-1.5 border-2 border-[#C8962A] shrink-0 shadow-md">
                  <img
                    src="/fuatech-logo.png"
                    alt="Official Seal of Federal University of Agriculture and Technology, Obio Akpa"
                    className="w-full h-full object-contain"
                  />
                </Link>
                <div className="min-w-0 space-y-1">
                  <Link to="/" className="block font-editorial text-xl sm:text-2xl font-bold text-white leading-tight hover:text-[#e8b84b] transition-colors">
                    Federal University of Agriculture and Technology
                  </Link>
                  <div className="text-xs font-semibold text-[#e8b84b]">
                    Obio Akpa, Oruk Anam LGA, Akwa Ibom State, Nigeria
                  </div>
                  <div className="text-xs italic text-emerald-200/80">
                    Motto: Eco-innovation &amp; Food Sustainability
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 min-w-0">
                <div className="rounded-2xl bg-white/[0.06] border border-white/12 p-4 sm:p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#e8b84b]">
                      Official University e-Dispatch
                    </span>
                    <span className="text-[11px] text-emerald-200/75">
                      Senate Circulars &amp; Admissions Alerts
                    </span>
                  </div>
                  {newsletterDone ? (
                    <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/30 px-4 py-2.5 text-xs font-semibold text-[#e8b84b] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Subscribed to FUATech Official Dispatch!</span>
                    </div>
                  ) : (
                    <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="Enter your email for official bulletins..."
                        aria-label="Email address for FUATech newsletter"
                        className="flex-1 min-w-0 min-h-[42px] px-3.5 rounded-xl bg-[#03160d] border border-white/15 focus:border-[#e8b84b] text-xs text-white placeholder:text-emerald-200/55 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="min-h-[42px] px-5 rounded-xl bg-[#C8962A] hover:bg-[#e8b84b] text-[#062516] font-bold text-xs inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                      >
                        <span>Subscribe</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

            {/* Single-Line Quick-Links Ribbon (Zero Orphan Wrapping on Desktop) */}
            <div className="py-4 border-b border-white/10 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#e8b84b] shrink-0">
                Quick Links
              </span>
              <nav
                aria-label="Footer Quick Links"
                className="flex flex-wrap lg:flex-nowrap items-center gap-x-4 xl:gap-x-5 gap-y-2 text-xs sm:text-[13px] font-medium text-emerald-100/90"
              >
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About', to: '/about' },
                  { label: 'Leadership', to: '/people' },
                  { label: 'Faculties', to: '/faculties' },
                  { label: 'Programmes', to: '/programmes' },
                  { label: 'Admissions', to: '/admissions' },
                  { label: 'Research', to: '/research' },
                  { label: 'EduERP', to: '/eportal' },
                  { label: 'LMS', to: '/lms' },
                  { label: 'Verification', to: '/verification' },
                  { label: 'Alumni', to: '/alumni' },
                  { label: 'Transparency', to: '/transparency' },
                  { label: 'FAQ', to: '/faq' },
                  { label: 'Contact', to: '/contact' },
                ].map((lnk) => (
                  <Link
                    key={lnk.label}
                    to={lnk.to}
                    className="whitespace-nowrap hover:text-[#e8b84b] transition-colors"
                  >
                    {lnk.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* 4-Column Institutional Directory Grid */}
            <div className="py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9">
              {/* Col 1: Campus, Governance & Socials (4 cols) */}
              <div className="lg:col-span-4 min-w-0 space-y-4">
                <div>
                  <h3 className="font-editorial text-lg font-semibold text-white">Campus &amp; Governance</h3>
                  <div className="w-9 h-0.5 bg-[#C8962A] mt-1.5" />
                </div>
                <p className="text-sm text-emerald-100/75 leading-relaxed">
                  {FUATECH_IDENTITY.fullName} (FUATech) advances climate-smart agriculture, engineering, computing, and
                  food sustainability across 7 faculties and 40 NUC CCMAS degree programmes.
                </p>
                <div className="space-y-2 text-xs text-emerald-100/85">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#e8b84b] shrink-0 mt-0.5" />
                    <span>P.M.B. 1018, Obio Akpa, Oruk Anam LGA, Akwa Ibom State</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#e8b84b] shrink-0" />
                    <span>contact@fuatech.edu.ng · registrar@fuatech.edu.ng</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  {[
                    { label: 'Facebook', text: 'f', href: 'https://facebook.com/FUATechSocial' },
                    { label: 'X', text: '𝕏', href: 'https://x.com/FUATechSocial' },
                    { label: 'YouTube', text: '▶', href: 'https://youtube.com/@FUATechSocial' },
                    { label: 'LinkedIn', text: 'in', href: 'https://linkedin.com/company/FUATechSocial' },
                  ].map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`FUATech ${soc.label}`}
                      className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-[#C8962A] hover:text-[#062516] text-emerald-100 flex items-center justify-center transition-colors text-xs font-bold"
                    >
                      {soc.text}
                    </a>
                  ))}
                </div>
                <div className="pt-3 border-t border-white/10 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e8b84b]">
                    Careers &amp; Recruitment
                  </div>
                  <ul className="space-y-1.5 text-sm text-emerald-100/85">
                    <li>
                      <Link
                        to="/career"
                        className="inline-flex items-center gap-2 hover:text-[#e8b84b] transition-colors font-medium"
                      >
                        <Briefcase className="w-3.5 h-3.5 text-[#e8b84b]/80 shrink-0" />
                        <span>Careers &amp; Vacancy Advertisement</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/vacancies"
                        className="inline-flex items-center gap-2 hover:text-[#e8b84b] transition-colors font-medium"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#e8b84b]/80 shrink-0" />
                        <span>Application for Recruitment</span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Col 2: Academic Faculties (3 cols) */}
              <div className="lg:col-span-3 min-w-0 space-y-4">
                <div>
                  <h3 className="font-editorial text-lg font-semibold text-white">
                    Academic Faculties ({ACADEMIC_FACULTIES.length})
                  </h3>
                  <div className="w-9 h-0.5 bg-[#C8962A] mt-1.5" />
                </div>
                <ul className="space-y-2 text-sm text-emerald-100/85">
                  {ACADEMIC_FACULTIES.map((fac) => {
                    const FacIcon = facultyIcons[fac.id] || BookOpen;
                    return (
                      <li key={fac.id}>
                        <Link to={`/faculties/${fac.id}`} className="flex items-center gap-2 hover:text-[#e8b84b] transition-colors">
                          <FacIcon className="w-3.5 h-3.5 text-[#e8b84b]/80 shrink-0" />
                          <span className="truncate">{fac.name}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  to="/programmes"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e8b84b] hover:text-white transition-colors pt-1"
                >
                  <span>Browse All {ALL_PROGRAMMES.length} NUC Programmes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Col 3: Digital Campus & Portals (3 cols) */}
              <div className="lg:col-span-3 min-w-0 space-y-4">
                <div>
                  <h3 className="font-editorial text-lg font-semibold text-white">Digital Campus &amp; Portals</h3>
                  <div className="w-9 h-0.5 bg-[#C8962A] mt-1.5" />
                </div>
                <ul className="space-y-2 text-sm text-emerald-100/85">
                  {[
                    { label: 'Enterprise EduERP Hub', to: '/eportal', Icon: LayoutDashboard },
                    { label: 'Microsoft 365 & Webmail', to: '/m365', Icon: Mail },
                    { label: 'Hybrid LMS Classroom', to: '/lms', Icon: Laptop },
                    { label: 'Certificate & Records Verify', to: '/verification', Icon: ShieldCheck },
                    { label: 'Official iTranscript Portal', to: '/transcript', Icon: FileText },
                    { label: 'University E-Library', to: '/e-library', Icon: BookOpen },
                    { label: 'Senate Academic Calendar', to: '/academic-calendar', Icon: Calendar },
                    { label: 'Student Complaints & SERVICOM', to: '/student-complaints', Icon: MessageSquareWarning },
                    { label: 'Editorial CMS Studio', to: '/cms', Icon: Lock },
                  ].map(({ label, to, Icon }) => (
                    <li key={label}>
                      <Link to={to} className="flex items-center gap-2 hover:text-[#e8b84b] transition-colors">
                        <Icon className="w-3.5 h-3.5 text-[#e8b84b]/80 shrink-0" />
                        <span className="truncate">{label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 4: Directorates & Accreditation (2 cols) */}
              <div className="lg:col-span-2 min-w-0 space-y-4">
                <div>
                  <h3 className="font-editorial text-lg font-semibold text-white">Directorates</h3>
                  <div className="w-9 h-0.5 bg-[#C8962A] mt-1.5" />
                </div>
                <ul className="space-y-2 text-sm text-emerald-100/85">
                  {[
                    { label: 'ICT Directorate (DICT)', to: '/directorates/dict' },
                    { label: 'Student Affairs (SAD)', to: '/directorates/sad' },
                    { label: 'Academic Planning (DAP)', to: '/directorates/dap' },
                    { label: 'Works & Physical (DPP)', to: '/directorates/dpp' },
                    { label: 'General Studies (GST)', to: '/directorates/gst' },
                    { label: '7 Research Centres', to: '/research' },
                    { label: 'AI Use & Safety Policy', to: '/ai-policy' },
                    { label: 'Transparency & FOI', to: '/transparency' },
                  ].map(({ label, to }) => (
                    <li key={label}>
                      <Link to={to} className="hover:text-[#e8b84b] transition-colors block truncate">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-white/10">
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#004d2b] border border-[#C8962A]/40 text-xs font-semibold text-white">
                    <ShieldCheck className="w-4 h-4 text-[#e8b84b] shrink-0" />
                    <span>NUC CCMAS Accredited</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Band 3: Deepest Canopy Legal & Governance Strip */}
        <div className="bg-[#03160d] border-t border-white/10 text-xs text-emerald-100/75">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              © {new Date().getFullYear()} Federal University of Agriculture and Technology (FUATech), Obio Akpa. All rights reserved.
            </div>
            <nav aria-label="Legal & Compliance Links" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium">
              <Link to="/ai-policy" className="hover:text-[#e8b84b] transition-colors">
                AI Policy
              </Link>
              <Link to="/privacy" className="hover:text-[#e8b84b] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/consent-policy" className="hover:text-[#e8b84b] transition-colors">
                Consent Policy
              </Link>
              <Link to="/terms" className="hover:text-[#e8b84b] transition-colors">
                Terms of Use
              </Link>
              <Link to="/sitemap" className="hover:text-[#e8b84b] transition-colors">
                Sitemap
              </Link>
            </nav>
          </div>
        </div>
      </footer>
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
