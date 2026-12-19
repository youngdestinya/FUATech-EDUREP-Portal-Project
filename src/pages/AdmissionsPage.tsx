import React, { useState } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { OFFICIAL_PORTAL_DOMAIN } from '../config/siteConfig';
import {
  GraduationCap,
  CheckCircle2,
  ShieldAlert,
  CreditCard,
  Search,
  ArrowRight,
  Mail,
  FileCheck2,
  Sparkles,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { AdmissionsEligibilityEstimator } from '../components/AdmissionsEligibilityEstimator';
import { ACADEMIC_FACULTIES } from '../data/institutionalData';
import { usePortal } from '../context/PortalContext';

export const AdmissionsPage: React.FC = () => {
  const { applicants, demoApp } = usePortal();
  const [jambQuery, setJambQuery] = useState('');
  const [checkedResult, setCheckedResult] = useState<string | null>(null);

  const handleCheckAdmission = (e: React.FormEvent) => {
    e.preventDefault();
    const q = jambQuery.trim().toUpperCase();
    if (!q) return;
    if (q === demoApp.jambRegNo.toUpperCase() || q === demoApp.appNo.toUpperCase()) {
      setCheckedResult(
        `${demoApp.fullName} (${demoApp.jambRegNo}) — ${demoApp.programme} • Status: ${
          demoApp.vcApprovedOffer ? 'PROVISIONAL ADMISSION OFFERED (Login to EduERP to Accept)' : 'SCREENING IN PROGRESS / UNDER REVIEW'
        }`
      );
      return;
    }
    const found = applicants.find((a) => a.jambRegNo.toUpperCase() === q);
    if (found) {
      setCheckedResult(
        `${found.fullName} (${found.jambRegNo}) — ${found.programme} • Stage: ${found.approvalStage} (${found.quotaCategory} List)`
      );
    } else {
      setCheckedResult(`No 2026/2027 admission record found for "${q}". Try sample JAMB Reg: ${applicants[0]?.jambRegNo || '202641098542AK'}`);
    }
  };

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Admissions' }]}
        badge="2026/2027 Academic Session • JAMB CAPS Integrated"
        title="Undergraduate Admissions at FUATech"
        subtitle="Transparent, merit-driven federal admissions across 7 Faculties and 40 NUC CCMAS degree programmes — powered by Remita TSA and Enterprise EduERP."
        actions={
          <>
            <Link
              to="/undergraduate-admission"
              className="px-5 py-3 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] transition-colors inline-flex items-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Launch Application Portal</span>
            </Link>
            <Link
              to="/programmes"
              className="px-4 py-3 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
            >
              Compare All 40 Programmes
            </Link>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Anti-Fraud Notice */}
        <div className="p-5 rounded-2xl bg-[#faf3e1] border border-[#C8962A]/50 flex flex-col sm:flex-row items-start gap-4">
          <ShieldAlert className="w-6 h-6 text-[#C8962A] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="font-bold text-[#004d2b]">Official Zero-Cash &amp; Anti-Agent Notice</div>
            <p className="text-[#525e57] leading-relaxed">
              FUATech does <strong>not</strong> authorize any individual, cybercafé, or third-party agent to collect admission or tuition payments. All screening and institutional fees are generated strictly as Remita TSA RRRs on{' '}
              <strong className="text-[#004d2b]">{OFFICIAL_PORTAL_DOMAIN}</strong>. Enquiries:{' '}
              <a href="mailto:admissions@fuatech.edu.ng" className="text-[#006B3C] font-bold underline">
                admissions@fuatech.edu.ng
              </a>
              .
            </p>
          </div>
        </div>

        {/* Step-by-Step Application Flow */}
        <section className="space-y-5">
          <div>
            <div className="text-xs font-bold text-[#C8962A]">5-Step Digital Admission Pipeline</div>
            <h2 className="font-editorial text-3xl font-semibold text-[#004d2b]">How to Apply to FUATech</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { step: '1', title: 'Select FUATech on JAMB CAPS', desc: 'Choose FUATech, Obio Akpa as First Choice and meet faculty UTME cut-off.' },
              { step: '2', title: 'Register & Verify OTP', desc: `Open ${OFFICIAL_PORTAL_DOMAIN}/undergraduate-admission and verify your email/phone via OTP.` },
              { step: '3', title: 'Pay Screening RRR (₦2,000)', desc: 'Pay securely via Remita TSA, Paystack, or Flutterwave inside your applicant profile.' },
              { step: '4', title: 'Upload Credentials', desc: 'Submit UTME slip, O’Level results (WAEC/NECO/NABTEB), and passport for OCR screening.' },
              { step: '5', title: 'Accept & Matriculate', desc: 'Accept offer on JAMB CAPS & EduERP to unlock your matric number and @student.fuatech.edu.ng email.' },
            ].map((s) => (
              <div key={s.step} className="p-5 rounded-2xl bg-white border border-[#d9dfd9] space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[#004d2b] text-[#e8b84b] font-mono text-xs font-bold flex items-center justify-center">
                  0{s.step}
                </div>
                <h3 className="text-sm font-bold text-[#004d2b]">{s.title}</h3>
                <p className="text-xs text-[#525e57] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive UTME Eligibility & Fee Estimator */}
        <AdmissionsEligibilityEstimator />

        {/* Check Admission Status Box */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#004d2b] text-white grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e8b84b]">
              <FileCheck2 className="w-4 h-4" />
              <span>2026/2027 Admission List Checker</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">Check Your Admission Status</h2>
            <p className="text-xs sm:text-sm text-emerald-100/85">
              Enter your JAMB Registration Number or FUATech Application Number to verify Merit, Catchment, or ELDS screening progress.
            </p>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <form onSubmit={handleCheckAdmission} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={jambQuery}
                onChange={(e) => setJambQuery(e.target.value)}
                placeholder="Enter JAMB Reg No. (e.g. 202641098542AK)"
                className="flex-1 px-4 py-3 rounded-xl bg-white text-[#1a1a1a] text-xs sm:text-sm font-mono focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Check Status</span>
              </button>
            </form>
            {checkedResult && (
              <div className="p-3.5 rounded-xl bg-white/12 border border-[#e8b84b]/40 text-xs text-emerald-50 font-medium">
                {checkedResult}
              </div>
            )}
          </div>
        </section>

        {/* Faculty Cut-Offs & Approved Fee Schedule */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-[#C8962A]">2026/2027 Approved Benchmarks</div>
              <h2 className="font-editorial text-3xl font-semibold text-[#004d2b]">
                Faculty Cut-Off Marks &amp; Estimated Sessional Fees
              </h2>
            </div>
            <Link to="/page/scholarships" className="text-xs font-bold text-[#006B3C] hover:underline inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C8962A]" />
              <span>Explore NELFUND &amp; Scholarships</span>
            </Link>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#d9dfd9] bg-white">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#004d2b] text-white">
                  <th className="py-3.5 px-4 font-bold">Faculty</th>
                  <th className="py-3.5 px-4 font-bold">Degree</th>
                  <th className="py-3.5 px-4 font-bold">Programmes</th>
                  <th className="py-3.5 px-4 font-bold">Min. UTME</th>
                  <th className="py-3.5 px-4 font-bold">Est. Tuition (TSA)</th>
                  <th className="py-3.5 px-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eceee9]">
                {ACADEMIC_FACULTIES.map((f) => (
                  <tr key={f.id} className="hover:bg-[#f5f5f2]">
                    <td className="py-3.5 px-4 font-bold text-[#004d2b]">{f.name}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#C8962A]">{f.degreeAward}</td>
                    <td className="py-3.5 px-4 tabular-nums">{f.programmes.length} Programmes</td>
                    <td className="py-3.5 px-4 font-mono font-bold tabular-nums">{f.utmeCutOff}</td>
                    <td className="py-3.5 px-4 text-[#525e57]">{f.programmes[0]?.tuitionEstimate}</td>
                    <td className="py-3.5 px-4 text-right">
                      <Link to={`/faculties/${f.id}`} className="font-bold text-[#006B3C] hover:underline inline-flex items-center gap-1">
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Auxiliary Charges & Support */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
            <div className="flex items-center gap-2 text-[#004d2b]">
              <CreditCard className="w-5 h-5 text-[#C8962A]" />
              <h3 className="font-editorial text-xl font-semibold">Statutory Screening &amp; Acceptance Fees</h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#525e57]">
              <li className="flex items-center justify-between py-1.5 border-b border-[#eceee9]">
                <span>Post-UTME / Direct Entry Screening Fee</span>
                <strong className="text-[#004d2b] font-mono">₦2,000</strong>
              </li>
              <li className="flex items-center justify-between py-1.5 border-b border-[#eceee9]">
                <span>Provisional Admission Acceptance Fee</span>
                <strong className="text-[#004d2b] font-mono">₦35,000</strong>
              </li>
              <li className="flex items-center justify-between py-1.5">
                <span>Optional On-Campus Hostel Accommodation</span>
                <strong className="text-[#004d2b] font-mono">₦45,000 / session</strong>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#004d2b]">
                <CheckCircle2 className="w-5 h-5 text-[#006B3C]" />
                <h3 className="font-editorial text-xl font-semibold">Admissions Helpdesk</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#525e57] leading-relaxed">
                Need help with O’Level subject combinations, JAMB CAPS upload, or Remita TSA screening receipts? Contact the Admissions Unit directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2 text-xs">
              <a
                href="mailto:admissions@fuatech.edu.ng"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#e8f5ee] text-[#004d2b] font-bold hover:bg-[#006B3C] hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>admissions@fuatech.edu.ng</span>
              </a>
              <Link
                to="/undergraduate-admission"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#006B3C] text-white font-bold hover:bg-[#004d2b] transition-colors"
              >
                <span>Proceed to Application</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#e8b84b]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
