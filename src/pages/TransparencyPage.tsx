import React, { useState } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import {
  Scale,
  CheckCircle2,
  ShieldCheck,
  Mail,
  Plus,
  Trash2,
  Lock,
  Unlock,
  RotateCcw,
  Building2,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useInstitution } from '../context/InstitutionContext';
import { TransparencyDisclosure } from '../data/institutionalData';

export const TransparencyPage: React.FC = () => {
  const { disclosures, addDisclosure, deleteDisclosure, resetDisclosures } = useInstitution();
  const [cat, setCat] = useState<'ALL' | TransparencyDisclosure['category']>('ALL');
  const [officerMode, setOfficerMode] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

  const [title, setTitle] = useState('');
  const [refNo, setRefNo] = useState('FUATech/FOI/2026/07');
  const [category, setCategory] = useState<TransparencyDisclosure['category']>('Governance & Council');
  const [summary, setSummary] = useState('');

  const categories: ('ALL' | TransparencyDisclosure['category'])[] = [
    'ALL',
    'Governance & Council',
    'Academic & NUC',
    'Finance & Budget',
    'Procurement & BPP',
    'TETFund & Capital',
    'Enrollment Census',
  ];

  const filtered = cat === 'ALL' ? disclosures : disclosures.filter((d) => d.category === cat);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    addDisclosure({
      id: `tr-${Date.now()}`,
      refNo: refNo.trim() || `FUATech/FOI/2026/${disclosures.length + 1}`,
      title: title.trim(),
      category,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      summary: summary.trim(),
      verifications: ['Published via Authorized Transparency Officer', 'FOIA 2011 Compliant'],
      custodian: 'Registry Legal & Transparency Desk (foi@fuatech.edu.ng)',
    });
    setTitle('');
    setSummary('');
    setShowAdd(false);
  };

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Governance', to: '/about' }, { label: 'Institutional Transparency' }]}
        badge="Federal Ministry of Education (FTIGTP) • FOIA 2011 & BPP Public Register"
        title="Institutional Transparency & Public Disclosures"
        subtitle="Proactive publication of FUATech’s statutory governance records, NUC CCMAS accreditation status, Remita TSA fee schedules, TETFund projects, and procurement oversight."
        actions={
          <>
            <a
              href="mailto:foi@fuatech.edu.ng"
              className="px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] inline-flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4" />
              <span>Submit FOI Request (foi@fuatech.edu.ng)</span>
            </a>
            <button
              type="button"
              onClick={() => setOfficerMode(!officerMode)}
              className="px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {officerMode ? <Unlock className="w-4 h-4 text-[#e8b84b]" /> : <Lock className="w-4 h-4 text-[#e8b84b]" />}
              <span>{officerMode ? 'Transparency Officer Active' : 'Authorized Officer Mode'}</span>
            </button>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {officerMode && (
          <div className="p-5 rounded-2xl bg-[#faf3e1] border border-[#C8962A]/60 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-bold text-[#004d2b]">Statutory Disclosures Management Active</div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAdd(!showAdd)}
                  className="px-3.5 py-2 rounded-lg bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Statutory Disclosure</span>
                </button>
                <button
                  type="button"
                  onClick={resetDisclosures}
                  className="px-3.5 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs font-bold text-[#004d2b] inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Baseline</span>
                </button>
              </div>
            </div>
            {showAdd && (
              <form onSubmit={handleAdd} className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-[#C8962A]/30">
                <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Disclosure Title *" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <input value={refNo} onChange={(e) => setRefNo(e.target.value)} placeholder="Reference No." className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs font-mono" />
                <select value={category} onChange={(e) => setCategory(e.target.value as TransparencyDisclosure['category'])} className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs">
                  {categories.filter((c) => c !== 'ALL').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input required value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Public summary *" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <div className="sm:col-span-2 flex justify-end">
                  <button type="submit" className="px-5 py-2 rounded-lg bg-[#004d2b] text-white text-xs font-bold cursor-pointer">
                    Publish Official Disclosure
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                cat === c ? 'bg-[#004d2b] text-white' : 'bg-white border border-[#d9dfd9] text-[#525e57] hover:text-[#004d2b]'
              }`}
            >
              {c === 'ALL' ? `All Federal Records (${disclosures.length})` : c}
            </button>
          ))}
        </div>

        {/* Disclosure Cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <div key={item.id} className="p-6 rounded-2xl bg-white border border-[#d9dfd9] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="px-2.5 py-0.5 rounded bg-[#e8f5ee] text-[#006B3C] font-bold">{item.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[#C8962A]">{item.refNo}</span>
                    {officerMode && (
                      <button type="button" onClick={() => deleteDisclosure(item.id)} className="text-red-600 cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <h2 className="font-editorial text-xl font-semibold text-[#004d2b] leading-snug">{item.title}</h2>
                <p className="text-xs sm:text-sm text-[#525e57] leading-relaxed">{item.summary}</p>
                <div className="space-y-1.5 pt-1">
                  {item.verifications.map((v) => (
                    <div key={v} className="flex items-center gap-2 text-xs text-[#1a1a1a]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#006B3C] shrink-0" />
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-3 border-t border-[#eceee9] flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#525e57]">
                <span>Custodian: <strong className="text-[#004d2b]">{item.custodian}</strong></span>
                <span className="font-semibold">{item.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* FOI Desk, ACTU & Federal Oversight */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
            <div className="flex items-center gap-2 text-[#004d2b] font-bold text-sm">
              <Scale className="w-4 h-4 text-[#C8962A]" />
              <span>Freedom of Information (FOI) Desk</span>
            </div>
            <p className="text-xs text-[#525e57] leading-relaxed">
              Pursuant to the Freedom of Information Act (2011), certified public copies are fulfilled within a statutory turnaround of <strong>Seven (7) Working Days</strong>.
            </p>
            <div className="text-xs space-y-1">
              <div><strong>Email:</strong> <a href="mailto:foi@fuatech.edu.ng" className="text-[#006B3C] font-bold underline">foi@fuatech.edu.ng</a></div>
              <div className="text-[#525e57]">Registry Legal Division, Senate Building, Obio Akpa</div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
            <div className="flex items-center gap-2 text-[#004d2b] font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-[#C8962A]" />
              <span>Anti-Corruption &amp; Transparency Unit (ACTU)</span>
            </div>
            <p className="text-xs text-[#525e57] leading-relaxed">
              Operating under ICPC statutory guidelines to uphold integrity, prevent academic/financial misconduct, and protect whistleblowers.
            </p>
            <div className="text-xs space-y-1.5">
              <div><strong>Confidential Desk:</strong> <a href="mailto:actu@fuatech.edu.ng" className="text-[#006B3C] font-bold underline">actu@fuatech.edu.ng</a></div>
              <Link to="/complaints" className="inline-block font-bold text-[#C8962A] hover:underline">
                Open 256-Bit Encrypted Whistle-Blowing Portal
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#004d2b] text-white space-y-3">
            <div className="flex items-center gap-2 text-[#e8b84b] font-bold text-sm">
              <Building2 className="w-4 h-4" />
              <span>Federal Oversight Agencies</span>
            </div>
            <ul className="space-y-2 text-xs text-emerald-100/90">
              <li>• Federal Ministry of Education (FTIGTP)</li>
              <li>• National Universities Commission (NUC)</li>
              <li>• Tertiary Education Trust Fund (TETFund)</li>
              <li>• Joint Admissions &amp; Matriculation Board (JAMB)</li>
              <li>• Bureau of Public Procurement (BPP) &amp; ICPC</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
