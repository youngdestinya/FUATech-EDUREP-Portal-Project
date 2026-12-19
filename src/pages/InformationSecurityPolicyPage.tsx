import React from 'react';
import {
  Shield,
  ShieldCheck,
  Lock,
  KeyRound,
  Database,
  ServerCrash,
  FileWarning,
  Users,
  Clock,
  Layers,
  Scale,
  CheckCircle2,
} from 'lucide-react';
import { InstitutionalPolicyShell } from '../components/InstitutionalPolicyShell';

export const InformationSecurityPolicyPage: React.FC = () => {
  return (
    <InstitutionalPolicyShell
      titleLeading="Institutional"
      titleHighlight="Information Security"
      titleTrailing="Policy"
      badgeText="Official University Senate & CISO Governance Policy"
      subtitle="Federal University of Agriculture and Technology (FUATech), Obio Akpa, Akwa Ibom State — Enterprise Information Security Management System (ISMS) Governing Data Classification, 5-Tier RBAC, Cryptographic Integrity, Business Continuity & NDPA 2023 Compliance."
      meta={{
        policyRef: 'FUAT/SEN/POL/ISP/2026/03',
        edition: 'v1.0 • 2026/2027',
        authority: 'University Senate',
        custodian: 'DICT & University DPO',
        effectiveDate: '2026/2027 Session',
        reviewCycle: 'Annual (ISGC & Senate)',
        canonicalPath: '/information-security-policy',
      }}
      alignedWith={[
        'ISO/IEC 27001:2022',
        'NIST CSF 2.0',
        'NDPA 2023 & NDPC GAID',
        'Cybercrimes Act 2015 (Amended 2024)',
        'CBN / Remita TSA Security',
        'NUC Digital Governance',
      ]}
      anchors={[
        { href: '#isp-mandate', label: '1. CIA & Governance' },
        { href: '#isp-classification', label: '2. Data Classification' },
        { href: '#isp-access', label: '3. Identity & RBAC' },
        { href: '#isp-crypto', label: '4. Crypto & Vendors' },
        { href: '#isp-bcp', label: '5. Backup & DR' },
        { href: '#isp-incident', label: '6. CSIRT & 72h Breach' },
      ]}
      mastheadGradient="bg-gradient-to-br from-[#0a1f16] via-[#004d2b] to-[#312e81]"
      HeaderIcon={Shield}
      attestationThirdTitle="DICT & Data Protection Officer"
      attestationThirdSubtitle="Information Security Governance Committee (ISGC)"
      relatedLinks={[
        { label: 'Network Use Policy', to: '/network-use-policy' },
        { label: 'AI Use & Safety Policy', to: '/ai-policy' },
        { label: 'Privacy & NDPA Notice', to: '/privacy-policy' },
        { label: 'Records & QR Verification', to: '/verification' },
      ]}
    >
      {/* SECTION 1: GOVERNANCE & CIA TRIAD MANDATE */}
      <section
        id="isp-mandate"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-emerald-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#004d2b] to-[#007a45] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-[#fde68a] text-[#003a20] font-extrabold text-xs flex items-center justify-center">
              01
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Information Security Mandate, Scope &amp; Governance
            </h2>
          </div>
          <ShieldCheck className="w-5 h-5 text-[#fde68a] shrink-0" />
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#2d4538] leading-relaxed">
            Information is a sovereign institutional asset of FUATech. This policy establishes a
            risk-based Information Security Management System (ISMS) aligned with{' '}
            <strong>ISO/IEC 27001:2022</strong> and the <strong>Nigeria Data Protection Act (NDPA) 2023</strong>{' '}
            to safeguard all academic, administrative, financial, research, and personal records
            across digital systems (Enterprise EduERP, Hybrid LMS, Microsoft 365, SHA-256
            Certificate Vault) and physical archives.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
            <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1.5">
              <div className="font-extrabold text-[#004d2b] uppercase tracking-wider text-[11px]">
                Confidentiality
              </div>
              <p className="text-[#234333]">
                Ensures sensitive student/staff PII, Senate examination papers, Remita TSA records,
                SERVICOM grievances, and unpublished research IP are accessible strictly to
                authorized, role-verified personnel.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-indigo-50/80 border border-indigo-200 space-y-1.5">
              <div className="font-extrabold text-indigo-900 uppercase tracking-wider text-[11px]">
                Integrity &amp; Non-Repudiation
              </div>
              <p className="text-indigo-950/90">
                Protects examination scores, CGPA computations, admission lists, treasury ledgers,
                and degree certificates against unauthorized alteration via HOD score-locks,
                immutable audit logs, and SHA-256 cryptographic hashing.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-1.5">
              <div className="font-extrabold text-amber-900 uppercase tracking-wider text-[11px]">
                Availability &amp; Resilience
              </div>
              <p className="text-amber-950/90">
                Guarantees reliable, continuous access to EduERP, admissions, E-Library, and
                verification services through redundant hosting, circuit-breaker failover, and
                immutable disaster-recovery backups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 4-TIER DATA CLASSIFICATION MATRIX */}
      <section
        id="isp-classification"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-indigo-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#312e81] via-[#4338ca] to-[#6d28d9] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-indigo-100 text-indigo-950 font-extrabold text-xs flex items-center justify-center">
              02
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              4-Tier Institutional Data Classification &amp; Handling Standard
            </h2>
          </div>
          <Layers className="w-5 h-5 text-indigo-200 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 space-y-4 text-xs">
          <div className="overflow-x-auto rounded-xl border border-indigo-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-indigo-50 text-indigo-950 font-extrabold uppercase text-[10.5px]">
                  <th className="py-2.5 px-4">Classification Tier</th>
                  <th className="py-2.5 px-4">Representative Institutional Assets</th>
                  <th className="py-2.5 px-4">Mandatory Storage &amp; Handling Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-100">
                <tr className="bg-rose-50/40">
                  <td className="py-2.5 px-4 font-extrabold text-rose-800 whitespace-nowrap">
                    Tier 1 • Restricted
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Student/staff PII (NIN, BVN, medical/counseling files), unreleased Senate exam
                    questions, Remita TSA API keys, SERVICOM whistle-blower logs, unpublished
                    patents, Council minutes.
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-rose-800">
                    AES-256 at rest, TLS 1.3 in transit, MFA + RBAC, immutable audit trail. Never
                    stored on unencrypted USB drives, personal cloud, or public AI tools.
                  </td>
                </tr>
                <tr className="bg-amber-50/40">
                  <td className="py-2.5 px-4 font-extrabold text-amber-900 whitespace-nowrap">
                    Tier 2 • Internal
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Internal administrative memos, draft Senate papers, de-identified research
                    datasets, departmental timetables, vendor procurement evaluations.
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-amber-900">
                    Restricted to verified <code>@fuatech.edu.ng</code> Microsoft 365 SharePoint /
                    OneDrive or EduERP workspaces with role-based permissions.
                  </td>
                </tr>
                <tr className="bg-sky-50/40">
                  <td className="py-2.5 px-4 font-extrabold text-sky-900 whitespace-nowrap">
                    Tier 3 • Controlled Partner
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    JAMB CAPS admission uploads, NUC accreditation dossiers, TETFund grant reports,
                    NYSC mobilization rolls, WES/embassy iTranscript dispatches.
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-sky-900">
                    Encrypted API or signed PDF dispatch only; governed by NDPA 2023 Data
                    Processing Agreements (DPAs) and statutory authority.
                  </td>
                </tr>
                <tr className="bg-emerald-50/40">
                  <td className="py-2.5 px-4 font-extrabold text-emerald-800 whitespace-nowrap">
                    Tier 4 • Public
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Published website bulletins, NUC CCMAS programme catalogues, open courseware,
                    public QR verification lookups, approved press releases.
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-emerald-800">
                    Approved for unrestricted publication via official CMS Studio with integrity
                    checks and version control.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 3: IDENTITY, ACCESS CONTROL & 5-TIER RBAC */}
      <section
        id="isp-access"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-teal-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#0f766e] via-[#047857] to-[#006B3C] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-teal-100 text-teal-950 font-extrabold text-xs flex items-center justify-center">
              03
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Identity Management, Least Privilege &amp; 5-Tier EduERP RBAC
            </h2>
          </div>
          <KeyRound className="w-5 h-5 text-teal-100 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1.5">
            <div className="font-extrabold text-teal-950 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-teal-700" />
              <span>Strict Separation of Duties</span>
            </div>
            <p className="text-teal-950/90">
              Enterprise EduERP enforces 5-tier Role-Based Access Control (Student, Bursary,
              Academic Registry, Vice-Chancellor, Tier-0 System Architect). No single user may both
              initiate and approve high-risk financial or grade-modification workflows.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
            <div className="font-extrabold text-[#004d2b] flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#006B3C]" />
              <span>MFA &amp; Strong Authentication</span>
            </div>
            <p className="text-[#234333]">
              Phishing-resistant Multi-Factor Authentication (Microsoft Authenticator / FIDO2) is
              mandatory for all staff, HODs, Deans, Bursary officers, Registry personnel, and
              privileged administrators. Minimum 12-character passphrases are enforced with zero
              credential sharing.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-cyan-50/70 border border-cyan-200 space-y-1.5">
            <div className="font-extrabold text-cyan-950 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-cyan-700" />
              <span>Access Reviews &amp; Revocation</span>
            </div>
            <p className="text-cyan-950/90">
              Privileged accounts undergo quarterly access recertification by DICT and the
              Registrar. Upon staff resignation, redeployment, or disciplinary suspension, logical
              access is revoked within 4 hours (immediate for involuntary separation).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: CRYPTOGRAPHY, VULNERABILITY MANAGEMENT & VENDORS */}
      <section
        id="isp-crypto"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-amber-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#92400e] via-[#b45309] to-[#C8962A] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-white text-amber-900 font-extrabold text-xs flex items-center justify-center">
              04
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Cryptographic Standards, Patching SLAs &amp; Third-Party Security
            </h2>
          </div>
          <Database className="w-5 h-5 text-amber-100 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="p-4 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] space-y-2">
            <strong className="text-[#004d2b] block">
              Encryption &amp; Cryptographic Credential Integrity
            </strong>
            <ul className="space-y-1.5 text-[#334155] list-disc pl-4">
              <li>
                All web portals (<code>fuatech.edu.ng</code>, <code>eportal.fuatech.edu.ng</code>)
                enforce <strong>HTTPS / TLS 1.3</strong> with HSTS and strict security headers.
              </li>
              <li>
                Databases, backups, and staff laptops employ <strong>AES-256</strong> full-volume
                encryption with centralized key management.
              </li>
              <li>
                Official degree certificates, statements of result, and iTranscripts are sealed
                with <strong>SHA-256 cryptographic hashes</strong> and scannable 2D QR verification
                tokens.
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] space-y-2">
            <strong className="text-[#004d2b] block">
              Vulnerability Patching SLAs &amp; Vendor Governance
            </strong>
            <ul className="space-y-1.5 text-[#334155] list-disc pl-4">
              <li>
                <strong>Remediation SLAs:</strong> Critical CVEs patched within{' '}
                <strong>72 hours</strong>; High within <strong>7 days</strong>; Medium within{' '}
                <strong>30 days</strong>. Annual independent penetration tests are conducted on
                EduERP and public web infrastructure.
              </li>
              <li>
                <strong>Third-Party &amp; Cloud Processors:</strong> Every external vendor (payment
                gateways, cloud hosts, SaaS providers) must execute an NDPA 2023 Data Processing
                Agreement (DPA) and demonstrate ISO 27001 or SOC 2 Type II compliance.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 5 & 6 SIDE-BY-SIDE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:gap-4">
        {/* SECTION 5: BUSINESS CONTINUITY & DISASTER RECOVERY */}
        <section
          id="isp-bcp"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-sky-200 shadow-md print:shadow-none overflow-hidden flex flex-col"
        >
          <div className="bg-gradient-to-r from-[#0369a1] to-[#0e7490] text-white px-5 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-sky-100 text-sky-950 font-extrabold text-xs flex items-center justify-center">
                05
              </span>
              <h2 className="font-editorial text-lg font-bold">Business Continuity &amp; Backups</h2>
            </div>
            <ServerCrash className="w-5 h-5 text-sky-100 shrink-0" />
          </div>
          <div className="p-5 space-y-3 text-xs text-[#334155] leading-relaxed flex-1">
            <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200">
              <strong className="text-sky-950 block mb-1">
                3-2-1-1-0 Immutable Backup Rule
              </strong>
              Academic records, EduERP databases, and Registry vaults maintain at least 3 copies
              across 2 media types, 1 geographically off-site replica, and 1 air-gapped immutable
              backup—verified with automated zero-error restore checks.
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <strong className="text-[#004d2b] flex items-center gap-1.5 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#006B3C]" />
                <span>Recovery Targets &amp; Annual Drills</span>
              </strong>
              Tier-1 systems (EduERP, Admissions, Verification) target an{' '}
              <strong>RPO ≤ 1 hour</strong> and <strong>RTO ≤ 4 hours</strong>, validated through
              bi-annual disaster-recovery simulation drills overseen by DICT and Internal Audit.
            </div>
          </div>
        </section>

        {/* SECTION 6: INCIDENT RESPONSE & 72-HOUR NDPA NOTIFICATION */}
        <section
          id="isp-incident"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-rose-200 shadow-md print:shadow-none overflow-hidden flex flex-col"
        >
          <div className="bg-gradient-to-r from-[#9f1239] to-[#be123c] text-white px-5 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-rose-100 text-rose-950 font-extrabold text-xs flex items-center justify-center">
                06
              </span>
              <h2 className="font-editorial text-lg font-bold">Incident Response &amp; Breach Law</h2>
            </div>
            <FileWarning className="w-5 h-5 text-rose-100 shrink-0" />
          </div>
          <div className="p-5 space-y-3 text-xs text-[#334155] leading-relaxed flex-1">
            <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200">
              <strong className="text-rose-950 block mb-1">
                FUATech CSIRT &amp; 2-Hour Internal Escalation
              </strong>
              Any suspected ransomware, credential compromise, unauthorized data export, or lost
              encrypted device must be reported within <strong>2 hours</strong> to{' '}
              <strong>security@fuatech.edu.ng</strong> / <strong>ict@fuatech.edu.ng</strong>.
              FUATech CSIRT executes the NIST 6-stage lifecycle (Prepare → Detect → Contain →
              Eradicate → Recover → Post-Incident Review).
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF6EA] border border-[#E5D3A3]">
              <strong className="text-[#004d2b] flex items-center gap-1.5 mb-1">
                <Scale className="w-3.5 h-3.5 text-[#C8962A]" />
                <span>Statutory 72-Hour NDPC Breach Notification</span>
              </strong>
              Where a personal-data breach poses a risk to rights and freedoms, the University Data
              Protection Officer (DPO) shall notify the{' '}
              <strong>Nigeria Data Protection Commission (NDPC)</strong> within{' '}
              <strong>72 hours</strong> of awareness and inform affected data subjects without undue
              delay per Section 40 of NDPA 2023.
            </div>
          </div>
        </section>
      </div>
    </InstitutionalPolicyShell>
  );
};

export default InformationSecurityPolicyPage;
