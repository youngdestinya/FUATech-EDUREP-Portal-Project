import React, { useState, useMemo } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { Search, ChevronDown, HelpCircle, Mail, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FAQ_ITEMS, type FAQItem } from '../data/institutionalData';

const CATEGORY_ACTION_MAP: Record<FAQItem['category'], { label: string; to: string }> = {
  Admissions: { label: 'Open 2026/2027 Admissions Hub', to: '/admissions' },
  'EduERP & Portal': { label: 'Launch Enterprise EduERP', to: '/eportal' },
  'Fees & Remita': { label: 'Open Student Portal & Fee Ledger', to: '/student-portal' },
  'M365 Email & ICT': { label: 'Open Microsoft 365 Cloud Portal', to: '/m365' },
  'Transcripts & Verification': { label: 'Verify Certificate or Transcript', to: '/verification' },
  'Campus Life': { label: 'Contact SERVICOM & Student Support', to: '/student-complaints' },
};

const SUPPLEMENTAL_FAQS: FAQItem[] = [
  {
    id: 'faq-servicom-pin',
    category: 'Campus Life',
    question: 'How do I file an anonymous complaint or track a SERVICOM grievance?',
    answer:
      'Visit the Student Complaints & SERVICOM Ombudsman Desk (/student-complaints), toggle "100% Anonymous Whistleblower Mode", select your category, and submit. You will receive a unique Ticket ID and a 4-digit Confidentiality PIN with a printable receipt to track live 4-stage resolution progress.',
  },
  {
    id: 'faq-ndpa-consent',
    category: 'EduERP & Portal',
    question: 'How does FUATech protect my personal data under the NDPA 2023?',
    answer:
      'FUATech operates in full compliance with the Nigeria Data Protection Act (NDPA) 2023 and NDPC GAID 2025. You can review our 12-clause Privacy Policy (/privacy), manage or withdraw optional consents at any time in the live Consent Preference Centre (/consent-policy), or email dpo@fuatech.edu.ng for a 30-day DSAR request.',
  },
  {
    id: 'faq-a4-transcript-print',
    category: 'Transcripts & Verification',
    question: 'Can employers or WES verify and print an official FUATech certificate or transcript online?',
    answer:
      'Yes. On the Unified Verification Portal (/verification), employers, embassies, and WES officers can switch between "Certificate & Degree Verification" and "Transcript Verification & Preview", enter any Matriculation Number, Certificate Serial, or Tracking Reference, verify the SHA-256 hash and QR code, and print a clean single-page A4 document.',
  },
];

export const FAQPage: React.FC = () => {
  const allFaqs = useMemo(() => [...FAQ_ITEMS, ...SUPPLEMENTAL_FAQS], []);
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'ALL' | FAQItem['category']>('ALL');
  const [openId, setOpenId] = useState<string | null>(allFaqs[0]?.id || null);

  const categories: ('ALL' | FAQItem['category'])[] = [
    'ALL',
    'Admissions',
    'EduERP & Portal',
    'Fees & Remita',
    'M365 Email & ICT',
    'Transcripts & Verification',
    'Campus Life',
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allFaqs.filter((item) => {
      if (cat !== 'ALL' && item.category !== cat) return false;
      if (!q) return true;
      return item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    });
  }, [allFaqs, query, cat]);

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'Frequently Asked Questions' }]}
        badge="FUATech Knowledge & Support Desk"
        title="Frequently Asked Questions"
        subtitle="Searchable official answers covering 2026/2027 admissions, Remita TSA fees, Enterprise EduERP, Microsoft 365 webmail, Hybrid LMS, iTranscript verification, SERVICOM complaints, and NDPA 2023 data privacy."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Search & Category Filter Pills */}
        <div className="fua-glass-card p-5 rounded-3xl space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#47594e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g. cut-off, Remita, M365, transcript, SERVICOM, NDPA, hostel)..."
              className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-white border border-[#c5d9cd] text-sm focus:border-[#004d2b] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  cat === c
                    ? 'bg-[#004d2b] text-white'
                    : 'bg-white border border-[#c5d9cd] text-[#004d2b] hover:bg-[#e8f5ee]'
                }`}
              >
                {c === 'ALL' ? `All Topics (${allFaqs.length})` : c}
              </button>
            ))}
          </div>
        </div>

        {/* Direct Portal Module Action Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
          {[
            { label: 'Admissions Hub', to: '/admissions' },
            { label: 'ePortal & EduERP', to: '/eportal' },
            { label: 'Verify Credentials', to: '/verification' },
            { label: 'Microsoft 365 Mail', to: '/m365' },
            { label: 'SERVICOM Complaints', to: '/student-complaints' },
            { label: 'Privacy & Consent', to: '/consent-policy' },
          ].map((ql) => (
            <Link
              key={ql.to}
              to={ql.to}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-[#c5d9cd] hover:border-[#004d2b] text-[#004d2b] font-semibold flex items-center justify-between gap-2 transition-colors"
            >
              <span className="truncate">{ql.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C8962A] shrink-0" />
            </Link>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="fua-glass-card rounded-2xl p-8 text-center text-sm text-[#47594e]">
              No FAQ matched <strong className="text-[#004d2b]">"{query}"</strong>. Try another keyword or contact our helpdesk below.
            </div>
          )}
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            const action = CATEGORY_ACTION_MAP[item.category];
            return (
              <div key={item.id} className="fua-glass-card rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#C8962A] mb-0.5">
                      {item.category}
                    </div>
                    <div className="font-semibold text-sm sm:text-base text-[#004d2b]">{item.question}</div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-[#006B3C] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-[#d3e0d7] space-y-3 text-xs sm:text-sm text-[#3d4d44] leading-relaxed">
                    <p>{item.answer}</p>
                    {action && (
                      <Link
                        to={action.to}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006B3C] hover:underline"
                      >
                        <span>{action.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-6 rounded-3xl bg-[#004d2b] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-[#e8b84b] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <div className="font-bold">Still have a question?</div>
              <div className="text-emerald-100/85">
                Email <a href="mailto:enquiries@fuatech.edu.ng" className="text-[#e8b84b] font-bold underline">enquiries@fuatech.edu.ng</a> or visit our full Contact Directory.
              </div>
            </div>
          </div>
          <Link to="/contact" className="shrink-0 min-h-[42px] px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#062516] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#e8b84b]">
            <Mail className="w-3.5 h-3.5" />
            <span>Contact FUATech</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
