export interface AcademicOrLibraryPosition {
  sn: string;
  position: string;
  scale: string;
  qualification: string;
  requiresProfessionalBody?: string;
}

export interface NonTeachingPosition {
  sn: number;
  position: string;
  gl: number;
  scale: 'CONTISS' | 'CONMESS' | 'CONHESS';
  qualification: string;
  requiresProfessionalBody?: string;
}

export type RecruitmentCategory = 'Academic Staff' | 'Library Staff' | 'Non-Teaching Staff';

export const ACADEMIC_POSITIONS: AcademicOrLibraryPosition[] = [
  {
    sn: '(i)',
    position: 'Professor',
    scale: 'CONUASS 7',
    qualification:
      'Applicants should possess a PhD in the relevant field, with at least twelve (12) years post-qualification experience in teaching and research in a University, or at least three (3) years as an Associate Professor.',
  },
  {
    sn: '(ii)',
    position: 'Associate Professor',
    scale: 'CONUASS 6',
    qualification:
      'Applicants should possess a PhD in the relevant field, with at least nine (9) years post-qualification experience in teaching and research in a University, or at least three (3) years as a Senior Lecturer.',
  },
  {
    sn: '(iii)',
    position: 'Senior Lecturer',
    scale: 'CONUASS 5',
    qualification:
      'Applicants should possess a PhD degree in the relevant field, with a minimum of six (6) years post-qualification experience in teaching and research in a University, or at least three (3) years as a Lecturer I.',
  },
  {
    sn: '(iv)',
    position: 'Lecturer I',
    scale: 'CONUASS 4',
    qualification:
      'Applicants should possess a PhD degree in the relevant field, with at least three (3) years cognate experience in a University.',
  },
  {
    sn: '(v)',
    position: 'Lecturer II',
    scale: 'CONUASS 3',
    qualification:
      "Applicants should possess a PhD degree in the relevant field; or a Master's degree with at least three (3) years cognate experience in a University.",
  },
  {
    sn: '(vi)',
    position: 'Assistant Lecturer',
    scale: 'CONUASS 2',
    qualification: "Applicants should possess a Master's degree in the relevant field.",
  },
];

export const LIBRARY_POSITIONS: AcademicOrLibraryPosition[] = [
  {
    sn: '1',
    position: 'Senior Librarian',
    scale: 'CONUASS 5',
    qualification:
      "Applicants should possess a PhD degree in Library and Information Science or a relevant field, with a minimum of six (6) years post-qualification experience in a University or comparable library. Evidence of scholarly publications and professional registration with the Librarians' Registration Council of Nigeria (LRCN) is required.",
    requiresProfessionalBody: 'LRCN Registration Number',
  },
  {
    sn: '2',
    position: 'Librarian I',
    scale: 'CONUASS 4',
    qualification:
      "Applicants should possess a PhD degree in Library and Information Science or a relevant field, with a minimum of three (3) years post-qualification experience in a University or comparable library. Evidence of scholarly publications and professional registration with the Librarians' Registration Council of Nigeria (LRCN) is required.",
    requiresProfessionalBody: 'LRCN Registration Number',
  },
  {
    sn: '3',
    position: 'Librarian II',
    scale: 'CONUASS 3',
    qualification:
      "Applicants should possess a PhD degree in Library and Information Science; or a Master's degree with at least three (3) years cognate experience in a University or comparable library. Professional registration with the Librarians' Registration Council of Nigeria (LRCN) is required.",
    requiresProfessionalBody: 'LRCN Registration Number',
  },
  {
    sn: '4',
    position: 'Assistant Librarian',
    scale: 'CONUASS 2',
    qualification:
      "Applicants should possess a Master's degree in Library and Information Science, with a good first degree in the relevant discipline. Professional registration with the Librarians' Registration Council of Nigeria (LRCN) will be an added advantage.",
    requiresProfessionalBody: 'LRCN Registration (Optional)',
  },
];

export const NON_TEACHING_POSITIONS: NonTeachingPosition[] = [
  {
    sn: 1,
    position: 'Assistant Registrar',
    gl: 9,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree, not below Second Class Lower Division, in Humanities, Social Sciences, Management Sciences or a relevant discipline, with a minimum of six (6) years cognate experience in a University or comparable institution. A relevant postgraduate or professional qualification will be an added advantage.",
  },
  {
    sn: 2,
    position: 'Administrative Officer I',
    gl: 8,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree, not below Second Class Lower Division, in Public Administration, Political Science, Business Administration or a relevant discipline, with a minimum of three (3) years cognate experience.",
  },
  {
    sn: 3,
    position: 'Administrative Officer II',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree, not below Second Class Lower Division, in Public Administration, Political Science, Business Administration or a relevant discipline.",
  },
  {
    sn: 4,
    position: 'Accountant I',
    gl: 8,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Accounting, Finance or a relevant discipline, and a professional certification from ICAN, ANAN or ACCA, with a minimum of three (3) years cognate experience.",
    requiresProfessionalBody: 'ICAN / ANAN / ACCA Membership No.',
  },
  {
    sn: 5,
    position: 'Accountant II',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Accounting, Finance or a relevant discipline. A professional certification from ICAN, ANAN or ACCA will be an added advantage.",
    requiresProfessionalBody: 'ICAN / ANAN / ACCA (Optional)',
  },
  {
    sn: 6,
    position: 'Internal Auditor I',
    gl: 8,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Accounting, Finance or a relevant discipline, and a professional certification from ICAN, ANAN or ACCA, with a minimum of three (3) years cognate experience.",
    requiresProfessionalBody: 'ICAN / ANAN / ACCA Membership No.',
  },
  {
    sn: 7,
    position: 'Internal Auditor II',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Accounting, Finance or a relevant discipline.",
  },
  {
    sn: 8,
    position: 'Principal Procurement Officer II',
    gl: 11,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Procurement, Supply Chain Management, Business Administration or a relevant discipline, with a minimum of five (5) years cognate experience. Relevant professional certification will be an added advantage.",
    requiresProfessionalBody: 'CIPSMN / BPP Certification (Optional)',
  },
  {
    sn: 9,
    position: 'Procurement Officer II',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Procurement, Supply Chain Management, Business Administration or a relevant discipline.",
  },
  {
    sn: 10,
    position: 'Physical Planning Officer II',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Architecture, Building Technology, Urban and Regional Planning or a relevant discipline. Registration with the relevant professional body will be an added advantage.",
    requiresProfessionalBody: 'ARCON / CORBON / TOPREC (Optional)',
  },
  {
    sn: 11,
    position: 'Engineer (Works Officer)',
    gl: 8,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Civil, Mechanical, Electrical Engineering or a related discipline, with relevant professional registration and a minimum of three (3) years cognate experience.",
    requiresProfessionalBody: 'COREN Registration Number',
  },
  {
    sn: 12,
    position: 'Medical Officer I',
    gl: 9,
    scale: 'CONMESS',
    qualification:
      'Applicants should possess an MBBS or equivalent qualification, registrable with the Medical and Dental Council of Nigeria (MDCN), with a minimum of three (3) years cognate experience.',
    requiresProfessionalBody: 'MDCN Registration / Practising Licence',
  },
  {
    sn: 13,
    position: 'Nursing Officer I',
    gl: 8,
    scale: 'CONHESS',
    qualification:
      'Applicants should possess a B.Sc. Nursing or RN/RM qualification, with registration with the Nursing and Midwifery Council of Nigeria (NMCN), and a minimum of three (3) years cognate experience.',
    requiresProfessionalBody: 'NMCN Registration / Licence',
  },
  {
    sn: 14,
    position: 'Senior Laboratory/Engineering Technician',
    gl: 9,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an HND, not below Lower Credit, in Science Laboratory Technology, Engineering or a relevant discipline, with a minimum of three (3) years cognate experience.',
  },
  {
    sn: 15,
    position: 'Laboratory/Engineering Technologist I',
    gl: 8,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an HND, not below Lower Credit, in Science Laboratory Technology, Engineering or a relevant discipline, with a minimum of three (3) years cognate experience.',
  },
  {
    sn: 16,
    position: 'Laboratory/Engineering Technologist II',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an HND, not below Lower Credit, in Science Laboratory Technology, Engineering or a relevant discipline.',
  },
  {
    sn: 17,
    position: 'Medical Laboratory Scientist II',
    gl: 7,
    scale: 'CONHESS',
    qualification:
      'Applicants should possess a good degree in Medical Laboratory Science, registrable with the Medical Laboratory Science Council of Nigeria (MLSCN).',
    requiresProfessionalBody: 'MLSCN Registration Number',
  },
  {
    sn: 18,
    position: 'Medical Records Officer II',
    gl: 7,
    scale: 'CONHESS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Health Information Management, Medical Records Administration or a relevant discipline. Professional registration with the appropriate regulatory body is required.",
    requiresProfessionalBody: 'HRORBN Registration Number',
  },
  {
    sn: 19,
    position: 'Higher Executive Officer (Accounts)',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an HND, not below Lower Credit, in Accounting, Finance or a relevant discipline.',
  },
  {
    sn: 20,
    position: 'Executive Officer (Accounts)',
    gl: 6,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an OND, not below Lower Credit, in Accounting, Finance or a relevant discipline.',
  },
  {
    sn: 21,
    position: 'Environmental Officer I',
    gl: 8,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Environmental Science, Environmental Management, Environmental Biology, Ecology or a relevant discipline, with a minimum of three (3) years cognate experience.",
  },
  {
    sn: 22,
    position: 'Environmental Officer II',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Environmental Science, Environmental Management, Environmental Biology, Ecology or a relevant discipline.",
  },
  {
    sn: 23,
    position: 'Farm Officer I',
    gl: 8,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an HND, not below Lower Credit, in Agriculture, Agricultural Science, Crop Science, Animal Science or a relevant discipline, with a minimum of three (3) years cognate experience.',
  },
  {
    sn: 24,
    position: 'Farm Officer II',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an HND, not below Lower Credit, in Agriculture, Agricultural Science, Crop Science, Animal Science or a relevant discipline.',
  },
  {
    sn: 25,
    position: 'Confidential Secretary I',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an HND, not below Lower Credit, in Secretarial Studies, Office Technology and Management or a relevant discipline, with proficiency in computer applications and a minimum of three (3) years cognate experience.',
  },
  {
    sn: 26,
    position: 'System Analyst II/System Programmer II',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a good Bachelor's degree or HND, not below Second Class Lower Division or Lower Credit, respectively, in Computer Science, Engineering, Information Technology or a relevant discipline.",
  },
  {
    sn: 27,
    position: 'Higher Store Officer',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an HND, not below Lower Credit, in Purchasing and Supply, Stores Management, Business Administration or a relevant discipline.',
  },
  {
    sn: 28,
    position: 'Higher Library Officer',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an HND, not below Lower Credit, in Library and Information Science or a relevant discipline.',
  },
  {
    sn: 29,
    position: 'Computer Operator II',
    gl: 5,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess an OND, not below Lower Credit, in Computer Science, Information Technology or a relevant discipline, with practical computer operating skills.',
  },
  {
    sn: 30,
    position: 'Fireman',
    gl: 7,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess a minimum of five (5) credits in relevant subjects in WASSCE, NECO or equivalent, with relevant training or certification in firefighting, safety and emergency response. A recognised certificate in fire safety will be an added advantage.',
  },
  {
    sn: 31,
    position: 'Electrician/Welder (Craftsman I)',
    gl: 4,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess a relevant trade test certificate or equivalent qualification in Electrical Installation or Welding, with practical experience in the relevant trade.',
  },
  {
    sn: 32,
    position: 'Carpenter (Craftsman I)',
    gl: 4,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess a relevant trade test certificate or equivalent qualification in Carpentry and Joinery, with practical experience in the relevant trade.',
  },
  {
    sn: 33,
    position: 'Driver/Mechanic I',
    gl: 4,
    scale: 'CONTISS',
    qualification:
      "Applicants should possess a valid driver's licence, relevant trade test certificate or equivalent qualification in Motor Vehicle Mechanics, with practical driving and vehicle maintenance experience.",
  },
  {
    sn: 34,
    position: 'Clerical Officer',
    gl: 3,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess a minimum of five (5) credits in WASSCE, NECO or equivalent, including English Language, with relevant clerical and basic computer skills.',
  },
  {
    sn: 35,
    position: 'Medical Health Assistant (Porters)',
    gl: 3,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess a minimum of three (3) credits in WASSCE, NECO or equivalent, with the ability to communicate effectively and perform assigned duties in a healthcare environment.',
  },
  {
    sn: 36,
    position: 'Security Officer',
    gl: 3,
    scale: 'CONTISS',
    qualification:
      'Applicants should possess a minimum of five (5) credits in WASSCE, NECO or equivalent. Previous experience in security services or relevant security training will be an added advantage.',
  },
];

export const HIRING_DEPARTMENTS: string[] = [
  'Microbiology',
  'Biotechnology',
  'Science Laboratory Technology',
  'Biochemistry',
  'Industrial Mathematics',
  'Industrial Chemistry',
  'Physics with Electronics',
  'Information Technology',
  'Computer Science',
  'Software Engineering',
  'Food Science and Technology',
  'Forest Resources and Wildlife Management',
  'Animal Science',
  'Crop Science',
  'Soil Science',
  'Agricultural and Bioresource Engineering',
  'Civil Engineering',
  'Mechanical Engineering',
  'Electrical and Electronics Engineering',
  'Public Health',
  'Environmental Management and Toxicology',
  'Accounting',
  'Economics',
  'Business Administration',
  'Counselling, Ethical and General Studies',
];

export const NIGERIAN_STATES: string[] = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT - Abuja', 'Gombe',
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau',
  'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];
