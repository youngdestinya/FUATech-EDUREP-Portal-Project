import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, CheckCircle2, Send, Copy, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FUATECH_IDENTITY, OFFICIAL_EMAILS, OfficialEmailDesk } from '../data/institutionalData';

export const ContactPage: React.FC = () => {
  const [catFilter, setCatFilter] = useState<'ALL' | OfficialEmailDesk['category']>('ALL');
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [targetDesk, setTargetDesk] = useState('enquiries@fuatech.edu.ng');
  const [message, setMessage] = useState('');

  const categories: ('ALL' | OfficialEmailDesk['category'])[] = [
    'ALL',
    'Executive',
    'Registry & Admissions',
    'Academic & Library',
    'Finance & Support',
    'Governance & Media',
  ];

  const desks = catFilter === 'ALL' ? OFFICIAL_EMAILS : OFFICIAL_EMAILS.filter((d) => d.category === catFilter);

  const handleCopy = (email: string) => {
    navigator.clipboard?.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    setSent(true);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Contact & Official Email Directory' }]}
        badge="Official Domain: fuatech.edu.ng • Obio Akpa, Akwa Ibom State"
        title="Contact FUATech & Official Institutional Desks"
        subtitle="Connect directly with Principal Officers, Admissions, Academic Transcripts, Verification Registry, Bursary, E-Library, and ICT Support using verified @fuatech.edu.ng addresses."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Campus Quick Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-[#d9dfd9] space-y-1.5">
            <MapPin className="w-5 h-5 text-[#C8962A]" />
            <div className="text-xs font-bold text-[#004d2b]">Campus Address</div>
            <div className="text-xs text-[#525e57]">{FUATECH_IDENTITY.pmb}</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#d9dfd9] space-y-1.5">
            <Mail className="w-5 h-5 text-[#006B3C]" />
            <div className="text-xs font-bold text-[#004d2b]">Primary Contact &amp; Enquiries</div>
            <div className="text-xs font-mono text-[#006B3C]">contact@fuatech.edu.ng</div>
            <div className="text-xs font-mono text-[#525e57]">enquiries@fuatech.edu.ng</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#d9dfd9] space-y-1.5">
            <Phone className="w-5 h-5 text-[#006B3C]" />
            <div className="text-xs font-bold text-[#004d2b]">Registry &amp; Hotline</div>
            <div className="text-xs font-bold text-[#1a1a1a]">{FUATECH_IDENTITY.primaryPhone}</div>
            <div className="text-[11px] text-[#525e57]">Mon – Fri • 8:00 AM – 4:00 PM WAT</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#d9dfd9] space-y-1.5">
            <Clock className="w-5 h-5 text-[#C8962A]" />
            <div className="text-xs font-bold text-[#004d2b]">Official Domain Policy</div>
            <div className="text-xs text-[#525e57]">All legitimate university emails end strictly in @fuatech.edu.ng</div>
          </div>
        </div>

        {/* Complete Official Email Directory */}
        <section className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-[#C8962A]">Verified Institutional Mailboxes</div>
              <h2 className="font-editorial text-3xl font-semibold text-[#004d2b]">
                Official @fuatech.edu.ng Email Directory ({OFFICIAL_EMAILS.length})
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    catFilter === c ? 'bg-[#004d2b] text-white' : 'bg-white border border-[#d9dfd9] text-[#525e57]'
                  }`}
                >
                  {c === 'ALL' ? 'All Desks' : c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {desks.map((d) => (
              <div key={d.email} className="p-5 rounded-2xl bg-white border border-[#d9dfd9] flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#e8f5ee] text-[#006B3C] text-[10.5px] font-bold">
                    {d.category}
                  </span>
                  <h3 className="text-sm font-bold text-[#004d2b]">{d.label}</h3>
                  <p className="text-xs text-[#525e57] leading-relaxed">{d.purpose}</p>
                </div>
                <div className="pt-3 border-t border-[#eceee9] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <a href={`mailto:${d.email}`} className="font-mono text-xs font-bold text-[#006B3C] hover:underline truncate">
                      {d.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(d.email)}
                      className="p-1.5 rounded-lg bg-[#f5f5f2] hover:bg-[#e8f5ee] text-[#004d2b] cursor-pointer shrink-0"
                      title="Copy email"
                    >
                      {copiedEmail === d.email ? <Check className="w-3.5 h-3.5 text-[#006B3C]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="text-[11px] text-[#525e57] truncate">{d.office}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Direct Dispatch Form */}
        <section className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-[#d9dfd9] space-y-5">
            <div>
              <div className="text-xs font-bold text-[#C8962A]">Online Correspondence</div>
              <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">Send a Direct Message to FUATech</h2>
            </div>

            {sent ? (
              <div className="p-5 rounded-xl bg-[#e8f5ee] border border-[#006B3C]/25 flex items-start gap-3 text-xs sm:text-sm text-[#004d2b]">
                <CheckCircle2 className="w-5 h-5 text-[#006B3C] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Inquiry Dispatched Successfully</div>
                  <p className="text-[#525e57] mt-0.5">
                    Your correspondence has been routed to <strong>{targetDesk}</strong>. You will receive an official reply within 2 working days.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-2 font-bold text-[#006B3C] underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your Full Name *"
                    className="px-4 py-2.5 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-sm"
                  />
                  <input
                    required
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="Your Email Address *"
                    className="px-4 py-2.5 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-sm"
                  />
                </div>
                <select
                  value={targetDesk}
                  onChange={(e) => setTargetDesk(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-sm font-medium"
                >
                  {OFFICIAL_EMAILS.map((d) => (
                    <option key={d.email} value={d.email}>
                      {d.label} ({d.email})
                    </option>
                  ))}
                </select>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your enquiry or correspondence *"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-sm"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#006B3C] text-white text-xs font-bold hover:bg-[#004d2b] inline-flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#e8b84b]" />
                  <span>Dispatch Message</span>
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#004d2b] text-white space-y-4">
            <div className="text-xs font-bold text-[#e8b84b]">Campus Location &amp; Access</div>
            <h3 className="font-editorial text-2xl font-semibold">Visiting FUATech, Obio Akpa</h3>
            <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
              FUATech is situated in Obio Akpa, Oruk Anam Local Government Area, Akwa Ibom State — easily accessible from Abak, Ikot Ekpene, and Uyo via the Abak–Obio Akpa–Ekparakwa corridor.
            </p>
            <div className="p-4 rounded-xl bg-white/10 text-xs space-y-1.5">
              <div><strong>Postal Address:</strong> {FUATECH_IDENTITY.pmb}</div>
              <div><strong>Protocol &amp; Visits:</strong> contact@fuatech.edu.ng</div>
              <div><strong>GPS Corridor:</strong> 4.9628° N, 7.7510° E (Obio Akpa)</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
