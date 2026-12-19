export type UserRole = 'student' | 'bursary' | 'registry' | 'vc' | 'global_admin';

export interface StaffAccount {
  id: string;
  role: Exclude<UserRole, 'student'>;
  fullName: string;
  title: string;
  department: string;
  email: string;
  passcode: string;
  permissions: string[];
  badgeColor: string;
}

export interface AuthSession {
  role: UserRole;
  userId: string; // student.id OR staffAccount.id
  email: string;
  fullName: string;
  title: string;
  matricNo?: string;
}

export interface UtmeSubjectScore {
  subject: string;
  score: number;
}

export interface OLevelSubjectGrade {
  subject: string;
  grade: 'A1' | 'B2' | 'B3' | 'C4' | 'C5' | 'C6';
}

export interface PaymentTransaction {
  id: string;
  studentName: string;
  referenceId: string; // appNo or matricNo
  description: string;
  feeType: 'screening' | 'acceptance' | 'tuition' | 'hostel';
  amount: number;
  rrr: string;
  gateway: 'Remita TSA' | 'Paystack' | 'Flutterwave';
  status: 'UNPAID' | 'PAID_PENDING_RECONCILIATION' | 'RECONCILED';
  paidAt?: string;
  reconciledAt?: string;
  reconciledBy?: string;
  receiptNo?: string;
}

export interface DemoJourneyApplication {
  appNo: string;
  surname: string;
  firstName: string;
  middleName: string;
  fullName: string;
  category: 'Nigerian UTME' | 'Direct Entry' | 'International';
  nationality: string;
  email: string;
  phone: string;
  otpCode: string;
  otpVerified: boolean;
  screeningPaid: boolean;
  screeningRRR: string;
  screeningReceiptNo: string;
  // Bio & Academic Details
  dob: string;
  gender: 'Male' | 'Female';
  stateOfOrigin: string;
  lga: string;
  address: string;
  facultyId: string;
  facultyCode: string;
  facultyName: string;
  programme: string;
  degreeAward: string;
  jambRegNo: string;
  utmeYear: string;
  utmeSubjects: UtmeSubjectScore[];
  olevelType: 'WAEC' | 'NECO' | 'NABTEB';
  olevelYear: string;
  olevelExamNo: string;
  olevelResults: OLevelSubjectGrade[];
  passportInitials: string;
  declarationAccepted: boolean;
  // Lifecycle Flags (End-to-End Presentation State)
  submitted: boolean;
  submittedAt?: string;
  registryRecommended: boolean;
  registryRecommendedAt?: string;
  vcApprovedOffer: boolean;
  vcApprovedAt?: string;
  offerAccepted: boolean;
  acceptanceFeePaid: boolean;
  tuitionFeePaid: boolean;
  hostelFeePaid: boolean;
  bursaryReconciled: boolean;
  matriculated: boolean;
  matricNo?: string;
  institutionalEmail?: string;
  coursesRegistered: boolean;
  registeredCourseCodes: string[];
  lmsOnboarded: boolean;
  eventLog: { timestamp: string; actor: string; message: string }[];
}

export const STAFF_ACCOUNTS: StaffAccount[] = [
  {
    id: 'staff-bursary',
    role: 'bursary',
    fullName: 'Ndinanakenkpo Akai',
    title: 'University Bursar (Financial Management)',
    department: 'Directorate of Financial Management & Bursary',
    email: 'bursar@fuatech.edu.ng',
    passcode: 'BURSARY2026',
    permissions: [
      'Verify & Reconcile Remita TSA, Paystack & Flutterwave Payments',
      'Issue Official Treasury e-Receipts',
      'Grant Financial Clearance for Matriculation & Course Registration',
      'Export Bursary Revenue & Audit Ledgers',
    ],
    badgeColor: '#C8962A',
  },
  {
    id: 'staff-registry',
    role: 'registry',
    fullName: 'Barr. Mfonabasi Isaiah',
    title: 'Registrar & Secretary to Council',
    department: 'Office of the Registrar & Academic Registry',
    email: 'registrar@fuatech.edu.ng',
    passcode: 'REGISTRY2026',
    permissions: [
      'Screen JAMB CAPS & O’Level OCR Submissions',
      'Recommend Eligible Candidates to the Vice-Chancellor',
      'Provision Official Matriculation Numbers & @student.fuatech.edu.ng Emails',
      'Approve Official E-Transcripts & Senate Verification Records',
    ],
    badgeColor: '#006B3C',
  },
  {
    id: 'staff-vc',
    role: 'vc',
    fullName: 'Prof. Joseph Essien',
    title: 'Vice-Chancellor',
    department: 'Office of the Vice-Chancellor',
    email: 'vc@fuatech.edu.ng',
    passcode: 'VC2026',
    permissions: [
      'Grant Final Executive Approval & Release Offers of Provisional Admission',
      'Monitor University-Wide Faculty Quotas & Merit/Catchment/ELDS Analytics',
      'Ratify Senate Graduation Roll & QR Degree Certificate Vault',
      'Publish University-Wide Senate Portal Broadcast Directives',
    ],
    badgeColor: '#004d2b',
  },
  {
    id: 'staff-global-admin',
    role: 'global_admin',
    fullName: 'System Architect',
    title: 'Tier-0 Global System Administrator',
    department: 'Directorate of ICT & Sovereign EduERP Infrastructure',
    email: 'youngdestinya@fuatech.edu.ng',
    passcode: '500908#Major',
    permissions: [
      'Full Sovereign Oversight Across All 6 EduERP Pillars & RBAC Accounts',
      'Manage Subsystem Circuit Breakers & LMS / Obio-AI Guardrails',
      'Inspect Immutable Institutional Audit Trails & Security Telemetry',
      'Configure Academic Sessions, Cut-Off Marks & System Reset',
    ],
    badgeColor: '#0a1a10',
  },
];

export interface ComputingCourseCatalogItem {
  code: string;
  title: string;
  units: number;
  type: 'CORE' | 'ELECTIVE' | 'GST' | 'PRACTICUM';
  lecturer: string;
  semester: string;
  lmsEnabled: boolean;
}

export const CDT_100L_COURSES: ComputingCourseCatalogItem[] = [
  {
    code: 'CSC 101',
    title: 'Computer Science Fundamentals & Digital Agri-Computing',
    units: 4,
    type: 'CORE',
    lecturer: 'Dr. Edet M. Obot, MCPN',
    semester: 'First Semester',
    lmsEnabled: true,
  },
  {
    code: 'CSC 102',
    title: 'Introduction to Problem Solving & Python Programming',
    units: 3,
    type: 'CORE',
    lecturer: 'Prof. Nsikak O. Akpan, FNCS',
    semester: 'First Semester',
    lmsEnabled: true,
  },
  {
    code: 'DTS 104',
    title: 'Digital Transformation, Data Literacy & Cloud Foundations',
    units: 3,
    type: 'CORE',
    lecturer: 'Engr. Dr. Anietie O. Udoh, FNCS',
    semester: 'First Semester',
    lmsEnabled: true,
  },
  {
    code: 'MTH 101',
    title: 'Elementary Mathematics I (Algebra & Discrete Structures)',
    units: 3,
    type: 'CORE',
    lecturer: 'Dr. Uwem B. Akpan',
    semester: 'First Semester',
    lmsEnabled: true,
  },
  {
    code: 'PHY 101',
    title: 'General Physics I (Mechanics & Sensor Instrumentation)',
    units: 3,
    type: 'CORE',
    lecturer: 'Dr. Ime S. Udofia',
    semester: 'First Semester',
    lmsEnabled: true,
  },
  {
    code: 'GST 111',
    title: 'Communication in English & Digital Academic Writing',
    units: 2,
    type: 'GST',
    lecturer: 'Dr. (Mrs.) Ekaette N. Essien',
    semester: 'First Semester',
    lmsEnabled: true,
  },
  {
    code: 'CSC 108',
    title: 'Agri-IoT Hardware Lab & Embedded Prototyping (Elective)',
    units: 2,
    type: 'ELECTIVE',
    lecturer: 'Dr. Edet M. Obot, MCPN',
    semester: 'First Semester',
    lmsEnabled: true,
  },
  {
    code: 'CYB 106',
    title: 'Foundations of Cybersecurity & Digital Hygiene (Elective)',
    units: 2,
    type: 'ELECTIVE',
    lecturer: 'Engr. Dr. Anietie O. Udoh, FNCS',
    semester: 'First Semester',
    lmsEnabled: true,
  },
  {
    code: 'AID 110',
    title: 'Applied Artificial Intelligence & Prompt Engineering for Agri-Tech (Elective)',
    units: 2,
    type: 'ELECTIVE',
    lecturer: 'Prof. Nsikak O. Akpan, FNCS',
    semester: 'First Semester',
    lmsEnabled: true,
  },
];

export const INITIAL_DEMO_APPLICATION: DemoJourneyApplication = {
  appNo: 'FUA-APP-2026-0041',
  surname: 'Ekpo',
  firstName: 'Etido-Abasi',
  middleName: 'Victor',
  fullName: 'Etido-Abasi Victor Ekpo',
  category: 'Nigerian UTME',
  nationality: 'Nigeria',
  email: 'etido.ekpo@gmail.com',
  phone: '+234 803 619 4820',
  otpCode: '482916',
  otpVerified: false,
  screeningPaid: false,
  screeningRRR: '3409-2026-8841',
  screeningReceiptNo: 'FUA-SCR-2026-0041',
  dob: '2008-05-14',
  gender: 'Male',
  stateOfOrigin: 'Akwa Ibom State',
  lga: 'Oruk Anam',
  address: '18 Obio Akpa University Road, Oruk Anam LGA, Akwa Ibom State',
  facultyId: 'fcdt',
  facultyCode: 'FCDT',
  facultyName: 'Faculty of Computing and Digital Transformation',
  programme: 'B.Sc. Computer Science & Digital Agri-Systems',
  degreeAward: 'B.Sc.',
  jambRegNo: '202641098542AK',
  utmeYear: '2026',
  utmeSubjects: [
    { subject: 'Use of English', score: 76 },
    { subject: 'Mathematics', score: 82 },
    { subject: 'Physics', score: 74 },
    { subject: 'Computer Studies', score: 70 },
  ],
  olevelType: 'WAEC',
  olevelYear: '2026',
  olevelExamNo: '4250918042',
  olevelResults: [
    { subject: 'English Language', grade: 'B2' },
    { subject: 'Mathematics', grade: 'A1' },
    { subject: 'Physics', grade: 'B3' },
    { subject: 'Chemistry', grade: 'B3' },
    { subject: 'Computer Studies', grade: 'A1' },
    { subject: 'Data Processing', grade: 'A1' },
  ],
  passportInitials: 'EE',
  declarationAccepted: false,
  submitted: false,
  registryRecommended: false,
  vcApprovedOffer: false,
  offerAccepted: false,
  acceptanceFeePaid: false,
  tuitionFeePaid: false,
  hostelFeePaid: false,
  bursaryReconciled: false,
  matriculated: false,
  coursesRegistered: false,
  registeredCourseCodes: ['CSC 101', 'CSC 102', 'DTS 104', 'MTH 101', 'PHY 101', 'GST 111'],
  lmsOnboarded: false,
  eventLog: [
    {
      timestamp: '02 Dec 2026 • 09:00 WAT',
      actor: 'EduERP Admissions Engine',
      message: '2026/2027 Undergraduate Admissions Portal opened for Faculty of Computing & Digital Transformation (UTME Cut-Off: 220).',
    },
  ],
};

export const INITIAL_TRANSACTIONS: PaymentTransaction[] = [
  {
    id: 'tx-seed-1',
    studentName: 'Abasiama Ekpo Udoh',
    referenceId: 'FUAT2026AST001',
    description: '2026/2027 Consolidated Tuition, Lab & ICT Fee',
    feeType: 'tuition',
    amount: 115000,
    rrr: '3409-8821-4490',
    gateway: 'Remita TSA',
    status: 'RECONCILED',
    paidAt: '22 Sep 2026',
    reconciledAt: '22 Sep 2026',
    reconciledBy: 'Ndinanakenkpo Akai',
    receiptNo: 'FUA-BUR-2026-0490',
  },
  {
    id: 'tx-seed-2',
    studentName: 'Iniobong Daniel Umoren',
    referenceId: 'FUAT2026CDT001',
    description: '2026/2027 Computing Tuition, Cloud GPU & Lab Access',
    feeType: 'tuition',
    amount: 125000,
    rrr: '3409-8825-7208',
    gateway: 'Remita TSA',
    status: 'RECONCILED',
    paidAt: '19 Sep 2026',
    reconciledAt: '19 Sep 2026',
    reconciledBy: 'Ndinanakenkpo Akai',
    receiptNo: 'FUA-BUR-2026-0720',
  },
  {
    id: 'tx-seed-3',
    studentName: 'Idaraobong Nelson Akpan',
    referenceId: 'FUAT2026ENG001',
    description: 'Convocation, COREN Pre-Induction & E-Certificate',
    feeType: 'acceptance',
    amount: 35000,
    rrr: '3409-8822-9940',
    gateway: 'Remita TSA',
    status: 'PAID_PENDING_RECONCILIATION',
    paidAt: '01 Dec 2026',
  },
];
