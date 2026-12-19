export type DegreeClass =
  | 'First Class Honours'
  | 'Second Class Upper (2:1)'
  | 'Second Class Lower (2:2)'
  | 'Distinction';

export interface AlumniGraduate {
  id: string;
  regNo: string; // JAMB / University Registration Number
  matricNo: string;
  fullName: string;
  gender: 'Male' | 'Female';
  avatarInitials: string;
  avatarGradient: string;
  facultyCode: 'FAST' | 'FENG' | 'FAGR' | 'FOHES' | 'FCDT' | 'FMGT';
  facultyName: string;
  course: string;
  degreeAward: 'B.Sc.' | 'B.Eng.' | 'B.Agric.' | 'B.Tech.';
  degreeClass: DegreeClass;
  cgpa: number;
  graduationYear: number;
  convocationSet: string;
  confermentDate: string;
  certId: string;
  certRegistryId: string;
  verificationHash: string;
  stateOfOrigin: string;
  nyscStatus: 'Discharged' | 'In Service' | 'Exempted';
  currentAffiliation: string;
  senateApproved: boolean;
}

function makeAlumniHash(seed: string): string {
  let h1 = 0xdeadbeef ^ seed.length;
  let h2 = 0x41c6ce57 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  const part = (n: number) => (n >>> 0).toString(16).padStart(8, '0');
  const a = part(h1);
  const b = part(h2);
  const c = part(Math.imul(h1 ^ h2, 2246822507));
  const d = part(Math.imul(h2 ^ (h1 >>> 13), 3266489909));
  return `${a}${b}${c}${d}${b}${a}${d}${c}`.slice(0, 64);
}

interface RawGradSeed {
  regNo: string;
  matricNo: string;
  fullName: string;
  gender: 'Male' | 'Female';
  facultyCode: AlumniGraduate['facultyCode'];
  course: string;
  degreeAward: AlumniGraduate['degreeAward'];
  degreeClass: DegreeClass;
  cgpa: number;
  graduationYear: number;
  stateOfOrigin: string;
  nyscStatus: AlumniGraduate['nyscStatus'];
  currentAffiliation: string;
}

const FACULTY_MAP: Record<AlumniGraduate['facultyCode'], { name: string; gradient: string }> = {
  FCDT: {
    name: 'Faculty of Computing & Digital Transformation',
    gradient: 'from-indigo-600 to-violet-600',
  },
  FAST: {
    name: 'Faculty of Applied Sciences & Technology',
    gradient: 'from-emerald-600 to-teal-600',
  },
  FENG: {
    name: 'Faculty of Engineering',
    gradient: 'from-amber-600 to-orange-600',
  },
  FAGR: {
    name: 'Faculty of Agriculture',
    gradient: 'from-green-600 to-lime-600',
  },
  FOHES: {
    name: 'Faculty of Occupational Health & Environmental Sustainability',
    gradient: 'from-cyan-600 to-sky-600',
  },
  FMGT: {
    name: 'Faculty of Management Technology',
    gradient: 'from-rose-600 to-pink-600',
  },
};

const CONVOCATION_META: Record<number, { set: string; date: string }> = {
  2026: { set: '3rd Convocation', date: '28 Nov 2026' },
  2025: { set: '2nd Convocation', date: '22 Nov 2025' },
  2024: { set: '1st Pioneer Convocation', date: '16 Nov 2024' },
};

const RAW_GRADUATES: RawGradSeed[] = [
  // 2026 Cohort
  {
    regNo: '202210482190AK',
    matricNo: 'FUAT2026CDT001',
    fullName: 'Iniobong Daniel Umoren',
    gender: 'Male',
    facultyCode: 'FCDT',
    course: 'Computer Science & Digital Agri-Systems',
    degreeAward: 'B.Sc.',
    degreeClass: 'First Class Honours',
    cgpa: 4.86,
    graduationYear: 2026,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'In Service',
    currentAffiliation: 'AI Systems Engineer, Flutterwave Lagos',
  },
  {
    regNo: '202210394812AK',
    matricNo: 'FUAT2026AST001',
    fullName: 'Abasiama Ekpo Udoh',
    gender: 'Female',
    facultyCode: 'FAST',
    course: 'Biotechnology & Molecular Food Science',
    degreeAward: 'B.Sc.',
    degreeClass: 'First Class Honours',
    cgpa: 4.79,
    graduationYear: 2026,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'In Service',
    currentAffiliation: 'Research Fellow, IITA Ibadan',
  },
  {
    regNo: '202110774128AK',
    matricNo: 'FUAT2026ENG001',
    fullName: 'Idaraobong Nelson Akpan',
    gender: 'Female',
    facultyCode: 'FENG',
    course: 'Agricultural & Bioresources Engineering',
    degreeAward: 'B.Eng.',
    degreeClass: 'First Class Honours',
    cgpa: 4.72,
    graduationYear: 2026,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'In Service',
    currentAffiliation: 'Precision Irrigation Engineer, Olam Agri',
  },
  {
    regNo: '202110992341CR',
    matricNo: 'FUAT2026AGR001',
    fullName: 'Nsikakabasi Bassey Etim',
    gender: 'Male',
    facultyCode: 'FAGR',
    course: 'Sustainable Agronomy & Smart Crop Production',
    degreeAward: 'B.Agric.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.38,
    graduationYear: 2026,
    stateOfOrigin: 'Cross River',
    nyscStatus: 'In Service',
    currentAffiliation: 'Lead Agronomist, ThriveAgric',
  },
  {
    regNo: '202210615409RV',
    matricNo: 'FUAT2026OHS001',
    fullName: 'Chidinma Grace Okafor',
    gender: 'Female',
    facultyCode: 'FOHES',
    course: 'Environmental Sustainability & Occupational Health',
    degreeAward: 'B.Sc.',
    degreeClass: 'First Class Honours',
    cgpa: 4.65,
    graduationYear: 2026,
    stateOfOrigin: 'Rivers',
    nyscStatus: 'In Service',
    currentAffiliation: 'HSE & Carbon Analyst, NLNG Bonny',
  },
  {
    regNo: '202210883214AK',
    matricNo: 'FUAT2026MGT001',
    fullName: 'Edidiong Sunday Inyang',
    gender: 'Male',
    facultyCode: 'FMGT',
    course: 'Agribusiness Finance & Management Technology',
    degreeAward: 'B.Tech.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.29,
    graduationYear: 2026,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'In Service',
    currentAffiliation: 'Commodity Analyst, AFEX Abuja',
  },
  {
    regNo: '202210542018AB',
    matricNo: 'FUAT2026CDT014',
    fullName: 'Kelechi Victor Nwosu',
    gender: 'Male',
    facultyCode: 'FCDT',
    course: 'Cybersecurity & Digital Forensics',
    degreeAward: 'B.Sc.',
    degreeClass: 'First Class Honours',
    cgpa: 4.61,
    graduationYear: 2026,
    stateOfOrigin: 'Abia',
    nyscStatus: 'In Service',
    currentAffiliation: 'SOC Analyst, Interswitch Group',
  },
  {
    regNo: '202210229871AK',
    matricNo: 'FUAT2026CDT022',
    fullName: 'Imaobong Esther Ekere',
    gender: 'Female',
    facultyCode: 'FCDT',
    course: 'Data Science & Artificial Intelligence',
    degreeAward: 'B.Sc.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.42,
    graduationYear: 2026,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'In Service',
    currentAffiliation: 'ML Data Scientist, Paystack',
  },
  {
    regNo: '202110443120BY',
    matricNo: 'FUAT2026ENG019',
    fullName: 'Tariq Ebimobowei Preye',
    gender: 'Male',
    facultyCode: 'FENG',
    course: 'Mechatronics & Autonomous Systems Engineering',
    degreeAward: 'B.Eng.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.18,
    graduationYear: 2026,
    stateOfOrigin: 'Bayelsa',
    nyscStatus: 'In Service',
    currentAffiliation: 'Robotics Engineer, Arnergy Solar',
  },
  {
    regNo: '202210719044EN',
    matricNo: 'FUAT2026AST018',
    fullName: 'Somtochukwu Faith Eze',
    gender: 'Female',
    facultyCode: 'FAST',
    course: 'Industrial Chemistry & Bio-Materials',
    degreeAward: 'B.Sc.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.11,
    graduationYear: 2026,
    stateOfOrigin: 'Enugu',
    nyscStatus: 'In Service',
    currentAffiliation: 'Quality Assurance Chemist, Nestlé Nigeria',
  },
  {
    regNo: '202110665102AK',
    matricNo: 'FUAT2026AGR027',
    fullName: 'Uduakobong Moses Essien',
    gender: 'Male',
    facultyCode: 'FAGR',
    course: 'Aquaculture & Fisheries Technology',
    degreeAward: 'B.Agric.',
    degreeClass: 'Second Class Lower (2:2)',
    cgpa: 3.34,
    graduationYear: 2026,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'In Service',
    currentAffiliation: 'Hatchery Operations Lead, Ibom AquaFarms',
  },
  {
    regNo: '202210331894DT',
    matricNo: 'FUAT2026MGT016',
    fullName: 'Oghenekevwe Samuel Ovie',
    gender: 'Male',
    facultyCode: 'FMGT',
    course: 'Supply Chain & Agro-Logistics Technology',
    degreeAward: 'B.Tech.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 3.92,
    graduationYear: 2026,
    stateOfOrigin: 'Delta',
    nyscStatus: 'In Service',
    currentAffiliation: 'Logistics Coordinator, ColdHubs Nigeria',
  },

  // 2025 Cohort
  {
    regNo: '202110118940AK',
    matricNo: 'FUAT2025CDT003',
    fullName: 'Aniekanabasi Philip Umoh',
    gender: 'Male',
    facultyCode: 'FCDT',
    course: 'Software Engineering & Cloud Computing',
    degreeAward: 'B.Sc.',
    degreeClass: 'First Class Honours',
    cgpa: 4.91,
    graduationYear: 2025,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Senior Cloud Engineer, Andela / Microsoft Partner',
  },
  {
    regNo: '202110287411LG',
    matricNo: 'FUAT2025AST007',
    fullName: 'Oluwaseun Deborah Adeyemi',
    gender: 'Female',
    facultyCode: 'FAST',
    course: 'Microbiology & Food Biosafety',
    degreeAward: 'B.Sc.',
    degreeClass: 'First Class Honours',
    cgpa: 4.74,
    graduationYear: 2025,
    stateOfOrigin: 'Lagos',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Biosafety Officer, NAFDAC Abuja',
  },
  {
    regNo: '202010954203AK',
    matricNo: 'FUAT2025ENG004',
    fullName: 'Mfoniso Emmanuel Ukpong',
    gender: 'Male',
    facultyCode: 'FENG',
    course: 'Renewable & Bio-Energy Engineering',
    degreeAward: 'B.Eng.',
    degreeClass: 'First Class Honours',
    cgpa: 4.68,
    graduationYear: 2025,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Grid Systems Engineer, Husk Power Systems',
  },
  {
    regNo: '202010884321IM',
    matricNo: 'FUAT2025AGR011',
    fullName: 'Ngozi Amarachi Ibe',
    gender: 'Female',
    facultyCode: 'FAGR',
    course: 'Soil Science & Climate-Smart Agroecology',
    degreeAward: 'B.Agric.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.35,
    graduationYear: 2025,
    stateOfOrigin: 'Imo',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Soil Carbon Specialist, FAO Nigeria',
  },
  {
    regNo: '202110742918CR',
    matricNo: 'FUAT2025OHS009',
    fullName: 'Eyoanwan Mercy Oqua',
    gender: 'Female',
    facultyCode: 'FOHES',
    course: 'Environmental Sustainability & Occupational Health',
    degreeAward: 'B.Sc.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.21,
    graduationYear: 2025,
    stateOfOrigin: 'Cross River',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Environmental Compliance Lead, Seplat Energy',
  },
  {
    regNo: '202110519082KD',
    matricNo: 'FUAT2025MGT005',
    fullName: 'Ibrahim Musa Danjuma',
    gender: 'Male',
    facultyCode: 'FMGT',
    course: 'Agribusiness Finance & Management Technology',
    degreeAward: 'B.Tech.',
    degreeClass: 'First Class Honours',
    cgpa: 4.58,
    graduationYear: 2025,
    stateOfOrigin: 'Kaduna',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Agri-Finance Associate, Bank of Agriculture',
  },
  {
    regNo: '202110638472AK',
    matricNo: 'FUAT2025CDT019',
    fullName: 'Utibeabasi Richard Obot',
    gender: 'Male',
    facultyCode: 'FCDT',
    course: 'Computer Science & Digital Agri-Systems',
    degreeAward: 'B.Sc.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.08,
    graduationYear: 2025,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Full-Stack Engineer, Moniepoint',
  },
  {
    regNo: '202010711904ED',
    matricNo: 'FUAT2025ENG015',
    fullName: 'Osahon Osasere Igbinovia',
    gender: 'Male',
    facultyCode: 'FENG',
    course: 'Civil & Agro-Infrastructure Engineering',
    degreeAward: 'B.Eng.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 3.96,
    graduationYear: 2025,
    stateOfOrigin: 'Edo',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Structural Engineer, Julius Berger Nigeria',
  },
  {
    regNo: '202110829310OG',
    matricNo: 'FUAT2025AST024',
    fullName: 'Toluwanimi Isaac Ogunleye',
    gender: 'Male',
    facultyCode: 'FAST',
    course: 'Biotechnology & Molecular Food Science',
    degreeAward: 'B.Sc.',
    degreeClass: 'Second Class Lower (2:2)',
    cgpa: 3.41,
    graduationYear: 2025,
    stateOfOrigin: 'Ogun',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Bioprocess Technologist, Flour Mills of Nigeria',
  },
  {
    regNo: '202010539182AK',
    matricNo: 'FUAT2025AGR028',
    fullName: 'Ekaette Godwin Effiong',
    gender: 'Female',
    facultyCode: 'FAGR',
    course: 'Animal Science & Precision Livestock Tech',
    degreeAward: 'B.Agric.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.14,
    graduationYear: 2025,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Livestock Tech Manager, Animal Care Services',
  },
  {
    regNo: '202110402917AN',
    matricNo: 'FUAT2025OHS017',
    fullName: 'Chukwuebuka Pascal Obi',
    gender: 'Male',
    facultyCode: 'FOHES',
    course: 'Industrial Hygiene & Toxicology',
    degreeAward: 'B.Sc.',
    degreeClass: 'Second Class Lower (2:2)',
    cgpa: 3.28,
    graduationYear: 2025,
    stateOfOrigin: 'Anambra',
    nyscStatus: 'Discharged',
    currentAffiliation: 'HSE Officer, Dangote Fertiliser',
  },
  {
    regNo: '202110948120AK',
    matricNo: 'FUAT2025MGT021',
    fullName: 'Nsiniobong Grace Ekpo',
    gender: 'Female',
    facultyCode: 'FMGT',
    course: 'Digital Entrepreneurship & Tech Venture Governance',
    degreeAward: 'B.Tech.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.33,
    graduationYear: 2025,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Venture Analyst, Ibom Innovation Network',
  },

  // 2024 Pioneer Cohort
  {
    regNo: '202010104892AK',
    matricNo: 'FUAT2024CDT001',
    fullName: 'Ememobong Francis Udofia',
    gender: 'Female',
    facultyCode: 'FCDT',
    course: 'Computer Science & Digital Agri-Systems',
    degreeAward: 'B.Sc.',
    degreeClass: 'First Class Honours',
    cgpa: 4.94,
    graduationYear: 2024,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'PhD Scholar (Agri-AI), University of Edinburgh',
  },
  {
    regNo: '201910228471AK',
    matricNo: 'FUAT2024ENG002',
    fullName: 'Ubongabasi Clement Akpan',
    gender: 'Male',
    facultyCode: 'FENG',
    course: 'Agricultural & Bioresources Engineering',
    degreeAward: 'B.Eng.',
    degreeClass: 'First Class Honours',
    cgpa: 4.81,
    graduationYear: 2024,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Lead Automation Engineer, John Deere Africa',
  },
  {
    regNo: '202010319842OY',
    matricNo: 'FUAT2024AST005',
    fullName: 'Adebayo Rasheed Balogun',
    gender: 'Male',
    facultyCode: 'FAST',
    course: 'Biotechnology & Molecular Food Science',
    degreeAward: 'B.Sc.',
    degreeClass: 'First Class Honours',
    cgpa: 4.69,
    graduationYear: 2024,
    stateOfOrigin: 'Oyo',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Genomics Research Scientist, NIMR Lagos',
  },
  {
    regNo: '201910447109AK',
    matricNo: 'FUAT2024AGR004',
    fullName: 'Inemesit Peter Ntuk',
    gender: 'Female',
    facultyCode: 'FAGR',
    course: 'Sustainable Agronomy & Smart Crop Production',
    degreeAward: 'B.Agric.',
    degreeClass: 'First Class Honours',
    cgpa: 4.63,
    graduationYear: 2024,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Founder, Obio Akpa GreenYield Cooperative',
  },
  {
    regNo: '202010558291RV',
    matricNo: 'FUAT2024OHS003',
    fullName: 'Tamunoemi Belema Briggs',
    gender: 'Female',
    facultyCode: 'FOHES',
    course: 'Environmental Sustainability & Occupational Health',
    degreeAward: 'B.Sc.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.44,
    graduationYear: 2024,
    stateOfOrigin: 'Rivers',
    nyscStatus: 'Discharged',
    currentAffiliation: 'ESG & Sustainability Consultant, PwC Nigeria',
  },
  {
    regNo: '202010661204KN',
    matricNo: 'FUAT2024MGT006',
    fullName: 'Amina Zainab Abdullahi',
    gender: 'Female',
    facultyCode: 'FMGT',
    course: 'Agribusiness Finance & Management Technology',
    degreeAward: 'B.Tech.',
    degreeClass: 'First Class Honours',
    cgpa: 4.71,
    graduationYear: 2024,
    stateOfOrigin: 'Kano',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Investment Analyst, African Development Bank',
  },
  {
    regNo: '202010772819AK',
    matricNo: 'FUAT2024CDT012',
    fullName: 'Ofonimeabasi David Ita',
    gender: 'Male',
    facultyCode: 'FCDT',
    course: 'Cybersecurity & Digital Forensics',
    degreeAward: 'B.Sc.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.26,
    graduationYear: 2024,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Cloud Security Architect, Access Bank PLC',
  },
  {
    regNo: '201910883412CR',
    matricNo: 'FUAT2024ENG011',
    fullName: 'Bassey Okon Archibong',
    gender: 'Male',
    facultyCode: 'FENG',
    course: 'Mechatronics & Autonomous Systems Engineering',
    degreeAward: 'B.Eng.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.05,
    graduationYear: 2024,
    stateOfOrigin: 'Cross River',
    nyscStatus: 'Exempted',
    currentAffiliation: 'Drone Telemetry Lead, BeatDrone Africa',
  },
  {
    regNo: '202010912048AK',
    matricNo: 'FUAT2024AST013',
    fullName: 'Unwanaobong Joy Udo',
    gender: 'Female',
    facultyCode: 'FAST',
    course: 'Industrial Physics & Sensor Instrumentation',
    degreeAward: 'B.Sc.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 3.88,
    graduationYear: 2024,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'IoT Hardware Engineer, Greenage Technologies',
  },
  {
    regNo: '201910324890BN',
    matricNo: 'FUAT2024AGR016',
    fullName: 'Terhemba Joseph Orkaa',
    gender: 'Male',
    facultyCode: 'FAGR',
    course: 'Crop Protection & Agro-Biotechnology',
    degreeAward: 'B.Agric.',
    degreeClass: 'Second Class Lower (2:2)',
    cgpa: 3.45,
    graduationYear: 2024,
    stateOfOrigin: 'Benue',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Extension Specialist, Federal Ministry of Agriculture',
  },
  {
    regNo: '202010498213AK',
    matricNo: 'FUAT2024OHS010',
    fullName: 'Mbuotidem Samuel Ekanem',
    gender: 'Male',
    facultyCode: 'FOHES',
    course: 'Environmental Sustainability & Occupational Health',
    degreeAward: 'B.Sc.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 3.94,
    graduationYear: 2024,
    stateOfOrigin: 'Akwa Ibom',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Watershed Remediation Officer, NOSDRA',
  },
  {
    regNo: '202010209874LG',
    matricNo: 'FUAT2024MGT014',
    fullName: 'Folasade Bukola Ogunbiyi',
    gender: 'Female',
    facultyCode: 'FMGT',
    course: 'Supply Chain & Agro-Logistics Technology',
    degreeAward: 'B.Tech.',
    degreeClass: 'Second Class Upper (2:1)',
    cgpa: 4.19,
    graduationYear: 2024,
    stateOfOrigin: 'Lagos',
    nyscStatus: 'Discharged',
    currentAffiliation: 'Operations Manager, Farmcrowdy Logistics',
  },
];

export const ALUMNI_GRADUATES: AlumniGraduate[] = RAW_GRADUATES.map((g, idx) => {
  const fac = FACULTY_MAP[g.facultyCode];
  const conv = CONVOCATION_META[g.graduationYear] || {
    set: 'Convocation Roll',
    date: `20 Nov ${g.graduationYear}`,
  };
  const seq = String(idx + 1).padStart(4, '0');
  const certId = `FUAT-CERT-${g.graduationYear}-${g.facultyCode}-${seq}`;
  const certRegistryId = `REG/SEN/${g.graduationYear}/${g.facultyCode}/${String(1000 + idx * 17)}`;
  const initials = g.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  return {
    id: `alum-${g.graduationYear}-${seq}`,
    regNo: g.regNo,
    matricNo: g.matricNo,
    fullName: g.fullName,
    gender: g.gender,
    avatarInitials: initials,
    avatarGradient: fac.gradient,
    facultyCode: g.facultyCode,
    facultyName: fac.name,
    course: g.course,
    degreeAward: g.degreeAward,
    degreeClass: g.degreeClass,
    cgpa: g.cgpa,
    graduationYear: g.graduationYear,
    convocationSet: conv.set,
    confermentDate: conv.date,
    certId,
    certRegistryId,
    verificationHash: makeAlumniHash(`${g.matricNo}|${certId}|${certRegistryId}|${g.fullName}`),
    stateOfOrigin: g.stateOfOrigin,
    nyscStatus: g.nyscStatus,
    currentAffiliation: g.currentAffiliation,
    senateApproved: true,
  };
});

export function findAlumniByIdentifier(query: string): AlumniGraduate | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;
  return ALUMNI_GRADUATES.find(
    (a) =>
      a.certId.toLowerCase() === q ||
      a.certRegistryId.toLowerCase() === q ||
      a.matricNo.toLowerCase() === q ||
      a.regNo.toLowerCase() === q ||
      a.verificationHash.toLowerCase() === q
  );
}
