import React from 'react';
import {
  Mail,
  MailCheck,
  Users,
  Megaphone,
  ShieldAlert,
  Archive,
  Scale,
  CheckCircle2,
  AlertTriangle,
  Lock,
  FileText,
  AtSign,
} from 'lucide-react';
import { InstitutionalPolicyShell } from '../components/InstitutionalPolicyShell';

export const EmailUsePolicyPage: React.FC = () => {
  return (
    <InstitutionalPolicyShell
      titleLeading="University"
      titleHighlight="Email Use"
      titleTrailing="Policy"
      badgeText="Official University Senate & DICT Governance Policy"
      subtitle="Federal University of Agriculture and Technology (FUATech), Obio Akpa, Akwa Ibom State — Governing Official @fuatech.edu.ng Staff & @student.fuatech.edu.ng Student Microsoft 365 Cloud Mailboxes, Anti-Phishing Controls, Broadcast Authority & FOIA/NDPA Retention."
      meta={{
        policyRef: 'FUAT/SEN/POL/EML/2026/05',
        edition: 'v1.0 • 2026/2027',
        authority: 'University Senate',
        custodian: 'DICT & University Registry',
        effectiveDate: '2026/2027 Session',
        reviewCycle: 'Annual (DICT & Registry)',
        canonicalPath: '/email-use-policy',
      }}
      alignedWith={[
        'NITDA .edu.ng / Public Sector Email Policy',
        'NDPA 2023 (Nigeria)',
        'FOIA 2011 (Public Records)',
        'Cybercrimes Act 2015 (Amended 2024)',
        'Microsoft 365 Education Governance',
        'RFC 7208 / 6376 / 7489 (SPF, DKIM, DMARC)',
      ]}
      anchors={[
        { href: '#eml-mandate', label: '1. Official Domain Mandate' },
        { href: '#eml-lifecycle', label: '2. Naming & Lifecycle' },
        { href: '#eml-broadcast', label: '3. Signatures & Broadcasts' },
        { href: '#eml-security', label: '4. Anti-Phishing & MFA' },
        { href: '#eml-retention', label: '5. Privacy & FOIA Retention' },
        { href: '#eml-audit', label: '6. Ownership & Enforcement' },
      ]}
      mastheadGradient="bg-gradient-to-br from-[#003a20] via-[#005b33] to-[#7c2d12]"
      HeaderIcon={Mail}
      attestationThirdTitle="Directorate of ICT (DICT)"
      attestationThirdSubtitle="Microsoft 365 Cloud Identity & Messaging Governance"
      relatedLinks={[
        { label: 'Microsoft 365 Email Portal', to: '/m365' },
        { label: 'Information Security Policy', to: '/information-security-policy' },
        { label: 'Contact & Email Directory', to: '/contact' },
        { label: 'Transparency & FOIA Desk', to: '/transparency' },
      ]}
    >
      {/* SECTION 1: OFFICIAL DOMAIN MANDATE */}
      <section
        id="eml-mandate"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-emerald-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#004d2b] to-[#007a45] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-[#fde68a] text-[#003a20] font-extrabold text-xs flex items-center justify-center">
              01
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Purpose &amp; Official Institutional Domain Mandate
            </h2>
          </div>
          <AtSign className="w-5 h-5 text-[#fde68a] shrink-0" />
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#2d4538] leading-relaxed">
            In alignment with the Federal Government of Nigeria and NITDA directive on official
            institutional messaging, the university-managed Microsoft 365 domains{' '}
            <strong>@fuatech.edu.ng</strong> (Staff, Principal Officers, Faculties, Directorates &amp;
            Official Desks) and <strong>@student.fuatech.edu.ng</strong> (Matriculated Students)
            constitute the <strong>sole official electronic communication channel</strong> of the
            Federal University of Agriculture and Technology (FUATech), Obio Akpa.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
            <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1.5">
              <div className="font-extrabold text-[#004d2b] uppercase tracking-wider text-[11px]">
                No Official Business on Personal Mail
              </div>
              <p className="text-[#234333]">
                Staff and academic officers are prohibited from using personal consumer email
                services (e.g., Gmail, Yahoo, Hotmail) to transmit Senate memos, examination
                scripts, student grades, Remita TSA records, or official external correspondence.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-1.5">
              <div className="font-extrabold text-amber-900 uppercase tracking-wider text-[11px]">
                Duty to Monitor Official Inbox
              </div>
              <p className="text-amber-950/90">
                All staff and students are responsible for checking their official FUATech
                Microsoft 365 mailbox regularly. Statutory notices—including Senate circulars,
                registration deadlines, and disciplinary summons—are deemed duly served once
                delivered to the institutional inbox.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50/80 border border-sky-200 space-y-1.5">
              <div className="font-extrabold text-sky-900 uppercase tracking-wider text-[11px]">
                Unified Cloud Identity (SSO)
              </div>
              <p className="text-sky-950/90">
                Your FUATech email doubles as your verified institutional Single Sign-On identity
                for Microsoft Teams, 1 TB OneDrive, E-Library off-campus proxies,{' '}
                <code>FUATech-Secure</code> Wi-Fi, and verified academic research portals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ACCOUNT PROVISIONING, NAMING & LIFECYCLE MATRIX */}
      <section
        id="eml-lifecycle"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-teal-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#0f766e] via-[#047857] to-[#006B3C] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-teal-100 text-teal-950 font-extrabold text-xs flex items-center justify-center">
              02
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Account Provisioning, Naming Conventions &amp; Lifecycle Matrix
            </h2>
          </div>
          <Users className="w-5 h-5 text-teal-100 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 space-y-4 text-xs">
          <div className="overflow-x-auto rounded-xl border border-teal-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-teal-50 text-teal-950 font-extrabold uppercase text-[10.5px]">
                  <th className="py-2.5 px-4">Account Category</th>
                  <th className="py-2.5 px-4">Standard Naming Format</th>
                  <th className="py-2.5 px-4">Provisioning Trigger</th>
                  <th className="py-2.5 px-4">Separation / Offboarding Lifecycle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-teal-100">
                <tr className="bg-emerald-50/40">
                  <td className="py-2.5 px-4 font-extrabold text-[#004d2b] whitespace-nowrap">
                    Principal Officers &amp; Role Desks
                  </td>
                  <td className="py-2.5 px-4 font-mono text-[11px] text-[#004d2b]">
                    vc@, registrar@, bursar@, ict@, admissions@fuatech.edu.ng
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Council / Senate Appointment
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Role mailbox remains permanently with the office; handed over to incoming
                    incumbent with full institutional archive intact.
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-extrabold text-[#004d2b] whitespace-nowrap">
                    Academic &amp; Non-Teaching Staff
                  </td>
                  <td className="py-2.5 px-4 font-mono text-[11px] text-[#004d2b]">
                    firstname.lastname@fuatech.edu.ng
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Registry Assumption of Duty
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Active during tenure; 90-day grace/out-of-office transition upon voluntary
                    retirement; immediate suspension upon termination.
                  </td>
                </tr>
                <tr className="bg-sky-50/40">
                  <td className="py-2.5 px-4 font-extrabold text-sky-900 whitespace-nowrap">
                    Matriculated Students
                  </td>
                  <td className="py-2.5 px-4 font-mono text-[11px] text-sky-900">
                    firstname.lastname@student.fuatech.edu.ng
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Automated EduERP Matriculation Minting
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Active throughout studentship; transitions to Alumni Directory status 12 months
                    post-convocation.
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-extrabold text-amber-900 whitespace-nowrap">
                    Visiting Scholars &amp; Fellows
                  </td>
                  <td className="py-2.5 px-4 font-mono text-[11px] text-amber-900">
                    v.firstname.lastname@fuatech.edu.ng
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Host Dean / Centre Director Sponsorship
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Time-bound up to 12 months; auto-expires unless formally renewed by sponsoring
                    Dean or Registrar.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 3: COMMUNICATION STANDARDS, SIGNATURES & MASS BROADCASTS */}
      <section
        id="eml-broadcast"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-amber-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#92400e] via-[#b45309] to-[#C8962A] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-white text-amber-900 font-extrabold text-xs flex items-center justify-center">
              03
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Professional Standards, Signatures &amp; Campus Broadcast Governance
            </h2>
          </div>
          <Megaphone className="w-5 h-5 text-amber-100 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="p-4 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] space-y-2">
            <div className="inline-flex items-center gap-1.5 font-extrabold text-[#004d2b]">
              <MailCheck className="w-4 h-4 text-[#006B3C]" />
              <span>Standardized Official Signature &amp; Disclaimer</span>
            </div>
            <p className="text-[#334155]">
              All staff outgoing emails must carry the approved FUATech signature block displaying
              Full Name, Academic/Administrative Title, Department/Directorate, Official Campus
              Address (Obio Akpa, Akwa Ibom State), and the standard NDPA confidentiality
              disclaimer automatically appended by Exchange Online transport rules.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
            <div className="inline-flex items-center gap-1.5 font-extrabold text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              <span>Mass Mailing &amp; Anti-Spam Restrictions</span>
            </div>
            <p className="text-amber-950/90">
              Distribution lists covering <strong>All-Staff</strong> or{' '}
              <strong>All-Students</strong> are moderated and restricted exclusively to the Office
              of the Vice-Chancellor, Registrar, DICT, Student Affairs Division (SAD), and
              Directorate of Information. Unsolicited commercial ads, political campaigning, chain
              letters, and disruptive &ldquo;Reply-All&rdquo; storms are strictly prohibited.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: EMAIL SECURITY, ANTI-PHISHING & AUTHENTICATION */}
      <section
        id="eml-security"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-rose-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#9f1239] via-[#be123c] to-[#e11d48] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-rose-100 text-rose-950 font-extrabold text-xs flex items-center justify-center">
              04
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Email Security, Anti-Phishing &amp; Domain Authentication Controls
            </h2>
          </div>
          <ShieldAlert className="w-5 h-5 text-rose-100 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200 space-y-1.5">
            <div className="font-extrabold text-rose-900 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-rose-600" />
              <span>Mandatory MFA &amp; Zero Auto-Forward</span>
            </div>
            <p className="text-rose-950/90">
              Multi-Factor Authentication is mandatory for all mailboxes. Configuring automatic
              inbox forwarding from <code>@fuatech.edu.ng</code> to external personal email
              accounts (Gmail/Yahoo) is technically blocked to prevent institutional data leakage.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-1.5">
            <div className="font-extrabold text-indigo-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              <span>SPF, DKIM &amp; DMARC Enforcement</span>
            </div>
            <p className="text-indigo-950/90">
              FUATech enforces strict <strong>SPF</strong>, cryptographic <strong>DKIM</strong>{' '}
              signing, and <strong>DMARC (p=reject)</strong> DNS records on{' '}
              <code>fuatech.edu.ng</code> to block external spoofing of the Vice-Chancellor,
              Registrar, or Bursary payment instructions.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1.5">
            <div className="font-extrabold text-amber-900 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-700" />
              <span>Phishing &amp; BEC Vigilance</span>
            </div>
            <p className="text-amber-950/90">
              FUATech DICT will <strong>never</strong> request your password or MFA code by email.
              Verify any urgent payment or Remita RRR change out-of-band and report suspicious
              emails immediately via the Outlook &ldquo;Report Phishing&rdquo; button or{' '}
              <code>security@fuatech.edu.ng</code>.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5 & 6 SIDE-BY-SIDE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:gap-4">
        {/* SECTION 5: PRIVACY, ATTACHMENTS & FOIA RETENTION */}
        <section
          id="eml-retention"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-indigo-200 shadow-md print:shadow-none overflow-hidden flex flex-col"
        >
          <div className="bg-gradient-to-r from-[#312e81] to-[#4338ca] text-white px-5 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-indigo-100 text-indigo-950 font-extrabold text-xs flex items-center justify-center">
                05
              </span>
              <h2 className="font-editorial text-lg font-bold">Attachments, Privacy &amp; Retention</h2>
            </div>
            <Archive className="w-5 h-5 text-indigo-200 shrink-0" />
          </div>
          <div className="p-5 space-y-3 text-xs text-[#334155] leading-relaxed flex-1">
            <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200">
              <strong className="text-indigo-950 flex items-center gap-1.5 mb-1">
                <FileText className="w-3.5 h-3.5 text-indigo-700" />
                <span>Sensitive Attachments &amp; Encryption</span>
              </strong>
              Do not transmit unencrypted Tier-1 Restricted files (exam questions, bulk student
              grade sheets, NIN/payroll schedules) as standard email attachments. Share via
              Microsoft 365 sensitivity-labeled OneDrive links with expiring access or directly
              within Enterprise EduERP.
            </div>
            <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200">
              <strong className="text-sky-950 block mb-1">
                Public Records &amp; FOIA 2011 Compliance
              </strong>
              Official emails sent or received via <code>@fuatech.edu.ng</code> constitute public
              institutional records subject to retention schedules under Nigerian public-record
              statutes, litigation holds, and lawful disclosures under the{' '}
              <strong>Freedom of Information Act (FOIA) 2011</strong>.
            </div>
          </div>
        </section>

        {/* SECTION 6: INSTITUTIONAL OWNERSHIP, AUDIT & ENFORCEMENT */}
        <section
          id="eml-audit"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-[#C8962A]/60 shadow-md print:shadow-none overflow-hidden flex flex-col"
        >
          <div className="bg-gradient-to-r from-[#004d2b] via-[#1b5e20] to-[#9a701c] text-white px-5 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-[#fde68a] text-[#003a20] font-extrabold text-xs flex items-center justify-center">
                06
              </span>
              <h2 className="font-editorial text-lg font-bold">Ownership, Audit &amp; Sanctions</h2>
            </div>
            <Scale className="w-5 h-5 text-[#fde68a] shrink-0" />
          </div>
          <div className="p-5 space-y-3 text-xs text-[#2B4336] leading-relaxed flex-1">
            <div className="p-3.5 rounded-xl bg-[#FAF6EA] border border-[#E5D3A3]">
              <strong className="text-[#004d2b] block mb-1">
                Authorized eDiscovery &amp; Privacy Safeguards
              </strong>
              While all <code>@fuatech.edu.ng</code> mailboxes are institutional property, DICT
              does not routinely inspect user correspondence. Mailbox audit or eDiscovery access is
              executed strictly upon written authorization of the Vice-Chancellor, Registrar, and
              University Legal Unit for security incidents, statutory audits, or business
              continuity.
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <strong className="text-[#004d2b] block mb-1">
                Policy Violations &amp; Progressive Sanctions
              </strong>
              Spoofing, harassment, defamatory broadcasts, credential sharing, or wilful NDPA data
              exposure via university email attracts immediate mailbox suspension and disciplinary
              action under FUATech Staff &amp; Student Regulations and the Cybercrimes Act.
            </div>
          </div>
        </section>
      </div>
    </InstitutionalPolicyShell>
  );
};

export default EmailUsePolicyPage;
