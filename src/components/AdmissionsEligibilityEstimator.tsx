import React, { useMemo, useState } from 'react';
import { SiteLink as Link } from './SiteLink';
import {
  Calculator,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  ArrowRight,
  SlidersHorizontal,
  Building2,
  Landmark,
} from 'lucide-react';
import { ALL_PROGRAMMES, ACADEMIC_FACULTIES } from '../data/institutionalData';

const UTME_SUBJECT_OPTIONS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Agricultural Science',
  'Economics',
  'Geography',
  'Government',
  'Commerce',
  'Accounting',
];

function parseNaira(estimate: string): number {
  const match = estimate.replace(/,/g, '').match(/(\d{5,7})/);
  return match ? Number(match[1]) : 115000;
}

function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export const AdmissionsEligibilityEstimator: React.FC = () => {
  const [utmeScore, setUtmeScore] = useState<number>(215);
  const [entryMode, setEntryMode] = useState<'UTME' | 'DE'>('UTME');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['Mathematics', 'Physics', 'Chemistry']);
  const [facultyFilter, setFacultyFilter] = useState<string>('ALL');
  const [includeHostel, setIncludeHostel] = useState<boolean>(true);
  const [applyNelfund, setApplyNelfund] = useState<boolean>(false);
  const [selectedProgSlug, setSelectedProgSlug] = useState<string>('');

  const toggleSubject = (subj: string) => {
    setSelectedSubjects((prev) => {
      if (prev.includes(subj)) {
        return prev.length > 1 ? prev.filter((s) => s !== subj) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), subj];
      }
      return [...prev, subj];
    });
  };

  const qualifyingProgrammes = useMemo(() => {
    return ALL_PROGRAMMES.filter((prog) => {
      if (facultyFilter !== 'ALL' && prog.facultyId !== facultyFilter) return false;
      const meetsScore = entryMode === 'DE' ? true : utmeScore >= prog.utmeCutOff;
      if (!meetsScore) return false;

      // Match at least 2 of the applicant's selected subjects against the programme's UTME subject list
      const reqText = prog.utmeSubjects.join(' ').toLowerCase();
      const matchedCount = selectedSubjects.filter((s) => {
        const lower = s.toLowerCase();
        if (lower === 'agricultural science') return reqText.includes('agric') || reqText.includes('biology');
        if (lower === 'government') return reqText.includes('government') || reqText.includes('social');
        if (lower === 'accounting') return reqText.includes('account') || reqText.includes('commerce') || reqText.includes('economics');
        return reqText.includes(lower);
      }).length;

      return matchedCount >= 2;
    }).sort((a, b) => b.utmeCutOff - a.utmeCutOff);
  }, [utmeScore, entryMode, selectedSubjects, facultyFilter]);

  const activeProgramme = useMemo(() => {
    return (
      qualifyingProgrammes.find((p) => p.slug === selectedProgSlug) ||
      qualifyingProgrammes[0] ||
      ALL_PROGRAMMES[0]
    );
  }, [qualifyingProgrammes, selectedProgSlug]);

  const tuitionNum = parseNaira(activeProgramme.tuitionEstimate);
  const screeningFee = 2000;
  const acceptanceFee = 35000;
  const hostelFee = includeHostel ? 45000 : 0;
  const grossTotal = screeningFee + acceptanceFee + tuitionNum + hostelFee;
  const nelfundCovered = applyNelfund ? tuitionNum : 0;
  const outOfPocket = Math.max(0, grossTotal - nelfundCovered);

  return (
    <section className="rounded-3xl bg-white border border-[#d3e0d7] shadow-sm overflow-hidden">
      {/* Header Banner */}
      <div className="px-6 sm:px-8 py-6 bg-gradient-to-r from-[#004d2b] via-[#005c34] to-[#006B3C] text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e8b84b]">
            <Calculator className="w-4 h-4" />
            <span>Interactive Admissions Tool • 2026/2027 Session</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
            UTME Eligibility Checker &amp; Tuition Fee Estimator
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/85 max-w-2xl">
            Enter your UTME score, subject combination, and accommodation preference to see qualifying NUC CCMAS programmes and estimated Remita TSA costs.
          </p>
        </div>
        <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/20 text-center shrink-0">
          <div className="text-[11px] text-emerald-100 font-semibold">Qualifying Programmes</div>
          <div className="font-editorial text-2xl font-bold text-[#e8b84b] tabular-nums">
            {qualifyingProgrammes.length} / {ALL_PROGRAMMES.length}
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8">
        {/* Left: Controls & Matching Programmes */}
        <div className="lg:col-span-7 space-y-6 min-w-0">
          {/* Entry Mode + Score Slider */}
          <div className="grid sm:grid-cols-12 gap-4 items-center p-4 rounded-2xl bg-[#f6faf7] border border-[#dce8e0]">
            <div className="sm:col-span-5 space-y-1.5">
              <label className="text-xs font-bold text-[#004d2b] block">Entry Mode</label>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-white border border-[#d3e0d7]">
                {(['UTME', 'DE'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setEntryMode(mode)}
                    className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      entryMode === mode ? 'bg-[#004d2b] text-white' : 'text-[#47594e] hover:bg-[#e8f5ee]'
                    }`}
                  >
                    {mode === 'UTME' ? 'UTME (100L)' : 'Direct Entry'}
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-7 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="utme-score-slider" className="font-bold text-[#004d2b]">
                  {entryMode === 'UTME' ? 'Your JAMB UTME Score' : 'Direct Entry (OND/HND/JUPEB/IJMB)'}
                </label>
                {entryMode === 'UTME' && (
                  <span className="font-mono font-extrabold text-sm text-[#006B3C] px-2.5 py-0.5 rounded-lg bg-[#e8f5ee]">
                    {utmeScore} / 400
                  </span>
                )}
              </div>
              {entryMode === 'UTME' ? (
                <>
                  <input
                    id="utme-score-slider"
                    type="range"
                    min={150}
                    max={360}
                    step={5}
                    value={utmeScore}
                    onChange={(e) => setUtmeScore(Number(e.target.value))}
                    className="w-full accent-[#006B3C] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-[#525e57]">
                    <span>150</span>
                    <span>180 (Min. Benchmark)</span>
                    <span>240</span>
                    <span>360</span>
                  </div>
                </>
              ) : (
                <p className="text-xs text-[#47594e]">
                  Direct Entry candidates with Upper Credit OND/NCE or 2 A-Level passes are eligible for 200L admission across matching faculties.
                </p>
              )}
            </div>
          </div>

          {/* UTME Subjects Selector */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#004d2b] inline-flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8962A]" />
                <span>Select Your 3 UTME Subjects (Use of English is automatic)</span>
              </span>
              <span className="text-[11px] font-semibold text-[#006B3C] bg-[#e8f5ee] px-2.5 py-0.5 rounded-full">
                English + {selectedSubjects.join(', ')}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 rounded-xl bg-[#004d2b] text-[#e8b84b] text-xs font-bold">
                ✓ Use of English
              </span>
              {UTME_SUBJECT_OPTIONS.map((subj) => {
                const active = selectedSubjects.includes(subj);
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => toggleSubject(subj)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#e8f5ee] border-[#006B3C] text-[#004d2b] font-bold'
                        : 'bg-white border-[#d3e0d7] text-[#47594e] hover:border-[#006B3C]/50'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {subj}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Faculty Filter + Qualifying Programmes List */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#004d2b] inline-flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-[#006B3C]" />
                <span>Qualifying FUATech Programmes ({qualifyingProgrammes.length})</span>
              </h3>
              <select
                value={facultyFilter}
                onChange={(e) => setFacultyFilter(e.target.value)}
                aria-label="Filter qualifying programmes by faculty"
                className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-[#d3e0d7] bg-white text-[#004d2b]"
              >
                <option value="ALL">All 7 Faculties</option>
                {ACADEMIC_FACULTIES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.code} — {f.shortName}
                  </option>
                ))}
              </select>
            </div>

            {qualifyingProgrammes.length === 0 ? (
              <div className="p-5 rounded-2xl bg-[#faf3e1] border border-[#C8962A]/40 text-xs text-[#47594e] space-y-1">
                <div className="font-bold text-[#004d2b]">No exact match for this score/subject combination</div>
                <p>
                  Try raising the UTME score slider to at least <strong>180</strong> or adjusting your 3 UTME subjects (e.g., Mathematics, Biology, Chemistry, or Economics).
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-2.5 max-h-[280px] overflow-y-auto p-1">
                {qualifyingProgrammes.map((prog) => {
                  const isPicked = activeProgramme.slug === prog.slug;
                  return (
                    <button
                      key={prog.slug}
                      type="button"
                      onClick={() => setSelectedProgSlug(prog.slug)}
                      className={`text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                        isPicked
                          ? 'bg-[#e8f5ee] border-[#006B3C]'
                          : 'bg-white border-[#dce5df] hover:border-[#006B3C]/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold text-[#004d2b] leading-snug">
                          {prog.degree} {prog.name}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-white border border-[#cde0d4] text-[#006B3C] shrink-0">
                          {prog.utmeCutOff}+
                        </span>
                      </div>
                      <div className="text-[11px] text-[#525e57] mt-1 flex items-center justify-between gap-2">
                        <span className="truncate">{prog.facultyCode}</span>
                        <span className="font-mono font-semibold text-[#004d2b] shrink-0">{prog.tuitionEstimate}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Fee Estimator Card */}
        <div className="lg:col-span-5 min-w-0">
          <div className="p-6 rounded-2xl bg-[#faf8f2] border border-[#e2dac7] space-y-5 h-full flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#e5decb]">
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold uppercase tracking-wide text-[#9a701c]">
                    Estimated First-Year Remita TSA Cost
                  </div>
                  <div className="font-editorial text-xl font-bold text-[#004d2b] mt-0.5 leading-tight">
                    {activeProgramme.degree} {activeProgramme.name}
                  </div>
                  <div className="text-xs text-[#525e57] mt-0.5">{activeProgramme.facultyName}</div>
                </div>
                <GraduationCap className="w-6 h-6 text-[#C8962A] shrink-0" />
              </div>

              {/* Toggles */}
              <div className="space-y-2.5 text-xs">
                <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-[#e3dcc9] cursor-pointer">
                  <div>
                    <div className="font-bold text-[#004d2b]">Include On-Campus Hostel</div>
                    <div className="text-[11px] text-[#525e57]">Obong Attah Hall / Campus Residence (₦45,000)</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeHostel}
                    onChange={(e) => setIncludeHostel(e.target.checked)}
                    className="w-4 h-4 accent-[#006B3C]"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-[#e3dcc9] cursor-pointer">
                  <div>
                    <div className="font-bold text-[#004d2b] inline-flex items-center gap-1">
                      <Landmark className="w-3.5 h-3.5 text-[#C8962A]" />
                      <span>Apply NELFUND Federal Student Loan</span>
                    </div>
                    <div className="text-[11px] text-[#525e57]">Covers 100% of institutional tuition fees directly</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={applyNelfund}
                    onChange={(e) => setApplyNelfund(e.target.checked)}
                    className="w-4 h-4 accent-[#006B3C]"
                  />
                </label>
              </div>

              {/* Itemized Breakdown */}
              <div className="space-y-2 text-xs pt-1">
                <div className="flex justify-between py-1.5 border-b border-[#eae4d4]">
                  <span className="text-[#525e57]">Post-UTME / DE Screening (RRR)</span>
                  <span className="font-mono font-bold text-[#004d2b]">{formatNaira(screeningFee)}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#eae4d4]">
                  <span className="text-[#525e57]">Provisional Acceptance Fee</span>
                  <span className="font-mono font-bold text-[#004d2b]">{formatNaira(acceptanceFee)}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#eae4d4]">
                  <span className="text-[#525e57]">Sessional Tuition &amp; Lab Fee</span>
                  <span className="font-mono font-bold text-[#004d2b]">{formatNaira(tuitionNum)}</span>
                </div>
                {includeHostel && (
                  <div className="flex justify-between py-1.5 border-b border-[#eae4d4]">
                    <span className="text-[#525e57]">Campus Hostel Accommodation</span>
                    <span className="font-mono font-bold text-[#004d2b]">{formatNaira(hostelFee)}</span>
                  </div>
                )}
                {applyNelfund && (
                  <div className="flex justify-between py-1.5 border-b border-[#eae4d4] text-[#006B3C]">
                    <span className="font-semibold inline-flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#C8962A]" />
                      NELFUND Direct Institutional Tuition Cover
                    </span>
                    <span className="font-mono font-bold">-{formatNaira(nelfundCovered)}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-2">
                  <span className="font-bold text-sm text-[#004d2b]">
                    {applyNelfund ? 'Est. Out-of-Pocket Balance' : 'Est. Total First-Year Cost'}
                  </span>
                  <span className="font-editorial text-2xl font-bold text-[#006B3C] tabular-nums">
                    {formatNaira(outOfPocket)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-start gap-2 text-[11px] text-[#47594e]">
                <CheckCircle2 className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                <span>
                  Estimates are for planning only. Exact statutory fees are generated strictly via official Remita TSA RRRs on the portal.
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to={`/programme/${activeProgramme.slug}`}
                  className="py-2.5 px-3 rounded-xl border border-[#006B3C]/30 bg-white text-[#004d2b] text-xs font-bold text-center hover:bg-[#e8f5ee] transition-colors"
                >
                  Programme Details
                </Link>
                <Link
                  to="/undergraduate-admission"
                  className="py-2.5 px-3 rounded-xl bg-[#004d2b] text-white text-xs font-bold text-center hover:bg-[#006B3C] transition-colors inline-flex items-center justify-center gap-1"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#e8b84b]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
