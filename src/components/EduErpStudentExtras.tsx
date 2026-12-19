import React, { useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Bell,
  Calendar,
  Calculator,
  CheckCircle2,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  Printer,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { PORTAL_SITE_ORIGIN } from '../config/siteConfig';

export interface StudentCardIdentity {
  fullName: string;
  matricNo: string;
  email: string;
  programme: string;
  facultyName: string;
  level: string;
  session: string;
  currentGpa?: number;
}

/* ============================================================================
   ITEM 9A: IN-PORTAL NOTIFICATION BELL & INBOX
   ============================================================================ */
interface PortalNotice {
  id: string;
  title: string;
  detail: string;
  time: string;
  category: 'Registry' | 'Bursary' | 'LMS' | 'Senate';
  unread: boolean;
}

const INITIAL_NOTICES: PortalNotice[] = [
  {
    id: 'n1',
    title: '100L Study Guides Now Available in E-Library',
    detail: 'All 10 official NUC CCMAS 100L Study Guide PDFs (GST 111, CSC 101, MTH 101, AGR 101, etc.) are live for download.',
    time: 'Today, 06:45 AM',
    category: 'LMS',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Form 01 Course Registration Verification Window',
    detail: 'Ensure your registered credit load is between 15 and 24 CU and print your signed Form 01 for departmental filing.',
    time: 'Yesterday',
    category: 'Registry',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Remita TSA Automated Receipt Sync Active',
    detail: 'All institutional fee RRRs reconcile automatically with Financial Management — zero manual bursary queuing.',
    time: '2 days ago',
    category: 'Bursary',
    unread: false,
  },
  {
    id: 'n4',
    title: 'Biometric CBT Hall Orientation Schedule',
    detail: '100L students are scheduled for a 20-minute CBT Hall biometric check-in at DICT Complex prior to Mid-Semester CA.',
    time: '4 days ago',
    category: 'Senate',
    unread: false,
  },
];

export const StudentNotificationBell: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [notices, setNotices] = useState<PortalNotice[]>(INITIAL_NOTICES);
  const unreadCount = notices.filter((n) => n.unread).length;

  const markAllRead = () => setNotices((prev) => prev.map((n) => ({ ...n, unread: false })));
  const toggleRead = (id: string) =>
    setNotices((prev) => prev.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n)));

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open student notifications"
        className="relative px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
      >
        <Bell className="w-4 h-4 text-[#e8b84b]" />
        <span className="hidden sm:inline">Alerts</span>
        {unreadCount > 0 && (
          <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#C8962A] text-[#062516] text-[10px] font-extrabold inline-flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed inset-x-3 top-24 sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-[360px] rounded-2xl bg-white text-[#102419] border border-[#cde0d4] shadow-2xl z-50 overflow-hidden">
          <div className="px-4 py-3 bg-[#004d2b] text-white flex items-center justify-between">
            <div className="text-xs font-bold flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-[#e8b84b]" />
              <span>Portal Notifications ({unreadCount} unread)</span>
            </div>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-[11px] font-semibold text-[#e8b84b] hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close notifications"
                className="p-0.5 rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="max-h-[320px] overflow-y-auto divide-y divide-[#eef3f0]">
            {notices.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => toggleRead(n.id)}
                className={`w-full text-left p-3.5 transition-colors cursor-pointer ${
                  n.unread ? 'bg-[#f2f9f5]' : 'bg-white hover:bg-[#f8fbf9]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#faf3e1] text-[#8a6314]">
                    {n.category}
                  </span>
                  <span className="text-[10px] text-[#6b7d72]">{n.time}</span>
                </div>
                <div className="text-xs font-bold text-[#004d2b] mt-1 flex items-center gap-1.5">
                  {n.unread && <span className="w-2 h-2 rounded-full bg-[#006B3C] shrink-0" />}
                  <span>{n.title}</span>
                </div>
                <p className="text-[11px] text-[#47594e] mt-1 leading-relaxed">{n.detail}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   ITEM 9B: ASSIGNED ACADEMIC LEVEL ADVISOR CARD
   ============================================================================ */
export const AcademicAdvisorCard: React.FC<{ facultyName: string; level: string }> = ({
  facultyName,
  level,
}) => {
  const [selectedSlot, setSelectedSlot] = useState('Wed • 10:00 AM');
  const [booked, setBooked] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
      <div className="flex items-start gap-4 min-w-0">
        <div className="w-12 h-12 rounded-2xl bg-[#004d2b] text-[#e8b84b] flex items-center justify-center font-editorial text-lg font-bold shrink-0">
          IE
        </div>
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#9a701c]">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Assigned {level} Academic Level Advisor (Demo Profile)</span>
          </div>
          <h3 className="font-editorial text-xl font-bold text-[#004d2b]">Dr. Iniobong E. Akpan, MCPN</h3>
          <div className="text-xs text-[#525e57]">{facultyName} • Room 204, Academic Block B</div>
          <div className="flex flex-wrap gap-3 pt-1 text-xs text-[#006B3C] font-semibold">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#C8962A]" /> Tue &amp; Wed: 10:00 AM – 1:00 PM
            </span>
            <a href="mailto:advisor.100l@fuatech.edu.ng" className="inline-flex items-center gap-1 hover:underline">
              <Mail className="w-3.5 h-3.5 text-[#C8962A]" /> advisor.100l@fuatech.edu.ng
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
        {booked ? (
          <div className="px-4 py-2.5 rounded-xl bg-[#e8f5ee] border border-[#006B3C]/30 text-xs font-bold text-[#004d2b] inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#006B3C]" />
            <span>Advising Slot Reserved ({selectedSlot})</span>
          </div>
        ) : (
          <>
            <select
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(e.target.value)}
              aria-label="Choose advising office hour slot"
              className="px-3 py-2.5 rounded-xl border border-[#D4CCB8] bg-[#faf8f2] text-xs font-semibold text-[#004d2b]"
            >
              <option>Tue • 10:30 AM</option>
              <option>Tue • 11:30 AM</option>
              <option>Wed • 10:00 AM</option>
              <option>Wed • 12:00 PM</option>
            </select>
            <button
              type="button"
              onClick={() => setBooked(true)}
              className="px-4 py-2.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              Book 15-Min Advising
            </button>
          </>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   ITEM 6: STUDENT ACADEMIC PLANNER (WEEKLY TIMETABLE + "WHAT-IF" CGPA SIMULATOR)
   ============================================================================ */
interface TimetableSlot {
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri';
  time: string;
  code: string;
  title: string;
  venue: string;
  type: 'Lecture' | 'Lab / Practical' | 'CBT Tutorial';
}

const DEMO_TIMETABLE: TimetableSlot[] = [
  { day: 'Mon', time: '08:00 – 10:00', code: 'GST 111', title: 'Communication in English', venue: 'Main Auditorium A', type: 'Lecture' },
  { day: 'Mon', time: '11:00 – 13:00', code: 'MTH 101', title: 'Elementary Mathematics I', venue: 'Science LT 1', type: 'Lecture' },
  { day: 'Tue', time: '09:00 – 11:00', code: 'CSC 101', title: 'Introduction to Computing', venue: 'DICT Smart Lab 2', type: 'Lab / Practical' },
  { day: 'Tue', time: '14:00 – 16:00', code: 'PHY 101', title: 'General Physics I', venue: 'Applied Science Hall', type: 'Lecture' },
  { day: 'Wed', time: '08:00 – 10:00', code: 'AGR 101', title: 'Intro to Smart Agriculture', venue: 'CRAFT Demo Farm Plot', type: 'Lab / Practical' },
  { day: 'Wed', time: '12:00 – 13:30', code: 'CHM 101', title: 'General Chemistry I', venue: 'Chemistry Theatre', type: 'Lecture' },
  { day: 'Thu', time: '10:00 – 12:00', code: 'CSC 101', title: 'Algorithm & Python Practice', venue: 'Biometric CBT Hall B', type: 'CBT Tutorial' },
  { day: 'Thu', time: '14:00 – 16:00', code: 'BIO 101', title: 'General Biology I', venue: 'Life Science Lab 1', type: 'Lab / Practical' },
  { day: 'Fri', time: '09:00 – 11:00', code: 'GST 111', title: 'Academic Writing Seminar', venue: 'E-Library Commons', type: 'CBT Tutorial' },
];

type GradeLetter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
const GRADE_POINTS: Record<GradeLetter, number> = { A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 };

interface SimCourse {
  code: string;
  units: number;
  grade: GradeLetter;
}

const DEFAULT_SIM_COURSES: SimCourse[] = [
  { code: 'GST 111', units: 2, grade: 'A' },
  { code: 'CSC 101', units: 3, grade: 'A' },
  { code: 'MTH 101', units: 3, grade: 'B' },
  { code: 'PHY 101', units: 3, grade: 'B' },
  { code: 'CHM 101', units: 3, grade: 'A' },
  { code: 'AGR 101', units: 2, grade: 'A' },
];

function getHonoursClass(cgpa: number): string {
  if (cgpa >= 4.5) return 'First Class Honours';
  if (cgpa >= 3.5) return 'Second Class Upper (2:1)';
  if (cgpa >= 2.4) return 'Second Class Lower (2:2)';
  if (cgpa >= 1.5) return 'Third Class Honours';
  return 'Academic Probation Watch';
}

export const StudentAcademicPlannerPanel: React.FC<{ currentCgpa?: number }> = ({ currentCgpa = 4.35 }) => {
  const [activeDay, setActiveDay] = useState<'ALL' | TimetableSlot['day']>('ALL');
  const [simCourses, setSimCourses] = useState<SimCourse[]>(DEFAULT_SIM_COURSES);
  const [priorUnits, setPriorUnits] = useState<number>(18);
  const [priorCgpa, setPriorCgpa] = useState<number>(currentCgpa);

  const visibleSlots =
    activeDay === 'ALL' ? DEMO_TIMETABLE : DEMO_TIMETABLE.filter((s) => s.day === activeDay);

  const simStats = useMemo(() => {
    const semUnits = simCourses.reduce((a, c) => a + c.units, 0);
    const semPoints = simCourses.reduce((a, c) => a + c.units * GRADE_POINTS[c.grade], 0);
    const semGpa = semUnits > 0 ? semPoints / semUnits : 0;
    const totalUnits = priorUnits + semUnits;
    const totalPoints = priorUnits * priorCgpa + semPoints;
    const projectedCgpa = totalUnits > 0 ? totalPoints / totalUnits : 0;
    return { semUnits, semGpa, projectedCgpa, honours: getHonoursClass(projectedCgpa) };
  }, [simCourses, priorUnits, priorCgpa]);

  const updateGrade = (idx: number, grade: GradeLetter) => {
    setSimCourses((prev) => prev.map((c, i) => (i === idx ? { ...c, grade } : c)));
  };

  return (
    <div className="space-y-6">
      {/* Weekly Lecture & CBT Timetable */}
      <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-extrabold uppercase text-[#9a701c] inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> 2026/2027 First Semester (Demo Timetable)
            </div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Weekly Lecture, Lab &amp; CBT Timetable</h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['ALL', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setActiveDay(d)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  activeDay === d
                    ? 'bg-[#004d2b] text-[#e8b84b]'
                    : 'bg-[#f5f5f2] text-[#47594e] hover:bg-[#e8f5ee]'
                }`}
              >
                {d === 'ALL' ? 'Full Week' : d}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {visibleSlots.map((slot, idx) => (
            <div
              key={`${slot.day}-${slot.code}-${idx}`}
              className="p-4 rounded-xl bg-[#faf8f2] border border-[#e5decb] space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded-md bg-[#004d2b] text-[#e8b84b] font-mono text-[11px] font-bold">
                  {slot.day} • {slot.code}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    slot.type === 'Lab / Practical'
                      ? 'bg-emerald-100 text-emerald-900'
                      : slot.type === 'CBT Tutorial'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-sky-100 text-sky-900'
                  }`}
                >
                  {slot.type}
                </span>
              </div>
              <div className="text-sm font-bold text-[#004d2b]">{slot.title}</div>
              <div className="text-xs text-[#525e57] flex items-center justify-between gap-2 pt-1 border-t border-[#ece6d8]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#C8962A]" /> {slot.time}
                </span>
                <span className="inline-flex items-center gap-1 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#006B3C]" /> {slot.venue}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive "What-If" CGPA Simulator */}
      <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-extrabold uppercase text-[#9a701c] inline-flex items-center gap-1">
              <Calculator className="w-3.5 h-3.5" /> NUC 5.00 Grading Scale Simulator
            </div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Interactive &ldquo;What-If&rdquo; CGPA Planner</h2>
          </div>
          <div className="px-4 py-2 rounded-xl bg-[#e8f5ee] border border-[#006B3C]/30 text-xs font-bold text-[#004d2b] inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#C8962A]" />
            <span>Projected Standing: {simStats.honours}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-3">
            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E5DEC9] text-xs">
              <label className="space-y-1">
                <span className="font-bold text-[#004d2b] block">Prior Completed Units (CU)</span>
                <input
                  type="number"
                  min={0}
                  max={180}
                  value={priorUnits}
                  onChange={(e) => setPriorUnits(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#d3e0d7] font-mono font-bold text-[#004d2b]"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-[#004d2b] block">Current CGPA (0.00 – 5.00)</span>
                <input
                  type="number"
                  step={0.05}
                  min={0}
                  max={5}
                  value={priorCgpa}
                  onChange={(e) => setPriorCgpa(Math.min(5, Math.max(0, Number(e.target.value))))}
                  className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#d3e0d7] font-mono font-bold text-[#004d2b]"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-2.5">
              {simCourses.map((c, idx) => (
                <div
                  key={c.code}
                  className="p-3 rounded-xl border border-[#dce6df] bg-white flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-mono text-xs font-extrabold text-[#004d2b]">{c.code}</div>
                    <div className="text-[11px] text-[#525e57]">{c.units} Credit Units</div>
                  </div>
                  <div className="flex flex-wrap gap-1 justify-end">
                    {(['A', 'B', 'C', 'D', 'E', 'F'] as GradeLetter[]).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => updateGrade(idx, g)}
                        className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                          c.grade === g
                            ? 'bg-[#004d2b] text-[#e8b84b]'
                            : 'bg-[#f4f7f5] text-[#47594e] hover:bg-[#e2efe8]'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 p-5 rounded-2xl bg-[#004d2b] text-white flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wide text-[#e8b84b]">Live Projection</div>
              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                <div className="text-xs text-emerald-100">Simulated Semester GPA ({simStats.semUnits} CU)</div>
                <div className="font-editorial text-3xl font-bold text-white tabular-nums mt-0.5">
                  {simStats.semGpa.toFixed(2)} <span className="text-sm font-normal text-emerald-200">/ 5.00</span>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#C8962A]/20 border border-[#e8b84b]/50">
                <div className="text-xs text-[#faf3e1]">Projected Cumulative CGPA</div>
                <div className="font-editorial text-4xl font-bold text-[#e8b84b] tabular-nums mt-0.5">
                  {simStats.projectedCgpa.toFixed(2)}
                </div>
                <div className="text-xs font-bold text-white mt-1">{simStats.honours}</div>
              </div>
            </div>
            <p className="text-[11px] text-emerald-100/80 leading-relaxed">
              Tap any grade letter (A–F) to simulate how your upcoming semester results affect your overall degree classification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   ITEM 7: DIGITAL STUDENT ID CARD (QR-VERIFIABLE WALLET PASS)
   ============================================================================ */
export const StudentDigitalIdCardPanel: React.FC<{ student: StudentCardIdentity }> = ({ student }) => {
  const verifyUrl = `${PORTAL_SITE_ORIGIN}/studentship-verification?q=${encodeURIComponent(student.matricNo)}`;

  return (
    <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-extrabold uppercase text-[#9a701c] inline-flex items-center gap-1">
            <CreditCard className="w-3.5 h-3.5" /> Official Smart Campus Credential
          </div>
          <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Digital Student ID Card (QR Wallet Pass)</h2>
          <p className="text-xs text-[#525e57] mt-0.5">
            Present at CBT Examination Halls, University E-Library, Medical Centre, and Campus Security gates for instant QR verification.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print px-4 py-2.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Printer className="w-4 h-4 text-[#e8b84b]" />
          <span>Print / Save Wallet ID</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-stretch">
        {/* Card Front */}
        <div className="rounded-3xl bg-gradient-to-br from-[#003b20] via-[#004d2b] to-[#006B3C] text-white p-6 shadow-xl border-2 border-[#C8962A]/60 flex flex-col justify-between space-y-5 relative overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/fuatech-logo.png"
                alt="FUATech Crest"
                className="w-11 h-11 rounded-full bg-white p-0.5 object-contain shrink-0"
              />
              <div className="min-w-0 leading-tight">
                <div className="text-[11px] font-extrabold tracking-wide uppercase text-[#e8b84b] truncate">
                  Federal University of Agriculture &amp; Technology
                </div>
                <div className="text-[10px] text-emerald-100/85">Obio Akpa, Akwa Ibom State • Official Student ID</div>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#C8962A] text-[#062516] text-[10px] font-extrabold uppercase shrink-0">
              Active
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-20 h-24 rounded-2xl bg-white/15 border border-[#e8b84b]/50 flex flex-col items-center justify-center shrink-0">
              <span className="font-editorial text-2xl font-bold text-[#e8b84b]">
                {student.fullName
                  .split(' ')
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join('')}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-emerald-100 mt-1">Biometric</span>
            </div>
            <div className="space-y-1 min-w-0">
              <div className="font-editorial text-xl font-bold text-white leading-tight truncate">{student.fullName}</div>
              <div className="font-mono text-xs font-extrabold text-[#e8b84b]">{student.matricNo}</div>
              <div className="text-xs text-emerald-100/90 leading-snug">{student.programme}</div>
              <div className="text-[11px] text-emerald-200/80">{student.facultyName}</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/15 text-[10px]">
            <div>
              <div className="text-emerald-200/75 uppercase">Level</div>
              <div className="font-bold text-xs text-white">{student.level}</div>
            </div>
            <div>
              <div className="text-emerald-200/75 uppercase">Session</div>
              <div className="font-bold text-xs text-white">{student.session}</div>
            </div>
            <div>
              <div className="text-emerald-200/75 uppercase">Valid Thru</div>
              <div className="font-bold text-xs text-[#e8b84b]">SEP 2027</div>
            </div>
          </div>
        </div>

        {/* Card Back (QR Verification & Security Strip) */}
        <div className="rounded-3xl bg-[#faf8f2] border-2 border-[#d9d0b8] p-6 flex flex-col justify-between space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="p-3 rounded-2xl bg-white border border-[#d3e0d7] shadow-xs shrink-0">
              <QRCodeSVG value={verifyUrl} size={124} fgColor="#004d2b" level="M" />
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006B3C]">
                <ShieldCheck className="w-4 h-4 text-[#C8962A]" />
                <span>Live Cryptographic Studentship QR</span>
              </div>
              <p className="text-xs text-[#47594e] leading-relaxed">
                Scan this QR code with any smartphone camera to confirm active FUATech studentship status on{' '}
                <strong className="text-[#004d2b]">fuatechportal.truststack.ng</strong>.
              </p>
              <div className="text-[11px] font-mono text-[#004d2b] bg-[#e8f5ee] px-2.5 py-1 rounded-lg inline-block">
                M365: {student.email}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-[#e3dcc9] text-[11px] text-[#525e57] space-y-1">
            <div className="font-bold text-[#004d2b]">Cardholder &amp; Emergency Notice</div>
            <p>
              This digital credential remains the property of the Federal University of Agriculture and Technology (FUATech), Obio Akpa. If found or compromised, report immediately to the Office of the Registrar or DICT Security Desk (<span className="font-semibold text-[#004d2b]">ict@fuatech.edu.ng</span>).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
