import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileCheck2,
  Globe,
  Lock,
  Mail,
  Printer,
  Scale,
  Shield,
  ShieldCheck,
  Sliders,
  UserCheck,
} from 'lucide-react';
import { PageHero } from './PageHero';

/* ============================================================================
   1. COMPREHENSIVE PRIVACY & DATA PROTECTION POLICY (NDPA 2023 / GAID 2025)
   ============================================================================ */
export const PrivacyPolicyPage: React.FC = () => {
  const sections = [
    { id: 'scope', num: '01', title: 'Preamble, Scope & Data Controller Identity' },
    { id: 'categories', num: '02', title: 'Categories of Personal & Sensitive Data Processed' },
    { id: 'lawful-bases', num: '03', title: 'Lawful Bases for Processing (NDPA Section 25)' },
    { id: 'principles', num: '04', title: 'Data Protection Principles (NDPA Section 24)' },
    { id: 'disclosures', num: '05', title: 'Statutory Disclosures & Data Processors' },
    { id: 'transfers', num: '06', title: 'Cross-Border Data Transfers (NDPA Sections 41–43)' },
    { id: 'retention', num: '07', title: 'Data Retention & Statutory Archival Schedule' },
    { id: 'rights', num: '08', title: 'Data Subject Rights & 30-Day DSAR SLA (NDPA Sections 34–38)' },
    { id: 'minors', num: '09', title: 'Protection of Minors Under 18 Years (NDPA Section 31)' },
    { id: 'security', num: '10', title: 'Technical & Organisational Security Safeguards (NDPA Section 39)' },
    { id: 'breach', num: '11', title: 'Personal Data Breach Notification Protocol (NDPA Section 40)' },
    { id: 'dpo', num: '12', title: 'Data Protection Officer (DPO) & NDPC Escalation' },
  ];

  const retentionSchedule = [
    { category: 'Senate Degree Rolls, Convocation Lists & Academic Transcripts', basis: 'Federal University Establishment Act & NUC', period: 'Permanent Archival' },
    { category: 'Student Course Registration, Examination Scripts & SIWES Logs', basis: 'Senate & NUC CCMAS Regulations', period: '10 Years Post-Graduation' },
    { category: 'Bursary Invoices, Remita RRR Receipts & TSA Financial Ledgers', basis: 'Federal Financial Regulations & Audit Act', period: '7 Years' },
    { category: 'Admissions Applications (Admitted & Unsuccessful UTME/DE)', basis: 'JAMB CAPS & Institutional Audit', period: '5 Years' },
    { category: 'Staff Personnel, Payroll, IPPIS, Pension & ORCID Academic Files', basis: 'Public Service Rules & PRA', period: 'Employment + 10 Years' },
    { category: 'Hybrid LMS Activity, Biometric CBT Logs & Portal Audit Trails', basis: 'NDPA Section 39 & Cybercrimes Act 2024', period: '24 Months' },
    { category: 'SERVICOM Grievance & ACTU Whistleblower Case Files', basis: 'Institutional Ombudsman & ACTU Mandate', period: '5 Years Post-Closure' },
  ];

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'Legal & Governance', to: '/ai-policy' }, { label: 'Privacy Policy (NDPA 2023)' }]}
        badge="NDPA 2023 · NDPC GAID 2025 · ISO/IEC 27701 Aligned"
        title="Institutional Privacy & Data Protection Policy"
        subtitle="Comprehensive governance notice detailing how the Federal University of Agriculture and Technology (FUATech), Obio Akpa collects, processes, protects, retains, and shares personal data under the Nigeria Data Protection Act (NDPA) 2023."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-12 gap-8 items-start">
        {/* Sticky Table of Contents */}
        <aside className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-32">
          <div className="rounded-2xl bg-[#004d2b] text-white p-5 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#e8b84b]">
              Statutory Metadata
            </div>
            <div className="space-y-1.5 text-xs text-emerald-100">
              <div><strong className="text-white">Document Code:</strong> FUATECH-DPO-POL-001</div>
              <div><strong className="text-white">Effective Date:</strong> 2026/2027 Academic Session</div>
              <div><strong className="text-white">Primary Statute:</strong> Nigeria Data Protection Act (NDPA) 2023</div>
              <div><strong className="text-white">Supervisory Authority:</strong> Nigeria Data Protection Commission (NDPC)</div>
              <div><strong className="text-white">DPO Desk:</strong> dpo@fuatech.edu.ng</div>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <Link
                to="/consent-policy"
                className="px-3 py-1.5 rounded-lg bg-[#C8962A] text-[#062516] text-xs font-bold"
              >
                Manage Consent &amp; Cookies →
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
            </div>
          </div>

          <div className="fua-glass-card rounded-2xl p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#004d2b] pb-2 border-b border-[#d3e0d7]">
              Policy Clauses (12 Sections)
            </div>
            <nav className="space-y-1">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block px-3 py-1.5 rounded-lg text-xs font-medium text-[#004d2b] hover:bg-[#e8f5ee] hover:text-[#006B3C]"
                >
                  <span className="font-mono font-bold text-[#006B3C] mr-1.5">{s.num}</span>
                  {s.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Full Statutory Policy Content */}
        <article className="lg:col-span-8 min-w-0 space-y-6 text-sm text-[#2c3c33] leading-relaxed">
          <section id="scope" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 01</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Preamble, Scope &amp; Data Controller Identity
            </h2>
            <p>
              <strong>Federal University of Agriculture and Technology, Obio Akpa (FUATech)</strong> is a federal public tertiary institution established by the Federal Republic of Nigeria and regulated by the National Universities Commission (NUC). Under the <strong>Nigeria Data Protection Act (NDPA) 2023</strong> and the <strong>NDPC General Application and Implementation Directive (GAID) 2025</strong>, FUATech acts as a <em>Data Controller of Major Importance</em> for personal data processed across its Obio Akpa campus, official website, Enterprise EduERP, Hybrid LMS, E-Library Commons, Admissions Portal, Credential Verification Registry, Microsoft 365 tenant, and SERVICOM Ombudsman Desk.
            </p>
            <p>
              This Policy applies to prospective applicants, undergraduate and postgraduate students, alumni, academic and non-teaching staff, visiting researchers, external examiners, parents/guardians, employers verifying credentials, vendors, and public visitors interacting with FUATech digital or physical services.
            </p>
          </section>

          <section id="categories" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 02</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Categories of Personal &amp; Sensitive Personal Data Processed
            </h2>
            <div className="grid sm:grid-cols-2 gap-3.5 text-xs">
              {[
                {
                  title: 'Identity & Demographic Data',
                  body: 'Full legal name, date of birth, gender, state/LGA of origin, passport photograph, JAMB registration number, National Identification Number (NIN), and next-of-kin contact details.',
                },
                {
                  title: 'Academic, SIWES & Practicum Data',
                  body: 'O’Level/ND/HND/Degree credentials, matriculation number, course registrations, CA & examination scores, CGPA, SIWES & farm-practicum evaluations, and Senate graduation clearance.',
                },
                {
                  title: 'Financial & Bursary Telemetry',
                  body: 'Remita Retrieval References (RRR), Federal TSA payment receipts, NELFUND student loan disbursements, hostel allocations, and staff payroll/IPPIS/pension identifiers (FUATech never stores raw card PINs or CVVs).',
                },
                {
                  title: 'Sensitive Personal Data (NDPA Section 30)',
                  body: 'Biometric CBT examination verification templates, university medical centre health clearance records, accessibility/disability accommodations, and confidential SERVICOM/ACTU whistleblower reports.',
                },
              ].map((item) => (
                <div key={item.title} className="p-4 rounded-2xl bg-white border border-[#d3e0d7] space-y-1">
                  <div className="font-bold text-[#004d2b] text-sm">{item.title}</div>
                  <p className="text-[#47594e] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="lawful-bases" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 03</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Lawful Bases for Processing (NDPA 2023, Section 25)
            </h2>
            <p>FUATech processes personal data strictly where at least one statutory lawful basis under Section 25 of the NDPA 2023 applies:</p>
            <ul className="space-y-2">
              {[
                ['Explicit & Informed Consent (Section 25(1)(a)):', 'Used for optional university dispatches, media/event photography, research surveys, international transcript dispatch, and non-essential portal preferences. Governed by our dedicated Consent Policy.'],
                ['Performance of Academic / Employment Contract (Section 25(1)(b)(i)):', 'Necessary to process admissions, deliver degree instruction, administer Hybrid LMS coursework, allocate hostels, and manage staff employment.'],
                ['Compliance with Legal Obligation (Section 25(1)(b)(ii)):', 'Mandatory statutory reporting to NUC, JAMB CAPS, NYSC, TETFund, NELFUND, Federal Ministry of Education, and federal audit authorities.'],
                ['Vital Interests (Section 25(1)(b)(iii)):', 'Emergency campus medical intervention, health and safety alerts, or safeguarding a student or staff member in distress.'],
                ['Public Interest & Official Authority (Section 25(1)(b)(iv)):', 'Maintaining the integrity of university examinations, public degree verification, and statutory Freedom of Information Act (FOIA 2011) disclosures.'],
                ['Legitimate Institutional Interests (Section 25(1)(b)(v)):', 'Cybersecurity monitoring, network intrusion prevention, fraud detection, and campus asset protection — balanced against fundamental rights.'],
              ].map(([head, text]) => (
                <li key={head} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                  <span><strong className="text-[#004d2b]">{head}</strong> {text}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="principles" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 04</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Data Protection Principles (NDPA 2023, Section 24)
            </h2>
            <p>
              All Faculties, Directorates, Research Centres, and automated systems at FUATech adhere strictly to the seven statutory principles of the NDPA 2023: <strong>Lawfulness, Fairness &amp; Transparency</strong>; <strong>Purpose Limitation</strong>; <strong>Data Minimisation</strong>; <strong>Accuracy</strong>; <strong>Storage Limitation</strong>; <strong>Integrity &amp; Confidentiality</strong>; and <strong>Accountability</strong> demonstrated through annual NDPC Compliance Audit Returns (CAR) and Data Protection Impact Assessments (DPIAs).
            </p>
          </section>

          <section id="disclosures" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 05</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Statutory Disclosures &amp; Third-Party Data Processors
            </h2>
            <p>
              FUATech <strong>never sells, rents, or monetizes</strong> student, staff, or alumni personal data. Controlled disclosures occur solely under statutory mandate or written Data Processing Agreements (NDPA Section 29) with:
            </p>
            <ul className="grid sm:grid-cols-2 gap-2.5 text-xs">
              {[
                'National Universities Commission (NUC) & Federal Ministry of Education (FME)',
                'Joint Admissions and Matriculation Board (JAMB CAPS) & NYSC Mobilization Directorate',
                'Nigerian Education Loan Fund (NELFUND) & Tertiary Education Trust Fund (TETFund)',
                'Remita / Central Bank of Nigeria Treasury Single Account (TSA) Payment Gateways',
                'Microsoft 365 Education (@fuatech.edu.ng) & ISO 27001 Cloud Infrastructure Providers',
                'Employers, Embassies, WES & Foreign Universities (strictly via QR/Transcript request)',
              ].map((d) => (
                <li key={d} className="p-3 rounded-xl bg-white border border-[#d3e0d7] flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                  <span className="text-[#004d2b] font-medium">{d}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="transfers" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 06</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Cross-Border Data Transfers (NDPA 2023, Sections 41–43)
            </h2>
            <p>
              Where personal data is transferred outside the Federal Republic of Nigeria — such as electronic transcript dispatch to World Education Services (WES Canada/USA), UK ENIC, foreign universities, or accredited Microsoft 365 cloud infrastructure — FUATech ensures the recipient jurisdiction provides an adequate level of protection recognized by the NDPC, or executes NDPC-approved Standard Contractual Clauses (SCCs) or obtains the Data Subject’s explicit informed consent under Section 43 of the NDPA 2023.
            </p>
          </section>

          <section id="retention" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 07</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Data Retention &amp; Statutory Archival Schedule
            </h2>
            <div className="overflow-x-auto border border-[#c5d9cd] rounded-2xl bg-white">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#004d2b] text-white">
                    <th className="py-3 px-4">Record Category</th>
                    <th className="py-3 px-4">Statutory Basis</th>
                    <th className="py-3 px-4">Retention Period</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d3e0d7]">
                  {retentionSchedule.map((row) => (
                    <tr key={row.category}>
                      <td className="py-2.5 px-4 font-semibold text-[#004d2b]">{row.category}</td>
                      <td className="py-2.5 px-4 text-[#47594e]">{row.basis}</td>
                      <td className="py-2.5 px-4 font-bold text-[#006B3C] whitespace-nowrap">{row.period}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="rights" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 08</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Data Subject Rights &amp; 30-Day DSAR SLA (NDPA Sections 34–38)
            </h2>
            <p>Every student, applicant, staff member, and alumnus has enforceable statutory rights under the NDPA 2023:</p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              {[
                ['Right of Access (DSAR)', 'Request confirmation and a copy of personal data held by FUATech free of charge within 30 calendar days.'],
                ['Right to Rectification', 'Correct inaccurate biographical, contact, or academic metadata via the Office of the Registrar or DPO.'],
                ['Right to Erasure', 'Request deletion of non-statutory personal data where no legal or NUC archival obligation applies.'],
                ['Right to Restrict / Object', 'Limit or object to processing based on legitimate interests or optional institutional communications.'],
                ['Right to Data Portability', 'Receive structured, machine-readable copies of your academic or profile data.'],
                ['Right to Withdraw Consent', 'Revoke any optional consent at any time via the Consent Preference Centre without penalty.'],
                ['Automated Decision Safeguards', 'Right not to be subject to purely automated decisions with legal or academic effect without human review.'],
                ['Right to Lodge a Complaint', 'Escalate unresolved privacy concerns to the Nigeria Data Protection Commission (NDPC).'],
              ].map(([title, desc]) => (
                <div key={title} className="p-3.5 rounded-xl bg-white border border-[#d3e0d7]">
                  <div className="font-bold text-[#004d2b]">{title}</div>
                  <p className="text-[#47594e] mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="minors" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 09</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Protection of Minors Under 18 Years (NDPA 2023, Section 31)
            </h2>
            <p>
              In strict compliance with Section 31 of the NDPA 2023, where an applicant or newly admitted undergraduate is under 18 years of age, FUATech requires verifiable consent from a parent or legal guardian prior to collecting non-statutory personal data, publishing event photographs, or enrolling the learner in optional research studies.
            </p>
          </section>

          <section id="security" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 10</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Technical &amp; Organisational Security Safeguards (NDPA Section 39)
            </h2>
            <p>
              FUATech implements defense-in-depth controls aligned with ISO/IEC 27001 and our Senate Information Security Policy: TLS 1.3 encryption in transit, 5-tier role-based access control (RBAC) across EduERP/Bursary/Registry/VC/CMS gates, automatic session lock on sign-out, cryptographic SHA-256 verification hashes on certificates and transcripts, zero-execution upload sandboxes, and periodic vulnerability assessments by DICT.
            </p>
          </section>

          <section id="breach" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 11</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
              Personal Data Breach Notification Protocol (NDPA Section 40)
            </h2>
            <p>
              Under Section 40 of the NDPA 2023, FUATech maintains a 24/7 DICT Computer Security Incident Response Team (CSIRT). Where a personal data breach is likely to result in a risk to the rights and freedoms of individuals, FUATech will notify the <strong>Nigeria Data Protection Commission (NDPC) within 72 hours</strong> of becoming aware of the breach, and communicate directly and promptly to affected Data Subjects where high risk is identified.
            </p>
          </section>

          <section id="dpo" className="rounded-3xl bg-[#004d2b] text-white p-6 sm:p-8 space-y-4">
            <div className="text-xs font-mono font-bold text-[#e8b84b]">CLAUSE 12</div>
            <h2 className="font-editorial text-2xl font-bold text-white">
              Data Protection Officer (DPO) &amp; Supervisory Authority
            </h2>
            <p className="text-emerald-100">
              To exercise any Data Subject Right (DSAR), report a suspected privacy incident, or request an FOIA/NDPA disclosure, contact FUATech’s designated Data Protection Officer:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1.5">
                <div className="font-bold text-[#e8b84b]">Office of the Data Protection Officer (DPO)</div>
                <div>Federal University of Agriculture and Technology, Obio Akpa</div>
                <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#e8b84b]" /> dpo@fuatech.edu.ng · foi@fuatech.edu.ng</div>
                <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#e8b84b]" /> Statutory Response SLA: Within 30 Calendar Days</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1.5">
                <div className="font-bold text-[#e8b84b]">Regulatory Supervisory Authority</div>
                <div>Nigeria Data Protection Commission (NDPC)</div>
                <div>No. 12 Dr. Clement Isong Street, Asokoro, Abuja, Nigeria</div>
                <div className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-[#e8b84b]" /> https://ndpc.gov.ng · info@ndpc.gov.ng</div>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};

/* ============================================================================
   2. CONSENT & PREFERENCE MANAGEMENT POLICY (NDPA Section 26 / GAID 2025)
   ============================================================================ */
interface ConsentPrefs {
  necessary: true;
  academicAnalytics: boolean;
  communications: boolean;
  mediaPhotography: boolean;
  externalVerification: boolean;
  updatedAt: string;
  receiptId: string;
}

const CONSENT_STORAGE_KEY = 'fuatech_ndpa_consent_preferences_v1';

function loadConsentPrefs(): ConsentPrefs {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {
    necessary: true,
    academicAnalytics: true,
    communications: false,
    mediaPhotography: false,
    externalVerification: true,
    updatedAt: new Date().toISOString(),
    receiptId: `FUA-CNS-${Math.floor(100000 + Math.random() * 900000)}`,
  };
}

export const ConsentPolicyPage: React.FC = () => {
  const [prefs, setPrefs] = useState<ConsentPrefs>(loadConsentPrefs);
  const [savedNotice, setSavedNotice] = useState('');

  const persistPrefs = (next: ConsentPrefs, msg: string) => {
    setPrefs(next);
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setSavedNotice(msg);
    window.setTimeout(() => setSavedNotice(''), 5000);
  };

  const handleSave = () => {
    const updated: ConsentPrefs = {
      ...prefs,
      updatedAt: new Date().toISOString(),
      receiptId: `FUA-CNS-${Math.floor(100000 + Math.random() * 900000)}`,
    };
    persistPrefs(updated, `Consent preferences recorded (${updated.receiptId}).`);
  };

  const handleWithdrawOptional = () => {
    const updated: ConsentPrefs = {
      necessary: true,
      academicAnalytics: false,
      communications: false,
      mediaPhotography: false,
      externalVerification: false,
      updatedAt: new Date().toISOString(),
      receiptId: `FUA-CNS-${Math.floor(100000 + Math.random() * 900000)}`,
    };
    persistPrefs(updated, `All optional consents withdrawn under NDPA Section 35 (${updated.receiptId}).`);
  };

  const storageInventory = [
    { key: 'fuatech_cms_session_v2', scope: 'Session Storage', category: 'Strictly Necessary', purpose: 'Authenticates authorized FUATech PR/Media and Global Admin Editorial CMS sessions.' },
    { key: 'fuatech_ndpa_consent_preferences_v1', scope: 'Local Storage', category: 'Strictly Necessary', purpose: 'Stores your NDPA 2023 granular consent selections and timestamped Receipt ID.' },
    { key: 'fuatech_servicom_complaints_v3', scope: 'Local Storage', category: 'Functional', purpose: 'Preserves your local SERVICOM grievance tracking reference and 4-digit Confidentiality PIN.' },
    { key: 'fuatech_newsletter_subscribers_v1', scope: 'Local Storage', category: 'Opt-In Consent', purpose: 'Records voluntary email subscriptions to official FUATech Senate & admissions bulletins.' },
  ];

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'Privacy Policy', to: '/privacy' }, { label: 'Consent & Preference Policy' }]}
        badge="NDPA 2023 Sections 26 & 35 · NDPC GAID 2025 Compliant"
        title="Consent & Preference Management Policy"
        subtitle="Transparent governance of affirmative consent, browser storage technologies, parental consent for minors, and one-click consent withdrawal across FUATech’s digital campus."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Live Interactive Consent Preference Centre */}
        <section className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-6 border-2 border-[#006B3C]/20">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#d3e0d7] pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#006B3C]">
                <Sliders className="w-4 h-4" /> Live NDPA 2023 Consent Preference Centre
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] mt-1">
                Manage Your Granular Consent Choices
              </h2>
              <p className="text-xs sm:text-sm text-[#47594e] mt-1">
                Under Sections 26 &amp; 35 of the NDPA 2023, optional processing requires your freely given affirmative consent and may be withdrawn at any time.
              </p>
            </div>
            <div className="text-xs font-mono bg-[#004d2b] text-white px-3.5 py-2 rounded-xl">
              Receipt: <strong className="text-[#e8b84b]">{prefs.receiptId}</strong>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-[#c5d9cd] flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#006B3C]" />
                  <strong className="text-sm text-[#004d2b]">Strictly Necessary Portal &amp; Security Storage</strong>
                </div>
                <p className="text-xs text-[#47594e]">
                  Essential for EduERP SSO login, CMS editorial gate security, CSRF protection, and saving your consent choices. Cannot be disabled.
                </p>
              </div>
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                Always Active
              </span>
            </div>

            <label className="p-5 rounded-2xl bg-white border border-[#c5d9cd] flex items-start justify-between gap-4 cursor-pointer">
              <div className="space-y-1">
                <strong className="text-sm text-[#004d2b]">Hybrid LMS &amp; Academic Usability Preferences</strong>
                <p className="text-xs text-[#47594e]">
                  Remembers completed LMS modules, study progress, and accessibility preferences on this device. Zero third-party ad tracking.
                </p>
              </div>
              <input
                type="checkbox"
                checked={prefs.academicAnalytics}
                onChange={(e) => setPrefs((p) => ({ ...p, academicAnalytics: e.target.checked }))}
                className="w-5 h-5 accent-[#004d2b] mt-1 shrink-0"
              />
            </label>

            <label className="p-5 rounded-2xl bg-white border border-[#c5d9cd] flex items-start justify-between gap-4 cursor-pointer">
              <div className="space-y-1">
                <strong className="text-sm text-[#004d2b]">Newsroom, Research &amp; Alumni Bulletins</strong>
                <p className="text-xs text-[#47594e]">
                  Opt-in consent to receive non-mandatory university newsletters, research grant calls, and alumni convocation announcements.
                </p>
              </div>
              <input
                type="checkbox"
                checked={prefs.communications}
                onChange={(e) => setPrefs((p) => ({ ...p, communications: e.target.checked }))}
                className="w-5 h-5 accent-[#004d2b] mt-1 shrink-0"
              />
            </label>

            <label className="p-5 rounded-2xl bg-white border border-[#c5d9cd] flex items-start justify-between gap-4 cursor-pointer">
              <div className="space-y-1">
                <strong className="text-sm text-[#004d2b]">Campus Event Media &amp; Institutional Publications</strong>
                <p className="text-xs text-[#47594e]">
                  Consent for official FUATech PR/Media photographs from exhibitions, matriculation, or convocation to appear in University bulletins.
                </p>
              </div>
              <input
                type="checkbox"
                checked={prefs.mediaPhotography}
                onChange={(e) => setPrefs((p) => ({ ...p, mediaPhotography: e.target.checked }))}
                className="w-5 h-5 accent-[#004d2b] mt-1 shrink-0"
              />
            </label>
          </div>

          {savedNotice && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{savedNotice}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="min-h-[44px] px-6 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-semibold cursor-pointer"
            >
              Save My Consent Preferences
            </button>
            <button
              type="button"
              onClick={handleWithdrawOptional}
              className="min-h-[44px] px-5 rounded-xl bg-white border border-[#c5d9cd] hover:border-red-400 text-[#004d2b] text-sm font-semibold cursor-pointer"
            >
              Withdraw All Optional Consents
            </button>
            <Link to="/privacy" className="text-xs font-semibold text-[#006B3C] hover:underline sm:ml-auto">
              Read Full NDPA 2023 Privacy Policy →
            </Link>
          </div>
        </section>

        {/* Statutory Consent Clauses */}
        <div className="grid lg:grid-cols-2 gap-6 text-sm text-[#2c3c33] leading-relaxed">
          {[
            {
              icon: <UserCheck className="w-5 h-5 text-[#006B3C]" />,
              code: 'CLAUSE 01 · NDPA SECTION 26',
              title: 'Legal Standard for Valid Consent',
              body: 'Under Section 26 of the Nigeria Data Protection Act 2023, consent at FUATech must be freely given, specific, informed, and expressed through a clear affirmative action. Silence, pre-ticked boxes, or continued browsing never constitute valid consent for optional data processing.',
            },
            {
              icon: <Scale className="w-5 h-5 text-[#006B3C]" />,
              code: 'CLAUSE 02 · NDPA SECTION 25 VS SECTION 26',
              title: 'Consent vs. Statutory Legal Obligations',
              body: 'FUATech does not request unnecessary consent where processing is mandated by law — such as NUC academic accreditation, JAMB CAPS admission confirmation, NELFUND verification, NYSC mobilization, or Senate examination records. Consent is reserved strictly for genuinely optional choices.',
            },
            {
              icon: <AlertTriangle className="w-5 h-5 text-[#006B3C]" />,
              code: 'CLAUSE 03 · NDPA SECTION 31',
              title: 'Parental & Guardian Consent for Minors (Under 18)',
              body: 'Where a prospective candidate or undergraduate scholar is below 18 years old, FUATech verifies written consent from a parent or legal guardian before processing optional biometric, photographic, or research data.',
            },
            {
              icon: <FileCheck2 className="w-5 h-5 text-[#006B3C]" />,
              code: 'CLAUSE 04 · NDPA SECTIONS 26(2) & 35',
              title: 'Burden of Proof & Right of Withdrawal',
              body: 'FUATech maintains a timestamped Consent Audit Trail (receipt ID, policy version, scope, and timestamp) to satisfy the statutory burden of proof. You may withdraw any optional consent at any time via the Preference Centre above or by emailing dpo@fuatech.edu.ng, without any academic or administrative disadvantage.',
            },
          ].map((c) => (
            <div key={c.code} className="fua-glass-card rounded-3xl p-6 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold text-[#006B3C]">{c.code}</span>
                {c.icon}
              </div>
              <h3 className="font-editorial text-xl font-bold text-[#004d2b]">{c.title}</h3>
              <p className="text-sm text-[#3d4d44] leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>

        {/* Transparent Browser Storage Register */}
        <section className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 05 · BROWSER STORAGE REGISTER</span>
              <h2 className="font-editorial text-2xl font-bold text-[#004d2b] mt-0.5">
                Zero Third-Party Ad Trackers — Transparent Storage Register
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold inline-flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> Privacy-First Campus Portal
            </span>
          </div>
          <div className="overflow-x-auto border border-[#c5d9cd] rounded-2xl bg-white">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#004d2b] text-white">
                  <th className="py-3 px-4">Storage Key</th>
                  <th className="py-3 px-4">Mechanism</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Institutional Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d3e0d7]">
                {storageInventory.map((item) => (
                  <tr key={item.key}>
                    <td className="py-2.5 px-4 font-mono font-bold text-[#006B3C]">{item.key}</td>
                    <td className="py-2.5 px-4 text-[#47594e] whitespace-nowrap">{item.scope}</td>
                    <td className="py-2.5 px-4 font-semibold text-[#004d2b] whitespace-nowrap">{item.category}</td>
                    <td className="py-2.5 px-4 text-[#2c3c33]">{item.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

/* ============================================================================
   3. OFFICIAL TERMS OF USE & PORTAL GOVERNANCE AGREEMENT (/terms)
   ============================================================================ */
export const TermsOfUsePage: React.FC = () => {
  const sections = [
    { id: 'acceptance', num: '01', title: 'Acceptance of Terms & Institutional Scope' },
    { id: 'eligibility', num: '02', title: 'Authorized Users & Role-Based Portal Access' },
    { id: 'accounts', num: '03', title: 'Account Security, Passcodes & Session Lock' },
    { id: 'acceptable-use', num: '04', title: 'Acceptable Use & Prohibited Conduct' },
    { id: 'payments', num: '05', title: 'Admissions, Tuition & Remita TSA Payments' },
    { id: 'academic-integrity', num: '06', title: 'Academic Integrity, CBT & Safe AI Use' },
    { id: 'credentials', num: '07', title: 'Certificates, Transcripts & Anti-Forgery Rules' },
    { id: 'ip', num: '08', title: 'Intellectual Property, Crest & Open Courseware' },
    { id: 'privacy-link', num: '09', title: 'Data Protection, Privacy & Consent Incorporation' },
    { id: 'availability', num: '10', title: 'Service Availability, Accuracy & Disclaimers' },
    { id: 'sanctions', num: '11', title: 'Suspension, Disciplinary Action & Termination' },
    { id: 'governing-law', num: '12', title: 'Governing Law, Dispute Resolution & Legal Notices' },
  ];

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'Legal & Governance', to: '/ai-policy' }, { label: 'Terms of Use' }]}
        badge="FUATech Senate Statutes · Cybercrimes Amendment Act 2024 · NDPA 2023"
        title="Official Terms of Use & Portal Governance Agreement"
        subtitle="Binding terms governing access to the Federal University of Agriculture and Technology (FUATech), Obio Akpa websites, Enterprise EduERP, Hybrid LMS, Credential Verification Registry, and Editorial CMS."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-32">
          <div className="rounded-2xl bg-[#004d2b] text-white p-5 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#e8b84b]">
              Governance Metadata
            </div>
            <div className="space-y-1.5 text-xs text-emerald-100">
              <div><strong className="text-white">Document Code:</strong> FUATECH-LEG-TOU-002</div>
              <div><strong className="text-white">Effective Session:</strong> 2026/2027 Academic Session</div>
              <div><strong className="text-white">Issuing Authority:</strong> Office of the Registrar &amp; Senate</div>
              <div><strong className="text-white">Jurisdiction:</strong> Federal Republic of Nigeria</div>
              <div><strong className="text-white">Legal Desk:</strong> registrar@fuatech.edu.ng</div>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <Link to="/privacy" className="px-3 py-1.5 rounded-lg bg-[#C8962A] text-[#062516] text-xs font-bold">
                Privacy Policy →
              </Link>
              <Link to="/consent-policy" className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold">
                Consent Policy
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
            </div>
          </div>

          <div className="fua-glass-card rounded-2xl p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#004d2b] pb-2 border-b border-[#d3e0d7]">
              Agreement Clauses (12 Sections)
            </div>
            <nav className="space-y-1">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block px-3 py-1.5 rounded-lg text-xs font-medium text-[#004d2b] hover:bg-[#e8f5ee] hover:text-[#006B3C]"
                >
                  <span className="font-mono font-bold text-[#006B3C] mr-1.5">{s.num}</span>
                  {s.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <article className="lg:col-span-8 min-w-0 space-y-6 text-sm text-[#2c3c33] leading-relaxed">
          <section id="acceptance" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 01</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Acceptance of Terms &amp; Institutional Scope</h2>
            <p>
              By accessing or using any website, portal, application, or digital service operated by <strong>Federal University of Agriculture and Technology, Obio Akpa (FUATech)</strong> — including the main institutional website, Admissions Portal, Enterprise EduERP (Student, Bursary, Registry, Vice-Chancellor, and Global Admin modules), Hybrid LMS, E-Library Commons, Certificate &amp; Transcript Verification Registry, Editorial CMS Studio, and SERVICOM Complaints Desk — you agree to be legally bound by these Terms of Use and all applicable University Senate regulations.
            </p>
            <p>
              If you do not agree with any provision of these Terms, you must immediately discontinue use of FUATech’s digital platforms.
            </p>
          </section>

          <section id="eligibility" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 02</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Authorized Users &amp; Role-Based Portal Access</h2>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              {[
                ['Public Visitors & Prospective Applicants', 'May browse public academic catalogues, newsrooms, policies, and submit genuine UTME or Direct Entry admission applications.'],
                ['Enrolled UG & PG Scholars', 'Granted authenticated access to EduERP, Form 01 course registration, Remita fee ledgers, hostel allocations, CBT dockets, Hybrid LMS, and transcript requests.'],
                ['Academic, Registry & Bursary Staff', 'Authorized strictly for institutional teaching, grading, verification, finance reconciliation, and editorial publishing within assigned 5-tier RBAC permissions.'],
                ['Employers, Embassies & WES Verifiers', 'Authorized to verify genuine FUATech degrees and transcripts exclusively through the official Credential Verification Portal and QR codes.'],
              ].map(([role, desc]) => (
                <div key={role} className="p-4 rounded-2xl bg-white border border-[#d3e0d7]">
                  <div className="font-bold text-[#004d2b] text-sm">{role}</div>
                  <p className="text-[#47594e] mt-1 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="accounts" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 03</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Account Security, Passcodes &amp; Session Lock</h2>
            <p>
              Institutional credentials (Matriculation Numbers, Staff IDs, <code className="font-mono">@fuatech.edu.ng</code> / <code className="font-mono">@student.fuatech.edu.ng</code> emails, and passcodes) are strictly personal and non-transferable. You must never share your passcode with cybercafé operators, fellow students, or unauthorized third parties. Suspected compromise must be reported immediately to DICT at <strong>ict@fuatech.edu.ng</strong>.
            </p>
          </section>

          <section id="acceptable-use" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 04</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Acceptable Use &amp; Prohibited Conduct</h2>
            <p>
              In accordance with FUATech’s Senate Network Use, Computer Use, Email Use, and Information Security Policies and the <strong>Cybercrimes (Prohibition, Prevention, etc.) Amendment Act 2024</strong>, users are strictly prohibited from:
            </p>
            <ul className="space-y-2">
              {[
                'Attempting unauthorized access, privilege escalation, SQL injection, brute-force attacks, or vulnerability scanning against FUATech servers or APIs.',
                'Automated scraping, harvesting, or bulk extraction of staff emails, student records, or directory profiles.',
                'Uploading malicious software, scripts, forged Remita receipts, or defamatory, harassing, or unlawful material to the CMS, Admissions portal, or SERVICOM Desk.',
                'Impersonating any University Principal Officer, faculty member, student, or federal regulatory official.',
                'Interfering with campus NgREN fiber, Wi-Fi, CBT examination systems, or Hybrid LMS availability.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="payments" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 05</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Admissions, Tuition &amp; Remita TSA Payments</h2>
            <p>
              All statutory University fees — including Post-UTME screening charges, acceptance fees, tuition, hostel accommodation, and transcript dispatch fees — must be paid exclusively through official <strong>Remita Retrieval References (RRR)</strong> linked to the Federal Government / FUATech Treasury Single Account (TSA).
            </p>
            <p>
              <strong>Anti-Fraud Warning:</strong> FUATech never authorizes cash payments to individuals or transfers to personal bank accounts. Statutory application and screening fees are non-refundable once an RRR is consumed, except where an erroneous double-debit is verified by the Office of the University Bursar (<strong>bursar@fuatech.edu.ng</strong>).
            </p>
          </section>

          <section id="academic-integrity" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 06</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Academic Integrity, CBT &amp; Safe AI Use</h2>
            <p>
              All students and faculty using FUATech’s Hybrid LMS, Obio-AI tutor, Open Courseware, and digital assessment platforms are bound by the University’s Academic Integrity Regulations and the{' '}
              <Link to="/ai-policy" className="font-semibold text-[#006B3C] hover:underline">
                Senate AI Use &amp; Safety Policy
              </Link>
              . Undisclosed AI-generated submissions, plagiarism, proxy CBT attendance, or examination misconduct attract severe disciplinary sanctions up to expulsion.
            </p>
          </section>

          <section id="credentials" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 07</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Certificates, Transcripts &amp; Anti-Forgery Rules</h2>
            <p>
              Degree certificates, statements of result, and official transcripts generated or verified through FUATech’s Registry bear unique serial numbers, cryptographic SHA-256 verification hashes, and QR seals linked directly to the University’s Central Registry. Any alteration, counterfeiting, or fraudulent representation of a FUATech credential is a criminal offence under Nigerian law and will be referred to law enforcement authorities.
            </p>
          </section>

          <section id="ip" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 08</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Intellectual Property, Crest &amp; Open Courseware</h2>
            <p>
              The University name, Official Seal, Crest, Motto (<em>Eco-innovation &amp; Food Sustainability</em>), University Anthem, portal architecture, and Senate publications are the exclusive intellectual property of the Federal University of Agriculture and Technology, Obio Akpa and may not be reproduced commercially without written authorization from the Registrar.
            </p>
          </section>

          <section id="privacy-link" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 09</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Data Protection, Privacy &amp; Consent Incorporation</h2>
            <p>
              Your use of FUATech portals is governed concurrently by our{' '}
              <Link to="/privacy" className="font-semibold text-[#006B3C] hover:underline">
                Institutional Privacy &amp; Data Protection Policy (NDPA 2023)
              </Link>{' '}
              and our{' '}
              <Link to="/consent-policy" className="font-semibold text-[#006B3C] hover:underline">
                Consent &amp; Preference Management Policy
              </Link>
              , both of which are incorporated by reference into these Terms of Use.
            </p>
          </section>

          <section id="availability" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 10</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Service Availability, Accuracy &amp; Disclaimers</h2>
            <p>
              While DICT strives for 99.9% portal availability, FUATech may conduct scheduled maintenance, security patching, or emergency upgrades without prior notice. Official signed Senate and Registry records supersede any clerical or caching discrepancy displayed online.
            </p>
          </section>

          <section id="sanctions" className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#006B3C]">CLAUSE 11</div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Suspension, Disciplinary Action &amp; Termination</h2>
            <p>
              FUATech reserves the right to temporarily suspend or permanently revoke portal access for any user who breaches these Terms, poses a cybersecurity threat, engages in academic or financial fraud, or is subject to disciplinary sanctions by the Student Disciplinary Committee, Staff Disciplinary Panel, or University Senate.
            </p>
          </section>

          <section id="governing-law" className="rounded-3xl bg-[#004d2b] text-white p-6 sm:p-8 space-y-4">
            <div className="text-xs font-mono font-bold text-[#e8b84b]">CLAUSE 12</div>
            <h2 className="font-editorial text-2xl font-bold text-white">
              Governing Law, Dispute Resolution &amp; Official Legal Notices
            </h2>
            <p className="text-emerald-100">
              These Terms of Use are governed by and construed in accordance with the Laws of the Federal Republic of Nigeria. Users are encouraged to first seek amicable administrative resolution through the{' '}
              <Link to="/student-complaints" className="text-[#e8b84b] font-semibold hover:underline">
                FUATech SERVICOM &amp; Ombudsman Desk
              </Link>{' '}
              or the Office of the University Registrar before initiating external proceedings.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1.5">
                <div className="font-bold text-[#e8b84b]">Office of the University Registrar</div>
                <div>Federal University of Agriculture and Technology, Obio Akpa</div>
                <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#e8b84b]" /> registrar@fuatech.edu.ng</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1.5">
                <div className="font-bold text-[#e8b84b]">Legal, FOIA &amp; Data Protection Desk</div>
                <div>Directorate of Legal Services &amp; Compliance</div>
                <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#e8b84b]" /> foi@fuatech.edu.ng · dpo@fuatech.edu.ng</div>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};
