import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import { PORTAL_SITE_ORIGIN } from '../config/siteConfig';
import { QRCodeSVG } from 'qrcode.react';
import { Printer, ShieldCheck, FileText, Award } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { UNIVERSITY_PROFILE, calculateGPA } from '../data/fuatechData';

export const CertificatePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { session, students, activeStudent, setActiveStudentId } = usePortal();
  const isStudent = session?.role === 'student';

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      const found = students.find(
        (s) => s.matricNo.toLowerCase() === id.toLowerCase() || s.id.toLowerCase() === id.toLowerCase()
      );
      if (found) setActiveStudentId(found.id);
    }
  }, [searchParams, students, setActiveStudentId]);

  const gpa = calculateGPA(activeStudent.courses);
  const verifyUrl = `${PORTAL_SITE_ORIGIN}/verify?id=${encodeURIComponent(activeStudent.matricNo)}`;

  return (
    <div className="fua-print-wrap cert-page-shell max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Control Toolbar (hidden in print) */}
      <div className="no-print bg-[#004d2b] text-white rounded-2xl p-5 sm:p-6 border border-[#C8962A]/60 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#e8b84b] flex items-center gap-1.5">
              <Award className="w-4 h-4" /> Cryptographic A4 Degree E-Certificate Vault
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold mt-0.5">
              Official QR-Verified University Degree Certificate
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print A4 Certificate
            </button>
            <Link
              to={`/verify?id=${activeStudent.matricNo}`}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-[#e8b84b]" /> Verify Hash
            </Link>
            <Link
              to="/transcript"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4 text-[#e8b84b]" /> E-Transcript
            </Link>
          </div>
        </div>

        {!isStudent && (
        <div className="pt-3 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {students.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setActiveStudentId(s.id);
                setSearchParams({ id: s.matricNo });
              }}
              className={`px-3 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all flex items-center justify-between gap-2 text-left min-w-0 ${
                s.id === activeStudent.id
                  ? 'bg-[#C8962A] text-[#004d2b] ring-1 ring-[#e8b84b]'
                  : 'bg-white/10 text-[#DCEAE3] hover:bg-white/20'
              }`}
            >
              <span className="truncate">
                {s.facultyCode} — {s.fullName.split(' ')[0]}
              </span>
              <span className="text-[11px] opacity-90 truncate max-w-[55%]">
                {s.degreeAward}
              </span>
            </button>
          ))}
        </div>
        )}
      </div>

      {/* MUSEUM-GRADE A4 CEREMONIAL DEGREE E-CERTIFICATE */}
      <div className="fua-print-sheet fua-print-cert bg-[#FCFBF7] rounded-2xl shadow-2xl p-2.5 sm:p-6 border border-[#C8962A] text-[#1a1a1a]">
        <div className="cert-border-pattern border-[6px] sm:border-[10px] border-double border-[#006B3C] p-3 sm:p-10 relative">
          {/* Inner Gold Accent Frame */}
          <div className="fua-print-cert-inner cert-inner-gold border-2 border-[#C8962A] p-4 sm:p-10 bg-white relative">
            {/* Watermark Seal */}
            <img
              src="/fuatech-logo.png"
              alt=""
              aria-hidden="true"
              className="cert-watermark pointer-events-none select-none absolute inset-0 m-auto w-56 sm:w-80 h-56 sm:h-80 object-contain opacity-[0.04]"
            />

            <div className="cert-content-stack relative text-center space-y-4 sm:space-y-5">
              {/* Top Serial & Verification Meta */}
              <div className="cert-meta-bar flex flex-col sm:flex-row items-center justify-between gap-1 text-[10px] font-mono text-[#3C5247] border-b border-[#C8BFA6] pb-3">
                <span>SERIAL NO: <strong className="text-[#004d2b]">{activeStudent.certificateSerial}</strong></span>
                <span className="font-sans font-extrabold text-[#006B3C] tracking-widest uppercase">
                  Official Verified Credential
                </span>
                <span>MATRIC NO: <strong className="text-[#004d2b]">{activeStudent.matricNo}</strong></span>
              </div>

              {/* Crest & University Name */}
              <div className="cert-crest-block pt-2">
                <img
                  src="/fuatech-logo.png"
                  alt="Official Seal of FUATech"
                  className="cert-crest-img h-24 w-24 sm:h-28 sm:w-28 mx-auto object-contain"
                />
                <h2 className="cert-uni-title font-editorial text-xl sm:text-4xl font-bold text-[#006B3C] tracking-wide uppercase mt-3">
                  {UNIVERSITY_PROFILE.name}
                </h2>
                <div className="cert-location text-[11px] sm:text-xs font-extrabold tracking-[0.2em] text-[#6B4C10] uppercase mt-1">
                  Obio Akpa • Akwa Ibom State • Nigeria
                </div>
                <div className="cert-motto text-xs italic text-[#2F463B] mt-0.5">
                  "{UNIVERSITY_PROFILE.motto}"
                </div>
              </div>

              {/* Citation Body */}
              <div className="cert-citation pt-2 sm:pt-4 space-y-3 max-w-2xl mx-auto">
                <p className="cert-lead font-editorial text-base sm:text-lg italic text-[#2F463B]">This is to certify that</p>
                <div className="cert-student-name font-editorial text-2xl sm:text-5xl font-bold text-[#004d2b] tracking-tight py-1 border-b border-[#C8962A]/60 inline-block px-4 sm:px-6">
                  {activeStudent.fullName}
                </div>
                <p className="cert-body-text text-xs sm:text-sm text-[#1E3329] leading-relaxed pt-2">
                  having satisfactorily fulfilled all academic, practical, and statutory requirements prescribed by
                  the Senate of the University in the <strong>{activeStudent.facultyName}</strong>, has this day been
                  admitted to the Degree of
                </p>
                <div className="cert-programme font-editorial text-xl sm:text-3xl font-bold text-[#006B3C] pt-1">
                  {activeStudent.programme}
                </div>
                <div className="cert-honours print-safe-badge inline-block px-4 sm:px-5 py-1.5 rounded-full bg-[#004d2b] text-[#e8b84b] text-[11px] sm:text-xs font-extrabold tracking-widest uppercase">
                  {gpa.classification} • CGPA {gpa.gpa.toFixed(2)} / 5.00
                </div>
                <p className="cert-conferment text-xs text-[#2F463B] pt-2">
                  with all rights, honours, and privileges thereto appertaining. Given under the Common Seal of the
                  University at Obio Akpa on <strong>{activeStudent.confermentDate}</strong>.
                </p>
              </div>

              {/* Signatories & Live Scannable QR Code */}
              <div className="cert-signatories pt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end">
                <div className="text-center">
                  <div className="cert-sig-name font-editorial text-2xl italic font-bold text-[#006B3C]">
                    {UNIVERSITY_PROFILE.viceChancellor}
                  </div>
                  <div className="border-t border-[#1a1a1a]/40 pt-1.5 mt-1 text-xs font-extrabold text-[#004d2b]">
                    Vice-Chancellor
                  </div>
                  <div className="text-[10px] text-[#5B6F65]">FUATech, Obio Akpa</div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="cert-qr-box p-2 bg-white border-2 border-[#C8962A] rounded-xl shadow-sm">
                    <QRCodeSVG value={verifyUrl} size={92} fgColor="#004d2b" level="M" />
                  </div>
                  <div className="text-[9px] font-extrabold text-[#006B3C] tracking-wider uppercase mt-1.5">
                    Scan QR to Verify Authenticity
                  </div>
                </div>

                <div className="text-center">
                  <div className="cert-sig-name font-editorial text-2xl italic font-bold text-[#006B3C]">
                    {UNIVERSITY_PROFILE.registrar}
                  </div>
                  <div className="border-t border-[#1a1a1a]/40 pt-1.5 mt-1 text-xs font-extrabold text-[#004d2b]">
                    Registrar & Secretary to Senate
                  </div>
                  <div className="text-[10px] text-[#5B6F65]">FUATech, Obio Akpa</div>
                </div>
              </div>

              {/* Cryptographic Verification Footer */}
              <div className="cert-hash-footer mt-6 pt-3 border-t border-[#E5DEC9] text-[10px] font-mono text-[#5B6F65] break-all">
                SHA-256 REGISTRY DIGEST: <strong className="text-[#004d2b]">{activeStudent.verificationHash}</strong> •{' '}
                EMAIL: <strong className="text-[#006B3C]">{activeStudent.email}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
