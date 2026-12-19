import React, { useMemo, useRef, useState } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  Copy,
  Check,
  Search,
  ShieldCheck,
  Building2,
  HelpCircle,
  ArrowRight,
  ArrowUpRight,
  Navigation,
  MessageSquare,
  GraduationCap,
  BookOpen,
  Landmark,
  FileCheck2,
  Newspaper,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FUATECH_IDENTITY, OFFICIAL_EMAILS, OfficialEmailDesk } from '../data/institutionalData';

interface QuickTopic {
  id: string;
  label: string;
  deskEmail: string;
  subjectHint: string;
}

const QUICK_TOPICS: QuickTopic[] = [
  {
    id: 'admissions',
    label: 'Admissions & UTME',
    deskEmail: 'admissions@fuatech.edu.ng',
    subjectHint: '2026/2027 Undergraduate Admissions Enquiry',
  },
  {
    id: 'transcripts',
    label: 'Transcripts & Verification',
    deskEmail: 'verification@fuatech.edu.ng',
    subjectHint: 'Academic Transcript / Credential Verification Request',
  },
  {
    id: 'ict',
    label: 'ePortal & ICT Support',
    deskEmail: 'ict@fuatech.edu.ng',
    subjectHint: 'Student Portal / EduERP Technical Assistance',
  },
  {
    id: 'bursary',
    label: 'Bursary & Remita TSA',
    deskEmail: 'bursary@fuatech.edu.ng',
    subjectHint: 'Tuition Schedule / Remita RRR Confirmation',
  },
  {
    id: 'media',
    label: 'Media & Protocol',
    deskEmail: 'media@fuatech.edu.ng',
    subjectHint: 'Press, Protocol or Institutional Partnership Enquiry',
  },
  {
    id: 'general',
    label: 'General Enquiry',
    deskEmail: 'enquiries@fuatech.edu.ng',
    subjectHint: 'General Institutional Enquiry',
  },
];

const CATEGORY_STYLE: Record<
  OfficialEmailDesk['category'],
  { rgb: string; accent: string; deep: string; Icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }
> = {
  Executive: { rgb: '14, 124, 134', accent: '#0E7C86', deep: '#0B4A52', Icon: Landmark },
  'Registry & Admissions': { rgb: '10, 124, 74', accent: '#0A7C4A', deep: '#064E30', Icon: GraduationCap },
  'Academic & Library': { rgb: '37, 99, 184', accent: '#2563B8', deep: '#153A70', Icon: BookOpen },
  'Finance & Support': { rgb: '184, 117, 16', accent: '#B87510', deep: '#714306', Icon: FileCheck2 },
  'Governance & Media': { rgb: '141, 62, 155', accent: '#8D3E9B', deep: '#511D5B', Icon: Newspaper },
};

function getWatOfficeStatus(): { open: boolean; label: string; detail: string } {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Lagos',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
    const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
    const isWeekday = !['Sat', 'Sun'].includes(weekday);
    const open = isWeekday && hour >= 8 && hour < 16;

    return {
      open,
      label: open ? 'Campus Desks Open Now' : 'Online Dispatch Active 24/7',
      detail: `${weekday} · ${String(hour).padStart(2, '0')}:${minute} WAT (Mon–Fri, 08:00–16:00)`,
    };
  } catch {
    return {
      open: true,
      label: 'Registry & Helpdesk Active',
      detail: 'Mon–Fri, 08:00–16:00 WAT',
    };
  }
}

export const ContactPage: React.FC = () => {
  const [catFilter, setCatFilter] = useState<'ALL' | OfficialEmailDesk['category']>('ALL');
  const [deskSearch, setDeskSearch] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [activeTopic, setActiveTopic] = useState<string>('general');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [subject, setSubject] = useState('');
  const [targetDesk, setTargetDesk] = useState(
    OFFICIAL_EMAILS.find((d) => d.email === 'enquiries@fuatech.edu.ng')?.email || OFFICIAL_EMAILS[0].email
  );
  const [message, setMessage] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    trackingId: string;
    desk: string;
    subject: string;
    senderName: string;
    body: string;
  } | null>(null);

  const formSectionRef = useRef<HTMLElement>(null);
  const officeStatus = useMemo(() => getWatOfficeStatus(), []);

  const categories: ('ALL' | OfficialEmailDesk['category'])[] = [
    'ALL',
    'Executive',
    'Registry & Admissions',
    'Academic & Library',
    'Finance & Support',
    'Governance & Media',
  ];

  const desks = useMemo(() => {
    const q = deskSearch.trim().toLowerCase();
    return OFFICIAL_EMAILS.filter((d) => {
      if (catFilter !== 'ALL' && d.category !== catFilter) return false;
      if (!q) return true;
      return (
        d.label.toLowerCase().includes(q) ||
        d.email.toLowerCase().includes(q) ||
        d.office.toLowerCase().includes(q) ||
        d.purpose.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
      );
    });
  }, [catFilter, deskSearch]);

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const scrollToForm = (preselectEmail?: string, preselectSubject?: string) => {
    if (preselectEmail && OFFICIAL_EMAILS.some((d) => d.email === preselectEmail)) {
      setTargetDesk(preselectEmail);
    }
    if (preselectSubject) {
      setSubject(preselectSubject);
    }
    setSubmittedRecord(null);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTopicPick = (topic: QuickTopic) => {
    setActiveTopic(topic.id);
    const match = OFFICIAL_EMAILS.find((d) => d.email === topic.deskEmail);
    if (match) {
      setTargetDesk(match.email);
    }
    if (!subject.trim() || QUICK_TOPICS.some((t) => t.subjectHint === subject)) {
      setSubject(topic.subjectHint);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const trackingId = `FUA-MSG-2026-${randomCode}`;
    const cleanSubject = subject.trim() || 'Official Correspondence via FUATech Portal';
    const fullBody = [
      `Tracking Reference: ${trackingId}`,
      `From: ${senderName.trim()} (${senderEmail.trim()})`,
      senderPhone.trim() ? `Phone: ${senderPhone.trim()}` : null,
      referenceId.trim() ? `Applicant / Matric / Staff ID: ${referenceId.trim()}` : null,
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedRecord({
      trackingId,
      desk: targetDesk,
      subject: cleanSubject,
      senderName: senderName.trim(),
      body: fullBody,
    });
    setSenderName('');
    setSenderEmail('');
    setSenderPhone('');
    setReferenceId('');
    setSubject('');
    setMessage('');
  };

  const activeDeskInfo = OFFICIAL_EMAILS.find((d) => d.email === targetDesk);

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'Contact Us' }]}
        badge="Official Domain: fuatech.edu.ng · Obio Akpa, Akwa Ibom State"
        title="Contact FUATech & Official Institutional Desks"
        subtitle="Connect directly with Principal Officers, Admissions, Academic Transcripts, Verification Registry, Bursary, E-Library, and ICT Support through verified @fuatech.edu.ng channels."
        actions={
          <>
            <button
              type="button"
              onClick={() => scrollToForm()}
              className="min-h-[42px] px-5 py-2.5 rounded-xl bg-[#C8962A] text-[#062516] text-xs font-bold hover:bg-[#e8b84b] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send a Direct Message</span>
            </button>
            <Link
              to="/faq"
              className="min-h-[42px] px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors inline-flex items-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4 text-[#e8b84b]" />
              <span>Browse FAQs</span>
            </Link>
            <Link
              to="/campus-life"
              className="min-h-[42px] px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors inline-flex items-center gap-1.5"
            >
              <MapPin className="w-4 h-4 text-[#e8b84b]" />
              <span>Campus Map</span>
            </Link>
          </>
        }
        aside={
          <div className="p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-bold text-white">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    officeStatus.open ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]' : 'bg-[#e8b84b]'
                  }`}
                />
                {officeStatus.label}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-white/10 text-[#e8b84b] font-bold text-[10.5px]">WAT</span>
            </div>
            <div className="text-emerald-100/80">{officeStatus.detail}</div>
            <div className="pt-2.5 border-t border-white/15 space-y-1.5">
              <a
                href={`tel:${FUATECH_IDENTITY.primaryPhone.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-2 text-white font-semibold hover:text-[#e8b84b] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#e8b84b] shrink-0" />
                <span>{FUATECH_IDENTITY.primaryPhone}</span>
              </a>
              <a
                href="mailto:contact@fuatech.edu.ng"
                className="flex items-center gap-2 text-emerald-100/90 font-mono hover:text-[#e8b84b] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#e8b84b] shrink-0" />
                <span>contact@fuatech.edu.ng</span>
              </a>
            </div>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* 4 Premium Translucent Channel Cards */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Campus Address */}
          <div
            className="relative rounded-2xl p-5 border backdrop-blur-md overflow-hidden flex flex-col justify-between gap-3"
            style={{
              background: 'linear-gradient(145deg, rgba(10, 124, 74, 0.12) 0%, rgba(255,255,255,0.82) 60%, rgba(10, 124, 74, 0.06) 100%)',
              borderColor: 'rgba(10, 124, 74, 0.24)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85), 0 8px 24px -14px rgba(10, 124, 74, 0.3)',
            }}
          >
            <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: 'linear-gradient(90deg, #0A7C4A, rgba(10,124,74,0.35))' }} />
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#0A7C4A]/15 text-[#0A7C4A] border border-[#0A7C4A]/20">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-sm font-bold text-[#004d2b]">Campus Headquarters</div>
              <p className="text-xs text-[#47594e] leading-relaxed">{FUATECH_IDENTITY.pmb}</p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=4.9628,7.7510"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0A7C4A] hover:underline pt-1"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Primary Email & Enquiries */}
          <div
            className="relative rounded-2xl p-5 border backdrop-blur-md overflow-hidden flex flex-col justify-between gap-3"
            style={{
              background: 'linear-gradient(145deg, rgba(14, 124, 134, 0.12) 0%, rgba(255,255,255,0.82) 60%, rgba(14, 124, 134, 0.06) 100%)',
              borderColor: 'rgba(14, 124, 134, 0.24)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85), 0 8px 24px -14px rgba(14, 124, 134, 0.3)',
            }}
          >
            <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: 'linear-gradient(90deg, #0E7C86, rgba(14,124,134,0.35))' }} />
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#0E7C86]/15 text-[#0E7C86] border border-[#0E7C86]/20">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-sm font-bold text-[#004d2b]">Primary Email &amp; Enquiries</div>
              <div className="space-y-1.5">
                {['contact@fuatech.edu.ng', 'enquiries@fuatech.edu.ng'].map((email) => (
                  <div key={email} className="flex items-center justify-between gap-1.5">
                    <a href={`mailto:${email}`} className="text-xs font-mono font-semibold text-[#0E7C86] hover:underline truncate">
                      {email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(email, `top-${email}`)}
                      className="p-1 rounded-md hover:bg-[#0E7C86]/10 text-[#0E7C86] cursor-pointer shrink-0"
                      title={`Copy ${email}`}
                    >
                      {copiedKey === `top-${email}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-[11px] font-medium text-[#47594e]">Avg. response: 1–2 working days</div>
          </div>

          {/* Registry & Admissions Hotline */}
          <div
            className="relative rounded-2xl p-5 border backdrop-blur-md overflow-hidden flex flex-col justify-between gap-3"
            style={{
              background: 'linear-gradient(145deg, rgba(184, 117, 16, 0.13) 0%, rgba(255,255,255,0.82) 60%, rgba(184, 117, 16, 0.06) 100%)',
              borderColor: 'rgba(184, 117, 16, 0.26)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85), 0 8px 24px -14px rgba(184, 117, 16, 0.3)',
            }}
          >
            <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: 'linear-gradient(90deg, #B87510, rgba(184,117,16,0.35))' }} />
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#B87510]/15 text-[#B87510] border border-[#B87510]/20">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-sm font-bold text-[#004d2b]">Registry &amp; Admissions Desk</div>
              <a
                href={`tel:${FUATECH_IDENTITY.primaryPhone.replace(/[^+\d]/g, '')}`}
                className="block text-sm font-bold text-[#14231b] hover:text-[#006B3C] transition-colors"
              >
                {FUATECH_IDENTITY.primaryPhone}
              </a>
              <p className="text-[11.5px] text-[#47594e] inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#B87510] shrink-0" />
                <span>Mon – Fri · 8:00 AM – 4:00 PM WAT</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(FUATECH_IDENTITY.primaryPhone, 'phone')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9a630d] hover:underline cursor-pointer w-fit"
            >
              {copiedKey === 'phone' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'phone' ? 'Hotline Copied' : 'Copy Hotline Number'}</span>
            </button>
          </div>

          {/* Anti-Phishing & Domain Verification */}
          <div
            className="relative rounded-2xl p-5 border backdrop-blur-md overflow-hidden flex flex-col justify-between gap-3"
            style={{
              background: 'linear-gradient(145deg, rgba(37, 99, 184, 0.12) 0%, rgba(255,255,255,0.82) 60%, rgba(37, 99, 184, 0.06) 100%)',
              borderColor: 'rgba(37, 99, 184, 0.24)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85), 0 8px 24px -14px rgba(37, 99, 184, 0.3)',
            }}
          >
            <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: 'linear-gradient(90deg, #2563B8, rgba(37,99,184,0.35))' }} />
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#2563B8]/15 text-[#2563B8] border border-[#2563B8]/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-sm font-bold text-[#004d2b]">Verified Domain Policy</div>
              <p className="text-xs text-[#47594e] leading-relaxed">
                All legitimate university emails end strictly in <strong className="font-mono text-[#153A70]">@fuatech.edu.ng</strong>. Never pay fees into personal accounts.
              </p>
            </div>
            <Link to="/email-use-policy" className="inline-flex items-center gap-1 text-xs font-bold text-[#2563B8] hover:underline">
              <span>Read Email &amp; Security Policy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Smart Dispatch Form + Executive Campus Access Sidebar */}
        <section ref={formSectionRef} id="direct-dispatch" className="scroll-mt-28 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Smart Correspondence Form */}
          <div className="lg:col-span-7 fua-glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-[#d3e0d7] shadow-sm">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C8962A]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Online Correspondence Desk</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
                Send a Direct Message to FUATech
              </h2>
              <p className="text-xs sm:text-sm text-[#47594e]">
                Select a topic below to automatically route your message to the appropriate institutional unit.
              </p>
            </div>

            {/* Topic Quick-Routing Pills */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#47594e]">1. Choose Enquiry Topic</div>
              <div className="flex flex-wrap gap-2">
                {QUICK_TOPICS.map((topic) => {
                  const selected = activeTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleTopicPick(topic)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                        selected
                          ? 'bg-[#004d2b] text-white border-[#004d2b] shadow-sm'
                          : 'bg-white/80 text-[#2c3f34] border-[#d3e0d7] hover:border-[#006B3C] hover:bg-[#e8f5ee]'
                      }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {submittedRecord ? (
              <div className="p-6 rounded-2xl bg-[#e8f5ee] border border-[#006B3C]/25 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#006B3C] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-base font-bold text-[#004d2b]">Correspondence Logged &amp; Routed</div>
                    <p className="text-xs sm:text-sm text-[#3d4d44] leading-relaxed">
                      Thank you, <strong>{submittedRecord.senderName}</strong>. Your message regarding{' '}
                      <strong>“{submittedRecord.subject}”</strong> has been routed to{' '}
                      <span className="font-mono font-bold text-[#006B3C]">{submittedRecord.desk}</span>. Expect an official response within 1–2 working days.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-[#cfe3d6] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#47594e]">Tracking Reference ID</div>
                    <div className="font-mono text-sm font-bold text-[#004d2b]">{submittedRecord.trackingId}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(submittedRecord.trackingId, 'tracking')}
                      className="px-3 py-1.5 rounded-lg bg-[#f2f8f4] hover:bg-[#e2f2e9] text-xs font-bold text-[#004d2b] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedKey === 'tracking' ? <Check className="w-3.5 h-3.5 text-[#006B3C]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'tracking' ? 'Copied' : 'Copy ID'}</span>
                    </button>
                    <a
                      href={`mailto:${submittedRecord.desk}?subject=${encodeURIComponent(
                        `[${submittedRecord.trackingId}] ${submittedRecord.subject}`
                      )}&body=${encodeURIComponent(submittedRecord.body)}`}
                      className="px-3 py-1.5 rounded-lg bg-[#006B3C] hover:bg-[#004d2b] text-xs font-bold text-white inline-flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#e8b84b]" />
                      <span>Also Open in Email App</span>
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="text-xs font-bold text-[#006B3C] hover:underline cursor-pointer"
                >
                  ← Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#1d3326]">Full Name *</label>
                    <input
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g., Dr. Iniobong Akpan"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-[#cfdcd3] text-sm focus:border-[#006B3C] focus:ring-2 focus:ring-[#006B3C]/15 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#1d3326]">Email Address *</label>
                    <input
                      required
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-[#cfdcd3] text-sm focus:border-[#006B3C] focus:ring-2 focus:ring-[#006B3C]/15 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#1d3326]">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-[#cfdcd3] text-sm focus:border-[#006B3C] focus:ring-2 focus:ring-[#006B3C]/15 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#1d3326]">JAMB / Matric / Staff ID (Optional)</label>
                    <input
                      value={referenceId}
                      onChange={(e) => setReferenceId(e.target.value)}
                      placeholder="e.g., FUA/2026/AGR/0142"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-[#cfdcd3] text-sm focus:border-[#006B3C] focus:ring-2 focus:ring-[#006B3C]/15 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#1d3326]">Target Institutional Desk *</label>
                  <select
                    value={targetDesk}
                    onChange={(e) => setTargetDesk(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-[#cfdcd3] text-sm font-medium focus:border-[#006B3C] focus:ring-2 focus:ring-[#006B3C]/15 focus:outline-none"
                  >
                    {OFFICIAL_EMAILS.map((d) => (
                      <option key={d.email} value={d.email}>
                        {d.label} — {d.email}
                      </option>
                    ))}
                  </select>
                  {activeDeskInfo && (
                    <div className="text-[11.5px] text-[#47594e] pt-0.5">
                      Routed to: <strong className="text-[#004d2b]">{activeDeskInfo.office}</strong> · {activeDeskInfo.purpose}
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#1d3326]">Subject</label>
                  <input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Brief summary of your enquiry"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-[#cfdcd3] text-sm focus:border-[#006B3C] focus:ring-2 focus:ring-[#006B3C]/15 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#1d3326]">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide clear details so the assigned university desk can assist you promptly..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-[#cfdcd3] text-sm focus:border-[#006B3C] focus:ring-2 focus:ring-[#006B3C]/15 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-[11.5px] text-[#47594e]">
                    Protected under FUATech NDPA 2023 Data Privacy Policy.
                  </span>
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#006B3C] text-white text-xs font-bold hover:bg-[#004d2b] transition-colors inline-flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Send className="w-4 h-4 text-[#e8b84b]" />
                    <span>Dispatch Official Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Campus Location, Interactive Map & Quick Self-Service */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-gradient-to-br from-[#004d2b] via-[#043d23] to-[#062516] text-white p-6 sm:p-7 space-y-5 shadow-lg border border-[#0b683d]/40">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e8b84b]">
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Campus Location &amp; Access</span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold">Visiting FUATech, Obio Akpa</h3>
                <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                  Situated in Obio Akpa, Oruk Anam Local Government Area, Akwa Ibom State — accessible from Uyo, Abak, and Ikot Ekpene via the Abak–Obio Akpa–Ekparakwa corridor.
                </p>
              </div>

              {/* Embedded Interactive Campus Map */}
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#042415] h-48 relative">
                <iframe
                  title="FUATech Obio Akpa Campus Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=7.715%2C4.935%2C7.788%2C4.992&layer=mapnik&marker=4.9628%2C7.7510"
                  className="w-full h-full border-0 opacity-95"
                  loading="lazy"
                />
              </div>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/10 text-xs space-y-2">
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-[#e8b84b] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-emerald-200/80">Postal Address:</span>{' '}
                    <strong className="text-white">{FUATECH_IDENTITY.pmb}</strong>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#e8b84b] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-emerald-200/80">GPS Coordinates:</span>{' '}
                    <strong className="font-mono text-white">4.9628° N, 7.7510° E</strong>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#e8b84b] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-emerald-200/80">Visitor Reception:</span>{' '}
                    <strong className="text-white">Mon – Fri, 8:00 AM – 4:00 PM WAT</strong>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=4.9628,7.7510"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#C8962A] hover:bg-[#e8b84b] text-[#062516] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/campus-life"
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Campus Life</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#e8b84b]" />
                </Link>
              </div>
            </div>

            {/* Quick Self-Service Card */}
            <div className="fua-glass-card rounded-3xl p-6 border border-[#d3e0d7] space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">Instant Self-Service</div>
              <div className="text-sm font-bold text-[#004d2b]">Need an immediate answer?</div>
              <div className="space-y-2">
                {[
                  { label: 'Admissions, Remita & Portal FAQs', to: '/faq', desc: 'Instant answers to common questions' },
                  { label: 'Certificate & Transcript Verification', to: '/verification', desc: 'Employer, WES & Embassy QR check' },
                  { label: 'Student Complaints & SERVICOM', to: '/student-complaints', desc: 'Confidential escalation & welfare desk' },
                  { label: 'People & Principal Officers Directory', to: '/people', desc: 'Browse Senate, Deans & Registry' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group flex items-center justify-between gap-3 p-3 rounded-xl bg-white/75 hover:bg-[#e8f5ee] border border-[#dce6df] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#004d2b] group-hover:text-[#006B3C] truncate">{item.label}</div>
                      <div className="text-[11px] text-[#47594e] truncate">{item.desc}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#006B3C] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Searchable Official @fuatech.edu.ng Directory */}
        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-[#C8962A]">Verified Institutional Mailboxes</div>
              <h2 className="font-editorial text-3xl font-semibold text-[#004d2b]">
                Official @fuatech.edu.ng Email Directory ({OFFICIAL_EMAILS.length})
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#525e57] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={deskSearch}
                onChange={(e) => setDeskSearch(e.target.value)}
                placeholder="Search office, desk, or email..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#d3e0d7] text-xs sm:text-sm focus:border-[#006B3C] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCatFilter(c)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  catFilter === c
                    ? 'bg-[#004d2b] text-white border-[#004d2b] shadow-sm'
                    : 'bg-white/85 border-[#d3e0d7] text-[#3d4d44] hover:border-[#006B3C] hover:bg-[#e8f5ee]'
                }`}
              >
                {c === 'ALL' ? `All Desks (${OFFICIAL_EMAILS.length})` : c}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {desks.map((d) => {
              const style = CATEGORY_STYLE[d.category];
              const DeskIcon = style.Icon;

              return (
                <div
                  key={d.email}
                  className="group relative p-5 rounded-2xl border backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg flex flex-col justify-between gap-4 overflow-hidden"
                  style={{
                    background: `linear-gradient(145deg, rgba(${style.rgb}, 0.11) 0%, rgba(255, 255, 255, 0.8) 58%, rgba(${style.rgb}, 0.06) 100%)`,
                    borderColor: `rgba(${style.rgb}, 0.24)`,
                    boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 6px 18px -12px rgba(${style.rgb}, 0.3)`,
                  }}
                >
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] opacity-85 group-hover:opacity-100 transition-opacity"
                    style={{ background: `linear-gradient(90deg, ${style.accent}, rgba(${style.rgb}, 0.35))` }}
                  />

                  <div className="relative space-y-2.5 pt-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-block px-2.5 py-0.5 rounded-md text-[10.5px] font-bold"
                        style={{
                          backgroundColor: `rgba(${style.rgb}, 0.13)`,
                          color: style.deep,
                          border: `1px solid rgba(${style.rgb}, 0.2)`,
                        }}
                      >
                        {d.category}
                      </span>
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `rgba(${style.rgb}, 0.14)`,
                          color: style.accent,
                        }}
                      >
                        <DeskIcon className="w-4 h-4" strokeWidth={2} />
                      </div>
                    </div>

                    <h3 className="text-sm font-bold text-[#14231b] leading-snug">{d.label}</h3>
                    <p className="text-xs text-[#47594e] leading-relaxed">{d.purpose}</p>
                  </div>

                  <div
                    className="relative pt-3 border-t space-y-2.5"
                    style={{ borderColor: `rgba(${style.rgb}, 0.16)` }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${d.email}`}
                        className="font-mono text-xs font-bold hover:underline truncate"
                        style={{ color: style.accent }}
                      >
                        {d.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(d.email, d.email)}
                        className="p-1.5 rounded-lg bg-white/80 hover:bg-white border border-[#d3e0d7] text-[#004d2b] cursor-pointer shrink-0"
                        title="Copy email address"
                      >
                        {copiedKey === d.email ? <Check className="w-3.5 h-3.5 text-[#006B3C]" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#47594e]">
                      <span className="truncate">{d.office}</span>
                      <button
                        type="button"
                        onClick={() => scrollToForm(d.email, `Enquiry for ${d.label}`)}
                        className="font-bold shrink-0 inline-flex items-center gap-1 hover:underline cursor-pointer"
                        style={{ color: style.accent }}
                      >
                        <span>Message</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {desks.length === 0 && (
            <div className="p-8 text-center rounded-2xl bg-white border border-[#d3e0d7] space-y-2">
              <div className="text-sm font-bold text-[#004d2b]">No matching institutional desks found</div>
              <p className="text-xs text-[#47594e]">Try a different keyword or reset the category filter.</p>
            </div>
          )}
        </section>

        {/* Bottom FAQ CTA Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-[#004d2b] via-[#006B3C] to-[#004d2b] text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#e8b84b]">Frequently Asked Questions</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
              Looking for JAMB CAPS, Cut-Off Marks, or Portal Login Help?
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85">
              Visit our searchable FAQ hub for step-by-step answers on undergraduate admissions, Remita RRR payments, EduERP registration, and official transcripts.
            </p>
          </div>
          <Link
            to="/faq"
            className="min-h-[46px] px-6 py-3 rounded-xl bg-[#C8962A] hover:bg-[#e8b84b] text-[#062516] text-xs font-bold inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Open FUATech FAQ Hub</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
};
