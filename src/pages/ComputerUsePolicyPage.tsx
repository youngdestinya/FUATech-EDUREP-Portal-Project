import React from 'react';
import {
  Laptop,
  MonitorCheck,
  Cpu,
  HardDrive,
  Ban,
  ShieldCheck,
  Recycle,
  Scale,
  CheckCircle2,
  AlertTriangle,
  Usb,
  Lock,
} from 'lucide-react';
import { InstitutionalPolicyShell } from '../components/InstitutionalPolicyShell';

export const ComputerUsePolicyPage: React.FC = () => {
  return (
    <InstitutionalPolicyShell
      titleLeading="Institutional"
      titleHighlight="Computer Use"
      titleTrailing="Policy"
      badgeText="Official University Senate & DICT Governance Policy"
      subtitle="Federal University of Agriculture and Technology (FUATech), Obio Akpa, Akwa Ibom State — Governing University Workstations, Staff Laptops, CBT Examination Terminals, Specialized Computing & Engineering Labs, Software Licensing & Endpoint Lifecycle."
      meta={{
        policyRef: 'FUAT/SEN/POL/CUP/2026/04',
        edition: 'v1.0 • 2026/2027',
        authority: 'University Senate',
        custodian: 'Directorate of ICT (DICT)',
        effectiveDate: '2026/2027 Session',
        reviewCycle: 'Annual (DICT & Senate)',
        canonicalPath: '/computer-use-policy',
      }}
      alignedWith={[
        'Copyright Act 2022 (Nigeria)',
        'Cybercrimes Act 2015 (Amended 2024)',
        'NDPA 2023 (Nigeria)',
        'NUC CBT & Digital Lab Standards',
        'NIST SP 800-88 Media Sanitization',
        'COREN Lab Safety Standards',
      ]}
      anchors={[
        { href: '#cup-scope', label: '1. Asset Ownership' },
        { href: '#cup-software', label: '2. Software & Licensing' },
        { href: '#cup-labs', label: '3. Labs & CBT Charter' },
        { href: '#cup-endpoint', label: '4. Endpoint Security' },
        { href: '#cup-prohibited', label: '5. Prohibited Conduct' },
        { href: '#cup-lifecycle', label: '6. E-Waste & Sanctions' },
      ]}
      mastheadGradient="bg-gradient-to-br from-[#003a20] via-[#065f46] to-[#1e3a5f]"
      HeaderIcon={Laptop}
      attestationThirdTitle="Directorate of ICT (DICT)"
      attestationThirdSubtitle="Campus Computing, CBT & Endpoint Asset Management"
      relatedLinks={[
        { label: 'Network Use Policy', to: '/network-use-policy' },
        { label: 'Information Security Policy', to: '/information-security-policy' },
        { label: 'Hybrid LMS Virtual Classroom', to: '/e-learning' },
        { label: 'E-Library Commons', to: '/e-library' },
      ]}
    >
      {/* SECTION 1: PURPOSE, SCOPE & ASSET OWNERSHIP */}
      <section
        id="cup-scope"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-emerald-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#004d2b] to-[#007a45] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-[#fde68a] text-[#003a20] font-extrabold text-xs flex items-center justify-center">
              01
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Purpose, Scope &amp; Institutional Asset Ownership
            </h2>
          </div>
          <MonitorCheck className="w-5 h-5 text-[#fde68a] shrink-0" />
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#2d4538] leading-relaxed">
            This Computer Use Policy defines responsible, lawful, and secure use of all computing
            hardware, peripherals, software, and laboratory terminals owned, leased, or funded
            through grants (including TETFund interventions) by the{' '}
            <strong>Federal University of Agriculture and Technology (FUATech), Obio Akpa</strong>.
            All university-issued desktops, laptops, tablets, CBT terminals, and high-performance
            computing nodes remain sovereign institutional property assigned to users strictly as
            stewards.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
            <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1.5">
              <div className="font-extrabold text-[#004d2b] uppercase tracking-wider text-[11px]">
                Administrative &amp; Faculty Workstations
              </div>
              <p className="text-[#234333]">
                All office PCs, staff laptops, smart-classroom lecterns, printers, and biometric
                terminals issued to Principal Officers, Deans, HODs, Registry, Bursary, and
                Directorates.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-teal-50/80 border border-teal-200 space-y-1.5">
              <div className="font-extrabold text-teal-900 uppercase tracking-wider text-[11px]">
                CBT Centres &amp; Computing Labs
              </div>
              <p className="text-teal-950/90">
                Dedicated Computer-Based Testing (CBT) halls, Faculty of Computing (FCMP)
                programming &amp; cybersecurity labs, FENG CAD/simulation workstations, and
                E-Library research kiosks.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50/80 border border-sky-200 space-y-1.5">
              <div className="font-extrabold text-sky-900 uppercase tracking-wider text-[11px]">
                Limited Incidental Personal Use
              </div>
              <p className="text-sky-950/90">
                Brief, incidental personal use on assigned staff devices is tolerated only if it
                incurs zero cost, does not degrade performance, does not violate any law or policy,
                and never interferes with official duties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: AUTHORIZED SOFTWARE & LICENSING COMPLIANCE */}
      <section
        id="cup-software"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-indigo-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#312e81] via-[#4338ca] to-[#4f46e5] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-indigo-100 text-indigo-950 font-extrabold text-xs flex items-center justify-center">
              02
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Software Installation, Licensing &amp; Intellectual Property Compliance
            </h2>
          </div>
          <Cpu className="w-5 h-5 text-indigo-200 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2">
            <div className="inline-flex items-center gap-1.5 font-extrabold text-indigo-950">
              <CheckCircle2 className="w-4 h-4 text-indigo-700" />
              <span>DICT-Approved Software Catalogue</span>
            </div>
            <p className="text-indigo-950/90">
              FUATech centrally licenses and provisions institutional software including{' '}
              <strong>Microsoft 365 Education</strong>, GIS &amp; precision-agriculture tools,
              engineering CAD suites, statistical packages (R, Python/Anaconda, SPSS), and vetted
              open-source academic tools. Requests for new departmental software must pass DICT
              security and licensing review prior to installation.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200 space-y-2">
            <div className="inline-flex items-center gap-1.5 font-extrabold text-rose-900">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Zero-Tolerance for Pirated or Cracked Software</span>
            </div>
            <p className="text-rose-950/90">
              Installing pirated operating systems, cracked activation tools (KMS activators),
              unlicensed commercial software, or unverified browser extensions violates the{' '}
              <strong>Nigerian Copyright Act 2022</strong> and introduces severe malware risk.
              Standard user accounts operate without local administrator privileges to enforce
              software integrity.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: COMPUTER LABORATORIES, CBT CENTRES & SHARED WORKSTATIONS */}
      <section
        id="cup-labs"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-amber-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#92400e] via-[#b45309] to-[#C8962A] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-white text-amber-900 font-extrabold text-xs flex items-center justify-center">
              03
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Computer Laboratories, CBT Centres &amp; Shared Workstations Charter
            </h2>
          </div>
          <Usb className="w-5 h-5 text-amber-100 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 space-y-4 text-xs">
          <div className="overflow-x-auto rounded-xl border border-amber-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-amber-50 text-amber-950 font-extrabold uppercase text-[10.5px]">
                  <th className="py-2.5 px-4">Control Area</th>
                  <th className="py-2.5 px-4">Mandatory Operational Standard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-100">
                <tr>
                  <td className="py-2.5 px-4 font-extrabold text-[#004d2b] whitespace-nowrap">
                    Session Authentication &amp; Logout
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Users must log in with their own verified Matriculation/Staff credentials and
                    fully sign out before vacating any shared workstation. Automated screen locks
                    engage after <strong>5 minutes</strong> of inactivity.
                  </td>
                </tr>
                <tr className="bg-amber-50/30">
                  <td className="py-2.5 px-4 font-extrabold text-[#004d2b] whitespace-nowrap">
                    CBT Examination Integrity
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    During Post-UTME, GST, and semester CBT exams, terminals run in locked kiosk
                    mode. Attempting to exit the exam shell, attach USB devices, or tamper with
                    network/power cables constitutes examination malpractice.
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-extrabold text-[#004d2b] whitespace-nowrap">
                    Removable Media (USB) Protocol
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    USB flash drives are disabled on Administrative/Bursary/CBT terminals by
                    default. Where permitted in academic labs, media must undergo automated
                    antivirus scanning prior to file access; users should prefer OneDrive Cloud.
                  </td>
                </tr>
                <tr className="bg-amber-50/30">
                  <td className="py-2.5 px-4 font-extrabold text-[#004d2b] whitespace-nowrap">
                    Physical Lab Care &amp; BIOS Protection
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Food, beverages, and open liquids are strictly prohibited in all computer labs
                    and server rooms. Modifying BIOS/UEFI settings, opening chassis panels, or
                    relocating peripherals without DICT authorization is forbidden.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 4: ENDPOINT SECURITY & PHYSICAL SAFEGUARDING */}
      <section
        id="cup-endpoint"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-cyan-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#0e7490] via-[#0f766e] to-[#047857] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-cyan-100 text-cyan-950 font-extrabold text-xs flex items-center justify-center">
              04
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Endpoint Protection, Encryption &amp; Physical Safeguarding
            </h2>
          </div>
          <Lock className="w-5 h-5 text-cyan-100 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="p-4 rounded-xl bg-cyan-50/70 border border-cyan-200 space-y-1.5">
            <div className="font-extrabold text-cyan-950 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-700" />
              <span>Managed EDR &amp; Patching</span>
            </div>
            <p className="text-cyan-950/90">
              All university computers must run DICT-managed Endpoint Detection &amp; Response
              (EDR)/antivirus agents and accept automated OS security updates. Disabling or
              uninstalling security agents is a serious breach.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1.5">
            <div className="font-extrabold text-teal-950 flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 text-teal-700" />
              <span>Full-Disk Encryption</span>
            </div>
            <p className="text-teal-950/90">
              Every university-issued laptop and portable workstation must enable BitLocker or
              FileVault full-disk encryption with recovery keys escrowed securely in FUATech
              Microsoft Intune / DICT asset vault.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
            <div className="font-extrabold text-amber-950 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              <span>4-Hour Loss / Theft Reporting</span>
            </div>
            <p className="text-amber-950/90">
              University laptops must never be left unattended in unlocked offices or vehicles.
              Loss or theft must be reported within <strong>4 hours</strong> to DICT (
              <code>ict@fuatech.edu.ng</code>) and Campus Security to initiate immediate remote
              wipe and credential revocation.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5 & 6 SIDE-BY-SIDE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:gap-4">
        {/* SECTION 5: PROHIBITED COMPUTING CONDUCT */}
        <section
          id="cup-prohibited"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-rose-200 shadow-md print:shadow-none overflow-hidden flex flex-col"
        >
          <div className="bg-gradient-to-r from-[#9f1239] to-[#be123c] text-white px-5 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-rose-100 text-rose-950 font-extrabold text-xs flex items-center justify-center">
                05
              </span>
              <h2 className="font-editorial text-lg font-bold">Prohibited Computing Conduct</h2>
            </div>
            <Ban className="w-5 h-5 text-rose-100 shrink-0" />
          </div>
          <div className="p-5 space-y-2.5 text-xs text-rose-950/90 leading-relaxed flex-1">
            <ul className="space-y-2 list-disc pl-4">
              <li>
                <strong>Credential Sharing &amp; Impersonation:</strong> Allowing another person
                to use your logged-in workstation or EduERP/LMS session.
              </li>
              <li>
                <strong>Unauthorized Tools &amp; Malware:</strong> Installing keyloggers,
                unauthorized remote-access tools (AnyDesk/TeamViewer without DICT ticket),
                cryptominers, or password-cracking utilities.
              </li>
              <li>
                <strong>Tampering &amp; Log Destruction:</strong> Altering system clocks, deleting
                Windows/Linux audit logs, or bypassing kiosk/exam-lockdown controls.
              </li>
              <li>
                <strong>Unlawful or Commercial Misuse:</strong> Storing or displaying offensive,
                defamatory, or illicit material, automated scraping of EduERP, or running private
                commercial businesses on university hardware.
              </li>
            </ul>
          </div>
        </section>

        {/* SECTION 6: ASSET LIFECYCLE, E-WASTE & ACCOUNTABILITY */}
        <section
          id="cup-lifecycle"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-[#C8962A]/60 shadow-md print:shadow-none overflow-hidden flex flex-col"
        >
          <div className="bg-gradient-to-r from-[#004d2b] via-[#1b5e20] to-[#9a701c] text-white px-5 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-[#fde68a] text-[#003a20] font-extrabold text-xs flex items-center justify-center">
                06
              </span>
              <h2 className="font-editorial text-lg font-bold">E-Waste, Sanitization &amp; Sanctions</h2>
            </div>
            <Scale className="w-5 h-5 text-[#fde68a] shrink-0" />
          </div>
          <div className="p-5 space-y-3 text-xs text-[#2B4336] leading-relaxed flex-1">
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <strong className="text-[#004d2b] flex items-center gap-1.5 mb-1">
                <Recycle className="w-3.5 h-3.5 text-[#006B3C]" />
                <span>NIST SP 800-88 Media Sanitization &amp; Green E-Waste</span>
              </strong>
              Before any university computer, hard drive, or SSD is redeployed, auctioned, or
              retired, DICT performs certified cryptographic erasure or physical destruction per{' '}
              <strong>NIST SP 800-88</strong> and disposes of obsolete hardware through accredited
              Nigerian e-waste recyclers.
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF6EA] border border-[#E5D3A3]">
              <strong className="text-[#004d2b] block mb-1">
                Accountability &amp; Disciplinary Action
              </strong>
              Wilful hardware damage, software piracy, or CBT tampering results in immediate
              revocation of computing privileges, financial surcharge for asset restoration, and
              referral to the Senate Student Disciplinary Committee or Staff Disciplinary Panel.
            </div>
          </div>
        </section>
      </div>
    </InstitutionalPolicyShell>
  );
};

export default ComputerUsePolicyPage;
