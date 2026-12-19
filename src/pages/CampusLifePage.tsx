import React, { useState } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import {
  MapPin,
  Home,
  Sprout,
  Laptop,
  HeartPulse,
  ShieldCheck,
  Bus,
  BookOpen,
  Wifi,
  Sun,
  Clock,
  Phone,
  ArrowRight,
  Compass,
  Trophy,
  Building2,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';

interface CampusZone {
  id: string;
  code: string;
  name: string;
  category: 'Academic' | 'Residence' | 'Research' | 'Services';
  x: number;
  y: number;
  color: string;
  hours: string;
  summary: string;
  highlights: string[];
  linkTo?: string;
  linkLabel?: string;
}

const CAMPUS_ZONES: CampusZone[] = [
  {
    id: 'senate',
    code: 'Z1',
    name: 'Senate & Administrative Complex',
    category: 'Academic',
    x: 48,
    y: 26,
    color: '#004d2b',
    hours: 'Mon – Fri • 8:00 AM – 4:00 PM',
    summary: 'Houses the Vice-Chancellor’s Office, Office of the Registrar, Bursary, Academic Planning, and Senate Chambers.',
    highlights: ['Office of the Vice-Chancellor', 'Academic Registry & Admissions Desk', 'Bursary & Remita TSA Verification Unit'],
    linkTo: '/people',
    linkLabel: 'View Principal Officers',
  },
  {
    id: 'dict',
    code: 'Z2',
    name: 'DICT Data Centre & Biometric CBT Complex',
    category: 'Academic',
    x: 72,
    y: 34,
    color: '#0f766e',
    hours: 'Mon – Sat • 7:30 AM – 6:00 PM',
    summary: 'Digital nervous system of FUATech hosting the 500-seat CBT Examination Hall, campus fiber core, and Microsoft 365 helpdesk.',
    highlights: ['Biometric CBT Examination Halls', 'Campus Fiber & Wi-Fi NOC', 'Student M365 & EduERP Support Desk'],
    linkTo: '/dict',
    linkLabel: 'Explore DICT',
  },
  {
    id: 'library',
    code: 'Z3',
    name: 'University E-Library & Learning Commons',
    category: 'Academic',
    x: 52,
    y: 52,
    color: '#1d4ed8',
    hours: 'Mon – Sat • 8:00 AM – 9:00 PM',
    summary: 'Hybrid physical and digital research commons with quiet study pods, Open Access discovery terminals, and 100L Study Guide hubs.',
    highlights: ['AGORA, IEEE, ScienceDirect & OpenAlex Access', '24/7 Solar-Backed Reading Pods', 'Group Innovation & Seminar Rooms'],
    linkTo: '/e-library',
    linkLabel: 'Open E-Library',
  },
  {
    id: 'farms',
    code: 'Z4',
    name: 'Smart-Agri Demonstration Farms & CRAFT Labs',
    category: 'Research',
    x: 22,
    y: 44,
    color: '#15803d',
    hours: 'Mon – Sat • 6:30 AM – 5:30 PM',
    summary: 'Living agricultural technology laboratory featuring solar drip-fertigation greenhouses, precision soil sensors, and drone telemetry plots.',
    highlights: ['Climate-Smart Hydroponic Greenhouses', 'IoT Soil & Crop AI Field Trials', 'Post-Harvest Food Processing Pilot Plant'],
    linkTo: '/research',
    linkLabel: 'Explore 7 Research Centres',
  },
  {
    id: 'hostels',
    code: 'Z5',
    name: 'Student Residential Village (Obong Attah Hall)',
    category: 'Residence',
    x: 76,
    y: 68,
    color: '#C8962A',
    hours: '24/7 Secure Access • Curfew & Warden Desk',
    summary: 'Purpose-built male and female halls of residence with clean water, solar inverter backup, study lounges, and high-speed campus Wi-Fi.',
    highlights: ['4-Bed & 2-Bed Ventilated Study Rooms', '24/7 Security Wardens & CCTV Perimeter', 'Dedicated Laundry, Reading & Common Lounges'],
    linkTo: '/student-portal',
    linkLabel: 'Apply via EduERP',
  },
  {
    id: 'health',
    code: 'Z6',
    name: 'University Medical & Wellness Centre',
    category: 'Services',
    x: 34,
    y: 72,
    color: '#be123c',
    hours: '24/7 Emergency & Outpatient Clinic',
    summary: 'NHIA/TISHIP-accredited campus medical centre offering primary care, laboratory diagnostics, counselling, and emergency ambulance dispatch.',
    highlights: ['24/7 Emergency Stabilization & Ambulance', 'TISHIP Student Health Coverage', 'Mental Health & Student Counselling Desk'],
    linkTo: '/contact',
    linkLabel: 'Emergency Contacts',
  },
  {
    id: 'sports',
    code: 'Z7',
    name: 'Sports Complex & Student Recreation Arena',
    category: 'Services',
    x: 56,
    y: 80,
    color: '#7c3aed',
    hours: 'Daily • 6:00 AM – 7:00 PM',
    summary: 'Multi-sport pitch, athletics track, basketball and volleyball courts hosting the Vice-Chancellor’s Cup and NUGA training.',
    highlights: ['FIFA-Standard Grass Football Pitch', 'Volleyball, Basketball & Table Tennis Courts', 'Student Clubs & Entrepreneurship Pavilion'],
    linkTo: '/sports',
    linkLabel: 'View Sports & Clubs',
  },
  {
    id: 'gate',
    code: 'Z8',
    name: 'Main Gate, Visitor Centre & Transport Hub',
    category: 'Services',
    x: 18,
    y: 78,
    color: '#334155',
    hours: '24/7 Access Control & Campus Shuttle',
    summary: 'Primary campus entrance off Obio Akpa – Abak Road with visitor accreditation, electric shuttle stand, and security command post.',
    highlights: ['Electronic Gate & Visitor Accreditation', 'Campus Shuttle to Uyo & Abak Routes', '24/7 Security Rapid Response Unit'],
  },
];

const HOSTEL_HALLS = [
  {
    name: 'Obong Attah Hall (Male Residence)',
    capacity: '280 Bed Spaces',
    fee: '₦45,000 / session',
    features: ['4-person study suites', 'Solar backup & borehole water', 'Campus Fiber Wi-Fi', '24/7 Hall Porter'],
    badge: '100L–200L Priority',
  },
  {
    name: 'Ibom Heritage Hall (Female Residence)',
    capacity: '300 Bed Spaces',
    fee: '₦45,000 / session',
    features: ['En-suite & shared blocks', 'Perimeter CCTV & access control', 'Quiet study lounge', 'Dedicated matron & security'],
    badge: '100L–200L Priority',
  },
  {
    name: 'Innovation & Tech Scholars Wing',
    capacity: '120 Bed Spaces',
    fee: '₦60,000 / session',
    features: ['2-person room configuration', '24/7 desk power outlets', 'Proximity to DICT & E-Library', 'High-speed research VLAN'],
    badge: 'Demo Allocation Reference',
  },
];

export const CampusLifePage: React.FC = () => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('senate');
  const [categoryFilter, setCategoryFilter] = useState<'All' | CampusZone['category']>('All');

  const visibleZones =
    categoryFilter === 'All' ? CAMPUS_ZONES : CAMPUS_ZONES.filter((z) => z.category === categoryFilter);
  const activeZone = CAMPUS_ZONES.find((z) => z.id === selectedZoneId) || CAMPUS_ZONES[0];

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Campus Life & Obio Akpa Map' }]}
        badge="Obio Akpa, Oruk Anam LGA • Akwa Ibom State"
        title="Campus Life, Hostels & Interactive Map"
        subtitle="Experience a safe, solar-assisted, fiber-connected agricultural & technology campus designed for focused scholarship, hands-on farm innovation, and vibrant student community."
        actions={
          <>
            <a
              href="#campus-map"
              className="px-5 py-3 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] transition-colors inline-flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Interactive Map</span>
            </a>
            <Link
              to="/sports"
              className="px-4 py-3 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors inline-flex items-center gap-1.5"
            >
              <Trophy className="w-4 h-4 text-[#e8b84b]" />
              <span>Sports &amp; Athletics</span>
            </Link>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Quick Campus Snapshot Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Wifi, label: 'Campus Connectivity', value: 'Fiber + Wi-Fi 6', note: 'DICT-managed NgREN backbone' },
            { icon: Sun, label: 'Clean Power', value: 'Solar Hybrid', note: 'Study halls, labs & hostels' },
            { icon: HeartPulse, label: 'Medical Care', value: '24/7 Clinic', note: 'TISHIP student health coverage' },
            { icon: ShieldCheck, label: 'Campus Security', value: '24/7 Patrol', note: 'Controlled gate & CCTV perimeter' },
          ].map(({ icon: Icon, label, value, note }) => (
            <div key={label} className="p-5 rounded-2xl bg-white border border-[#d9dfd9] space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#e8f5ee] text-[#006B3C] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wide text-[#525e57]">{label}</div>
              <div className="font-editorial text-2xl font-bold text-[#004d2b]">{value}</div>
              <div className="text-xs text-[#525e57]">{note}</div>
            </div>
          ))}
        </div>

        {/* Interactive Obio Akpa Campus Zone Map */}
        <section id="campus-map" className="rounded-3xl bg-white border border-[#d3e0d7] shadow-sm overflow-hidden">
          <div className="px-6 sm:px-8 py-6 border-b border-[#e5ede7] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#f8fbf9]">
            <div>
              <div className="text-xs font-bold text-[#C8962A] inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                <span>Interactive Campus Orientation • Obio Akpa</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b] mt-0.5">
                FUATech Campus Zone Map
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Academic', 'Research', 'Residence', 'Services'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-[#004d2b] text-white'
                      : 'bg-white border border-[#d3e0d7] text-[#47594e] hover:bg-[#e8f5ee]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Stylized Campus Map Canvas */}
            <div className="lg:col-span-7 min-w-0">
              <div className="relative rounded-2xl border border-[#cfe0d5] bg-gradient-to-br from-[#eef7f1] via-[#f6faf4] to-[#faf4e4] overflow-hidden aspect-[16/11] min-h-[290px]">
                {/* Stylized Campus Roads & Green Belts */}
                <svg
                  viewBox="0 0 100 70"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  {/* Green agro-belt */}
                  <ellipse cx="22" cy="30" rx="18" ry="16" fill="#006B3C" fillOpacity="0.08" />
                  <ellipse cx="75" cy="48" rx="16" ry="15" fill="#C8962A" fillOpacity="0.09" />
                  {/* Main spine road */}
                  <path d="M 15 58 Q 35 45, 50 36 T 82 22" fill="none" stroke="#b9cec1" strokeWidth="1.6" strokeDasharray="2 1.2" />
                  <path d="M 50 18 L 54 58" fill="none" stroke="#c8d9ce" strokeWidth="1.2" />
                  <path d="M 20 55 L 78 48" fill="none" stroke="#c8d9ce" strokeWidth="1.1" />
                  {/* Subtle compass label */}
                  <text x="89" y="10" fontSize="3" fill="#47594e" fontWeight="700">N ↑</text>
                  <text x="5" y="66" fontSize="2.5" fill="#525e57">Obio Akpa – Abak Highway</text>
                </svg>

                {/* Interactive Zone Pins */}
                {visibleZones.map((zone) => {
                  const isSelected = activeZone.id === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZoneId(zone.id)}
                      style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                      aria-label={`Inspect ${zone.name}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center cursor-pointer transition-transform ${
                        isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: zone.color }}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full text-white font-mono text-xs font-extrabold flex items-center justify-center shadow-md border-2 ${
                          isSelected ? 'border-[#e8b84b] ring-4 ring-[#C8962A]/35' : 'border-white'
                        }`}
                      >
                        {zone.code}
                      </span>
                      <span
                        className={`mt-1 px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap max-w-[88px] sm:max-w-none truncate shadow-xs ${
                          isSelected
                            ? 'bg-[#004d2b] text-[#e8b84b]'
                            : 'bg-white/95 text-[#004d2b] border border-[#d3e0d7]'
                        }`}
                      >
                        {zone.name.split('(')[0].trim().slice(0, 22)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Zone Quick Selector Strip */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {visibleZones.map((zone) => (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      activeZone.id === zone.id
                        ? 'bg-[#004d2b] text-[#e8b84b]'
                        : 'bg-[#f1f6f3] text-[#3d5246] hover:bg-[#e2efe8]'
                    }`}
                  >
                    {zone.code}: {zone.name.split(' ')[0]} {zone.name.split(' ')[1]}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Zone Detail Card */}
            <div className="lg:col-span-5 min-w-0">
              <div className="p-6 rounded-2xl bg-[#faf8f2] border border-[#e2dac7] space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      style={{ backgroundColor: activeZone.color }}
                      className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white uppercase tracking-wide"
                    >
                      {activeZone.code} • {activeZone.category}
                    </span>
                    <h3 className="font-editorial text-2xl font-bold text-[#004d2b] mt-2 leading-tight">
                      {activeZone.name}
                    </h3>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006B3C] bg-[#e8f5ee] px-3 py-1.5 rounded-xl">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{activeZone.hours}</span>
                </div>

                <p className="text-xs sm:text-sm text-[#47594e] leading-relaxed">{activeZone.summary}</p>

                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-extrabold uppercase tracking-wide text-[#9a701c]">
                    Key Facilities &amp; Services
                  </div>
                  <ul className="space-y-1.5">
                    {activeZone.highlights.map((item) => (
                      <li key={item} className="text-xs text-[#102419] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#006B3C] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeZone.linkTo && (
                  <div className="pt-2">
                    <Link
                      to={activeZone.linkTo}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C] transition-colors"
                    >
                      <span>{activeZone.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#e8b84b]" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Student Accommodation & Hostels */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-[#C8962A]">Student Affairs Directorate (SAD)</div>
              <h2 className="font-editorial text-3xl font-semibold text-[#004d2b]">
                On-Campus Hostels &amp; Residential Life
              </h2>
            </div>
            <Link
              to="/student-portal"
              className="text-xs font-bold text-[#006B3C] hover:underline inline-flex items-center gap-1"
            >
              <span>Reserve Hostel via EduERP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {HOSTEL_HALLS.map((hall) => (
              <div key={hall.name} className="p-6 rounded-2xl bg-white border border-[#d9dfd9] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-xl bg-[#faf3e1] text-[#C8962A] flex items-center justify-center">
                      <Home className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#e8f5ee] text-[#004d2b]">
                      {hall.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl font-bold text-[#004d2b]">{hall.name}</h3>
                    <div className="text-xs text-[#525e57] mt-0.5">{hall.capacity}</div>
                  </div>
                  <div className="font-mono text-base font-extrabold text-[#006B3C]">{hall.fee}</div>
                  <ul className="space-y-1.5 text-xs text-[#47594e]">
                    {hall.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C8962A] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to="/student-portal"
                  className="block w-full text-center py-2.5 rounded-xl border border-[#006B3C]/30 bg-[#f6faf7] text-[#004d2b] text-xs font-bold hover:bg-[#004d2b] hover:text-white transition-colors"
                >
                  Apply for Bed Space
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Directions & Campus Essentials */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#004d2b] text-white space-y-4">
            <div className="inline-flex items-center gap-2 text-[#e8b84b] text-xs font-bold">
              <Bus className="w-4 h-4" />
              <span>Getting to Obio Akpa Campus</span>
            </div>
            <h3 className="font-editorial text-2xl font-semibold">Transport &amp; Regional Access</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-100/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e8b84b] shrink-0 mt-0.5" />
                <span><strong>From Uyo Metropolis:</strong> ~45 mins via Abak – Ekparakwa Highway to Obio Akpa, Oruk Anam LGA.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e8b84b] shrink-0 mt-0.5" />
                <span><strong>From Victor Attah Int’l Airport (QUO):</strong> ~65 mins via Uyo Ring Road &amp; Abak Express corridor.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e8b84b] shrink-0 mt-0.5" />
                <span><strong>From Port Harcourt / Aba:</strong> Direct highway access via Ikot Abasi / Azumini – Abak link road.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-4">
            <div className="inline-flex items-center gap-2 text-[#006B3C] text-xs font-bold">
              <Building2 className="w-4 h-4 text-[#C8962A]" />
              <span>Student Support &amp; Wellbeing</span>
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#004d2b]">Key Campus Services</h3>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#f6faf7] border border-[#dce8e0] space-y-1">
                <div className="font-bold text-[#004d2b] inline-flex items-center gap-1.5">
                  <Sprout className="w-3.5 h-3.5 text-[#006B3C]" /> Agripreneurship Hub
                </div>
                <p className="text-[#525e57]">Student-run farm plots, agribusiness mentorship &amp; seed grants.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#f6faf7] border border-[#dce8e0] space-y-1">
                <div className="font-bold text-[#004d2b] inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#006B3C]" /> E-Library &amp; Makerspace
                </div>
                <p className="text-[#525e57]">Open-access journals, 100L Study Guides &amp; robotics studio.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#f6faf7] border border-[#dce8e0] space-y-1">
                <div className="font-bold text-[#004d2b] inline-flex items-center gap-1.5">
                  <Laptop className="w-3.5 h-3.5 text-[#006B3C]" /> DICT Campus Helpdesk
                </div>
                <p className="text-[#525e57]">Wi-Fi onboarding, @student.fuatech.edu.ng M365 &amp; CBT support.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#faf3e1] border border-[#C8962A]/40 space-y-1">
                <div className="font-bold text-[#004d2b] inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#C8962A]" /> 24/7 Campus Safety
                </div>
                <p className="text-[#525e57]">Direct security &amp; medical dispatch via Student Affairs Desk.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
