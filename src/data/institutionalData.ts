// Comprehensive Institutional Data for Federal University of Agriculture and Technology (FUATech), Obio Akpa

export interface OfficialEmailDesk {
  label: string;
  email: string;
  office: string;
  purpose: string;
  category: 'Executive' | 'Registry & Admissions' | 'Academic & Library' | 'Finance & Support' | 'Governance & Media';
}

export interface PrincipalOfficer {
  id: string;
  name: string;
  role: string;
  email: string;
  portrait: string;
  qualifications: string;
  office: string;
  bio: string;
  quote: string;
}

export interface ProgrammeItem {
  slug: string;
  name: string;
  degree: string;
  facultyId: string;
  facultyCode: string;
  facultyName: string;
  duration: string;
  utmeCutOff: number;
  utmeSubjects: string[];
  olevelSummary: string;
  tuitionEstimate: string;
  accreditation: 'NUC CCMAS Approved';
  overview: string;
  careerPaths: string[];
  coreModules: string[];
}

export interface AcademicFaculty {
  id: string;
  code: string;
  name: string;
  shortName: string;
  degreeAward: string;
  dean: string;
  deanTitle: string;
  deanEmail: string;
  officeEmail: string;
  location: string;
  established: string;
  utmeCutOff: number;
  quota: number;
  admittedCount: number;
  tagline: string;
  description: string;
  facilities: string[];
  flagshipProgramme: string;
  flagshipCourseCode: string;
  flagshipCourseTitle: string;
  demoMatricNo: string;
  programmes: ProgrammeItem[];
}

export interface DirectorateInfo {
  slug: string;
  acronym: string;
  name: string;
  director: string;
  directorTitle: string;
  email: string;
  phone: string;
  location: string;
  mandate: string;
  description: string;
  services: { title: string; detail: string }[];
  units: string[];
  quickLinks?: { label: string; to: string }[];
}

export interface ResearchCentreInfo {
  id: string;
  acronym: string;
  name: string;
  director: string;
  email: string;
  focusArea: string;
  tagline: string;
  description: string;
  objectives: string[];
  labs: string[];
  partners: string[];
  flagshipProjects: { title: string; status: string; summary: string }[];
}

export interface CalendarEvent {
  id: string;
  dateRange: string;
  startDate: string;
  title: string;
  semester: 'First Semester' | 'Second Semester' | 'Statutory Senate';
  category:
    | 'Session Commencement'
    | 'Registration & Penalties'
    | 'Lectures & Resumption'
    | 'Semester Examinations'
    | 'Senate Meetings'
    | 'Ceremonials & Matriculation'
    | 'Breaks & Holidays'
    | 'Revision Weeks';
  status: 'Completed' | 'Active' | 'Upcoming';
  details: string;
  venue?: string;
}

export interface DirectoryPerson {
  id: string;
  name: string;
  rank: string;
  role: string;
  unit: string;
  category: 'Principal Officers' | 'Academic Faculty' | 'Directorates & Registry';
  qualifications: string;
  hasPhd: boolean;
  isProfessorOrDean: boolean;
  email: string;
  office: string;
  specialization: string;
  citations: number;
  portrait?: string;
  linkedinUrl?: string;
  xUrl?: string;
  websiteUrl?: string;
  orcidId?: string;
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: 'News' | 'Press Release' | 'Official Circular' | 'Bulletin' | 'Admissions' | 'Research';
  date: string;
  author: string;
  excerpt: string;
  body: string[];
  image: string;
  views: number;
  featured?: boolean;
  refNo?: string;
}

export interface TransparencyDisclosure {
  id: string;
  refNo: string;
  title: string;
  category: 'Governance & Council' | 'Academic & NUC' | 'Finance & Budget' | 'Procurement & BPP' | 'TETFund & Capital' | 'Enrollment Census';
  date: string;
  summary: string;
  verifications: string[];
  custodian: string;
}

export interface LibraryDatabase {
  id: string;
  name: string;
  category: 'Agriculture & Food' | 'Engineering & Computing' | 'Multidisciplinary' | 'Health & Environment' | 'Open Access';
  provider: string;
  description: string;
  accessType: 'Campus & @fuatech.edu.ng Proxy' | 'Free Open Access';
  url: string;
  titlesCount: string;
}

export interface OpenCoursewareItem {
  code: string;
  title: string;
  facultyCode: string;
  facultyName: string;
  level: '100 Level' | '200 Level' | '300 Level' | '400 Level' | '500 Level';
  units: number;
  instructor: string;
  semester: 'First Semester' | 'Second Semester';
  summary: string;
  prerequisites: string;
  topics: string[];
}

export interface FAQItem {
  id: string;
  category: 'Admissions' | 'EduERP & Portal' | 'Fees & Remita' | 'M365 Email & ICT' | 'Transcripts & Verification' | 'Campus Life';
  question: string;
  answer: string;
}

export const FUATECH_IDENTITY = {
  fullName: 'Federal University of Agriculture and Technology',
  shortName: 'FUATech',
  location: 'Obio Akpa, Oruk Anam LGA, Akwa Ibom State, Nigeria',
  shortLocation: 'Obio Akpa, Akwa Ibom State',
  pmb: 'P.M.B. 1018, Obio Akpa, Akwa Ibom State, Nigeria',
  motto: 'Eco-innovation & Food Sustainability',
  secondaryMotto: 'Technology for Smart Agriculture',
  established: '2025',
  academicSession: '2026/2027',
  domain: 'fuatech.edu.ng',
  url: 'https://fuatech.edu.ng',
  studentEmailDomain: 'student.fuatech.edu.ng',
  primaryPhone: '+234 (0) 803 461 6195',
  vision:
    'To be one of the foremost universities in Africa promoting smart, innovation-led, and technology-driven agriculture, engineering, and agribusiness for sustainable development.',
  mission:
    'To advance agricultural and technological transformation through problem-solving teaching, cutting-edge research, and smart technology deployment — producing globally competitive graduates and sustainable solutions for food security and economic growth.',
  quote: {
    text: 'Learning is not attained by chance; it must be sought for with ardor and attended to with diligence.',
    author: 'Abigail Adams',
  },
};

export const OFFICIAL_EMAILS: OfficialEmailDesk[] = [
  {
    label: 'Office of the Vice-Chancellor',
    email: 'vc@fuatech.edu.ng',
    office: 'Senate Building, Floor 3, Obio Akpa',
    purpose: 'Executive correspondence, institutional partnerships, and policy directives.',
    category: 'Executive',
  },
  {
    label: 'Office of the Registrar',
    email: 'registrar@fuatech.edu.ng',
    office: 'Registry Wing, Senate Building',
    purpose: 'Statutory records, Governing Council & Senate secretariat, legal & official correspondence.',
    category: 'Executive',
  },
  {
    label: 'Office of the Bursar',
    email: 'bursar@fuatech.edu.ng',
    office: 'Bursary & Financial Management Complex',
    purpose: 'Treasury operations, Remita TSA reconciliation, tuition schedules, and vendor finance.',
    category: 'Finance & Support',
  },
  {
    label: 'University Librarian',
    email: 'librarian@fuatech.edu.ng',
    office: 'FUATech Central E-Library Commons',
    purpose: 'Academic repositories, research subscriptions, ISBN/citation services, and library access.',
    category: 'Academic & Library',
  },
  {
    label: 'General Contact Desk',
    email: 'contact@fuatech.edu.ng',
    office: 'Main Campus Reception & Protocol',
    purpose: 'Primary institutional contact point for public inquiries and official communication.',
    category: 'Governance & Media',
  },
  {
    label: 'General Enquiries',
    email: 'enquiries@fuatech.edu.ng',
    office: 'Information & Public Relations Unit',
    purpose: 'Prospective students, parents, visitors, and stakeholder enquiries.',
    category: 'Governance & Media',
  },
  {
    label: 'Information Desk',
    email: 'info@fuatech.edu.ng',
    office: 'Directorate of Information & Protocol',
    purpose: 'General university information, campus events, and public notices.',
    category: 'Governance & Media',
  },
  {
    label: 'Admissions Office',
    email: 'admissions@fuatech.edu.ng',
    office: 'Admissions & JAMB CAPS Unit, Registry',
    purpose: 'UTME, Direct Entry, Post-UTME screening, admission status, and clearance enquiries.',
    category: 'Registry & Admissions',
  },
  {
    label: 'Academic Transcripts Unit',
    email: 'transcript@fuatech.edu.ng',
    office: 'Exams, Records & Transcripts Division',
    purpose: 'Official academic transcripts, WES/ECE evaluation dispatch, and DHL tracking.',
    category: 'Registry & Admissions',
  },
  {
    label: 'Records & Credential Verification',
    email: 'verification@fuatech.edu.ng',
    office: 'Academic Affairs & Verification Registry',
    purpose: 'Employer, embassy, and institutional verification of certificates, results, and studentship.',
    category: 'Registry & Admissions',
  },
  {
    label: 'Directorate of ICT (DICT)',
    email: 'ict@fuatech.edu.ng',
    office: 'DICT Innovation & Data Centre',
    purpose: 'EduERP portal support, Microsoft 365 email activation, LMS access, and campus Wi-Fi.',
    category: 'Finance & Support',
  },
  {
    label: 'Technical Helpdesk',
    email: 'support@fuatech.edu.ng',
    office: 'DICT Service Desk',
    purpose: 'Password resets, MFA recovery, Remita payment sync, and student portal troubleshooting.',
    category: 'Finance & Support',
  },
  {
    label: 'E-Library Services',
    email: 'elibrary@fuatech.edu.ng',
    office: 'Digital Scholarship Commons',
    purpose: 'Remote proxy access, Turnitin screening, and database consultations.',
    category: 'Academic & Library',
  },
  {
    label: 'Research & Innovation Desk',
    email: 'research@fuatech.edu.ng',
    office: 'Directorate of Research & Innovation',
    purpose: 'Grant collaborations, TETFund NRF proposals, industry R&D, and research centres.',
    category: 'Academic & Library',
  },
  {
    label: 'Freedom of Information (FOI)',
    email: 'foi@fuatech.edu.ng',
    office: 'Registry Legal & Transparency Desk',
    purpose: 'Statutory disclosures under the Freedom of Information Act (2011).',
    category: 'Governance & Media',
  },
  {
    label: 'Anti-Corruption & Transparency (ACTU)',
    email: 'actu@fuatech.edu.ng',
    office: 'ICPC-Mandated ACTU Unit',
    purpose: 'Confidential whistle-blowing, ethics compliance, and integrity reporting.',
    category: 'Governance & Media',
  },
  {
    label: 'SERVICOM & Student Complaints',
    email: 'complaints@fuatech.edu.ng',
    office: 'Student Affairs & Ombudsman Desk',
    purpose: 'Student grievance resolution, academic appeals, and service delivery feedback.',
    category: 'Governance & Media',
  },
  {
    label: 'Media & Press Relations',
    email: 'media@fuatech.edu.ng',
    office: 'Directorate of Information, Protocol & PR',
    purpose: 'Press accreditations, official statements, bulletins, and broadcast inquiries.',
    category: 'Governance & Media',
  },
  {
    label: 'Student Affairs Division',
    email: 'studentaffairs@fuatech.edu.ng',
    office: 'Student Affairs Complex',
    purpose: 'Hostel accommodation, NYSC mobilization, student clubs, and welfare support.',
    category: 'Registry & Admissions',
  },
  {
    label: 'Sports & Recreation Unit',
    email: 'sports@fuatech.edu.ng',
    office: 'FUATech Sports Complex',
    purpose: 'Vice-Chancellor’s Cup, NUGA trials, varsity teams, and athletic facilities.',
    category: 'Governance & Media',
  },
];

export const PRINCIPAL_OFFICERS: PrincipalOfficer[] = [
  {
    id: 'vc',
    name: 'Prof. Joseph Essien',
    role: 'Vice-Chancellor',
    email: 'vc@fuatech.edu.ng',
    portrait: '/images/vc-essien-welcome.jpg',
    qualifications: 'Ph.D., FNSAE, MNIM',
    office: 'Office of the Vice-Chancellor, Senate Building, Obio Akpa',
    bio: 'Pioneer Vice-Chancellor of the Federal University of Agriculture and Technology (FUATech), Obio Akpa. A distinguished scholar and institutional architect driving problem-solving agricultural research, smart digital campus infrastructure, and globally competitive STEM training.',
    quote:
      'At FUATech, we fuse fertile tropical agricultural science with modern engineering, computing, and enterprise discipline to secure Africa’s food and technology future.',
  },
  {
    id: 'registrar',
    name: 'Barr. Mfonabasi Isaiah',
    role: 'Registrar & Secretary to Council',
    email: 'registrar@fuatech.edu.ng',
    portrait: '/images/registrar-isaiah.jpg',
    qualifications: 'LL.B., B.L., LL.M., MNIM',
    office: 'Office of the Registrar, Senate Building, Obio Akpa',
    bio: 'Chief Administrative Officer of the University and statutory Secretary to the Governing Council, Senate, Congregation, and Convocation. Oversees transparent JAMB CAPS admissions, academic records integrity, and digital registry modernization.',
    quote:
      'Every record issued by FUATech — from admission offer to Senate degree certificate — is governed by statutory precision and instant cryptographic verifiability.',
  },
  {
    id: 'librarian',
    name: 'Dr. Mboutidem Umoh, Esq.',
    role: 'University Librarian',
    email: 'librarian@fuatech.edu.ng',
    portrait: '/images/librarian-umoh.jpg',
    qualifications: 'Ph.D., LL.B., B.L., CLN',
    office: 'Central University Library & E-Knowledge Commons',
    bio: 'Leads FUATech’s hybrid physical and digital knowledge ecosystem, curating over 50,000 scholarly e-books, AGORA/Research4Life agricultural databases, institutional research repositories, and academic integrity tools.',
    quote:
      'A modern agricultural technology university thrives on open, verifiable scholarship — our E-Library puts global scientific literature in every student’s hands 24/7.',
  },
  {
    id: 'bursar',
    name: 'Ndinanakenkpo Akai',
    role: 'University Bursar',
    email: 'bursar@fuatech.edu.ng',
    portrait: '/images/bursar-akai.jpg',
    qualifications: 'B.Sc., MBA, FCA, FCTI',
    office: 'Bursary & Financial Management Directorate, Obio Akpa',
    bio: 'Chief Financial Officer of FUATech responsible for Federal Treasury Single Account (Remita TSA) governance, transparent fee reconciliation, capital budget execution, and automated EduERP treasury reporting.',
    quote:
      'Zero cash handling, automated TSA reconciliation, and transparent public financial stewardship define our treasury mandate at FUATech.',
  },
];

export const CORE_VALUES = [
  {
    title: 'SMART Innovation',
    description:
      'Driving creative solutions through smart, modern approaches to agricultural, industrial, and technological challenges.',
  },
  {
    title: 'Academic Excellence',
    description:
      'Commitment to world-class, NUC CCMAS-aligned teaching and groundbreaking research that advances practical knowledge.',
  },
  {
    title: 'Climate-Smart Sustainability',
    description:
      'Promoting eco-friendly practices, regenerative agriculture, and resilient environmental solutions for a greener future.',
  },
  {
    title: 'Ethical Leadership & Integrity',
    description:
      'Fostering transparent, accountable, and morally sound leadership across governance, finance, and scholarship.',
  },
  {
    title: 'Strategic Partnership',
    description:
      'Building strong collaborations with industry, federal agencies, international research institutes, and host communities.',
  },
  {
    title: 'Transformational Community Impact',
    description:
      'Creating measurable societal prosperity across Obio Akpa, Akwa Ibom State, Nigeria, and West Africa.',
  },
  {
    title: 'Agripreneurship',
    description:
      'Nurturing entrepreneurial ventures and scalable agro-industrial enterprise skills to drive economic growth and food security.',
  },
  {
    title: 'Distinctive Value Proposition',
    description:
      'Delivering hands-on field, workshop, and digital research experiences that set FUATech graduates apart globally.',
  },
];

function makeProg(
  facultyId: string,
  facultyCode: string,
  facultyName: string,
  degree: string,
  duration: string,
  utmeCutOff: number,
  tuitionEstimate: string,
  name: string,
  utmeSubjects: string[],
  overview: string,
  careerPaths: string[],
  coreModules: string[]
): ProgrammeItem {
  const slug = name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return {
    slug,
    name,
    degree,
    facultyId,
    facultyCode,
    facultyName,
    duration,
    utmeCutOff,
    utmeSubjects,
    olevelSummary: '5 O’Level credits including English Language, Mathematics, and three relevant science/subject credits in at most two sittings (WAEC/NECO/NABTEB).',
    tuitionEstimate,
    accreditation: 'NUC CCMAS Approved',
    overview,
    careerPaths,
    coreModules,
  };
}

export const ACADEMIC_FACULTIES: AcademicFaculty[] = [
  {
    id: 'fagr',
    code: 'FAGR',
    name: 'Faculty of Agriculture',
    shortName: 'Agriculture',
    degreeAward: 'B.Agric.',
    dean: 'Prof. Bassey A. Ekpenyong',
    deanTitle: 'Professor of Agronomy & Climate-Smart Crop Systems',
    deanEmail: 'dean.fagr@fuatech.edu.ng',
    officeEmail: 'agriculture@fuatech.edu.ng',
    location: 'Agriculture & Smart Farm Complex, Obio Akpa',
    established: '2025',
    utmeCutOff: 180,
    quota: 320,
    admittedCount: 296,
    tagline: 'Climate-Resilient Agronomy, Aquaculture & Smart Food Production',
    description:
      'Anchored in Obio Akpa’s fertile agricultural corridor, the Faculty of Agriculture pioneers precision crop production, soil-water engineering, hydroponics, fisheries, forestry, and modern livestock management.',
    facilities: [
      '25-Hectare Obio Akpa Teaching & Research Smart Farm',
      'Closed-Loop Aquaponics & Hydroponics Greenhouse',
      'Soil Fertility, Irrigation & Biochar Testing Laboratory',
      'Livestock Breeding & Pasture Research Station',
    ],
    flagshipProgramme: 'Crop Production & Protection',
    flagshipCourseCode: 'AGR 405',
    flagshipCourseTitle: 'Climate-Resilient Agroecology & Precision Crop Systems',
    demoMatricNo: 'FUAT2026AGR001',
    programmes: [
      makeProg('fagr', 'FAGR', 'Faculty of Agriculture', 'B.Agric.', '5 Years (UTME) / 4 Years (DE)', 180, '₦95,000 / session', 'Crop Production & Protection', ['Use of English', 'Chemistry', 'Biology/Agric Science', 'Physics/Mathematics'], 'Trains modern agronomists in climate-smart crop breeding, integrated pest management, and high-yield tropical crop production.', ['Precision Agronomist', 'Plant Protection Specialist', 'Seed Systems Manager', 'Agricultural Research Scientist'], ['AGR 101: Intro to Smart Agriculture', 'CPP 204: Tropical Crop Physiology', 'CPP 308: Integrated Pest Management', 'AGR 405: Climate-Resilient Agroecology']),
      makeProg('fagr', 'FAGR', 'Faculty of Agriculture', 'B.Agric.', '5 Years (UTME) / 4 Years (DE)', 180, '₦95,000 / session', 'Agribusiness', ['Use of English', 'Chemistry', 'Biology/Agric Science', 'Economics/Mathematics'], 'Integrates farm production science with commodity value chains, agro-enterprise financing, and export trade strategy.', ['Agribusiness Venture Founder', 'Commodity Value-Chain Analyst', 'Agro-Export Manager', 'Farm Operations Director'], ['AGB 102: Agribusiness Foundations', 'AGB 210: Commodity Markets', 'AGB 312: Agricultural Finance', 'AGB 501: Agro-Enterprise Venture Lab']),
      makeProg('fagr', 'FAGR', 'Faculty of Agriculture', 'B.Agric.', '5 Years (UTME) / 4 Years (DE)', 180, '₦95,000 / session', 'Agricultural Economics & Rural Development', ['Use of English', 'Chemistry', 'Biology/Agric Science', 'Economics/Mathematics'], 'Applies quantitative econometrics, policy analysis, and resource modeling to rural transformation and national food security.', ['Agricultural Economist', 'Food Policy Analyst', 'Development Bank Specialist', 'Rural Project Evaluator'], ['AEC 201: Microeconomic Theory for Agriculture', 'AEC 305: Agricultural Econometrics', 'AEC 402: Food Policy & Trade', 'AEC 504: Rural Development Planning']),
      makeProg('fagr', 'FAGR', 'Faculty of Agriculture', 'B.Agric.', '5 Years (UTME) / 4 Years (DE)', 180, '₦95,000 / session', 'Soil Science & Irrigation Management', ['Use of English', 'Chemistry', 'Biology/Agric Science', 'Physics/Mathematics'], 'Focuses on tropical soil chemistry, GIS land evaluation, regenerative biochar amendments, and precision drip irrigation.', ['Soil Scientist', 'Irrigation Systems Specialist', 'Land Reclamation Consultant', 'Carbon Soil Auditor'], ['SSI 202: Tropical Soil Pedology', 'SSI 306: Soil Chemistry & Fertility', 'SSI 401: Precision Irrigation Hydraulics', 'SSI 503: GIS Land Use Mapping']),
      makeProg('fagr', 'FAGR', 'Faculty of Agriculture', 'B.Agric.', '5 Years (UTME) / 4 Years (DE)', 180, '₦95,000 / session', 'Fisheries, Aquaculture & Hydroponics', ['Use of English', 'Chemistry', 'Biology/Agric Science', 'Physics/Mathematics'], 'Combines recirculating aquaculture systems (RAS), coastal fisheries conservation, and soilless hydroponic production.', ['Aquaculture Systems Engineer', 'Hydroponics Farm Director', 'Fisheries Resource Manager', 'Aquatic Nutritionist'], ['FAH 203: Fish Biology & Hatchery Tech', 'FAH 309: Recirculating Aquaculture Systems', 'FAH 404: Soilless Hydroponics Engineering', 'FAH 502: Aquatic Health & Biosecurity']),
      makeProg('fagr', 'FAGR', 'Faculty of Agriculture', 'B.Agric.', '5 Years (UTME) / 4 Years (DE)', 180, '₦95,000 / session', 'Agricultural Extension & Rural Development', ['Use of English', 'Chemistry', 'Biology/Agric Science', 'Economics/Geography'], 'Equips extension leaders with digital advisory tools, participatory innovation methods, and rural cooperative leadership.', ['Digital Extension Specialist', 'NGO Programme Lead', 'Rural Innovation Advisor', 'Agricultural Communicator'], ['AEX 201: Rural Sociology & Communication', 'AEX 304: Digital Farmer Advisory Systems', 'AEX 406: Extension Programme Design', 'AEX 501: Community Field Practicum']),
      makeProg('fagr', 'FAGR', 'Faculty of Agriculture', 'B.Agric.', '5 Years (UTME) / 4 Years (DE)', 180, '₦95,000 / session', 'Forest, Wildlife & Ecotourism', ['Use of English', 'Chemistry', 'Biology/Agric Science', 'Geography/Physics'], 'Advances tropical agroforestry, biodiversity conservation, carbon-credit forestry, and sustainable eco-tourism management.', ['Agroforestry Specialist', 'Conservation Biologist', 'Carbon Forestry Analyst', 'Ecotourism Manager'], ['FWE 202: Silviculture & Agroforestry', 'FWE 307: Wildlife Ecology & Conservation', 'FWE 405: Remote Sensing in Forestry', 'FWE 503: Ecotourism Planning']),
      makeProg('fagr', 'FAGR', 'Faculty of Agriculture', 'B.Agric.', '5 Years (UTME) / 4 Years (DE)', 180, '₦95,000 / session', 'Livestock Development & Environmental Resources', ['Use of English', 'Chemistry', 'Biology/Agric Science', 'Physics/Mathematics'], 'Develops modern animal genetics, climate-smart pasture systems, precision livestock nutrition, and zero-waste farm loops.', ['Animal Nutritionist', 'Livestock Production Manager', 'Breeding & Genetics Specialist', 'Feed Mill Technologist'], ['LDR 201: Animal Anatomy & Physiology', 'LDR 305: Precision Feed Formulation', 'LDR 402: Sustainable Livestock Systems', 'LDR 504: Dairy & Poultry Enterprise Management']),
    ],
  },
  {
    id: 'fohes',
    code: 'FOHES',
    name: 'Faculty of Occupational Health & Environmental Sustainability',
    shortName: 'Occupational Health & Env.',
    degreeAward: 'B.Sc.',
    dean: 'Prof. Imaobong S. Umoh',
    deanTitle: 'Professor of Environmental Toxicology & Occupational Health',
    deanEmail: 'dean.fohes@fuatech.edu.ng',
    officeEmail: 'fohes@fuatech.edu.ng',
    location: 'Environmental & Public Health Pavilion, Obio Akpa',
    established: '2025',
    utmeCutOff: 185,
    quota: 180,
    admittedCount: 162,
    tagline: 'Public Health, WASH, HSE Compliance & Ecological Stewardship',
    description:
      'Dedicated to safeguarding agricultural and industrial workforces, advancing community health, water-sanitation engineering, environmental remediation, and national security intelligence.',
    facilities: [
      'Environmental Toxicology & Air-Quality Monitoring Lab',
      'Water, Sanitation & Hygiene (WASH) Analytical Suite',
      'ISO 45001 Occupational Hygiene & Ergonomics Studio',
      'Public Health Epidemiology & GIS Data Lab',
    ],
    flagshipProgramme: 'Environmental Management & Toxicology',
    flagshipCourseCode: 'EHS 403',
    flagshipCourseTitle: 'Agro-Industrial Toxicology, HSE Auditing & Carbon Accounting',
    demoMatricNo: 'FUAT2026OHS001',
    programmes: [
      makeProg('fohes', 'FOHES', 'Faculty of Occupational Health & Environmental Sustainability', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 185, '₦105,000 / session', 'Community Health Sciences', ['Use of English', 'Biology', 'Chemistry', 'Physics'], 'Prepares community health practitioners to lead primary healthcare delivery, rural maternal wellness, and preventive disease interventions.', ['Community Health Officer', 'Rural Health Programme Coordinator', 'Health Systems Analyst', 'NGO Health Lead'], ['CHS 101: Foundations of Community Health', 'CHS 204: Epidemiology & Biostatistics', 'CHS 308: Maternal & Rural Healthcare', 'CHS 402: Community Health Field Posting']),
      makeProg('fohes', 'FOHES', 'Faculty of Occupational Health & Environmental Sustainability', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 185, '₦105,000 / session', 'Water, Sanitation & Hygiene (WASH)', ['Use of English', 'Biology', 'Chemistry', 'Physics/Mathematics'], 'Specializes in potable water quality engineering, rural sanitation infrastructure, wastewater treatment, and hygiene governance.', ['WASH Programme Engineer', 'Water Quality Analyst', 'UNICEF / WHO WASH Consultant', 'Municipal Sanitation Manager'], ['WSH 201: Water Quality Microbiology', 'WSH 305: Rural Water Supply & Treatment', 'WSH 310: Ecological Sanitation Design', 'WSH 404: WASH Policy & Project Monitoring']),
      makeProg('fohes', 'FOHES', 'Faculty of Occupational Health & Environmental Sustainability', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 185, '₦105,000 / session', 'Environmental Management & Toxicology', ['Use of English', 'Biology', 'Chemistry', 'Physics/Geography'], 'Equips graduates for Environmental Impact Assessments (EIA), agrochemical toxicology, NESREA compliance, and carbon accounting.', ['HSE & ESG Auditor', 'Environmental Toxicologist', 'EIA Lead Consultant', 'Carbon Accounting Specialist'], ['EMT 202: Environmental Chemistry', 'EMT 306: Agro-Industrial Toxicology', 'EHS 403: HSE Auditing & Carbon Accounting', 'EMT 408: Watershed Bioremediation']),
      makeProg('fohes', 'FOHES', 'Faculty of Occupational Health & Environmental Sustainability', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 190, '₦105,000 / session', 'Public Health', ['Use of English', 'Biology', 'Chemistry', 'Physics'], 'Trains public health leaders in disease surveillance, health informatics, occupational safety, and global health policy.', ['Public Health Epidemiologist', 'Disease Surveillance Officer', 'Health Policy Advisor', 'Occupational Health Specialist'], ['PBH 201: Principles of Epidemiology', 'PBH 303: Occupational Health & Safety', 'PBH 309: Health Informatics & Analytics', 'PBH 405: Global Health Systems']),
      makeProg('fohes', 'FOHES', 'Faculty of Occupational Health & Environmental Sustainability', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 185, '₦105,000 / session', 'Intelligence & Security Studies', ['Use of English', 'Government/History', 'Economics/Geography', 'Any Social Science/Science'], 'Focuses on food-supply security, critical infrastructure protection, cyber-intelligence, and strategic risk management.', ['Security & Risk Analyst', 'Food Security Intelligence Officer', 'Corporate Security Manager', 'Strategic Policy Researcher'], ['ISS 102: Fundamentals of Intelligence', 'ISS 206: Critical Infrastructure Protection', 'ISS 308: Biosecurity & Agro-Defence', 'ISS 404: Strategic Threat Assessment']),
    ],
  },
  {
    id: 'ffsn',
    code: 'FFSN',
    name: 'Faculty of Food Science & Nutrition',
    shortName: 'Food Science & Nutrition',
    degreeAward: 'B.Sc. / B.Agric.',
    dean: 'Prof. Ekaette U. Ibok',
    deanTitle: 'Professor of Food Bioprocessing & Nutritional Biochemistry',
    deanEmail: 'dean.ffsn@fuatech.edu.ng',
    officeEmail: 'foodscience@fuatech.edu.ng',
    location: 'Food Innovation & Pilot Processing Wing, Obio Akpa',
    established: '2025',
    utmeCutOff: 190,
    quota: 210,
    admittedCount: 192,
    tagline: 'Value Addition, Food Biosafety & Clinical Nutrition',
    description:
      'Transforms raw agricultural output into safe, fortified, export-ready food products through pilot processing plants, HACCP quality assurance, and human dietetics research.',
    facilities: [
      'Pilot Agro-Processing & Extrusion Plant',
      'HACCP / NAFDAC Food Safety & Mycotoxin Lab',
      'Sensory Evaluation & Nutritional Biochemistry Suite',
      'Cold-Chain Preservation & Packaging Studio',
    ],
    flagshipProgramme: 'Food Science & Technology',
    flagshipCourseCode: 'FST 401',
    flagshipCourseTitle: 'Industrial Food Bioprocessing, HACCP & Shelf-Life Engineering',
    demoMatricNo: 'FUAT2026FSN001',
    programmes: [
      makeProg('ffsn', 'FFSN', 'Faculty of Food Science & Nutrition', 'B.Sc.', '5 Years (UTME) / 4 Years (DE)', 190, '₦105,000 / session', 'Food Science & Technology', ['Use of English', 'Chemistry', 'Biology/Agric Science', 'Physics/Mathematics'], 'Covers food chemistry, thermal processing, industrial fermentation, packaging engineering, and product development.', ['Food Technologist', 'R&D Product Developer', 'Beverage & Dairy Plant Manager', 'Packaging Engineer'], ['FST 201: Food Chemistry & Analysis', 'FST 304: Food Microbiology', 'FST 401: Industrial Bioprocessing & HACCP', 'FST 502: New Food Product Design']),
      makeProg('ffsn', 'FFSN', 'Faculty of Food Science & Nutrition', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 185, '₦105,000 / session', 'Food Safety & Quality Control', ['Use of English', 'Chemistry', 'Biology', 'Physics/Mathematics'], 'Specializes in ISO 22000 auditing, NAFDAC/SON regulatory compliance, rapid pathogen diagnostics, and export food certification.', ['Quality Assurance Manager', 'ISO 22000 Lead Auditor', 'Regulatory Affairs Officer', 'Food Safety Inspector'], ['FSQ 203: Food Laws & Codex Standards', 'FSQ 306: Mycotoxin & Pathogen Diagnostics', 'FSQ 402: ISO 22000 & HACCP Auditing', 'FSQ 407: Export Traceability Systems']),
      makeProg('ffsn', 'FFSN', 'Faculty of Food Science & Nutrition', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 190, '₦105,000 / session', 'Human Nutrition & Dietetics', ['Use of English', 'Chemistry', 'Biology', 'Physics'], 'Bridges nutritional biochemistry, clinical dietetics, therapeutic meal planning, and community micronutrient fortification.', ['Registered Dietitian', 'Clinical Nutritionist', 'Public Health Nutrition Specialist', 'Nutraceutical Formulator'], ['HND 202: Nutritional Biochemistry', 'HND 305: Clinical & Therapeutic Dietetics', 'HND 310: Maternal & Child Nutrition', 'HND 406: Hospital Dietetics Practicum']),
      makeProg('ffsn', 'FFSN', 'Faculty of Food Science & Nutrition', 'B.Agric.', '5 Years (UTME) / 4 Years (DE)', 185, '₦100,000 / session', 'Agro-Processing, Preservation & Value Addition', ['Use of English', 'Chemistry', 'Biology/Agric Science', 'Physics/Mathematics'], 'Dedicated to eliminating post-harvest losses in cassava, oil palm, fruits, and grains via solar drying, cold chains, and value-added processing.', ['Agro-Processing Plant Lead', 'Post-Harvest Specialist', 'Value-Chain Innovation Manager', 'Food Export Entrepreneur'], ['APV 204: Post-Harvest Physiology', 'APV 307: Solar Drying & Cold-Chain Tech', 'APV 403: Tropical Tuber & Oil-Palm Processing', 'APV 501: Pilot Plant Operations']),
    ],
  },
  {
    id: 'feng',
    code: 'FENG',
    name: 'Faculty of Engineering & Technology',
    shortName: 'Engineering & Technology',
    degreeAward: 'B.Eng.',
    dean: 'Prof. Engr. Iniobong E. Ukpong, FNSE',
    deanTitle: 'Professor of Agricultural & Mechatronics Engineering',
    deanEmail: 'dean.feng@fuatech.edu.ng',
    officeEmail: 'engineering@fuatech.edu.ng',
    location: 'Engineering Workshops & Robotics Complex, Obio Akpa',
    established: '2025',
    utmeCutOff: 210,
    quota: 260,
    admittedCount: 242,
    tagline: 'COREN-Aligned Smart Mechanization, Energy & Civil Infrastructure',
    description:
      'Designs solar-powered irrigation networks, autonomous farm machinery, electrical grids, sustainable wood composites, energy systems, and resilient civil infrastructure.',
    facilities: [
      'Smart Mechanization & Hydraulics Workshop',
      'CAD/CAM Solid Modeling & CNC Fabrication Studio',
      'Power Systems, Solar Microgrid & Electronics Lab',
      'Materials Strength, Concrete & Wood Technology Lab',
    ],
    flagshipProgramme: 'Agricultural Engineering & Technology',
    flagshipCourseCode: 'ABE 402',
    flagshipCourseTitle: 'Precision Irrigation, Mechatronics & Smart Farm Machinery',
    demoMatricNo: 'FUAT2026ENG001',
    programmes: [
      makeProg('feng', 'FENG', 'Faculty of Engineering & Technology', 'B.Eng.', '5 Years (UTME) / 4 Years (DE)', 200, '₦120,000 / session', 'Agricultural Engineering & Technology', ['Use of English', 'Mathematics', 'Physics', 'Chemistry'], 'Integrates farm power, soil-water hydraulics, post-harvest machinery, and precision mechatronics for mechanized agriculture.', ['Agricultural & Bioresources Engineer', 'Irrigation Project Engineer', 'Smart Machinery Designer', 'Agro-Industrial Plant Engineer'], ['ABE 202: Farm Power & Machinery', 'ABE 306: Soil & Water Conservation Engineering', 'ABE 402: Precision Irrigation & Mechatronics', 'ABE 504: Post-Harvest Process Engineering']),
      makeProg('feng', 'FENG', 'Faculty of Engineering & Technology', 'B.Eng.', '5 Years (UTME) / 4 Years (DE)', 210, '₦120,000 / session', 'Mechanical Engineering', ['Use of English', 'Mathematics', 'Physics', 'Chemistry'], 'Covers thermodynamics, fluid mechanics, robotics, CAD/CAM manufacturing, and renewable thermal energy systems.', ['Mechanical Design Engineer', 'Energy Systems Engineer', 'Manufacturing & CNC Lead', 'Robotics & Automation Engineer'], ['MEE 201: Engineering Thermodynamics', 'MEE 305: Mechanics of Machines', 'MEE 403: CAD/CAM & Manufacturing', 'MEE 502: Renewable Thermal Systems']),
      makeProg('feng', 'FENG', 'Faculty of Engineering & Technology', 'B.Eng.', '5 Years (UTME) / 4 Years (DE)', 210, '₦120,000 / session', 'Electrical & Electronics Engineering', ['Use of English', 'Mathematics', 'Physics', 'Chemistry'], 'Focuses on solar microgrids, power electronics, embedded IoT instrumentation, and industrial control systems.', ['Power Systems Engineer', 'Embedded IoT Hardware Engineer', 'Solar Microgrid Architect', 'Control Systems Engineer'], ['EEE 203: Circuit Theory & Electronics', 'EEE 307: Power Systems & Solar Microgrids', 'EEE 404: Microprocessors & Embedded Systems', 'EEE 501: Industrial Automation & PLC']),
      makeProg('feng', 'FENG', 'Faculty of Engineering & Technology', 'B.Eng.', '5 Years (UTME) / 4 Years (DE)', 210, '₦125,000 / session', 'Petroleum & Gas Engineering', ['Use of English', 'Mathematics', 'Physics', 'Chemistry'], 'Combines reservoir engineering, natural gas processing, clean energy transition, and petrochemical safety systems.', ['Reservoir Engineer', 'Gas Processing Engineer', 'Energy Transition Specialist', 'Production Operations Engineer'], ['PGE 202: Petroleum Geology & Fluid Properties', 'PGE 306: Drilling & Well Engineering', 'PGE 405: Natural Gas Utilization & Biofuels', 'PGE 503: Reservoir Simulation']),
      makeProg('feng', 'FENG', 'Faculty of Engineering & Technology', 'B.Eng.', '5 Years (UTME) / 4 Years (DE)', 195, '₦115,000 / session', 'Wood Technology', ['Use of English', 'Mathematics', 'Physics', 'Chemistry'], 'Pioneers sustainable timber engineering, biomass composites, eco-construction panels, and forest-product value chains.', ['Timber & Composite Engineer', 'Biomass Materials Specialist', 'Sustainable Construction Designer', 'Wood Processing Plant Manager'], ['WTE 201: Wood Anatomy & Mechanics', 'WTE 304: Engineered Wood Composites', 'WTE 402: Timber Structures & Preservation', 'WTE 501: Biomass-to-Materials Innovation']),
      makeProg('feng', 'FENG', 'Faculty of Engineering & Technology', 'B.Eng.', '5 Years (UTME) / 4 Years (DE)', 210, '₦120,000 / session', 'Civil Engineering', ['Use of English', 'Mathematics', 'Physics', 'Chemistry'], 'Trains structural, geotechnical, transportation, and water-resources engineers for resilient rural and urban infrastructure.', ['Structural Engineer', 'Water Resources Engineer', 'Highway & Rural Access Engineer', 'Geotechnical Consultant'], ['CVE 202: Strength of Materials', 'CVE 305: Reinforced Concrete Design', 'CVE 403: Hydrology & Rural Road Systems', 'CVE 502: Sustainable Infrastructure Engineering']),
    ],
  },
  {
    id: 'fcmp',
    code: 'FCMP',
    name: 'Faculty of Computing Technology',
    shortName: 'Computing Technology',
    degreeAward: 'B.Sc.',
    dean: 'Prof. Nsikak O. Akpan, FNCS',
    deanTitle: 'Professor of Computer Science & Digital Agri-Systems',
    deanEmail: 'dean.fcmp@fuatech.edu.ng',
    officeEmail: 'computing@fuatech.edu.ng',
    location: 'Digital Transformation & AI Hub, Obio Akpa',
    established: '2025',
    utmeCutOff: 215,
    quota: 280,
    admittedCount: 265,
    tagline: 'AI, Software Engineering, Cybersecurity & Digital Agri-Systems',
    description:
      'Builds next-generation software architects, cybersecurity defenders, AI researchers, and enterprise systems engineers powering Nigeria’s digital economy and precision agriculture.',
    facilities: [
      'AI, GPU Computing & Computer Vision Lab',
      'Cybersecurity Operations & Digital Forensics Range',
      'Cloud-Native Software Engineering Studio',
      'Agri-IoT Telemetry & LoRaWAN Prototyping Bench',
    ],
    flagshipProgramme: 'Computer Science',
    flagshipCourseCode: 'CSC 404',
    flagshipCourseTitle: 'Applied Machine Learning, IoT Telemetry & Digital Twins',
    demoMatricNo: 'FUAT2026CDT001',
    programmes: [
      makeProg('fcmp', 'FCMP', 'Faculty of Computing Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 220, '₦125,000 / session', 'Computer Science', ['Use of English', 'Mathematics', 'Physics', 'Chemistry/Biology/Economics'], 'Deep foundation in algorithms, artificial intelligence, distributed cloud systems, and edge computer vision for agritech.', ['Software Engineer', 'Machine Learning Engineer', 'Cloud Solutions Architect', 'AI Research Scientist'], ['CSC 101: Computer Science Fundamentals', 'CSC 204: Data Structures & Algorithms', 'CSC 308: Distributed Systems & Cloud', 'CSC 404: Applied ML & IoT Digital Twins']),
      makeProg('fcmp', 'FCMP', 'Faculty of Computing Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 205, '₦120,000 / session', 'Information Systems', ['Use of English', 'Mathematics', 'Physics/Economics', 'Any Science/Commercial Subject'], 'Bridges enterprise ERP systems, business intelligence, database architecture, and digital governance transformation.', ['Enterprise ERP Architect', 'Business Intelligence Analyst', 'IT Governance Lead', 'Database Administrator'], ['IFS 201: Enterprise Information Systems', 'IFS 304: Database Management & SQL', 'IFS 310: Data Analytics & BI Dashboards', 'IFS 405: Digital Transformation Strategy']),
      makeProg('fcmp', 'FCMP', 'Faculty of Computing Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 215, '₦125,000 / session', 'Software Engineering', ['Use of English', 'Mathematics', 'Physics', 'Chemistry/Economics'], 'Focuses on full-stack engineering, DevSecOps, scalable microservices, mobile engineering, and software quality assurance.', ['Full-Stack Software Engineer', 'DevSecOps Architect', 'Mobile Systems Developer', 'Technical Product Lead'], ['SEN 202: Object-Oriented Architecture', 'SEN 305: Web & Mobile Engineering', 'SEN 311: Software Testing & DevOps', 'SEN 406: Enterprise Software Capstone']),
      makeProg('fcmp', 'FCMP', 'Faculty of Computing Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 215, '₦125,000 / session', 'Cybersecurity', ['Use of English', 'Mathematics', 'Physics', 'Chemistry/Economics'], 'Trains ethical hackers, SOC analysts, cryptography engineers, and national critical-infrastructure cyber defenders.', ['Cybersecurity Analyst', 'Penetration Tester', 'Cloud Security Architect', 'Digital Forensics Investigator'], ['CYB 201: Network Security & Cryptography', 'CYB 304: Ethical Hacking & Defense', 'CYB 309: Digital Forensics & Incident Response', 'CYB 402: Zero-Trust Cloud Security']),
    ],
  },
  {
    id: 'famt',
    code: 'FAMT',
    name: 'Faculty of Agribusiness & Management Technology',
    shortName: 'Agribusiness & Management',
    degreeAward: 'B.Sc.',
    dean: 'Prof. Kufre D. Essien',
    deanTitle: 'Professor of Agribusiness Finance & Management Technology',
    deanEmail: 'dean.famt@fuatech.edu.ng',
    officeEmail: 'management@fuatech.edu.ng',
    location: 'Enterprise & Management Technology Complex, Obio Akpa',
    established: '2025',
    utmeCutOff: 190,
    quota: 280,
    admittedCount: 254,
    tagline: 'Tech-Driven Finance, Supply Chains & Public Sector Innovation',
    description:
      'Cultivates analytical agribusiness executives, chartered accountants, economists, procurement strategists, and tech-enabled public administrators.',
    facilities: [
      'Commodity Exchange & Financial Analytics Lab',
      'Supply-Chain & Logistics Simulation Studio',
      'Agripreneurship Venture Incubator & Tech Hub',
      'Executive Case-Study Seminar Suites',
    ],
    flagshipProgramme: 'Agribusiness Management',
    flagshipCourseCode: 'MGT 406',
    flagshipCourseTitle: 'Agricultural Value-Chain Analytics & Tech Venture Governance',
    demoMatricNo: 'FUAT2026MGT001',
    programmes: [
      makeProg('famt', 'FAMT', 'Faculty of Agribusiness & Management Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 190, '₦100,000 / session', 'Agribusiness Management', ['Use of English', 'Mathematics', 'Economics', 'Any Science/Commercial Subject'], 'Prepares managers to lead commercial farms, food processing enterprises, and agricultural commodity platforms.', ['Agribusiness Manager', 'Commercial Farm Executive', 'Agritech Founder', 'Commodity Operations Lead'], ['ABM 201: Agribusiness Operations', 'ABM 304: Agricultural Marketing & Exports', 'MGT 406: Value-Chain Analytics & Governance', 'ABM 409: Venture Scaling Capstone']),
      makeProg('famt', 'FAMT', 'Faculty of Agribusiness & Management Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 195, '₦100,000 / session', 'Economics', ['Use of English', 'Mathematics', 'Economics', 'Government/Geography/Commerce'], 'Combines quantitative economic theory, econometrics, development finance, and resource policy analysis.', ['Macroeconomist', 'Financial Policy Analyst', 'Central Bank / DFI Economist', 'Data & Economic Consultant'], ['ECO 201: Intermediate Microeconomics', 'ECO 304: Applied Econometrics', 'ECO 309: Monetary & Development Economics', 'ECO 405: Quantitative Policy Modeling']),
      makeProg('famt', 'FAMT', 'Faculty of Agribusiness & Management Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 185, '₦98,000 / session', 'Public Administration', ['Use of English', 'Government', 'Economics', 'Mathematics/CRS/History'], 'Develops digital e-governance leaders, public policy analysts, and transparent institutional administrators.', ['Public Policy Director', 'E-Governance Specialist', 'Civil Service Administrator', 'Development Programme Officer'], ['PAD 202: Public Sector Governance', 'PAD 305: Digital E-Government Systems', 'PAD 311: Public Budgeting & Procurement', 'PAD 404: Policy Implementation Analysis']),
      makeProg('famt', 'FAMT', 'Faculty of Agribusiness & Management Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 185, '₦98,000 / session', 'Cooperative & Rural Finance', ['Use of English', 'Mathematics', 'Economics', 'Commerce/Accounting'], 'Specializes in agricultural credit cooperatives, microfinance technology, rural banking, and financial inclusion.', ['Rural Finance Specialist', 'Cooperative Development Manager', 'Agri-FinTech Product Lead', 'Microfinance Credit Analyst'], ['CRF 201: Cooperative Law & Governance', 'CRF 303: Agricultural Credit & Insurance', 'CRF 308: Rural FinTech & Inclusion', 'CRF 402: Cooperative Enterprise Audit']),
      makeProg('famt', 'FAMT', 'Faculty of Agribusiness & Management Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 200, '₦105,000 / session', 'Accounting', ['Use of English', 'Mathematics', 'Economics', 'Accounting/Commerce'], 'ICAN/ACCA-aligned financial accounting, forensic auditing, IFRS reporting, and enterprise ERP financial systems.', ['Chartered Accountant', 'Forensic Auditor', 'Corporate Treasury Controller', 'Tax & IFRS Advisor'], ['ACC 201: Financial Accounting & IFRS', 'ACC 305: Cost & Management Accounting', 'ACC 310: Auditing & Forensic Systems', 'ACC 404: ERP Accounting & Taxation']),
      makeProg('famt', 'FAMT', 'Faculty of Agribusiness & Management Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 190, '₦100,000 / session', 'Business Management', ['Use of English', 'Mathematics', 'Economics', 'Commerce/Government'], 'Equips leaders in strategic management, human capital analytics, corporate innovation, and organizational growth.', ['Management Consultant', 'Operations Director', 'Corporate Strategy Lead', 'Entrepreneurial Executive'], ['BMT 202: Principles of Management', 'BMT 304: Strategic Management & Innovation', 'BMT 309: Human Capital Analytics', 'BMT 406: Corporate Governance']),
      makeProg('famt', 'FAMT', 'Faculty of Agribusiness & Management Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 190, '₦100,000 / session', 'Procurement & Supply Chain Management', ['Use of English', 'Mathematics', 'Economics', 'Commerce/Geography'], 'Focuses on BPP public procurement compliance, cold-chain agro-logistics, inventory analytics, and global sourcing.', ['Supply Chain Director', 'BPP Procurement Officer', 'Cold-Chain Logistics Manager', 'Global Sourcing Strategist'], ['PSM 201: Procurement Law & BPP Framework', 'PSM 305: Agro-Logistics & Cold Chains', 'PSM 310: Inventory & ERP Supply Analytics', 'PSM 403: Global Trade & Sourcing']),
    ],
  },
  {
    id: 'fast',
    code: 'FAST',
    name: 'Faculty of Applied Science & Technology',
    shortName: 'Applied Science & Tech',
    degreeAward: 'B.Sc.',
    dean: 'Prof. Okon E. Udoh',
    deanTitle: 'Professor of Applied Biotechnology & Molecular Science',
    deanEmail: 'dean.fast@fuatech.edu.ng',
    officeEmail: 'appliedsciences@fuatech.edu.ng',
    location: 'Applied Sciences & Genomics Pavilion, Obio Akpa',
    established: '2025',
    utmeCutOff: 190,
    quota: 240,
    admittedCount: 218,
    tagline: 'Biotechnology, Genomics, Industrial Chemistry & Applied Analytics',
    description:
      'Provides the core scientific engine of FUATech — uniting molecular biotechnology, industrial chemistry, applied microbiology, biochemistry, renewable physics, and statistical modeling.',
    facilities: [
      'Molecular Genomics, PCR & Tissue Culture Wet Lab',
      'Industrial Chemistry & Bio-Materials Instrumentation Lab',
      'Applied Microbiology & Fermentation Bioreactor Suite',
      'Applied Physics, Solar Metrology & Statistics Lab',
    ],
    flagshipProgramme: 'Biotechnology & Molecular Food Science',
    flagshipCourseCode: 'BTC 401',
    flagshipCourseTitle: 'Applied Agricultural Biotechnology & Food Bioprocessing',
    demoMatricNo: 'FUAT2026AST001',
    programmes: [
      makeProg('fast', 'FAST', 'Faculty of Applied Science & Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 195, '₦115,000 / session', 'Biotechnology & Molecular Food Science', ['Use of English', 'Biology', 'Chemistry', 'Physics/Mathematics'], 'Pioneers plant tissue culture, genomic crop resilience, microbial fermentation, and bio-industrial diagnostics.', ['Biotechnology Researcher', 'Tissue Culture Lab Manager', 'Bioprocess Scientist', 'Genomics Analyst'], ['BTC 201: Cell & Molecular Biology', 'BTC 305: Plant Tissue Culture & Genetics', 'BTC 401: Applied Biotechnology & Bioprocessing', 'BTC 408: Bioinformatics & PCR Diagnostics']),
      makeProg('fast', 'FAST', 'Faculty of Applied Science & Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 190, '₦110,000 / session', 'Industrial Chemistry', ['Use of English', 'Chemistry', 'Mathematics', 'Physics/Biology'], 'Develops bio-polymers, agro-chemical formulations, natural product extraction, and clean industrial catalysis.', ['Industrial Chemist', 'Quality Control Chemist', 'Bio-Materials Scientist', 'Formulation Specialist'], ['ICH 202: Organic & Analytical Chemistry', 'ICH 304: Polymer & Bio-Materials Science', 'ICH 310: Spectroscopic Instrumentation', 'ICH 403: Green Industrial Processes']),
      makeProg('fast', 'FAST', 'Faculty of Applied Science & Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 190, '₦110,000 / session', 'Applied Microbiology', ['Use of English', 'Biology', 'Chemistry', 'Physics'], 'Focuses on bio-fertilizers, industrial fermentation, food microbiology, and environmental bioremediation.', ['Industrial Microbiologist', 'Bio-Fertilizer Scientist', 'Quality Lab Director', 'Bioremediation Specialist'], ['MCB 201: Microbial Physiology', 'MCB 305: Soil & Agricultural Microbiology', 'MCB 309: Industrial Fermentation', 'MCB 404: Diagnostic Microbiology']),
      makeProg('fast', 'FAST', 'Faculty of Applied Science & Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 190, '₦110,000 / session', 'Biochemistry', ['Use of English', 'Biology', 'Chemistry', 'Physics'], 'Explores enzymology, plant secondary metabolites, metabolic biochemistry, and nutritional molecular science.', ['Biochemist', 'Clinical Lab Scientist', 'Pharmaceutical Researcher', 'Enzyme Technologist'], ['BCH 202: Biomolecules & Enzymology', 'BCH 304: Plant & Nutritional Biochemistry', 'BCH 308: Molecular Genetics', 'BCH 403: Industrial Enzymology']),
      makeProg('fast', 'FAST', 'Faculty of Applied Science & Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 185, '₦110,000 / session', 'Applied Physics & Renewable Energy', ['Use of English', 'Physics', 'Mathematics', 'Chemistry'], 'Covers solar photovoltaics, sensor instrumentation, agro-meteorology, and rural off-grid renewable power.', ['Renewable Energy Physicist', 'Solar Instrumentation Specialist', 'Agro-Meteorologist', 'Sensors & Optics Engineer'], ['PHY 203: Electromagnetism & Optics', 'PHY 306: Photovoltaic & Solar Physics', 'PHY 311: Sensor Instrumentation', 'PHY 404: Energy Storage Systems']),
      makeProg('fast', 'FAST', 'Faculty of Applied Science & Technology', 'B.Sc.', '4 Years (UTME) / 3 Years (DE)', 185, '₦105,000 / session', 'Mathematics & Applied Statistics', ['Use of English', 'Mathematics', 'Physics/Economics', 'Chemistry/Geography'], 'Applies biostatistics, agricultural yield modeling, stochastic analytics, and computational mathematics.', ['Biostatistician', 'Data Scientist', 'Quantitative Risk Analyst', 'Agricultural Yield Modeler'], ['MTH 201: Linear Algebra & Real Analysis', 'STA 304: Experimental Design & Biostatistics', 'STA 309: Time-Series & Yield Forecasting', 'MTH 405: Computational Optimization']),
    ],
  },
];

export const ALL_PROGRAMMES: ProgrammeItem[] = ACADEMIC_FACULTIES.flatMap((f) => f.programmes);

export const DIRECTORATES: DirectorateInfo[] = [
  {
    slug: 'dict',
    acronym: 'DICT',
    name: 'Directorate of Information & Communications Technology',
    director: 'Engr. Dr. Anietie O. Udoh, FNCS',
    directorTitle: 'Director of ICT & Digital Campus Infrastructure',
    email: 'ict@fuatech.edu.ng',
    phone: '+234 (0) 803 461 6195 (Ext. 201)',
    location: 'DICT Data Centre & Innovation Complex, Obio Akpa',
    mandate: 'Architecting FUATech’s sovereign EduERP, Microsoft 365 cloud identity, campus fiber backbone, Hybrid LMS, and cybersecurity defense.',
    description:
      'The Directorate of Information & Communications Technology (DICT) serves as the digital nervous system of FUATech. It powers the Enterprise EduERP, JAMB CAPS admissions pipeline, Microsoft 365 institutional email (@fuatech.edu.ng & @student.fuatech.edu.ng), CBT testing centres, and high-availability campus Wi-Fi.',
    services: [
      { title: 'Enterprise EduERP & Portal Operations', detail: '24/7 administration of student records, Form 01 course registration, Remita TSA payment sync, and RBAC staff workflows.' },
      { title: 'Microsoft 365 Identity & Cloud Email', detail: 'Provisioning of verified @fuatech.edu.ng staff accounts and @student.fuatech.edu.ng student mailboxes with 1 TB OneDrive.' },
      { title: 'Hybrid LMS & CBT Examination Infrastructure', detail: 'Management of interactive online classrooms, Obio-AI study assistants, and biometric CBT examination halls.' },
      { title: 'Cybersecurity & Zero-Trust Network Defense', detail: 'Campus-wide fiber optic connectivity, firewall hardening, SHA-256 credential verification, and NDPA data protection.' },
    ],
    units: ['Software & EduERP Engineering Unit', 'Network, Fiber & Cloud Systems Unit', 'Cybersecurity & Compliance Unit', 'Digital Learning & CBT Operations Unit', 'ICT Helpdesk & User Support Unit'],
    quickLinks: [
      { label: 'Launch M365 Email Portal', to: '/m365' },
      { label: 'Open EduERP Portal', to: '/student-portal' },
      { label: 'Launch Hybrid LMS', to: '/e-learning' },
    ],
  },
  {
    slug: 'sad',
    acronym: 'SAD',
    name: 'Student Affairs Division',
    director: 'Dr. (Mrs.) Idara E. Akpan',
    directorTitle: 'Dean of Student Affairs',
    email: 'studentaffairs@fuatech.edu.ng',
    phone: '+234 (0) 803 461 6195 (Ext. 204)',
    location: 'Student Affairs & Welfare Complex, Obio Akpa',
    mandate: 'Championing student welfare, hall accommodation, counseling, career readiness, student governance, and NYSC mobilization.',
    description:
      'The Student Affairs Division (SAD) ensures every FUATech student enjoys a safe, inclusive, and enriching campus life in Obio Akpa — from digital hostel allocation and orientation to SERVICOM grievance mediation and graduate NYSC deployment.',
    services: [
      { title: 'Campus Halls & Digital Bed Allocation', detail: 'Transparent automated room allocation via EduERP across all male and female residence halls.' },
      { title: 'Guidance, Counseling & Wellness', detail: 'Confidential academic advising, mental wellness support, and anti-substance abuse advocacy.' },
      { title: 'Student Clubs, Societies & Leadership', detail: 'Chartering of faculty associations, Agri-Tech Innovation Club, robotics teams, and student union governance.' },
      { title: 'NYSC Mobilization & Career Services', detail: 'Seamless Senate-list synchronization with NYSC, SIWES placement support, and employer career fairs.' },
    ],
    units: ['Accommodation & Halls Unit', 'Counseling & Career Centre', 'NYSC & Graduate Mobilization Unit', 'Student Organizations & Welfare Unit', 'SERVICOM & Ombudsman Desk'],
    quickLinks: [
      { label: 'Lodge Complaint / SERVICOM', to: '/complaints' },
      { label: 'Explore Campus Sports', to: '/sports' },
      { label: 'Student Portal & Hostel', to: '/student-portal' },
    ],
  },
  {
    slug: 'dap',
    acronym: 'DAP',
    name: 'Directorate of Academic Planning',
    director: 'Prof. Uwem B. Ekpo',
    directorTitle: 'Director of Academic Planning & Quality Assurance',
    email: 'dap@fuatech.edu.ng',
    phone: '+234 (0) 803 461 6195 (Ext. 208)',
    location: 'Academic Planning Suite, Senate Building Floor 2',
    mandate: 'Safeguarding NUC CCMAS curriculum compliance, resource verification, institutional data analytics, and global university rankings.',
    description:
      'The Directorate of Academic Planning (DAP) coordinates strategic academic growth, NUC programme accreditation, carrying-capacity allocation, staff-to-student ratios, and the statutory Senate Academic Calendar.',
    services: [
      { title: 'NUC Accreditation & CCMAS Alignment', detail: 'Continuous curriculum benchmarking across all 7 Faculties and 40 undergraduate degree programmes.' },
      { title: 'Senate Academic Calendar Coordination', detail: 'Drafting, publishing, and monitoring compliance with the official sessional academic timetable.' },
      { title: 'Institutional Data & FTIGTP Reporting', detail: 'Compiling verified enrollment census, Ph.D. faculty ratios, and Federal Ministry of Education transparency metrics.' },
      { title: 'Quality Assurance & Teaching Audits', detail: 'Semester course evaluations, external examiner moderation, and lecturer capacity development.' },
    ],
    units: ['Accreditation & Curriculum Unit', 'Institutional Research & Data Analytics Unit', 'Quality Assurance & Audit Unit', 'Rankings & Strategic Planning Unit'],
    quickLinks: [
      { label: 'Senate Academic Calendar', to: '/academic-calendar' },
      { label: 'Transparency Dashboard', to: '/transparency' },
      { label: 'Explore All 40 Programmes', to: '/programmes' },
    ],
  },
  {
    slug: 'dow',
    acronym: 'DOW',
    name: 'Directorate of Works & Physical Services',
    director: 'Engr. Edidiong P. Etim, MNSE',
    directorTitle: 'Director of Works & Campus Utilities',
    email: 'works@fuatech.edu.ng',
    phone: '+234 (0) 803 461 6195 (Ext. 212)',
    location: 'Works & Engineering Maintenance Yard, Obio Akpa',
    mandate: 'Maintaining sustainable campus power, solar microgrids, potable water supply, internal roads, and laboratory facilities.',
    description:
      'The Directorate of Works (DOW) oversees daily facility operations, preventive maintenance, solar hybrid electricity distribution, borehole water reticulation, and campus green landscaping across FUATech.',
    services: [
      { title: 'Hybrid Solar & Campus Power Operations', detail: 'Uninterrupted power delivery to laboratories, smart greenhouses, lecture theatres, and student hostels.' },
      { title: 'Water Reticulation & Environmental Sanitation', detail: 'Potable campus water treatment, stormwater drainage, and zero-waste eco-campus upkeep.' },
      { title: 'Facility & Laboratory Maintenance', detail: 'Rapid preventive engineering maintenance for workshops, cold rooms, and academic buildings.' },
      { title: 'Campus Fleet & Transport Logistics', detail: 'Operation of student field-trip buses, smart-farm tractors, and official university fleet.' },
    ],
    units: ['Electrical & Solar Power Unit', 'Civil & Building Maintenance Unit', 'Water & Plumbing Services Unit', 'Mechanical & Fleet Operations Unit'],
  },
  {
    slug: 'dpp',
    acronym: 'DPP',
    name: 'Directorate of Physical Planning',
    director: 'Arc. Inemesit O. Bassey, FNIA',
    directorTitle: 'Director of Physical Planning & Campus Masterplan',
    email: 'dpp@fuatech.edu.ng',
    phone: '+234 (0) 803 461 6195 (Ext. 215)',
    location: 'Physical Planning & Capital Projects Office, Obio Akpa',
    mandate: 'Executing FUATech’s eco-smart campus masterplan, TETFund capital projects, green architecture, and BPP-compliant construction.',
    description:
      'The Directorate of Physical Planning (DPP) translates FUATech’s academic vision into climate-responsive architecture, overseeing the Obio Akpa campus masterplan, TETFund intervention projects, and smart research park expansion.',
    services: [
      { title: 'Eco-Campus Masterplan Stewardship', detail: 'Spatial zoning of academic faculties, 25-hectare research farms, innovation hubs, and residential quarters.' },
      { title: 'TETFund & Federal Capital Project Supervision', detail: 'End-to-end architectural design, quantity surveying, and quality control for capital infrastructure.' },
      { title: 'Green Building & Sustainability Standards', detail: 'Passive tropical ventilation, rainwater harvesting, and solar-ready roof designs on all new structures.' },
      { title: 'BPP Procurement Technical Evaluation', detail: 'Transparent tender documentation and engineering valuation in line with the Public Procurement Act.' },
    ],
    units: ['Architectural Design & Masterplan Unit', 'Quantity Surveying & Costing Unit', 'Structural & Civil Supervision Unit', 'Capital Projects Monitoring Unit'],
  },
  {
    slug: 'gst',
    acronym: 'GST',
    name: 'Directorate of General Studies',
    director: 'Prof. (Mrs.) Eno-Obong U. Akpan',
    directorTitle: 'Director of General Studies & Entrepreneurship',
    email: 'gst@fuatech.edu.ng',
    phone: '+234 (0) 803 461 6195 (Ext. 219)',
    location: 'General Studies & CBT Lecture Pavilion, Obio Akpa',
    mandate: 'Delivering NUC CCMAS foundational courses in communication, Nigerian heritage, logic, digital literacy, and agripreneurship.',
    description:
      'The Directorate of General Studies (GST) equips every FUATech undergraduate across all seven faculties with interdisciplinary communication skills, ethical civic consciousness, and hands-on venture creation.',
    services: [
      { title: 'NUC CCMAS Core General Studies', detail: 'Coordination of GST 111 (Communication in English), GST 112 (Nigerian Peoples & Culture), and GST 212 (Philosophy & Logic).' },
      { title: 'ENT 211 & Campus Agripreneurship', detail: 'Mandatory practical entrepreneurship and smart-agriculture venture incubation for all 200L–300L students.' },
      { title: 'Large-Scale CBT Delivery', detail: 'Seamless computer-based testing and automated grading integrated directly into FUATech EduERP.' },
      { title: 'Academic Writing & Research Ethics', detail: 'Foundational training in scientific writing, plagiarism avoidance, and citation standards.' },
    ],
    units: ['Use of English & Communication Unit', 'Nigerian Heritage & Peace Studies Unit', 'Entrepreneurship & Agri-Venture Unit', 'Digital Literacy & Logic Unit'],
    quickLinks: [
      { label: 'Browse Open Courseware', to: '/open-courseware' },
      { label: 'Launch Hybrid LMS', to: '/e-learning' },
    ],
  },
];

export const RESEARCH_CENTRES: ResearchCentreInfo[] = [
  {
    id: 'craft',
    acronym: 'CRAFT',
    name: 'Centre for Research on Agri-Food Science & Technology',
    director: 'Prof. Ekaette U. Ibok',
    email: 'craft@fuatech.edu.ng',
    focusArea: 'Food Processing, Value Addition & Post-Harvest Systems',
    tagline: 'Turning tropical harvests into fortified, export-grade food ecosystems.',
    description:
      'CRAFT unites food technologists, agronomists, and engineers to solve post-harvest spoilage in cassava, oil palm, plantain, and aquaculture through pilot processing, mycotoxin diagnostics, and cold-chain innovation.',
    objectives: [
      'Cut tropical post-harvest crop losses across Akwa Ibom State by over 40% via hybrid solar drying and cold rooms.',
      'Develop NAFDAC- and export-certified bio-fortified flour, palm derivatives, and functional foods.',
      'Operate a shared SME agro-processing pilot facility for local farmers and student agripreneurs.',
    ],
    labs: ['Pilot Agro-Processing & Extrusion Plant', 'Food Safety, ELISA & Mycotoxin Lab', 'Sensory & Shelf-Life Testing Lab'],
    partners: ['IITA Ibadan', 'FMARD Nigeria', 'TETFund NRF', 'Akwa Ibom State Ministry of Agriculture'],
    flagshipProjects: [
      { title: 'Zero-Aflatoxin Cassava & Grain Value Chain', status: 'Active Grant', summary: 'Rapid qPCR screening and solar-biomass drying network serving 120 smallholder cooperatives in Oruk Anam.' },
      { title: 'Fortified High-Protein Plantain & Soy Composite Flour', status: 'Pilot Production', summary: 'Nutritionally balanced weaning and bakery flour formulated for institutional school-feeding programmes.' },
    ],
  },
  {
    id: 'crair',
    acronym: 'CRAIR',
    name: 'Centre for Research in Agricultural AI, Robotics & Precision Farming',
    director: 'Prof. Nsikak O. Akpan, FNCS',
    email: 'crair@fuatech.edu.ng',
    focusArea: 'Edge AI, Autonomous Drones & Smart Irrigation Robotics',
    tagline: 'Deploying intelligent sensors, computer vision, and automation on African farms.',
    description:
      'CRAIR pioneers edge machine learning for offline crop disease detection, LoRaWAN soil telemetry, autonomous weeding/spraying robotics, and digital twins of FUATech’s 25-hectare research farms.',
    objectives: [
      'Train quantized mobile AI models diagnosing cassava mosaic, maize blight, and oil-palm stress offline in under 60ms.',
      'Deploy solar-powered LoRaWAN sensor arrays automating drip fertigation across demonstration plots.',
      'Mentor undergraduate teams in robotics competitions and agritech startup commercialization.',
    ],
    labs: ['Edge AI & Computer Vision GPU Lab', 'Agri-Robotics & Mechatronics Arena', 'LoRaWAN & IoT Telemetry Workbench'],
    partners: ['NITDA', 'NCAA Drone Research Desk', 'Truststack Digital Systems', 'Regional Agritech Hubs'],
    flagshipProjects: [
      { title: 'Obio-Vision Offline Crop Disease Classifier', status: 'Field Trial', summary: 'MobileNetV3 Android tool trained on 15,000 local crop leaf images for rural extension agents.' },
      { title: 'Autonomous Solar Drip-Fertigation Controller', status: 'Deployed', summary: 'Closed-loop moisture-sensing valve network cutting farm water consumption by 58%.' },
    ],
  },
  {
    id: 'crcds',
    acronym: 'CRCDS',
    name: 'Centre for Research in Computational, Geospatial & Data Science',
    director: 'Dr. Edet M. Obot, MCPN',
    email: 'crcds@fuatech.edu.ng',
    focusArea: 'Satellite GIS, Climate Modeling & Agricultural Big Data',
    tagline: 'Data-driven intelligence for land evaluation, yield forecasting, and food policy.',
    description:
      'CRCDS harnesses multispectral satellite imagery, biostatistics, and cloud analytics to map soil health, forecast regional crop yields, and support evidence-based agricultural policy across the Niger Delta.',
    objectives: [
      'Build an open Akwa Ibom Agricultural GIS Atlas mapping soil pH, rainfall anomalies, and crop suitability.',
      'Provide statistical and high-performance computing consulting for faculty and postgraduate researchers.',
      'Deliver blockchain-backed supply-chain traceability ledgers for export commodities.',
    ],
    labs: ['Geospatial & Remote Sensing GIS Studio', 'High-Performance Data Analytics Cluster', 'Commodity Traceability Ledger Lab'],
    partners: ['NASRDA', 'NiMet', 'National Bureau of Statistics', 'World Food Programme Data Lab'],
    flagshipProjects: [
      { title: 'Akwa Ibom Precision Soil & Yield Atlas', status: 'Active Grant', summary: 'Sentinel-2 NDVI + ground soil sampling platform forecasting seasonal cassava and maize output.' },
      { title: 'Cryptographic Agro-Export Traceability Protocol', status: 'Prototype', summary: 'QR-verifiable farm-to-port batch ledger guaranteeing ethical sourcing and quality compliance.' },
    ],
  },
  {
    id: 'cbser',
    acronym: 'CBSER',
    name: 'Centre for Biotechnology, Genomics & Food Biosafety Research',
    director: 'Prof. Okon E. Udoh',
    email: 'cbser@fuatech.edu.ng',
    focusArea: 'Plant Tissue Culture, Molecular Genomics & Bioprocessing',
    tagline: 'Accelerating clean, high-yield tropical genetics and bio-industrial innovation.',
    description:
      'CBSER advances micropropagation of disease-free cassava, plantain, and oil palm seedlings alongside microbial bio-fertilizers, industrial enzyme production, and molecular biosafety diagnostics.',
    objectives: [
      'Supply 50,000+ virus-free tissue-cultured elite seedlings annually to host communities and partner estates.',
      'Develop indigenous microbial bio-fertilizers reducing dependency on imported synthetic inputs.',
      'Maintain bio-safety and molecular PCR reference diagnostics for regional food producers.',
    ],
    labs: ['Sterile Plant Tissue Culture Suite', 'Molecular Genetics & qPCR Lab', 'Pilot Fermentation & Bioreactor Hall'],
    partners: ['NABDA Abuja', 'NRCRI Umudike', 'NIFOR Benin', 'Biosciences Eastern & Central Africa'],
    flagshipProjects: [
      { title: 'Clean Planting Material Multiplication Pipeline', status: 'Operational', summary: 'Rapid somatic embryogenesis of drought-resilient cassava and dwarf oil-palm clones.' },
      { title: 'Indigenous Rhizobium Bio-Inoculant Formulation', status: 'Field Trial', summary: 'Nitrogen-fixing bio-fertilizer engineered specifically for acidic coastal plain soils.' },
    ],
  },
  {
    id: 'crmeest',
    acronym: 'CRMEEST',
    name: 'Centre for Climate-Smart Agriculture, Soil & Environmental Sustainability',
    director: 'Prof. Imaobong S. Umoh',
    email: 'crmeest@fuatech.edu.ng',
    focusArea: 'Biochar Carbon Sinks, Watershed Remediation & ESG',
    tagline: 'Regenerating tropical soils, protecting watersheds, and pioneering verified carbon farming.',
    description:
      'CRMEEST researches circular waste-to-wealth conversion of palm-oil mill effluent (POME) and agricultural residues into biochar, biogas, and verified carbon credits while monitoring coastal watershed health.',
    objectives: [
      'Convert oil-palm empty fruit bunches into soil-restoring biochar for acidic Niger Delta farmlands.',
      'Design constructed wetlands for zero-pollution remediation of agro-industrial effluent.',
      'Support regional farms and mills with GHG Protocol Scope 1–3 carbon accounting and NESREA compliance.',
    ],
    labs: ['Soil Carbon & Biochar Pyrolysis Unit', 'Watershed & Effluent Toxicology Lab', 'Environmental ESG & Air-Quality Lab'],
    partners: ['NESREA', 'Federal Ministry of Environment', 'Niger Delta Climate Coalition', 'UNEP Eco-Innovation Network'],
    flagshipProjects: [
      { title: 'Palm-Waste Biochar & Carbon Credit Pilot', status: 'Active Grant', summary: 'Sequestering 1,200 tonnes CO2e while boosting Ultisol soil cation exchange capacity by 34%.' },
      { title: 'Constructed Wetland POME Bioremediation', status: 'Operational', summary: 'Nature-based reed-bed polishing reducing mill effluent COD below national regulatory thresholds.' },
    ],
  },
  {
    id: 'ttirc',
    acronym: 'TTIRC',
    name: 'Centre for Agro-Engineering, Cold-Chain & Rural Infrastructure Research',
    director: 'Prof. Engr. Iniobong E. Ukpong, FNSE',
    email: 'ttirc@fuatech.edu.ng',
    focusArea: 'Rural Farm Roads, Solar Cold Storage & Sustainable Timber Structures',
    tagline: 'Engineering the physical arteries that connect Nigerian farms to global markets.',
    description:
      'TTIRC focuses on low-cost rural feeder road stabilization, off-grid solar-powered cold storage hubs, climate-resilient grain silos, and engineered tropical wood structures.',
    objectives: [
      'Prototype modular 10-tonne solar evaporative and phase-change cold rooms for rural farm clusters.',
      'Research bio-stabilized laterite pavements lowering rural farm-to-market transport losses.',
      'Advance COREN-accredited practical engineering standards in rural infrastructure safety.',
    ],
    labs: ['Solar Cold-Chain & Thermal Storage Bay', 'Geotechnical & Rural Pavements Lab', 'Engineered Timber & Structural Testing Hall'],
    partners: ['COREN', 'Rural Access & Agricultural Marketing Project (RAAMP)', 'Nigerian Society of Engineers'],
    flagshipProjects: [
      { title: 'Off-Grid Phase-Change Solar Cold Room', status: 'Operational', summary: 'Extends fresh vegetable and fish shelf life from 2 days to 21 days without diesel generators.' },
      { title: 'Bio-Stabilized Rural Feeder Road Matrix', status: 'Research Phase', summary: 'Palm-kernel ash and laterite composite paving tested for heavy harvest haulage.' },
    ],
  },
  {
    id: 'aarc',
    acronym: 'AARC',
    name: 'Centre for Agribusiness, Bio-Energy & Applied Drone Systems',
    director: 'Prof. Kufre D. Essien',
    email: 'aarc@fuatech.edu.ng',
    focusArea: 'Agri-UAV Mapping, Biomass Energy & Rural Venture Incubation',
    tagline: 'Scaling bio-energy microgrids, agricultural UAV operations, and student-led agritech ventures.',
    description:
      'AARC bridges applied aeronautical drone mapping for precision agriculture, biogas/biomass rural power systems, and a hands-on business incubator transforming FUATech research into investable startups.',
    objectives: [
      'Train certified agricultural drone pilots for multispectral crop scouting and precision spraying.',
      'Develop farm-scale anaerobic biogas digesters converting livestock and crop waste into clean electricity.',
      'Incubate 25+ student and alumni agripreneurship ventures every academic session.',
    ],
    labs: ['Agri-UAV Flight & Multispectral Mapping Unit', 'Biogas & Bio-Energy Reactor Yard', 'FUATech Venture & Tech Innovation Hub'],
    partners: ['Bank of Agriculture', 'BOI', 'SMEDAN', 'Ibom Innovation Network'],
    flagshipProjects: [
      { title: 'Multispectral UAV Crop-Health Mapping Service', status: 'Operational', summary: 'Rapid aerial scouting covering 100 hectares per hour to detect waterlogging and nutrient stress.' },
      { title: 'Campus Waste-to-Biogas Micro-Plant', status: 'Commissioning', summary: 'Generates clean cooking gas and 30 kW backup electricity from teaching-farm organic residues.' },
    ],
  },
];

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'cal-1',
    dateRange: 'Mon, 12 Oct 2026',
    startDate: '2026-10-12',
    title: 'Commencement of 2026/2027 Academic Session & Arrival of Fresh Students',
    semester: 'First Semester',
    category: 'Session Commencement',
    status: 'Completed',
    details: 'Hostel check-in via EduERP clearance slip, biometric capturing at DICT, and physical credentials verification at the Admissions Unit.',
    venue: 'Obio Akpa Main Campus',
  },
  {
    id: 'cal-2',
    dateRange: 'Tue, 13 Oct – Fri, 30 Oct 2026',
    startDate: '2026-10-13',
    title: 'Normal Online Fee Payment & Form 01 Course Registration (All Levels)',
    semester: 'First Semester',
    category: 'Registration & Penalties',
    status: 'Completed',
    details: 'Remita TSA fee reconciliation, automatic course unlocking on EduERP, and Level Adviser digital approval.',
    venue: 'EduERP Portal (fuatech.edu.ng/student-portal)',
  },
  {
    id: 'cal-3',
    dateRange: 'Mon, 26 Oct – Tue, 27 Oct 2026',
    startDate: '2026-10-26',
    title: 'Two-Day Pioneer Freshers’ Orientation & Digital Campus Onboarding',
    semester: 'First Semester',
    category: 'Ceremonials & Matriculation',
    status: 'Completed',
    details: 'Mandatory sessions on academic regulations, Microsoft 365 email activation, Hybrid LMS usage, E-Library, and campus safety.',
    venue: 'University Main Auditorium',
  },
  {
    id: 'cal-4',
    dateRange: 'Mon, 02 Nov 2026',
    startDate: '2026-11-02',
    title: 'Commencement of First Semester Lectures & Smart-Farm Practicals',
    semester: 'First Semester',
    category: 'Lectures & Resumption',
    status: 'Active',
    details: 'Full physical and Hybrid LMS lectures begin across all 7 Faculties and General Studies Directorate.',
    venue: 'All Faculty Pavilions & LMS',
  },
  {
    id: 'cal-5',
    dateRange: 'Mon, 02 Nov – Fri, 13 Nov 2026',
    startDate: '2026-11-02',
    title: 'Late Course Registration Window (With Statutory Penalty)',
    semester: 'First Semester',
    category: 'Registration & Penalties',
    status: 'Completed',
    details: 'Final window for add/drop adjustments and late Form 01 portal closure.',
    venue: 'EduERP Portal',
  },
  {
    id: 'cal-6',
    dateRange: 'Thu, 26 Nov 2026',
    startDate: '2026-11-26',
    title: 'Statutory Regular Meeting of the University Senate (4th Sitting)',
    semester: 'Statutory Senate',
    category: 'Senate Meetings',
    status: 'Completed',
    details: 'Consideration of matriculation roll, NUC CCMAS review, and research grant allocations.',
    venue: 'Senate Chambers, Obio Akpa',
  },
  {
    id: 'cal-7',
    dateRange: 'Thu, 17 Dec 2026',
    startDate: '2026-12-17',
    title: '2026/2027 Matriculation Ceremony for Newly Admitted Students',
    semester: 'First Semester',
    category: 'Ceremonials & Matriculation',
    status: 'Upcoming',
    details: 'Administration of the Matriculation Oath by the Vice-Chancellor, Prof. Joseph Essien, and signing of the Matriculation Register.',
    venue: 'University Ceremonial Grounds',
  },
  {
    id: 'cal-8',
    dateRange: 'Tue, 22 Dec 2026 – Sun, 03 Jan 2027',
    startDate: '2026-12-22',
    title: 'End-of-Year & Yuletide Mid-Semester Break',
    semester: 'First Semester',
    category: 'Breaks & Holidays',
    status: 'Upcoming',
    details: 'Campus academic recess; Hybrid LMS and E-Library remain accessible 24/7 online.',
    venue: 'All Campuses',
  },
  {
    id: 'cal-9',
    dateRange: 'Mon, 04 Jan 2027',
    startDate: '2027-01-04',
    title: 'Resumption of First Semester Lectures & Continuous Assessment (CA)',
    semester: 'First Semester',
    category: 'Lectures & Resumption',
    status: 'Upcoming',
    details: 'Completion of laboratory practicals, smart-farm fieldwork, and LMS quiz continuous assessment.',
    venue: 'All Faculties',
  },
  {
    id: 'cal-10',
    dateRange: 'Mon, 08 Feb – Fri, 12 Feb 2027',
    startDate: '2027-02-08',
    title: 'First Semester Revision Week & Biometric Exam Docket Printing',
    semester: 'First Semester',
    category: 'Revision Weeks',
    status: 'Upcoming',
    details: 'All students generate QR-verified Exam Dockets on EduERP following Bursary & Course clearance.',
    venue: 'EduERP & Faculty Boards',
  },
  {
    id: 'cal-11',
    dateRange: 'Mon, 15 Feb – Fri, 05 Mar 2027',
    startDate: '2027-02-15',
    title: 'First Semester CBT & Written Examinations (All Faculties)',
    semester: 'First Semester',
    category: 'Semester Examinations',
    status: 'Upcoming',
    details: '100L–200L GST and core courses via DICT CBT Centres; written and practical exams across departments.',
    venue: 'CBT Complex & Examination Halls',
  },
  {
    id: 'cal-12',
    dateRange: 'Thu, 18 Mar 2027',
    startDate: '2027-03-18',
    title: 'Statutory Senate Meeting — Consideration of First Semester Results',
    semester: 'Statutory Senate',
    category: 'Senate Meetings',
    status: 'Upcoming',
    details: 'Approval of HOD-locked First Semester results and instant publication to student EduERP dashboards.',
    venue: 'Senate Chambers',
  },
  {
    id: 'cal-13',
    dateRange: 'Mon, 22 Mar 2027',
    startDate: '2027-03-22',
    title: 'Commencement of Second Semester 2026/2027 Lectures',
    semester: 'Second Semester',
    category: 'Lectures & Resumption',
    status: 'Upcoming',
    details: 'Resumption for Second Semester academic activities and elective course adjustments.',
    venue: 'All Faculties',
  },
  {
    id: 'cal-14',
    dateRange: 'Mon, 10 May – Fri, 14 May 2027',
    startDate: '2027-05-10',
    title: 'Vice-Chancellor’s Cup, Agri-Tech Expo & Students’ Innovation Week',
    semester: 'Second Semester',
    category: 'Ceremonials & Matriculation',
    status: 'Upcoming',
    details: 'Annual inter-faculty football championship, smart-agriculture hardware exhibition, and career fair.',
    venue: 'FUATech Sports Complex & Innovation Park',
  },
  {
    id: 'cal-15',
    dateRange: 'Mon, 21 Jun – Fri, 25 Jun 2027',
    startDate: '2027-06-21',
    title: 'Second Semester Revision Week & SIWES Pre-Deployment Briefing',
    semester: 'Second Semester',
    category: 'Revision Weeks',
    status: 'Upcoming',
    details: 'Exam clearance verification and industrial training orientation for eligible 300L/400L students.',
    venue: 'All Faculties',
  },
  {
    id: 'cal-16',
    dateRange: 'Mon, 28 Jun – Fri, 16 Jul 2027',
    startDate: '2027-06-28',
    title: 'Second Semester Examinations & Project Defences',
    semester: 'Second Semester',
    category: 'Semester Examinations',
    status: 'Upcoming',
    details: 'End-of-session CBT, written exams, and final-year research project oral examinations.',
    venue: 'CBT Complex & Faculty Auditoriums',
  },
  {
    id: 'cal-17',
    dateRange: 'Thu, 05 Aug 2027',
    startDate: '2027-08-05',
    title: 'End-of-Session Statutory Senate Meeting & Results Ratification',
    semester: 'Statutory Senate',
    category: 'Senate Meetings',
    status: 'Upcoming',
    details: 'Ratification of sessional CGPA standings, academic prizes, and graduation rolls.',
    venue: 'Senate Chambers',
  },
  {
    id: 'cal-18',
    dateRange: 'Mon, 09 Aug – Fri, 01 Oct 2027',
    startDate: '2027-08-09',
    title: 'Long Vacation, SWEP & Mandatory Farm/Industrial Practicum (SIWES)',
    semester: 'Second Semester',
    category: 'Breaks & Holidays',
    status: 'Upcoming',
    details: 'Field postings across partner agro-industries, engineering plants, tech hubs, and the Obio Akpa Smart Farm.',
    venue: 'Campus & Partner Institutions',
  },
];

export const INITIAL_DIRECTORY_PEOPLE: DirectoryPerson[] = [
  {
    id: 'dir-1',
    name: 'Prof. Joseph Essien',
    rank: 'Professor / Vice-Chancellor',
    role: 'Vice-Chancellor',
    unit: 'Office of the Vice-Chancellor',
    category: 'Principal Officers',
    qualifications: 'B.Sc., M.Sc., Ph.D., FNSAE',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'vc@fuatech.edu.ng',
    office: 'Senate Building, Floor 3',
    specialization: 'Agricultural Systems, Eco-Innovation & Higher Education Leadership',
    citations: 1420,
    portrait: '/images/vc-essien-welcome.jpg',
  },
  {
    id: 'dir-2',
    name: 'Barr. Mfonabasi Isaiah',
    rank: 'Registrar',
    role: 'Registrar & Secretary to Council',
    unit: 'Office of the Registrar',
    category: 'Principal Officers',
    qualifications: 'LL.B., B.L., LL.M., MNIM',
    hasPhd: false,
    isProfessorOrDean: false,
    email: 'registrar@fuatech.edu.ng',
    office: 'Registry Wing, Senate Building',
    specialization: 'University Law, Corporate Governance & Academic Administration',
    citations: 185,
    portrait: '/images/registrar-isaiah.jpg',
  },
  {
    id: 'dir-3',
    name: 'Dr. Mboutidem Umoh, Esq.',
    rank: 'University Librarian',
    role: 'University Librarian',
    unit: 'University Library & E-Commons',
    category: 'Principal Officers',
    qualifications: 'B.LS., LL.B., B.L., M.LS., Ph.D., CLN',
    hasPhd: true,
    isProfessorOrDean: false,
    email: 'librarian@fuatech.edu.ng',
    office: 'Central E-Library Building',
    specialization: 'Digital Information Systems, Intellectual Property & Knowledge Governance',
    citations: 610,
    portrait: '/images/librarian-umoh.jpg',
  },
  {
    id: 'dir-4',
    name: 'Ndinanakenkpo Akai',
    rank: 'University Bursar',
    role: 'University Bursar',
    unit: 'Bursary & Financial Management',
    category: 'Principal Officers',
    qualifications: 'B.Sc., MBA, FCA, FCTI',
    hasPhd: false,
    isProfessorOrDean: false,
    email: 'bursar@fuatech.edu.ng',
    office: 'Bursary Directorate Complex',
    specialization: 'Public Sector Treasury, TSA Governance & Financial Strategy',
    citations: 94,
    portrait: '/images/bursar-akai.jpg',
  },
  {
    id: 'dir-5',
    name: 'Prof. Bassey A. Ekpenyong',
    rank: 'Professor & Dean',
    role: 'Dean, Faculty of Agriculture',
    unit: 'Faculty of Agriculture (FAGR)',
    category: 'Academic Faculty',
    qualifications: 'B.Agric., M.Sc., Ph.D.',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'dean.fagr@fuatech.edu.ng',
    office: 'Agriculture Complex, Room 101',
    specialization: 'Climate-Smart Agronomy & Tropical Soil Fertility',
    citations: 1180,
  },
  {
    id: 'dir-6',
    name: 'Prof. Imaobong S. Umoh',
    rank: 'Professor & Dean',
    role: 'Dean, Faculty of Occupational Health & Env. Sustainability',
    unit: 'Faculty of Occupational Health & Env. (FOHES)',
    category: 'Academic Faculty',
    qualifications: 'B.Sc., M.Sc., Ph.D., FNES',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'dean.fohes@fuatech.edu.ng',
    office: 'Environmental Health Pavilion, Room 201',
    specialization: 'Agro-Industrial Toxicology, Watershed Remediation & ESG',
    citations: 965,
  },
  {
    id: 'dir-7',
    name: 'Prof. Ekaette U. Ibok',
    rank: 'Professor & Dean',
    role: 'Dean, Faculty of Food Science & Nutrition',
    unit: 'Faculty of Food Science & Nutrition (FFSN)',
    category: 'Academic Faculty',
    qualifications: 'B.Sc., M.Sc., Ph.D., FNIFST',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'dean.ffsn@fuatech.edu.ng',
    office: 'Food Innovation Wing, Room 104',
    specialization: 'Food Bioprocessing, HACCP & Nutritional Fortification',
    citations: 1090,
  },
  {
    id: 'dir-8',
    name: 'Prof. Engr. Iniobong E. Ukpong, FNSE',
    rank: 'Professor & Dean',
    role: 'Dean, Faculty of Engineering & Technology',
    unit: 'Faculty of Engineering & Technology (FENG)',
    category: 'Academic Faculty',
    qualifications: 'B.Eng., M.Eng., Ph.D., COREN, FNSE',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'dean.feng@fuatech.edu.ng',
    office: 'Engineering Complex, Room 102',
    specialization: 'Precision Irrigation, Farm Mechatronics & Bio-Energy',
    citations: 1310,
  },
  {
    id: 'dir-9',
    name: 'Prof. Nsikak O. Akpan, FNCS',
    rank: 'Professor & Dean',
    role: 'Dean, Faculty of Computing Technology',
    unit: 'Faculty of Computing Technology (FCMP)',
    category: 'Academic Faculty',
    qualifications: 'B.Sc., M.Sc., Ph.D., FNCS, MCPN',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'dean.fcmp@fuatech.edu.ng',
    office: 'Digital Transformation Hub, Floor 2',
    specialization: 'Applied Artificial Intelligence, Edge Vision & Agri-IoT',
    citations: 1540,
  },
  {
    id: 'dir-10',
    name: 'Prof. Kufre D. Essien',
    rank: 'Professor & Dean',
    role: 'Dean, Faculty of Agribusiness & Management Technology',
    unit: 'Faculty of Agribusiness & Management (FAMT)',
    category: 'Academic Faculty',
    qualifications: 'B.Sc., MBA, Ph.D.',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'dean.famt@fuatech.edu.ng',
    office: 'Management Tech Complex, Room 202',
    specialization: 'Agribusiness Value Chains, Commodity Finance & Venture Strategy',
    citations: 840,
  },
  {
    id: 'dir-11',
    name: 'Prof. Okon E. Udoh',
    rank: 'Professor & Dean',
    role: 'Dean, Faculty of Applied Science & Technology',
    unit: 'Faculty of Applied Science & Technology (FAST)',
    category: 'Academic Faculty',
    qualifications: 'B.Sc., M.Sc., Ph.D.',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'dean.fast@fuatech.edu.ng',
    office: 'Applied Sciences Pavilion, Room 105',
    specialization: 'Plant Biotechnology, Molecular Genomics & Fermentation',
    citations: 1020,
  },
  {
    id: 'dir-12',
    name: 'Engr. Dr. Anietie O. Udoh, FNCS',
    rank: 'Director of ICT',
    role: 'Director, Directorate of ICT (DICT)',
    unit: 'Directorate of ICT (DICT)',
    category: 'Directorates & Registry',
    qualifications: 'B.Eng., M.Sc., Ph.D., FNCS',
    hasPhd: true,
    isProfessorOrDean: false,
    email: 'ict@fuatech.edu.ng',
    office: 'DICT Innovation & Data Centre',
    specialization: 'Enterprise EduERP, Cloud Security & Campus Networks',
    citations: 720,
  },
  {
    id: 'dir-13',
    name: 'Prof. Uwem B. Ekpo',
    rank: 'Professor & Director',
    role: 'Director of Academic Planning (DAP)',
    unit: 'Directorate of Academic Planning (DAP)',
    category: 'Directorates & Registry',
    qualifications: 'B.Sc., M.Sc., Ph.D.',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'dap@fuatech.edu.ng',
    office: 'Senate Building, Floor 2',
    specialization: 'NUC CCMAS Curriculum Standards & Institutional Analytics',
    citations: 890,
  },
  {
    id: 'dir-14',
    name: 'Dr. (Mrs.) Idara E. Akpan',
    rank: 'Associate Professor & Dean',
    role: 'Dean, Student Affairs Division (SAD)',
    unit: 'Student Affairs Division (SAD)',
    category: 'Directorates & Registry',
    qualifications: 'B.Ed., M.Ed., Ph.D.',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'studentaffairs@fuatech.edu.ng',
    office: 'Student Affairs Complex',
    specialization: 'Higher Education Counseling & Student Development',
    citations: 410,
  },
  {
    id: 'dir-15',
    name: 'Dr. Edet M. Obot, MCPN',
    rank: 'Senior Lecturer & HOD',
    role: 'Head, Department of Computer Science',
    unit: 'Faculty of Computing Technology (FCMP)',
    category: 'Academic Faculty',
    qualifications: 'B.Sc., M.Sc., Ph.D., MCPN',
    hasPhd: true,
    isProfessorOrDean: false,
    email: 'hod.csc@fuatech.edu.ng',
    office: 'Digital Transformation Hub, Room 108',
    specialization: 'Machine Learning, Cryptographic Systems & Digital Twins',
    citations: 530,
  },
  {
    id: 'dir-16',
    name: 'Engr. Dr. Ubong A. Inyang, COREN',
    rank: 'Associate Professor & HOD',
    role: 'Head, Department of Agricultural Engineering',
    unit: 'Faculty of Engineering & Technology (FENG)',
    category: 'Academic Faculty',
    qualifications: 'B.Eng., M.Eng., Ph.D., COREN',
    hasPhd: true,
    isProfessorOrDean: false,
    email: 'hod.abe@fuatech.edu.ng',
    office: 'Engineering Complex, Room 210',
    specialization: 'Solar Drip Hydraulics, PLC Automation & Post-Harvest Engineering',
    citations: 675,
  },
  {
    id: 'dir-17',
    name: 'Prof. (Mrs.) Eno-Obong U. Akpan',
    rank: 'Professor & Director',
    role: 'Director, General Studies (GST)',
    unit: 'Directorate of General Studies (GST)',
    category: 'Directorates & Registry',
    qualifications: 'B.Agric., M.Sc., Ph.D.',
    hasPhd: true,
    isProfessorOrDean: true,
    email: 'gst@fuatech.edu.ng',
    office: 'General Studies Pavilion',
    specialization: 'Agroecology, Entrepreneurship & Interdisciplinary Studies',
    citations: 780,
  },
  {
    id: 'dir-18',
    name: 'Dr. Akaninyene P. Udofia, NEBOSH',
    rank: 'Senior Lecturer & HOD',
    role: 'Head, Environmental Management & Toxicology',
    unit: 'Faculty of Occupational Health & Env. (FOHES)',
    category: 'Academic Faculty',
    qualifications: 'B.Sc., M.Sc., Ph.D., NEBOSH',
    hasPhd: true,
    isProfessorOrDean: false,
    email: 'hod.emt@fuatech.edu.ng',
    office: 'Environmental Health Pavilion, Room 106',
    specialization: 'ISO 45001 Occupational Hygiene & Carbon Accounting',
    citations: 485,
  },
];

export const INITIAL_NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'fuatech-opens-2026-2027-undergraduate-admissions-across-7-faculties',
    title: 'FUATech Opens 2026/2027 Undergraduate Admissions Across 7 Faculties & 40 Degree Programmes',
    category: 'Admissions',
    date: '10 Dec 2026',
    author: 'Office of the Registrar',
    refNo: 'FUATech/REG/ADM/2026/014',
    featured: true,
    views: 4820,
    image: '/images/campus-senate.jpg',
    excerpt:
      'Applications are invited from suitably qualified UTME and Direct Entry candidates for the 2026/2027 academic session across Agriculture, Engineering, Computing, Food Science, Occupational Health, Applied Sciences, and Agribusiness.',
    body: [
      'The Federal University of Agriculture and Technology (FUATech), Obio Akpa, Akwa Ibom State, hereby invites suitably qualified candidates who chose FUATech as their first choice in the 2026 UTME or Direct Entry to register for the Online Post-UTME Admissions Screening Exercise.',
      'All admissions are strictly processed via JAMB CAPS and FUATech’s sovereign Enterprise EduERP portal (fuatech.edu.ng/undergraduate-admission). Candidates are advised that FUATech does not authorize any third-party agents or cash payments.',
      'Approved institutional fees and screening charges are payable exclusively through verified Remita TSA, Paystack, or Flutterwave channels generated directly inside the applicant’s portal profile.',
      'For admissions enquiries, contact the Admissions Unit via admissions@fuatech.edu.ng or enquiries@fuatech.edu.ng.',
    ],
  },
  {
    slug: 'fuatech-launches-unified-eduerp-hybrid-lms-and-m365-digital-campus',
    title: 'FUATech Unveils Unified Enterprise EduERP, Hybrid LMS & Microsoft 365 Digital Campus',
    category: 'Press Release',
    date: '04 Dec 2026',
    author: 'Directorate of ICT (DICT)',
    refNo: 'FUATech/DICT/PR/2026/009',
    featured: true,
    views: 3610,
    image: '/images/smart-agritech-lab.jpg',
    excerpt:
      'Vice-Chancellor Prof. Joseph Essien commissions FUATech’s end-to-end digital operating system uniting admissions, Remita TSA treasury reconciliation, AI-assisted LMS classrooms, and QR-verified credentials.',
    body: [
      'In a landmark leap toward paperless university governance, the Federal University of Agriculture and Technology (FUATech), Obio Akpa has launched its unified Enterprise EduERP and Digital Campus Ecosystem.',
      'Speaking during the commissioning ceremony at the Senate Building, the Vice-Chancellor, Prof. Joseph Essien, noted that every FUATech student receives an automated @student.fuatech.edu.ng Microsoft 365 identity, real-time Form 01 course registration, and 24/7 Hybrid LMS access upon matriculation.',
      'The Registrar, Barr. Mfonabasi Isaiah, emphasized that all academic transcripts and degree certificates issued by FUATech carry tamper-proof SHA-256 cryptographic hashes and 2D QR verification seals recognizable by WES, embassies, and global employers.',
    ],
  },
  {
    slug: 'senate-approves-2026-2027-academic-calendar-and-matriculation-date',
    title: 'University Senate Approves 2026/2027 Academic Calendar & Matriculation Schedule',
    category: 'Official Circular',
    date: '28 Nov 2026',
    author: 'Senate Secretariat',
    refNo: 'FUATech/SEN/CAL/2026/004',
    views: 2945,
    image: '/fuatech-banner.jpg',
    excerpt:
      'At its 4th Regular Sitting, the FUATech Senate ratified the complete two-semester academic calendar including lecture periods, revision weeks, CBT examinations, and the December Matriculation Ceremony.',
    body: [
      'Members of the University community, fresh students, parents, and stakeholders are hereby notified that the Senate of the Federal University of Agriculture and Technology (FUATech), Obio Akpa has ratified the official 2026/2027 Academic Calendar.',
      'Key highlights include the 2026/2027 Matriculation Ceremony scheduled for Thursday, 17 December 2026, First Semester Examinations commencing Monday, 15 February 2027, and the annual Vice-Chancellor’s Cup & Agri-Tech Innovation Expo in May 2027.',
      'Staff and students can filter, print, or export the complete official schedule in CSV format via fuatech.edu.ng/academic-calendar.',
    ],
  },
  {
    slug: 'fuatech-commissions-25-hectare-smart-research-farm-and-hydroponics-dome',
    title: 'FUATech Commissions 25-Hectare Smart Research Farm & Solar Hydroponics Dome in Obio Akpa',
    category: 'Research',
    date: '19 Nov 2026',
    author: 'FUATech Media & Protocol',
    refNo: 'FUATech/RES/2026/011',
    views: 2180,
    image: '/images/smart-agritech-lab.jpg',
    excerpt:
      'Equipped with solar drip hydraulics, LoRaWAN soil telemetry, and recirculating aquaponics tanks, the smart farm anchors hands-on practicum training for students across Agriculture, Engineering, and Computing.',
    body: [
      'Demonstrating its motto of Eco-innovation & Food Sustainability, FUATech has commissioned Phase I of its 25-hectare Teaching & Research Smart Farm in Obio Akpa.',
      'The facility integrates solar-pumped precision drip irrigation built by the Faculty of Engineering & Technology with LoRaWAN soil-moisture telemetry engineered by the Faculty of Computing Technology.',
      'Research teams at CRAFT and CRAIR will use the living laboratory to produce virus-free cassava, plantain, and oil palm planting materials while training over 1,500 undergraduates annually.',
    ],
  },
  {
    slug: 'fuatech-quarterly-bulletin-vol-1-issue-2',
    title: 'FUATech Official Institutional Bulletin — Vol. 1, Issue 2 (Q4 2026 Digest)',
    category: 'Bulletin',
    date: '01 Dec 2026',
    author: 'Directorate of Information & Protocol',
    refNo: 'FUATech/BUL/2026/002',
    views: 1540,
    image: '/fuatech-banner.jpg',
    excerpt:
      'Comprehensive quarterly publication covering NUC CCMAS programme readiness, Governing Council milestones, TETFund infrastructure progress, and pioneer faculty research highlights.',
    body: [
      'The Q4 2026 edition of the FUATech Institutional Bulletin chronicles the rapid institutional strides achieved across our seven faculties, six statutory directorates, and seven specialized research centres.',
      'Featured sections include the Vice-Chancellor’s strategic keynote on Smart Agriculture for National Food Security, the University Bursar’s TSA financial accountability brief, and the University Librarian’s E-Knowledge Commons roadmap.',
    ],
  },
  {
    slug: 'public-notice-anti-fraud-advisory-on-admissions-and-recruitment',
    title: 'Public Advisory: Official Channels for Admissions, Fees & Institutional Communication',
    category: 'Official Circular',
    date: '15 Nov 2026',
    author: 'Registry & ACTU Unit',
    refNo: 'FUATech/REG/ADV/2026/007',
    views: 3190,
    image: '/images/campus-senate.jpg',
    excerpt:
      'FUATech reiterates that all official university communications originate exclusively from @fuatech.edu.ng domains and all statutory payments are processed strictly via Remita TSA on fuatech.edu.ng.',
    body: [
      'The Management of the Federal University of Agriculture and Technology (FUATech), Obio Akpa advises the general public, prospective candidates, and parents to disregard unauthorized social media pages or personal bank accounts soliciting admission or employment payments.',
      'All legitimate institutional emails end in @fuatech.edu.ng (such as admissions@fuatech.edu.ng, registrar@fuatech.edu.ng, bursar@fuatech.edu.ng, and contact@fuatech.edu.ng).',
      'Suspected fraudulent activity should be reported confidentially to actu@fuatech.edu.ng or through our 256-bit encrypted Complaints & Whistle-blowing Portal at fuatech.edu.ng/complaints.',
    ],
  },
];

export const INITIAL_DISCLOSURES: TransparencyDisclosure[] = [
  {
    id: 'tr-1',
    refNo: 'FUATech/FTIGTP/2026/01',
    title: 'Federal Ministry of Education (FTIGTP) Institutional Governance Charter & Statutory Organs',
    category: 'Governance & Council',
    date: '01 Dec 2026',
    summary: 'Published statutory framework covering the Governing Council, University Senate, Principal Officers, and Academic Boards in compliance with the Federal Tertiary Institutions Governance & Transparency Platform.',
    verifications: ['Governing Council & Principal Officers Verified', 'Senate Statutory Committees Active', 'Public Organogram Disclosed'],
    custodian: 'Office of the Registrar (registrar@fuatech.edu.ng)',
  },
  {
    id: 'tr-2',
    refNo: 'FUATech/DAP/NUC/2026/02',
    title: 'NUC CCMAS Curriculum Alignment & Resource Verification Status (7 Faculties / 40 Programmes)',
    category: 'Academic & NUC',
    date: '25 Nov 2026',
    summary: 'Complete programme-by-programme audit confirming alignment with the National Universities Commission Core Curriculum and Minimum Academic Standards (CCMAS) and approved UTME carrying capacities.',
    verifications: ['7 Faculties Mapped', '40 Undergraduate Programmes Listed', '100% JAMB CAPS Integrated'],
    custodian: 'Directorate of Academic Planning (dap@fuatech.edu.ng)',
  },
  {
    id: 'tr-3',
    refNo: 'FUATech/BUR/TSA/2026/03',
    title: 'Approved 2026/2027 Schedule of Institutional Charges & Remita TSA Zero-Cash Policy',
    category: 'Finance & Budget',
    date: '18 Nov 2026',
    summary: 'Transparent itemized fee schedule across all undergraduate faculties with 100% Federal Treasury Single Account (TSA) Remita RRR routing and automated e-receipt reconciliation.',
    verifications: ['Zero Cash Collection Policy', 'Remita TSA Integrated', 'Public Fee Breakdown Disclosed'],
    custodian: 'Office of the Bursar (bursar@fuatech.edu.ng)',
  },
  {
    id: 'tr-4',
    refNo: 'FUATech/DPP/TF/2026/04',
    title: 'TETFund & Federal Capital Infrastructure Intervention Register (Obio Akpa Campus)',
    category: 'TETFund & Capital',
    date: '12 Nov 2026',
    summary: 'Public status tracker of academic complexes, 25-hectare Smart Research Farm, E-Library Commons, Engineering Workshops, and solar hybrid microgrid deployments.',
    verifications: ['BPP Public Procurement Compliant', 'Milestone Inspection Logs Published', 'Eco-Campus Masterplan Active'],
    custodian: 'Directorate of Physical Planning (dpp@fuatech.edu.ng)',
  },
  {
    id: 'tr-5',
    refNo: 'FUATech/DAP/CEN/2026/05',
    title: '2026/2027 Institutional Personnel Census & Academic Staff Qualification Report',
    category: 'Enrollment Census',
    date: '05 Dec 2026',
    summary: 'Verified staff-to-student ratios, doctoral (Ph.D.) faculty density, professional fellowships (FNSE, FNCS, FCA, CLN), and Merit/Catchment/ELDS admission distribution.',
    verifications: ['Live People Directory Published', 'Ph.D. & Professorial Census Tracked', 'Quota Compliance Verified'],
    custodian: 'Registry & DAP (info@fuatech.edu.ng)',
  },
  {
    id: 'tr-6',
    refNo: 'FUATech/BPP/2026/06',
    title: 'Public Procurement Act (2007) Open Contracting & Tenders Noticeboard',
    category: 'Procurement & BPP',
    date: '02 Dec 2026',
    summary: 'Annual procurement plan, bid evaluation criteria, and ACTU anti-corruption oversight framework ensuring fair competitive bidding for university supplies and works.',
    verifications: ['BPP Due Process Certified', 'ACTU Observer Participation', 'FOI 7-Day Disclosure SLA'],
    custodian: 'Procurement & ACTU Desk (actu@fuatech.edu.ng)',
  },
];

export const LIBRARY_DATABASES: LibraryDatabase[] = [
  {
    id: 'db-agora',
    name: 'FAO AGORA (Research4Life Agriculture)',
    category: 'Agriculture & Food',
    provider: 'Food & Agriculture Organization (UN)',
    description: 'Premier global collection of 15,000+ peer-reviewed journals and e-books in agriculture, food science, fisheries, forestry, and climate-smart farming.',
    accessType: 'Campus & @fuatech.edu.ng Proxy',
    url: 'https://www.fao.org/agora/',
    titlesCount: '15,500+ Titles',
  },
  {
    id: 'db-agris',
    name: 'FAO AGRIS International Information System',
    category: 'Agriculture & Food',
    provider: 'United Nations FAO',
    description: 'Over 14 million structured bibliographic records covering tropical agronomy, soil science, agricultural engineering, and rural economics.',
    accessType: 'Free Open Access',
    url: 'https://www.fao.org/agris/',
    titlesCount: '14M+ Records',
  },
  {
    id: 'db-sciencedirect',
    name: 'ScienceDirect & Elsevier Open Commons',
    category: 'Engineering & Computing',
    provider: 'Elsevier',
    description: 'High-impact research across agricultural engineering, biotechnology, computer science, environmental toxicology, and food chemistry.',
    accessType: 'Campus & @fuatech.edu.ng Proxy',
    url: 'https://www.sciencedirect.com/',
    titlesCount: '4,800+ Journals',
  },
  {
    id: 'db-ieee',
    name: 'IEEE Xplore Digital Library',
    category: 'Engineering & Computing',
    provider: 'IEEE',
    description: 'Essential engineering standards, IoT telemetry papers, robotics, solar power systems, cybersecurity, and software engineering proceedings.',
    accessType: 'Campus & @fuatech.edu.ng Proxy',
    url: 'https://ieeexplore.ieee.org/',
    titlesCount: '6M+ Documents',
  },
  {
    id: 'db-jstor',
    name: 'JSTOR Scholarly Archive',
    category: 'Multidisciplinary',
    provider: 'ITHAKA',
    description: 'Archival journals and primary monographs in economics, agribusiness, public administration, sustainability, and African development.',
    accessType: 'Campus & @fuatech.edu.ng Proxy',
    url: 'https://www.jstor.org/',
    titlesCount: '2,800+ Journals',
  },
  {
    id: 'db-pubmed',
    name: 'PubMed Central & Hinari Health Commons',
    category: 'Health & Environment',
    provider: 'NIH / WHO Research4Life',
    description: 'Full-text biomedical, public health, human nutrition, WASH, and occupational toxicology research archive.',
    accessType: 'Free Open Access',
    url: 'https://pmc.ncbi.nlm.nih.gov/',
    titlesCount: '10M+ Articles',
  },
  {
    id: 'db-doaj',
    name: 'DOAJ & Open Textbook Library',
    category: 'Open Access',
    provider: 'Directory of Open Access Journals',
    description: 'Quality-controlled, peer-reviewed open access journals and complete STEM/Agriculture university textbooks with zero paywalls.',
    accessType: 'Free Open Access',
    url: 'https://doaj.org/',
    titlesCount: '20,000+ Journals',
  },
  {
    id: 'db-fuatech-ir',
    name: 'FUATech Institutional Research Repository',
    category: 'Open Access',
    provider: 'FUATech Central Library (Obio Akpa)',
    description: 'Digitized FUATech inaugural lectures, faculty preprints, undergraduate project theses, and Obio Akpa smart-farm datasets.',
    accessType: 'Free Open Access',
    url: '/open-courseware',
    titlesCount: '1,200+ Local Records',
  },
];

export const OPEN_COURSEWARE: OpenCoursewareItem[] = [
  {
    code: 'GST 111',
    title: 'Communication in English & Scientific Academic Writing',
    facultyCode: 'GST',
    facultyName: 'Directorate of General Studies',
    level: '100 Level',
    units: 2,
    instructor: 'Prof. (Mrs.) Eno-Obong U. Akpan',
    semester: 'First Semester',
    summary: 'NUC CCMAS core course developing technical writing, IMRaD structure, APA 7th/IEEE citation integrity, and persuasive academic communication.',
    prerequisites: 'None (University-Wide 100L Core)',
    topics: ['Technical Report Structure', 'Academic Reading & Summarization', 'APA 7th & IEEE Citation Standards', 'Oral Presentation Lab'],
  },
  {
    code: 'AGR 101',
    title: 'Introduction to Climate-Smart Agriculture & Food Systems',
    facultyCode: 'FAGR',
    facultyName: 'Faculty of Agriculture',
    level: '100 Level',
    units: 3,
    instructor: 'Prof. Bassey A. Ekpenyong',
    semester: 'First Semester',
    summary: 'Foundational principles of humid tropical crop ecology, Ultisol biochar restoration, crop-livestock integration, and precision farming sensors.',
    prerequisites: 'None (100L Core)',
    topics: ['Niger Delta Agro-Ecological Zones', 'Tropical Soil Health & Biochar', 'Crop-Livestock-Aquaculture Integration', 'Precision Farming Sensors'],
  },
  {
    code: 'CSC 101',
    title: 'Computer Science Fundamentals & Digital Agri-Computing',
    facultyCode: 'FCMP',
    facultyName: 'Faculty of Computing Technology',
    level: '100 Level',
    units: 4,
    instructor: 'Dr. Edet M. Obot, MCPN',
    semester: 'First Semester',
    summary: 'Computational thinking, computer architecture, algorithmic decomposition, Python 3 foundations, and digital agriculture IoT workflows.',
    prerequisites: 'None (100L Core)',
    topics: ['Computing Architecture & Binary', 'Algorithms & Flowcharts', 'Python Programming Foundations', 'Agri-IoT, Networks & Cloud'],
  },
  {
    code: 'MTH 101',
    title: 'Elementary Mathematics I: Algebra, Vectors & Quantitative Methods',
    facultyCode: 'FAST',
    facultyName: 'Faculty of Applied Science & Technology',
    level: '100 Level',
    units: 3,
    instructor: 'Prof. Okon E. Udoh',
    semester: 'First Semester',
    summary: 'Sets, mathematical induction, sequences and series, binomial theorem, complex numbers, trigonometry, and vector algebra for scientific modeling.',
    prerequisites: 'None (100L Core)',
    topics: ['Set Theory & Mathematical Induction', 'Sequences, Series & Binomial Theorem', 'Complex Numbers & Trigonometry', 'Vectors, Matrices & Linear Systems'],
  },
  {
    code: 'PHY 101',
    title: 'General Physics I: Mechanics, Properties of Matter & Sensor Instrumentation',
    facultyCode: 'FAST',
    facultyName: 'Faculty of Applied Science & Technology',
    level: '100 Level',
    units: 3,
    instructor: 'Dr. Iniobong E. Udo',
    semester: 'First Semester',
    summary: 'SI measurement, kinematics, Newtonian dynamics, hydraulic pump power, Bernoulli fluid flow, thermal physics, and agricultural sensor calibration.',
    prerequisites: 'None (100L Core)',
    topics: ['SI Units & Measurement Error', 'Kinematics & Newton’s Laws', 'Work, Energy & Fluid Mechanics', 'Thermal Physics & Sensor Calibration'],
  },
  {
    code: 'CHM 101',
    title: 'General Chemistry I: Atomic Structure, Stoichiometry & Food-Agri Foundations',
    facultyCode: 'FFSN',
    facultyName: 'Faculty of Food Science & Nutrition',
    level: '100 Level',
    units: 3,
    instructor: 'Prof. Ekaette U. Ibok',
    semester: 'First Semester',
    summary: 'Atomic structure, chemical bonding, stoichiometry, molarity/ppm dilutions, soil liming acid-base equilibria, and redox chemistry in food systems.',
    prerequisites: 'None (100L Core)',
    topics: ['Atomic Structure & Periodic Trends', 'Chemical Bonding & Water Chemistry', 'Stoichiometry & Solution Dilutions', 'Acids, Bases, Buffers & Redox'],
  },
  {
    code: 'BIO 101',
    title: 'General Biology I: Cell Biology, Tropical Botany & Agro-Biodiversity',
    facultyCode: 'FAGR',
    facultyName: 'Faculty of Agriculture',
    level: '100 Level',
    units: 3,
    instructor: 'Dr. Nsikan M. Akpan',
    semester: 'First Semester',
    summary: 'Cell biology, microscopy, C3 vs. C4 photosynthesis, Mendelian crop genetics, Rhizobium nitrogen fixation, and Niger Delta agro-biodiversity.',
    prerequisites: 'None (100L Core)',
    topics: ['Cell Structure & Membrane Transport', 'Photosynthesis (C3/C4) & Respiration', 'Mitosis, Meiosis & Mendelian Genetics', 'Tropical Botany & Soil Microbiome'],
  },
  {
    code: 'ENG 101',
    title: 'Introduction to Engineering, Technical Drawing & Workshop Practice',
    facultyCode: 'FENG',
    facultyName: 'Faculty of Engineering & Technology',
    level: '100 Level',
    units: 3,
    instructor: 'Engr. Dr. Ubong A. Inyang, COREN',
    semester: 'First Semester',
    summary: 'COREN engineering ethics, orthographic and isometric projection, sectioning, CAD fundamentals, and hands-on campus workshop safety.',
    prerequisites: 'None (100L Core)',
    topics: ['Engineering Profession & COREN Ethics', 'Orthographic Projection (ISO)', 'Isometric Drawing, Sectioning & CAD', 'Workshop Safety, PPE & Fabrication'],
  },
  {
    code: 'EHS 101',
    title: 'Foundations of Environmental Health, Biosafety & Occupational Hygiene',
    facultyCode: 'FOHES',
    facultyName: 'Faculty of Occupational Health & Env.',
    level: '100 Level',
    units: 2,
    instructor: 'Dr. Akaninyene P. Udofia, NEBOSH',
    semester: 'First Semester',
    summary: 'One Health determinants, NIOSH Hierarchy of Controls, WHO/SON WASH standards, POME agro-waste remediation, and BSL-1/BSL-2 lab biosafety.',
    prerequisites: 'None (100L Core)',
    topics: ['Scope of Environmental & Occ. Health', 'NIOSH Hierarchy of Controls', 'Water Quality (WASH) & Agro-Waste', 'Lab Biosafety, SDS & ISO 45001'],
  },
  {
    code: 'ABM 101',
    title: 'Principles of Agribusiness, Farm Economics & Digital Enterprise',
    facultyCode: 'FAMT',
    facultyName: 'Faculty of Agribusiness & Management',
    level: '100 Level',
    units: 2,
    instructor: 'Prof. Kufre D. Essien',
    semester: 'First Semester',
    summary: 'Nigerian agricultural value chains, production microeconomics, gross-margin & break-even budgeting, cooperative finance, and digital agritech enterprise.',
    prerequisites: 'None (100L Core)',
    topics: ['Agribusiness Value-Chain Mapping', 'Microeconomics of Farm Production', 'Gross Margin & Break-Even Analysis', 'Cooperative Finance & Digital Enterprise'],
  },
];

export const SPORTS_DISCIPLINES = [
  { name: 'Football (Men & Women)', venue: 'FUATech Main Stadium Pitch', schedule: 'Mon, Wed, Fri • 4:00 PM', coach: 'Coach Mkpoikanke Udo', flagship: 'Vice-Chancellor’s Cup' },
  { name: 'Athletics (Track & Field)', venue: '400m Campus Athletic Track', schedule: 'Tue, Thu, Sat • 6:30 AM', coach: 'Coach Ekaette Okon', flagship: 'NUGA Qualifiers' },
  { name: 'Basketball', venue: 'Outdoor Floodlit Basketball Court', schedule: 'Tue, Thu • 4:30 PM', coach: 'Coach David Ekpo', flagship: 'Inter-Faculty League' },
  { name: 'Volleyball', venue: 'Student Recreation Arena', schedule: 'Mon, Wed • 4:30 PM', coach: 'Coach Grace Bassey', flagship: 'VC’s Cup Championship' },
  { name: 'Table Tennis', venue: 'Indoor Sports Pavilion', schedule: 'Daily • 3:00 PM – 7:00 PM', coach: 'Coach Samuel Inyang', flagship: 'NUGA Singles & Doubles' },
  { name: 'Lawn Tennis', venue: 'Twin Hard-Surface Tennis Courts', schedule: 'Tue, Thu, Sat • 7:00 AM', coach: 'Coach Iniobong Akpan', flagship: 'Dean’s Invitational' },
  { name: 'Badminton', venue: 'Indoor Multipurpose Hall', schedule: 'Mon, Wed, Fri • 5:00 PM', coach: 'Coach Utibe-Abasi Etim', flagship: 'Varsity Open' },
  { name: 'Chess & Scrabble', venue: 'Student Union Mind-Sports Lounge', schedule: 'Wed, Fri • 3:30 PM', coach: 'Dr. Ime Udofia (Patron)', flagship: 'National Varsity Chess' },
  { name: 'Taekwondo & Judo', venue: 'Martial Arts Dojo, Sports Complex', schedule: 'Tue, Thu • 5:00 PM', coach: 'Master Nsikan Essien', flagship: 'NUGA Combat Trials' },
  { name: 'Campus Fitness & Aerobics', venue: 'Ceremonial Quadrangle', schedule: 'Saturdays • 6:30 AM', coach: 'FUATech Wellness Team', flagship: 'Community Health Walk' },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Admissions',
    question: 'How do I apply for 2026/2027 undergraduate admission into FUATech?',
    answer:
      'Visit fuatech.edu.ng/undergraduate-admission, select your entry mode (Nigerian UTME, Direct Entry, or International), verify your contact via OTP, generate your Remita TSA screening RRR, and upload your JAMB & O’Level credentials. Ensure FUATech is selected as your First Choice on JAMB CAPS.',
  },
  {
    id: 'faq-2',
    category: 'Admissions',
    question: 'What is the minimum UTME cut-off mark for FUATech programmes?',
    answer:
      'Minimum UTME cut-off marks start at 180 for Faculty of Agriculture, 185–190 for Occupational Health, Food Science, Applied Sciences & Agribusiness, 200–210 for Engineering, and 215–220 for Computing Technology (Computer Science, Software Engineering, Cybersecurity).',
  },
  {
    id: 'faq-3',
    category: 'EduERP & Portal',
    question: 'How do I get my matriculation number and @student.fuatech.edu.ng email?',
    answer:
      'Once your provisional admission is approved by the Vice-Chancellor and your acceptance & sessional fees are reconciled by the Bursary on EduERP, the Registry automatically provisions your permanent matriculation number and Microsoft 365 @student.fuatech.edu.ng identity.',
  },
  {
    id: 'faq-4',
    category: 'EduERP & Portal',
    question: 'How does Form 01 course registration work on EduERP?',
    answer:
      'Sign in at fuatech.edu.ng/student-portal, navigate to Course Registration, review your preloaded NUC CCMAS core courses, add approved electives within the 24-unit semester ceiling, and submit. Your registered courses instantly unlock in the Hybrid LMS classroom.',
  },
  {
    id: 'faq-5',
    category: 'Fees & Remita',
    question: 'Does FUATech accept cash payments or bank transfers to individual accounts?',
    answer:
      'NO. FUATech enforces a strict Federal Treasury Single Account (TSA) Zero-Cash Policy. All fees must be paid exclusively through an official Remita RRR, Paystack, or Flutterwave checkout generated directly inside your EduERP portal.',
  },
  {
    id: 'faq-6',
    category: 'M365 Email & ICT',
    question: 'How do I activate my official Microsoft 365 (@fuatech.edu.ng) email?',
    answer:
      'Go to fuatech.edu.ng/m365, choose Staff (@fuatech.edu.ng) or Student (@student.fuatech.edu.ng), enter your university username, and complete first-time Microsoft Entra sign-in with Microsoft Authenticator MFA. For locked accounts, email support@fuatech.edu.ng or ict@fuatech.edu.ng.',
  },
  {
    id: 'faq-7',
    category: 'Transcripts & Verification',
    question: 'How can employers, embassies, or WES verify a FUATech degree or transcript?',
    answer:
      'Scan the 2D QR code printed on any FUATech certificate or e-transcript, or visit fuatech.edu.ng/verification to enter the Matriculation Number or Certificate Serial Number for instant SHA-256 cryptographic validation. Official queries may also be emailed to verification@fuatech.edu.ng.',
  },
  {
    id: 'faq-8',
    category: 'Transcripts & Verification',
    question: 'How long does official iTranscript processing take?',
    answer:
      'Student Copy PDF transcripts are generated digitally immediately upon payment and Registry verification. Official institutional copies to Nigerian universities, WES/ECE, or international institutions via DHL Express are dispatched within 3–5 working days. Contact transcript@fuatech.edu.ng for dispatch tracking.',
  },
  {
    id: 'faq-9',
    category: 'Campus Life',
    question: 'Is on-campus hostel accommodation available at Obio Akpa?',
    answer:
      'Yes. Modern student residence halls with solar backup power, clean borehole water, and campus Wi-Fi are allocated transparently through EduERP once sessional fees are reconciled. Contact studentaffairs@fuatech.edu.ng for special accommodation needs.',
  },
  {
    id: 'faq-10',
    category: 'Campus Life',
    question: 'How do I report a grievance or misconduct confidentially?',
    answer:
      'Use our 256-bit encrypted Complaints & Whistle-blowing Portal at fuatech.edu.ng/complaints. You may submit confidentially or in 100% Anonymous Mode and track resolution progress with your unique Ticket ID, or email complaints@fuatech.edu.ng / actu@fuatech.edu.ng.',
  },
];

export const STATIC_INSTITUTIONAL_PAGES: Record<
  string,
  { title: string; subtitle: string; category: string; sections: { heading: string; body: string[] }[]; cta?: { label: string; to: string } }
> = {
  'governing-council': {
    title: 'The Governing Council',
    subtitle: 'Statutory policy oversight, strategic governance, and institutional stewardship of FUATech.',
    category: 'University Governance',
    sections: [
      {
        heading: 'Constitutional Mandate',
        body: [
          'The Governing Council is the highest policy-making organ of the Federal University of Agriculture and Technology (FUATech), Obio Akpa, charged with the general control and superintendence of institutional policy, finances, and physical property.',
          'Working closely with the Vice-Chancellor, Prof. Joseph Essien, and the Registrar & Secretary to Council, Barr. Mfonabasi Isaiah, the Council ensures transparent alignment with Federal Ministry of Education, NUC, and TETFund standards.',
        ],
      },
      {
        heading: 'Standing Committees of Council',
        body: [
          'Finance & General Purposes Committee (F&GPC) — budget approval, TSA oversight, and capital allocation.',
          'Appointments & Promotions Committee (A&PC) — merit-based recruitment and professorial assessment.',
          'Tenders Board & Physical Development Committee — BPP-compliant campus infrastructure execution.',
        ],
      },
    ],
    cta: { label: 'View Transparency & Disclosures', to: '/transparency' },
  },
  organogram: {
    title: 'University Leadership Organogram',
    subtitle: 'Statutory governance hierarchy connecting Council, Senate, Principal Officers, Faculties, and Directorates.',
    category: 'University Governance',
    sections: [
      {
        heading: 'Governance & Executive Structure',
        body: [
          'Visitor: President & Commander-in-Chief of the Armed Forces, Federal Republic of Nigeria.',
          'Chancellor & Governing Council: Statutory oversight of policy, finance, and institutional strategy.',
          'Vice-Chancellor (Prof. Joseph Essien): Chief Executive and Academic Officer, Chairman of Senate.',
          'Principal Officers: Registrar (Barr. Mfonabasi Isaiah), University Bursar (Ndinanakenkpo Akai), and University Librarian (Dr. Mboutidem Umoh, Esq.).',
        ],
      },
      {
        heading: 'Academic & Administrative Divisions',
        body: [
          '7 Academic Faculties led by Deans across 40 NUC CCMAS degree programmes.',
          '6 Statutory Directorates (DICT, SAD, DAP, DOW, DPP, GST) and 7 Advanced Research Centres (CRAFT, CRAIR, CRCDS, CBSER, CRMEEST, TTIRC, AARC).',
        ],
      },
    ],
    cta: { label: 'Explore People & Staff Directory', to: '/people' },
  },
  anthem: {
    title: 'The Official FUATech Anthem',
    subtitle: 'Eco-innovation & Food Sustainability — celebrating scholarship, fertile land, and technological enterprise.',
    category: 'University Identity',
    sections: [
      {
        heading: 'Stanza I',
        body: [
          'Hail FUATech, proud beacon of our land, / In Obio Akpa where bright visions stand; / With fertile earth and science intertwined, / We forge the future for all humankind.',
        ],
      },
      {
        heading: 'Chorus',
        body: [
          'Eco-innovation, food sustainability! / Smart technology, excellence and integrity! / Rise O FUATech, shine across the globe, / Building Nigeria with wisdom and hope!',
        ],
      },
      {
        heading: 'Stanza II',
        body: [
          'From fields of harvest to the digital sky, / Our minds are sharpened and our standards high; / In labs and farms we innovate and lead, / Sustaining nations through each noble deed.',
        ],
      },
    ],
    cta: { label: 'Learn More About FUATech', to: '/about' },
  },
  'tech-hub': {
    title: 'FUATech Agri-Tech & Innovation Hub',
    subtitle: 'Connecting students, researchers, software engineers, and agripreneurs to build scalable African ventures.',
    category: 'Innovation & Enterprise',
    sections: [
      {
        heading: 'Venture Incubation & Maker Labs',
        body: [
          'Housed jointly by the Faculty of Computing Technology, Faculty of Engineering, and AARC, the FUATech Tech Hub provides co-working workspaces, high-speed campus fiber, cloud GPU credits, IoT hardware kits, and seed mentorship.',
          'Every academic session, student founders pitch climate-smart farming, food-processing, and digital finance prototypes to industry investors and development finance institutions.',
        ],
      },
    ],
    cta: { label: 'Explore Research Centres', to: '/research' },
  },
  scholarships: {
    title: 'Scholarships, NELFUND & Financial Aid',
    subtitle: 'Federal student loans, merit bursaries, and industry scholarships available to FUATech students.',
    category: 'Admissions & Aid',
    sections: [
      {
        heading: 'NELFUND Federal Student Loan Integration',
        body: [
          'As a Federal University, all matriculated FUATech undergraduates are eligible to apply for the Nigerian Education Loan Fund (NELFUND) covering institutional fees and monthly upkeep stipends.',
          'Studentship verification is automatically synchronized between FUATech EduERP and the national NELFUND portal.',
        ],
      },
      {
        heading: 'Merit & Industry Bursaries',
        body: [
          'Vice-Chancellor’s First-Class Scholars Award (CGPA ≥ 4.50) — automatic recognition on Senate honours roll.',
          'Federal Government Scholarship Board, Akwa Ibom State Bursary, MTN Foundation STEM Scholarship, and NNPC/SEPLAT Undergraduate Awards.',
        ],
      },
    ],
    cta: { label: 'Apply for Admission', to: '/undergraduate-admission' },
  },
  recruitment: {
    title: 'Careers & Academic Recruitment',
    subtitle: 'Join FUATech’s pioneer academic faculty, engineering technologists, and administrative professionals.',
    category: 'Careers',
    sections: [
      {
        heading: 'Equal Opportunity Federal Employer',
        body: [
          'All official FUATech recruitment notices are published exclusively on fuatech.edu.ng/media and national dailies. FUATech never charges fees for job applications.',
          'Inquiries regarding faculty fellowships, visiting professorships, or adjunct appointments should be directed to registrar@fuatech.edu.ng or careers@fuatech.edu.ng.',
        ],
      },
    ],
    cta: { label: 'View Latest Official Circulars', to: '/media' },
  },
  counseling: {
    title: 'Guidance, Counseling & Career Services',
    subtitle: 'Holistic academic advising, mental wellness, SIWES placement, and career readiness.',
    category: 'Student Support',
    sections: [
      {
        heading: 'Dedicated Student Support',
        body: [
          'Operated under the Student Affairs Division (SAD), the Counseling & Career Centre offers confidential personal counseling, study-skills coaching, CV clinics, and employer recruitment drives.',
          'Reach the desk directly via counseling@fuatech.edu.ng or studentaffairs@fuatech.edu.ng.',
        ],
      },
    ],
    cta: { label: 'Visit Student Affairs Division', to: '/sad' },
  },
  alumni: {
    title: 'FUATech Alumni & Friends Network',
    subtitle: 'Lifelong connection to Obio Akpa — mentoring students, funding research, and advancing global impact.',
    category: 'Community',
    sections: [
      {
        heading: 'Pioneer Community & Lifelong Services',
        body: [
          'Graduates and friends of FUATech enjoy permanent access to iTranscript ordering, instant QR credential verification, research collaborations, and annual homecoming summits.',
        ],
      },
    ],
    cta: { label: 'Order Official E-Transcript', to: '/transcript' },
  },
};
