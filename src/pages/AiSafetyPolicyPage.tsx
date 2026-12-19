import React, { useState } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { QRCodeSVG } from 'qrcode.react';
import {
  ShieldCheck,
  Printer,
  Copy,
  CheckCircle2,
  BookOpen,
  AlertTriangle,
  FlaskConical,
  Sprout,
  Cpu,
  Lock,
  Scale,
  Users,
  Sparkles,
  FileCheck2,
  Landmark,
  ArrowRight,
  Ban,
  Compass,
  Check,
} from 'lucide-react';
import { OFFICIAL_MAIN_URL } from '../config/siteConfig';

const POLICY_REF = 'FUAT/SEN/POL/AI/2026/01';

export const AiSafetyPolicyPage: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyRef = () => {
    navigator.clipboard?.writeText(
      `FUATech Institutional AI Use & Safety Policy (${POLICY_REF}) — ${OFFICIAL_MAIN_URL}/ai-policy`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F2FAF6] via-[#FCFBF7] to-[#F4F7FB] pb-16 print:bg-white print:pb-0">
      {/* INTERACTIVE ACTION TOOLBAR (HIDDEN IN PDF PRINT) */}
      <div className="no-print sticky top-[112px] z-30 bg-white/95 backdrop-blur-md border-b border-[#D5E3DB] shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
            {[
              { href: '#sec-alignment', label: '1. Alignment' },
              { href: '#sec-traffic', label: '2. Traffic-Light' },
              { href: '#sec-safety', label: '3. Lab & Farm Safety' },
              { href: '#sec-privacy', label: '4. Data & Research' },
              { href: '#sec-equity', label: '5. Equity & Literacy' },
              { href: '#sec-governance', label: '6. Governance' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-2.5 py-1 rounded-full bg-[#EFF7F2] hover:bg-[#006B3C] text-[#004d2b] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyRef}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#D4E2DA] bg-[#FAFDFB] hover:bg-[#EDF6F1] text-xs font-bold text-[#004d2b] cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied Ref</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#006B3C]" />
                  <span>Copy Citation</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#004d2b] via-[#006B3C] to-[#0f766e] hover:brightness-110 text-white text-xs font-extrabold shadow-md cursor-pointer transition-all"
            >
              <Printer className="w-4 h-4 text-[#fde68a]" />
              <span>Print / Save Colorful PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* PRINTABLE COLORFUL OFFICIAL POLICY DOCUMENT SHELL */}
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 print:max-w-full print:px-0 print:pt-0 space-y-6 print:space-y-4">
        {/* MASTHEAD / OFFICIAL SENATE COVER BANNER */}
        <header className="relative overflow-hidden rounded-3xl print:rounded-2xl bg-gradient-to-br from-[#003a20] via-[#005b33] to-[#0c4a6e] text-white border-2 border-[#C8962A] shadow-xl print:shadow-none p-6 sm:p-9 print:p-6">
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#e8b84b]/25 blur-3xl print:hidden" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl print:hidden" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-white p-1.5 ring-2 ring-[#e8b84b] shadow-lg shrink-0">
                <img
                  src="/fuatech-logo.png"
                  alt="FUATech Official Crest"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-[#e8b84b]/60 text-[#fde68a] text-[10.5px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5 text-[#e8b84b]" />
                  Official University Senate Governance Policy
                </div>
                <h1 className="font-editorial text-2xl sm:text-4xl font-bold leading-tight">
                  Institutional{' '}
                  <span className="text-[#fde68a]">AI Use &amp; Safety</span> Policy
                </h1>
                <p className="text-xs sm:text-sm text-emerald-100/95 max-w-2xl">
                  Federal University of Agriculture and Technology (FUATech), Obio Akpa, Akwa Ibom
                  State — Governing Responsible Artificial Intelligence in Teaching, Learning,
                  Agri-Biotech Research, Engineering Labs &amp; EduERP Administration.
                </p>
              </div>
            </div>

            <div className="shrink-0 bg-white/10 backdrop-blur-md border border-white/25 rounded-2xl p-4 text-xs space-y-1.5 min-w-[215px]">
              <div className="flex justify-between gap-3">
                <span className="text-emerald-200">Policy Ref:</span>
                <strong className="font-mono text-[#fde68a]">{POLICY_REF}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-emerald-200">Edition:</span>
                <strong>v1.0 • 2026/2027</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-emerald-200">Authority:</span>
                <strong>University Senate</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-emerald-200">Review Cycle:</span>
                <strong>Annual (AIESC)</strong>
              </div>
            </div>
          </div>

          {/* Compliance Alignment Strip */}
          <div className="relative mt-6 pt-4 border-t border-white/20 flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="text-[#fde68a] uppercase tracking-wider mr-1">Aligned With:</span>
            {[
              'NDPA 2023 (Nigeria)',
              'NITDA National AI Strategy (2025–2029)',
              'NUC Quality Assurance',
              'UNESCO GenAI in Higher Ed',
              'NIST AI RMF 1.0',
              'Russell Group & EDUCAUSE',
            ].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-white/12 border border-white/20 text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* SECTION 1: CORE REGULATORY & ETHICAL ALIGNMENT */}
        <section
          id="sec-alignment"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-emerald-200 shadow-md print:shadow-none overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#004d2b] to-[#007a45] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-[#fde68a] text-[#003a20] font-extrabold text-xs flex items-center justify-center">
                01
              </span>
              <h2 className="font-editorial text-lg sm:text-xl font-bold">
                Core Purpose, Scope &amp; Regulatory Alignment
              </h2>
            </div>
            <ShieldCheck className="w-5 h-5 text-[#fde68a] shrink-0" />
          </div>

          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
            <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1.5">
              <div className="font-extrabold text-[#004d2b] uppercase tracking-wider text-[11px]">
                Nigeria Data Protection Act (NDPA 2023)
              </div>
              <p className="text-[#234333]">
                Strictly prohibits uploading student or staff PII, EduERP records, examination
                scripts, SERVICOM grievances, or Remita TSA financial data into unvetted public AI
                models.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-teal-50/80 border border-teal-200 space-y-1.5">
              <div className="font-extrabold text-teal-900 uppercase tracking-wider text-[11px]">
                Human-Centred Accountability (UNESCO &amp; NUC)
              </div>
              <p className="text-teal-950/90">
                AI is strictly an <strong>assistive</strong> instrument—never an autonomous
                decision-maker. Academic staff retain final legal and ethical responsibility for
                grading, admissions, and Senate approvals.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50/80 border border-sky-200 space-y-1.5">
              <div className="font-extrabold text-sky-900 uppercase tracking-wider text-[11px]">
                Risk-Managed Innovation (NIST AI RMF)
              </div>
              <p className="text-sky-950/90">
                All campus AI systems—including <strong>Obio-AI</strong> in the Hybrid LMS and
                research centre models—follow the <em>Govern → Map → Measure → Manage</em> lifecycle
                with annual safety audits.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: TRAFFIC-LIGHT ACADEMIC INTEGRITY STANDARD */}
        <section
          id="sec-traffic"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-amber-200 shadow-md print:shadow-none overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#92400e] via-[#b45309] to-[#C8962A] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-white text-amber-900 font-extrabold text-xs flex items-center justify-center">
                02
              </span>
              <h2 className="font-editorial text-lg sm:text-xl font-bold">
                The &ldquo;Traffic-Light&rdquo; Course Permissibility Standard
              </h2>
            </div>
            <BookOpen className="w-5 h-5 text-amber-100 shrink-0" />
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            <p className="text-xs sm:text-sm text-[#3A5245] leading-relaxed">
              Every FUATech course syllabus and assessment brief must explicitly declare one of the
              three permissibility tiers below. Ambiguity is eliminated so students know exactly
              where AI assistance is prohibited, guided, or encouraged.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {/* RED */}
              <div className="rounded-xl border-2 border-rose-300 bg-gradient-to-b from-rose-50 to-white p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-600 text-white text-[10.5px] font-extrabold uppercase">
                    <Ban className="w-3.5 h-3.5" /> Red Tier
                  </span>
                  <span className="font-bold text-rose-800">No AI Permitted</span>
                </div>
                <p className="text-rose-950/90 leading-relaxed">
                  Applies to closed-book CBT examinations, oral/viva defences, foundational
                  mathematical proofs, and supervised practical lab assessments.
                </p>
              </div>

              {/* AMBER */}
              <div className="rounded-xl border-2 border-amber-300 bg-gradient-to-b from-amber-50 to-white p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500 text-amber-950 text-[10.5px] font-extrabold uppercase">
                    <Compass className="w-3.5 h-3.5" /> Amber Tier
                  </span>
                  <span className="font-bold text-amber-900">Guided / Socratic AI</span>
                </div>
                <p className="text-amber-950/90 leading-relaxed">
                  Permitted for brainstorming, outlining, language clarity, and{' '}
                  <strong>Obio-AI Socratic Mode</strong> (hints &amp; conceptual feedback only—no
                  direct essay or code generation).
                </p>
              </div>

              {/* GREEN */}
              <div className="rounded-xl border-2 border-emerald-300 bg-gradient-to-b from-emerald-50 to-white p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10.5px] font-extrabold uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Green Tier
                  </span>
                  <span className="font-bold text-emerald-900">Full AI Integration</span>
                </div>
                <p className="text-emerald-950/90 leading-relaxed">
                  Encouraged for software engineering, data science, Agri-AI prototyping, and
                  research workflows where critical AI mastery is an explicit learning outcome.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-3.5 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] flex items-start gap-2.5">
                <FileCheck2 className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#004d2b]">Mandatory AI Disclosure Statement:</strong> Any
                  Amber or Green submission must attach a brief AI Use Declaration (tool name,
                  purpose, and human verification performed). Undisclosed AI authorship constitutes
                  academic misconduct.
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#004d2b]">No Sole Reliance on AI Detectors:</strong>{' '}
                  Disciplinary panels shall never penalize a student based solely on an automated
                  AI-detector score; decisions must rely on draft history, process logs, or oral
                  verification.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: DOMAIN-SPECIFIC PHYSICAL & BIOSAFETY GUARDRAILS */}
        <section
          id="sec-safety"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-cyan-200 shadow-md print:shadow-none overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#0e7490] via-[#0f766e] to-[#047857] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-cyan-100 text-cyan-950 font-extrabold text-xs flex items-center justify-center">
                03
              </span>
              <h2 className="font-editorial text-lg sm:text-xl font-bold">
                Domain-Specific Lab, Farm &amp; Engineering Safety Guardrails
              </h2>
            </div>
            <FlaskConical className="w-5 h-5 text-cyan-100 shrink-0" />
          </div>

          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 space-y-2">
              <div className="inline-flex items-center gap-1.5 font-extrabold text-teal-900">
                <FlaskConical className="w-4 h-4 text-teal-700" />
                <span>Biotechnology &amp; Food Science (FAST / CBSER)</span>
              </div>
              <p className="text-teal-950/90">
                Zero reliance on unverified LLM outputs for wet-lab protocols, chemical mixing
                ratios, reagent dilutions, pathogen handling, or food biosafety procedures.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-lime-50 border border-lime-300 space-y-2">
              <div className="inline-flex items-center gap-1.5 font-extrabold text-lime-900">
                <Sprout className="w-4 h-4 text-lime-700" />
                <span>Agriculture &amp; Agroecology (FAGR / CRAFT)</span>
              </div>
              <p className="text-lime-950/90">
                AI-generated pesticide/fertilizer dosages, soil remediation prescriptions, or
                livestock treatments must be cross-checked against NAFDAC, FAO, and faculty manuals
                before field application.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-orange-50 border border-orange-200 space-y-2">
              <div className="inline-flex items-center gap-1.5 font-extrabold text-orange-900">
                <Cpu className="w-4 h-4 text-orange-700" />
                <span>Engineering &amp; Robotics (FENG / CRAIR)</span>
              </div>
              <p className="text-orange-950/90">
                AI-generated CAD specs, electrical load calculations, structural tolerances, or
                autonomous farm-machinery control code require COREN-standard faculty sign-off prior
                to fabrication.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: DATA PRIVACY, SECURITY & RESEARCH INTEGRITY */}
        <section
          id="sec-privacy"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-indigo-200 shadow-md print:shadow-none overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#312e81] via-[#4338ca] to-[#6d28d9] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-indigo-100 text-indigo-950 font-extrabold text-xs flex items-center justify-center">
                04
              </span>
              <h2 className="font-editorial text-lg sm:text-xl font-bold">
                Data Classification, NDPA 2023 Privacy &amp; Research Integrity
              </h2>
            </div>
            <Lock className="w-5 h-5 text-indigo-200 shrink-0" />
          </div>

          <div className="p-5 sm:p-6 space-y-4 text-xs">
            <div className="overflow-x-auto rounded-xl border border-indigo-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-indigo-50 text-indigo-950 font-extrabold uppercase text-[10.5px]">
                    <th className="py-2.5 px-4">Data Tier</th>
                    <th className="py-2.5 px-4">Examples</th>
                    <th className="py-2.5 px-4">Permitted AI Environment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-indigo-100">
                  <tr className="bg-rose-50/40">
                    <td className="py-2.5 px-4 font-extrabold text-rose-800 whitespace-nowrap">
                      Tier 1 • Restricted
                    </td>
                    <td className="py-2.5 px-4 text-[#1e293b]">
                      Student/staff PII, EduERP &amp; Remita TSA records, Senate exam papers,
                      unpublished patents/theses, Council minutes.
                    </td>
                    <td className="py-2.5 px-4 font-bold text-rose-700">
                      NEVER enter into public AI tools.
                    </td>
                  </tr>
                  <tr className="bg-amber-50/40">
                    <td className="py-2.5 px-4 font-extrabold text-amber-900 whitespace-nowrap">
                      Tier 2 • Internal
                    </td>
                    <td className="py-2.5 px-4 text-[#1e293b]">
                      De-identified research datasets, lecture notes, draft administrative memos,
                      anonymized cohort analytics.
                    </td>
                    <td className="py-2.5 px-4 font-bold text-amber-900">
                      University-vetted zero-training tools only (Enterprise M365 / Obio-AI).
                    </td>
                  </tr>
                  <tr className="bg-emerald-50/40">
                    <td className="py-2.5 px-4 font-extrabold text-emerald-800 whitespace-nowrap">
                      Tier 3 • Public
                    </td>
                    <td className="py-2.5 px-4 text-[#1e293b]">
                      Published university bulletins, open courseware syllabi, public circulars,
                      open-access papers.
                    </td>
                    <td className="py-2.5 px-4 font-bold text-emerald-800">
                      Permitted across approved AI tools with attribution.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-xl bg-violet-50 border border-violet-200 text-violet-950 leading-relaxed">
              <strong className="text-violet-900">Research Authorship &amp; Verification Rule:</strong>{' '}
              AI systems cannot be listed as co-authors on FUATech theses, dissertations, or journal
              publications. Submitting fabricated references (&ldquo;hallucinated citations&rdquo;)
              or synthetic laboratory data constitutes severe research misconduct subject to Senate
              sanction.
            </div>
          </div>
        </section>

        {/* SECTION 5 & 6 SIDE-BY-SIDE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:gap-4">
          {/* SECTION 5: EQUITY & AI LITERACY */}
          <section
            id="sec-equity"
            className="break-inside-avoid rounded-2xl bg-white border-2 border-rose-200 shadow-md print:shadow-none overflow-hidden flex flex-col"
          >
            <div className="bg-gradient-to-r from-[#9f1239] to-[#db2777] text-white px-5 py-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="h-7 w-7 rounded-lg bg-rose-100 text-rose-950 font-extrabold text-xs flex items-center justify-center">
                  05
                </span>
                <h2 className="font-editorial text-lg font-bold">Equity &amp; AI Literacy</h2>
              </div>
              <Users className="w-5 h-5 text-rose-100 shrink-0" />
            </div>
            <div className="p-5 space-y-3 text-xs text-[#334155] leading-relaxed flex-1">
              <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200">
                <strong className="text-rose-900 block mb-1">Preventing a Digital Divide</strong>
                No lecturer may require students to purchase paid third-party AI subscriptions.
                Required instructional AI tools must be institutionally provisioned via campus{' '}
                <strong>Obio-AI</strong> or Microsoft 365.
              </div>
              <div className="p-3.5 rounded-xl bg-pink-50/70 border border-pink-200">
                <strong className="text-pink-900 block mb-1">
                  Mandatory AI Literacy (GST &amp; Faculty)
                </strong>
                All 100-Level students complete an AI Ethics, Prompt Verification &amp; NDPA Privacy
                module within <code>GST 111</code> / <code>DTS 104</code>, complemented by annual
                staff training coordinated by DAP &amp; DICT.
              </div>
            </div>
          </section>

          {/* SECTION 6: GOVERNANCE & ENFORCEMENT */}
          <section
            id="sec-governance"
            className="break-inside-avoid rounded-2xl bg-white border-2 border-[#C8962A]/60 shadow-md print:shadow-none overflow-hidden flex flex-col"
          >
            <div className="bg-gradient-to-r from-[#004d2b] via-[#1b5e20] to-[#9a701c] text-white px-5 py-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="h-7 w-7 rounded-lg bg-[#fde68a] text-[#003a20] font-extrabold text-xs flex items-center justify-center">
                  06
                </span>
                <h2 className="font-editorial text-lg font-bold">Governance &amp; Enforcement</h2>
              </div>
              <Scale className="w-5 h-5 text-[#fde68a] shrink-0" />
            </div>
            <div className="p-5 space-y-3 text-xs text-[#2B4336] leading-relaxed flex-1">
              <div className="p-3.5 rounded-xl bg-[#FAF6EA] border border-[#E5D3A3]">
                <strong className="text-[#004d2b] block mb-1">
                  FUATech AI Ethics &amp; Safety Committee (AIESC)
                </strong>
                Chaired jointly by DAP &amp; DICT with Senate, Registry, Legal, Student Affairs, and
                Faculty Deans—vetting campus AI tools and reviewing this policy annually.
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                <strong className="text-[#004d2b] block mb-1">
                  Tiered Remediation &amp; Technical Guardrails
                </strong>
                Minor first-time disclosure lapses receive formative remediation; deliberate fraud or
                NDPA breaches escalate to the Senate Disciplinary Committee.{' '}
                <strong>Obio-AI Socratic Mode</strong> is enforced during exam windows via EduERP
                circuit breakers.
              </div>
            </div>
          </section>
        </div>

        {/* SECTION 7: FORMAL SENATE ATTESTATION & PDF SIGN-OFF BLOCK */}
        <footer className="break-inside-avoid rounded-2xl bg-gradient-to-br from-[#FCFBF7] via-white to-[#F2FAF6] border-2 border-[#006B3C] p-6 shadow-md print:shadow-none">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1 space-y-4 w-full">
              <div className="flex items-center gap-2 text-[#004d2b]">
                <Landmark className="w-5 h-5 text-[#C8962A]" />
                <h3 className="font-editorial text-lg font-bold">
                  Senate Ratification &amp; Institutional Attestation
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
                <div className="border-t-2 border-[#006B3C]/40 pt-2">
                  <div className="font-bold text-[#004d2b]">Prof. Joseph Essien</div>
                  <div className="text-[11px] text-[#525e57]">
                    Vice-Chancellor &amp; Chairman of Senate
                  </div>
                </div>
                <div className="border-t-2 border-[#006B3C]/40 pt-2">
                  <div className="font-bold text-[#004d2b]">Barr. Mfonabasi Isaiah</div>
                  <div className="text-[11px] text-[#525e57]">
                    Registrar &amp; Secretary to Council
                  </div>
                </div>
                <div className="border-t-2 border-[#006B3C]/40 pt-2">
                  <div className="font-bold text-[#004d2b]">Directorate of ICT &amp; DAP</div>
                  <div className="text-[11px] text-[#525e57]">
                    AI Ethics &amp; Safety Committee (AIESC)
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center p-3 rounded-xl bg-white border border-[#D5E3DB] shrink-0">
              <QRCodeSVG
                value={`${OFFICIAL_MAIN_URL}/ai-policy`}
                size={88}
                fgColor="#004d2b"
                level="M"
              />
              <span className="text-[9.5px] font-mono font-bold text-[#006B3C] mt-1.5">
                {POLICY_REF}
              </span>
            </div>
          </div>

          {/* Bottom interactive links (hidden in print) */}
          <div className="no-print mt-6 pt-4 border-t border-[#E2ECE6] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap gap-3">
              <Link
                to="/transparency"
                className="inline-flex items-center gap-1 font-bold text-[#006B3C] hover:underline"
              >
                <span>Transparency &amp; FOI Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/e-learning"
                className="inline-flex items-center gap-1 font-bold text-[#006B3C] hover:underline"
              >
                <span>Obio-AI LMS Classroom</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C8962A] hover:bg-[#e8b84b] text-[#003a20] font-extrabold cursor-pointer transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Save Official Colorful PDF</span>
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
};

export default AiSafetyPolicyPage;
