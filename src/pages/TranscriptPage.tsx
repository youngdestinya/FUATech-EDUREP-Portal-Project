import React, { useState } from 'react';
import { Send, CheckCircle2, Globe } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { formatNaira } from '../data/fuatechData';
import { PageHero } from '../components/PageHero';
import { OfficialTranscriptDocument } from '../components/OfficialCredentials';

export const TranscriptPage: React.FC = () => {
  const { session, students, activeStudent, setActiveStudentId } = usePortal();
  const isStudent = session?.role === 'student';

  const [copyType, setCopyType] = useState<'official' | 'personal'>('official');
  const [dispatchMode, setDispatchMode] = useState<'electronic' | 'domestic' | 'international'>('electronic');
  const [recipientOrg, setRecipientOrg] = useState('World Education Services (WES) — Toronto, Canada');
  const [recipientRef, setRecipientRef] = useState('WES-REF-892410 • transcripts@wes.org');
  const [dispatched, setDispatched] = useState(false);

  const baseFee = copyType === 'official' ? 15000 : 10000;
  const dispatchFee = dispatchMode === 'electronic' ? 5000 : dispatchMode === 'domestic' ? 12000 : 42000;
  const totalFee = baseFee + dispatchFee;
  const trackingId = `FUA-TRN-2026-${activeStudent.matricNo.slice(-4)}`;

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'Registry & Verification', to: '/verification' }, { label: 'Official E-Transcript Portal' }]}
        badge="Office of the Registrar · Automated Academic Transcript Dispatch Engine"
        title="Official E-Transcript Application, WES Dispatch & Printable Ledger"
        subtitle="Cryptographically signed official transcripts with live 5.00 NUC CGPA computation, instant QR verification, Remita TSA settlement, and single-page A4 print preview."
        compact
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Scholar Switcher (Staff / Demo Mode) */}
        {!isStudent && (
          <div className="no-print fua-glass-card rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">
              Select Active FUATech Scholar Record ({students.length} Verified Learners)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {students.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActiveStudentId(s.id);
                    setDispatched(false);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center justify-between gap-2 text-left min-w-0 ${
                    s.id === activeStudent.id
                      ? 'bg-[#004d2b] text-white ring-2 ring-[#C8962A]'
                      : 'bg-white border border-[#c5d9cd] text-[#004d2b] hover:bg-[#e8f5ee]'
                  }`}
                >
                  <span className="truncate">
                    {s.facultyCode} — {s.fullName.split(' ')[0]}
                  </span>
                  <span className={`font-mono text-[11px] shrink-0 ${s.id === activeStudent.id ? 'text-[#e8b84b]' : 'text-[#47594e]'}`}>
                    {s.matricNo}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Application & Dispatch Wizard (hidden in print) */}
          <div className="no-print lg:col-span-4 min-w-0 fua-glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2 font-editorial font-bold text-lg text-[#004d2b]">
              <Globe className="w-5 h-5 text-[#006B3C]" />
              Configure Transcript Dispatch
            </div>

            <div className="space-y-2 text-xs">
              <label className="font-bold text-[#004d2b] block">1. Transcript Copy Type</label>
              {[
                { id: 'official', label: 'Official Copy (Direct to Institution / WES)', price: 15000 },
                { id: 'personal', label: 'Student Personal Reference Copy', price: 10000 },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCopyType(opt.id as 'official' | 'personal')}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center gap-2 ${
                    copyType === opt.id
                      ? 'bg-[#004d2b] text-white border-[#C8962A]'
                      : 'bg-white border-[#c5d9cd] text-[#102419]'
                  }`}
                >
                  <span className="font-semibold">{opt.label}</span>
                  <span className="font-extrabold shrink-0">{formatNaira(opt.price)}</span>
                </button>
              ))}
            </div>

            <div className="space-y-2 text-xs">
              <label className="font-bold text-[#004d2b] block">2. Dispatch &amp; Courier Channel</label>
              {[
                { id: 'electronic', label: 'Encrypted Electronic Dispatch (WES / Portal)', price: 5000 },
                { id: 'domestic', label: 'Nigerian Domestic Courier (DHL / GIGL)', price: 12000 },
                { id: 'international', label: 'International Express Courier (DHL Global)', price: 42000 },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDispatchMode(opt.id as typeof dispatchMode)}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center gap-2 ${
                    dispatchMode === opt.id
                      ? 'bg-[#006B3C] text-white border-[#006B3C]'
                      : 'bg-white border-[#c5d9cd] text-[#102419]'
                  }`}
                >
                  <span className="font-semibold">{opt.label}</span>
                  <span className="font-extrabold shrink-0">+{formatNaira(opt.price)}</span>
                </button>
              ))}
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-[#004d2b] block mb-1">Receiving Institution / Agency</label>
                <input
                  value={recipientOrg}
                  onChange={(e) => setRecipientOrg(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#c5d9cd]"
                />
              </div>
              <div>
                <label className="font-bold text-[#004d2b] block mb-1">WES / Evaluation Ref &amp; Official Email</label>
                <input
                  value={recipientRef}
                  onChange={(e) => setRecipientRef(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#c5d9cd]"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#c5d9cd] flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] font-bold uppercase text-[#47594e]">Total Remita TSA Fee</div>
                <div className="text-xl font-extrabold text-[#006B3C] tabular-nums">{formatNaira(totalFee)}</div>
              </div>
              <div className="text-right text-[11px] font-mono text-[#47594e]">
                <div>Tracking ID</div>
                <strong className="text-[#004d2b]">{trackingId}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDispatched(true)}
              className="w-full min-h-[46px] rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#e8b84b]" /> Generate &amp; Queue Encrypted E-Transcript
            </button>

            {dispatched && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-[#006B3C] font-semibold flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Transcript <strong>{trackingId}</strong> sealed with SHA-256 signature and queued for{' '}
                  <strong>{recipientOrg}</strong>.
                </span>
              </div>
            )}
          </div>

          {/* Right Single-Page A4 Printable Official Transcript */}
          <div className="lg:col-span-8 min-w-0">
            <OfficialTranscriptDocument
              student={activeStudent}
              copyType={copyType}
              recipientOrg={recipientOrg}
              trackingId={trackingId}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
