import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import {
  GraduationCap,
  CheckCircle2,
  Clock,
  CreditCard,
  Printer,
  BookOpen,
  FileText,
  Award,
  ShieldCheck,
  Landmark,
  Building2,
  Crown,
  ServerCog,
  Download,
  Megaphone,
  Bell,
  Lock,
  Unlock,
  Plus,
  Trash2,
  LogOut,
  ArrowRight,
  Sparkles,
  Home,
  Mail,
} from 'lucide-react';
import { usePortal, SubsystemSwitches } from '../context/PortalContext';
import {
  FACULTIES,
  UNIVERSITY_PROFILE,
  calculateGPA,
  getGradeInfo,
  formatNaira,
} from '../data/fuatechData';
import { STAFF_ACCOUNTS, CDT_100L_COURSES } from '../data/rbacAndDemoData';
import { PrintableDocumentModal, PrintableDocType } from '../components/PrintableDocuments';
import { PortalSystemStatusBar } from '../components/PortalSystemStatusBar';
import {
  StudentNotificationBell,
  AcademicAdvisorCard,
  StudentAcademicPlannerPanel,
  StudentDigitalIdCardPanel,
} from '../components/EduErpStudentExtras';

type StudentTab = 'overview' | 'courses' | 'fees' | 'lms' | 'planner' | 'idcard' | 'exams' | 'graduation';

export const EduErpPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    session,
    logout,
    loginAsStaff,
    loginAsStudent,
    students,
    activeStudent,
    applicants,
    auditLogs,
    broadcastBanner,
    setBroadcastBanner,
    subsystems,
    toggleSubsystem,
    demoApp,
    transactions,
    registryRecommendDemo,
    vcApproveDemoOffer,
    studentAcceptOffer,
    payDemoFee,
    bursaryReconcileTransaction,
    bursaryReconcileAllForDemo,
    registryMatriculateDemo,
    studentRegisterDemoCourses,
    studentOnboardToLms,
    pushLmsNotification,
    addElectiveCourse,
    dropCourse,
    updateCourseScore,
    toggleHodLock,
    payStudentFee,
    advanceApplicantStage,
    clearAndMatriculateApplicant,
    resetDemoState,
  } = usePortal();

  const [studentTab, setStudentTab] = useState<StudentTab>('overview');
  const [gatewayChoice, setGatewayChoice] = useState<'Remita TSA' | 'Paystack' | 'Flutterwave'>('Remita TSA');
  const [selected100LCodes, setSelected100LCodes] = useState<string[]>(demoApp.registeredCourseCodes);
  const [broadcastInput, setBroadcastInput] = useState(broadcastBanner);
  const [notifTitle, setNotifTitle] = useState('CSC 101 Week 2 Practical Lab Scheduled');
  const [notifBody, setNotifBody] = useState('All 100L Computing students should complete Module 01 & 02 before Friday 4:00 PM.');
  const [toast, setToast] = useState<string | null>(null);
  const [printDoc, setPrintDoc] = useState<PrintableDocType | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  // If no active session, prompt role sign-in cleanly
  if (!session) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center space-y-6">
        <div className="bg-white rounded-2xl border-2 border-[#C8962A] p-8 shadow-lg space-y-5">
          <img src="/fuatech-logo.png" alt="FUATech" className="h-20 w-20 mx-auto object-contain" />
          <h1 className="font-editorial text-3xl font-bold text-[#004d2b]">
            Authentication Required — FUATech EduERP
          </h1>
          <p className="text-sm text-[#525e57] max-w-xl mx-auto">
            EduERP enforces strict Role-Based Access Control (RBAC). Choose your institutional account below to open your scoped workspace.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            <button
              onClick={() => loginAsStudent(demoApp.matricNo || 'demo-applicant')}
              className="px-4 py-2.5 rounded-xl bg-[#006B3C] text-white text-xs font-extrabold cursor-pointer"
            >
              Sign In as Student ({demoApp.firstName})
            </button>
            <button onClick={() => loginAsStaff('bursary')} className="px-4 py-2.5 rounded-xl bg-[#004d2b] text-[#e8b84b] text-xs font-bold cursor-pointer">
              Financial Management
            </button>
            <button onClick={() => loginAsStaff('registry')} className="px-4 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold cursor-pointer">
              Academic Registry
            </button>
            <button onClick={() => loginAsStaff('vc')} className="px-4 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold cursor-pointer">
              Vice-Chancellor
            </button>
            <button onClick={() => navigate('/login?role=global_admin')} className="px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer">
              Global Admin (Password Req.)
            </button>
          </div>
        </div>
      </div>
    );
  }

  const utmeTotal = demoApp.utmeSubjects.reduce((s, x) => s + x.score, 0);
  const demoApplicantForLetter = {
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
    utmeScore: utmeTotal,
    olevelPoints: 36,
    aggregateScore: Number(((utmeTotal / 400) * 60 + 36).toFixed(1)),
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
  };

  const handleExportCsv = (filename: string) => {
    const headers = ['MatricNo', 'FullName', 'Email', 'Faculty', 'Programme', 'Level', 'CGPA'];
    const rows = students.map((s) => {
      const g = calculateGPA(s.courses);
      return [s.matricNo, `"${s.fullName}"`, s.email, `"${s.facultyName}"`, `"${s.programme}"`, `"${s.level}"`, g.gpa.toFixed(2)].join(',');
    });
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${filename}`);
  };

  // =========================================================================
  // ROLE 1: STRICTLY SCOPED STUDENT DASHBOARD (NO STAFF OR ADMIN ACCESS!)
  // =========================================================================
  if (session.role === 'student') {
    const isHeroStudent =
      session.userId === 'demo-applicant' ||
      session.matricNo === demoApp.matricNo ||
      session.matricNo === demoApp.appNo;

    const myRecord = students.find((s) => s.id === session.userId || s.matricNo === session.matricNo) || null;
    const gpaStats = myRecord ? calculateGPA(myRecord.courses) : null;
    const totalRegisteredUnits = myRecord ? myRecord.courses.reduce((a, b) => a + b.units, 0) : 0;

    return (
      <div className="pb-12">
        {toast && (
          <div className="no-print fixed bottom-20 md:bottom-5 right-5 z-50 bg-[#004d2b] text-white border border-[#C8962A] px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-semibold max-w-sm">
            <CheckCircle2 className="w-4 h-4 text-[#e8b84b] shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Scoped Student Header Banner */}
        <div className="no-print bg-[#004d2b] text-white border-b-2 border-[#C8962A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-[#006B3C] text-[#e8b84b] font-editorial text-2xl font-bold flex items-center justify-center ring-2 ring-[#C8962A] shrink-0">
                  {myRecord ? myRecord.avatarInitials : demoApp.passportInitials}
                </div>
                <div>
                  <span className="px-2 py-0.5 rounded bg-[#C8962A] text-[#004d2b] text-[10px] font-extrabold uppercase">
                    Personal Student Dashboard • RBAC Scoped
                  </span>
                  <h1 className="font-editorial text-2xl sm:text-3xl font-bold mt-0.5">{session.fullName}</h1>
                  <div className="text-xs text-[#C4D9CF] font-mono">
                    {myRecord ? `${myRecord.matricNo} • ${myRecord.email}` : `${demoApp.appNo} • JAMB ${demoApp.jambRegNo}`}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <StudentNotificationBell />
                {(myRecord || demoApp.lmsOnboarded) && (
                  <button
                    onClick={() => navigate('/lms')}
                    className="px-4 py-2.5 rounded-xl bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" /> Enter Digital LMS Classroom →
                  </button>
                )}
                <button
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="px-3.5 py-2.5 rounded-xl border border-white/25 hover:bg-white/10 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>
            </div>

            {/* Student-Only Sub-Navigation */}
            <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap gap-2 py-1">
              {[
                { id: 'overview', label: 'My Status & Profile' },
                { id: 'fees', label: 'My Fees & e-Receipts' },
                { id: 'courses', label: 'Form 01 Course Reg' },
                { id: 'lms', label: 'My LMS Courses' },
                { id: 'planner', label: 'Timetable & CGPA' },
                { id: 'idcard', label: 'Digital Student ID' },
                ...(myRecord
                  ? [
                      { id: 'exams', label: 'Exam Docket & Results' },
                      { id: 'graduation', label: 'Transcripts & Certs' },
                    ]
                  : []),
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setStudentTab(t.id as StudentTab)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                    studentTab === t.id
                      ? 'bg-[#006B3C] text-white border-[#e8b84b] shadow-xs'
                      : 'bg-white/10 text-[#DCEAE3] border-transparent hover:bg-white/20'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <PortalSystemStatusBar />

        {/* Student Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 space-y-6">
          {/* HERO STUDENT ONBOARDING JOURNEY (for Etido-Abasi Victor Ekpo) */}
          {isHeroStudent && studentTab === 'overview' && (
            <div className="space-y-6">
              {/* Live Admission & Onboarding Status Tracker */}
              <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase text-[#9a701c]">
                      Faculty of Computing and Digital Transformation • B.Sc. Computer Science & Digital Agri-Systems
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b]">
                      My Admission, Payment & Onboarding Progress
                    </h2>
                  </div>
                  {demoApp.vcApprovedOffer && (
                    <button
                      onClick={() => setPrintDoc({ kind: 'admission', applicant: demoApplicantForLetter })}
                      className="px-4 py-2.5 rounded-xl bg-[#004d2b] text-[#e8b84b] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-4 h-4" /> Print Provisional Admission Letter
                    </button>
                  )}
                </div>

                {/* 6 Milestone Tiles */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
                  {[
                    { label: 'Application Submitted', done: demoApp.submitted },
                    { label: 'Registry Screened', done: demoApp.registryRecommended },
                    { label: 'VC Offer Released', done: demoApp.vcApprovedOffer },
                    { label: 'Fees Paid & Reconciled', done: demoApp.bursaryReconciled },
                    { label: 'Matriculated', done: demoApp.matriculated },
                    { label: 'LMS Onboarded', done: demoApp.lmsOnboarded },
                  ].map((m, idx) => (
                    <div
                      key={m.label}
                      className={`p-3 rounded-xl border text-center ${
                        m.done ? 'bg-[#006B3C] text-white border-[#006B3C]' : 'bg-[#FCFBF7] text-[#5B6F65] border-[#DFD8C5]'
                      }`}
                    >
                      <div className={`text-[10px] font-bold ${m.done ? 'text-[#e8b84b]' : ''}`}>0{idx + 1}</div>
                      <div className="font-bold mt-1 leading-tight">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Contextual Next Action Card strictly for the Student */}
                {!demoApp.submitted && (
                  <div className="p-5 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <strong className="text-amber-950 text-sm">Complete Your Undergraduate Application</strong>
                      <p className="text-amber-900 mt-0.5">Finish your JAMB UTME (302/400) & O'Level submission to enter screening.</p>
                    </div>
                    <Link to="/undergraduate-admission" className="px-4 py-2.5 rounded-xl bg-[#006B3C] text-white font-bold shrink-0">
                      Continue Application →
                    </Link>
                  </div>
                )}

                {demoApp.submitted && !demoApp.vcApprovedOffer && (
                  <div className="p-5 rounded-xl bg-[#f5f5f2] border border-[#C8962A]/60 text-xs space-y-1.5">
                    <div className="font-extrabold text-sm text-[#004d2b] flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#9a701c]" /> Application Under University Review
                    </div>
                    <p className="text-[#3C5247]">
                      {demoApp.registryRecommended
                        ? 'Academic Registry has verified your JAMB (302/400) & WAEC results and recommended Merit Admission to the Vice-Chancellor. Awaiting final VC release.'
                        : 'Your submitted application is queued at the Office of the Registrar (Academic Registry) for JAMB CAPS & O’Level screening.'}
                    </p>
                  </div>
                )}

                {demoApp.vcApprovedOffer && !demoApp.offerAccepted && (
                  <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-[#006B3C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-extrabold uppercase text-[#006B3C]">
                        🎉 Congratulations! Provisional Admission Offered
                      </div>
                      <div className="font-bold text-base text-[#004d2b] mt-0.5">
                        B.Sc. Computer Science & Digital Agri-Systems — Faculty of Computing & Digital Transformation
                      </div>
                      <p className="text-xs text-[#2F463B] mt-1">
                        Approved by Vice-Chancellor {UNIVERSITY_PROFILE.viceChancellor}. Accept your offer to unlock fee settlement.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        studentAcceptOffer();
                        setStudentTab('fees');
                        showToast('Provisional Admission accepted! Proceed to pay Acceptance & Tuition fees.');
                      }}
                      className="px-5 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer shrink-0"
                    >
                      Accept Admission Offer →
                    </button>
                  </div>
                )}

                {demoApp.offerAccepted && (!demoApp.acceptanceFeePaid || !demoApp.tuitionFeePaid) && (
                  <div className="p-5 rounded-2xl bg-[#f5f5f2] border-2 border-[#C8962A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-sm text-[#004d2b]">Action Required: Settle Acceptance & Tuition Fees</div>
                      <p className="text-xs text-[#525e57] mt-0.5">
                        Pay your Acceptance Fee (₦35,000), Tuition & Lab Fee (₦125,000), and Hostel Fee (₦45,000) so Financial Management can clear your matriculation.
                      </p>
                    </div>
                    <button onClick={() => setStudentTab('fees')} className="px-5 py-2.5 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer shrink-0">
                      Go to My Fees →
                    </button>
                  </div>
                )}

                {demoApp.acceptanceFeePaid && demoApp.tuitionFeePaid && !demoApp.bursaryReconciled && (
                  <div className="p-5 rounded-xl bg-amber-50 border border-amber-200 text-xs">
                    <strong className="text-amber-950 text-sm block">Payments Submitted — Awaiting Financial Management TSA Reconciliation</strong>
                    <p className="text-amber-900 mt-1">
                      Your Acceptance (₦35,000) and Tuition (₦125,000) payments have been sent to the University Bursar for Remita TSA reconciliation.
                    </p>
                  </div>
                )}

                {demoApp.bursaryReconciled && !demoApp.matriculated && (
                  <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                    <strong className="text-[#006B3C] text-sm block">✓ Financial Clearance Verified — Awaiting Registry Matriculation Number</strong>
                    <p className="text-[#2F463B] mt-1">
                      Financial Management has cleared all your fees. Academic Registry will now provision your Matriculation Number and `@student.fuatech.edu.ng` cloud email.
                    </p>
                  </div>
                )}

                {demoApp.matriculated && !demoApp.coursesRegistered && (
                  <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-[#006B3C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-extrabold uppercase text-[#006B3C]">
                        ✓ Matriculated: {demoApp.matricNo} • {demoApp.institutionalEmail}
                      </div>
                      <div className="font-bold text-sm text-[#004d2b] mt-0.5">
                        Next Step: Register Your First-Semester Computing Courses (Form 01)
                      </div>
                    </div>
                    <button onClick={() => setStudentTab('courses')} className="px-5 py-2.5 rounded-xl bg-[#006B3C] text-white text-xs font-extrabold cursor-pointer shrink-0">
                      Open Form 01 Course Reg →
                    </button>
                  </div>
                )}

                {demoApp.coursesRegistered && (
                  <div className="p-5 rounded-2xl bg-[#004d2b] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-extrabold uppercase text-[#e8b84b]">
                        {demoApp.lmsOnboarded ? '✓ Onboarded to FUATech Digital LMS' : 'Courses Registered — Ready for LMS Onboarding'}
                      </div>
                      <div className="font-bold text-base mt-0.5">
                        {demoApp.registeredCourseCodes.length} Computing & Digital Transformation Courses Active
                      </div>
                      <div className="text-xs text-[#C6D8CF] mt-0.5">
                        Enrolled: {demoApp.registeredCourseCodes.join(' • ')}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        if (!demoApp.lmsOnboarded) studentOnboardToLms();
                        navigate('/lms');
                      }}
                      className="px-5 py-3 rounded-xl bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-xs font-extrabold cursor-pointer shrink-0 flex items-center gap-1.5"
                    >
                      <BookOpen className="w-4 h-4" />
                      {demoApp.lmsOnboarded ? 'Resume Courses in LMS →' : 'Complete Onboarding & Enter LMS →'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* REGULAR ENROLLED STUDENT OVERVIEW (or Matriculated Hero Dossier) */}
          {studentTab === 'overview' && myRecord && (
            <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFECE3]">
                <div>
                  <div className="text-xs font-extrabold uppercase text-[#9a701c]">Verified Student Dossier</div>
                  <h3 className="font-editorial text-2xl font-bold text-[#004d2b]">{myRecord.fullName}</h3>
                  <div className="text-xs text-[#525e57]">{myRecord.programme} • {myRecord.facultyName}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => setPrintDoc({ kind: 'form01', student: myRecord })} className="px-3.5 py-2 rounded-xl bg-[#004d2b] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                    <Printer className="w-3.5 h-3.5" /> Form 01
                  </button>
                  <button onClick={() => setPrintDoc({ kind: 'docket', student: myRecord })} className="px-3.5 py-2 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                    <ShieldCheck className="w-3.5 h-3.5" /> CBT Docket
                  </button>
                  <button onClick={() => setPrintDoc({ kind: 'hostel', student: myRecord })} className="px-3.5 py-2 rounded-xl border border-[#D4CCB8] text-[#004d2b] text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                    <Home className="w-3.5 h-3.5" /> Hostel Pass
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#E5DEC9]">
                  <span className="text-[10px] uppercase text-[#5B6F65] font-bold">Matriculation No</span>
                  <div className="font-mono font-extrabold text-sm text-[#004d2b] mt-1">{myRecord.matricNo}</div>
                </div>
                <div className="p-4 rounded-xl bg-[#006B3C]/5 border border-[#006B3C]/30">
                  <span className="text-[10px] uppercase text-[#006B3C] font-bold flex items-center gap-1"><Mail className="w-3 h-3" /> Official Email</span>
                  <div className="font-mono font-bold text-xs text-[#006B3C] mt-1 break-all">{myRecord.email}</div>
                </div>
                <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#E5DEC9]">
                  <span className="text-[10px] uppercase text-[#5B6F65] font-bold">Registered Load</span>
                  <div className="font-extrabold text-xl text-[#004d2b] mt-1 tabular-nums">{totalRegisteredUnits} / 24 CU</div>
                </div>
                <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#E5DEC9]">
                  <span className="text-[10px] uppercase text-[#5B6F65] font-bold">Cumulative GPA</span>
                  <div className="font-extrabold text-xl text-[#006B3C] mt-1 tabular-nums">{gpaStats?.gpa.toFixed(2)} / 5.00</div>
                </div>
              </div>
            </div>
            <AcademicAdvisorCard facultyName={myRecord.facultyName} level={myRecord.level || '100 Level'} />
            </div>
          )}

          {/* ACADEMIC ADVISOR CARD FOR HERO ONBOARDING STUDENT */}
          {studentTab === 'overview' && !myRecord && (
            <AcademicAdvisorCard
              facultyName="Faculty of Computing and Digital Transformation"
              level="100 Level"
            />
          )}

          {/* STUDENT TAB: TIMETABLE & WHAT-IF CGPA SIMULATOR */}
          {studentTab === 'planner' && (
            <StudentAcademicPlannerPanel currentCgpa={gpaStats ? Number(gpaStats.gpa.toFixed(2)) : 4.35} />
          )}

          {/* STUDENT TAB: DIGITAL STUDENT ID CARD */}
          {studentTab === 'idcard' && (
            <StudentDigitalIdCardPanel
              student={{
                fullName: myRecord?.fullName || demoApp.fullName,
                matricNo: myRecord?.matricNo || demoApp.appNo,
                email: myRecord?.email || 'student@student.fuatech.edu.ng',
                programme: myRecord?.programme || demoApp.programme,
                facultyName: myRecord?.facultyName || 'Faculty of Computing & Digital Transformation',
                level: myRecord?.level || '100 Level',
                session: '2026/2027',
                currentGpa: gpaStats?.gpa,
              }}
            />
          )}

          {/* STUDENT TAB: FEES & PAYMENTS */}
          {studentTab === 'fees' && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold uppercase text-[#9a701c]">Personal Student Bursary Ledger</div>
                  <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">Fee Payments & Official e-Receipts</h2>
                </div>
                <div className="flex items-center gap-1.5 text-xs">
                  {(['Remita TSA', 'Paystack', 'Flutterwave'] as const).map((gw) => (
                    <button
                      key={gw}
                      onClick={() => setGatewayChoice(gw)}
                      className={`px-2.5 py-1.5 rounded-lg font-bold cursor-pointer ${
                        gatewayChoice === gw ? 'bg-[#006B3C] text-white' : 'bg-[#f5f5f2] text-[#004d2b]'
                      }`}
                    >
                      {gw}
                    </button>
                  ))}
                </div>
              </div>

              {isHeroStudent && !myRecord ? (
                <div className="space-y-3">
                  {[
                    { type: 'acceptance' as const, label: '2026/2027 Admission Acceptance & Biometric Clearance Fee', amount: 35000, rrr: '3409-2026-9102', paid: demoApp.acceptanceFeePaid, required: true },
                    { type: 'tuition' as const, label: '2026/2027 Computing Tuition, Cloud GPU Lab & ICT Fee', amount: 125000, rrr: '3409-2026-9405', paid: demoApp.tuitionFeePaid, required: true },
                    { type: 'hostel' as const, label: '2026/2027 Campus Hostel Accommodation (Obong Attah Hall)', amount: 45000, rrr: '3409-2026-9618', paid: demoApp.hostelFeePaid, required: false },
                  ].map((item) => (
                    <div key={item.type} className="p-4 rounded-xl border border-[#E2DAC7] bg-[#FCFBF7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="font-bold text-sm text-[#004d2b]">{item.label}</div>
                        <div className="text-xs text-[#5B6F65] font-mono mt-0.5">
                          RRR: {item.rrr} • {item.required ? 'Mandatory for Matriculation' : 'Optional Residential'}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <strong className="text-base tabular-nums">{formatNaira(item.amount)}</strong>
                        {!demoApp.vcApprovedOffer ? (
                          <span className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-500 text-xs font-bold">
                            Awaiting Offer
                          </span>
                        ) : item.paid ? (
                          <span className="px-3 py-1.5 rounded-lg bg-emerald-100 text-[#006B3C] text-xs font-extrabold">
                            {demoApp.bursaryReconciled ? '✓ Reconciled' : '✓ Paid (Pending Bursary)'}
                          </span>
                        ) : (
                          <button
                            onClick={() => {
                              payDemoFee(item.type, gatewayChoice);
                              showToast(`Paid ${formatNaira(item.amount)} via ${gatewayChoice}! Queued for Financial Management verification.`);
                            }}
                            className="px-4 py-2 rounded-xl bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                          >
                            <CreditCard className="w-3.5 h-3.5" /> Pay via {gatewayChoice}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                myRecord && (
                  <div className="space-y-3">
                    {myRecord.fees.map((fee) => (
                      <div key={fee.id} className="p-4 rounded-xl border border-[#E2DAC7] bg-[#FCFBF7] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="font-bold text-sm text-[#004d2b]">{fee.description}</div>
                          <div className="text-xs text-[#5B6F65] font-mono">RRR: {fee.rrr} • {fee.gateway}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <strong className="tabular-nums">{formatNaira(fee.amount)}</strong>
                          {fee.status === 'PAID' ? (
                            <button
                              onClick={() => setPrintDoc({ kind: 'receipt', student: myRecord, fee })}
                              className="px-3.5 py-2 rounded-xl bg-[#004d2b] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Printer className="w-3.5 h-3.5" /> e-Receipt
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                payStudentFee(myRecord.id, fee.id, gatewayChoice);
                                showToast(`Settled ${formatNaira(fee.amount)} via ${gatewayChoice}`);
                              }}
                              className="px-3.5 py-2 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer"
                            >
                              Pay Now
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          )}

          {/* STUDENT TAB: FORM 01 COURSE REGISTRATION & ONBOARDING */}
          {studentTab === 'courses' && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-5">
              {isHeroStudent && !demoApp.matriculated ? (
                <div className="p-6 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
                  <strong className="text-sm block">Course Registration Locked Pending Matriculation</strong>
                  <p className="mt-1">
                    Complete Acceptance & Tuition Fee payment, Financial Management reconciliation, and Academic Registry Matriculation Number provisioning to unlock Form 01 Course Registration.
                  </p>
                </div>
              ) : isHeroStudent ? (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-extrabold uppercase text-[#9a701c]">
                        NUC CCMAS Form 01 • 100 Level First Semester (Computing & Digital Transformation)
                      </div>
                      <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
                        Select & Register Your Courses ({CDT_100L_COURSES.filter((c) => selected100LCodes.includes(c.code)).reduce((a, b) => a + b.units, 0)} / 24 CU)
                      </h2>
                    </div>
                    {myRecord && (
                      <button onClick={() => setPrintDoc({ kind: 'form01', student: myRecord })} className="px-4 py-2 rounded-xl bg-[#004d2b] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                        <Printer className="w-3.5 h-3.5" /> Print Signed Form 01
                      </button>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {CDT_100L_COURSES.map((c) => {
                      const checked = selected100LCodes.includes(c.code);
                      const lockedCore = c.type === 'CORE' || c.type === 'GST';
                      return (
                        <label
                          key={c.code}
                          className={`p-4 rounded-xl border flex items-center justify-between gap-3 cursor-pointer ${
                            checked ? 'bg-emerald-50/60 border-[#006B3C]' : 'bg-[#FCFBF7] border-[#E2DAC7]'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={lockedCore}
                              onChange={() =>
                                setSelected100LCodes((prev) =>
                                  prev.includes(c.code) ? prev.filter((x) => x !== c.code) : [...prev, c.code]
                                )
                              }
                              className="mt-1 accent-[#006B3C]"
                            />
                            <div>
                              <div className="text-xs font-extrabold text-[#006B3C]">
                                {c.code} • {c.units} CU • {c.type}{' '}
                                {c.lmsEnabled && (
                                  <span className="ml-1 px-1.5 py-0.5 rounded bg-[#004d2b] text-[#e8b84b] text-[10px]">
                                    LMS Enabled
                                  </span>
                                )}
                              </div>
                              <div className="font-bold text-sm text-[#004d2b]">{c.title}</div>
                              <div className="text-[11px] text-[#5B6F65]">Lecturer: {c.lecturer}</div>
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => {
                        studentRegisterDemoCourses(selected100LCodes);
                        showToast('Form 01 Course Registration submitted! Ready for LMS Onboarding.');
                      }}
                      className="px-5 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer"
                    >
                      {demoApp.coursesRegistered ? '✓ Update Registered Courses (Form 01)' : 'Submit Form 01 Course Registration'}
                    </button>
                    {demoApp.coursesRegistered && (
                      <button
                        onClick={() => {
                          studentOnboardToLms();
                          navigate('/lms');
                        }}
                        className="px-5 py-3 rounded-xl bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" /> Complete LMS Onboarding & Start Learning →
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                myRecord && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
                        My Registered Courses ({totalRegisteredUnits} / 24 CU)
                      </h2>
                      <button onClick={() => setPrintDoc({ kind: 'form01', student: myRecord })} className="px-4 py-2 rounded-xl bg-[#004d2b] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                        <Printer className="w-3.5 h-3.5" /> Print Form 01
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead>
                          <tr className="bg-[#f5f5f2] border-y border-[#E2DAC7]">
                            <th className="p-2.5">Code</th>
                            <th className="p-2.5">Title</th>
                            <th className="p-2.5 text-center">CU</th>
                            <th className="p-2.5 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EFECE3]">
                          {myRecord.courses.map((c) => (
                            <tr key={c.code}>
                              <td className="p-2.5 font-bold text-[#006B3C]">{c.code}</td>
                              <td className="p-2.5">{c.title}</td>
                              <td className="p-2.5 text-center font-bold">{c.units}</td>
                              <td className="p-2.5 text-right">
                                {c.type === 'ELECTIVE' ? (
                                  <button onClick={() => dropCourse(myRecord.id, c.code)} className="text-red-700 font-bold inline-flex items-center gap-1 cursor-pointer">
                                    <Trash2 className="w-3 h-3" /> Drop
                                  </button>
                                ) : (
                                  <span className="text-[#7D8F85]">Core</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {myRecord.electivesPool.map((el) => (
                        <div key={el.code} className="p-3 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] flex items-center justify-between gap-2 text-xs">
                          <div><strong>{el.code}</strong> ({el.units} CU) — {el.title}</div>
                          <button onClick={() => showToast(addElectiveCourse(myRecord.id, el).message)} className="px-2.5 py-1 rounded-lg bg-[#006B3C] text-white font-bold flex items-center gap-1 cursor-pointer shrink-0">
                            <Plus className="w-3 h-3" /> Add
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          )}

          {/* STUDENT TAB: MY ONBOARDED LMS COURSES */}
          {studentTab === 'lms' && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold uppercase text-[#9a701c]">FUATech Directorate of E-Learning</div>
                  <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">My Enrolled LMS Classrooms</h2>
                </div>
                <button
                  onClick={() => {
                    if (isHeroStudent && !demoApp.lmsOnboarded && demoApp.coursesRegistered) studentOnboardToLms();
                    navigate('/lms');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#e8b84b]" /> Launch Full-Screen Digital LMS →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(isHeroStudent
                  ? CDT_100L_COURSES.filter((c) => c.lmsEnabled && demoApp.registeredCourseCodes.includes(c.code))
                  : myRecord?.courses.slice(0, 3).map((c) => ({ code: c.code, title: c.title, units: c.units, lecturer: c.lecturer })) || []
                ).map((c) => (
                  <div key={c.code} className="p-4 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] flex flex-col justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-[#004d2b] text-[#e8b84b] text-[10px] font-extrabold">{c.code} • {c.units} CU</span>
                      <div className="font-bold text-sm text-[#004d2b] mt-2">{c.title}</div>
                      <div className="text-[11px] text-[#5B6F65] mt-1">{c.lecturer}</div>
                    </div>
                    <button
                      onClick={() => {
                        if (isHeroStudent && !demoApp.lmsOnboarded) studentOnboardToLms();
                        navigate(`/lms?course=${encodeURIComponent(c.code)}`);
                      }}
                      className="mt-4 w-full py-2 rounded-lg bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-bold cursor-pointer"
                    >
                      Open Classroom →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STUDENT TAB: EXAM DOCKET & RESULTS (READ-ONLY FOR STUDENT!) */}
          {studentTab === 'exams' && myRecord && gpaStats && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">My Examination Docket & Senate Results</h2>
                  <p className="text-xs text-[#525e57]">Read-only verified result transcript (Grades can only be moderated by Examiners/Registry).</p>
                </div>
                <button onClick={() => setPrintDoc({ kind: 'docket', student: myRecord })} className="px-4 py-2 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer">
                  Print CBT Docket
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="bg-[#f5f5f2] border-y border-[#E2DAC7]">
                      <th className="p-2.5">Code</th>
                      <th className="p-2.5">Course Title</th>
                      <th className="p-2.5 text-center">CU</th>
                      <th className="p-2.5 text-center">CA (30)</th>
                      <th className="p-2.5 text-center">Exam (70)</th>
                      <th className="p-2.5 text-center">Total</th>
                      <th className="p-2.5 text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE3]">
                    {myRecord.courses.map((c) => {
                      const total = c.caScore + c.examScore;
                      const g = getGradeInfo(total);
                      return (
                        <tr key={c.code}>
                          <td className="p-2.5 font-bold text-[#006B3C]">{c.code}</td>
                          <td className="p-2.5">{c.title}</td>
                          <td className="p-2.5 text-center">{c.units}</td>
                          <td className="p-2.5 text-center tabular-nums">{c.caScore}</td>
                          <td className="p-2.5 text-center tabular-nums">{c.examScore}</td>
                          <td className="p-2.5 text-center font-bold tabular-nums">{total}</td>
                          <td className="p-2.5 text-center font-extrabold text-[#006B3C]">{g.grade}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* STUDENT TAB: CREDENTIALS */}
          {studentTab === 'graduation' && myRecord && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm flex flex-wrap gap-3 items-center justify-between">
              <div>
                <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">My Official E-Transcript & QR E-Certificate</h2>
                <p className="text-xs text-[#525e57] mt-0.5">SHA-256 Hash: <code className="font-mono">{myRecord.verificationHash}</code></p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link to="/transcript" className="px-4 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" /> Official E-Transcript
                </Link>
                <Link to={`/certificate?id=${myRecord.matricNo}`} className="px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" /> A4 QR E-Certificate
                </Link>
              </div>
            </div>
          )}
        </div>

        <PrintableDocumentModal doc={printDoc} onClose={() => setPrintDoc(null)} />
      </div>
    );
  }

  // =========================================================================
  // ROLE 2: FINANCIAL MANAGEMENT (BURSARY) WORKSPACE
  // =========================================================================
  if (session.role === 'bursary') {
    const settledSum = transactions.filter((t) => t.status === 'RECONCILED').reduce((a, b) => a + b.amount, 0);
    const pendingTxs = transactions.filter((t) => t.status === 'PAID_PENDING_RECONCILIATION');

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {toast && (
          <div className="no-print fixed bottom-20 md:bottom-5 right-5 z-50 bg-[#004d2b] text-white border border-[#C8962A] px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold">
            ✓ {toast}
          </div>
        )}

        <div className="bg-[#004d2b] text-white rounded-2xl p-6 sm:p-8 border-2 border-[#C8962A] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-[#C8962A] text-[#004d2b] flex items-center justify-center shrink-0">
              <Landmark className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#e8b84b]">
                Role: Financial Management • Directorate of Bursary & TSA
              </span>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold mt-0.5">{session.fullName}</h1>
              <div className="text-xs text-[#C4D9CF]">{session.title} • {session.email}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => handleExportCsv('FUATech_Bursary_TSA_Ledger_2026.csv')} className="px-4 py-2.5 rounded-xl bg-[#006B3C] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer">
              <Download className="w-4 h-4" /> Export TSA Ledger
            </button>
            <button
              onClick={() => {
                loginAsStaff('registry');
              }}
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer"
            >
              Switch to Registry →
            </button>
          </div>
        </div>

        {/* Hero Candidate Reconciliation Action Card */}
        <div className="bg-white rounded-2xl border-2 border-[#006B3C] p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase text-[#006B3C]">
              Active Settlement Queue — {demoApp.fullName} ({demoApp.appNo})
            </div>
            <div className="font-bold text-base text-[#004d2b] mt-0.5">
              Acceptance Fee: {demoApp.acceptanceFeePaid ? 'PAID (₦35,000)' : 'UNPAID'} • Tuition Fee: {demoApp.tuitionFeePaid ? 'PAID (₦125,000)' : 'UNPAID'} • Hostel: {demoApp.hostelFeePaid ? 'PAID (₦45,000)' : 'OPTIONAL'}
            </div>
            <p className="text-xs text-[#525e57] mt-1">
              {demoApp.bursaryReconciled
                ? '✓ Financial Clearance issued! Academic Registry can now mint Matriculation Number FUAT2026CDT002.'
                : 'Click Reconcile below to verify Remita TSA / Paystack settlement and grant Bursary Financial Clearance.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {!demoApp.bursaryReconciled ? (
              <button
                onClick={() => {
                  bursaryReconcileAllForDemo();
                  showToast(`Financial Clearance granted for ${demoApp.fullName}! Handoff ready for Academic Registry.`);
                }}
                className="px-5 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer"
              >
                Verify & Reconcile All Fees → Grant Clearance
              </button>
            ) : (
              <button
                onClick={() => loginAsStaff('registry')}
                className="px-5 py-3 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer"
              >
                Next Step: Open Registry to Mint Matric No →
              </button>
            )}
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-[#E2DAC7] p-5">
            <div className="text-[11px] font-bold uppercase text-[#5B6F65]">Reconciled TSA Volume (Active Ledger)</div>
            <div className="text-3xl font-extrabold text-[#006B3C] mt-1 tabular-nums">{formatNaira(settledSum)}</div>
          </div>
          <div className="bg-white rounded-2xl border border-[#E2DAC7] p-5">
            <div className="text-[11px] font-bold uppercase text-[#5B6F65]">Pending Bursary Verification</div>
            <div className="text-3xl font-extrabold text-[#9a701c] mt-1 tabular-nums">{pendingTxs.length}</div>
          </div>
          <div className="bg-white rounded-2xl border border-[#E2DAC7] p-5">
            <div className="text-[11px] font-bold uppercase text-[#5B6F65]">Active Collection Gateways</div>
            <div className="text-sm font-extrabold text-[#004d2b] mt-2">Remita TSA • Paystack • Flutterwave</div>
          </div>
        </div>

        {/* Transaction Reconciliation Table */}
        <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm">
          <h2 className="font-bold text-base text-[#004d2b] mb-4">Institutional Payment & Remita RRR Ledger</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-xs text-left">
              <thead>
                <tr className="bg-[#f5f5f2] border-y border-[#E2DAC7]">
                  <th className="p-3">Student / Ref</th>
                  <th className="p-3">Revenue Head</th>
                  <th className="p-3">RRR & Gateway</th>
                  <th className="p-3 text-right">Amount</th>
                  <th className="p-3 text-right">Treasury Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE3]">
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="p-3">
                      <div className="font-bold text-[#004d2b]">{tx.studentName}</div>
                      <div className="font-mono text-[10px] text-[#5B6F65]">{tx.referenceId}</div>
                    </td>
                    <td className="p-3">{tx.description}</td>
                    <td className="p-3 font-mono">{tx.rrr} <span className="font-sans text-[#5B6F65]">({tx.gateway})</span></td>
                    <td className="p-3 text-right font-extrabold tabular-nums">{formatNaira(tx.amount)}</td>
                    <td className="p-3 text-right">
                      {tx.status === 'RECONCILED' ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-[#006B3C] font-bold">
                          ✓ Reconciled ({tx.receiptNo})
                        </span>
                      ) : (
                        <button
                          onClick={() => {
                            bursaryReconcileTransaction(tx.id);
                            showToast(`Reconciled RRR ${tx.rrr} successfully.`);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#004d2b] hover:bg-[#006B3C] text-white font-bold cursor-pointer"
                        >
                          Verify & Reconcile
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // ROLE 3: ACADEMIC REGISTRY WORKSPACE
  // =========================================================================
  if (session.role === 'registry') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {toast && (
          <div className="no-print fixed bottom-20 md:bottom-5 right-5 z-50 bg-[#004d2b] text-white border border-[#C8962A] px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold">
            ✓ {toast}
          </div>
        )}

        <div className="bg-[#004d2b] text-white rounded-2xl p-6 sm:p-8 border-2 border-[#C8962A] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-[#006B3C] text-[#e8b84b] flex items-center justify-center ring-2 ring-[#C8962A] shrink-0">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#e8b84b]">
                Role: Academic Registry • Office of the Registrar
              </span>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold mt-0.5">{session.fullName}</h1>
              <div className="text-xs text-[#C4D9CF]">{session.title} • {session.email}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => handleExportCsv('FUATech_NUC_CAPS_Registry_2026.csv')} className="px-4 py-2.5 rounded-xl bg-[#006B3C] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer">
              <Download className="w-4 h-4" /> Export NUC CSV
            </button>
            <button onClick={() => loginAsStaff('vc')} className="px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer">
              Switch to Vice-Chancellor →
            </button>
          </div>
        </div>

        {/* HERO COMPUTING APPLICANT REGISTRY ACTION CARD */}
        <div className="bg-white rounded-2xl border-2 border-[#006B3C] p-6 shadow-sm space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-[#006B3C] text-[10px] font-extrabold uppercase">
                Priority Applicant Dossier • Computing & Digital Transformation
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#004d2b] mt-1">
                {demoApp.fullName} — {demoApp.appNo}
              </h2>
              <div className="text-xs text-[#525e57] mt-0.5">
                JAMB Reg: <strong className="font-mono">{demoApp.jambRegNo}</strong> • UTME:{' '}
                <strong className="text-[#006B3C]">{utmeTotal}/400</strong> • O’Level: <strong>6 Credits (OCR Verified)</strong> • Programme: <strong>{demoApp.programme}</strong>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              {!demoApp.registryRecommended ? (
                <button
                  onClick={() => {
                    registryRecommendDemo();
                    showToast(`Recommended ${demoApp.fullName} to Vice-Chancellor for Merit Admission!`);
                  }}
                  className="px-5 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer"
                >
                  1. Verify Credentials & Recommend to VC →
                </button>
              ) : !demoApp.vcApprovedOffer ? (
                <button onClick={() => loginAsStaff('vc')} className="px-5 py-3 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer">
                  ✓ Recommended — Open VC Account to Approve Offer →
                </button>
              ) : !demoApp.matriculated ? (
                <button
                  onClick={() => {
                    const st = registryMatriculateDemo();
                    showToast(`Provisioned ${st.matricNo} & ${st.email}! Student can now register Form 01 courses & enter LMS.`);
                  }}
                  className="px-5 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer"
                >
                  2. Mint Matric No (FUAT2026CDT002) & Student Email →
                </button>
              ) : (
                <button
                  onClick={() => {
                    loginAsStudent(demoApp.matricNo || 'demo-applicant');
                  }}
                  className="px-5 py-3 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer"
                >
                  ✓ Matriculated ({demoApp.matricNo}) — Switch to Student Dashboard →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Registry Queue & Live Score Moderation */}
        <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-[#004d2b]">All Admissions Applicants & Matriculation Provisioning</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-xs text-left">
              <thead>
                <tr className="bg-[#f5f5f2] border-y border-[#E2DAC7]">
                  <th className="p-3">Candidate & JAMB</th>
                  <th className="p-3">Faculty & Programme</th>
                  <th className="p-3">Aggregate</th>
                  <th className="p-3">Approval Stage</th>
                  <th className="p-3 text-right">Registry Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE3]">
                {applicants.map((app) => (
                  <tr key={app.id}>
                    <td className="p-3">
                      <div className="font-bold text-[#004d2b]">{app.fullName}</div>
                      <div className="font-mono text-[10px] text-[#5B6F65]">{app.jambRegNo}</div>
                    </td>
                    <td className="p-3"><strong>{app.facultyCode}</strong> — {app.programme}</td>
                    <td className="p-3 font-extrabold tabular-nums">{app.aggregateScore}%</td>
                    <td className="p-3 font-semibold text-[#9a701c]">{app.approvalStage}</td>
                    <td className="p-3 text-right space-x-2">
                      {app.allocatedMatricNo ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-[#006B3C] font-bold">{app.allocatedMatricNo}</span>
                      ) : (
                        <>
                          <button onClick={() => advanceApplicantStage(app.id)} className="px-2.5 py-1 rounded-lg bg-[#f5f5f2] border border-[#D4CCB8] font-bold cursor-pointer">
                            Advance
                          </button>
                          <button
                            onClick={() => {
                              const st = clearAndMatriculateApplicant(app.id);
                              if (st) showToast(`Provisioned ${st.matricNo}`);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#004d2b] text-white font-bold cursor-pointer"
                          >
                            Assign Matric
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Examiner Score Moderation (Accessible to Registry, NOT Students) */}
        <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-[#004d2b]">Senate Examinations & HOD Score Lock Desk ({activeStudent.fullName})</h3>
            <span className="text-xs font-extrabold text-[#006B3C]">CGPA: {calculateGPA(activeStudent.courses).gpa.toFixed(2)} / 5.00</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-xs text-left">
              <thead>
                <tr className="bg-[#f5f5f2] border-y border-[#E2DAC7]">
                  <th className="p-2.5">Code</th>
                  <th className="p-2.5">Course Title</th>
                  <th className="p-2.5 text-center">CA (30)</th>
                  <th className="p-2.5 text-center">Exam (70)</th>
                  <th className="p-2.5 text-center">Grade</th>
                  <th className="p-2.5 text-right">HOD Lock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE3]">
                {activeStudent.courses.map((c) => {
                  const g = getGradeInfo(c.caScore + c.examScore);
                  return (
                    <tr key={c.code}>
                      <td className="p-2.5 font-bold text-[#006B3C]">{c.code}</td>
                      <td className="p-2.5">{c.title}</td>
                      <td className="p-2.5 text-center">
                        <input
                          type="number"
                          disabled={c.hodLocked}
                          value={c.caScore}
                          onChange={(e) => updateCourseScore(activeStudent.id, c.code, 'caScore', Number(e.target.value))}
                          className="w-14 text-center py-1 rounded border border-[#D4CCB8] disabled:bg-[#F3F1EA]"
                        />
                      </td>
                      <td className="p-2.5 text-center">
                        <input
                          type="number"
                          disabled={c.hodLocked}
                          value={c.examScore}
                          onChange={(e) => updateCourseScore(activeStudent.id, c.code, 'examScore', Number(e.target.value))}
                          className="w-14 text-center py-1 rounded border border-[#D4CCB8] disabled:bg-[#F3F1EA]"
                        />
                      </td>
                      <td className="p-2.5 text-center font-extrabold text-[#006B3C]">{g.grade}</td>
                      <td className="p-2.5 text-right">
                        <button onClick={() => toggleHodLock(activeStudent.id, c.code)} className="px-2.5 py-1 rounded-lg bg-[#004d2b] text-[#e8b84b] font-bold inline-flex items-center gap-1 cursor-pointer">
                          {c.hodLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                          {c.hodLocked ? 'Locked' : 'Open'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // ROLE 4: VICE-CHANCELLOR EXECUTIVE SENATE WORKSPACE
  // =========================================================================
  if (session.role === 'vc') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {toast && (
          <div className="no-print fixed bottom-20 md:bottom-5 right-5 z-50 bg-[#004d2b] text-white border border-[#C8962A] px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold">
            ✓ {toast}
          </div>
        )}

        <div className="bg-[#004d2b] text-white rounded-2xl p-6 sm:p-8 border-2 border-[#C8962A] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-[#C8962A] text-[#004d2b] flex items-center justify-center shrink-0">
              <Crown className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#e8b84b]">
                Role: Vice-Chancellor • Executive Senate Command
              </span>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold mt-0.5">{session.fullName}</h1>
              <div className="text-xs text-[#C4D9CF]">{UNIVERSITY_PROFILE.name}, Obio Akpa</div>
            </div>
          </div>
          <button
            onClick={() => loginAsStudent(demoApp.matricNo || 'demo-applicant')}
            className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer self-start md:self-auto"
          >
            Preview Student View →
          </button>
        </div>

        {/* Executive Admission Approval Card */}
        <div className="bg-white rounded-2xl border-2 border-[#C8962A] p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase text-[#9a701c]">
              Final Executive Admission Approval Queue — Computing & Digital Transformation
            </div>
            <h2 className="font-editorial text-2xl font-bold text-[#004d2b] mt-0.5">
              {demoApp.fullName} ({demoApp.appNo}) — UTME {utmeTotal}/400 (Merit List)
            </h2>
            <p className="text-xs text-[#525e57] mt-1">
              Recommended by Registrar Barr. Mfonabasi Isaiah for <strong>{demoApp.programme}</strong>.
            </p>
          </div>
          <div className="shrink-0">
            {!demoApp.vcApprovedOffer ? (
              <button
                onClick={() => {
                  vcApproveDemoOffer();
                  showToast(`Executive Approval granted! Offer of Provisional Admission released to ${demoApp.fullName}.`);
                }}
                className="px-6 py-3.5 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer shadow-lg"
              >
                Approve & Release Provisional Admission Offer →
              </button>
            ) : (
              <button
                onClick={() => loginAsStudent('demo-applicant')}
                className="px-5 py-3 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer"
              >
                ✓ Offer Released — Sign In as Student to Accept & Pay Fees →
              </button>
            )}
          </div>
        </div>

        {/* 6-Faculty Quota Governance */}
        <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-[#004d2b]">University-Wide 6-Faculty Quota & Federal Policy Compliance</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FACULTIES.map((fac) => {
              const pct = Math.round((fac.admittedCount / fac.quota) * 100);
              return (
                <div key={fac.id} className="p-4 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#006B3C]">{fac.code}</span>
                    <span>{fac.admittedCount}/{fac.quota} ({pct}%)</span>
                  </div>
                  <div className="text-xs font-bold text-[#004d2b]">{fac.name}</div>
                  <div className="h-2 rounded-full bg-[#E8E2D2] overflow-hidden">
                    <div className="h-full bg-[#006B3C]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Senate Broadcast Directive */}
        <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm flex flex-col sm:flex-row gap-3 items-end">
          <div className="flex-1 w-full">
            <label className="text-xs font-extrabold uppercase text-[#004d2b] flex items-center gap-1.5 mb-1.5">
              <Megaphone className="w-4 h-4 text-[#9a701c]" /> Publish University-Wide Vice-Chancellor Portal Directive
            </label>
            <input
              value={broadcastInput}
              onChange={(e) => setBroadcastInput(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#D4CCB8] text-xs"
            />
          </div>
          <button
            onClick={() => {
              setBroadcastBanner(broadcastInput);
              showToast('Senate broadcast updated across all FUATech EduERP portals.');
            }}
            className="px-5 py-2.5 rounded-xl bg-[#004d2b] text-[#e8b84b] text-xs font-extrabold cursor-pointer shrink-0"
          >
            Broadcast Live
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // ROLE 5: TIER-0 GLOBAL ADMIN COMMAND VAULT
  // =========================================================================
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {toast && (
        <div className="no-print fixed bottom-20 md:bottom-5 right-5 z-50 bg-[#004d2b] text-white border border-[#C8962A] px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold">
          ✓ {toast}
        </div>
      )}

      <div className="bg-[#004d2b] text-white rounded-2xl p-6 sm:p-8 border-2 border-[#C8962A] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-[#C8962A] text-[#004d2b] flex items-center justify-center shrink-0">
            <ServerCog className="w-7 h-7" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#e8b84b]">
              Tier-0 Superuser • Sovereign Global Administration Centre
            </span>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold mt-0.5">{session.fullName}</h1>
            <div className="text-xs text-[#C4D9CF]">Full RBAC Governance, Subsystem Circuit Breakers & LMS Telemetry</div>
          </div>
        </div>
        <button
          onClick={() => {
            resetDemoState();
            navigate('/');
          }}
          className="px-4 py-2.5 rounded-xl bg-red-600/90 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer self-start md:self-auto"
        >
          Reset Portal Session State
        </button>
      </div>

      {/* RBAC Accounts Directory & Quick Role Switch */}
      <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-4">
        <h2 className="font-bold text-base text-[#004d2b]">RBAC Role Accounts & Live Impersonation Control</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] flex flex-col justify-between gap-3">
            <div>
              <span className="px-2 py-0.5 rounded bg-[#006B3C] text-white text-[10px] font-bold">STUDENT</span>
              <div className="font-bold mt-2">{demoApp.fullName}</div>
              <div className="font-mono text-[10px] text-[#5B6F65] break-all">{demoApp.institutionalEmail || demoApp.appNo}</div>
            </div>
            <button onClick={() => loginAsStudent(demoApp.matricNo || 'demo-applicant')} className="py-2 rounded-lg bg-[#006B3C] text-white font-bold cursor-pointer">
              Switch to Student
            </button>
          </div>
          {STAFF_ACCOUNTS.map((acct) => (
            <div key={acct.id} className="p-4 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] flex flex-col justify-between gap-3">
              <div>
                <span className="px-2 py-0.5 rounded bg-[#004d2b] text-[#e8b84b] text-[10px] font-bold uppercase">{acct.role.replace('_', ' ')}</span>
                <div className="font-bold mt-2">{acct.fullName}</div>
                <div className="font-mono text-[10px] text-[#5B6F65] break-all">{acct.email}</div>
              </div>
              <button onClick={() => loginAsStaff(acct.role)} className="py-2 rounded-lg bg-[#004d2b] text-white font-bold cursor-pointer">
                Switch Role
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Subsystem Circuit Breakers + LMS Push Notice */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-[#004d2b]">EduERP Real-Time Subsystem Circuit Breakers</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {(
              [
                ['admissionsPortal', 'Undergraduate Admissions Portal'],
                ['bursaryGateway', 'Remita TSA / Paystack Gateway'],
                ['courseRegistration', 'Form 01 Course Registration'],
                ['lmsClassroom', 'FUATech Interactive Digital LMS'],
                ['obioAiSocraticMode', 'Obio-AI Socratic Assessment Guardrail'],
                ['qrCertificateVault', 'SHA-256 QR Degree Certificate Vault'],
              ] as [keyof SubsystemSwitches, string][]
            ).map(([key, label]) => {
              const on = subsystems[key];
              return (
                <button
                  key={key}
                  onClick={() => toggleSubsystem(key)}
                  className={`p-3.5 rounded-xl border text-left flex items-center justify-between gap-2 cursor-pointer ${
                    on ? 'bg-emerald-50/70 border-[#006B3C]' : 'bg-amber-50 border-amber-300'
                  }`}
                >
                  <span className="font-bold text-[#004d2b]">{label}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${on ? 'bg-[#006B3C] text-white' : 'bg-amber-200 text-amber-950'}`}>
                    {on ? 'ONLINE' : 'PAUSED'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-3 text-xs">
          <h3 className="font-bold text-base text-[#004d2b] flex items-center gap-1.5">
            <Bell className="w-4 h-4 text-[#9a701c]" /> Push Live Notification to LMS 🔔 Drawer
          </h3>
          <input value={notifTitle} onChange={(e) => setNotifTitle(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#D4CCB8] font-bold" />
          <textarea rows={2} value={notifBody} onChange={(e) => setNotifBody(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#D4CCB8]" />
          <button
            onClick={() => {
              pushLmsNotification(notifTitle, notifBody);
              showToast('Notification pushed live to FUATech LMS Updates Drawer!');
            }}
            className="w-full py-2.5 rounded-xl bg-[#006B3C] text-white font-extrabold cursor-pointer"
          >
            Push Notice to LMS Learners →
          </button>
        </div>
      </div>

      {/* Immutable Audit Trail */}
      <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-[#004d2b] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#006B3C]" /> Immutable Institutional Audit Ledger ({auditLogs.length} Events)
          </h3>
          <button onClick={() => navigate('/lms')} className="text-xs font-bold text-[#006B3C] flex items-center gap-1 cursor-pointer">
            Inspect Live LMS <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="space-y-2 max-h-64 overflow-y-auto pr-1 text-xs">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-3 rounded-xl bg-[#FCFBF7] border border-[#EFECE3] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <strong className="text-[#006B3C]">{log.actor}</strong> <span className="text-[#5B6F65]">({log.role})</span> — {log.action}
              </div>
              <span className="font-mono text-[10px] text-[#5B6F65] shrink-0">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>

      <PrintableDocumentModal doc={printDoc} onClose={() => setPrintDoc(null)} />
    </div>
  );
};
