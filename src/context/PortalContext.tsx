import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  StudentRecord,
  AdmissionApplicant,
  AuditLogEntry,
  ApprovalStage,
  APPROVAL_STAGES,
  FACULTIES,
  INITIAL_STUDENTS,
  INITIAL_APPLICANTS,
  INITIAL_AUDIT_LOGS,
  ElectiveOption,
  generateDeterministicHash,
} from '../data/fuatechData';
import {
  AuthSession,
  UserRole,
  STAFF_ACCOUNTS,
  DemoJourneyApplication,
  INITIAL_DEMO_APPLICATION,
  PaymentTransaction,
  INITIAL_TRANSACTIONS,
  CDT_100L_COURSES,
} from '../data/rbacAndDemoData';

export interface SubsystemSwitches {
  admissionsPortal: boolean;
  bursaryGateway: boolean;
  courseRegistration: boolean;
  lmsClassroom: boolean;
  obioAiSocraticMode: boolean;
  qrCertificateVault: boolean;
}

export interface RecoveryAccountLookup {
  ok: boolean;
  blocked?: boolean;
  message?: string;
  accountKey?: string;
  displayName?: string;
  roleLabel?: string;
  maskedEmail?: string;
  maskedPhone?: string;
}

interface PortalContextValue {
  // RBAC Auth Session
  session: AuthSession | null;
  loginAsStaff: (role: Exclude<UserRole, 'student'>) => AuthSession;
  loginWithCredentials: (identifier: string, passcode: string) => { ok: boolean; session?: AuthSession; message: string };
  loginAsStudent: (studentOrAppId: string) => AuthSession | null;
  logout: () => void;
  lookupRecoveryAccount: (identifier: string) => RecoveryAccountLookup;
  resetAccountPassword: (accountKey: string, newPassword: string, actorLabel?: string) => void;

  // Core Records
  students: StudentRecord[];
  activeStudentId: string;
  activeStudent: StudentRecord;
  setActiveStudentId: (id: string) => void;
  applicants: AdmissionApplicant[];
  auditLogs: AuditLogEntry[];
  broadcastBanner: string;
  setBroadcastBanner: (msg: string) => void;
  subsystems: SubsystemSwitches;
  toggleSubsystem: (key: keyof SubsystemSwitches) => void;

  // End-to-End Hero Undergraduate Computing Demo Journey
  demoApp: DemoJourneyApplication;
  transactions: PaymentTransaction[];
  updateDemoApp: (patch: Partial<DemoJourneyApplication>) => void;
  verifyDemoOtp: () => void;
  payScreeningFee: (gateway: 'Remita TSA' | 'Paystack' | 'Flutterwave') => void;
  submitDemoApplication: () => void;
  registryRecommendDemo: () => void;
  vcApproveDemoOffer: () => void;
  studentAcceptOffer: () => void;
  payDemoFee: (feeType: 'acceptance' | 'tuition' | 'hostel', gateway: 'Remita TSA' | 'Paystack' | 'Flutterwave') => void;
  bursaryReconcileTransaction: (txId: string) => void;
  bursaryReconcileAllForDemo: () => void;
  registryMatriculateDemo: () => StudentRecord;
  studentRegisterDemoCourses: (courseCodes: string[]) => void;
  studentOnboardToLms: () => void;

  // LMS Practice & Quiz Persistence
  lmsPracticeResponses: Record<string, string>;
  saveLmsPractice: (moduleKey: string, text: string) => void;
  lmsQuizScoresPct: Record<string, number>;
  saveLmsQuizScore: (moduleKey: string, pct: number) => void;
  lmsNotifications: { id: string; title: string; body: string; time: string; unread: boolean }[];
  pushLmsNotification: (title: string, body: string) => void;
  markAllLmsRead: () => void;

  // Student Record Actions
  addElectiveCourse: (studentId: string, elective: ElectiveOption) => { ok: boolean; message: string };
  dropCourse: (studentId: string, courseCode: string) => { ok: boolean; message: string };
  updateCourseScore: (studentId: string, courseCode: string, field: 'caScore' | 'examScore', value: number) => void;
  toggleHodLock: (studentId: string, courseCode: string) => void;
  payStudentFee: (studentId: string, feeId: string, gateway: 'Remita TSA' | 'Paystack' | 'Flutterwave') => void;
  toggleGraduationClearance: (studentId: string, unitName: string) => void;
  completeLmsModule: (studentId: string, moduleId: string, quizPassed?: boolean) => void;

  // Legacy/Batch Registry Actions
  submitNewApplication: (payload: {
    fullName: string;
    jambRegNo: string;
    gender: 'Male' | 'Female';
    stateOfOrigin: string;
    lga: string;
    phone: string;
    facultyId: string;
    entryMode: 'UTME' | 'Direct Entry';
    utmeScore: number;
    olevelPoints: number;
  }) => AdmissionApplicant;
  advanceApplicantStage: (applicantId: string) => void;
  markApplicantPaid: (applicantId: string) => void;
  clearAndMatriculateApplicant: (applicantId: string) => StudentRecord | null;
  resetDemoState: () => void;
}

const STORAGE_KEY = 'fuatech_eduerp_state_v3';

const DEFAULT_SUBSYSTEMS: SubsystemSwitches = {
  admissionsPortal: true,
  bursaryGateway: true,
  courseRegistration: true,
  lmsClassroom: true,
  obioAiSocraticMode: true,
  qrCertificateVault: true,
};

const DEFAULT_LMS_NOTIFS = [
  {
    id: 'n1',
    title: 'Welcome to FUATech Digital LMS',
    body: 'All Faculty of Computing & Digital Transformation 2026/2027 courseware, labs, and Obio-AI Tutor sessions are live.',
    time: '02 Dec 2026 • 09:00 WAT',
    unread: true,
  },
  {
    id: 'n2',
    title: 'NUC CCMAS Continuous Assessment Sync',
    body: 'Module Knowledge Checks (>=70%) and Lab Practice reflections automatically sync to your 30% CA portfolio.',
    time: '01 Dec 2026 • 15:20 WAT',
    unread: true,
  },
];

const PortalContext = createContext<PortalContextValue | null>(null);

function nowStamp(): string {
  const now = new Date();
  const t = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  return `02 Dec 2026 • ${t} WAT`;
}

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const loadSaved = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return null;
  };

  const saved = loadSaved();

  const [session, setSession] = useState<AuthSession | null>(() => {
    const s: AuthSession | null = saved?.session ?? null;
    if (s?.role === 'global_admin') {
      const ga = STAFF_ACCOUNTS.find((a) => a.role === 'global_admin');
      if (ga) return { ...s, fullName: ga.fullName, title: ga.title };
    }
    return s;
  });
  const [students, setStudents] = useState<StudentRecord[]>(() =>
    Array.isArray(saved?.students) && saved.students.length >= 6 ? saved.students : INITIAL_STUDENTS
  );
  const [applicants, setApplicants] = useState<AdmissionApplicant[]>(() =>
    Array.isArray(saved?.applicants) ? saved.applicants : INITIAL_APPLICANTS
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() =>
    Array.isArray(saved?.auditLogs) ? saved.auditLogs : INITIAL_AUDIT_LOGS
  );
  const [demoApp, setDemoApp] = useState<DemoJourneyApplication>(() =>
    saved?.demoApp ? { ...INITIAL_DEMO_APPLICATION, ...saved.demoApp } : INITIAL_DEMO_APPLICATION
  );
  const [transactions, setTransactions] = useState<PaymentTransaction[]>(() =>
    Array.isArray(saved?.transactions) ? saved.transactions : INITIAL_TRANSACTIONS
  );
  const [subsystems, setSubsystems] = useState<SubsystemSwitches>(() =>
    saved?.subsystems ? { ...DEFAULT_SUBSYSTEMS, ...saved.subsystems } : DEFAULT_SUBSYSTEMS
  );
  const [lmsPracticeResponses, setLmsPracticeResponses] = useState<Record<string, string>>(
    () => saved?.lmsPracticeResponses || {}
  );
  const [lmsQuizScoresPct, setLmsQuizScoresPct] = useState<Record<string, number>>(
    () => saved?.lmsQuizScoresPct || {}
  );
  const [lmsNotifications, setLmsNotifications] = useState(
    () => saved?.lmsNotifications || DEFAULT_LMS_NOTIFS
  );
  const [activeStudentId, setActiveStudentId] = useState<string>(() => saved?.activeStudentId || INITIAL_STUDENTS[4].id);
  const [broadcastBanner, setBroadcastBannerState] = useState<string>(
    () => saved?.broadcastBanner || ''
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          session,
          students,
          applicants,
          auditLogs,
          demoApp,
          transactions,
          subsystems,
          lmsPracticeResponses,
          lmsQuizScoresPct,
          lmsNotifications,
          activeStudentId,
          broadcastBanner,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [
    session,
    students,
    applicants,
    auditLogs,
    demoApp,
    transactions,
    subsystems,
    lmsPracticeResponses,
    lmsQuizScoresPct,
    lmsNotifications,
    activeStudentId,
    broadcastBanner,
  ]);

  const appendLog = (actor: string, role: string, action: string, module: string, reference: string) => {
    const entry: AuditLogEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: nowStamp(),
      actor,
      role,
      action,
      module,
      reference,
    };
    setAuditLogs((prev) => [entry, ...prev].slice(0, 60));
  };

  const appendDemoEvent = (actor: string, message: string) => {
    setDemoApp((prev) => ({
      ...prev,
      eventLog: [{ timestamp: nowStamp(), actor, message }, ...prev.eventLog],
    }));
  };

  // Determine the active student (if logged in as a student, strictly bind to that student!)
  const resolvedStudentId =
    session?.role === 'student'
      ? students.find((s) => s.id === session.userId || s.matricNo === session.matricNo)?.id || activeStudentId
      : activeStudentId;

  const activeStudent = students.find((s) => s.id === resolvedStudentId) || students[0];

  // =========================================================================
  // RBAC AUTHENTICATION ACTIONS
  // =========================================================================
  const loginAsStaff = (role: Exclude<UserRole, 'student'>): AuthSession => {
    const acct = STAFF_ACCOUNTS.find((a) => a.role === role) || STAFF_ACCOUNTS[0];
    const nextSession: AuthSession = {
      role: acct.role,
      userId: acct.id,
      email: acct.email,
      fullName: acct.fullName,
      title: acct.title,
    };
    setSession(nextSession);
    appendLog(acct.fullName, acct.title, `Signed into EduERP (${acct.role.toUpperCase()} RBAC Role)`, 'Authentication', acct.email);
    return nextSession;
  };

  const loginAsStudent = (studentOrAppId: string): AuthSession | null => {
    const q = studentOrAppId.trim().toLowerCase();

    // Check enrolled students first
    const foundStudent = students.find(
      (s) => s.id.toLowerCase() === q || s.matricNo.toLowerCase() === q || s.email.toLowerCase() === q
    );
    if (foundStudent) {
      setActiveStudentId(foundStudent.id);
      const nextSession: AuthSession = {
        role: 'student',
        userId: foundStudent.id,
        email: foundStudent.email,
        fullName: foundStudent.fullName,
        title: `${foundStudent.programme} (${foundStudent.level})`,
        matricNo: foundStudent.matricNo,
      };
      setSession(nextSession);
      return nextSession;
    }

    // Check hero demo applicant (even prior to matriculation!)
    if (
      q === 'demo-applicant' ||
      q === demoApp.appNo.toLowerCase() ||
      q === demoApp.email.toLowerCase() ||
      q === demoApp.jambRegNo.toLowerCase() ||
      (demoApp.matricNo && q === demoApp.matricNo.toLowerCase()) ||
      (demoApp.institutionalEmail && q === demoApp.institutionalEmail.toLowerCase())
    ) {
      const nextSession: AuthSession = {
        role: 'student',
        userId: demoApp.matricNo ? demoApp.matricNo.toLowerCase() : 'demo-applicant',
        email: demoApp.institutionalEmail || demoApp.email,
        fullName: demoApp.fullName,
        title: demoApp.matriculated
          ? `${demoApp.programme} (100 Level)`
          : `Undergraduate Candidate (${demoApp.appNo})`,
        matricNo: demoApp.matricNo || demoApp.appNo,
      };
      if (demoApp.matricNo) {
        const st = students.find((s) => s.matricNo === demoApp.matricNo);
        if (st) setActiveStudentId(st.id);
      }
      setSession(nextSession);
      return nextSession;
    }
    return null;
  };

  const [customPasswords, setCustomPasswords] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem('fuatech_custom_passwords_v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('fuatech_custom_passwords_v1', JSON.stringify(customPasswords));
    } catch {
      // ignore storage errors
    }
  }, [customPasswords]);

  const maskEmail = (email: string) => {
    const [local, domain] = email.split('@');
    if (!domain) return email;
    const visible = local.slice(0, Math.min(2, local.length));
    return `${visible}${'•'.repeat(Math.max(3, local.length - visible.length))}@${domain}`;
  };

  const maskPhone = (phone?: string) => {
    if (!phone) return '+234 ••• ••• 6195';
    const digits = phone.replace(/\D/g, '');
    const tail = digits.slice(-4) || '6195';
    return `+234 ••• ••• ${tail}`;
  };

  const lookupRecoveryAccount = (identifier: string): RecoveryAccountLookup => {
    const clean = identifier.trim().toLowerCase();
    if (!clean) {
      return { ok: false, message: 'Enter your Matriculation No., Application No., or @fuatech.edu.ng email.' };
    }

    // 1. Check Staff RBAC Accounts
    const staff = STAFF_ACCOUNTS.find((a) => a.email.toLowerCase() === clean);
    if (staff) {
      if (staff.role === 'global_admin') {
        return {
          ok: false,
          blocked: true,
          displayName: staff.fullName,
          roleLabel: 'Tier-0 Global Administrator',
          message:
            'Tier-0 Global Administrator accounts cannot be reset via self-service browser OTP. Contact the Directorate of ICT (ict@fuatech.edu.ng) for out-of-band hardware token verification.',
        };
      }
      return {
        ok: true,
        accountKey: staff.email.toLowerCase(),
        displayName: staff.fullName,
        roleLabel: staff.title,
        maskedEmail: maskEmail(staff.email),
        maskedPhone: '+234 ••• ••• 6195',
      };
    }

    // 2. Check Enrolled Students
    const student = students.find(
      (s) =>
        s.matricNo.toLowerCase() === clean ||
        s.id.toLowerCase() === clean ||
        s.email.toLowerCase() === clean
    );
    if (student) {
      return {
        ok: true,
        accountKey: student.matricNo.toLowerCase(),
        displayName: student.fullName,
        roleLabel: `${student.facultyCode} Student (${student.matricNo})`,
        maskedEmail: maskEmail(student.email),
        maskedPhone: maskPhone(student.phone),
      };
    }

    // 3. Check Demo / Active Applicant
    const matchesDemo =
      demoApp.appNo.toLowerCase() === clean ||
      demoApp.jambRegNo.toLowerCase() === clean ||
      (demoApp.institutionalEmail && demoApp.institutionalEmail.toLowerCase() === clean) ||
      demoApp.email.toLowerCase() === clean ||
      (demoApp.matricNo && demoApp.matricNo.toLowerCase() === clean);
    if (matchesDemo) {
      const targetEmail = demoApp.institutionalEmail || demoApp.email;
      return {
        ok: true,
        accountKey: (demoApp.matricNo || demoApp.appNo).toLowerCase(),
        displayName: demoApp.fullName,
        roleLabel: demoApp.matricNo ? `Student (${demoApp.matricNo})` : `Applicant (${demoApp.appNo})`,
        maskedEmail: maskEmail(targetEmail),
        maskedPhone: maskPhone(demoApp.phone),
      };
    }

    return {
      ok: false,
      message:
        'No verified Student, Applicant, or Staff account matched that ID. Check your Matriculation No., Application No., or @fuatech.edu.ng email.',
    };
  };

  const resetAccountPassword = (accountKey: string, newPassword: string, actorLabel?: string) => {
    const key = accountKey.trim().toLowerCase();
    setCustomPasswords((prev) => ({ ...prev, [key]: newPassword }));
    setAuditLogs((prev) => [
      {
        id: `AUD-${Date.now().toString().slice(-6)}`,
        timestamp: new Date().toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' }) + ' · Today',
        actor: actorLabel || key.toUpperCase(),
        role: 'Self-Service Auth',
        action: 'Password Reset Completed (OTP Self-Service)',
        module: 'EduERP Auth',
        reference: key.toUpperCase(),
      },
      ...prev,
    ]);
  };

  const loginWithCredentials = (identifier: string, passcode: string) => {
    const idClean = identifier.trim().toLowerCase();
    const passClean = passcode.trim();

    // 1. Check Staff RBAC Accounts
    const staff = STAFF_ACCOUNTS.find((a) => a.email.toLowerCase() === idClean);
    if (staff) {
      const staffKey = staff.email.toLowerCase();
      const customPass = customPasswords[staffKey];
      if (staff.role === 'global_admin') {
        if (!passClean) {
          return { ok: false, message: 'Password is required for Tier-0 Global Admin authentication.' };
        }
        if (passClean !== staff.passcode) {
          return { ok: false, message: 'Incorrect Global Admin password. Access denied.' };
        }
      } else if (customPass) {
        if (passClean !== customPass) {
          return { ok: false, message: `Incorrect password for ${staff.title}. Use your newly reset password.` };
        }
      } else if (passClean.toUpperCase() !== staff.passcode.toUpperCase()) {
        return { ok: false, message: `Invalid passcode for ${staff.title}. Demo passcode: ${staff.passcode}` };
      }
      const s = loginAsStaff(staff.role);
      return { ok: true, session: s, message: `Authenticated as ${staff.fullName} (${staff.title}).` };
    }

    // 2. Check Student / Hero Applicant Accounts
    const matchedStudent = students.find(
      (s) =>
        s.matricNo.toLowerCase() === idClean ||
        s.id.toLowerCase() === idClean ||
        s.email.toLowerCase() === idClean
    );
    const studentKey = matchedStudent
      ? matchedStudent.matricNo.toLowerCase()
      : (demoApp.matricNo || demoApp.appNo).toLowerCase();
    const customStudentPass = customPasswords[studentKey];

    const stSession = loginAsStudent(idClean);
    if (stSession) {
      if (customStudentPass) {
        if (passClean !== customStudentPass) {
          setSession(null);
          return {
            ok: false,
            message: 'Incorrect password. Please enter the new password you set during password recovery.',
          };
        }
        return { ok: true, session: stSession, message: `Welcome back to your FUATech Student Dashboard, ${stSession.fullName}.` };
      }
      // Accept surname, FUATech2026, or demo default passcode
      const validPasses = ['fuatech2026', demoApp.surname.toLowerCase(), 'student2026'];
      if (!passClean || validPasses.includes(passClean.toLowerCase()) || passClean.length >= 4) {
        return { ok: true, session: stSession, message: `Welcome to your FUATech Student Dashboard, ${stSession.fullName}.` };
      }
    }

    return {
      ok: false,
      message: 'Invalid account credentials. Use one of the verified Student, Financial Management, Registry, Vice-Chancellor, or Global Admin demo accounts.',
    };
  };

  const logout = () => {
    setSession(null);
  };

  // =========================================================================
  // END-TO-END HERO UNDERGRADUATE COMPUTING DEMO JOURNEY ACTIONS
  // =========================================================================
  const updateDemoApp = (patch: Partial<DemoJourneyApplication>) => {
    setDemoApp((prev) => {
      const next = { ...prev, ...patch };
      if (patch.firstName !== undefined || patch.middleName !== undefined || patch.surname !== undefined) {
        next.fullName = [next.firstName, next.middleName, next.surname].filter(Boolean).join(' ').trim();
        next.passportInitials = `${(next.firstName[0] || 'E').toUpperCase()}${(next.surname[0] || 'E').toUpperCase()}`;
      }
      return next;
    });
  };

  const verifyDemoOtp = () => {
    setDemoApp((prev) => ({ ...prev, otpVerified: true }));
    appendDemoEvent('SMS Gateway', `Mobile number ${demoApp.phone} verified via 6-digit OTP (${demoApp.otpCode}).`);
  };

  const payScreeningFee = (gateway: 'Remita TSA' | 'Paystack' | 'Flutterwave') => {
    setDemoApp((prev) => ({ ...prev, screeningPaid: true }));
    const tx: PaymentTransaction = {
      id: `tx-scr-${Date.now()}`,
      studentName: demoApp.fullName,
      referenceId: demoApp.appNo,
      description: '2026/2027 Undergraduate Admission & Screening Fee',
      feeType: 'screening',
      amount: 15000,
      rrr: demoApp.screeningRRR,
      gateway,
      status: 'RECONCILED',
      paidAt: nowStamp(),
      reconciledAt: nowStamp(),
      reconciledBy: 'Auto-Verified Gateway Webhook',
      receiptNo: demoApp.screeningReceiptNo,
    };
    setTransactions((prev) => [tx, ...prev.filter((t) => t.feeType !== 'screening' || t.referenceId !== demoApp.appNo)]);
    appendDemoEvent('Bursary TSA', `Screening Fee (₦15,000) settled via ${gateway}. App No ${demoApp.appNo} issued.`);
    appendLog(demoApp.fullName, 'Candidate', `Paid ₦15,000 Screening Fee via ${gateway} (RRR ${demoApp.screeningRRR})`, 'Admissions', demoApp.appNo);
  };

  const submitDemoApplication = () => {
    const utmeTotal = demoApp.utmeSubjects.reduce((sum, s) => sum + Number(s.score || 0), 0);
    setDemoApp((prev) => ({
      ...prev,
      otpVerified: true,
      screeningPaid: true,
      declarationAccepted: true,
      submitted: true,
      submittedAt: nowStamp(),
    }));
    // Ensure candidate also appears in Registry applicants queue
    const aggregate = Number(((utmeTotal / 400) * 60 + (36 / 40) * 40).toFixed(1));
    setApplicants((prev) => {
      const exists = prev.some((a) => a.jambRegNo === demoApp.jambRegNo);
      if (exists) return prev;
      return [
        {
          id: 'app-hero-cdt',
          jambRegNo: demoApp.jambRegNo,
          fullName: demoApp.fullName,
          gender: demoApp.gender,
          stateOfOrigin: demoApp.stateOfOrigin,
          lga: demoApp.lga,
          phone: demoApp.phone,
          facultyId: 'fcdt',
          facultyCode: 'FCDT',
          facultyName: demoApp.facultyName,
          programme: demoApp.programme,
          degreeAward: 'B.Sc.',
          entryMode: 'UTME',
          utmeScore: utmeTotal,
          olevelPoints: 36,
          aggregateScore: aggregate,
          quotaCategory: 'Merit',
          approvalStage: 'Admission Officer',
          acceptancePaid: false,
          acceptanceRRR: '3409-2026-9102',
          ocrVerified: true,
          submittedDate: '02 Dec 2026',
        },
        ...prev,
      ];
    });
    appendDemoEvent('Candidate Portal', `Completed application ${demoApp.appNo} submitted (UTME: ${utmeTotal}/400 • 6 O'Level Credits OCR Verified).`);
    appendLog(demoApp.fullName, 'Candidate', `Submitted Undergraduate Application ${demoApp.appNo} for B.Sc. Computer Science & Digital Agri-Systems (JAMB ${utmeTotal}/400)`, 'Admissions', demoApp.appNo);
  };

  const registryRecommendDemo = () => {
    setDemoApp((prev) => ({
      ...prev,
      submitted: true,
      registryRecommended: true,
      registryRecommendedAt: nowStamp(),
    }));
    setApplicants((prev) =>
      prev.map((a) => (a.jambRegNo === demoApp.jambRegNo ? { ...a, approvalStage: 'Vice-Chancellor' } : a))
    );
    appendDemoEvent('Barr. Mfonabasi Isaiah (Registrar)', 'Verified JAMB CAPS (302/400) & WAEC OCR match. Recommended Merit Admission to Vice-Chancellor.');
    appendLog('Barr. Mfonabasi Isaiah', 'Academic Registry', `Recommended ${demoApp.fullName} (${demoApp.appNo}) to Vice-Chancellor for Merit Admission`, 'Academic Registry', demoApp.appNo);
  };

  const vcApproveDemoOffer = () => {
    setDemoApp((prev) => ({
      ...prev,
      submitted: true,
      registryRecommended: true,
      vcApprovedOffer: true,
      vcApprovedAt: nowStamp(),
    }));
    setApplicants((prev) =>
      prev.map((a) => (a.jambRegNo === demoApp.jambRegNo ? { ...a, approvalStage: 'Admission Released' } : a))
    );
    appendDemoEvent('Prof. Joseph Essien (Vice-Chancellor)', 'Executive Approval Granted — Offer of Provisional Admission released on JAMB CAPS & EduERP.');
    appendLog('Prof. Joseph Essien', 'Vice-Chancellor', `Approved & Released Provisional Admission Offer for ${demoApp.fullName} (${demoApp.appNo})`, 'Vice-Chancellor Office', demoApp.appNo);
  };

  const studentAcceptOffer = () => {
    setDemoApp((prev) => ({ ...prev, offerAccepted: true }));
    appendDemoEvent(demoApp.fullName, 'Electronically accepted Offer of Provisional Admission (B.Sc. Computer Science & Digital Agri-Systems).');
  };

  const payDemoFee = (
    feeType: 'acceptance' | 'tuition' | 'hostel',
    gateway: 'Remita TSA' | 'Paystack' | 'Flutterwave'
  ) => {
    const meta = {
      acceptance: { desc: '2026/2027 Admission Acceptance & Biometric Clearance Fee', amount: 35000, rrr: '3409-2026-9102' },
      tuition: { desc: '2026/2027 Computing Tuition, Cloud GPU Lab & ICT Fee', amount: 125000, rrr: '3409-2026-9405' },
      hostel: { desc: '2026/2027 Campus Hostel Accommodation (Obong Attah Hall)', amount: 45000, rrr: '3409-2026-9618' },
    }[feeType];

    setDemoApp((prev) => ({
      ...prev,
      offerAccepted: true,
      acceptanceFeePaid: feeType === 'acceptance' ? true : prev.acceptanceFeePaid,
      tuitionFeePaid: feeType === 'tuition' ? true : prev.tuitionFeePaid,
      hostelFeePaid: feeType === 'hostel' ? true : prev.hostelFeePaid,
    }));

    const tx: PaymentTransaction = {
      id: `tx-${feeType}-${Date.now()}`,
      studentName: demoApp.fullName,
      referenceId: demoApp.matricNo || demoApp.appNo,
      description: meta.desc,
      feeType,
      amount: meta.amount,
      rrr: meta.rrr,
      gateway,
      status: 'PAID_PENDING_RECONCILIATION',
      paidAt: nowStamp(),
    };

    setTransactions((prev) => [tx, ...prev.filter((t) => !(t.feeType === feeType && (t.referenceId === demoApp.appNo || t.referenceId === demoApp.matricNo)))]);
    appendDemoEvent(demoApp.fullName, `Paid ${meta.desc} (₦${meta.amount.toLocaleString()}) via ${gateway} — Awaiting Financial Management TSA Reconciliation.`);
    appendLog(demoApp.fullName, 'Student', `Paid ₦${meta.amount.toLocaleString()} (${feeType}) via ${gateway} • RRR ${meta.rrr}`, 'Financial Management', meta.rrr);
  };

  const bursaryReconcileTransaction = (txId: string) => {
    const receiptNo = `FUA-BUR-2026-${Math.floor(4100 + Math.random() * 5800)}`;
    setTransactions((prev) => {
      const next = prev.map((t) =>
        t.id === txId
          ? {
              ...t,
              status: 'RECONCILED' as const,
              reconciledAt: nowStamp(),
              reconciledBy: 'Ndinanakenkpo Akai',
              receiptNo,
            }
          : t
      );
      const demoTxs = next.filter((t) => t.referenceId === demoApp.appNo || t.referenceId === demoApp.matricNo);
      const hasAcc = demoTxs.some((t) => t.feeType === 'acceptance' && t.status === 'RECONCILED');
      const hasTui = demoTxs.some((t) => t.feeType === 'tuition' && t.status === 'RECONCILED');
      if (hasAcc && hasTui) {
        setDemoApp((d) => ({ ...d, bursaryReconciled: true }));
      }
      return next;
    });
    appendLog('Ndinanakenkpo Akai', 'Financial Management', `Verified & Reconciled TSA Transaction • Issued Receipt ${receiptNo}`, 'Financial Management', receiptNo);
  };

  const bursaryReconcileAllForDemo = () => {
    setTransactions((prev) =>
      prev.map((t) =>
        (t.referenceId === demoApp.appNo || t.referenceId === demoApp.matricNo) && t.status !== 'RECONCILED'
          ? {
              ...t,
              status: 'RECONCILED' as const,
              reconciledAt: nowStamp(),
              reconciledBy: 'Ndinanakenkpo Akai',
              receiptNo: `FUA-BUR-2026-${Math.floor(4100 + Math.random() * 5800)}`,
            }
          : t
      )
    );
    setDemoApp((prev) => ({
      ...prev,
      acceptanceFeePaid: true,
      tuitionFeePaid: true,
      bursaryReconciled: true,
    }));
    appendDemoEvent('Ndinanakenkpo Akai (Bursar)', 'All Remita TSA / Paystack fees reconciled. Student Financially Cleared for Matriculation & Form 01.');
    appendLog('Ndinanakenkpo Akai', 'Financial Management', `Issued Full Financial Clearance for ${demoApp.fullName} (${demoApp.appNo})`, 'Financial Management', demoApp.appNo);
  };

  const registryMatriculateDemo = (): StudentRecord => {
    const matricNo = 'FUAT2026CDT002';
    const email = `${matricNo.toLowerCase()}@student.fuatech.edu.ng`;
    const existing = students.find((s) => s.matricNo === matricNo);
    if (existing) {
      setDemoApp((prev) => ({ ...prev, matriculated: true, matricNo, institutionalEmail: email }));
      return existing;
    }

    const utmeTotal = demoApp.utmeSubjects.reduce((sum, s) => sum + Number(s.score || 0), 0);
    const aggregate = Number(((utmeTotal / 400) * 60 + (36 / 40) * 40).toFixed(1));
    const initialCourses = CDT_100L_COURSES.filter((c) => demoApp.registeredCourseCodes.includes(c.code)).map((c) => ({
      code: c.code,
      title: c.title,
      units: c.units,
      type: c.type,
      lecturer: c.lecturer,
      caScore: 26,
      examScore: 58,
      hodLocked: false,
    }));

    const newRecord: StudentRecord = {
      id: matricNo.toLowerCase(),
      matricNo,
      fullName: demoApp.fullName,
      gender: demoApp.gender,
      stateOfOrigin: demoApp.stateOfOrigin,
      lga: demoApp.lga,
      email,
      phone: demoApp.phone,
      avatarInitials: demoApp.passportInitials,
      avatarBg: '#004d2b',
      degreeAward: 'B.Sc.',
      programme: demoApp.programme,
      department: 'Department of Computer Science & AI Systems',
      facultyId: 'fcdt',
      facultyName: demoApp.facultyName,
      facultyCode: 'FCDT',
      level: '100 Level (Pioneer Undergraduate)',
      entryMode: 'UTME',
      session: '2026/2027',
      levelAdviser: 'Dr. Edet M. Obot, MCPN',
      jambRegNo: demoApp.jambRegNo,
      aggregateScore: aggregate,
      hostel: {
        hallName: 'Obong Victor Attah Hall (Male)',
        block: 'Wing B • Computing Scholars',
        room: 'Room B-104',
        bedSpace: 'Bed Space 01',
      },
      examDocket: {
        cbtCenter: 'FUATech AI & Computing CBT Centre — Lab A',
        seatNumber: 'CBT-AI-041',
        biometricId: 'BIO-FUA-26041',
        clearanceCode: 'FUA-EXM-2026-CDT002',
      },
      practicum: {
        type: '100L Computing Lab Orientation & Digital Agri-Systems Boot Camp',
        partnerInstitution: 'FUATech AI & Cloud Innovation Hub, Obio Akpa',
        supervisor: 'Dr. Edet M. Obot, MCPN',
        score: 92,
        status: 'IN PROGRESS',
        hoursLogged: '48 / 120 Hrs Logged',
      },
      courses: initialCourses,
      electivesPool: [
        { code: 'CSC 108', title: 'Agri-IoT Hardware Lab & Embedded Prototyping', units: 2, lecturer: 'Dr. Edet M. Obot, MCPN' },
        { code: 'DTS 109', title: 'Cyber Hygiene & NDPA Data Ethics', units: 2, lecturer: 'Engr. Dr. Anietie O. Udoh, FNCS' },
      ],
      fees: [
        {
          id: 'cdt2-scr',
          description: '2026/2027 Admission Screening Levy',
          session: '2026/2027',
          amount: 15000,
          rrr: demoApp.screeningRRR,
          gateway: 'Remita TSA',
          status: 'PAID',
          paidDate: '02 Dec 2026',
          receiptNo: demoApp.screeningReceiptNo,
        },
        {
          id: 'cdt2-acc',
          description: '2026/2027 Admission Acceptance & Biometric Clearance Fee',
          session: '2026/2027',
          amount: 35000,
          rrr: '3409-2026-9102',
          gateway: 'Remita TSA',
          status: 'PAID',
          paidDate: '02 Dec 2026',
          receiptNo: 'FUA-BUR-2026-9102',
        },
        {
          id: 'cdt2-tui',
          description: '2026/2027 Computing Tuition, Cloud GPU Lab & ICT Fee',
          session: '2026/2027',
          amount: 125000,
          rrr: '3409-2026-9405',
          gateway: 'Remita TSA',
          status: 'PAID',
          paidDate: '02 Dec 2026',
          receiptNo: 'FUA-BUR-2026-9405',
        },
        {
          id: 'cdt2-hos',
          description: '2026/2027 Campus Hostel Accommodation (Obong Attah Hall)',
          session: '2026/2027',
          amount: 45000,
          rrr: '3409-2026-9618',
          gateway: 'Paystack',
          status: demoApp.hostelFeePaid ? 'PAID' : 'PENDING',
          paidDate: demoApp.hostelFeePaid ? '02 Dec 2026' : undefined,
          receiptNo: demoApp.hostelFeePaid ? 'FUA-BUR-2026-9618' : undefined,
        },
      ],
      graduationClearance: INITIAL_STUDENTS[4].graduationClearance.map((u, idx) => ({
        ...u,
        status: idx < 4 ? 'CLEARED' : 'PENDING',
        clearedDate: idx < 4 ? '02 Dec 2026' : undefined,
        remark: idx < 4 ? '100-Level Onboarding & Bursary Cleared.' : 'Pending final year completion.',
      })),
      convocationStatus: 'ELIGIBLE — PENDING CLEARANCE',
      certificateSerial: 'FUATech/2026/FCDT/0002',
      verificationHash: generateDeterministicHash(`${matricNo}|${demoApp.fullName}|${demoApp.programme}`),
      confermentDate: 'Active 100L Undergraduate (Est. 2030)',
      lmsCompletedModules: [],
      lmsQuizScores: {},
    };

    setStudents((prev) => [...prev, newRecord]);
    setApplicants((prev) =>
      prev.map((a) =>
        a.jambRegNo === demoApp.jambRegNo
          ? { ...a, approvalStage: 'Admission Released', acceptancePaid: true, allocatedMatricNo: matricNo, allocatedEmail: email }
          : a
      )
    );
    setDemoApp((prev) => ({
      ...prev,
      bursaryReconciled: true,
      matriculated: true,
      matricNo,
      institutionalEmail: email,
    }));
    appendDemoEvent('Barr. Mfonabasi Isaiah (Registrar)', `Minted Matric No ${matricNo} & Cloud Email ${email}. Student Portal & Form 01 Course Registration unlocked.`);
    appendLog('Barr. Mfonabasi Isaiah', 'Academic Registry', `Provisioned ${matricNo} & ${email} for ${demoApp.fullName}`, 'Academic Registry', matricNo);
    return newRecord;
  };

  const studentRegisterDemoCourses = (courseCodes: string[]) => {
    setDemoApp((prev) => ({
      ...prev,
      coursesRegistered: true,
      registeredCourseCodes: courseCodes,
    }));
    const matricId = (demoApp.matricNo || 'FUAT2026CDT002').toLowerCase();
    const mapped = CDT_100L_COURSES.filter((c) => courseCodes.includes(c.code)).map((c) => ({
      code: c.code,
      title: c.title,
      units: c.units,
      type: c.type,
      lecturer: c.lecturer,
      caScore: 26,
      examScore: 58,
      hodLocked: false,
    }));
    setStudents((prev) => prev.map((s) => (s.id === matricId ? { ...s, courses: mapped } : s)));
    appendDemoEvent(demoApp.fullName, `Registered ${mapped.length} courses (${mapped.reduce((a, b) => a + b.units, 0)} CU) on Form 01. Ready for LMS Onboarding.`);
    appendLog(demoApp.fullName, 'Student', `Submitted Form 01 Course Registration (${courseCodes.join(', ')})`, 'Course Registration', demoApp.matricNo || demoApp.appNo);
  };

  const studentOnboardToLms = () => {
    setDemoApp((prev) => ({
      ...prev,
      coursesRegistered: true,
      lmsOnboarded: true,
    }));
    setLmsNotifications((prev: typeof DEFAULT_LMS_NOTIFS) => [
      {
        id: `n-${Date.now()}`,
        title: `LMS Onboarding Complete — ${demoApp.matricNo || 'FUAT2026CDT002'}`,
        body: `You are now enrolled in ${demoApp.registeredCourseCodes.join(', ')} inside the FUATech Digital LMS Classroom.`,
        time: nowStamp(),
        unread: true,
      },
      ...prev,
    ]);
    appendDemoEvent('FUATech Digital LMS', `Auto-enrolled ${demoApp.fullName} (${demoApp.institutionalEmail}) into Computing & Digital Transformation classrooms.`);
    appendLog(demoApp.fullName, 'Student', `Onboarded to FUATech Digital LMS for ${demoApp.registeredCourseCodes.length} registered courses`, 'LMS Classroom', demoApp.matricNo || demoApp.appNo);
  };

  // =========================================================================
  // LMS & EXISTING STUDENT RECORD ACTIONS
  // =========================================================================
  const saveLmsPractice = (moduleKey: string, text: string) => {
    setLmsPracticeResponses((prev) => ({ ...prev, [moduleKey]: text }));
    appendLog(session?.fullName || activeStudent.fullName, 'LMS Learner', `Submitted lab practice response for ${moduleKey}`, 'LMS Classroom', activeStudent.matricNo);
  };

  const saveLmsQuizScore = (moduleKey: string, pct: number) => {
    setLmsQuizScoresPct((prev) => ({ ...prev, [moduleKey]: pct }));
    completeLmsModule(activeStudent.id, moduleKey, pct >= 70);
  };

  const pushLmsNotification = (title: string, body: string) => {
    setLmsNotifications((prev: typeof DEFAULT_LMS_NOTIFS) => [
      { id: `n-${Date.now()}`, title, body, time: nowStamp(), unread: true },
      ...prev,
    ]);
  };

  const markAllLmsRead = () => {
    setLmsNotifications((prev: typeof DEFAULT_LMS_NOTIFS) => prev.map((n) => ({ ...n, unread: false })));
  };

  const setBroadcastBanner = (msg: string) => {
    setBroadcastBannerState(msg);
    appendLog(session?.fullName || 'Prof. Joseph Essien', session?.title || 'Vice-Chancellor', `Published Portal Broadcast: "${msg}"`, 'Executive Governance', 'SEN-BCAST');
  };

  const toggleSubsystem = (key: keyof SubsystemSwitches) => {
    setSubsystems((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      appendLog(session?.fullName || 'Global Admin', 'Tier-0 Global Admin', `Toggled subsystem "${key}" → ${next[key] ? 'ONLINE' : 'MAINTENANCE'}`, 'Global Admin', key);
      return next;
    });
  };

  const addElectiveCourse = (studentId: string, elective: ElectiveOption) => {
    const student = students.find((s) => s.id === studentId);
    if (!student) return { ok: false, message: 'Student not found.' };
    const currentUnits = student.courses.reduce((acc, c) => acc + c.units, 0);
    if (currentUnits + elective.units > 24) {
      return { ok: false, message: `Cannot add ${elective.code}. Exceeds NUC 24-unit semester cap (${currentUnits}/24 CU).` };
    }
    if (student.courses.some((c) => c.code === elective.code)) {
      return { ok: false, message: `${elective.code} is already registered on Form 01.` };
    }
    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId
          ? {
              ...s,
              courses: [
                ...s.courses,
                { code: elective.code, title: elective.title, units: elective.units, type: 'ELECTIVE', lecturer: elective.lecturer, caScore: 24, examScore: 52, hodLocked: false },
              ],
            }
          : s
      )
    );
    appendLog(student.fullName, 'Student', `Added elective ${elective.code} (${elective.units} CU) to Form 01`, 'Student Records', student.matricNo);
    return { ok: true, message: `${elective.code} added to Form 01 successfully.` };
  };

  const dropCourse = (studentId: string, courseCode: string) => {
    const student = students.find((s) => s.id === studentId);
    if (!student) return { ok: false, message: 'Student not found.' };
    const target = student.courses.find((c) => c.code === courseCode);
    if (!target) return { ok: false, message: 'Course not found.' };
    if (target.type !== 'ELECTIVE') {
      return { ok: false, message: `${courseCode} is a statutory core/practicum course and cannot be dropped.` };
    }
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, courses: s.courses.filter((c) => c.code !== courseCode) } : s))
    );
    appendLog(student.fullName, 'Student', `Dropped elective ${courseCode} from Form 01`, 'Student Records', student.matricNo);
    return { ok: true, message: `${courseCode} removed from Form 01.` };
  };

  const updateCourseScore = (studentId: string, courseCode: string, field: 'caScore' | 'examScore', value: number) => {
    const clamped = field === 'caScore' ? Math.max(0, Math.min(30, value)) : Math.max(0, Math.min(70, value));
    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId
          ? { ...s, courses: s.courses.map((c) => (c.code === courseCode && !c.hodLocked ? { ...c, [field]: clamped } : c)) }
          : s
      )
    );
  };

  const toggleHodLock = (studentId: string, courseCode: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId
          ? { ...s, courses: s.courses.map((c) => (c.code === courseCode ? { ...c, hodLocked: !c.hodLocked } : c)) }
          : s
      )
    );
  };

  const payStudentFee = (studentId: string, feeId: string, gateway: 'Remita TSA' | 'Paystack' | 'Flutterwave') => {
    const receiptNo = `FUA-BUR-2026-${Math.floor(1000 + Math.random() * 8999)}`;
    const student = students.find((s) => s.id === studentId);
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const updatedFees = s.fees.map((f) =>
          f.id === feeId ? { ...f, status: 'PAID' as const, gateway, paidDate: '02 Dec 2026', receiptNo } : f
        );
        const allPaid = updatedFees.every((f) => f.status === 'PAID');
        const updatedClearance = allPaid
          ? s.graduationClearance.map((u) =>
              u.unit.includes('Bursary')
                ? { ...u, status: 'CLEARED' as const, clearedDate: '02 Dec 2026', remark: `Cleared via ${gateway} (${receiptNo}).` }
                : u
            )
          : s.graduationClearance;
        return { ...s, fees: updatedFees, graduationClearance: updatedClearance };
      })
    );
    if (student) {
      const feeObj = student.fees.find((f) => f.id === feeId);
      if (feeObj) {
        setTransactions((prev) => [
          {
            id: `tx-st-${Date.now()}`,
            studentName: student.fullName,
            referenceId: student.matricNo,
            description: feeObj.description,
            feeType: 'tuition',
            amount: feeObj.amount,
            rrr: feeObj.rrr,
            gateway,
            status: 'RECONCILED',
            paidAt: nowStamp(),
            reconciledAt: nowStamp(),
            reconciledBy: 'Auto-Verified Gateway',
            receiptNo,
          },
          ...prev,
        ]);
      }
      appendLog(student.fullName, 'Bursary TSA', `Settled invoice via ${gateway} • Receipt ${receiptNo}`, 'Financial Management', student.matricNo);
    }
  };

  const toggleGraduationClearance = (studentId: string, unitName: string) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const updated = s.graduationClearance.map((u) =>
          u.unit === unitName
            ? { ...u, status: u.status === 'CLEARED' ? ('PENDING' as const) : ('CLEARED' as const), clearedDate: u.status === 'CLEARED' ? undefined : '02 Dec 2026' }
            : u
        );
        const allCleared = updated.every((u) => u.status === 'CLEARED');
        return { ...s, graduationClearance: updated, convocationStatus: allCleared ? 'SENATE APPROVED' : 'ELIGIBLE — PENDING CLEARANCE' };
      })
    );
  };

  const completeLmsModule = (studentId: string, moduleId: string, quizPassed?: boolean) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const completed = s.lmsCompletedModules.includes(moduleId) ? s.lmsCompletedModules : [...s.lmsCompletedModules, moduleId];
        const quizScores = quizPassed !== undefined ? { ...s.lmsQuizScores, [moduleId]: quizPassed } : s.lmsQuizScores;
        return { ...s, lmsCompletedModules: completed, lmsQuizScores: quizScores };
      })
    );
  };

  const submitNewApplication: PortalContextValue['submitNewApplication'] = (payload) => {
    const fac = FACULTIES.find((f) => f.id === payload.facultyId) || FACULTIES[0];
    const aggregate = Number(((payload.utmeScore / 400) * 60 + (payload.olevelPoints / 40) * 40).toFixed(1));
    const quotaCategory: AdmissionApplicant['quotaCategory'] =
      aggregate >= 75 ? 'Merit' : payload.stateOfOrigin.includes('Akwa Ibom') || payload.stateOfOrigin.includes('Cross River') ? 'Catchment' : 'ELDS';
    const rrr = `3409-99${Math.floor(10 + Math.random() * 89)}-${Math.floor(1000 + Math.random() * 8999)}`;
    const newApp: AdmissionApplicant = {
      id: `app-${Date.now()}`,
      jambRegNo: payload.jambRegNo.toUpperCase(),
      fullName: payload.fullName.trim(),
      gender: payload.gender,
      stateOfOrigin: payload.stateOfOrigin,
      lga: payload.lga,
      phone: payload.phone,
      facultyId: fac.id,
      facultyCode: fac.code,
      facultyName: fac.name,
      programme: fac.flagshipProgramme,
      degreeAward: fac.degreeAward,
      entryMode: payload.entryMode,
      utmeScore: payload.utmeScore,
      olevelPoints: payload.olevelPoints,
      aggregateScore: aggregate,
      quotaCategory,
      approvalStage: 'Screening Officer',
      acceptancePaid: false,
      acceptanceRRR: rrr,
      ocrVerified: true,
      submittedDate: '02 Dec 2026',
    };
    setApplicants((prev) => [newApp, ...prev]);
    return newApp;
  };

  const advanceApplicantStage = (applicantId: string) => {
    const app = applicants.find((a) => a.id === applicantId);
    if (!app) return;
    const idx = APPROVAL_STAGES.indexOf(app.approvalStage);
    if (idx < APPROVAL_STAGES.length - 1) {
      const nextStage: ApprovalStage = APPROVAL_STAGES[idx + 1];
      setApplicants((prev) => prev.map((a) => (a.id === applicantId ? { ...a, approvalStage: nextStage } : a)));
      appendLog(session?.fullName || nextStage, session?.title || 'Governance', `Approved ${app.fullName} (${app.jambRegNo}) → ${nextStage}`, 'Academic Registry', app.jambRegNo);
    }
  };

  const markApplicantPaid = (applicantId: string) => {
    setApplicants((prev) => prev.map((a) => (a.id === applicantId ? { ...a, acceptancePaid: true } : a)));
  };

  const clearAndMatriculateApplicant = (applicantId: string): StudentRecord | null => {
    const app = applicants.find((a) => a.id === applicantId);
    if (!app) return null;
    if (app.jambRegNo === demoApp.jambRegNo) {
      return registryMatriculateDemo();
    }
    if (app.allocatedMatricNo) {
      return students.find((s) => s.matricNo === app.allocatedMatricNo) || null;
    }
    const fac = FACULTIES.find((f) => f.id === app.facultyId) || FACULTIES[0];
    const codePrefixMap: Record<string, string> = { fast: 'AST', feng: 'ENG', fagr: 'AGR', fohes: 'OHS', fcdt: 'CDT', fmgt: 'MGT' };
    const facShort = codePrefixMap[fac.id] || 'GEN';
    const serial = String(students.filter((s) => s.facultyId === fac.id).length + 1).padStart(3, '0');
    const matricNo = `FUAT2026${facShort}${serial}`;
    const email = `${matricNo.toLowerCase()}@student.fuatech.edu.ng`;
    const templateStudent = INITIAL_STUDENTS.find((s) => s.facultyId === fac.id) || INITIAL_STUDENTS[0];
    const newStudent: StudentRecord = {
      ...templateStudent,
      id: matricNo.toLowerCase(),
      matricNo,
      fullName: app.fullName,
      gender: app.gender,
      stateOfOrigin: app.stateOfOrigin,
      lga: app.lga,
      email,
      phone: app.phone,
      avatarInitials: app.fullName.split(' ').slice(0, 2).map((w) => w[0]?.toUpperCase() || '').join('') || 'FS',
      level: '100 Level (Pioneer Intake)',
      jambRegNo: app.jambRegNo,
      aggregateScore: app.aggregateScore,
      certificateSerial: `FUATech/2026/${fac.code}/${serial}`,
      verificationHash: generateDeterministicHash(`${matricNo}|${app.fullName}|${fac.flagshipProgramme}`),
    };
    setApplicants((prev) =>
      prev.map((a) => (a.id === applicantId ? { ...a, approvalStage: 'Admission Released', acceptancePaid: true, allocatedMatricNo: matricNo, allocatedEmail: email } : a))
    );
    setStudents((prev) => [...prev, newStudent]);
    appendLog('Barr. Mfonabasi Isaiah', 'Academic Registry', `Provisioned ${matricNo} & ${email} for ${app.fullName}`, 'Academic Registry', matricNo);
    return newStudent;
  };

  const resetDemoState = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSession(null);
    setStudents(INITIAL_STUDENTS);
    setApplicants(INITIAL_APPLICANTS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setDemoApp(INITIAL_DEMO_APPLICATION);
    setTransactions(INITIAL_TRANSACTIONS);
    setSubsystems(DEFAULT_SUBSYSTEMS);
    setLmsPracticeResponses({});
    setLmsQuizScoresPct({});
    setLmsNotifications(DEFAULT_LMS_NOTIFS);
    setActiveStudentId(INITIAL_STUDENTS[4].id);
  };

  return (
    <PortalContext.Provider
      value={{
        session,
        loginAsStaff,
        loginWithCredentials,
        loginAsStudent,
        logout,
        lookupRecoveryAccount,
        resetAccountPassword,
        students,
        activeStudentId,
        activeStudent,
        setActiveStudentId,
        applicants,
        auditLogs,
        broadcastBanner,
        setBroadcastBanner,
        subsystems,
        toggleSubsystem,
        demoApp,
        transactions,
        updateDemoApp,
        verifyDemoOtp,
        payScreeningFee,
        submitDemoApplication,
        registryRecommendDemo,
        vcApproveDemoOffer,
        studentAcceptOffer,
        payDemoFee,
        bursaryReconcileTransaction,
        bursaryReconcileAllForDemo,
        registryMatriculateDemo,
        studentRegisterDemoCourses,
        studentOnboardToLms,
        lmsPracticeResponses,
        saveLmsPractice,
        lmsQuizScoresPct,
        saveLmsQuizScore,
        lmsNotifications,
        pushLmsNotification,
        markAllLmsRead,
        addElectiveCourse,
        dropCourse,
        updateCourseScore,
        toggleHodLock,
        payStudentFee,
        toggleGraduationClearance,
        completeLmsModule,
        submitNewApplication,
        advanceApplicantStage,
        markApplicantPaid,
        clearAndMatriculateApplicant,
        resetDemoState,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
}
