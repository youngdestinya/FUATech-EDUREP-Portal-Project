import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import { IS_MAIN_APP, getPortalUrl, OFFICIAL_PORTAL_DOMAIN } from '../config/siteConfig';
import {
  ArrowRight,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  BookOpen,
  Calendar,
  Mail,
  FileText,
  FlaskConical,
  Building2,
  Users,
  CheckCircle2,
  Compass,
  Award,
  Layers,
  Laptop,
  Globe,
  Search,
  Sparkles,
  Newspaper,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
} from 'lucide-react';
import {
  ALL_PROGRAMMES,
  FUATECH_IDENTITY,
  RESEARCH_CENTRES,
} from '../data/institutionalData';
import { useInstitution } from '../context/InstitutionContext';
import { InstitutionalCrestShowcase } from '../components/InstitutionalCrestShowcase';
import { HomeFacultiesSection } from '../components/HomeFacultiesSection';
import { HomeResearchDirectoratesSection } from '../components/HomeResearchDirectoratesSection';

type HeroDockTab = 'admissions' | 'eduerp' | 'vacancies' | 'verify';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { articles } = useInstitution();
  const [dockTab, setDockTab] = useState<HeroDockTab>('admissions');
  const [verifyQuery, setVerifyQuery] = useState('');

  const latestArticles = articles.slice(0, 4);

  const handleQuickVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const q = verifyQuery.trim();
    const path = q ? `/verification?q=${encodeURIComponent(q)}` : '/verification';
    if (IS_MAIN_APP) {
      window.location.href = getPortalUrl(path);
      return;
    }
    navigate(path);
  };

  return (
    <div className="bg-[#f5f5f2] text-[#1a1a1a]">
      {/* =====================================================================
          1. ARCHITECTURAL ASYMMETRIC HERO — BOTANICAL CIVIC MODERNISM
         ===================================================================== */}
      <section className="relative bg-white border-b border-[#d9dfd9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Editorial Narrative (6 Columns) */}
            <div className="lg:col-span-6 min-w-0 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div
                  className="inline-flex items-center px-4 py-1.5 backdrop-blur-md font-editorial text-base font-semibold text-[#004d2b] border"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 107, 60, 0.16) 0%, rgba(255, 255, 255, 0.7) 58%, rgba(0, 107, 60, 0.11) 100%)',
                    borderColor: 'rgba(0, 107, 60, 0.3)',
                    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.78), 0 4px 12px -8px rgba(0, 107, 60, 0.35)',
                  }}
                >
                  Welcome to FUATech official website
                </div>

                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-[#004d2b] leading-[1.08] tracking-tight">
                  Advancing Smart Agriculture, Technology &amp; Food Sustainability for Africa.
                </h1>

                <p className="text-base sm:text-[17px] text-[#525e57] leading-relaxed max-w-2xl">
                  The Federal University of Agriculture and Technology (FUATech), Obio Akpa unites problem-solving agricultural research, COREN-aligned engineering, and digital enterprise computing on one unified EduERP campus.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/undergraduate-admission"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#006B3C] text-white text-sm font-bold hover:bg-[#004d2b] transition-colors shadow-sm"
                  >
                    <GraduationCap className="w-4 h-4 text-[#e8b84b]" />
                    <span>Apply for 2026/2027 Admission</span>
                  </Link>
                  <Link
                    to="/student-portal"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#faf3e1] text-[#004d2b] border border-[#C8962A]/50 text-sm font-bold hover:bg-[#C8962A] hover:text-white transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Launch Enterprise EduERP</span>
                  </Link>
                  <Link
                    to="/programmes"
                    className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-sm font-semibold text-[#004d2b] hover:bg-[#e8f5ee] transition-colors"
                  >
                    <span>Explore {ALL_PROGRAMMES.length} Programmes</span>
                    <ChevronRight className="w-4 h-4 text-[#C8962A]" />
                  </Link>
                </div>
              </div>

              {/* Clean Architectural Key Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#d9dfd9]">
                <div>
                  <div className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] tabular-nums">7</div>
                  <div className="text-xs font-medium text-[#525e57]">Academic Faculties</div>
                </div>
                <div>
                  <div className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] tabular-nums">
                    {ALL_PROGRAMMES.length}
                  </div>
                  <div className="text-xs font-medium text-[#525e57]">NUC CCMAS Programmes</div>
                </div>
                <div>
                  <div className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] tabular-nums">
                    {RESEARCH_CENTRES.length}
                  </div>
                  <div className="text-xs font-medium text-[#525e57]">Research Centres</div>
                </div>
                <div>
                  <div className="font-editorial text-2xl sm:text-3xl font-bold text-[#C8962A] tabular-nums">100%</div>
                  <div className="text-xs font-medium text-[#525e57]">Digital EduERP &amp; TSA</div>
                </div>
              </div>
            </div>

            {/* Right Interactive Campus Seal Showcase & Digital Action Dock (6 Columns) */}
            <div className="lg:col-span-6 min-w-0 flex flex-col justify-between rounded-2xl overflow-hidden bg-[#004d2b] text-white border border-[#004d2b] shadow-xl">
              <InstitutionalCrestShowcase variant="hero" />

              {/* Interactive Utility Switcher */}
              <div className="p-5 sm:p-6 flex flex-col space-y-3.5 shrink-0">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-black/25 text-[11px] font-semibold">
                  {(
                    [
                      ['admissions', 'Admissions'],
                      ['eduerp', 'EduERP'],
                      ['vacancies', 'Vacancies'],
                      ['verify', 'Verify'],
                    ] as [HeroDockTab, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDockTab(id)}
                      className={`py-1.5 rounded-lg transition-colors cursor-pointer ${
                        dockTab === id ? 'bg-[#C8962A] text-[#0a1a10] font-bold' : 'text-emerald-100 hover:bg-white/10'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {dockTab === 'admissions' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#e8b84b]">2026/2027 Post-UTME &amp; DE Screening</span>
                      <span className="px-2 py-0.5 rounded bg-[#008f52] text-white text-[10px] font-bold">ACTIVE</span>
                    </div>
                    <p className="text-xs text-emerald-100/85 leading-relaxed">
                      Apply directly via JAMB CAPS &amp; Remita TSA across all 7 Faculties. Zero third-party agents; instant digital screening receipt.
                    </p>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Link
                        to="/undergraduate-admission"
                        className="py-2.5 px-3 rounded-lg bg-white text-[#004d2b] text-xs font-bold text-center hover:bg-[#e8b84b] hover:text-[#0a1a10] transition-colors"
                      >
                        Start Application
                      </Link>
                      <Link
                        to="/admissions"
                        className="py-2.5 px-3 rounded-lg border border-white/25 text-white text-xs font-semibold text-center hover:bg-white/10 transition-colors"
                      >
                        Cut-Offs &amp; Fees
                      </Link>
                    </div>
                  </div>
                )}

                {dockTab === 'eduerp' && (
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-[#e8b84b]">Unified Digital Campus ({OFFICIAL_PORTAL_DOMAIN})</div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <Link to="/student-portal" className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                        <div className="font-bold text-white">Student &amp; Staff ERP</div>
                        <div className="text-[11px] text-emerald-200">Courses, Fees, CGPA</div>
                      </Link>
                      <Link to="/m365" className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                        <div className="font-bold text-white">Microsoft 365 Mail</div>
                        <div className="text-[11px] text-emerald-200">@fuatech.edu.ng</div>
                      </Link>
                      <Link to="/e-learning" className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                        <div className="font-bold text-white">Hybrid LMS</div>
                        <div className="text-[11px] text-emerald-200">Obio-AI &amp; Quizzes</div>
                      </Link>
                      <Link to="/transcript" className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                        <div className="font-bold text-white">iTranscript</div>
                        <div className="text-[11px] text-emerald-200">PDF &amp; DHL Dispatch</div>
                      </Link>
                    </div>
                  </div>
                )}

                {dockTab === 'vacancies' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#e8b84b]">Academic &amp; Non-Teaching Recruitment</span>
                      <span className="px-2 py-0.5 rounded bg-[#008f52] text-white text-[10px] font-bold">OPEN</span>
                    </div>
                    <p className="text-xs text-emerald-100/85 leading-relaxed">
                      Apply online for Academic (CONUASS), Library, and Non-Teaching staff positions across 25 departments at FUATech, Obio Akpa.
                    </p>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Link
                        to="/vacancies"
                        className="py-2.5 px-3 rounded-lg bg-white text-[#004d2b] text-xs font-bold text-center hover:bg-[#e8b84b] hover:text-[#0a1a10] transition-colors"
                      >
                        Apply for Vacancies
                      </Link>
                      <Link
                        to="/career"
                        className="py-2.5 px-3 rounded-lg border border-white/25 text-white text-xs font-semibold text-center hover:bg-white/10 transition-colors"
                      >
                        View Full Advert
                      </Link>
                    </div>
                  </div>
                )}

                {dockTab === 'verify' && (
                  <form onSubmit={handleQuickVerify} className="space-y-2.5">
                    <div className="text-xs font-bold text-[#e8b84b]">Instant Senate Credential Verification</div>
                    <p className="text-[11.5px] text-emerald-100/80">
                      Verify a FUATech degree certificate, transcript, or studentship record via Matric No. or Serial Code.
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={verifyQuery}
                        onChange={(e) => setVerifyQuery(e.target.value)}
                        placeholder="e.g. FUAT2026CDT001"
                        className="flex-1 px-3 py-2 rounded-lg bg-white text-[#1a1a1a] text-xs font-mono placeholder:text-[#525e57]"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-2 rounded-lg bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] cursor-pointer"
                      >
                        Verify
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. DIRECT QUICK-SERVICE BAND
         ===================================================================== */}
      <section className="bg-[#004d2b] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {[
              { label: 'Apply Undergraduate', sub: 'JAMB CAPS 2026/27', to: '/undergraduate-admission', icon: GraduationCap },
              { label: 'Student / Staff ERP', sub: 'Courses, Fees & CGPA', to: '/student-portal', icon: LayoutDashboard },
              { label: 'M365 Cloud Email', sub: '@fuatech.edu.ng', to: '/m365', icon: Mail },
              { label: 'Staff Vacancies', sub: 'Careers & Recruitment', to: '/career', icon: Users },
              { label: 'E-Library & OCW', sub: '50,000+ Resources', to: '/e-library', icon: BookOpen },
              { label: 'Verify Credentials', sub: 'QR & SHA-256 Registry', to: '/verification', icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 p-3 rounded-xl bg-white/8 hover:bg-[#006B3C] border border-white/10 transition-colors group min-w-0"
                >
                  <div className="p-2 rounded-lg bg-[#C8962A]/20 text-[#e8b84b] group-hover:bg-[#C8962A] group-hover:text-[#0a1a10] transition-colors shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 w-full">
                    <div className="text-[14px] sm:text-[13px] font-bold text-white leading-snug">{item.label}</div>
                    <div className="text-[11px] text-emerald-200/80 leading-snug mt-0.5 break-words">{item.sub}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. INSTITUTIONAL IDENTITY & SMART-AGRICULTURE MANDATE
         ===================================================================== */}
      <section className="py-14 lg:py-20 bg-[#f5f5f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-[#d9dfd9] shadow-md bg-white">
                <img
                  src="/images/smart-agritech-lab.jpg"
                  alt="FUATech Smart Hydroponics and Precision Agritech Research"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-4 bg-white border-t border-[#eceee9] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-[#004d2b]">25-Hectare Teaching &amp; Research Smart Farm</div>
                    <div className="text-[11.5px] text-[#525e57]">Solar drip hydraulics, hydroponics &amp; LoRaWAN telemetry</div>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#e8f5ee] text-[#006B3C] text-[11px] font-bold">
                    Obio Akpa
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-bold text-[#C8962A]">About FUATech • Federal Mandate</div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#004d2b] leading-tight">
                A New Era of Agricultural Science &amp; Technology Education in Nigeria.
              </h2>
              <p className="text-sm sm:text-base text-[#525e57] leading-relaxed">
                Established in Obio Akpa, Akwa Ibom State by the Federal Government of Nigeria, FUATech is purpose-built for problem-solving teaching and applied research across food production systems, bio-resources engineering, environmental health, agribusiness, and digital computing.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div
                  className="p-5 rounded-2xl backdrop-blur-md border border-[#006B3C]/20 shadow-xs space-y-2"
                  style={{
                    background:
                      'linear-gradient(145deg, rgba(226, 246, 235, 0.72) 0%, rgba(255, 255, 255, 0.62) 100%)',
                  }}
                >
                  <div className="text-[14px] font-bold text-[#005932]">Our Vision</div>
                  <p className="text-[14px] text-[#35473e] leading-relaxed">{FUATECH_IDENTITY.vision}</p>
                </div>
                <div
                  className="p-5 rounded-2xl backdrop-blur-md border border-[#C8962A]/28 shadow-xs space-y-2"
                  style={{
                    background:
                      'linear-gradient(145deg, rgba(252, 241, 212, 0.72) 0%, rgba(255, 255, 255, 0.62) 100%)',
                  }}
                >
                  <div className="text-[14px] font-bold text-[#9c6f14]">Our Mission</div>
                  <p className="text-[14px] text-[#3f453b] leading-relaxed">{FUATECH_IDENTITY.mission}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C] transition-colors"
                >
                  <span>Read University Profile &amp; Governance</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#e8b84b]" />
                </Link>
                <Link
                  to="/transparency"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#d9dfd9] text-[#004d2b] text-xs font-bold hover:border-[#006B3C] transition-colors"
                >
                  <span>FTIGTP Transparency Register</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3B. VICE-CHANCELLOR’S WELCOME STATEMENT (EXECUTIVE FEATURE)
         ===================================================================== */}
      <section className="fua-vc-welcome-section" aria-label="Vice-Chancellor Welcome Statement">
        <div className="fua-vc-welcome-shell">
          <div className="fua-vc-welcome-card">
            <div className="fua-vc-welcome-media">
              <div className="fua-vc-welcome-frame">
                <img
                  src="/images/vc-essien-welcome.jpg"
                  alt="Prof. Joseph Essien — Pioneer Vice-Chancellor, FUATech Obio Akpa"
                />
              </div>
              <div className="fua-vc-welcome-plate">
                <div className="fua-vc-welcome-plate-name">Prof. Joseph Essien</div>
                <div className="fua-vc-welcome-plate-role">
                  Pioneer Vice-Chancellor &amp; Chief Executive Officer
                </div>
                <div className="fua-vc-welcome-plate-qual">
                  Ph.D., FNSAE, MNIM • Chairman of Senate
                </div>
              </div>
            </div>

            <div className="fua-vc-welcome-body">
              <div className="fua-vc-welcome-kicker">Vice-Chancellor’s Welcome Statement</div>
              <h2 className="fua-vc-welcome-title">
                Welcome to the Federal University of Agriculture and Technology, Obio Akpa
              </h2>
              <blockquote className="fua-vc-welcome-quote">
                “Building a digitally sovereign, solution-driven university where climate-smart
                agricultural science, engineering, and enterprise technology secure Nigeria’s food
                and industrial future.”
              </blockquote>
              <p className="fua-vc-welcome-prose">
                On behalf of the Governing Council, Senate, Principal Officers, and pioneer academic
                community, it is my singular honour to welcome prospective students, parents,
                researchers, industry partners, and global stakeholders to FUATech, Obio Akpa, Akwa
                Ibom State. Following the successful NUC Resource Verification of our pioneer
                programmes and expansion across seven specialized faculties, FUATech is poised for
                an historic 2026/2027 academic take-off.
              </p>
              <p className="fua-vc-welcome-prose">
                From day one, we have architected FUATech around hands-on field innovation, modern
                laboratory scholarship, transparent JAMB CAPS admissions, automated Remita TSA
                financial stewardship, and globally verifiable digital credentials — equipping every
                graduate to lead across agribusiness, biotechnology, engineering, computing, and
                national development.
              </p>
              <div className="fua-vc-welcome-sig">
                <div>
                  <div className="font-editorial text-lg font-bold text-[#004d2b]">
                    Prof. Joseph Essien
                  </div>
                  <div className="text-xs font-semibold text-[#8f6411]">
                    Vice-Chancellor, FUATech • Obio Akpa
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    to="/page/governing-council"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C] transition-colors"
                  >
                    <span>Governing Council &amp; Organogram</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#e8b84b]" />
                  </Link>
                  <Link
                    to="/people"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#cfd8d1] text-[#004d2b] text-xs font-bold hover:border-[#C8962A] transition-colors"
                  >
                    <span>Full VC Profile</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#C8962A]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. INTERACTIVE 7-FACULTY & 40-PROGRAMME EXPLORER
         ===================================================================== */}
      <HomeFacultiesSection />

      {/* =====================================================================
          5. ENTERPRISE EDUERP & SOVEREIGN DIGITAL CAMPUS ECOSYSTEM
         ===================================================================== */}
      <section className="py-14 lg:py-20 bg-[#004d2b] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-fua-grid opacity-30 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-bold text-[#e8b84b]">Sovereign Digital Infrastructure</div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
                Built as a Complete University Enterprise ERP.
              </h2>
              <p className="text-sm text-emerald-100/85 leading-relaxed">
                Every institutional workflow — from JAMB CAPS admissions and Remita TSA reconciliation to Hybrid LMS classrooms, Microsoft 365 cloud email, iTranscripts, and SHA-256 credential verification — runs seamlessly under fuatech.edu.ng.
              </p>
            </div>
            <Link
              to="/portals"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] transition-colors shrink-0"
            >
              <span>Open Unified Portals Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: LayoutDashboard,
                title: 'Student & Staff EduERP',
                desc: 'Role-based workspaces for Students, Bursary, Registry, Vice-Chancellor, and ICT Admin with live CGPA, Form 01, and Remita TSA.',
                to: '/student-portal',
                cta: 'Launch EduERP',
              },
              {
                icon: Laptop,
                title: 'Hybrid LMS & Obio-AI Tutor',
                desc: 'Faculty-aligned digital classrooms with lecture notes, practical lab guides, interactive quizzes, and instant AI study assistance.',
                to: '/e-learning',
                cta: 'Open LMS Classroom',
              },
              {
                icon: Mail,
                title: 'Microsoft 365 Cloud Portal',
                desc: 'Verified @fuatech.edu.ng staff and @student.fuatech.edu.ng student mailboxes with Outlook, Teams, and 1 TB OneDrive.',
                to: '/m365',
                cta: 'Sign in to M365',
              },
              {
                icon: FileText,
                title: 'iTranscript Application & Dispatch',
                desc: 'Order instant Student Copy PDFs or Official Receiving Body transcripts with Paystack checkout and DHL Express tracking.',
                to: '/transcript',
                cta: 'Order Transcript',
              },
              {
                icon: ShieldCheck,
                title: 'QR & SHA-256 Verification Registry',
                desc: 'Tamper-proof verification for degrees, statements of result, and active studentship recognized by embassies and WES.',
                to: '/verification',
                cta: 'Verify Record',
              },
              {
                icon: BookOpen,
                title: 'E-Library & Open Courseware',
                desc: '24/7 access to FAO AGORA, Research4Life, ScienceDirect, IEEE Xplore, JSTOR, and NUC CCMAS open syllabi.',
                to: '/e-library',
                cta: 'Explore E-Library',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.to}
                  to={pillar.to}
                  className="group p-6 rounded-2xl bg-white/7 hover:bg-white/12 border border-white/12 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#C8962A]/20 text-[#e8b84b] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-white">{pillar.title}</h3>
                    <p className="text-xs sm:text-[13px] text-emerald-100/80 leading-relaxed">{pillar.desc}</p>
                  </div>
                  <div className="text-xs font-bold text-[#e8b84b] inline-flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                    <span>{pillar.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. RESEARCH CENTRES & DIRECTORATES BAND
         ===================================================================== */}
      <HomeResearchDirectoratesSection />

      {/* =====================================================================
          8. NEWS, OFFICIAL CIRCULARS & UPCOMING SENATE CALENDAR
         ===================================================================== */}
      <section className="py-14 lg:py-20 bg-[#f5f5f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          {/* News Feed (8 cols) */}
          <div className="lg:col-span-8 min-w-0 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#C8962A]">Media &amp; Protocol</div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
                  Latest News &amp; Official Circulars
                </h2>
              </div>
              <Link
                to="/media"
                className="text-xs font-bold text-[#006B3C] hover:underline shrink-0 whitespace-nowrap"
              >
                View Media Hub
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {latestArticles.map((art) => (
                <Link
                  key={art.slug}
                  to={`/news/${art.slug}`}
                  className="group rounded-2xl bg-white border border-[#d9dfd9] overflow-hidden hover:border-[#006B3C] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="h-40 overflow-hidden bg-[#004d2b]">
                      <img
                        src={art.image}
                        alt={art.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#006B3C]">{art.category}</span>
                        <span className="text-[#525e57]">{art.date}</span>
                      </div>
                      <h3 className="font-editorial text-lg font-semibold text-[#1a1a1a] group-hover:text-[#006B3C] leading-snug line-clamp-2">
                        {art.title}
                      </h3>
                      <p className="text-[14px] text-[#525e57] line-clamp-2 leading-relaxed">{art.excerpt}</p>
                    </div>
                  </div>
                  <div className="px-4 py-2.5 border-t border-[#eceee9] text-[11.5px] font-bold text-[#004d2b] flex items-center justify-between">
                    <span>Read Dispatch</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#C8962A]" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Priority Campus Services & Quick Support (4 cols) */}
          <div className="lg:col-span-4 min-w-0 space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-xs font-bold text-[#C8962A]">Campus Highlights</div>
                <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">Priority Services</h2>
              </div>
              <Link to="/portals" className="text-xs font-bold text-[#006B3C] hover:underline">
                All Services
              </Link>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: 'Undergraduate Admissions',
                  desc: 'JAMB CAPS & Post-UTME screening across 7 NUC-accredited faculties.',
                  badge: 'Open',
                  to: '/undergraduate-admission',
                  icon: GraduationCap,
                  accent: '#0A7C4A',
                  tint: '#E6F7ED',
                  border: '#CBEAD8',
                },
                {
                  title: 'Staff Recruitment & Vacancies',
                  desc: 'Academic, Library & Non-Teaching recruitment portal for Obio Akpa.',
                  badge: 'Active',
                  to: '/career',
                  icon: Users,
                  accent: '#B97415',
                  tint: '#FDF2D8',
                  border: '#F2DCAA',
                },
                {
                  title: 'QR & SHA-256 Verification',
                  desc: 'Instant employer, WES & embassy confirmation of degrees and transcripts.',
                  badge: '24/7 Desk',
                  to: '/verification',
                  icon: ShieldCheck,
                  accent: '#2563B8',
                  tint: '#E5EFFD',
                  border: '#C6DCFA',
                },
                {
                  title: 'Transparency & FOI Portal',
                  desc: 'FTIGTP disclosures, Senate ICT policies, and institutional governance.',
                  badge: 'Charter',
                  to: '/transparency',
                  icon: Globe,
                  accent: '#0E7C86',
                  tint: '#E3F5F6',
                  border: '#BDE4E7',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#dde5df] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: item.tint, color: item.accent }}
                    >
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[15px] font-bold text-[#14231b] group-hover:text-[#004d2b] transition-colors">
                          {item.title}
                        </span>
                        <span
                          className="text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: item.tint,
                            color: item.accent,
                            border: `1px solid ${item.border}`,
                          }}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-[14px] text-[#55665d] leading-relaxed">{item.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="p-5 rounded-2xl bg-[#004d2b] text-white space-y-3">
              <div className="text-xs font-bold text-[#e8b84b]">Need Direct Assistance?</div>
              <p className="text-xs text-emerald-100/85 leading-relaxed">
                Reach our verified institutional desks in Obio Akpa for admissions, transcripts, or technical support.
              </p>
              <div className="space-y-1.5 text-xs">
                <a href="mailto:enquiries@fuatech.edu.ng" className="flex items-center gap-2 hover:text-[#e8b84b]">
                  <Mail className="w-3.5 h-3.5 text-[#e8b84b]" />
                  <span>enquiries@fuatech.edu.ng</span>
                </a>
                <a href="mailto:admissions@fuatech.edu.ng" className="flex items-center gap-2 hover:text-[#e8b84b]">
                  <Mail className="w-3.5 h-3.5 text-[#e8b84b]" />
                  <span>admissions@fuatech.edu.ng</span>
                </a>
                <a href="mailto:transcript@fuatech.edu.ng" className="flex items-center gap-2 hover:text-[#e8b84b]">
                  <Mail className="w-3.5 h-3.5 text-[#e8b84b]" />
                  <span>transcript@fuatech.edu.ng</span>
                </a>
              </div>
              <Link
                to="/contact"
                className="block w-full text-center py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] transition-colors"
              >
                Open Contact Directory
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
