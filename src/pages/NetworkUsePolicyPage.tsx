import React from 'react';
import {
  Wifi,
  Network,
  ShieldAlert,
  Activity,
  Lock,
  Radio,
  Server,
  Ban,
  Eye,
  Scale,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { InstitutionalPolicyShell } from '../components/InstitutionalPolicyShell';

export const NetworkUsePolicyPage: React.FC = () => {
  return (
    <InstitutionalPolicyShell
      titleLeading="Institutional"
      titleHighlight="Network Use"
      titleTrailing="Policy"
      badgeText="Official University Senate & DICT Governance Policy"
      subtitle="Federal University of Agriculture and Technology (FUATech), Obio Akpa, Akwa Ibom State — Governing Campus Fiber Backbone, Wireless Networks (FUATech-Secure & eduroam), NgREN Research Connectivity, IoT Agri-Sensor Telemetry & Remote VPN Access."
      meta={{
        policyRef: 'FUAT/SEN/POL/NET/2026/02',
        edition: 'v1.0 • 2026/2027',
        authority: 'University Senate',
        custodian: 'Directorate of ICT (DICT)',
        effectiveDate: '2026/2027 Session',
        reviewCycle: 'Annual (DICT & Senate)',
        canonicalPath: '/network-use-policy',
      }}
      alignedWith={[
        'Cybercrimes Act 2015 (Amended 2024)',
        'NDPA 2023 (Nigeria)',
        'NgREN Acceptable Use Policy',
        'NITDA Cybersecurity Framework',
        'NCC Telecoms Guidelines',
        'IEEE 802.1X & eduroam',
      ]}
      anchors={[
        { href: '#net-scope', label: '1. Scope & Architecture' },
        { href: '#net-vlans', label: '2. Access & VLAN Matrix' },
        { href: '#net-qos', label: '3. Bandwidth & Fair Use' },
        { href: '#net-prohibited', label: '4. Prohibited Conduct' },
        { href: '#net-remote', label: '5. VPN & BYOD' },
        { href: '#net-enforcement', label: '6. Monitoring & Sanctions' },
      ]}
      mastheadGradient="bg-gradient-to-br from-[#003a20] via-[#005b33] to-[#0c4a6e]"
      HeaderIcon={Wifi}
      attestationThirdTitle="Directorate of ICT (DICT)"
      attestationThirdSubtitle="Network Operations Centre (NOC) & Infrastructure"
      relatedLinks={[
        { label: 'Information Security Policy', to: '/information-security-policy' },
        { label: 'Computer Use Policy', to: '/computer-use-policy' },
        { label: 'DICT — ICT Directorate', to: '/dict' },
        { label: 'Enterprise EduERP Portal', to: '/student-portal' },
      ]}
    >
      {/* SECTION 1: PURPOSE, SCOPE & CAMPUS NETWORK ARCHITECTURE */}
      <section
        id="net-scope"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-emerald-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#004d2b] to-[#007a45] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-[#fde68a] text-[#003a20] font-extrabold text-xs flex items-center justify-center">
              01
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Purpose, Scope &amp; Campus Network Architecture
            </h2>
          </div>
          <Network className="w-5 h-5 text-[#fde68a] shrink-0" />
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#2d4538] leading-relaxed">
            This policy establishes the mandatory operational, security, and acceptable-use
            standards governing all wired, wireless, optical-fiber, and remote-access network
            infrastructure owned, leased, or administered by the{' '}
            <strong>Federal University of Agriculture and Technology (FUATech), Obio Akpa</strong>.
            It applies universally to all students, academic and non-teaching staff, principal
            officers, visiting scholars, contractors, campus residents, and guests connecting any
            device to the university network.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
            <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1.5">
              <div className="font-extrabold text-[#004d2b] uppercase tracking-wider text-[11px]">
                Campus Backbone &amp; Wi-Fi
              </div>
              <p className="text-[#234333]">
                Encompasses the redundant campus fiber ring connecting the Senate Building,
                Administrative Complex, all 7 Academic Faculties, E-Library, CBT Centres, Student
                Hostels, and <strong>FUATech-Secure / eduroam</strong> wireless zones.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-teal-50/80 border border-teal-200 space-y-1.5">
              <div className="font-extrabold text-teal-900 uppercase tracking-wider text-[11px]">
                Research &amp; NgREN Interconnect
              </div>
              <p className="text-teal-950/90">
                Governs high-throughput academic peering via the{' '}
                <strong>Nigerian Research and Education Network (NgREN)</strong>, enabling global
                scientific collaboration for CRAFT, CRAIR, CBSER, and all 7 specialized research
                centres.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50/80 border border-sky-200 space-y-1.5">
              <div className="font-extrabold text-sky-900 uppercase tracking-wider text-[11px]">
                Agri-Tech IoT &amp; Field Telemetry
              </div>
              <p className="text-sky-950/90">
                Regulates dedicated LoRaWAN, soil-sensor, automated irrigation, greenhouse
                telemetry, and robotics sub-networks operated across FUATech Teaching &amp;
                Research Farms and FENG laboratories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: NETWORK ACCESS, AUTHENTICATION & SEGMENTATION MATRIX */}
      <section
        id="net-vlans"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-cyan-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#0e7490] via-[#0f766e] to-[#047857] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-cyan-100 text-cyan-950 font-extrabold text-xs flex items-center justify-center">
              02
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Network Segmentation, Authentication &amp; Access Matrix
            </h2>
          </div>
          <Server className="w-5 h-5 text-cyan-100 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 space-y-4 text-xs">
          <p className="text-[#344e41] leading-relaxed">
            To enforce zero-trust isolation and protect critical institutional platforms such as{' '}
            <strong>Enterprise EduERP</strong> and <strong>Remita TSA Bursary</strong> gateways,
            the Directorate of ICT (DICT) enforces strict Virtual Local Area Network (VLAN)
            segmentation across five trust zones:
          </p>

          <div className="overflow-x-auto rounded-xl border border-cyan-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-cyan-50 text-cyan-950 font-extrabold uppercase text-[10.5px]">
                  <th className="py-2.5 px-4">Network Zone / SSID</th>
                  <th className="py-2.5 px-4">Authorized Users</th>
                  <th className="py-2.5 px-4">Authentication Standard</th>
                  <th className="py-2.5 px-4">Access Scope &amp; Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyan-100">
                <tr className="bg-rose-50/40">
                  <td className="py-2.5 px-4 font-extrabold text-rose-900 whitespace-nowrap">
                    Zone 1 • Core Admin &amp; Treasury VLAN
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Bursary, Registry, Senate Secretariat, DICT NOC
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-rose-800">
                    IEEE 802.1X + MFA + MAC Binding
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Isolated access to EduERP admin nodes, Remita TSA, and Payroll; zero lateral
                    bridging to public Wi-Fi.
                  </td>
                </tr>
                <tr className="bg-emerald-50/40">
                  <td className="py-2.5 px-4 font-extrabold text-emerald-900 whitespace-nowrap">
                    Zone 2 • Academic &amp; Research VLAN
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Faculty Staff, Research Centres, E-Library, CBT Labs
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-emerald-800">
                    WPA3-Enterprise (@fuatech.edu.ng)
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Priority routing to NgREN, AGORA/ScienceDirect proxies, Hybrid LMS, and
                    licensed lab servers.
                  </td>
                </tr>
                <tr className="bg-sky-50/40">
                  <td className="py-2.5 px-4 font-extrabold text-sky-900 whitespace-nowrap">
                    Zone 3 • FUATech-Secure / eduroam
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Matriculated Students &amp; Visiting eduroam Scholars
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-sky-800">
                    802.1X RADIUS (@student.fuatech.edu.ng)
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Campus-wide &amp; hostel connectivity with client isolation, DNS filtering, and
                    academic QoS priority.
                  </td>
                </tr>
                <tr className="bg-amber-50/40">
                  <td className="py-2.5 px-4 font-extrabold text-amber-900 whitespace-nowrap">
                    Zone 4 • Agri-IoT &amp; Lab Instrumentation
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    CRAIR/CRAFT/FENG Sensors, CCTV &amp; Access Control
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-amber-900">
                    DICT Device Registry &amp; Certificate Auth
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Non-routable internal telemetry VLAN; outbound internet blocked except to
                    whitelisted research collectors.
                  </td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="py-2.5 px-4 font-extrabold text-slate-800 whitespace-nowrap">
                    Zone 5 • FUATech-Guest
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Conference Delegates, NUC Panels &amp; Official Visitors
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-slate-700">
                    Captive Portal Time-Bound Voucher
                  </td>
                  <td className="py-2.5 px-4 text-[#1e293b]">
                    Internet-only sandboxed access; strictly blocked from all internal university
                    subnets and servers.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 3: BANDWIDTH MANAGEMENT & FAIR-USE QoS */}
      <section
        id="net-qos"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-amber-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#92400e] via-[#b45309] to-[#C8962A] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-white text-amber-900 font-extrabold text-xs flex items-center justify-center">
              03
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Acceptable Use, Bandwidth Prioritization &amp; Fair-Use QoS
            </h2>
          </div>
          <Activity className="w-5 h-5 text-amber-100 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <div className="inline-flex items-center gap-1.5 font-extrabold text-[#004d2b]">
              <CheckCircle2 className="w-4 h-4 text-[#006B3C]" />
              <span>Mission-Critical &amp; Academic Priority Traffic</span>
            </div>
            <ul className="space-y-1.5 text-[#234333] list-disc pl-4">
              <li>
                <strong>Tier-A Guaranteed Bandwidth:</strong> Enterprise EduERP, CBT examination
                servers, Remita TSA payment relays, Hybrid LMS, Obio-AI, and Microsoft 365 Teams
                lectures.
              </li>
              <li>
                <strong>Tier-B Research &amp; Library Traffic:</strong> E-Library journal databases
                (AGORA, IEEE, ScienceDirect), NgREN data transfers, and approved cloud research
                repositories.
              </li>
              <li>
                <strong>Examination Window Lockdown:</strong> During scheduled CBT and semester
                examinations, DICT may temporarily enforce strict traffic shaping across campus
                zones to guarantee zero-latency exam delivery.
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
            <div className="inline-flex items-center gap-1.5 font-extrabold text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              <span>Peak-Hour Fair Usage &amp; Non-Academic Traffic Shaping</span>
            </div>
            <ul className="space-y-1.5 text-amber-950/90 list-disc pl-4">
              <li>
                <strong>Peak Academic Hours (08:00–17:00 WAT):</strong> High-bandwidth entertainment
                streaming, online gaming, and bulk non-academic downloads are dynamically rate-limited
                to preserve classroom and administrative responsiveness.
              </li>
              <li>
                <strong>Peer-to-Peer (P2P) &amp; Torrents:</strong> Unapproved BitTorrent and P2P
                file-sharing protocols are blocked across all campus subnets to prevent congestion
                and copyright liability.
              </li>
              <li>
                <strong>High-Volume Research Transfers:</strong> Researchers requiring sustained
                multi-gigabyte transfers for genomic or satellite-imagery datasets should request a
                scheduled NgREN high-throughput window via <code>noc@fuatech.edu.ng</code>.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 4: STRICTLY PROHIBITED NETWORK ACTIVITIES */}
      <section
        id="net-prohibited"
        className="break-inside-avoid rounded-2xl bg-white border-2 border-rose-200 shadow-md print:shadow-none overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#9f1239] via-[#be123c] to-[#e11d48] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-rose-100 text-rose-950 font-extrabold text-xs flex items-center justify-center">
              04
            </span>
            <h2 className="font-editorial text-lg sm:text-xl font-bold">
              Strictly Prohibited Network Activities
            </h2>
          </div>
          <Ban className="w-5 h-5 text-rose-100 shrink-0" />
        </div>

        <div className="p-5 sm:p-6 space-y-3 text-xs leading-relaxed">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              {
                title: 'Rogue Infrastructure & Unauthorized Bridging',
                body: 'Connecting personal Wi-Fi routers, wireless access points, unmanaged switches, DHCP servers, or mobile hotspot bridges to campus Ethernet wall jacks is strictly forbidden and triggers automatic port shutdown.',
              },
              {
                title: 'Network Reconnaissance, Sniffing & Spoofing',
                body: 'ARP spoofing, DNS poisoning, packet sniffing, MAC address cloning, port scanning, or vulnerability probing of any FUATech or external host is prohibited—except inside isolated FCMP Cybersecurity sandbox labs with written DICT authorization.',
              },
              {
                title: 'Denial-of-Service & Malware Distribution',
                body: 'Launching DDoS/DoS floods, operating botnets, hosting command-and-control nodes, or intentionally transmitting ransomware, worms, or exploit kits across campus or NgREN links.',
              },
              {
                title: 'Security Control Bypass & Commercial Exploitation',
                body: 'Circumventing campus firewalls, NAC authentication, or DNS security filters via unauthorized VPN tunnels/proxies, operating cryptocurrency mining rigs, or reselling/sharing university internet bandwidth.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-xl bg-rose-50/60 border border-rose-200 space-y-1"
              >
                <div className="font-extrabold text-rose-900 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span>{item.title}</span>
                </div>
                <p className="text-rose-950/90">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 & 6 SIDE-BY-SIDE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:gap-4">
        {/* SECTION 5: REMOTE ACCESS, VPN & BYOD */}
        <section
          id="net-remote"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-indigo-200 shadow-md print:shadow-none overflow-hidden flex flex-col"
        >
          <div className="bg-gradient-to-r from-[#312e81] to-[#4338ca] text-white px-5 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-indigo-100 text-indigo-950 font-extrabold text-xs flex items-center justify-center">
                05
              </span>
              <h2 className="font-editorial text-lg font-bold">Remote Access, VPN &amp; BYOD</h2>
            </div>
            <Lock className="w-5 h-5 text-indigo-200 shrink-0" />
          </div>
          <div className="p-5 space-y-3 text-xs text-[#334155] leading-relaxed flex-1">
            <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200">
              <strong className="text-indigo-950 block mb-1">
                Zero-Trust Institutional VPN
              </strong>
              Off-campus administrative access to internal EduERP servers, Bursary ledgers, or
              research clusters is permitted strictly through the DICT-managed encrypted VPN with
              mandatory Multi-Factor Authentication (MFA). Split-tunneling is disabled for Tier-1
              administrative roles.
            </div>
            <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200">
              <strong className="text-sky-950 block mb-1">
                Bring Your Own Device (BYOD) Hygiene
              </strong>
              Personal laptops, tablets, and smartphones connecting to <code>FUATech-Secure</code>{' '}
              must run vendor-supported operating systems with active security patches and
              antivirus protection. Devices exhibiting malware beacons or abnormal traffic spikes
              are automatically quarantined by DICT NOC until remediated.
            </div>
          </div>
        </section>

        {/* SECTION 6: MONITORING, PRIVACY & ENFORCEMENT */}
        <section
          id="net-enforcement"
          className="break-inside-avoid rounded-2xl bg-white border-2 border-[#C8962A]/60 shadow-md print:shadow-none overflow-hidden flex flex-col"
        >
          <div className="bg-gradient-to-r from-[#004d2b] via-[#1b5e20] to-[#9a701c] text-white px-5 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-[#fde68a] text-[#003a20] font-extrabold text-xs flex items-center justify-center">
                06
              </span>
              <h2 className="font-editorial text-lg font-bold">Monitoring, Privacy &amp; Sanctions</h2>
            </div>
            <Scale className="w-5 h-5 text-[#fde68a] shrink-0" />
          </div>
          <div className="p-5 space-y-3 text-xs text-[#2B4336] leading-relaxed flex-1">
            <div className="p-3.5 rounded-xl bg-[#FAF6EA] border border-[#E5D3A3]">
              <strong className="text-[#004d2b] flex items-center gap-1.5 mb-1">
                <Eye className="w-3.5 h-3.5 text-[#C8962A]" />
                <span>Automated Security Telemetry &amp; NDPA Privacy</span>
              </strong>
              DICT operates automated NetFlow, IDS/IPS, and firewall logging strictly for uptime,
              capacity planning, and threat containment. Deep content inspection of individual user
              communications is prohibited without formal written authorization from the
              Vice-Chancellor, Registrar, and Legal Unit in compliance with NDPA 2023.
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <strong className="text-[#004d2b] flex items-center gap-1.5 mb-1">
                <Radio className="w-3.5 h-3.5 text-[#006B3C]" />
                <span>Incident Reporting &amp; Graduated Sanctions</span>
              </strong>
              Report suspicious network activity or outages immediately to{' '}
              <strong>noc@fuatech.edu.ng</strong> or <strong>ict@fuatech.edu.ng</strong>.
              Violations attract immediate network isolation, formal referral to the Student or
              Staff Disciplinary Committee, and—where statutory offences occur—referral under the
              Cybercrimes (Prohibition, Prevention, etc.) Act 2015 (as amended 2024).
            </div>
          </div>
        </section>
      </div>
    </InstitutionalPolicyShell>
  );
};

export default NetworkUsePolicyPage;
