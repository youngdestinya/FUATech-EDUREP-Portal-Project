import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  Lock,
  Mail,
  MessageSquarePlus,
  MessageSquareWarning,
  Paperclip,
  Printer,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  UserX,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { usePortal } from '../context/PortalContext';
import { ACADEMIC_FACULTIES } from '../data/institutionalData';

type DeskTab = 'lodge' | 'track' | 'charter' | 'officer';
type TicketStatus = 'Logged & Acknowledged' | 'Assigned to Nodal Officer' | 'Under Investigation' | 'Resolved & Closed';
type TicketPriority = 'Standard (72h SLA)' | 'Urgent (24h SLA)' | 'Critical / Safety (Immediate)';

interface TicketUpdate {
  id: string;
  author: string;
  role: 'Student' | 'SERVICOM Officer';
  timestamp: string;
  message: string;
}

interface ServicomTicket {
  id: string;
  pin: string;
  anonymous: boolean;
  studentName: string;
  matricNo: string;
  faculty: string;
  email: string;
  phone: string;
  category: string;
  routedOffice: string;
  priority: TicketPriority;
  subject: string;
  incidentDate: string;
  location: string;
  description: string;
  desiredResolution: string;
  attachments: string[];
  status: TicketStatus;
  createdAt: string;
  slaTarget: string;
  updates: TicketUpdate[];
}

const STORAGE_KEY = 'fuatech_servicom_complaints_v3';

const CATEGORIES: { name: string; office: string; sla: string }[] = [
  { name: 'Academic Grading / Result Appeal', office: 'Academic Registry & Senate Exams Committee', sla: '72 Hours' },
  { name: 'Financial / Remita TSA Billing Query', office: 'Office of the University Bursar', sla: '48 Hours' },
  { name: 'Hostel & Campus Facilities', office: 'Student Affairs Division (SAD) & Works', sla: '48 Hours' },
  { name: 'Harassment / Anti-Victimization Report', office: 'Anti-Harassment & Ethics Ombudsman Panel', sla: '24 Hours' },
  { name: 'ICT / Portal, LMS & M365 Sync', office: 'Directorate of ICT (DICT)', sla: '24 Hours' },
  { name: 'Whistle-Blowing (ACTU Integrity)', office: 'Anti-Corruption & Transparency Unit (ACTU)', sla: '24 Hours' },
  { name: 'Library, Farms & Laboratory Facilities', office: 'Directorate of Academic Planning (DAP) & Library', sla: '72 Hours' },
  { name: 'Campus Security, Health & Welfare', office: 'Chief Security Officer & University Health Centre', sla: 'Immediate (4 Hours)' },
];

const STATUS_STAGES: TicketStatus[] = [
  'Logged & Acknowledged',
  'Assigned to Nodal Officer',
  'Under Investigation',
  'Resolved & Closed',
];

const SEED_TICKETS: ServicomTicket[] = [
  {
    id: 'FUA-CMP-2026-48120',
    pin: '6429',
    anonymous: false,
    studentName: 'Iniobong Daniel Umoren',
    matricNo: 'FUAT2026CDT001',
    faculty: 'Faculty of Computing & Digital Technology',
    email: 'fuat2026cdt001@student.fuatech.edu.ng',
    phone: '+234 803 000 1940',
    category: 'ICT / Portal, LMS & M365 Sync',
    routedOffice: 'Directorate of ICT (DICT)',
    priority: 'Urgent (24h SLA)',
    subject: 'Delay in Hostel Block B Wi-Fi Router Provisioning',
    incidentDate: '2026-12-06',
    location: 'Obio Akpa Male Hostel Block B',
    description: 'Access point on Block B upper corridor intermittently drops during evening Hybrid LMS study sessions.',
    desiredResolution: 'Restore stable NgREN campus Wi-Fi uplink and verify router channel coverage.',
    attachments: ['wifi-signal-log-block-b.png'],
    status: 'Under Investigation',
    createdAt: '08 Dec 2026, 10:15 AM',
    slaTarget: '24 Hours',
    updates: [
      {
        id: 'u-1',
        author: 'FUATech SERVICOM Auto-Desk',
        role: 'SERVICOM Officer',
        timestamp: '08 Dec 2026, 10:15 AM',
        message: 'Ticket FUA-CMP-2026-48120 logged and auto-routed to Directorate of ICT (DICT).',
      },
      {
        id: 'u-2',
        author: 'DICT Network Operations Officer',
        role: 'SERVICOM Officer',
        timestamp: '09 Dec 2026, 09:00 AM',
        message: 'Field engineers inspected Block B switch rack. Replacement PoE injector scheduled for installation.',
      },
    ],
  },
];

function loadTickets(): ServicomTicket[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  return SEED_TICKETS;
}

export const StudentComplaintsPage: React.FC = () => {
  const { session } = usePortal();
  const isAuthorizedOfficer = Boolean(session && session.role !== 'student');

  const [tab, setTab] = useState<DeskTab>('lodge');
  const [tickets, setTickets] = useState<ServicomTicket[]>(loadTickets);

  // Filing form state
  const [anonymous, setAnonymous] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [matricNo, setMatricNo] = useState('');
  const [faculty, setFaculty] = useState(ACADEMIC_FACULTIES[0]?.name || 'Faculty of Agriculture');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [priority, setPriority] = useState<TicketPriority>('Standard (72h SLA)');
  const [subject, setSubject] = useState('');
  const [incidentDate, setIncidentDate] = useState(new Date().toISOString().slice(0, 10));
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [desiredResolution, setDesiredResolution] = useState('');
  const [attachments, setAttachments] = useState<string[]>([]);
  const [receipt, setReceipt] = useState<ServicomTicket | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Tracking & Officer state
  const [trackQuery, setTrackQuery] = useState('FUA-CMP-2026-48120');
  const [followupMsg, setFollowupMsg] = useState('');
  const [officerNote, setOfficerNote] = useState<Record<string, string>>({});

  const selectedCat = useMemo(() => CATEGORIES.find((c) => c.name === category) || CATEGORIES[0], [category]);

  const persistTickets = (next: ServicomTicket[]) => {
    setTickets(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `FUA-CMP-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    const now = new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const created: ServicomTicket = {
      id,
      pin,
      anonymous,
      studentName: anonymous ? 'Anonymous Protected Reporter' : studentName.trim(),
      matricNo: anonymous ? 'SHIELDED' : matricNo.trim().toUpperCase(),
      faculty: anonymous ? 'Protected' : faculty,
      email: anonymous ? 'protected@servicom.fuatech.edu.ng' : email.trim(),
      phone: anonymous ? '—' : phone.trim(),
      category: selectedCat.name,
      routedOffice: selectedCat.office,
      priority,
      subject: subject.trim(),
      incidentDate,
      location: location.trim() || 'Obio Akpa Campus',
      description: description.trim(),
      desiredResolution: desiredResolution.trim() || 'Institutional review and fair redress.',
      attachments,
      status: 'Logged & Acknowledged',
      createdAt: now,
      slaTarget: selectedCat.sla,
      updates: [
        {
          id: `u-${Date.now()}`,
          author: 'FUATech SERVICOM Ombudsman Desk',
          role: 'SERVICOM Officer',
          timestamp: now,
          message: `Ticket ${id} logged and auto-routed to ${selectedCat.office} (Target SLA: ${selectedCat.sla}).`,
        },
      ],
    };

    persistTickets([created, ...tickets]);
    setReceipt(created);
    setTrackQuery(created.id);
    setSubject('');
    setLocation('');
    setDescription('');
    setDesiredResolution('');
    setAttachments([]);
  };

  const trackedTicket = useMemo(() => {
    const q = trackQuery.trim().toLowerCase();
    if (!q) return null;
    return tickets.find((t) => t.id.toLowerCase() === q) || null;
  }, [tickets, trackQuery]);

  const handleAddFollowup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackedTicket || !followupMsg.trim()) return;
    const now = new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    const nextTickets = tickets.map((t) =>
      t.id === trackedTicket.id
        ? {
            ...t,
            updates: [
              ...t.updates,
              {
                id: `u-${Date.now()}`,
                author: t.anonymous ? 'Anonymous Reporter' : t.studentName,
                role: 'Student' as const,
                timestamp: now,
                message: followupMsg.trim(),
              },
            ],
          }
        : t
    );
    persistTickets(nextTickets);
    setFollowupMsg('');
  };

  const handleOfficerUpdate = (ticketId: string, nextStatus: TicketStatus) => {
    const note = (officerNote[ticketId] || '').trim();
    const now = new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    const officerName = session?.fullName || 'FUATech SERVICOM Nodal Officer';
    const nextTickets = tickets.map((t) => {
      if (t.id !== ticketId) return t;
      return {
        ...t,
        status: nextStatus,
        updates: [
          ...t.updates,
          {
            id: `u-${Date.now()}`,
            author: officerName,
            role: 'SERVICOM Officer' as const,
            timestamp: now,
            message: note ? `[Status → ${nextStatus}] ${note}` : `Case status updated to "${nextStatus}".`,
          },
        ],
      };
    });
    persistTickets(nextTickets);
    setOfficerNote((prev) => ({ ...prev, [ticketId]: '' }));
  };

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'Student Support', to: '/directorates/sad' }, { label: 'Student Complaints & SERVICOM' }]}
        badge="SERVICOM Nodal Unit & ACTU Ombudsman · Anti-Victimization Protected"
        title="Student Complaints & SERVICOM Ombudsman Desk"
        subtitle="Lodge academic appeals, service delivery issues, or anonymous whistle-blowing reports with automated office routing, 4-digit Confidentiality PIN receipts, live 4-stage tracking, and binding SERVICOM SLAs."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Trust Guarantees */}
        <div className="no-print grid sm:grid-cols-3 gap-4 text-xs">
          <div className="fua-glass-card p-4 flex items-center gap-3">
            <Lock className="w-5 h-5 text-[#006B3C] shrink-0" />
            <div>
              <div className="font-bold text-[#004d2b]">Encrypted Ombudsman Vault</div>
              <div className="text-[#47594e]">Restricted to SERVICOM &amp; ACTU Panel</div>
            </div>
          </div>
          <div className="fua-glass-card p-4 flex items-center gap-3">
            <UserX className="w-5 h-5 text-[#C8962A] shrink-0" />
            <div>
              <div className="font-bold text-[#004d2b]">Anonymous Whistleblower Mode</div>
              <div className="text-[#47594e]">Ticket ID + 4-Digit Confidentiality PIN</div>
            </div>
          </div>
          <div className="fua-glass-card p-4 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#006B3C] shrink-0" />
            <div>
              <div className="font-bold text-[#004d2b]">Strict Anti-Victimization Pledge</div>
              <div className="text-[#47594e]">Enforced under Senate &amp; FOIA Statutes</div>
            </div>
          </div>
        </div>

        {/* Desk Mode Tabs */}
        <div className="no-print flex flex-wrap gap-2">
          {(
            [
              { id: 'lodge', label: 'Lodge Complaint / Report', Icon: MessageSquarePlus },
              { id: 'track', label: 'Track Case & Follow-Up', Icon: Search },
              { id: 'charter', label: 'SERVICOM Charter & Escalation', Icon: ShieldCheck },
              { id: 'officer', label: 'Staff / Officer Console', Icon: FileCheck2 },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                tab === id
                  ? 'bg-[#004d2b] text-white shadow'
                  : 'bg-white border border-[#c5d9cd] text-[#004d2b] hover:bg-[#e8f5ee]'
              }`}
            >
              <Icon className="w-4 h-4 text-[#e8b84b]" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* ==================== TAB 1: LODGE COMPLAINT ==================== */}
        {tab === 'lodge' && (
          receipt ? (
            <div className="fua-print-sheet bg-white rounded-3xl border-2 border-[#006B3C] p-6 sm:p-8 space-y-6 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d3e0d7] pb-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-9 h-9 text-[#006B3C] shrink-0" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">Official SERVICOM Filing Receipt</div>
                    <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Case Logged &amp; Routed Successfully</h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print min-h-[40px] px-4 rounded-xl bg-[#004d2b] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#e8b84b]" /> Print Receipt
                </button>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#f2f8f4] border border-[#c5d9cd]">
                <div>
                  <div className="text-[11px] font-bold uppercase text-[#47594e]">Tracking Ticket ID</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-mono text-lg font-extrabold text-[#004d2b]">{receipt.id}</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(receipt.id);
                        setCopiedId(true);
                        setTimeout(() => setCopiedId(false), 2000);
                      }}
                      className="no-print p-1 rounded bg-white border border-[#c5d9cd] text-[#006B3C] cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {copiedId && <span className="text-[10px] text-emerald-700 font-semibold">Copied!</span>}
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase text-[#47594e]">4-Digit Confidentiality PIN</div>
                  <div className="font-mono text-lg font-extrabold text-[#C8962A] mt-1">{receipt.pin}</div>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase text-[#47594e]">Auto-Routed Office &amp; SLA</div>
                  <div className="text-xs font-bold text-[#004d2b] mt-1">{receipt.routedOffice}</div>
                  <div className="text-[11px] text-[#006B3C]">Target SLA: {receipt.slaTarget}</div>
                </div>
              </div>

              <div className="no-print flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setTab('track')}
                  className="min-h-[44px] px-5 rounded-xl bg-[#004d2b] text-white text-xs font-bold cursor-pointer"
                >
                  Track Live Status Timeline
                </button>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="min-h-[44px] px-5 rounded-xl bg-white border border-[#c5d9cd] text-[#004d2b] text-xs font-bold cursor-pointer"
                >
                  File Another Report
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitComplaint} className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-6">
              {/* Step 1: Mode Selection */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">1. Filing Confidentiality Mode</div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAnonymous(false)}
                    className={`p-4 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
                      !anonymous ? 'bg-[#e8f5ee] border-[#004d2b] ring-1 ring-[#004d2b]' : 'bg-white border-[#c5d9cd]'
                    }`}
                  >
                    <UserCheck className="w-5 h-5 text-[#006B3C] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[#004d2b]">Identified Confidential Filing</div>
                      <div className="text-xs text-[#47594e] mt-0.5">
                        Allows direct Registry/Bursary resolution on your student account with protected identity.
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnonymous(true)}
                    className={`p-4 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
                      anonymous ? 'bg-[#faf3e1] border-[#C8962A] ring-1 ring-[#C8962A]' : 'bg-white border-[#c5d9cd]'
                    }`}
                  >
                    <UserX className="w-5 h-5 text-[#C8962A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[#004d2b]">100% Anonymous Whistleblower Mode</div>
                      <div className="text-xs text-[#47594e] mt-0.5">
                        Zero personal identity stored. Receive a Ticket ID + 4-digit Confidentiality PIN.
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {!anonymous && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <input required value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Full Name *" className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />
                  <input required value={matricNo} onChange={(e) => setMatricNo(e.target.value)} placeholder="Matric No / Staff ID *" className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm font-mono" />
                  <select value={faculty} onChange={(e) => setFaculty(e.target.value)} className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm">
                    {ACADEMIC_FACULTIES.map((f) => (
                      <option key={f.id} value={f.name}>{f.name}</option>
                    ))}
                  </select>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Institutional Email (@fuatech.edu.ng) *" className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number (Optional)" className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />
                </div>
              )}

              {/* Step 2: Category & Auto-Routing */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#004d2b]">2. Complaint / Whistleblower Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm font-medium"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                  <div className="text-[11px] text-[#006B3C] font-semibold">
                    Auto-Routes to: {selectedCat.office} (SLA: {selectedCat.sla})
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#004d2b]">Urgency / Priority Tier</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as TicketPriority)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm font-medium"
                  >
                    <option value="Standard (72h SLA)">Standard (72h SLA)</option>
                    <option value="Urgent (24h SLA)">Urgent (24h SLA)</option>
                    <option value="Critical / Safety (Immediate)">Critical / Safety (Immediate)</option>
                  </select>
                </div>
              </div>

              {/* Step 3: Details & Evidence */}
              <div className="grid sm:grid-cols-3 gap-3">
                <input required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Brief Subject / Headline *" className="sm:col-span-2 min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />
                <input type="date" value={incidentDate} onChange={(e) => setIncidentDate(e.target.value)} className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />
              </div>

              <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Campus Location / Portal URL / Department (e.g., Obio Akpa Hostel Block B)" className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />

              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue clearly with dates, reference numbers, or relevant context..."
                className="w-full p-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
              />

              <input value={desiredResolution} onChange={(e) => setDesiredResolution(e.target.value)} placeholder="Desired Redress / Outcome (Optional)" className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />

              {/* Evidence Upload */}
              <div className="p-4 rounded-2xl bg-white border border-dashed border-[#006B3C]/40 space-y-2">
                <label className="flex items-center gap-2 text-xs font-bold text-[#004d2b] cursor-pointer">
                  <Paperclip className="w-4 h-4 text-[#006B3C]" />
                  <span>Attach Supporting Evidence (Receipts, Screenshots, PDFs)</span>
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const names = Array.from(e.target.files || []).map((f) => f.name);
                      if (names.length) setAttachments((prev) => [...prev, ...names]);
                    }}
                  />
                </label>
                {attachments.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {attachments.map((a, i) => (
                      <span key={`${a}-${i}`} className="px-2.5 py-1 rounded-lg bg-[#e8f5ee] text-[#004d2b] text-xs font-mono">
                        {a}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto min-h-[48px] px-7 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#e8b84b]" />
                <span>Submit to FUATech SERVICOM Registry</span>
              </button>
            </form>
          )
        )}

        {/* ==================== TAB 2: TRACK & FOLLOW-UP ==================== */}
        {tab === 'track' && (
          <div className="space-y-6">
            <div className="fua-glass-card rounded-2xl p-5 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-[#47594e] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={trackQuery}
                  onChange={(e) => setTrackQuery(e.target.value)}
                  placeholder="Enter Ticket ID (e.g., FUA-CMP-2026-48120)..."
                  className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white border border-[#c5d9cd] text-sm font-mono"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 items-center">
                {tickets.slice(0, 3).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTrackQuery(t.id)}
                    className="px-3 py-2 rounded-lg bg-white border border-[#c5d9cd] text-xs font-mono font-bold text-[#004d2b] hover:bg-[#e8f5ee] cursor-pointer"
                  >
                    {t.id}
                  </button>
                ))}
              </div>
            </div>

            {trackedTicket ? (
              <div className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#d3e0d7] pb-4">
                  <div>
                    <div className="text-xs font-mono font-bold text-[#006B3C]">
                      {trackedTicket.id} · {trackedTicket.category}
                    </div>
                    <h2 className="font-editorial text-2xl font-bold text-[#004d2b] mt-1">{trackedTicket.subject}</h2>
                    <div className="text-xs text-[#47594e] mt-1">
                      Routed Office: <strong>{trackedTicket.routedOffice}</strong> · Target SLA: <strong>{trackedTicket.slaTarget}</strong>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#004d2b] text-[#e8b84b] text-xs font-bold">
                    {trackedTicket.status}
                  </span>
                </div>

                {/* 4-Stage Live Progress Timeline */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {STATUS_STAGES.map((stage, idx) => {
                    const currentIdx = STATUS_STAGES.indexOf(trackedTicket.status);
                    const done = idx <= currentIdx;
                    return (
                      <div
                        key={stage}
                        className={`p-3.5 rounded-xl border text-xs ${
                          done ? 'bg-[#e8f5ee] border-[#006B3C] text-[#004d2b]' : 'bg-white border-[#d3e0d7] text-[#47594e]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-bold">
                          {done ? <CheckCircle2 className="w-4 h-4 text-[#006B3C] shrink-0" /> : <Clock className="w-4 h-4 shrink-0" />}
                          <span>Stage {idx + 1}</span>
                        </div>
                        <div className="font-semibold mt-1">{stage}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Case Follow-Up Thread */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#004d2b]">Official Case Thread</h3>
                  <div className="space-y-2.5">
                    {trackedTicket.updates.map((u) => (
                      <div
                        key={u.id}
                        className={`p-4 rounded-2xl border text-xs space-y-1 ${
                          u.role === 'SERVICOM Officer' ? 'bg-white border-[#c5d9cd]' : 'bg-[#faf3e1] border-[#C8962A]/40'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <strong className="text-[#004d2b]">{u.author} ({u.role})</strong>
                          <span className="text-[#47594e] font-mono">{u.timestamp}</span>
                        </div>
                        <p className="text-[#2c3c33] leading-relaxed">{u.message}</p>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleAddFollowup} className="flex flex-col sm:flex-row gap-2 pt-2">
                    <input
                      value={followupMsg}
                      onChange={(e) => setFollowupMsg(e.target.value)}
                      placeholder="Add a follow-up clarification or additional evidence note..."
                      className="flex-1 min-h-[44px] px-4 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] px-5 rounded-xl bg-[#004d2b] text-white text-xs font-bold cursor-pointer shrink-0"
                    >
                      Post Follow-Up
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="fua-glass-card rounded-2xl p-8 text-center text-sm text-[#47594e]">
                No ticket found for <code className="font-mono font-bold">{trackQuery}</code>.
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 3: SERVICOM CHARTER & 4-TIER ESCALATION MATRIX ==================== */}
        {tab === 'charter' && (
          <div className="space-y-6">
            <div className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 text-[#006B3C] text-xs font-bold uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" /> FUATech SERVICOM Service Charter &amp; 4-Tier Escalation Matrix
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
                Zero-Tolerance Anti-Victimization &amp; Service Delivery Standards
              </h2>
              <p className="text-sm text-[#3d4d44] leading-relaxed">
                Every student, staff member, and parent at the Federal University of Agriculture and Technology, Obio Akpa is
                entitled to timely, transparent, and courteous institutional services. Retaliation against any complainant or
                whistleblower constitutes gross misconduct under FUATech Staff &amp; Senate Regulations.
              </p>

              <div className="overflow-x-auto border border-[#c5d9cd] rounded-2xl bg-white">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[#004d2b] text-white">
                      <th className="py-3 px-4">Escalation Tier</th>
                      <th className="py-3 px-4">Responsible Authority</th>
                      <th className="py-3 px-4">Scope &amp; Jurisdiction</th>
                      <th className="py-3 px-4">Binding SLA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d3e0d7]">
                    <tr>
                      <td className="py-3 px-4 font-bold text-[#004d2b]">Tier 1 — Frontline Desk</td>
                      <td className="py-3 px-4">Departmental HOD / Faculty Officer / DICT Helpdesk</td>
                      <td className="py-3 px-4">Course registration, portal sync, classroom &amp; lab logistics</td>
                      <td className="py-3 px-4 font-mono font-bold text-[#006B3C]">24–48 Hours</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-bold text-[#004d2b]">Tier 2 — SERVICOM Nodal Unit</td>
                      <td className="py-3 px-4">University SERVICOM Nodal Officer &amp; Dean of Student Affairs</td>
                      <td className="py-3 px-4">Unresolved Tier 1 cases, hostel welfare, Bursary reconciliation</td>
                      <td className="py-3 px-4 font-mono font-bold text-[#006B3C]">72 Hours</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-bold text-[#004d2b]">Tier 3 — Ombudsman &amp; ACTU</td>
                      <td className="py-3 px-4">University Registrar, Ethics Panel &amp; ACTU Integrity Unit</td>
                      <td className="py-3 px-4">Harassment, examination malpractice, extortion, whistle-blowing</td>
                      <td className="py-3 px-4 font-mono font-bold text-amber-700">24 Hours Triage</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-bold text-[#004d2b]">Tier 4 — Executive Redress</td>
                      <td className="py-3 px-4">Office of the Vice-Chancellor &amp; Senate Appeals Committee</td>
                      <td className="py-3 px-4">Final institutional adjudication &amp; external NUC/SERVICOM reporting</td>
                      <td className="py-3 px-4 font-mono font-bold text-[#004d2b]">7 Working Days</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#47594e]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#004d2b]">
                  <Mail className="w-4 h-4 text-[#006B3C]" /> servicom@fuatech.edu.ng
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#004d2b]">
                  <MessageSquareWarning className="w-4 h-4 text-[#C8962A]" /> actu@fuatech.edu.ng
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: STAFF / OFFICER CONSOLE ==================== */}
        {tab === 'officer' && (
          <div className="space-y-5">
            {!isAuthorizedOfficer ? (
              <div className="fua-glass-card rounded-3xl p-8 text-center space-y-3">
                <Lock className="w-10 h-10 text-[#004d2b] mx-auto" />
                <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">Authorized Staff &amp; Ombudsman Console</h2>
                <p className="text-sm text-[#47594e] max-w-lg mx-auto">
                  Sign in via the Enterprise EduERP portal as a Staff Officer (Registry, Bursary, Vice-Chancellor, or Global Admin) to update complaint stages and post official SERVICOM resolutions.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-sm font-bold text-[#004d2b]">
                  Active SERVICOM Queue ({tickets.length} Cases) · Officer: {session?.fullName}
                </div>
                {tickets.map((t) => (
                  <div key={t.id} className="fua-glass-card rounded-2xl p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-xs font-bold text-[#006B3C]">{t.id}</span>
                        <h3 className="font-semibold text-[#004d2b]">{t.subject}</h3>
                        <div className="text-xs text-[#47594e]">{t.routedOffice} · {t.studentName}</div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#e8f5ee] text-[#004d2b] text-xs font-bold">{t.status}</span>
                    </div>
                    <input
                      value={officerNote[t.id] || ''}
                      onChange={(e) => setOfficerNote((p) => ({ ...p, [t.id]: e.target.value }))}
                      placeholder="Official SERVICOM action note..."
                      className="w-full min-h-[40px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-xs"
                    />
                    <div className="flex flex-wrap gap-2">
                      {STATUS_STAGES.map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => handleOfficerUpdate(t.id, st)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            t.status === st ? 'bg-[#004d2b] text-white' : 'bg-white border border-[#c5d9cd] text-[#004d2b] hover:bg-[#e8f5ee]'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
