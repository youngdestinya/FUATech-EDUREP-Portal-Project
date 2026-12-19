import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  AlertTriangle,
  Award,
  FileText,
  GraduationCap,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { UNIVERSITY_PROFILE, calculateGPA } from '../data/fuatechData';
import { ALUMNI_GRADUATES, findAlumniByIdentifier } from '../data/alumniData';
import { PageHero } from '../components/PageHero';
import { OfficialCertificateDocument, OfficialTranscriptDocument } from '../components/OfficialCredentials';

export const VerifyPage: React.FC<{ initialTab?: 'result' | 'studentship' | 'transcript' }> = ({
  initialTab = 'result',
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { students, applicants, demoApp } = usePortal();

  const initialQuery =
    searchParams.get('id') ||
    searchParams.get('cert') ||
    searchParams.get('registry') ||
    searchParams.get('matric') ||
    searchParams.get('q') ||
    students[0].matricNo;

  const urlTab = searchParams.get('tab');
  const [query, setQuery] = useState(initialQuery);
  const [searchedQuery, setSearchedQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<'certificate' | 'transcript'>(
    urlTab === 'transcript' || initialTab === 'transcript' ? 'transcript' : 'certificate'
  );
  const fromAlumni = searchParams.get('source') === 'alumni';

  useEffect(() => {
    const id =
      searchParams.get('id') ||
      searchParams.get('cert') ||
      searchParams.get('registry') ||
      searchParams.get('matric') ||
      searchParams.get('q');
    if (id) {
      setQuery(id);
      setSearchedQuery(id);
    }
    if (searchParams.get('tab') === 'transcript') {
      setActiveTab('transcript');
    }
  }, [searchParams]);

  const normalized = searchedQuery.trim().toLowerCase();

  // 0. Match Official Convocation Alumni Graduate
  const matchedAlumniRaw = findAlumniByIdentifier(searchedQuery);

  // 1. Match Enrolled / Graduating Scholar (Matric, Email, Serial, SHA-256, JAMB, CBT Code, RRR, Receipt, or Transcript ID)
  const matchedStudentRaw = students.find((s) => {
    const transcriptTracking = `fua-trn-2026-${s.matricNo.slice(-4).toLowerCase()}`;
    return (
      s.matricNo.toLowerCase() === normalized ||
      s.email.toLowerCase() === normalized ||
      s.certificateSerial.toLowerCase() === normalized ||
      s.verificationHash.toLowerCase() === normalized ||
      s.jambRegNo.toLowerCase() === normalized ||
      s.examDocket.clearanceCode.toLowerCase() === normalized ||
      transcriptTracking === normalized ||
      s.fees.some(
        (f) =>
          f.rrr.toLowerCase() === normalized ||
          (f.receiptNo && f.receiptNo.toLowerCase() === normalized)
      )
    );
  });

  const preferAlumni =
    Boolean(matchedAlumniRaw) &&
    (fromAlumni ||
      !matchedStudentRaw ||
      matchedAlumniRaw!.certId.toLowerCase() === normalized ||
      matchedAlumniRaw!.certRegistryId.toLowerCase() === normalized ||
      matchedAlumniRaw!.regNo.toLowerCase() === normalized);

  const matchedAlumni = preferAlumni ? matchedAlumniRaw : undefined;
  const matchedStudent = preferAlumni ? undefined : matchedStudentRaw;

  // 2. Match Prospective / Admitted Candidate
  const allApplicants = [
    ...applicants,
    ...(applicants.some((a) => a.jambRegNo === demoApp.jambRegNo)
      ? []
      : [
          {
            id: 'app-hero-cdt',
            jambRegNo: demoApp.jambRegNo,
            fullName: demoApp.fullName,
            gender: demoApp.gender,
            stateOfOrigin: demoApp.stateOfOrigin,
            lga: demoApp.lga,
            phone: demoApp.phone,
            facultyId: demoApp.facultyId,
            facultyCode: demoApp.facultyCode,
            facultyName: demoApp.facultyName,
            programme: demoApp.programme,
            degreeAward: demoApp.degreeAward,
            entryMode: 'UTME' as const,
            utmeScore: demoApp.utmeSubjects.reduce((s, x) => s + x.score, 0),
            olevelPoints: 36,
            aggregateScore: Number(((demoApp.utmeSubjects.reduce((s, x) => s + x.score, 0) / 400) * 60 + 36).toFixed(1)),
            quotaCategory: 'Merit' as const,
            approvalStage: (demoApp.vcApprovedOffer
              ? 'Admission Released'
              : demoApp.registryRecommended
              ? 'Vice-Chancellor'
              : 'Admission Officer') as 'Admission Released' | 'Vice-Chancellor' | 'Admission Officer',
            acceptancePaid: demoApp.acceptanceFeePaid,
            acceptanceRRR: '3409-2026-9102',
            ocrVerified: true,
            allocatedMatricNo: demoApp.matricNo,
            allocatedEmail: demoApp.institutionalEmail,
            submittedDate: demoApp.submittedAt || '02 Dec 2026',
          },
        ]),
  ];

  const matchedApplicant =
    !matchedStudent && !matchedAlumni
      ? allApplicants.find((a) => {
          const admRef = `fuatech/reg/adm/${a.jambRegNo.toLowerCase()}`;
          const matchesDemoAppNo =
            a.jambRegNo === demoApp.jambRegNo &&
            (demoApp.appNo.toLowerCase() === normalized || demoApp.screeningRRR.toLowerCase() === normalized);
          return (
            matchesDemoAppNo ||
            a.jambRegNo.toLowerCase() === normalized ||
            admRef === normalized ||
            a.acceptanceRRR.toLowerCase() === normalized ||
            (a.allocatedMatricNo && a.allocatedMatricNo.toLowerCase() === normalized) ||
            (a.allocatedEmail && a.allocatedEmail.toLowerCase() === normalized)
          );
        })
      : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim();
    setSearchedQuery(cleaned);
    setSearchParams({ q: cleaned, tab: activeTab });
  };

  const quickSelect = (id: string) => {
    setQuery(id);
    setSearchedQuery(id);
    setSearchParams({ q: id, tab: activeTab });
  };

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'Registry & Verification' }]}
        badge="Cryptographic Senate Registry · Employer, Embassy & WES Verification"
        title="Unified Certificate & Transcript Verification"
        subtitle="Verify FUATech degree certificates, official academic transcripts, admission letters, and studentship records in real time using Matriculation Number, Certificate Serial, Tracking Ref, JAMB Reg No, or SHA-256 hash."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Dual Tab Switcher + Search Panel */}
        <div className="no-print fua-glass-card rounded-3xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('certificate')}
              className={`min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                activeTab === 'certificate'
                  ? 'bg-[#004d2b] text-white shadow'
                  : 'bg-white border border-[#c5d9cd] text-[#004d2b] hover:bg-[#e8f5ee]'
              }`}
            >
              <Award className="w-4 h-4 text-[#e8b84b]" />
              <span>Certificate &amp; Degree Verification</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('transcript')}
              className={`min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                activeTab === 'transcript'
                  ? 'bg-[#004d2b] text-white shadow'
                  : 'bg-white border border-[#c5d9cd] text-[#004d2b] hover:bg-[#e8f5ee]'
              }`}
            >
              <FileText className="w-4 h-4 text-[#e8b84b]" />
              <span>Transcript Verification &amp; Preview</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[#47594e] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Matric No, Cert Serial, Transcript Ref (FUA-TRN-2026-...), JAMB Reg No, or SHA-256..."
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-white border border-[#c5d9cd] text-sm font-medium focus:outline-none focus:border-[#004d2b]"
              />
            </div>
            <button
              type="submit"
              className="min-h-[48px] px-6 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <ShieldCheck className="w-4 h-4 text-[#e8b84b]" />
              <span>Verify Record</span>
            </button>
          </form>

          {/* 1-Click Demo Learner & Admission Letter Pills */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <span className="text-[#47594e] font-semibold shrink-0">Active Scholars ({students.length}):</span>
              {students.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => quickSelect(s.matricNo)}
                  className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    matchedStudent?.id === s.id
                      ? 'bg-[#004d2b] text-[#e8b84b] font-bold'
                      : 'bg-white border border-[#c5d9cd] text-[#004d2b] hover:bg-[#e8f5ee]'
                  }`}
                >
                  {s.matricNo} ({s.fullName.split(' ')[0]})
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <span className="text-[#47594e] font-semibold shrink-0">Admission Letters ({applicants.length}):</span>
              {applicants.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => quickSelect(a.allocatedMatricNo || a.jambRegNo)}
                  className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    matchedApplicant?.id === a.id
                      ? 'bg-[#004d2b] text-[#e8b84b] font-bold'
                      : 'bg-white border border-[#c5d9cd] text-[#004d2b] hover:bg-[#e8f5ee]'
                  }`}
                >
                  {a.jambRegNo} ({a.fullName.split(' ')[0]})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MATCHED SCHOLAR: Live Verification Banner + Single-Page A4 Certificate or Transcript */}
        {matchedStudent && (
          <div className="space-y-6">
            <div className="no-print rounded-2xl bg-emerald-50 border-2 border-[#006B3C] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#006B3C] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#006B3C]">
                    Authentic FUATech Senate Record Verified
                  </div>
                  <div className="font-editorial text-xl font-bold text-[#004d2b]">
                    {matchedStudent.fullName} · <span className="font-mono text-base">{matchedStudent.matricNo}</span>
                  </div>
                  <div className="text-xs text-[#47594e] mt-0.5">
                    {matchedStudent.degreeAward} {matchedStudent.programme} · {matchedStudent.facultyName} · CGPA{' '}
                    <strong>{calculateGPA(matchedStudent.courses).gpa.toFixed(2)} / 5.00</strong>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Link
                  to="/transcript"
                  className="px-4 py-2 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C]"
                >
                  Request WES / Courier Dispatch
                </Link>
              </div>
            </div>

            {activeTab === 'certificate' ? (
              <OfficialCertificateDocument student={matchedStudent} />
            ) : (
              <OfficialTranscriptDocument student={matchedStudent} />
            )}
          </div>
        )}

        {/* MATCHED ALUMNI GRADUATE */}
        {matchedAlumni && (
          <div className="bg-white rounded-2xl border-2 border-[#006B3C] shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-[#004d2b] via-[#006B3C] to-[#0f766e] text-white px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-[#e8b84b] shrink-0" />
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#e8b84b]">
                    Authentic Alumni Degree Certificate Verified • Senate Roll Confirmed
                  </div>
                  <div className="text-xs text-[#D6EAE0]">
                    {matchedAlumni.convocationSet} ({matchedAlumni.graduationYear}) • Conferred {matchedAlumni.confermentDate} • {UNIVERSITY_PROFILE.name}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/alumni"
                  className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <GraduationCap className="w-3.5 h-3.5" /> Alumni Roll ({ALUMNI_GRADUATES.length})
                </Link>
              </div>
            </div>
            <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div><span className="text-[#47594e] block">Graduate Name</span><strong className="text-sm text-[#004d2b]">{matchedAlumni.fullName}</strong></div>
              <div><span className="text-[#47594e] block">Matriculation Number</span><strong className="font-mono text-[#006B3C]">{matchedAlumni.matricNo}</strong></div>
              <div><span className="text-[#47594e] block">Certificate ID</span><strong className="font-mono">{matchedAlumni.certId}</strong></div>
              <div><span className="text-[#47594e] block">Programme</span><strong>{matchedAlumni.degreeAward} {matchedAlumni.course}</strong></div>
              <div><span className="text-[#47594e] block">Class of Honours</span><strong className="text-[#006B3C]">{matchedAlumni.degreeClass} (CGPA {matchedAlumni.cgpa.toFixed(2)})</strong></div>
              <div><span className="text-[#47594e] block">Registry Verification ID</span><strong className="font-mono">{matchedAlumni.certRegistryId}</strong></div>
            </div>
          </div>
        )}

        {/* MATCHED ADMISSION APPLICANT */}
        {matchedApplicant && (
          <div className="bg-white rounded-2xl border-2 border-[#C8962A] shadow-xl overflow-hidden">
            <div className="bg-[#004d2b] text-white px-6 py-4 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#e8b84b] shrink-0" />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#e8b84b]">
                  Verified 2026/2027 Admission Record • JAMB CAPS Synchronized
                </div>
                <div className="text-sm font-bold">{matchedApplicant.fullName} ({matchedApplicant.jambRegNo})</div>
              </div>
            </div>
            <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div><span className="text-[#47594e] block">Faculty</span><strong className="text-[#004d2b]">{matchedApplicant.facultyName}</strong></div>
              <div><span className="text-[#47594e] block">Programme</span><strong>{matchedApplicant.degreeAward} {matchedApplicant.programme}</strong></div>
              <div><span className="text-[#47594e] block">Approval Stage</span><strong className="text-[#006B3C]">{matchedApplicant.approvalStage}</strong></div>
              <div><span className="text-[#47594e] block">UTME / Aggregate</span><strong>{matchedApplicant.utmeScore} / {matchedApplicant.aggregateScore}% ({matchedApplicant.quotaCategory})</strong></div>
              <div><span className="text-[#47594e] block">Allocated Matric No</span><strong className="font-mono">{matchedApplicant.allocatedMatricNo || 'Pending Matriculation'}</strong></div>
              <div><span className="text-[#47594e] block">Acceptance RRR</span><strong className="font-mono">{matchedApplicant.acceptanceRRR}</strong></div>
            </div>
          </div>
        )}

        {/* NOT FOUND */}
        {!matchedStudent && !matchedAlumni && !matchedApplicant && (
          <div className="fua-glass-card rounded-2xl p-8 text-center space-y-3 border-amber-300">
            <AlertTriangle className="w-10 h-10 text-[#C8962A] mx-auto" />
            <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">No Matching Record Found</h2>
            <p className="text-sm text-[#47594e] max-w-md mx-auto">
              No FUATech certificate, transcript, or admission record matched <code className="font-mono font-bold">{searchedQuery}</code>. Check the identifier or select one of the verified scholars above.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
