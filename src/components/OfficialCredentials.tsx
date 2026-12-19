import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Award, CheckCircle2, FileText, Printer, ShieldCheck } from 'lucide-react';
import { UNIVERSITY_PROFILE, calculateGPA, getGradeInfo, type StudentRecord } from '../data/fuatechData';
import { PORTAL_SITE_ORIGIN } from '../config/siteConfig';

interface OfficialCertificateProps {
  student: StudentRecord;
  onPrint?: () => void;
}

export const OfficialCertificateDocument: React.FC<OfficialCertificateProps> = ({ student, onPrint }) => {
  const { gpa, classification } = calculateGPA(student.courses);
  const verifyUrl = `${PORTAL_SITE_ORIGIN}/verification?q=${encodeURIComponent(student.certificateSerial)}`;

  return (
    <div className="fua-print-wrap space-y-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-[#004d2b] text-white px-5 py-3.5 rounded-2xl">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold min-w-0">
          <Award className="w-4 h-4 text-[#e8b84b] shrink-0" />
          <span className="truncate">
            Official A4 Senate Degree Certificate Preview · <code className="text-[#e8b84b]">{student.certificateSerial}</code>
          </span>
        </div>
        <button
          type="button"
          onClick={() => (onPrint ? onPrint() : window.print())}
          className="min-h-[38px] px-4 rounded-xl bg-[#C8962A] hover:bg-[#e8b84b] text-[#062516] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4" /> Print Preview / Print A4 Certificate
        </button>
      </div>

      {/* Single-Page A4 Ceremonial Degree Scroll */}
      <div className="fua-print-sheet fua-print-cert relative bg-[#FFFDF8] text-[#004d2b] rounded-2xl shadow-xl border-[10px] border-double border-[#004d2b] p-2 sm:p-3 overflow-hidden">
        <div className="fua-print-cert-inner border-2 border-[#C8962A] rounded-xl p-5 sm:p-9 relative">
          {/* Central Crest Watermark */}
          <img
            src="/fuatech-logo.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none opacity-[0.05] w-64 h-64 object-contain absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          />

          {/* Top Serial Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#47594e] pb-3 border-b border-[#C8962A]/40">
            <span>SERIAL NO: <strong className="text-[#004d2b]">{student.certificateSerial}</strong></span>
            <span>MATRIC NO: <strong className="text-[#004d2b]">{student.matricNo}</strong></span>
            <span>STATUS: <strong className="text-[#006B3C]">{student.convocationStatus}</strong></span>
          </div>

          <div className="relative z-10 text-center space-y-2.5 pt-4 print:pt-3">
            <img
              src="/fuatech-logo.png"
              alt="FUATech Official Crest"
              className="w-16 h-16 sm:w-20 sm:h-20 print:w-16 print:h-16 mx-auto object-contain rounded-full border-2 border-[#C8962A] bg-white p-1 shadow-sm"
            />
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#006B3C]">
              Federal Republic of Nigeria · National Universities Commission Accredited
            </div>
            <h2 className="font-editorial text-2xl sm:text-4xl print:text-[24px] font-bold text-[#004d2b] tracking-tight leading-tight">
              {UNIVERSITY_PROFILE.name.toUpperCase()}
            </h2>
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#8a6112]">
              Obio Akpa, Akwa Ibom State · Motto: {UNIVERSITY_PROFILE.motto}
            </div>

            <div className="pt-3 print:pt-2 max-w-2xl mx-auto space-y-2.5 print:space-y-2">
              <p className="text-xs sm:text-sm italic text-[#47594e]">
                By the Authority of the Senate and having fulfilled all statutory academic, practical field-training, and character requirements, this is to certify that
              </p>

              <div className="font-editorial text-3xl sm:text-4xl print:text-3xl font-bold text-[#004d2b] py-2 print:py-1.5 border-y border-[#C8962A]/50">
                {student.fullName}
              </div>

              <p className="text-xs sm:text-sm text-[#2c3c33]">
                has this day been admitted to the degree of
              </p>

              <div className="font-editorial text-xl sm:text-2xl print:text-xl font-bold text-[#006B3C]">
                {student.degreeAward} — {student.programme}
              </div>

              <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-[#004d2b] text-[#e8b84b] text-xs font-bold uppercase tracking-wider">
                <span>{classification}</span>
                <span>·</span>
                <span>CGPA {gpa.toFixed(2)} / 5.00</span>
              </div>

              <p className="text-xs text-[#47594e] pt-1">
                {student.facultyName} · Department of {student.department.replace(/^Department of\s+/i, '')} · Conferred <strong>{student.confermentDate}</strong>
              </p>
            </div>
          </div>

          {/* Signatories & Cryptographic QR Seal */}
          <div className="relative z-10 mt-8 print:mt-5 pt-5 print:pt-4 border-t border-[#C8962A]/40 grid grid-cols-3 gap-3 sm:gap-6 items-end">
            <div className="text-center space-y-1">
              <div className="font-editorial italic text-base sm:text-lg text-[#004d2b] border-b border-[#004d2b]/40 pb-1 mx-1 sm:mx-4">
                Prof. Joseph Essien
              </div>
              <div className="text-xs font-bold text-[#004d2b]">Prof. Joseph Essien</div>
              <div className="text-[11px] text-[#47594e]">Vice-Chancellor</div>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <div className="p-1.5 bg-white rounded-xl border border-[#C8962A]/60 shadow-sm">
                <QRCodeSVG value={verifyUrl} size={76} fgColor="#004d2b" />
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#006B3C] inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Cryptographic Senate Seal
              </div>
            </div>

            <div className="text-center space-y-1">
              <div className="font-editorial italic text-base sm:text-lg text-[#004d2b] border-b border-[#004d2b]/40 pb-1 mx-1 sm:mx-4">
                Barr. Mfonabasi Isaiah
              </div>
              <div className="text-xs font-bold text-[#004d2b]">Barr. Mfonabasi Isaiah</div>
              <div className="text-[11px] text-[#47594e]">Registrar &amp; Secretary to Senate</div>
            </div>
          </div>

          {/* Hash Verification Footer */}
          <div className="relative z-10 mt-5 print:mt-3 pt-2.5 border-t border-[#004d2b]/10 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#47594e]">
            <span>SHA-256 HASH: {student.verificationHash.slice(0, 36)}...</span>
            <span>VERIFY ONLINE: {PORTAL_SITE_ORIGIN}/verification</span>
          </div>
        </div>
      </div>
    </div>
  );
};

interface OfficialTranscriptProps {
  student: StudentRecord;
  copyType?: 'official' | 'personal';
  recipientOrg?: string;
  trackingId?: string;
  onPrint?: () => void;
}

export const OfficialTranscriptDocument: React.FC<OfficialTranscriptProps> = ({
  student,
  copyType = 'official',
  recipientOrg = 'Official Registry / Employer Verification Copy',
  trackingId,
  onPrint,
}) => {
  const { gpa, totalUnits, totalPoints, classification } = calculateGPA(student.courses);
  const resolvedTrackId = trackingId || `FUA-TRN-2026-${student.matricNo.slice(-4)}`;
  const rrr = student.fees?.[0]?.rrr || '3409-2026-8812';
  const verifyUrl = `${PORTAL_SITE_ORIGIN}/verification?tab=transcript&q=${encodeURIComponent(resolvedTrackId)}`;

  return (
    <div className="fua-print-wrap space-y-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-[#004d2b] text-white px-5 py-3.5 rounded-2xl">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold min-w-0">
          <FileText className="w-4 h-4 text-[#e8b84b] shrink-0" />
          <span className="truncate">
            Official A4 Academic Transcript Preview · <code className="text-[#e8b84b]">{resolvedTrackId}</code>
          </span>
        </div>
        <button
          type="button"
          onClick={() => (onPrint ? onPrint() : window.print())}
          className="min-h-[38px] px-4 rounded-xl bg-[#C8962A] hover:bg-[#e8b84b] text-[#062516] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4" /> Print Preview / Print A4 Transcript
        </button>
      </div>

      {/* Single-Page A4 Official Academic Transcript */}
      <div className="fua-print-sheet fua-print-transcript bg-white text-[#102419] rounded-2xl shadow-xl border-2 border-[#004d2b] p-5 sm:p-8 space-y-4 print:space-y-3 relative overflow-hidden">
        {/* Letterhead */}
        <div className="flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center justify-between gap-4 print:gap-2 pb-4 print:pb-3 border-b-2 border-[#004d2b]">
          <div className="flex items-center gap-3.5 print:gap-2.5 min-w-0">
            <img
              src="/fuatech-logo.png"
              alt="FUATech Official Crest"
              className="w-14 h-14 print:w-11 print:h-11 object-contain rounded-full border border-[#006B3C]/30 p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-[11px] print:text-[9.5px] font-bold uppercase tracking-widest text-[#006B3C]">
                Office of the Registrar · Academic Transcript &amp; Records Division
              </div>
              <h2 className="font-editorial text-xl sm:text-2xl print:text-lg font-bold text-[#004d2b] leading-tight">
                {UNIVERSITY_PROFILE.name.toUpperCase()}
              </h2>
              <div className="text-xs print:text-[10px] text-[#47594e]">
                {UNIVERSITY_PROFILE.pmb} · transcripts@fuatech.edu.ng
              </div>
            </div>
          </div>
          <div className="text-left sm:text-right print:text-right text-xs print:text-[10px] font-mono space-y-0.5 shrink-0">
            <div className="font-bold text-[#004d2b]">
              {copyType === 'official' ? 'OFFICIAL ACADEMIC TRANSCRIPT' : 'STUDENT REFERENCE TRANSCRIPT'}
            </div>
            <div>Ref: <strong className="text-[#006B3C]">{resolvedTrackId}</strong></div>
            <div>Remita RRR: <strong>{rrr}</strong></div>
            <div>Status: <strong className="text-emerald-700">Senate Verified</strong></div>
          </div>
        </div>

        {/* Scholar Bio Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 gap-3 print:gap-2 text-xs print:text-[10px] bg-[#f2f8f4] p-4 print:p-2.5 rounded-xl border border-[#c5d9cd]">
          <div>
            <span className="text-[#47594e] block">Scholar Full Name</span>
            <strong className="text-sm text-[#004d2b]">{student.fullName}</strong>
          </div>
          <div>
            <span className="text-[#47594e] block">Matriculation Number</span>
            <strong className="font-mono text-sm text-[#006B3C]">{student.matricNo}</strong>
          </div>
          <div>
            <span className="text-[#47594e] block">Degree &amp; Programme</span>
            <strong className="text-[#004d2b]">{student.degreeAward} · {student.programme}</strong>
          </div>
          <div>
            <span className="text-[#47594e] block">Faculty &amp; Department</span>
            <strong className="text-[#004d2b]">{student.facultyName} · {student.department}</strong>
          </div>
          <div>
            <span className="text-[#47594e] block">Session &amp; Entry Mode</span>
            <strong className="text-[#004d2b]">{student.session} · {student.entryMode} ({student.level})</strong>
          </div>
          <div>
            <span className="text-[#47594e] block">Receiving Institution / Destination</span>
            <strong className="text-[#004d2b]">{recipientOrg}</strong>
          </div>
        </div>

        {/* Coursework & Grade Table */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#004d2b]">
            Verified Academic Record &amp; 5.00 NUC CGPA Computation
          </div>
          <div className="overflow-x-auto border border-[#c5d9cd] rounded-xl">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#004d2b] text-white">
                  <th className="py-2.5 px-3">Code</th>
                  <th className="py-2.5 px-3">Course Title</th>
                  <th className="py-2.5 px-3 text-center">Units</th>
                  <th className="py-2.5 px-3 text-center">CA (30)</th>
                  <th className="py-2.5 px-3 text-center">Exam (70)</th>
                  <th className="py-2.5 px-3 text-center">Total</th>
                  <th className="py-2.5 px-3 text-center">Grade</th>
                  <th className="py-2.5 px-3 text-center">GP</th>
                  <th className="py-2.5 px-3 text-center">QP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d3e0d7]">
                {student.courses.map((c) => {
                  const total = c.caScore + c.examScore;
                  const g = getGradeInfo(total);
                  const qp = g.point * c.units;
                  return (
                    <tr key={c.code} className="hover:bg-[#f2f8f4]">
                      <td className="py-2.5 px-3 font-mono font-bold text-[#006B3C]">{c.code}</td>
                      <td className="py-2.5 px-3 font-medium text-[#004d2b]">{c.title}</td>
                      <td className="py-2.5 px-3 text-center">{c.units}</td>
                      <td className="py-2.5 px-3 text-center">{c.caScore}</td>
                      <td className="py-2.5 px-3 text-center">{c.examScore}</td>
                      <td className="py-2.5 px-3 text-center font-bold">{total}</td>
                      <td className="py-2.5 px-3 text-center font-bold text-emerald-700">{g.grade}</td>
                      <td className="py-2.5 px-3 text-center">{g.point}.0</td>
                      <td className="py-2.5 px-3 text-center font-semibold">{qp}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-[#e8f5ee] font-bold text-[#004d2b] border-t-2 border-[#004d2b]">
                  <td colSpan={2} className="py-2.5 px-3">CUMULATIVE SUMMARY (5.00 NUC SCALE)</td>
                  <td className="py-2.5 px-3 text-center">{totalUnits}</td>
                  <td colSpan={3} className="py-2.5 px-3 text-right">CGPA: {gpa.toFixed(2)} / 5.00</td>
                  <td colSpan={2} className="py-2.5 px-3 text-center text-[#006B3C]">{classification.split(' ')[0]}</td>
                  <td className="py-2.5 px-3 text-center">{totalPoints}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="text-[11px] text-[#47594e] flex flex-wrap justify-between gap-2 pt-1">
            <span><strong>NUC Grading Key:</strong> A (70–100) = 5.0 · B (60–69) = 4.0 · C (50–59) = 3.0 · D (45–49) = 2.0 · E (40–44) = 1.0 · F (0–39) = 0.0</span>
            <span className="font-semibold text-[#004d2b]">Standing: {classification}</span>
          </div>
        </div>

        {/* Statutory Clearance Record */}
        {Array.isArray(student.graduationClearance) && student.graduationClearance.length > 0 && (
          <div className="space-y-1.5 print:space-y-1">
            <div className="text-xs print:text-[10px] font-bold uppercase tracking-wider text-[#004d2b]">
              Statutory Graduation &amp; Senate Clearance Verification
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 gap-2 print:gap-1.5 text-[11px] print:text-[9.5px]">
              {student.graduationClearance.map((clr) => (
                <div key={clr.unit} className="p-2.5 print:p-1.5 rounded-lg bg-[#f2f8f4] border border-[#d3e0d7] flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 print:w-3 print:h-3 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="font-bold text-[#004d2b] leading-tight">{clr.unit}</div>
                    <div className="text-[#47594e] leading-tight">{clr.status} · {clr.officer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Registrar Signature & QR Seal */}
        <div className="pt-4 print:pt-3 border-t border-[#c5d9cd] flex flex-col sm:flex-row print:flex-row items-center justify-between gap-4 print:gap-3">
          <div className="space-y-1 print:space-y-0.5 text-center sm:text-left print:text-left">
            <div className="font-editorial italic text-lg print:text-base text-[#004d2b] border-b border-[#004d2b]/40 pb-0.5 inline-block pr-8">
              Barr. Mfonabasi Isaiah
            </div>
            <div className="text-xs print:text-[10.5px] font-bold text-[#004d2b]">Barr. Mfonabasi Isaiah</div>
            <div className="text-[11px] print:text-[9.5px] text-[#47594e]">University Registrar · {UNIVERSITY_PROFILE.name}</div>
            <div className="text-[10px] print:text-[9px] font-mono text-[#47594e] pt-0.5">
              HASH: {student.verificationHash.slice(0, 36)}
            </div>
          </div>
          <div className="flex items-center gap-3 print:gap-2 bg-[#f2f8f4] p-3 print:p-2 rounded-xl border border-[#c5d9cd] shrink-0">
            <QRCodeSVG value={verifyUrl} size={64} fgColor="#004d2b" />
            <div className="text-[10px] print:text-[9px] text-[#47594e] max-w-[140px]">
              <div className="font-bold text-[#004d2b] uppercase">Scan to Verify</div>
              <div>Cryptographic Senate Seal · Instant Employer &amp; WES Check</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
