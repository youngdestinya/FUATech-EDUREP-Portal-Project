import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Printer, X, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  StudentRecord,
  AdmissionApplicant,
  FeeItem,
  UNIVERSITY_PROFILE,
  calculateGPA,
  getGradeInfo,
  formatNaira,
} from '../data/fuatechData';
import { PORTAL_SITE_ORIGIN } from '../config/siteConfig';

export type PrintableDocType =
  | { kind: 'form01'; student: StudentRecord }
  | { kind: 'docket'; student: StudentRecord }
  | { kind: 'receipt'; student: StudentRecord; fee: FeeItem }
  | { kind: 'hostel'; student: StudentRecord }
  | { kind: 'admission'; applicant: AdmissionApplicant }
  | { kind: 'statement'; student: StudentRecord };

interface Props {
  doc: PrintableDocType | null;
  onClose: () => void;
}

export const PrintableDocumentModal: React.FC<Props> = ({ doc, onClose }) => {
  useEffect(() => {
    if (doc) {
      document.body.classList.add('has-print-modal');
    } else {
      document.body.classList.remove('has-print-modal');
    }
    return () => {
      document.body.classList.remove('has-print-modal');
    };
  }, [doc]);

  if (!doc) return null;

  const verifyBase = `${PORTAL_SITE_ORIGIN}/verify?id=`;

  const triggerPrint = () => {
    window.print();
  };

  const modalContent = (
    <div className="print-modal-overlay fixed inset-0 z-50 bg-[#0a1a10]/85 backdrop-blur-sm flex items-start justify-center overflow-y-auto p-2 sm:p-6">
      <div className="print-protected bg-white rounded-2xl shadow-2xl max-w-4xl w-full my-2 sm:my-4 overflow-hidden border border-[#C8962A]/60 print-only-sheet">
        {/* Modal Toolbar (hidden in print) */}
        <div className="no-print bg-[#004d2b] text-white px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#e8b84b] shrink-0" />
            <span>Official FUATech Verifiable Document (A4 Print-Ready)</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={triggerPrint}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-xs font-extrabold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/10 text-white cursor-pointer"
              aria-label="Close document preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* High-Contrast A4 Document Canvas */}
        <div className="p-5 sm:p-10 bg-white text-[#1a1a1a]">
          {/* Official Letterhead */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b-2 border-[#006B3C]">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <img
                src="/fuatech-logo.png"
                alt="FUATech Official Seal"
                className="h-16 w-16 sm:h-20 sm:w-20 object-contain shrink-0"
              />
              <div>
                <h1 className="font-editorial text-lg sm:text-2xl font-bold text-[#006B3C] leading-tight uppercase">
                  {UNIVERSITY_PROFILE.name}
                </h1>
                <p className="text-[11px] sm:text-xs font-bold text-[#6B4C10] tracking-wide uppercase mt-0.5">
                  Obio Akpa, Akwa Ibom State, Nigeria • {UNIVERSITY_PROFILE.pmb}
                </p>
                <p className="text-[11px] italic text-[#2F463B] mt-0.5">
                  Motto: {UNIVERSITY_PROFILE.motto}
                </p>
              </div>
            </div>
            <div className="shrink-0 flex sm:flex-col items-center gap-2 sm:gap-0 self-start sm:self-auto">
              <QRCodeSVG
                value={
                  doc.kind === 'admission'
                    ? `${verifyBase}${encodeURIComponent(doc.applicant.allocatedMatricNo || doc.applicant.jambRegNo)}`
                    : `${verifyBase}${encodeURIComponent(doc.student.matricNo)}`
                }
                size={74}
                fgColor="#004d2b"
                level="M"
              />
              <div className="text-[9px] font-extrabold text-[#004d2b] sm:mt-1 tracking-wider">SCAN TO VERIFY</div>
            </div>
          </div>

          {/* 1. FORM 01 COURSE REGISTRATION */}
          {doc.kind === 'form01' && (() => {
            const totalUnits = doc.student.courses.reduce((s, c) => s + c.units, 0);
            return (
              <div className="mt-6 space-y-5">
                <div className="text-center">
                  <div className="print-safe-badge inline-block px-4 py-1.5 rounded-full bg-[#EBF3EE] border border-[#006B3C]/40 text-[#006B3C] text-xs font-extrabold tracking-widest uppercase">
                    Official Course Registration Form (Form 01) — {doc.student.session} Session
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#f5f5f2] p-4 rounded-xl border border-[#C8BFA6] text-xs">
                  <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Full Name</span><strong className="text-[#1a1a1a]">{doc.student.fullName}</strong></div>
                  <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Matriculation No</span><strong className="tabular-nums text-[#1a1a1a]">{doc.student.matricNo}</strong></div>
                  <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Student Email</span><strong className="break-all text-[#006B3C]">{doc.student.email}</strong></div>
                  <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Faculty</span><strong className="text-[#1a1a1a]">{doc.student.facultyName}</strong></div>
                  <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Programme</span><strong className="text-[#1a1a1a]">{doc.student.programme}</strong></div>
                  <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Registered Load</span><strong className="text-[#006B3C]">{totalUnits} / 24 Credit Units</strong></div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse border border-[#B8B09A]">
                    <thead>
                      <tr className="bg-[#004d2b] text-white text-left">
                        <th className="p-2.5 border border-[#004d2b]">Code</th>
                        <th className="p-2.5 border border-[#004d2b]">Course Title</th>
                        <th className="p-2.5 border border-[#004d2b] text-center">Units</th>
                        <th className="p-2.5 border border-[#004d2b]">Category</th>
                        <th className="p-2.5 border border-[#004d2b]">Lecturer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doc.student.courses.map((c) => (
                        <tr key={c.code} className="even:bg-[#FAF9F4]">
                          <td className="p-2.5 border border-[#B8B09A] font-bold tabular-nums">{c.code}</td>
                          <td className="p-2.5 border border-[#B8B09A]">{c.title}</td>
                          <td className="p-2.5 border border-[#B8B09A] text-center font-bold tabular-nums">{c.units}</td>
                          <td className="p-2.5 border border-[#B8B09A]">{c.type}</td>
                          <td className="p-2.5 border border-[#B8B09A]">{c.lecturer}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 text-center text-xs">
                  <div className="border-t border-[#1a1a1a]/60 pt-2">
                    <div className="font-bold text-[#1a1a1a]">{doc.student.levelAdviser}</div>
                    <div className="text-[11px] text-[#3C5247]">Level Adviser Digital Sign-Off</div>
                  </div>
                  <div className="border-t border-[#1a1a1a]/60 pt-2">
                    <div className="font-bold text-[#1a1a1a]">Head of Department</div>
                    <div className="text-[11px] text-[#3C5247]">{doc.student.department}</div>
                  </div>
                  <div className="border-t border-[#1a1a1a]/60 pt-2">
                    <div className="font-bold text-[#1a1a1a]">{UNIVERSITY_PROFILE.registrar}</div>
                    <div className="text-[11px] text-[#3C5247]">Academic Registry Seal</div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* 2. BIOMETRIC CBT EXAM DOCKET */}
          {doc.kind === 'docket' && (
            <div className="mt-6 space-y-5">
              <div className="print-safe-banner flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#006B3C] text-white px-5 py-3.5 rounded-xl">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#F0D68A] font-extrabold">
                    Biometric & Bursary Cleared
                  </div>
                  <div className="text-base font-bold">Official CBT & Written Examination Docket</div>
                </div>
                <div className="sm:text-right tabular-nums">
                  <div className="text-[10px] text-[#D2E6DC]">Clearance Code</div>
                  <div className="font-extrabold text-sm text-[#F0D68A]">{doc.student.examDocket.clearanceCode}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-[#f5f5f2] p-4 rounded-xl border border-[#C8BFA6]">
                <div><span className="text-[10px] font-bold uppercase text-[#3C5247] block">Candidate</span><strong>{doc.student.fullName}</strong></div>
                <div><span className="text-[10px] font-bold uppercase text-[#3C5247] block">Matric No</span><strong>{doc.student.matricNo}</strong></div>
                <div><span className="text-[10px] font-bold uppercase text-[#3C5247] block">Assigned CBT Seat</span><strong className="text-[#006B3C]">{doc.student.examDocket.seatNumber}</strong></div>
                <div><span className="text-[10px] font-bold uppercase text-[#3C5247] block">Biometric ID</span><strong>{doc.student.examDocket.biometricId}</strong></div>
                <div className="col-span-2"><span className="text-[10px] font-bold uppercase text-[#3C5247] block">CBT Venue</span><strong>{doc.student.examDocket.cbtCenter}</strong></div>
                <div className="col-span-2"><span className="text-[10px] font-bold uppercase text-[#3C5247] block">Programme</span><strong>{doc.student.programme}</strong></div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse border border-[#B8B09A]">
                  <thead>
                    <tr className="bg-[#004d2b] text-white text-left">
                      <th className="p-2 border border-[#004d2b]">Code</th>
                      <th className="p-2 border border-[#004d2b]">Course Title</th>
                      <th className="p-2 border border-[#004d2b] text-center">Units</th>
                      <th className="p-2 border border-[#004d2b]">Invigilator Sign & Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doc.student.courses.map((c) => (
                      <tr key={c.code}>
                        <td className="p-2 border border-[#B8B09A] font-bold">{c.code}</td>
                        <td className="p-2 border border-[#B8B09A]">{c.title}</td>
                        <td className="p-2 border border-[#B8B09A] text-center">{c.units}</td>
                        <td className="p-2 border border-[#B8B09A] text-[#5B6F65]">______________________</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. BURSARY E-RECEIPT */}
          {doc.kind === 'receipt' && (
            <div className="mt-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#f5f5f2] border-2 border-[#006B3C] rounded-xl p-5">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#006B3C]">
                    University Bursary Department — Verified Treasury e-Receipt
                  </div>
                  <div className="text-lg font-bold text-[#1a1a1a] mt-1">{doc.fee.description}</div>
                  <div className="text-xs text-[#2F463B] mt-1">
                    Payment Channel: <strong>{doc.fee.gateway}</strong> • Session: {doc.fee.session}
                  </div>
                </div>
                <div className="sm:text-right">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 border border-[#006B3C]/40 text-[#006B3C] text-xs font-extrabold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> PAID & RECONCILED
                  </span>
                  <div className="text-2xl font-extrabold text-[#006B3C] mt-2 tabular-nums">
                    {formatNaira(doc.fee.amount)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs border border-[#C8BFA6] rounded-xl p-5">
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Payer Name</span><strong>{doc.student.fullName}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Matriculation Number</span><strong>{doc.student.matricNo}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Official Student Email</span><strong className="break-all">{doc.student.email}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Programme</span><strong>{doc.student.programme}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Remita / Gateway Reference (RRR)</span><strong className="tabular-nums text-[#006B3C]">{doc.fee.rrr}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Official Receipt Number</span><strong className="tabular-nums">{doc.fee.receiptNo || 'FUA-BUR-2026-VERIFIED'}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Settlement Date</span><strong>{doc.fee.paidDate || '02 Dec 2026'}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Authorised Signatory</span><strong>{UNIVERSITY_PROFILE.bursar}</strong></div>
              </div>
            </div>
          )}

          {/* 4. HOSTEL ALLOCATION PASS */}
          {doc.kind === 'hostel' && (
            <div className="mt-6 space-y-5">
              <div className="text-center">
                <div className="print-safe-badge inline-block px-4 py-1.5 rounded-full bg-[#F5EFE0] border border-[#C8962A] text-[#6B4C10] text-xs font-extrabold uppercase tracking-wider">
                  Student Affairs Residential Directorate • Official Hostel Allocation Pass
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#f5f5f2] p-6 rounded-xl border border-[#C8BFA6]">
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Resident Scholar</span><strong className="text-sm">{doc.student.fullName}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Matriculation Number</span><strong className="text-sm">{doc.student.matricNo}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Assigned Hall of Residence</span><strong>{doc.student.hostel.hallName}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Block & Room</span><strong className="text-[#006B3C]">{doc.student.hostel.block} • {doc.student.hostel.room}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Bed Space Allocation</span><strong>{doc.student.hostel.bedSpace}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Academic Session</span><strong>{doc.student.session}</strong></div>
              </div>
            </div>
          )}

          {/* 5. PROVISIONAL ADMISSION LETTER */}
          {doc.kind === 'admission' && (
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#1a1a1a]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-[#C8BFA6] pb-3">
                <div><strong>REF:</strong> FUATech/REG/ADM/{doc.applicant.jambRegNo}</div>
                <div><strong>DATE:</strong> 02 December 2026</div>
              </div>
              <div className="text-center py-1">
                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#006B3C] uppercase tracking-wide">
                  Offer of Provisional Admission ({UNIVERSITY_PROFILE.session})
                </h2>
              </div>
              <p>
                Dear <strong>{doc.applicant.fullName}</strong>,
              </p>
              <p>
                Following your performance in the {doc.applicant.entryMode} screening exercise and approval by the
                University Senate in compliance with the Joint Admissions and Matriculation Board (JAMB CAPS)
                guidelines, I am pleased to offer you <strong>Provisional Admission</strong> into the{' '}
                <strong>{UNIVERSITY_PROFILE.name}, Obio Akpa</strong> to pursue a full-time undergraduate degree:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-[#f5f5f2] border border-[#C8962A]/70 rounded-xl p-4 text-xs">
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Faculty</span><strong className="text-[#1a1a1a]">{doc.applicant.facultyName}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Programme Offered</span><strong className="text-[#1a1a1a]">{doc.applicant.programme}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">JAMB Registration No</span><strong className="text-[#1a1a1a]">{doc.applicant.jambRegNo}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Aggregate Score / Quota</span><strong className="text-[#1a1a1a]">{doc.applicant.aggregateScore}% ({doc.applicant.quotaCategory})</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Allocated Matriculation No</span><strong className="text-[#006B3C]">{doc.applicant.allocatedMatricNo || 'Pending Final Registry Minting'}</strong></div>
                <div><span className="text-[#3C5247] block text-[10px] font-bold uppercase">Official Student Email</span><strong className="text-[#006B3C] break-all">{doc.applicant.allocatedEmail || 'Auto-provisioned upon Matriculation'}</strong></div>
              </div>
              <p className="text-xs text-[#263B31]">
                This offer is subject to verification of your original O’Level/A’Level credentials and payment of
                prescribed acceptance and tuition fees via the FUATech Integrated Portal ({UNIVERSITY_PROFILE.portalDomain}).
              </p>
              <div className="pt-8 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 text-xs">
                <div>
                  <div className="font-editorial text-xl italic font-bold text-[#006B3C]">{UNIVERSITY_PROFILE.registrar}</div>
                  <div className="border-t border-[#1a1a1a]/60 pt-1 font-bold text-[#1a1a1a]">Registrar & Secretary to Senate</div>
                </div>
                <div className="sm:text-right">
                  <div className="text-[10px] font-bold uppercase text-[#3C5247]">Approval Governance Stage</div>
                  <div className="font-extrabold text-[#006B3C]">{doc.applicant.approvalStage}</div>
                </div>
              </div>
            </div>
          )}

          {/* 6. SENATE STATEMENT OF RESULT */}
          {doc.kind === 'statement' && (() => {
            const summary = calculateGPA(doc.student.courses);
            return (
              <div className="mt-6 space-y-5">
                <div className="text-center">
                  <div className="print-safe-banner inline-block px-5 py-1.5 rounded-full bg-[#006B3C] text-white text-xs font-extrabold uppercase tracking-widest">
                    Senate Official Statement of Degree Result
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#1a1a1a]">
                  This is to certify that <strong>{doc.student.fullName}</strong> (Matriculation Number:{' '}
                  <strong>{doc.student.matricNo}</strong>, Email: <strong>{doc.student.email}</strong>) has
                  fulfilled all academic, industrial training, and statutory requirements prescribed by the Senate of
                  the <strong>{UNIVERSITY_PROFILE.name}, Obio Akpa</strong> for the award of{' '}
                  <strong>{doc.student.programme}</strong> with a Cumulative Grade Point Average (CGPA) of{' '}
                  <strong className="text-[#006B3C]">{summary.gpa.toFixed(2)} / 5.00 ({summary.classification})</strong>.
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse border border-[#B8B09A]">
                    <thead>
                      <tr className="bg-[#004d2b] text-white text-left">
                        <th className="p-2 border border-[#004d2b]">Code</th>
                        <th className="p-2 border border-[#004d2b]">Course Title</th>
                        <th className="p-2 border border-[#004d2b] text-center">Units</th>
                        <th className="p-2 border border-[#004d2b] text-center">CA (30)</th>
                        <th className="p-2 border border-[#004d2b] text-center">Exam (70)</th>
                        <th className="p-2 border border-[#004d2b] text-center">Total</th>
                        <th className="p-2 border border-[#004d2b] text-center">Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doc.student.courses.map((c) => {
                        const total = c.caScore + c.examScore;
                        const g = getGradeInfo(total);
                        return (
                          <tr key={c.code} className="even:bg-[#FAF9F4]">
                            <td className="p-2 border border-[#B8B09A] font-bold">{c.code}</td>
                            <td className="p-2 border border-[#B8B09A]">{c.title}</td>
                            <td className="p-2 border border-[#B8B09A] text-center">{c.units}</td>
                            <td className="p-2 border border-[#B8B09A] text-center tabular-nums">{c.caScore}</td>
                            <td className="p-2 border border-[#B8B09A] text-center tabular-nums">{c.examScore}</td>
                            <td className="p-2 border border-[#B8B09A] text-center font-bold tabular-nums">{total}</td>
                            <td className="p-2 border border-[#B8B09A] text-center font-extrabold text-[#006B3C]">{g.grade}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="bg-[#f5f5f2] p-3.5 rounded-xl border border-[#C8BFA6] text-[11px] font-mono break-all text-[#1a1a1a]">
                  <strong className="font-sans text-[#006B3C] mr-2">SHA-256 Registry Hash:</strong>
                  {doc.student.verificationHash}
                </div>

                <div className="grid grid-cols-2 gap-8 pt-6 text-xs">
                  <div>
                    <div className="font-editorial text-xl italic font-bold text-[#006B3C]">{UNIVERSITY_PROFILE.registrar}</div>
                    <div className="border-t border-[#1a1a1a]/60 pt-1 font-bold text-[#1a1a1a]">Registrar & Secretary to Senate</div>
                  </div>
                  <div className="text-right">
                    <div className="font-editorial text-xl italic font-bold text-[#006B3C]">{UNIVERSITY_PROFILE.viceChancellor}</div>
                    <div className="border-t border-[#1a1a1a]/60 pt-1 font-bold text-[#1a1a1a]">Vice-Chancellor</div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
