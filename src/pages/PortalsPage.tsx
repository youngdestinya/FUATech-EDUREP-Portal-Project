import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  GraduationCap,
  Laptop,
  Mail,
  BookOpen,
  FileText,
  ShieldCheck,
  Award,
  Calendar,
  Users,
  Scale,
  MessageSquareWarning,
  Layers,
  PenSquare,
  ArrowRight,
  LifeBuoy,
  LogIn,
  Globe,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  KeyRound,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SiteLink } from '../components/SiteLink';
import { PasswordRecoveryModal } from '../components/PasswordRecoveryModal';
import { PortalSystemStatusBar } from '../components/PortalSystemStatusBar';
import {
  IS_PORTAL_APP,
  OFFICIAL_MAIN_DOMAIN,
  OFFICIAL_PORTAL_DOMAIN,
  resolveSiteDestination,
} from '../config/siteConfig';

interface PortalPalette {
  accent: string;
  deep: string;
  gradient: string;
  border: string;
  iconBg: string;
  softTint: string;
}

interface PortalEntry {
  id: string;
  title: string;
  shortTitle: string;
  badge: string;
  desc: string;
  to: string;
  icon: LucideIcon;
  accessMode: 'credentials' | 'lookup' | 'open';
  idLabel: string;
  idPlaceholder: string;
  secretLabel?: string;
  secretPlaceholder?: string;
  ctaLabel: string;
  highlights: string[];
  accessNote: string;
}

const CARD_PALETTES: PortalPalette[] = [
  {
    accent: '#0A7C4A',
    deep: '#064E30',
    gradient:
      'linear-gradient(145deg, rgba(224, 246, 234, 0.78) 0%, rgba(255, 255, 255, 0.72) 100%)',
    border: 'rgba(10, 124, 74, 0.24)',
    iconBg: 'rgba(10, 124, 74, 0.13)',
    softTint: '#E9F8F0',
  },
  {
    accent: '#B97415',
    deep: '#6B4007',
    gradient:
      'linear-gradient(145deg, rgba(253, 241, 210, 0.80) 0%, rgba(255, 255, 255, 0.72) 100%)',
    border: 'rgba(185, 116, 21, 0.26)',
    iconBg: 'rgba(185, 116, 21, 0.14)',
    softTint: '#FEF6E4',
  },
  {
    accent: '#2563B8',
    deep: '#153A70',
    gradient:
      'linear-gradient(145deg, rgba(226, 237, 254, 0.80) 0%, rgba(255, 255, 255, 0.72) 100%)',
    border: 'rgba(37, 99, 184, 0.24)',
    iconBg: 'rgba(37, 99, 184, 0.13)',
    softTint: '#ECF3FE',
  },
  {
    accent: '#5B46C8',
    deep: '#33237D',
    gradient:
      'linear-gradient(145deg, rgba(235, 229, 254, 0.80) 0%, rgba(255, 255, 255, 0.72) 100%)',
    border: 'rgba(91, 70, 200, 0.24)',
    iconBg: 'rgba(91, 70, 200, 0.13)',
    softTint: '#F2EEFE',
  },
  {
    accent: '#0E7C86',
    deep: '#0B4A52',
    gradient:
      'linear-gradient(145deg, rgba(222, 244, 246, 0.80) 0%, rgba(255, 255, 255, 0.72) 100%)',
    border: 'rgba(14, 124, 134, 0.24)',
    iconBg: 'rgba(14, 124, 134, 0.13)',
    softTint: '#E9F7F8',
  },
  {
    accent: '#C25634',
    deep: '#732A14',
    gradient:
      'linear-gradient(145deg, rgba(252, 231, 223, 0.80) 0%, rgba(255, 255, 255, 0.72) 100%)',
    border: 'rgba(194, 86, 52, 0.24)',
    iconBg: 'rgba(194, 86, 52, 0.13)',
    softTint: '#FDF0EB',
  },
  {
    accent: '#8D3E9B',
    deep: '#511D5B',
    gradient:
      'linear-gradient(145deg, rgba(242, 226, 246, 0.80) 0%, rgba(255, 255, 255, 0.72) 100%)',
    border: 'rgba(141, 62, 155, 0.24)',
    iconBg: 'rgba(141, 62, 155, 0.13)',
    softTint: '#F7ECF9',
  },
];

const PORTALS: PortalEntry[] = [
  {
    id: 'eduerp',
    title: 'Enterprise EduERP & Student Portal',
    shortTitle: 'Enterprise EduERP & Student Portal',
    badge: 'Core ERP',
    desc: 'Unified student records, Form 01 course registration, Remita TSA fees, live CGPA results, hostel allocation, CBT exam docket, and Staff RBAC.',
    to: '/student-portal',
    icon: LayoutDashboard,
    accessMode: 'credentials',
    idLabel: 'Matriculation Number or Staff ID',
    idPlaceholder: 'e.g. FUAT2026AGR001 or STF/ICT/014',
    secretLabel: 'Portal Password',
    secretPlaceholder: 'Enter your EduERP password',
    ctaLabel: 'Sign In & Launch EduERP',
    highlights: ['Form 01 Course Registration', 'Remita TSA Fee Sync', 'Live CGPA & CBT Docket'],
    accessNote: 'Role-based access for Students, Bursary, Registry, Senate & ICT Administrators.',
  },
  {
    id: 'admissions',
    title: 'Undergraduate Admissions Portal (2026/27)',
    shortTitle: 'Undergraduate Admissions (2026/27)',
    badge: 'Open Now',
    desc: 'Apply for UTME, Direct Entry, or International admission with OTP verification, Remita RRR screening, and OCR credential upload.',
    to: '/undergraduate-admission',
    icon: GraduationCap,
    accessMode: 'credentials',
    idLabel: 'JAMB Reg. No. or Applicant Email',
    idPlaceholder: 'e.g. 202630194821AB or applicant@email.com',
    secretLabel: 'Application PIN / Password',
    secretPlaceholder: 'Enter your applicant PIN or password',
    ctaLabel: 'Access Admissions Portal',
    highlights: ['JAMB CAPS Integration', 'Remita RRR Screening', 'OCR O’Level Upload'],
    accessNote: 'New applicants can also launch directly to create a fresh 2026/2027 admission profile.',
  },
  {
    id: 'lms',
    title: 'Hybrid LMS Virtual Classroom',
    shortTitle: 'Hybrid LMS Virtual Classroom',
    badge: 'Obio-AI',
    desc: 'Interactive online coursework across all FUATech faculties with lecture notes, practical labs, quizzes, and Obio-AI study assistant.',
    to: '/e-learning',
    icon: Laptop,
    accessMode: 'credentials',
    idLabel: 'Student Matric No. or Lecturer Email',
    idPlaceholder: 'e.g. FUAT2026CMP001 or lecturer@fuatech.edu.ng',
    secretLabel: 'LMS Access Password',
    secretPlaceholder: 'Enter your LMS classroom password',
    ctaLabel: 'Enter Virtual Classroom',
    highlights: ['CCMAS Video Modules', 'Practical Lab Guides', 'Obio-AI Study Tutor'],
    accessNote: 'Synced with your registered semester courses on FUATech Enterprise EduERP.',
  },
  {
    id: 'm365',
    title: 'Microsoft 365 Institutional Email',
    shortTitle: 'Microsoft 365 Cloud Email',
    badge: 'M365 Cloud',
    desc: 'Official @fuatech.edu.ng staff and @student.fuatech.edu.ng student mailboxes, Outlook Web, Microsoft Teams, and 1 TB OneDrive.',
    to: '/m365',
    icon: Mail,
    accessMode: 'credentials',
    idLabel: 'Official Institutional Email',
    idPlaceholder: 'name@fuatech.edu.ng or matric@student.fuatech.edu.ng',
    secretLabel: 'Microsoft 365 Password',
    secretPlaceholder: 'Enter your M365 cloud password',
    ctaLabel: 'Sign In to M365 Portal',
    highlights: ['Outlook & Teams', '1 TB OneDrive Cloud', 'SSO Identity Protection'],
    accessNote: 'Protected by Microsoft Entra ID multi-factor authentication managed by DICT.',
  },
  {
    id: 'itranscript',
    title: 'Official iTranscript Portal',
    shortTitle: 'Official iTranscript Portal',
    badge: 'Registry',
    desc: 'Order instant Student Copy PDFs or Official Receiving Body transcripts with Paystack checkout and DHL Express tracking.',
    to: '/transcript',
    icon: FileText,
    accessMode: 'credentials',
    idLabel: 'Matriculation No. or Tracking Reference',
    idPlaceholder: 'e.g. FUAT2026AGR001 or TRN-2026-0091',
    secretLabel: 'Registry Access PIN / Password',
    secretPlaceholder: 'Enter your portal password or PIN',
    ctaLabel: 'Launch iTranscript Desk',
    highlights: ['Instant Student Copy PDF', 'WES & Embassy Dispatch', 'DHL Express Tracking'],
    accessNote: 'All official transcripts carry Senate digital seal and SHA-256 verification hash.',
  },
  {
    id: 'verification',
    title: 'Records & Studentship Verification',
    shortTitle: 'Records & Studentship Verification',
    badge: 'SHA-256 QR',
    desc: 'Instant employer, embassy, and WES verification of FUATech degrees, statements of result, and active studentship status.',
    to: '/verification',
    icon: ShieldCheck,
    accessMode: 'lookup',
    idLabel: 'Matriculation No. or Verification Serial',
    idPlaceholder: 'e.g. FUAT2026CDT001 or CERT-2026-0048',
    ctaLabel: 'Verify Official Record',
    highlights: ['Tamper-Proof SHA-256', 'Embassy & WES Ready', 'Instant Status Check'],
    accessNote: 'Public institutional registry — no password required for authorized third-party verifiers.',
  },
  {
    id: 'credentials',
    title: 'Degree Credential Confirmation',
    shortTitle: 'Degree Credential Confirmation',
    badge: 'Senate Seal',
    desc: 'Direct Senate-verified electronic degree certificate inspection, checksum validation, and single-page A4 PDF printing.',
    to: '/credential-confirmation',
    icon: Award,
    accessMode: 'lookup',
    idLabel: 'Certificate Number or Matriculation No.',
    idPlaceholder: 'e.g. FUAT-DEG-2026-001 or FUAT2026AGR001',
    ctaLabel: 'Confirm Degree Credential',
    highlights: ['Senate Electronic Seal', 'Checksum Validation', 'Single-Page A4 Export'],
    accessNote: 'Inspect official FUATech electronic credentials authenticated by the University Registry.',
  },
  {
    id: 'complaints',
    title: 'Student Complaints & SERVICOM',
    shortTitle: 'Student Complaints & SERVICOM',
    badge: '256-Bit',
    desc: 'Lodge confidential or 100% anonymous grievances with live Ticket ID tracking and anti-victimization protection.',
    to: '/complaints',
    icon: MessageSquareWarning,
    accessMode: 'lookup',
    idLabel: 'Matric No. (Optional) or Existing Ticket ID',
    idPlaceholder: 'e.g. SRV-2026-1042 or leave blank for anonymous',
    ctaLabel: 'Open SERVICOM Desk',
    highlights: ['100% Anonymous Option', 'Live Ticket Tracking', 'Ombudsman Escalation'],
    accessNote: 'Protected under FUATech Student Welfare & Anti-Victimization Charter.',
  },
  {
    id: 'cms',
    title: 'Editorial CMS Publishing Studio',
    shortTitle: 'Editorial CMS Publishing Studio',
    badge: 'Staff Admin',
    desc: 'Authorized Directorate of Information publishing console for official news articles, press releases, and Senate circulars.',
    to: '/cms',
    icon: PenSquare,
    accessMode: 'credentials',
    idLabel: 'Authorized Staff Email',
    idPlaceholder: 'editor@fuatech.edu.ng',
    secretLabel: 'CMS Security Passkey',
    secretPlaceholder: 'Enter editorial passkey',
    ctaLabel: 'Authenticate & Open CMS',
    highlights: ['Press & Circular Publishing', 'Site Alert Management', 'Audit Trail Logging'],
    accessNote: 'Restricted to cleared Directorate of Information & ICT editorial personnel.',
  },
  {
    id: 'elibrary',
    title: 'E-Library & Knowledge Commons',
    shortTitle: 'E-Library & Knowledge Commons',
    badge: 'Main Website',
    desc: '24/7 access to FAO AGORA, Research4Life, ScienceDirect, IEEE Xplore, JSTOR, PubMed, and Turnitin academic integrity tools.',
    to: '/e-library',
    icon: BookOpen,
    accessMode: 'open',
    idLabel: 'Library Card / Matric No. (Optional)',
    idPlaceholder: 'e.g. FUAT2026AGR001 for off-campus proxy',
    ctaLabel: `Open on ${OFFICIAL_MAIN_DOMAIN}`,
    highlights: ['50,000+ Peer Journals', 'FAO AGORA & IEEE', '24/7 Remote Access'],
    accessNote: 'Hosted on the main FUATech institutional website with open catalogue browsing.',
  },
  {
    id: 'courseware',
    title: 'Open Courseware Repository',
    shortTitle: 'Open Courseware Repository',
    badge: 'Main Website',
    desc: 'Browse NUC CCMAS course syllabi, lecture topics, and prerequisites across all 7 FUATech faculties and 100L–500L.',
    to: '/open-courseware',
    icon: Layers,
    accessMode: 'open',
    idLabel: 'Course Code or Faculty Keyword (Optional)',
    idPlaceholder: 'e.g. AGR 405, Computer Science, GST 111',
    ctaLabel: `Open on ${OFFICIAL_MAIN_DOMAIN}`,
    highlights: ['NUC CCMAS Syllabi', 'All 7 Faculties', 'Free Open Access'],
    accessNote: 'Publicly accessible academic resource for prospective and enrolled students.',
  },
  {
    id: 'calendar',
    title: 'Senate Academic Calendar (2026/27)',
    shortTitle: 'Senate Academic Calendar',
    badge: 'Main Website',
    desc: 'Verified schedule of semester resumption dates, matriculation, examinations, Senate sittings, CSV export, and printable view.',
    to: '/academic-calendar',
    icon: Calendar,
    accessMode: 'open',
    idLabel: 'Session Reference (Optional)',
    idPlaceholder: '2026/2027 Academic Session',
    ctaLabel: `Open on ${OFFICIAL_MAIN_DOMAIN}`,
    highlights: ['Senate Statutory Dates', 'CSV & Print Export', 'Session Milestones'],
    accessNote: 'Published by the Directorate of Academic Planning (DAP) on the main website.',
  },
  {
    id: 'people',
    title: 'People & Staff Census Directory',
    shortTitle: 'People & Staff Directory',
    badge: 'Main Website',
    desc: 'Search Principal Officers, Deans, HODs, Directors, and Academic Scholars with verified @fuatech.edu.ng contact details.',
    to: '/people',
    icon: Users,
    accessMode: 'open',
    idLabel: 'Staff Name, Faculty or Unit (Optional)',
    idPlaceholder: 'e.g. Vice-Chancellor, Dean FAGR, Registry',
    ctaLabel: `Open on ${OFFICIAL_MAIN_DOMAIN}`,
    highlights: ['Principal Officers', 'Deans & Directors', 'Verified @fuatech Emails'],
    accessNote: 'Official public staff census maintained by the University Registry.',
  },
  {
    id: 'transparency',
    title: 'Transparency & FOI Public Register',
    shortTitle: 'Transparency & FOI Register',
    badge: 'Main Website',
    desc: 'Federal Ministry of Education mandatory disclosures, NUC accreditation records, BPP procurement, FOIA 2011, and ACTU desk.',
    to: '/transparency',
    icon: Scale,
    accessMode: 'open',
    idLabel: 'Disclosure / Policy Reference (Optional)',
    idPlaceholder: 'e.g. FTIGTP, FOIA 2011, NUC Accreditation',
    ctaLabel: `Open on ${OFFICIAL_MAIN_DOMAIN}`,
    highlights: ['FTIGTP Disclosures', 'FOIA 2011 Compliance', 'BPP & ACTU Records'],
    accessNote: 'Public governance and accountability portal for federal statutory compliance.',
  },
];

export const PortalsPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState<string>(PORTALS[0].id);
  const [identifier, setIdentifier] = useState('');
  const [secret, setSecret] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [recoveryOpen, setRecoveryOpen] = useState(false);
  const consoleRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    0,
    PORTALS.findIndex((p) => p.id === activeId)
  );
  const activePortal = PORTALS[activeIndex] || PORTALS[0];
  const activePalette = CARD_PALETTES[activeIndex % CARD_PALETTES.length];
  const ActiveIcon = activePortal.icon;

  const handleSelectPortal = (portalId: string) => {
    setActiveId(portalId);
    setIdentifier('');
    setSecret('');
    setShowSecret(false);
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && consoleRef.current) {
      setTimeout(() => {
        consoleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const handleLaunchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = identifier.trim();
    const targetPath =
      activePortal.id === 'verification' && trimmed
        ? `/verification?q=${encodeURIComponent(trimmed)}`
        : activePortal.to;

    const dest = resolveSiteDestination(targetPath);
    if (dest.isExternal) {
      window.location.href = dest.href;
      return;
    }
    navigate(dest.href);
  };

  return (
    <div
      className="relative overflow-x-clip"
      style={{
        background:
          'radial-gradient(48% 36% at 8% 12%, rgba(0, 107, 60, 0.08) 0%, transparent 70%), radial-gradient(45% 36% at 92% 18%, rgba(200, 150, 42, 0.08) 0%, transparent 70%), #f5f7f5',
      }}
    >
      <PageHero
        crumbs={[{ label: IS_PORTAL_APP ? 'Integrated Portal Hub' : 'University Portals' }]}
        badge={
          IS_PORTAL_APP
            ? `Official Integrated Portal • ${OFFICIAL_PORTAL_DOMAIN}`
            : `Single-Access Digital Campus Directory • ${OFFICIAL_PORTAL_DOMAIN}`
        }
        title={
          IS_PORTAL_APP
            ? 'FUATech Integrated Portal & Enterprise EduERP'
            : 'FUATech Portals & Enterprise ERP Hub'
        }
        subtitle={
          IS_PORTAL_APP
            ? `Unified university gateway (${OFFICIAL_PORTAL_DOMAIN}) for Undergraduate Admissions, Student & Staff EduERP, Hybrid LMS, M365 Email, iTranscript, and Cryptographic Credential Verification.`
            : `Direct access to every student, admissions, academic, administrative, verification, and communications platform operating under ${OFFICIAL_PORTAL_DOMAIN}.`
        }
        actions={
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
            <SiteLink
              to="/student-portal"
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] inline-flex items-center justify-center gap-1.5"
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span>Launch Enterprise EduERP</span>
            </SiteLink>
            <SiteLink
              to="/undergraduate-admission"
              className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-white text-[#004d2b] text-xs font-bold hover:bg-[#e8f5ee] inline-flex items-center justify-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4 text-[#006B3C] shrink-0" />
              <span>Apply Undergraduate (2026/27)</span>
            </SiteLink>
            <SiteLink
              to="/login"
              className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 inline-flex items-center justify-center gap-1.5"
            >
              <LogIn className="w-4 h-4 text-[#e8b84b] shrink-0" />
              <span>Unified Role Sign-In</span>
            </SiteLink>
          </div>
        }
      />

      <PortalSystemStatusBar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
        {/* =================================================================
            2-COLUMN ARCHITECTURE:
            LEFT = PREMIUM PORTAL DIRECTORY LIST
            RIGHT = LUXURY CONTEXT-AWARE ACCESS & LOGIN CONSOLE
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN (5 cols on desktop; sits cleanly below login console on mobile so login is instant) */}
          <div className="order-2 lg:order-1 lg:col-span-5 min-w-0 space-y-4">
            <div className="flex items-center justify-between gap-3 px-1">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9a6d16]">
                  <Sparkles className="w-3.5 h-3.5 text-[#C8962A] shrink-0" />
                  <span>Digital Campus Gateway</span>
                </div>
                <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                  Select Institutional Portal
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white border border-[#d6e2da] text-xs font-bold text-[#004d2b] tabular-nums shrink-0 shadow-2xs">
                {PORTALS.length} Portals
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {PORTALS.map((portal, idx) => {
                const Icon = portal.icon;
                const pal = CARD_PALETTES[idx % CARD_PALETTES.length];
                const isSelected = portal.id === activePortal.id;

                return (
                  <button
                    key={portal.id}
                    type="button"
                    onClick={() => handleSelectPortal(portal.id)}
                    aria-pressed={isSelected}
                    className={`group relative w-full min-w-0 text-left rounded-2xl p-3.5 sm:p-4 backdrop-blur-md transition-all duration-200 cursor-pointer flex items-center gap-3 sm:gap-3.5 overflow-hidden min-h-[68px] ${
                      isSelected
                        ? 'shadow-md lg:translate-x-1'
                        : 'hover:shadow-sm hover:-translate-y-0.5'
                    }`}
                    style={{
                      background: isSelected
                        ? pal.gradient
                        : 'linear-gradient(145deg, rgba(255,255,255,0.86) 0%, rgba(248,251,249,0.78) 100%)',
                      border: isSelected
                        ? `1.5px solid ${pal.accent}`
                        : `1px solid ${pal.border}`,
                      boxShadow: isSelected
                        ? `0 14px 28px -18px ${pal.accent}88`
                        : undefined,
                    }}
                  >
                    {/* Left vertical accent bar on active */}
                    <span
                      className="absolute inset-y-0 left-0 w-1 transition-opacity duration-200"
                      style={{
                        backgroundColor: pal.accent,
                        opacity: isSelected ? 1 : 0.38,
                      }}
                    />

                    <div
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ml-1"
                      style={{
                        backgroundColor: isSelected ? pal.accent : pal.iconBg,
                        color: isSelected ? '#ffffff' : pal.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[14.5px] sm:text-[15px] font-bold leading-snug truncate"
                          style={{ color: isSelected ? pal.deep : '#14231b' }}
                        >
                          {portal.shortTitle}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className="text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: isSelected ? 'rgba(255,255,255,0.88)' : pal.softTint,
                            color: pal.deep,
                            border: `1px solid ${pal.border}`,
                          }}
                        >
                          {portal.badge}
                        </span>
                        <span className="text-[12px] text-[#53645b] truncate">
                          {portal.accessMode === 'credentials'
                            ? 'Protected Sign-In'
                            : portal.accessMode === 'lookup'
                              ? 'Instant Lookup'
                              : OFFICIAL_MAIN_DOMAIN}
                        </span>
                      </div>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isSelected ? 'translate-x-0.5' : 'opacity-45 group-hover:opacity-90'
                      }`}
                      style={{ color: isSelected ? pal.accent : '#53645b' }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): Luxury Context-Aware Login & Launch Console (first on mobile) */}
          <div
            ref={consoleRef}
            className="order-1 lg:order-2 lg:col-span-7 min-w-0 lg:sticky lg:top-[164px] scroll-mt-44"
          >
            {/* Mobile & Tablet Instant Portal Switcher */}
            <div className="lg:hidden mb-4 p-3 rounded-2xl bg-white/95 border border-[#d3e0d7] shadow-2xs space-y-1.5">
              <label
                htmlFor="mobile-portal-switcher"
                className="flex items-center justify-between text-xs font-bold text-[#004d2b]"
              >
                <span>Switch Institutional Portal</span>
                <span className="text-[11px] font-semibold text-[#5b6d63]">
                  {activeIndex + 1} of {PORTALS.length}
                </span>
              </label>
              <select
                id="mobile-portal-switcher"
                value={activePortal.id}
                onChange={(e) => handleSelectPortal(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#f6faf7] border border-[#c6d8cc] text-base font-semibold text-[#102419] focus:outline-none focus:ring-2 focus:ring-[#006B3C]"
              >
                {PORTALS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.shortTitle} ({p.badge})
                  </option>
                ))}
              </select>
            </div>

            <div
              className="relative rounded-2xl sm:rounded-3xl overflow-hidden lg:max-h-[calc(100vh-180px)] lg:overflow-y-auto no-scrollbar backdrop-blur-xl shadow-xl transition-all duration-300"
              style={{
                background:
                  'linear-gradient(165deg, rgba(255, 255, 255, 0.96) 0%, rgba(248, 251, 249, 0.94) 100%)',
                border: `1.5px solid ${activePalette.border}`,
                boxShadow: `0 24px 52px -26px rgba(0, 56, 30, 0.22), 0 0 0 3px ${activePalette.softTint}`,
              }}
            >
              {/* Top Luxury Crest & Context Header */}
              <div
                className="relative px-4 sm:px-8 pt-5 pb-4 text-center border-b overflow-hidden transition-colors duration-300"
                style={{
                  background: `radial-gradient(80% 90% at 50% 0%, ${activePalette.softTint} 0%, rgba(255,255,255,0.92) 78%)`,
                  borderColor: activePalette.border,
                }}
              >
                {/* Delicate top imperial gold & active accent bar */}
                <span
                  className="absolute inset-x-0 top-0 h-1"
                  style={{
                    background: `linear-gradient(90deg, ${activePalette.accent} 0%, #C8962A 50%, ${activePalette.accent} 100%)`,
                  }}
                />

                {/* Centrally Placed Official University Logo Medallion */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-2.5">
                    <div
                      aria-hidden="true"
                      className="absolute -inset-2.5 rounded-full blur-xl opacity-40 transition-colors duration-300"
                      style={{ backgroundColor: activePalette.accent }}
                    />
                    <div className="relative p-1 rounded-full bg-gradient-to-br from-[#f2d37c] via-[#C8962A] to-[#8a6212] shadow-md">
                      <div className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-white p-1.5 flex items-center justify-center ring-2 ring-[#004d2b]/10">
                        <img
                          src="/fuatech-logo.png"
                          alt="Federal University of Agriculture and Technology Official Seal"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#8f6615]">
                    Federal University of Agriculture &amp; Technology · Obio Akpa
                  </div>

                  {/* Active Portal Context Pill */}
                  <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white shadow-2xs border text-[11.5px] font-bold"
                    style={{ borderColor: activePalette.border, color: activePalette.deep }}
                  >
                    <ActiveIcon className="w-3.5 h-3.5 shrink-0" style={{ color: activePalette.accent }} />
                    <span>{activePortal.badge}</span>
                  </div>

                  {/* Active Portal Title & Description */}
                  <h3
                    className="mt-2 font-editorial text-xl sm:text-[1.65rem] font-semibold leading-tight max-w-xl"
                    style={{ color: activePalette.deep }}
                  >
                    {activePortal.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#45564d] leading-relaxed max-w-lg line-clamp-2">
                    {activePortal.desc}
                  </p>

                  {/* Context Feature Highlights */}
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                    {activePortal.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-white/90 border text-[11.5px] font-semibold text-[#23362b]"
                        style={{ borderColor: activePalette.border }}
                      >
                        <CheckCircle2
                          className="w-3 h-3 shrink-0"
                          style={{ color: activePalette.accent }}
                        />
                        <span>{hl}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Luxury Login / Access Form Body */}
              <div className="px-4 sm:px-8 py-4 sm:py-5">
                <form onSubmit={handleLaunchSubmit} className="max-w-md mx-auto space-y-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="portal-access-id"
                      className="block text-[13.5px] sm:text-[13px] font-bold text-[#14231b]"
                    >
                      {activePortal.idLabel}
                    </label>
                    <div className="relative">
                      <UserCheck
                        className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        style={{ color: activePalette.accent }}
                      />
                      <input
                        id="portal-access-id"
                        type="text"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder={activePortal.idPlaceholder}
                        className="w-full min-h-[46px] pl-10 pr-4 py-3 rounded-xl bg-white border border-[#cddad1] text-base sm:text-[14px] text-[#102419] placeholder:text-[#76877e] focus:outline-none focus:ring-2 transition-shadow"
                        style={{
                          boxShadow: 'inset 0 1px 2px rgba(0, 48, 24, 0.04)',
                        }}
                      />
                    </div>
                  </div>

                  {activePortal.accessMode === 'credentials' && (
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="portal-access-secret"
                          className="block text-[13.5px] sm:text-[13px] font-bold text-[#14231b]"
                        >
                          {activePortal.secretLabel || 'Password'}
                        </label>
                        <button
                          type="button"
                          onClick={() => setRecoveryOpen(true)}
                          className="text-xs font-bold hover:underline cursor-pointer"
                          style={{ color: activePalette.accent }}
                        >
                          Forgot Password Retrieval?
                        </button>
                      </div>
                      <div className="relative">
                        <KeyRound
                          className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          style={{ color: activePalette.accent }}
                        />
                        <input
                          id="portal-access-secret"
                          type={showSecret ? 'text' : 'password'}
                          value={secret}
                          onChange={(e) => setSecret(e.target.value)}
                          placeholder={activePortal.secretPlaceholder || 'Enter your password'}
                          className="w-full min-h-[46px] pl-10 pr-12 py-3 rounded-xl bg-white border border-[#cddad1] text-base sm:text-[14px] text-[#102419] placeholder:text-[#76877e] focus:outline-none focus:ring-2 transition-shadow"
                          style={{
                            boxShadow: 'inset 0 1px 2px rgba(0, 48, 24, 0.04)',
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowSecret((s) => !s)}
                          aria-label={showSecret ? 'Hide password' : 'Show password'}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-[#5b6d63] hover:text-[#004d2b] cursor-pointer"
                        >
                          {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      className="w-full min-h-[48px] px-5 py-3 rounded-xl text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-95 hover:shadow-md cursor-pointer shadow-sm"
                      style={{
                        background: `linear-gradient(135deg, ${activePalette.accent} 0%, ${activePalette.deep} 100%)`,
                      }}
                    >
                      <span>{activePortal.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <SiteLink
                      to={activePortal.to}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white border text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors hover:bg-[#f7faf8]"
                      style={{
                        borderColor: activePalette.border,
                        color: activePalette.deep,
                      }}
                    >
                      <span>Open Full {activePortal.shortTitle} Page Directly</span>
                      <ChevronRight className="w-4 h-4" style={{ color: activePalette.accent }} />
                    </SiteLink>
                  </div>

                  {/* Institutional Access Context Note */}
                  <div
                    className="mt-4 p-3.5 rounded-2xl border flex items-start gap-2.5 text-left"
                    style={{
                      backgroundColor: activePalette.softTint,
                      borderColor: activePalette.border,
                    }}
                  >
                    <Lock
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: activePalette.accent }}
                    />
                    <p className="text-[12.5px] text-[#35473e] leading-relaxed">
                      {activePortal.accessNote}
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* DICT Portal Support */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#004d2b] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-[#C8962A]/20 text-[#e8b84b] shrink-0">
              <LifeBuoy className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-editorial text-2xl font-semibold">
                Directorate of ICT (DICT) Portal Support
              </h3>
              <p className="text-sm text-emerald-100/85">
                Experiencing login issues, Remita RRR confirmation delays, or Microsoft 365 MFA
                resets on <strong className="text-[#e8b84b]">{OFFICIAL_PORTAL_DOMAIN}</strong>?
                Email{' '}
                <a
                  href="mailto:support@fuatech.edu.ng"
                  className="text-[#e8b84b] font-bold underline"
                >
                  support@fuatech.edu.ng
                </a>{' '}
                or{' '}
                <a href="mailto:ict@fuatech.edu.ng" className="text-[#e8b84b] font-bold underline">
                  ict@fuatech.edu.ng
                </a>
                .
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 shrink-0 w-full md:w-auto">
            {IS_PORTAL_APP && (
              <SiteLink
                to="/"
                targetSite="main"
                className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 inline-flex items-center justify-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5 text-[#e8b84b] shrink-0" />
                <span>{OFFICIAL_MAIN_DOMAIN}</span>
              </SiteLink>
            )}
            <SiteLink
              to="/complaints"
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] inline-flex items-center justify-center"
            >
              Submit Helpdesk Ticket
            </SiteLink>
          </div>
        </div>
      </div>

      <PasswordRecoveryModal
        open={recoveryOpen}
        initialIdentifier={identifier}
        onClose={() => setRecoveryOpen(false)}
        onResetComplete={(recoveredId) => {
          if (recoveredId) setIdentifier(recoveredId);
          setSecret('');
        }}
      />
    </div>
  );
};
