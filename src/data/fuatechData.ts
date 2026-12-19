export interface CourseEnrollment {
  code: string;
  title: string;
  units: number;
  type: 'CORE' | 'ELECTIVE' | 'PRACTICUM' | 'GST';
  lecturer: string;
  caScore: number;   // Max 30
  examScore: number; // Max 70
  hodLocked: boolean;
}

export interface ElectiveOption {
  code: string;
  title: string;
  units: number;
  lecturer: string;
}

export interface FeeItem {
  id: string;
  description: string;
  session: string;
  amount: number;
  rrr: string;
  gateway: 'Remita TSA' | 'Paystack' | 'Flutterwave';
  status: 'PAID' | 'PENDING';
  paidDate?: string;
  receiptNo?: string;
}

export interface ClearanceUnit {
  unit: string;
  officer: string;
  status: 'CLEARED' | 'PENDING';
  clearedDate?: string;
  remark: string;
}

export interface LMSModule {
  id: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  keyConcepts: string[];
  practicalTask: string;
  lectureNotes: string[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface FacultyCourseLMS {
  facultyId: string;
  facultyCode: string;
  facultyName: string;
  courseCode: string;
  courseTitle: string;
  programme: string;
  units: number;
  coordinator: string;
  coordinatorTitle: string;
  overview: string;
  labFacility: string;
  aiPrompts: { label: string; answer: string }[];
  modules: LMSModule[];
}

export interface FacultyInfo {
  id: string;
  code: string;
  name: string;
  shortName: string;
  dean: string;
  deanEmail: string;
  flagshipProgramme: string;
  degreeAward: string;
  flagshipCourseCode: string;
  flagshipCourseTitle: string;
  duration: string;
  utmeCutOff: number;
  quota: number;
  admittedCount: number;
  description: string;
  accentColor: string;
  demoMatricNo: string;
}

export interface StudentRecord {
  id: string;
  matricNo: string;
  fullName: string;
  gender: 'Male' | 'Female';
  stateOfOrigin: string;
  lga: string;
  email: string; // matricno@student.fuatech.edu.ng
  phone: string;
  avatarInitials: string;
  avatarBg: string;
  degreeAward: string;
  programme: string;
  department: string;
  facultyId: string;
  facultyName: string;
  facultyCode: string;
  level: string;
  entryMode: 'UTME' | 'Direct Entry';
  session: string;
  levelAdviser: string;
  jambRegNo: string;
  aggregateScore: number;
  hostel: {
    hallName: string;
    block: string;
    room: string;
    bedSpace: string;
  };
  examDocket: {
    cbtCenter: string;
    seatNumber: string;
    biometricId: string;
    clearanceCode: string;
  };
  practicum: {
    type: string;
    partnerInstitution: string;
    supervisor: string;
    score: number;
    status: 'CERTIFIED & CLEARED' | 'IN PROGRESS';
    hoursLogged: string;
  };
  courses: CourseEnrollment[];
  electivesPool: ElectiveOption[];
  fees: FeeItem[];
  graduationClearance: ClearanceUnit[];
  convocationStatus: 'SENATE APPROVED' | 'ELIGIBLE — PENDING CLEARANCE';
  certificateSerial: string;
  verificationHash: string;
  confermentDate: string;
  lmsCompletedModules: string[];
  lmsQuizScores: Record<string, boolean>;
}

export type ApprovalStage =
  | 'Screening Officer'
  | 'Admission Officer'
  | 'Faculty Officer'
  | 'Registrar'
  | 'Vice-Chancellor'
  | 'Admission Released';

export const APPROVAL_STAGES: ApprovalStage[] = [
  'Screening Officer',
  'Admission Officer',
  'Faculty Officer',
  'Registrar',
  'Vice-Chancellor',
  'Admission Released',
];

export interface AdmissionApplicant {
  id: string;
  jambRegNo: string;
  fullName: string;
  gender: 'Male' | 'Female';
  stateOfOrigin: string;
  lga: string;
  phone: string;
  facultyId: string;
  facultyCode: string;
  facultyName: string;
  programme: string;
  degreeAward: string;
  entryMode: 'UTME' | 'Direct Entry';
  utmeScore: number;
  olevelPoints: number;
  aggregateScore: number;
  quotaCategory: 'Merit' | 'Catchment' | 'ELDS';
  approvalStage: ApprovalStage;
  acceptancePaid: boolean;
  acceptanceRRR: string;
  ocrVerified: boolean;
  allocatedMatricNo?: string;
  allocatedEmail?: string;
  submittedDate: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  module: string;
  reference: string;
}

export const UNIVERSITY_PROFILE = {
  name: 'Federal University of Agriculture and Technology',
  shortName: 'FUATech',
  location: 'Obio Akpa, Oruk Anam LGA, Akwa Ibom State, Nigeria',
  motto: 'Eco-innovation & Food Sustainability',
  tagline: 'Technology for Smart Agriculture & Sustainable Food Security',
  established: '2025',
  session: '2026/2027',
  websiteDomain: 'fuatech.edu.ng',
  portalDomain: 'eportal.fuatech.edu.ng',
  emailDomain: 'student.fuatech.edu.ng',
  viceChancellor: 'Prof. Joseph Essien',
  registrar: 'Barr. Mfonabasi Isaiah',
  bursar: 'Ndinanakenkpo Akai',
  librarian: 'Dr. Mboutidem Umoh, Esq.',
  ictDirector: 'Engr. Dr. Anietie O. Udoh, FNCS',
  pmb: 'P.M.B. 1018, Obio Akpa, Akwa Ibom State',
};

export const FACULTIES: FacultyInfo[] = [
  {
    id: 'fast',
    code: 'FAST',
    name: 'Faculty of Applied Sciences and Technology',
    shortName: 'Applied Sciences & Tech',
    dean: 'Prof. Ekaette U. Ibok',
    deanEmail: 'dean.fast@fuatech.edu.ng',
    flagshipProgramme: 'B.Sc. Biotechnology & Molecular Food Science',
    degreeAward: 'B.Sc.',
    flagshipCourseCode: 'BTC 401',
    flagshipCourseTitle: 'Applied Agricultural Biotechnology & Food Bioprocessing',
    duration: '4 Years (UTME) / 3 Years (DE)',
    utmeCutOff: 190,
    quota: 240,
    admittedCount: 218,
    description:
      'Advancing genomic crop improvement, industrial fermentation, food biosafety, and laboratory diagnostics for sustainable agro-industrial ecosystems.',
    accentColor: '#006B3C',
    demoMatricNo: 'FUAT2026AST001',
  },
  {
    id: 'feng',
    code: 'FENG',
    name: 'Faculty of Engineering',
    shortName: 'Engineering',
    dean: 'Prof. Engr. Iniobong E. Ukpong, FNSE',
    deanEmail: 'dean.feng@fuatech.edu.ng',
    flagshipProgramme: 'B.Eng. Agricultural & Bioresources Engineering',
    degreeAward: 'B.Eng.',
    flagshipCourseCode: 'ABE 402',
    flagshipCourseTitle: 'Precision Irrigation, Mechatronics & Smart Farm Machinery',
    duration: '5 Years (UTME) / 4 Years (DE)',
    utmeCutOff: 210,
    quota: 220,
    admittedCount: 204,
    description:
      'Designing solar-powered precision irrigation networks, post-harvest cold-chain machinery, renewable bio-energy reactors, and autonomous agricultural systems.',
    accentColor: '#9a701c',
    demoMatricNo: 'FUAT2026ENG001',
  },
  {
    id: 'fagr',
    code: 'FAGR',
    name: 'Faculty of Agriculture',
    shortName: 'Agriculture',
    dean: 'Prof. Bassey A. Ekpenyong',
    deanEmail: 'dean.fagr@fuatech.edu.ng',
    flagshipProgramme: 'B.Agric. Sustainable Agronomy & Smart Crop Production',
    degreeAward: 'B.Agric.',
    flagshipCourseCode: 'AGR 405',
    flagshipCourseTitle: 'Climate-Resilient Agroecology & Precision Crop Systems',
    duration: '5 Years (UTME) / 4 Years (DE)',
    utmeCutOff: 180,
    quota: 320,
    admittedCount: 296,
    description:
      'Pioneering climate-smart oil palm, cassava, aquaculture, and livestock systems anchored in Obio Akpa’s fertile Niger Delta agricultural corridor.',
    accentColor: '#006B3C',
    demoMatricNo: 'FUAT2026AGR001',
  },
  {
    id: 'fohes',
    code: 'FOHES',
    name: 'Faculty of Occupational Health and Environmental Sustainability',
    shortName: 'Occupational Health & Env.',
    dean: 'Prof. Imaobong S. Umoh',
    deanEmail: 'dean.fohes@fuatech.edu.ng',
    flagshipProgramme: 'B.Sc. Environmental Sustainability & Occupational Health',
    degreeAward: 'B.Sc.',
    flagshipCourseCode: 'EHS 403',
    flagshipCourseTitle: 'Agro-Industrial Toxicology, HSE Auditing & Carbon Accounting',
    duration: '4 Years (UTME) / 3 Years (DE)',
    utmeCutOff: 185,
    quota: 180,
    admittedCount: 162,
    description:
      'Protecting agricultural workforces, coastal biodiversity, watershed remediation, and circular waste-to-wealth environmental compliance.',
    accentColor: '#005a32',
    demoMatricNo: 'FUAT2026OHS001',
  },
  {
    id: 'fcdt',
    code: 'FCDT',
    name: 'Faculty of Computing and Digital Transformation',
    shortName: 'Computing & Digital Trans.',
    dean: 'Prof. Nsikak O. Akpan, FNCS',
    deanEmail: 'dean.fcdt@fuatech.edu.ng',
    flagshipProgramme: 'B.Sc. Computer Science & Digital Agri-Systems',
    degreeAward: 'B.Sc.',
    flagshipCourseCode: 'CSC 404',
    flagshipCourseTitle: 'Applied Machine Learning, IoT Telemetry & Digital Twins',
    duration: '4 Years (UTME) / 3 Years (DE)',
    utmeCutOff: 220,
    quota: 260,
    admittedCount: 249,
    description:
      'Building AI crop-yield forecasting, satellite remote sensing, blockchain food traceability, and resilient enterprise software infrastructure.',
    accentColor: '#004d2b',
    demoMatricNo: 'FUAT2026CDT001',
  },
  {
    id: 'fmgt',
    code: 'FMGT',
    name: 'Faculty of Management Technology',
    shortName: 'Management Technology',
    dean: 'Prof. Kufre D. Essien',
    deanEmail: 'dean.fmgt@fuatech.edu.ng',
    flagshipProgramme: 'B.Tech. Agribusiness Finance & Management Technology',
    degreeAward: 'B.Tech.',
    flagshipCourseCode: 'MGT 406',
    flagshipCourseTitle: 'Agricultural Value-Chain Analytics & Tech Venture Governance',
    duration: '4 Years (UTME) / 3 Years (DE)',
    utmeCutOff: 195,
    quota: 200,
    admittedCount: 184,
    description:
      'Training tech-savvy agribusiness executives, commodity exchange strategists, supply-chain economists, and innovation-hub founders.',
    accentColor: '#C8962A',
    demoMatricNo: 'FUAT2026MGT001',
  },
];

export const LMS_COURSES: FacultyCourseLMS[] = [
  {
    facultyId: 'fast',
    facultyCode: 'FAST',
    facultyName: 'Faculty of Applied Sciences and Technology',
    courseCode: 'BTC 401',
    courseTitle: 'Applied Agricultural Biotechnology & Food Bioprocessing',
    programme: 'B.Sc. Biotechnology & Molecular Food Science',
    units: 4,
    coordinator: 'Dr. Unyime E. Etuk',
    coordinatorTitle: 'Senior Lecturer, Molecular Biology & Bioprocessing',
    overview:
      'Explores tissue culture propagation, CRISPR-assisted drought tolerance, microbial fermentation kinetics, and NAFDAC/HACCP food safety validation for tropical crops.',
    labFacility: 'FUATech Molecular Genomics & Bioprocess Wet Lab (Block A)',
    aiPrompts: [
      {
        label: 'Explain fermentation bioreactor scaling for cassava starch',
        answer:
          'In BTC 401 Module 02, scaling cassava enzymatic liquefaction from a 5L benchtop bioreactor to a 5,000L pilot vessel preserves impeller tip speed and oxygen transfer coefficient (kLa). Maintaining pH 5.6 and 60°C with alpha-amylase yields 94% dextrose conversion while avoiding thermal shear.',
      },
      {
        label: 'How does HACCP apply to Obio Akpa palm oil processing?',
        answer:
          'Critical Control Points (CCPs) include fresh fruit bunch sterilization (130°C to halt lipase free fatty acid spikes), clarification moisture removal (<0.15% moisture), and food-grade stainless storage to meet SON and export quality thresholds.',
      },
    ],
    modules: [
      {
        id: 'btc-m1',
        number: '01',
        title: 'Plant Tissue Culture & Disease-Free Seedling Micropropagation',
        duration: '45 mins + Wet Lab',
        summary: 'Meristem culture protocols for high-yield Akwa Ibom cassava, plantain, and oil palm clones.',
        keyConcepts: ['Murashige & Skoog Media', 'Callus Induction', 'Somatic Embryogenesis', 'Hardening Greenhouse'],
        practicalTask: 'Prepare 500 mL autoclaved MS medium with 2.0 mg/L BAP and log 14-day shoot multiplication index.',
        lectureNotes: [
          'Meristem tip excision (0.2–0.5 mm) eliminates mosaic virus vectors while preserving elite cultivar genetics.',
          'Auxin-to-cytokinin ratios govern morphogenesis: high cytokinin promotes shoot proliferation; high auxin triggers rooting.',
          'Acclimatization in humidified cocopeat tunnels bridges sterile in-vitro plantlets to field conditions in Obio Akpa.',
        ],
        quiz: {
          question: 'Which hormone balance primarily stimulates shoot proliferation during micropropagation?',
          options: [
            'High Cytokinin to Low Auxin ratio',
            'High Abscisic Acid to Low Gibberellin ratio',
            'Pure Ethylene saturation in dark chamber',
            'Zero macronutrients in agar matrix',
          ],
          correctIndex: 0,
          explanation: 'A higher cytokinin-to-auxin ratio promotes axillary and adventitious shoot multiplication on MS medium.',
        },
      },
      {
        id: 'btc-m2',
        number: '02',
        title: 'Industrial Fermentation & Enzyme Bioprocessing',
        duration: '50 mins + Pilot Reactor',
        summary: 'Continuous and fed-batch bioprocessing for organic acids, bio-ethanol, and fortified food starters.',
        keyConcepts: ['Monod Growth Kinetics', 'Fed-Batch Control', 'Downstream Ultrafiltration', 'kLa Mass Transfer'],
        practicalTask: 'Model specific growth rate (μ) from optical density readings collected every 2 hours in the 10L fermenter.',
        lectureNotes: [
          'Fed-batch fermentation prevents substrate inhibition while achieving high cell densities above 80 g/L dry weight.',
          'Enzymatic hydrolysis of tropical tubers lowers energy overhead compared to acid hydrolysis and prevents furfural toxins.',
        ],
        quiz: {
          question: 'Why is fed-batch operation preferred over batch fermentation for high-density bioprocessing?',
          options: [
            'It prevents substrate inhibition and catabolite repression',
            'It eliminates the need for sterile aeration',
            'It stops microbial exponential growth completely',
            'It requires no pH or temperature probes',
          ],
          correctIndex: 0,
          explanation: 'Controlled nutrient feeding keeps substrate concentration below inhibitory thresholds while sustaining optimal yield.',
        },
      },
      {
        id: 'btc-m3',
        number: '03',
        title: 'Molecular Diagnostics, PCR & Food Biosafety (HACCP)',
        duration: '40 mins + Diagnostics',
        summary: 'Detecting aflatoxins, foodborne pathogens, and GMO markers using quantitative PCR and rapid ELISA strips.',
        keyConcepts: ['qPCR Amplification', 'Aflatoxin ELISA', 'HACCP 7 Principles', 'Traceability Batch Codes'],
        practicalTask: 'Draft a 7-point HACCP plan for a packaged garri and cassava flour mill.',
        lectureNotes: [
          'Real-time qPCR detects Salmonella and mycotoxigenic Aspergillus species within 2 hours versus 72-hour plating.',
          'Every certified batch receives a digital lot hash linking laboratory safety clearance to supply-chain dispatch.',
        ],
        quiz: {
          question: 'What is the primary goal of establishing Critical Limits in a HACCP food safety plan?',
          options: [
            'Define measurable boundaries separating acceptable from unsafe food',
            'Maximize marketing packaging gloss',
            'Eliminate routine microbial sampling',
            'Delay cold-chain dispatch times',
          ],
          correctIndex: 0,
          explanation: 'Critical limits (e.g., core temperature, pH, moisture) establish objective pass/fail safety thresholds at each CCP.',
        },
      },
    ],
  },
  {
    facultyId: 'feng',
    facultyCode: 'FENG',
    facultyName: 'Faculty of Engineering',
    courseCode: 'ABE 402',
    courseTitle: 'Precision Irrigation, Mechatronics & Smart Farm Machinery',
    programme: 'B.Eng. Agricultural & Bioresources Engineering',
    units: 4,
    coordinator: 'Engr. Dr. Ubong A. Inyang, COREN',
    coordinatorTitle: 'Associate Professor, Bioresources & Mechatronics',
    overview:
      'Integrates solar-pumped drip hydraulics, soil-moisture PLC actuation, tractor power-take-off dynamics, and post-harvest solar drying engineering.',
    labFacility: 'FUATech Smart Mechanisation & Hydraulics Workshop (Engr. Complex)',
    aiPrompts: [
      {
        label: 'Size a solar drip pump for a 5-hectare Obio Akpa vegetable plot',
        answer:
          'At peak crop evapotranspiration (ETc = 5.5 mm/day), 5 hectares require 275 m³/day. With 5.2 peak sun hours in Akwa Ibom and 35m Total Dynamic Head (TDH), a 7.5 kW solar submersible array paired with an MPPT VFD inverter delivers 53 m³/hr with 92% emitter uniformity.',
      },
      {
        label: 'How do hydraulic pressure-compensating drippers prevent uneven yields?',
        answer:
          'Silicon diaphragms inside PC emitters flex dynamically across 0.5–3.5 bar inlet variations, maintaining an exact 2.0 L/hr discharge even across gently sloped Obio Akpa terrain.',
      },
    ],
    modules: [
      {
        id: 'abe-m1',
        number: '01',
        title: 'Solar-Powered Drip Hydraulics & Total Dynamic Head (TDH)',
        duration: '50 mins + Field Hydraulics',
        summary: 'Pump sizing, Hazen-Williams friction losses, and emitter uniformity across multi-hectare farm blocks.',
        keyConcepts: ['Crop Evapotranspiration (ETc)', 'Total Dynamic Head', 'Hazen-Williams Equation', 'Emission Uniformity'],
        practicalTask: 'Compute mainline PVC friction head loss and size the PV array for Block C Demonstration Farm.',
        lectureNotes: [
          'Drip irrigation raises water-use efficiency from 45% (furrow) to over 90% while enabling precise fertigation.',
          'Total Dynamic Head sums static lift, operating emitter pressure (10–15 m), and manifold friction losses.',
        ],
        quiz: {
          question: 'Which engineering metric measures how evenly water is delivered across drip emitters in a farm block?',
          options: [
            'Emission Uniformity (EU)',
            'Specific Gravity Ratio',
            'Thermal Expansion Coefficient',
            'Brake Horsepower Factor',
          ],
          correctIndex: 0,
          explanation: 'Emission Uniformity (EU) quantifies flow consistency across emitters; well-designed precision systems target EU ≥ 90%.',
        },
      },
      {
        id: 'abe-m2',
        number: '02',
        title: 'Embedded Mechatronics & Automated Soil-Moisture Actuation',
        duration: '45 mins + PLC Lab',
        summary: 'Closed-loop solenoid valve control driven by capacitive moisture probes and LoRaWAN telemetry nodes.',
        keyConcepts: ['PID Control Loop', 'Capacitive Soil Probes', 'Latching Solenoids', 'MPPT Solar Drivers'],
        practicalTask: 'Wire a 12V latching solenoid controller triggered whenever volumetric water content falls below 24%.',
        lectureNotes: [
          '12V DC latching solenoids consume power only during 30 ms open/close pulses, extending field battery life to 18+ months.',
          'Hysteresis thresholds prevent rapid valve chatter around the target field-capacity setpoint.',
        ],
        quiz: {
          question: 'Why are DC latching solenoid valves favored in off-grid solar irrigation stations?',
          options: [
            'They draw power only during brief switching pulses, minimizing energy use',
            'They require continuous 415V three-phase AC power',
            'They operate without hydraulic pressure',
            'They replace the need for water filtration',
          ],
          correctIndex: 0,
          explanation: 'Latching solenoids hold state magnetically after a short pulse, making them ideal for battery/solar automation.',
        },
      },
      {
        id: 'abe-m3',
        number: '03',
        title: 'Post-Harvest Solar Thermal Dryers & Cold-Chain Systems',
        duration: '40 mins + Workshop',
        summary: 'Reducing post-harvest losses in perishable produce using phase-change thermal storage and solar cold rooms.',
        keyConcepts: ['Psychrometric Drying Curves', 'Phase-Change Storage', 'Evaporative Cooling', 'Thermal Load Sizing'],
        practicalTask: 'Measure drying curve moisture drop (70% to 12% wet basis) in the hybrid biomass-solar cabinet dryer.',
        lectureNotes: [
          'Phase-change thermal banks extend solar cabinet drying 6 hours past sunset, preventing overnight re-hydration and mold.',
        ],
        quiz: {
          question: 'What role does a Phase-Change Material (PCM) thermal battery play in a solar crop dryer?',
          options: [
            'Stores daytime thermal energy to sustain uniform drying after sunset',
            'Increases ambient humidity inside the cabinet',
            'Replaces air circulation fans completely',
            'Freezes harvested grain before threshing',
          ],
          correctIndex: 0,
          explanation: 'PCM units absorb latent heat during peak sun and release steady warmth at night to prevent fungal spoilage.',
        },
      },
    ],
  },
  {
    facultyId: 'fagr',
    facultyCode: 'FAGR',
    facultyName: 'Faculty of Agriculture',
    courseCode: 'AGR 405',
    courseTitle: 'Climate-Resilient Agroecology & Precision Crop Systems',
    programme: 'B.Agric. Sustainable Agronomy & Smart Crop Production',
    units: 4,
    coordinator: 'Dr. (Mrs.) Eno-Obong U. Akpan',
    coordinatorTitle: 'Associate Professor, Agronomy & Soil Fertility',
    overview:
      'Combines regenerative tropical soil management, integrated pest management (IPM), biochar sequestration, and high-density smart crop production.',
    labFacility: 'FUATech Obio Akpa 25-Hectare Teaching & Research Smart Farm',
    aiPrompts: [
      {
        label: 'Recommend an intercropping plan for acid coastal plain soils in Obio Akpa',
        answer:
          'Pairing TME 419 cassava with mucuna/cowpea legumes and oil palm-bunch biochar (4 t/ha) raises soil pH from 4.8 toward 5.8, fixes 60–90 kg N/ha biologically, and suppresses speargrass while boosting tuber yield by 28%.',
      },
      {
        label: 'How do NDVI drone maps guide variable-rate fertilizer application?',
        answer:
          'Zones with NDVI < 0.45 signal chlorophyll stress or waterlogging; targeted split nitrogen dosing cuts synthetic fertilizer spend by 22% and prevents nitrate leaching into Qua Iboe tributaries.',
      },
    ],
    modules: [
      {
        id: 'agr-m1',
        number: '01',
        title: 'Regenerative Tropical Soil Science & Biochar Amendment',
        duration: '45 mins + Field Plot',
        summary: 'Managing Ultisol acidity, cation exchange capacity (CEC), and organic carbon in Niger Delta soils.',
        keyConcepts: ['Ultisol Acidity', 'Cation Exchange Capacity', 'Palm-Kernel Biochar', 'Nitrogen Fixation'],
        practicalTask: 'Perform soil pH, NPK, and organic carbon bench assay across 3 plots on the Obio Akpa Research Farm.',
        lectureNotes: [
          'Converting empty oil-palm fruit bunches into biochar raises soil CEC and water retention in sandy-loam tropical soils.',
          'Cover-crop legume rotations replenish soil nitrogen naturally and shield topsoil from intense coastal rainfall erosion.',
        ],
        quiz: {
          question: 'How does palm-waste biochar primarily improve sandy tropical soils?',
          options: [
            'Increases Cation Exchange Capacity (CEC), pH buffering, and moisture retention',
            'Eliminates all beneficial mycorrhizal fungi',
            'Compacts topsoil to block root aeration',
            'Replaces sunlight in photosynthesis',
          ],
          correctIndex: 0,
          explanation: 'Biochar’s porous negatively charged surface retains water and nutrients while gently neutralizing acidic tropical soils.',
        },
      },
      {
        id: 'agr-m2',
        number: '02',
        title: 'Precision Crop Monitoring & Integrated Pest Management (IPM)',
        duration: '50 mins + Drone Survey',
        summary: 'Combining biological predators, pheromone traps, and multispectral vegetation indices for sustainable pest control.',
        keyConcepts: ['Economic Injury Level', 'NDVI Canopy Index', 'Biocontrol Agents', 'Resistance Management'],
        practicalTask: 'Map pest scouting thresholds across a 2-hectare maize-cowpea strip and draft an IPM intervention trigger.',
        lectureNotes: [
          'IPM intervenes only when pest density crosses the Economic Threshold, preserving beneficial pollinators and cutting chemical residue.',
        ],
        quiz: {
          question: 'When should chemical intervention be considered under Integrated Pest Management (IPM)?',
          options: [
            'Only as a targeted last resort after pest counts exceed the Economic Threshold',
            'On a fixed weekly calendar regardless of pest presence',
            'Before planting seeds regardless of soil tests',
            'At double the labeled dosage to prevent scouting',
          ],
          correctIndex: 0,
          explanation: 'IPM prioritizes cultural and biological controls, applying targeted treatments only when economic thresholds are breached.',
        },
      },
      {
        id: 'agr-m3',
        number: '03',
        title: 'Climate-Smart Seed Systems & Aquaculture Integration',
        duration: '40 mins + Integrated Unit',
        summary: 'Closed-loop aquaponics and nutrient cycling between catfish ponds and high-value vegetable greenhouses.',
        keyConcepts: ['Nitrifying Biofilters', 'Drought-Tolerant Cultivars', 'Integrated Pond-Crop Loops', 'Yield Stability'],
        practicalTask: 'Balance fish stocking biomass against leafy-green hydroponic bed area in the Obio Akpa Aquaponics Dome.',
        lectureNotes: [
          'Aquaponic biofilters convert ammonia-rich fish effluent into plant-available nitrates, cutting freshwater use by 85%.',
        ],
        quiz: {
          question: 'What biological process converts fish waste ammonia into plant-absorbable nutrients in aquaponics?',
          options: [
            'Nitrification by Nitrosomonas and Nitrobacter bacteria',
            'Anaerobic methane flaring',
            'Direct UV photolysis of water',
            'Mechanical reverse osmosis',
          ],
          correctIndex: 0,
          explanation: 'Beneficial nitrifying bacteria oxidize toxic ammonia to nitrites and then to nitrates readily absorbed by crops.',
        },
      },
    ],
  },
  {
    facultyId: 'fohes',
    facultyCode: 'FOHES',
    facultyName: 'Faculty of Occupational Health and Environmental Sustainability',
    courseCode: 'EHS 403',
    courseTitle: 'Agro-Industrial Toxicology, HSE Auditing & Carbon Accounting',
    programme: 'B.Sc. Environmental Sustainability & Occupational Health',
    units: 4,
    coordinator: 'Dr. Akaninyene P. Udofia, NEBOSH',
    coordinatorTitle: 'Senior Lecturer, Occupational Hygiene & ESG Systems',
    overview:
      'Covers ISO 45001 occupational safety auditing, pesticide exposure biomonitoring, Environmental Impact Assessments (EIA), and Scope 1–3 carbon credit verification.',
    labFacility: 'FUATech Environmental Toxicology & Air-Quality Monitoring Lab',
    aiPrompts: [
      {
        label: 'Apply the Hierarchy of Controls to agrochemical spraying teams',
        answer:
          'Priority order: (1) Elimination/Substitution with neem biopesticides, (2) Engineering controls via enclosed boom sprayers or agricultural drones, (3) Administrative controls (re-entry intervals & job rotation), and (4) PPE respirators/nitrile gloves as the final barrier.',
      },
      {
        label: 'How are Scope 1, 2, and 3 emissions calculated for a palm mill?',
        answer:
          'Scope 1 covers diesel generators and POME lagoon methane; Scope 2 covers grid electricity; Scope 3 captures inbound FFB transport and packaging. Capturing POME biogas turns a Scope 1 liability into verified carbon credits.',
      },
    ],
    modules: [
      {
        id: 'ehs-m1',
        number: '01',
        title: 'ISO 45001 Workplace Safety & Hierarchy of Controls',
        duration: '45 mins + Audit Walk',
        summary: 'Systematic hazard identification, risk scoring matrices, and occupational hygiene in processing plants.',
        keyConcepts: ['ISO 45001 PDCA', 'Hierarchy of Controls', 'HAZOP Assessment', 'Permit-to-Work'],
        practicalTask: 'Conduct a 12-point HSE compliance audit on the campus feed-mill and score residual risk ratings.',
        lectureNotes: [
          'Engineering controls (machine guarding, local exhaust ventilation) outperform PPE because they do not depend on worker compliance.',
          'Every near-miss logged in the digital HSE register prevents severe lost-time injuries through root-cause correction.',
        ],
        quiz: {
          question: 'In the occupational Hierarchy of Controls, which measure is ranked MOST effective?',
          options: [
            'Elimination of the hazard at its source',
            'Issuing Personal Protective Equipment (PPE)',
            'Posting warning signage on corridor walls',
            'Shortening lunch breaks',
          ],
          correctIndex: 0,
          explanation: 'Eliminating the hazard altogether removes exposure risk completely, ranking above substitution, engineering, administrative controls, and PPE.',
        },
      },
      {
        id: 'ehs-m2',
        number: '02',
        title: 'Environmental Impact Assessment (EIA) & Watershed Remediation',
        duration: '50 mins + Field Sampling',
        summary: 'NESREA compliance, effluent BOD/COD remediation, and phytoremediation of agro-industrial runoff.',
        keyConcepts: ['NESREA Standards', 'BOD / COD Effluent Limits', 'Constructed Wetlands', 'Phytoremediation'],
        practicalTask: 'Analyze dissolved oxygen, turbidity, and nitrate levels from 3 simulated effluent discharge points.',
        lectureNotes: [
          'Constructed reed-bed wetlands polish palm-oil mill effluent (POME) naturally, bringing COD below regulatory discharge limits.',
        ],
        quiz: {
          question: 'What does a high Biochemical Oxygen Demand (BOD) in discharged mill effluent indicate?',
          options: [
            'Heavy organic pollution that can deplete dissolved oxygen in receiving rivers',
            'Pure distilled drinking water quality',
            'Complete absence of biodegradable matter',
            'Optimal fish breeding oxygenation',
          ],
          correctIndex: 0,
          explanation: 'High BOD means microbes consume large amounts of dissolved oxygen breaking down organic waste, threatening aquatic life.',
        },
      },
      {
        id: 'ehs-m3',
        number: '03',
        title: 'GHG Protocol Carbon Accounting & Circular ESG Reporting',
        duration: '40 mins + ESG Ledger',
        summary: 'Measuring Scope 1, 2, and 3 greenhouse emissions and designing verifiable agroforestry carbon sinks.',
        keyConcepts: ['GHG Protocol Scopes', 'Biogas Methane Capture', 'MRV Verification', 'ESG Disclosure'],
        practicalTask: 'Compile a baseline Scope 1–2 carbon inventory for a 100-hectare mechanized campus farm.',
        lectureNotes: [
          'Digital MRV (Monitoring, Reporting, Verification) combines satellite biomass layers with soil organic carbon assays.',
        ],
        quiz: {
          question: 'Which GHG emission category covers methane released directly from an onsite waste lagoon?',
          options: [
            'Scope 1 (Direct Emissions)',
            'Scope 2 (Purchased Grid Electricity)',
            'Scope 3 (Downstream Consumer Use)',
            'Non-attributable background radiation',
          ],
          correctIndex: 0,
          explanation: 'Scope 1 encompasses direct greenhouse gas emissions from owned or controlled operational sources.',
        },
      },
    ],
  },
  {
    facultyId: 'fcdt',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    courseCode: 'CSC 404',
    courseTitle: 'Applied Machine Learning, IoT Telemetry & Digital Twins',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    units: 4,
    coordinator: 'Dr. Edet M. Obot, MCPN',
    coordinatorTitle: 'Head, Department of Computer Science & AI Systems',
    overview:
      'Hands-on engineering of edge computer-vision disease classifiers, MQTT/LoRaWAN sensor pipelines, cryptographic credential ledgers, and farm digital twins.',
    labFacility: 'FUATech AI, Cybersecurity & Cloud Computing Innovation Hub',
    aiPrompts: [
      {
        label: 'Design an edge ML pipeline for cassava leaf disease detection',
        answer:
          'Fine-tune MobileNetV3-Small on 12,000 labeled Nigerian cassava leaf images, quantize to INT8 TensorFlow Lite (3.2 MB), and deploy offline on Android smartphones so Obio Akpa extension agents classify mosaic vs. brown streak in <60 ms without mobile data.',
      },
      {
        label: 'How does SHA-256 verification secure FUATech e-certificates?',
        answer:
          'The Registry concatenates matricNo + degree + CGPA + confermentDate + institutional salt, computes a deterministic SHA-256 digest, and encodes the verification URL into the certificate QR code so any 1-bit forgery immediately breaks hash parity.',
      },
    ],
    modules: [
      {
        id: 'csc-m1',
        number: '01',
        title: 'Edge Computer Vision & Quantized Neural Models',
        duration: '50 mins + GPU Lab',
        summary: 'Training lightweight CNNs for offline mobile diagnostics and precision quality grading.',
        keyConcepts: ['Transfer Learning', 'INT8 Quantization', 'Precision/Recall F1', 'Offline Edge Inference'],
        practicalTask: 'Evaluate confusion matrix metrics and export a quantized TFLite crop-health classifier.',
        lectureNotes: [
          'Post-training INT8 quantization shrinks model footprint by 4x with <1% accuracy drop, enabling rural offline inference.',
          'Stratified k-fold validation prevents class-imbalance bias on rare crop blight samples.',
        ],
        quiz: {
          question: 'Why is INT8 model quantization critical when deploying AI models to rural field smartphones?',
          options: [
            'Reduces model memory size ~4x and accelerates offline CPU inference',
            'Requires permanent fiber-optic cloud streaming',
            'Deletes all convolutional feature maps',
            'Doubles mobile battery drain',
          ],
          correctIndex: 0,
          explanation: 'Quantizing FP32 weights to 8-bit integers drastically reduces RAM, storage, and latency for offline edge devices.',
        },
      },
      {
        id: 'csc-m2',
        number: '02',
        title: 'IoT Telemetry Pipelines, MQTT & Digital Twin Synchronization',
        duration: '45 mins + IoT Bench',
        summary: 'Ingesting multi-sensor LoRaWAN packets into time-series dashboards and automated anomaly alerts.',
        keyConcepts: ['MQTT Publish/Subscribe', 'LoRaWAN Duty Cycle', 'Time-Series Ingestion', 'Digital Twin State'],
        practicalTask: 'Subscribe to simulated field sensor topics and trigger an alert when soil moisture drops below threshold.',
        lectureNotes: [
          'MQTT QoS 1 guarantees at-least-once telemetry delivery across intermittent rural cellular backhauls.',
        ],
        quiz: {
          question: 'What messaging architecture makes MQTT ideal for low-bandwidth agricultural IoT networks?',
          options: [
            'Lightweight binary publish/subscribe broker protocol with minimal header overhead',
            'Heavy uncompressed XML polling every millisecond',
            'Peer-to-peer uncompressed video streaming',
            'Manual FTP spreadsheet uploads',
          ],
          correctIndex: 0,
          explanation: 'MQTT uses tiny 2-byte fixed headers and broker-mediated pub/sub, conserving battery and rural bandwidth.',
        },
      },
      {
        id: 'csc-m3',
        number: '03',
        title: 'Cryptographic Integrity, Zero-Trust Portals & NDPA Compliance',
        duration: '45 mins + Security Lab',
        summary: 'Applying SHA-256 verifiable credentials, RBAC governance, and Nigeria Data Protection Act (NDPA) safeguards.',
        keyConcepts: ['SHA-256 Digests', 'Role-Based Access Control', 'Immutable Audit Trails', 'NDPA 2023 Privacy'],
        practicalTask: 'Implement a deterministic credential verification hash check and inspect RBAC permission boundaries.',
        lectureNotes: [
          'Cryptographic hashes prove immutability without exposing private student PII on public verification pages.',
        ],
        quiz: {
          question: 'What security property ensures that even a single character altered on a transcript invalidates its SHA-256 hash?',
          options: [
            'The Avalanche Effect (collision-resistant cryptographic hashing)',
            'Lossy image compression',
            'Plaintext base64 encoding',
            'Client-side CSS styling',
          ],
          correctIndex: 0,
          explanation: 'Cryptographic hash functions exhibit the avalanche effect: any tiny input change completely alters the digest.',
        },
      },
    ],
  },
  {
    facultyId: 'fmgt',
    facultyCode: 'FMGT',
    facultyName: 'Faculty of Management Technology',
    courseCode: 'MGT 406',
    courseTitle: 'Agricultural Value-Chain Analytics & Tech Venture Governance',
    programme: 'B.Tech. Agribusiness Finance & Management Technology',
    units: 4,
    coordinator: 'Dr. (Mrs.) Nkoyo B. Effiong',
    coordinatorTitle: 'Associate Professor, Agribusiness Strategy & FinTech',
    overview:
      'Equips technology managers with commodity pricing analytics, cooperative agri-fintech credit scoring, warehouse receipt financing, and venture unit economics.',
    labFacility: 'FUATech Agribusiness Trading Floor & Venture Incubation Studio',
    aiPrompts: [
      {
        label: 'How do electronic Warehouse Receipts unlock working capital for farmers?',
        answer:
          'Farmers store graded maize/palm kernel in certified silos and receive a digital e-Warehouse Receipt. Partner banks accept the verified receipt as collateral at 70% LTV, letting farmers pay expenses without distress-selling at harvest lows.',
      },
      {
        label: 'Calculate break-even payback for a ₦12M solar cold-hub cooperative',
        answer:
          'At ₦450/crate/day across 80 crates/day average utilization (₦1.08M monthly revenue) and ₦320K monthly O&M, net monthly contribution is ₦760K — achieving full capital payback in 15.8 months with 48% IRR.',
      },
    ],
    modules: [
      {
        id: 'mgt-m1',
        number: '01',
        title: 'Commodity Value-Chain Mapping & Margin Analytics',
        duration: '45 mins + Case Studio',
        summary: 'Quantifying farm-gate to retail value capture, cold-chain loss economics, and cooperative aggregation.',
        keyConcepts: ['Value-Chain Margin Split', 'Post-Harvest Loss NPV', 'Cooperative Aggregation', 'Export Grade Arbitrage'],
        practicalTask: 'Build a farm-gate to Lagos/export margin waterfall for Akwa Ibom processed palm oil.',
        lectureNotes: [
          'Cutting post-harvest spoilage from 32% to 8% via shared cold-hubs expands net farmer income by more than 40% without adding farmland.',
        ],
        quiz: {
          question: 'What is the main financial advantage of cooperative produce aggregation for smallholder farms?',
          options: [
            'Lower unit logistics cost, standardized grading, and stronger buyer pricing power',
            'Higher intermediary brokerage deductions',
            'Delayed access to storage infrastructure',
            'Fragmented shipment scheduling',
          ],
          correctIndex: 0,
          explanation: 'Aggregation creates economies of scale in transport, quality grading, and direct off-taker contract negotiation.',
        },
      },
      {
        id: 'mgt-m2',
        number: '02',
        title: 'Agri-FinTech, Digital Warehouse Receipts & Risk Scoring',
        duration: '50 mins + FinTech Lab',
        summary: 'Alternative credit underwriting using mobile transaction history, satellite yield telemetry, and e-receipts.',
        keyConcepts: ['e-Warehouse Receipts', 'Alternative Credit Scoring', 'Parametric Weather Insurance', 'Escrow Settlement'],
        practicalTask: 'Design an input-credit disbursement workflow backed by e-Warehouse Receipt collateral.',
        lectureNotes: [
          'Parametric rainfall insurance triggers automatic mobile-money payouts when satellite rainfall falls below contract thresholds.',
        ],
        quiz: {
          question: 'How does parametric weather insurance accelerate payouts compared to traditional farm loss insurance?',
          options: [
            'Triggers automatic settlement based on objective weather index data without lengthy field adjusters',
            'Requires three years of manual paper litigation',
            'Covers only urban office buildings',
            'Eliminates policy contracts entirely',
          ],
          correctIndex: 0,
          explanation: 'Parametric policies pay out swiftly when verified climate indices cross predefined trigger thresholds.',
        },
      },
      {
        id: 'mgt-m3',
        number: '03',
        title: 'Tech Venture Unit Economics, Governance & ESG Capital',
        duration: '40 mins + Pitch Desk',
        summary: 'Unit economics (LTV/CAC), corporate governance, and blended development finance for agri-tech ventures.',
        keyConcepts: ['LTV : CAC Ratio', 'Blended Impact Capital', 'Board Governance', 'Audit Transparency'],
        practicalTask: 'Prepare a 1-page unit economics model and governance cap-table for an Obio Akpa agri-logistics startup.',
        lectureNotes: [
          'Sustainable ventures maintain LTV:CAC > 3:1 with disciplined cash-conversion cycles and transparent monthly treasury audits.',
        ],
        quiz: {
          question: 'Which unit-economics benchmark generally signals a healthy, scalable customer acquisition model?',
          options: [
            'Customer Lifetime Value (LTV) at least 3x Customer Acquisition Cost (CAC)',
            'CAC exceeding LTV by 200%',
            'Zero gross margin on every transaction',
            'Unrecorded off-book cash expenses',
          ],
          correctIndex: 0,
          explanation: 'An LTV:CAC ratio of 3:1 or higher indicates durable value creation relative to customer acquisition spend.',
        },
      },
    ],
  },
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'fuat2026ast001',
    matricNo: 'FUAT2026AST001',
    fullName: 'Abasiama Ekpo Udoh',
    gender: 'Female',
    stateOfOrigin: 'Akwa Ibom State',
    lga: 'Oruk Anam',
    email: 'fuat2026ast001@student.fuatech.edu.ng',
    phone: '+234 803 712 4401',
    avatarInitials: 'AU',
    avatarBg: '#006B3C',
    degreeAward: 'B.Sc.',
    programme: 'B.Sc. Biotechnology & Molecular Food Science',
    department: 'Department of Biotechnology & Food Science',
    facultyId: 'fast',
    facultyName: 'Faculty of Applied Sciences and Technology',
    facultyCode: 'FAST',
    level: '400 Level (Final Year)',
    entryMode: 'UTME',
    session: '2026/2027',
    levelAdviser: 'Dr. Unyime E. Etuk',
    jambRegNo: '202641088214AK',
    aggregateScore: 84.5,
    hostel: {
      hallName: 'Queen Amina Scholars Hall (Female)',
      block: 'Wing A • Honours Suite',
      room: 'Room A-108',
      bedSpace: 'Bed Space 01 (Window)',
    },
    examDocket: {
      cbtCenter: 'FUATech Central CBT Complex — Hall 1',
      seatNumber: 'CBT-H1-014',
      biometricId: 'BIO-FUA-26014',
      clearanceCode: 'FUA-EXM-2026-AST001',
    },
    practicum: {
      type: 'SIWES Bioprocess & Food Lab Industrial Attachment',
      partnerInstitution: 'IITA Tropical Food Biotechnology Lab & Ibom Agro-Park',
      supervisor: 'Prof. Ekaette U. Ibok',
      score: 94,
      status: 'CERTIFIED & CLEARED',
      hoursLogged: '960 / 960 Hrs Verified',
    },
    courses: [
      { code: 'BTC 401', title: 'Applied Agricultural Biotechnology & Food Bioprocessing', units: 4, type: 'CORE', lecturer: 'Dr. U. E. Etuk', caScore: 28, examScore: 64, hodLocked: true },
      { code: 'BTC 403', title: 'Recombinant DNA Technology & Crop Genomics', units: 4, type: 'CORE', lecturer: 'Prof. E. U. Ibok', caScore: 27, examScore: 61, hodLocked: true },
      { code: 'FST 405', title: 'Food Quality Assurance, HACCP & Biosafety', units: 3, type: 'CORE', lecturer: 'Dr. M. A. Bassey', caScore: 26, examScore: 58, hodLocked: true },
      { code: 'BTC 407', title: 'Industrial Fermentation & Enzyme Engineering', units: 3, type: 'CORE', lecturer: 'Dr. U. E. Etuk', caScore: 25, examScore: 54, hodLocked: true },
      { code: 'BTC 499', title: 'Final Year Research Project & Molecular Thesis', units: 4, type: 'PRACTICUM', lecturer: 'Prof. E. U. Ibok', caScore: 28, examScore: 65, hodLocked: true },
      { code: 'ENT 401', title: 'Bio-Venture Commercialisation & Patent Law', units: 2, type: 'GST', lecturer: 'Dr. N. B. Effiong', caScore: 24, examScore: 52, hodLocked: true },
    ],
    electivesPool: [
      { code: 'BTC 412', title: 'Bioinformatics & Sequence Alignment Analytics', units: 2, lecturer: 'Dr. E. M. Obot' },
      { code: 'FST 414', title: 'Nutraceuticals & Functional Tropical Foods', units: 2, lecturer: 'Dr. M. A. Bassey' },
    ],
    fees: [
      { id: 'f1', description: '2026/2027 Acceptance & Screening Levy', session: '2026/2027', amount: 35000, rrr: '3409-8821-1041', gateway: 'Remita TSA', status: 'PAID', paidDate: '14 Sep 2026', receiptNo: 'FUA-BUR-2026-0104' },
      { id: 'f2', description: '2026/2027 Consolidated Tuition, Lab & ICT Fee', session: '2026/2027', amount: 115000, rrr: '3409-8821-4490', gateway: 'Remita TSA', status: 'PAID', paidDate: '22 Sep 2026', receiptNo: 'FUA-BUR-2026-0490' },
      { id: 'f3', description: 'Hostel Accommodation & Facility Maintenance', session: '2026/2027', amount: 45000, rrr: '3409-8821-7712', gateway: 'Paystack', status: 'PAID', paidDate: '24 Sep 2026', receiptNo: 'FUA-BUR-2026-0712' },
      { id: 'f4', description: 'Convocation, Gown & Cryptographic Degree Minting', session: '2026/2027', amount: 30000, rrr: '3409-8821-9901', gateway: 'Remita TSA', status: 'PAID', paidDate: '18 Nov 2026', receiptNo: 'FUA-BUR-2026-0901' },
    ],
    graduationClearance: [
      { unit: 'Departmental & Laboratory Clearance', officer: 'Dr. U. E. Etuk (HOD)', status: 'CLEARED', clearedDate: '20 Nov 2026', remark: 'All lab glassware & thesis hardbound copies submitted.' },
      { unit: 'Faculty Academic Office', officer: 'Prof. E. U. Ibok (Dean, FAST)', status: 'CLEARED', clearedDate: '21 Nov 2026', remark: '124/124 minimum NUC CCMAS credit units satisfied.' },
      { unit: 'University Central E-Library', officer: 'Dr. (Mrs.) I. N. Ekpo, CLN', status: 'CLEARED', clearedDate: '21 Nov 2026', remark: 'Zero overdue holdings; thesis uploaded to DSpace.' },
      { unit: 'University Bursary & TSA', officer: 'Mr. U. E. Akpabio, FCA', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'All Remita TSA & convocation invoices reconciled.' },
      { unit: 'Student Affairs & Hostel Directorate', officer: 'Dean of Student Affairs', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'Room A-108 keys & inventory verified.' },
      { unit: 'SIWES & Industrial Training Unit', officer: 'Director, SIWES', status: 'CLEARED', clearedDate: '23 Nov 2026', remark: 'ITF Form 8 & supervisor score (94%) ratified.' },
      { unit: 'ICT Directorate & Academic Registry', officer: 'Barr. Mfonabasi Isaiah', status: 'CLEARED', clearedDate: '25 Nov 2026', remark: 'Senate list verified; QR certificate hash minted.' },
    ],
    convocationStatus: 'SENATE APPROVED',
    certificateSerial: 'FUATech/2026/FAST/0001',
    verificationHash: '9b4e2f8a1c7d5039e6a41b8c2d9f7013a8c5e4b2d9017f6a',
    confermentDate: '12 December 2026',
    lmsCompletedModules: ['btc-m1', 'btc-m2', 'btc-m3'],
    lmsQuizScores: { 'btc-m1': true, 'btc-m2': true, 'btc-m3': true },
  },
  {
    id: 'fuat2026eng001',
    matricNo: 'FUAT2026ENG001',
    fullName: 'Idaraobong Nelson Akpan',
    gender: 'Male',
    stateOfOrigin: 'Akwa Ibom State',
    lga: 'Uyo',
    email: 'fuat2026eng001@student.fuatech.edu.ng',
    phone: '+234 806 542 1980',
    avatarInitials: 'IA',
    avatarBg: '#9a701c',
    degreeAward: 'B.Eng.',
    programme: 'B.Eng. Agricultural & Bioresources Engineering',
    department: 'Department of Agricultural & Bioresources Engineering',
    facultyId: 'feng',
    facultyName: 'Faculty of Engineering',
    facultyCode: 'FENG',
    level: '500 Level (Final Year)',
    entryMode: 'UTME',
    session: '2026/2027',
    levelAdviser: 'Engr. Dr. Ubong A. Inyang, COREN',
    jambRegNo: '202641095320AK',
    aggregateScore: 86.0,
    hostel: {
      hallName: 'Obong Victor Attah Hall (Male)',
      block: 'Wing C • Engineering Wing',
      room: 'Room C-212',
      bedSpace: 'Bed Space 02',
    },
    examDocket: {
      cbtCenter: 'FUATech Central CBT Complex — Hall 1',
      seatNumber: 'CBT-H1-042',
      biometricId: 'BIO-FUA-26042',
      clearanceCode: 'FUA-EXM-2026-ENG001',
    },
    practicum: {
      type: 'SWEP & 6-Month COREN Industrial Engineering Training',
      partnerInstitution: 'Ibom Power & Precision Agro-Mechanisation Works',
      supervisor: 'Prof. Engr. Iniobong E. Ukpong, FNSE',
      score: 91,
      status: 'CERTIFIED & CLEARED',
      hoursLogged: '1,040 / 1,040 Hrs Verified',
    },
    courses: [
      { code: 'ABE 402', title: 'Precision Irrigation, Mechatronics & Smart Farm Machinery', units: 4, type: 'CORE', lecturer: 'Engr. Dr. U. A. Inyang', caScore: 28, examScore: 63, hodLocked: true },
      { code: 'ABE 501', title: 'Renewable Bio-Energy Reactors & Biogas Systems', units: 4, type: 'CORE', lecturer: 'Prof. I. E. Ukpong', caScore: 26, examScore: 56, hodLocked: true },
      { code: 'ABE 503', title: 'Post-Harvest Cold-Chain & Thermal Engineering', units: 3, type: 'CORE', lecturer: 'Engr. Dr. E. O. Essien', caScore: 25, examScore: 59, hodLocked: true },
      { code: 'GET 502', title: 'Engineering Law, COREN Ethics & Project Management', units: 2, type: 'GST', lecturer: 'Engr. A. B. Udoh', caScore: 23, examScore: 46, hodLocked: true },
      { code: 'ABE 599', title: 'Final Year Engineering Design Capstone Project', units: 6, type: 'PRACTICUM', lecturer: 'Prof. I. E. Ukpong', caScore: 28, examScore: 62, hodLocked: true },
      { code: 'ABE 507', title: 'Soil-Machine Mechanics & Autonomous Robotics', units: 2, type: 'CORE', lecturer: 'Engr. Dr. U. A. Inyang', caScore: 24, examScore: 51, hodLocked: true },
    ],
    electivesPool: [
      { code: 'ABE 514', title: 'GIS Watershed Hydraulics & Flood Modelling', units: 2, lecturer: 'Engr. Dr. E. O. Essien' },
      { code: 'GET 518', title: 'CAD/CAM Finite Element Fabrication', units: 2, lecturer: 'Engr. A. B. Udoh' },
    ],
    fees: [
      { id: 'e1', description: '2026/2027 Acceptance & Screening Levy', session: '2026/2027', amount: 35000, rrr: '3409-8822-2101', gateway: 'Remita TSA', status: 'PAID', paidDate: '12 Sep 2026', receiptNo: 'FUA-BUR-2026-0210' },
      { id: 'e2', description: '2026/2027 Engineering Tuition & Workshop Bench Fee', session: '2026/2027', amount: 128000, rrr: '3409-8822-5582', gateway: 'Remita TSA', status: 'PAID', paidDate: '20 Sep 2026', receiptNo: 'FUA-BUR-2026-0558' },
      { id: 'e3', description: 'Hostel Accommodation & Facility Maintenance', session: '2026/2027', amount: 45000, rrr: '3409-8822-8014', gateway: 'Flutterwave', status: 'PAID', paidDate: '23 Sep 2026', receiptNo: 'FUA-BUR-2026-0801' },
      { id: 'e4', description: 'Convocation, COREN Pre-Induction & E-Certificate', session: '2026/2027', amount: 35000, rrr: '3409-8822-9940', gateway: 'Remita TSA', status: 'PENDING' },
    ],
    graduationClearance: [
      { unit: 'Departmental & Workshop Clearance', officer: 'Engr. Dr. U. A. Inyang', status: 'CLEARED', clearedDate: '21 Nov 2026', remark: 'Solar irrigation prototype handed over to workshop.' },
      { unit: 'Faculty Academic Office', officer: 'Prof. I. E. Ukpong, FNSE', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'All COREN benchmark credit units verified.' },
      { unit: 'University Central E-Library', officer: 'Dr. (Mrs.) I. N. Ekpo, CLN', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'Zero outstanding loans.' },
      { unit: 'University Bursary & TSA', officer: 'Mr. U. E. Akpabio, FCA', status: 'PENDING', remark: 'Awaiting Convocation & COREN induction RRR settlement.' },
      { unit: 'Student Affairs & Hostel Directorate', officer: 'Dean of Student Affairs', status: 'CLEARED', clearedDate: '23 Nov 2026', remark: 'Room C-212 cleared.' },
      { unit: 'SIWES & Industrial Training Unit', officer: 'Director, SIWES', status: 'CLEARED', clearedDate: '23 Nov 2026', remark: 'SWEP & 6-month IT logbooks graded (91%).' },
      { unit: 'ICT Directorate & Academic Registry', officer: 'Barr. Mfonabasi Isaiah', status: 'CLEARED', clearedDate: '25 Nov 2026', remark: 'Academic transcript & SHA-256 record verified.' },
    ],
    convocationStatus: 'SENATE APPROVED',
    certificateSerial: 'FUATech/2026/FENG/0001',
    verificationHash: '7c3a1d9e4f8b2065c1e94a7b3f5d8024e6b1c9a3f7204d8e',
    confermentDate: '12 December 2026',
    lmsCompletedModules: ['abe-m1', 'abe-m2'],
    lmsQuizScores: { 'abe-m1': true, 'abe-m2': true },
  },
  {
    id: 'fuat2026agr001',
    matricNo: 'FUAT2026AGR001',
    fullName: 'Mfoniso Bassey Etim',
    gender: 'Female',
    stateOfOrigin: 'Akwa Ibom State',
    lga: 'Ikot Ekpene',
    email: 'fuat2026agr001@student.fuatech.edu.ng',
    phone: '+234 809 318 6624',
    avatarInitials: 'ME',
    avatarBg: '#006B3C',
    degreeAward: 'B.Agric.',
    programme: 'B.Agric. Sustainable Agronomy & Smart Crop Production',
    department: 'Department of Crop Science & Agroecology',
    facultyId: 'fagr',
    facultyName: 'Faculty of Agriculture',
    facultyCode: 'FAGR',
    level: '500 Level (Final Year)',
    entryMode: 'UTME',
    session: '2026/2027',
    levelAdviser: 'Dr. (Mrs.) Eno-Obong U. Akpan',
    jambRegNo: '202641077105AK',
    aggregateScore: 81.5,
    hostel: {
      hallName: 'Queen Amina Scholars Hall (Female)',
      block: 'Wing B • Agro-Scholars Wing',
      room: 'Room B-115',
      bedSpace: 'Bed Space 01',
    },
    examDocket: {
      cbtCenter: 'FUATech Central CBT Complex — Hall 2',
      seatNumber: 'CBT-H2-019',
      biometricId: 'BIO-FUA-26119',
      clearanceCode: 'FUA-EXM-2026-AGR001',
    },
    practicum: {
      type: 'Farm Practical Year (FPY) — Obio Akpa Smart Farm',
      partnerInstitution: 'FUATech 25-Hectare Teaching Farm & Akwa Prime Hatchery',
      supervisor: 'Prof. Bassey A. Ekpenyong',
      score: 95,
      status: 'CERTIFIED & CLEARED',
      hoursLogged: '1,200 / 1,200 Hrs Verified',
    },
    courses: [
      { code: 'AGR 405', title: 'Climate-Resilient Agroecology & Precision Crop Systems', units: 4, type: 'CORE', lecturer: 'Dr. E. U. Akpan', caScore: 29, examScore: 64, hodLocked: true },
      { code: 'SOS 501', title: 'Tropical Soil Fertility, Biochar & Watershed Management', units: 3, type: 'CORE', lecturer: 'Prof. B. A. Ekpenyong', caScore: 27, examScore: 60, hodLocked: true },
      { code: 'CPP 504', title: 'Integrated Pest Management & Drone Crop Scouting', units: 3, type: 'CORE', lecturer: 'Dr. I. O. Udoh', caScore: 26, examScore: 55, hodLocked: true },
      { code: 'AQF 502', title: 'Aquaponics & Climate-Smart Aquaculture Systems', units: 3, type: 'CORE', lecturer: 'Dr. O. N. Ita', caScore: 25, examScore: 52, hodLocked: true },
      { code: 'AGR 599', title: 'Final Year Agronomic Field Trial & Dissertation', units: 5, type: 'PRACTICUM', lecturer: 'Prof. B. A. Ekpenyong', caScore: 28, examScore: 63, hodLocked: true },
      { code: 'AEC 503', title: 'Rural Extension, Cooperative Policy & Food Security', units: 2, type: 'GST', lecturer: 'Dr. E. U. Akpan', caScore: 24, examScore: 47, hodLocked: true },
    ],
    electivesPool: [
      { code: 'AGR 516', title: 'Organic Oil Palm & Cocoa Certification', units: 2, lecturer: 'Prof. B. A. Ekpenyong' },
      { code: 'AQF 512', title: 'Hatchery Genetics & Feed Formulation', units: 2, lecturer: 'Dr. O. N. Ita' },
    ],
    fees: [
      { id: 'a1', description: '2026/2027 Acceptance & Screening Levy', session: '2026/2027', amount: 35000, rrr: '3409-8823-3109', gateway: 'Remita TSA', status: 'PAID', paidDate: '13 Sep 2026', receiptNo: 'FUA-BUR-2026-0310' },
      { id: 'a2', description: '2026/2027 Consolidated Tuition & Smart Farm Practicum', session: '2026/2027', amount: 108000, rrr: '3409-8823-6120', gateway: 'Remita TSA', status: 'PAID', paidDate: '21 Sep 2026', receiptNo: 'FUA-BUR-2026-0612' },
      { id: 'a3', description: 'Hostel Accommodation & Facility Maintenance', session: '2026/2027', amount: 45000, rrr: '3409-8823-8450', gateway: 'Paystack', status: 'PAID', paidDate: '24 Sep 2026', receiptNo: 'FUA-BUR-2026-0845' },
      { id: 'a4', description: 'Convocation, Gown & Cryptographic Degree Minting', session: '2026/2027', amount: 30000, rrr: '3409-8823-9918', gateway: 'Remita TSA', status: 'PAID', paidDate: '19 Nov 2026', receiptNo: 'FUA-BUR-2026-0918' },
    ],
    graduationClearance: [
      { unit: 'Departmental & Farm Plot Clearance', officer: 'Dr. E. U. Akpan', status: 'CLEARED', clearedDate: '20 Nov 2026', remark: 'Plot 04 harvest ledger & dissertation approved.' },
      { unit: 'Faculty Academic Office', officer: 'Prof. B. A. Ekpenyong', status: 'CLEARED', clearedDate: '21 Nov 2026', remark: 'B.Agric. 5-year curriculum requirements fulfilled.' },
      { unit: 'University Central E-Library', officer: 'Dr. (Mrs.) I. N. Ekpo, CLN', status: 'CLEARED', clearedDate: '21 Nov 2026', remark: 'Cleared with zero liabilities.' },
      { unit: 'University Bursary & TSA', officer: 'Mr. U. E. Akpabio, FCA', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'All Remita TSA receipts verified.' },
      { unit: 'Student Affairs & Hostel Directorate', officer: 'Dean of Student Affairs', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'Room B-115 cleared.' },
      { unit: 'SIWES & Farm Practical Unit', officer: 'Director, FPY & SIWES', status: 'CLEARED', clearedDate: '23 Nov 2026', remark: 'FPY distinction grade (95%) verified.' },
      { unit: 'ICT Directorate & Academic Registry', officer: 'Barr. Mfonabasi Isaiah', status: 'CLEARED', clearedDate: '25 Nov 2026', remark: 'Senate graduation roll & QR credential active.' },
    ],
    convocationStatus: 'SENATE APPROVED',
    certificateSerial: 'FUATech/2026/FAGR/0001',
    verificationHash: '4d9f6c2e8a1b7043f5c82e9a1d6b3058c7e4a2f91b8d6037',
    confermentDate: '12 December 2026',
    lmsCompletedModules: ['agr-m1', 'agr-m2', 'agr-m3'],
    lmsQuizScores: { 'agr-m1': true, 'agr-m2': true, 'agr-m3': true },
  },
  {
    id: 'fuat2026ohs001',
    matricNo: 'FUAT2026OHS001',
    fullName: 'Nsikak Sunday Okon',
    gender: 'Male',
    stateOfOrigin: 'Akwa Ibom State',
    lga: 'Eket',
    email: 'fuat2026ohs001@student.fuatech.edu.ng',
    phone: '+234 812 904 3317',
    avatarInitials: 'NO',
    avatarBg: '#005a32',
    degreeAward: 'B.Sc.',
    programme: 'B.Sc. Environmental Sustainability & Occupational Health',
    department: 'Department of Occupational Health & Environmental Systems',
    facultyId: 'fohes',
    facultyName: 'Faculty of Occupational Health and Environmental Sustainability',
    facultyCode: 'FOHES',
    level: '400 Level (Final Year)',
    entryMode: 'Direct Entry',
    session: '2026/2027',
    levelAdviser: 'Dr. Akaninyene P. Udofia, NEBOSH',
    jambRegNo: '202641063881AK',
    aggregateScore: 79.0,
    hostel: {
      hallName: 'Obong Victor Attah Hall (Male)',
      block: 'Wing A • Eco-Residency',
      room: 'Room A-305',
      bedSpace: 'Bed Space 01',
    },
    examDocket: {
      cbtCenter: 'FUATech Central CBT Complex — Hall 2',
      seatNumber: 'CBT-H2-054',
      biometricId: 'BIO-FUA-26154',
      clearanceCode: 'FUA-EXM-2026-OHS001',
    },
    practicum: {
      type: 'HSE Industrial Hygiene & Environmental Impact Audit Posting',
      partnerInstitution: 'Akwa Ibom Environmental Protection & Ibeno Coastal Lab',
      supervisor: 'Prof. Imaobong S. Umoh',
      score: 88,
      status: 'CERTIFIED & CLEARED',
      hoursLogged: '840 / 840 Hrs Verified',
    },
    courses: [
      { code: 'EHS 403', title: 'Agro-Industrial Toxicology, HSE Auditing & Carbon Accounting', units: 4, type: 'CORE', lecturer: 'Dr. A. P. Udofia', caScore: 26, examScore: 56, hodLocked: true },
      { code: 'EHS 401', title: 'ISO 45001 Occupational Hygiene & Ergonomics', units: 3, type: 'CORE', lecturer: 'Prof. I. S. Umoh', caScore: 25, examScore: 51, hodLocked: true },
      { code: 'ENV 406', title: 'Watershed Remediation & Circular Bio-Waste Systems', units: 3, type: 'CORE', lecturer: 'Dr. E. E. Nkanang', caScore: 22, examScore: 43, hodLocked: true },
      { code: 'EHS 408', title: 'Environmental Law, NESREA Policy & EIA Practice', units: 3, type: 'CORE', lecturer: 'Dr. A. P. Udofia', caScore: 24, examScore: 48, hodLocked: true },
      { code: 'EHS 499', title: 'Final Year ESG & Occupational Risk Research Thesis', units: 4, type: 'PRACTICUM', lecturer: 'Prof. I. S. Umoh', caScore: 26, examScore: 54, hodLocked: true },
      { code: 'GST 402', title: 'Climate Diplomacy & Sustainable Development Goals', units: 2, type: 'GST', lecturer: 'Dr. E. E. Nkanang', caScore: 22, examScore: 41, hodLocked: true },
    ],
    electivesPool: [
      { code: 'EHS 415', title: 'Emergency Response & Agro-Chemical Spill Containment', units: 2, lecturer: 'Dr. A. P. Udofia' },
      { code: 'ENV 419', title: 'Mangrove Restoration & Blue Carbon Credits', units: 2, lecturer: 'Prof. I. S. Umoh' },
    ],
    fees: [
      { id: 'o1', description: '2026/2027 Acceptance & Screening Levy', session: '2026/2027', amount: 35000, rrr: '3409-8824-4102', gateway: 'Remita TSA', status: 'PAID', paidDate: '15 Sep 2026', receiptNo: 'FUA-BUR-2026-0410' },
      { id: 'o2', description: '2026/2027 Consolidated Tuition & Field HSE Kit Fee', session: '2026/2027', amount: 112000, rrr: '3409-8824-6903', gateway: 'Remita TSA', status: 'PAID', paidDate: '23 Sep 2026', receiptNo: 'FUA-BUR-2026-0690' },
      { id: 'o3', description: 'Hostel Accommodation & Facility Maintenance', session: '2026/2027', amount: 45000, rrr: '3409-8824-8722', gateway: 'Paystack', status: 'PAID', paidDate: '25 Sep 2026', receiptNo: 'FUA-BUR-2026-0872' },
      { id: 'o4', description: 'Convocation, Gown & Cryptographic Degree Minting', session: '2026/2027', amount: 30000, rrr: '3409-8824-9955', gateway: 'Remita TSA', status: 'PAID', paidDate: '20 Nov 2026', receiptNo: 'FUA-BUR-2026-0955' },
    ],
    graduationClearance: [
      { unit: 'Departmental & HSE Lab Clearance', officer: 'Dr. A. P. Udofia', status: 'CLEARED', clearedDate: '20 Nov 2026', remark: 'Dosimeter & field gas detector returned.' },
      { unit: 'Faculty Academic Office', officer: 'Prof. I. S. Umoh', status: 'CLEARED', clearedDate: '21 Nov 2026', remark: 'Direct Entry credit equivalence verified.' },
      { unit: 'University Central E-Library', officer: 'Dr. (Mrs.) I. N. Ekpo, CLN', status: 'CLEARED', clearedDate: '21 Nov 2026', remark: 'No pending fines.' },
      { unit: 'University Bursary & TSA', officer: 'Mr. U. E. Akpabio, FCA', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'All invoices settled via Remita & Paystack.' },
      { unit: 'Student Affairs & Hostel Directorate', officer: 'Dean of Student Affairs', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'Room A-305 inventory cleared.' },
      { unit: 'SIWES & Industrial Training Unit', officer: 'Director, SIWES', status: 'CLEARED', clearedDate: '23 Nov 2026', remark: 'Coastal EIA audit report certified (88%).' },
      { unit: 'ICT Directorate & Academic Registry', officer: 'Barr. Mfonabasi Isaiah', status: 'CLEARED', clearedDate: '25 Nov 2026', remark: 'Cleared for convocation & degree conferment.' },
    ],
    convocationStatus: 'SENATE APPROVED',
    certificateSerial: 'FUATech/2026/FOHES/0001',
    verificationHash: '2f8c5a1e9b4d7063a2e71c5b8f4d9016e3a8c5f2b7409d12',
    confermentDate: '12 December 2026',
    lmsCompletedModules: ['ehs-m1', 'ehs-m2'],
    lmsQuizScores: { 'ehs-m1': true, 'ehs-m2': true },
  },
  {
    id: 'fuat2026cdt001',
    matricNo: 'FUAT2026CDT001',
    fullName: 'Iniobong Daniel Umoren',
    gender: 'Female',
    stateOfOrigin: 'Akwa Ibom State',
    lga: 'Abak',
    email: 'fuat2026cdt001@student.fuatech.edu.ng',
    phone: '+234 805 229 7741',
    avatarInitials: 'IU',
    avatarBg: '#004d2b',
    degreeAward: 'B.Sc.',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    department: 'Department of Computer Science & AI Systems',
    facultyId: 'fcdt',
    facultyName: 'Faculty of Computing and Digital Transformation',
    facultyCode: 'FCDT',
    level: '400 Level (Final Year)',
    entryMode: 'UTME',
    session: '2026/2027',
    levelAdviser: 'Dr. Edet M. Obot, MCPN',
    jambRegNo: '202641099412AK',
    aggregateScore: 91.2,
    hostel: {
      hallName: 'Queen Amina Scholars Hall (Female)',
      block: 'Wing A • Innovation Scholars',
      room: 'Room A-204',
      bedSpace: 'Bed Space 01',
    },
    examDocket: {
      cbtCenter: 'FUATech AI & Computing CBT Centre — Lab A',
      seatNumber: 'CBT-AI-007',
      biometricId: 'BIO-FUA-26007',
      clearanceCode: 'FUA-EXM-2026-CDT001',
    },
    practicum: {
      type: 'SIWES Software Engineering & Agri-IoT Deployment',
      partnerInstitution: 'Techpedia Innovation & Incubation Hub, Uyo',
      supervisor: 'Prof. Nsikak O. Akpan, FNCS',
      score: 97,
      status: 'CERTIFIED & CLEARED',
      hoursLogged: '960 / 960 Hrs Verified',
    },
    courses: [
      { code: 'CSC 404', title: 'Applied Machine Learning, IoT Telemetry & Digital Twins', units: 4, type: 'CORE', lecturer: 'Dr. E. M. Obot', caScore: 29, examScore: 67, hodLocked: true },
      { code: 'CSC 401', title: 'Distributed Cloud Architecture & Enterprise Systems', units: 4, type: 'CORE', lecturer: 'Prof. N. O. Akpan', caScore: 28, examScore: 64, hodLocked: true },
      { code: 'CYB 403', title: 'Zero-Trust Cybersecurity, Cryptography & NDPA Governance', units: 3, type: 'CORE', lecturer: 'Engr. Dr. A. O. Udoh', caScore: 27, examScore: 62, hodLocked: true },
      { code: 'DSC 405', title: 'Satellite Remote Sensing & Geospatial Data Science', units: 3, type: 'CORE', lecturer: 'Dr. E. M. Obot', caScore: 27, examScore: 59, hodLocked: true },
      { code: 'CSC 499', title: 'Final Year Software Systems Capstone & Thesis', units: 5, type: 'PRACTICUM', lecturer: 'Prof. N. O. Akpan', caScore: 29, examScore: 66, hodLocked: true },
      { code: 'ENT 404', title: 'SaaS Product Strategy & Open-Source Licensing', units: 2, type: 'GST', lecturer: 'Dr. N. B. Effiong', caScore: 25, examScore: 54, hodLocked: true },
    ],
    electivesPool: [
      { code: 'CSC 418', title: 'Blockchain Traceability for Food Supply Chains', units: 2, lecturer: 'Prof. N. O. Akpan' },
      { code: 'CSC 422', title: 'Human-Computer Interaction & Accessible Portals', units: 2, lecturer: 'Dr. E. M. Obot' },
    ],
    fees: [
      { id: 'c1', description: '2026/2027 Acceptance & Screening Levy', session: '2026/2027', amount: 35000, rrr: '3409-8825-5104', gateway: 'Remita TSA', status: 'PAID', paidDate: '11 Sep 2026', receiptNo: 'FUA-BUR-2026-0510' },
      { id: 'c2', description: '2026/2027 Computing Tuition, Cloud GPU & Lab Access', session: '2026/2027', amount: 125000, rrr: '3409-8825-7208', gateway: 'Remita TSA', status: 'PAID', paidDate: '19 Sep 2026', receiptNo: 'FUA-BUR-2026-0720' },
      { id: 'c3', description: 'Hostel Accommodation & High-Speed Campus Fibre', session: '2026/2027', amount: 45000, rrr: '3409-8825-8811', gateway: 'Paystack', status: 'PAID', paidDate: '21 Sep 2026', receiptNo: 'FUA-BUR-2026-0881' },
      { id: 'c4', description: 'Convocation, Gown & Cryptographic Degree Minting', session: '2026/2027', amount: 30000, rrr: '3409-8825-9972', gateway: 'Remita TSA', status: 'PAID', paidDate: '18 Nov 2026', receiptNo: 'FUA-BUR-2026-0972' },
    ],
    graduationClearance: [
      { unit: 'Departmental & AI Lab Clearance', officer: 'Dr. E. M. Obot, MCPN', status: 'CLEARED', clearedDate: '19 Nov 2026', remark: 'IoT dev kits returned; capstone deployed cleanly.' },
      { unit: 'Faculty Academic Office', officer: 'Prof. N. O. Akpan, FNCS', status: 'CLEARED', clearedDate: '20 Nov 2026', remark: 'Best Graduating Student nominee (First Class).' },
      { unit: 'University Central E-Library', officer: 'Dr. (Mrs.) I. N. Ekpo, CLN', status: 'CLEARED', clearedDate: '20 Nov 2026', remark: 'Digital thesis & source archive deposited.' },
      { unit: 'University Bursary & TSA', officer: 'Mr. U. E. Akpabio, FCA', status: 'CLEARED', clearedDate: '21 Nov 2026', remark: 'Zero balance; 100% TSA reconciled.' },
      { unit: 'Student Affairs & Hostel Directorate', officer: 'Dean of Student Affairs', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'Room A-204 keys verified.' },
      { unit: 'SIWES & Industrial Training Unit', officer: 'Director, SIWES', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'Techpedia Hub evaluation (97%) approved.' },
      { unit: 'ICT Directorate & Academic Registry', officer: 'Barr. Mfonabasi Isaiah', status: 'CLEARED', clearedDate: '24 Nov 2026', remark: 'Senate honours list & QR certificate active.' },
    ],
    convocationStatus: 'SENATE APPROVED',
    certificateSerial: 'FUATech/2026/FCDT/0001',
    verificationHash: 'e1a7f3c9b5d28046e9f14c7a3b5d8209f6c4a1e8d7305b91',
    confermentDate: '12 December 2026',
    lmsCompletedModules: ['csc-m1', 'csc-m2', 'csc-m3'],
    lmsQuizScores: { 'csc-m1': true, 'csc-m2': true, 'csc-m3': true },
  },
  {
    id: 'fuat2026mgt001',
    matricNo: 'FUAT2026MGT001',
    fullName: 'Edidiong Peter Inyang',
    gender: 'Male',
    stateOfOrigin: 'Akwa Ibom State',
    lga: 'Oron',
    email: 'fuat2026mgt001@student.fuatech.edu.ng',
    phone: '+234 814 603 8859',
    avatarInitials: 'EI',
    avatarBg: '#C8962A',
    degreeAward: 'B.Tech.',
    programme: 'B.Tech. Agribusiness Finance & Management Technology',
    department: 'Department of Management Technology & Agribusiness',
    facultyId: 'fmgt',
    facultyName: 'Faculty of Management Technology',
    facultyCode: 'FMGT',
    level: '400 Level (Final Year)',
    entryMode: 'UTME',
    session: '2026/2027',
    levelAdviser: 'Dr. (Mrs.) Nkoyo B. Effiong',
    jambRegNo: '202641054219AK',
    aggregateScore: 80.4,
    hostel: {
      hallName: 'Obong Victor Attah Hall (Male)',
      block: 'Wing B • Enterprise Wing',
      room: 'Room B-119',
      bedSpace: 'Bed Space 02',
    },
    examDocket: {
      cbtCenter: 'FUATech Central CBT Complex — Hall 2',
      seatNumber: 'CBT-H2-088',
      biometricId: 'BIO-FUA-26188',
      clearanceCode: 'FUA-EXM-2026-MGT001',
    },
    practicum: {
      type: 'Agri-FinTech & Commodity Exchange Management Internship',
      partnerInstitution: 'AFEX Commodity Exchange Desk & Ibom Enterprise Bank',
      supervisor: 'Prof. Kufre D. Essien',
      score: 90,
      status: 'CERTIFIED & CLEARED',
      hoursLogged: '900 / 900 Hrs Verified',
    },
    courses: [
      { code: 'MGT 406', title: 'Agricultural Value-Chain Analytics & Tech Venture Governance', units: 4, type: 'CORE', lecturer: 'Dr. N. B. Effiong', caScore: 27, examScore: 59, hodLocked: true },
      { code: 'MGT 401', title: 'Agri-FinTech, Digital Payments & Cooperative Banking', units: 3, type: 'CORE', lecturer: 'Prof. K. D. Essien', caScore: 25, examScore: 52, hodLocked: true },
      { code: 'SCM 403', title: 'Cold-Chain Logistics & Export Port Operations', units: 3, type: 'CORE', lecturer: 'Dr. U. O. Ekpo', caScore: 23, examScore: 44, hodLocked: true },
      { code: 'MGT 408', title: 'Operations Research & Quantitative Decision Modelling', units: 3, type: 'CORE', lecturer: 'Dr. N. B. Effiong', caScore: 24, examScore: 49, hodLocked: true },
      { code: 'MGT 499', title: 'Final Year Agribusiness Feasibility & Venture Capstone', units: 4, type: 'PRACTICUM', lecturer: 'Prof. K. D. Essien', caScore: 27, examScore: 56, hodLocked: true },
      { code: 'GST 405', title: 'Corporate Ethics, Procurement & Public Finance', units: 2, type: 'GST', lecturer: 'Dr. U. O. Ekpo', caScore: 21, examScore: 43, hodLocked: true },
    ],
    electivesPool: [
      { code: 'MGT 414', title: 'International Agro-Commodity Trade & AfCFTA', units: 2, lecturer: 'Prof. K. D. Essien' },
      { code: 'SCM 416', title: 'ERP Inventory Control & Warehouse Receipts', units: 2, lecturer: 'Dr. U. O. Ekpo' },
    ],
    fees: [
      { id: 'm1', description: '2026/2027 Acceptance & Screening Levy', session: '2026/2027', amount: 35000, rrr: '3409-8826-6105', gateway: 'Remita TSA', status: 'PAID', paidDate: '14 Sep 2026', receiptNo: 'FUA-BUR-2026-0610' },
      { id: 'm2', description: '2026/2027 Consolidated Tuition & Analytics Lab Fee', session: '2026/2027', amount: 110000, rrr: '3409-8826-7840', gateway: 'Remita TSA', status: 'PAID', paidDate: '22 Sep 2026', receiptNo: 'FUA-BUR-2026-0784' },
      { id: 'm3', description: 'Hostel Accommodation & Facility Maintenance', session: '2026/2027', amount: 45000, rrr: '3409-8826-8994', gateway: 'Flutterwave', status: 'PAID', paidDate: '25 Sep 2026', receiptNo: 'FUA-BUR-2026-0899' },
      { id: 'm4', description: 'Convocation, Gown & Cryptographic Degree Minting', session: '2026/2027', amount: 30000, rrr: '3409-8826-9988', gateway: 'Remita TSA', status: 'PAID', paidDate: '21 Nov 2026', receiptNo: 'FUA-BUR-2026-0988' },
    ],
    graduationClearance: [
      { unit: 'Departmental & Venture Studio Clearance', officer: 'Dr. N. B. Effiong', status: 'CLEARED', clearedDate: '20 Nov 2026', remark: 'Feasibility thesis & analytics deck submitted.' },
      { unit: 'Faculty Academic Office', officer: 'Prof. K. D. Essien', status: 'CLEARED', clearedDate: '21 Nov 2026', remark: 'B.Tech. Management Technology credits verified.' },
      { unit: 'University Central E-Library', officer: 'Dr. (Mrs.) I. N. Ekpo, CLN', status: 'CLEARED', clearedDate: '21 Nov 2026', remark: 'Cleared cleanly.' },
      { unit: 'University Bursary & TSA', officer: 'Mr. U. E. Akpabio, FCA', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'All Remita & Flutterwave payments reconciled.' },
      { unit: 'Student Affairs & Hostel Directorate', officer: 'Dean of Student Affairs', status: 'CLEARED', clearedDate: '22 Nov 2026', remark: 'Room B-119 cleared.' },
      { unit: 'SIWES & Industrial Training Unit', officer: 'Director, SIWES', status: 'CLEARED', clearedDate: '23 Nov 2026', remark: 'AFEX internship assessment (90%) certified.' },
      { unit: 'ICT Directorate & Academic Registry', officer: 'Barr. Mfonabasi Isaiah', status: 'CLEARED', clearedDate: '25 Nov 2026', remark: 'Senate approval & QR degree serial issued.' },
    ],
    convocationStatus: 'SENATE APPROVED',
    certificateSerial: 'FUATech/2026/FMGT/0001',
    verificationHash: '6a2d9e4f1c8b5073d4a92f6c1e8b3047a5d2f9c6e1804b35',
    confermentDate: '12 December 2026',
    lmsCompletedModules: ['mgt-m1', 'mgt-m2'],
    lmsQuizScores: { 'mgt-m1': true, 'mgt-m2': true },
  },
];

export const INITIAL_APPLICANTS: AdmissionApplicant[] = [
  {
    id: 'app-01',
    jambRegNo: '202650118422AK',
    fullName: 'Ubongabasi Friday Udosen',
    gender: 'Male',
    stateOfOrigin: 'Akwa Ibom State',
    lga: 'Oruk Anam',
    phone: '+234 803 881 2045',
    facultyId: 'fcdt',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    degreeAward: 'B.Sc.',
    entryMode: 'UTME',
    utmeScore: 288,
    olevelPoints: 36,
    aggregateScore: 86.2,
    quotaCategory: 'Merit',
    approvalStage: 'Vice-Chancellor',
    acceptancePaid: true,
    acceptanceRRR: '3409-9901-4421',
    ocrVerified: true,
    submittedDate: '18 Nov 2026',
  },
  {
    id: 'app-02',
    jambRegNo: '202650129710CR',
    fullName: 'Ekemini Samuel Archibong',
    gender: 'Female',
    stateOfOrigin: 'Cross River State',
    lga: 'Calabar Municipal',
    phone: '+234 810 442 9811',
    facultyId: 'fagr',
    facultyCode: 'FAGR',
    facultyName: 'Faculty of Agriculture',
    programme: 'B.Agric. Sustainable Agronomy & Smart Crop Production',
    degreeAward: 'B.Agric.',
    entryMode: 'UTME',
    utmeScore: 254,
    olevelPoints: 33,
    aggregateScore: 77.8,
    quotaCategory: 'Catchment',
    approvalStage: 'Registrar',
    acceptancePaid: true,
    acceptanceRRR: '3409-9902-5518',
    ocrVerified: true,
    submittedDate: '21 Nov 2026',
  },
  {
    id: 'app-03',
    jambRegNo: '202650134088RV',
    fullName: 'Chidinma Precious Nwosu',
    gender: 'Female',
    stateOfOrigin: 'Imo State',
    lga: 'Owerri North',
    phone: '+234 806 319 7740',
    facultyId: 'feng',
    facultyCode: 'FENG',
    facultyName: 'Faculty of Engineering',
    programme: 'B.Eng. Agricultural & Bioresources Engineering',
    degreeAward: 'B.Eng.',
    entryMode: 'Direct Entry',
    utmeScore: 265,
    olevelPoints: 35,
    aggregateScore: 81.4,
    quotaCategory: 'ELDS',
    approvalStage: 'Faculty Officer',
    acceptancePaid: false,
    acceptanceRRR: '3409-9903-6642',
    ocrVerified: true,
    submittedDate: '24 Nov 2026',
  },
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '02 Dec 2026 • 08:15 WAT',
    actor: 'Prof. Joseph Essien',
    role: 'Vice-Chancellor',
    action: 'Ratified 2026/2027 Senate Graduation Roll & QR Degree Certificate Vault (6 Faculties)',
    module: 'Graduation & Certs',
    reference: 'SEN-2026-CONVOC-01',
  },
  {
    id: 'log-2',
    timestamp: '01 Dec 2026 • 16:40 WAT',
    actor: 'Barr. Mfonabasi Isaiah',
    role: 'Registrar',
    action: 'Synchronised JAMB CAPS Batch 04 & Provisioned @student.fuatech.edu.ng Cloud Identities',
    module: 'Academic Registry',
    reference: 'CAPS-SYNC-2026-04',
  },
  {
    id: 'log-3',
    timestamp: '30 Nov 2026 • 14:22 WAT',
    actor: 'Ndinanakenkpo Akai',
    role: 'University Bursar',
    action: 'Reconciled Remita TSA, Paystack & Flutterwave Settlement Batch (₦142.8M Verified)',
    module: 'Bursary & Remita',
    reference: 'TSA-REC-2026-1130',
  },
  {
    id: 'log-4',
    timestamp: '29 Nov 2026 • 11:05 WAT',
    actor: 'Dr. Edet M. Obot, MCPN',
    role: 'HOD, Computer Science',
    action: 'Applied HOD Digital Lock on CSC 404 CA (30%) + Exam (70%) Grading Matrix',
    module: 'Examinations & CBT',
    reference: 'HOD-LOCK-CSC404',
  },
];

// Grade calculation helpers (NUC 5.00 Scale)
export function getGradeInfo(total: number): { grade: string; point: number; remark: string } {
  if (total >= 70) return { grade: 'A', point: 5, remark: 'Excellent' };
  if (total >= 60) return { grade: 'B', point: 4, remark: 'Very Good' };
  if (total >= 50) return { grade: 'C', point: 3, remark: 'Good' };
  if (total >= 45) return { grade: 'D', point: 2, remark: 'Fair' };
  if (total >= 40) return { grade: 'E', point: 1, remark: 'Pass' };
  return { grade: 'F', point: 0, remark: 'Fail' };
}

export function calculateGPA(courses: CourseEnrollment[]) {
  let totalUnits = 0;
  let totalPoints = 0;
  for (const c of courses) {
    const total = Math.min(100, Math.max(0, c.caScore + c.examScore));
    const { point } = getGradeInfo(total);
    totalUnits += c.units;
    totalPoints += point * c.units;
  }
  const gpa = totalUnits > 0 ? totalPoints / totalUnits : 0;
  let classification = 'Pass';
  if (gpa >= 4.5) classification = 'First Class Honours';
  else if (gpa >= 3.5) classification = 'Second Class Honours (Upper Division)';
  else if (gpa >= 2.4) classification = 'Second Class Honours (Lower Division)';
  else if (gpa >= 1.5) classification = 'Third Class Honours';
  return {
    gpa: Number(gpa.toFixed(2)),
    totalUnits,
    totalPoints,
    classification,
  };
}

export function generateDeterministicHash(seed: string): string {
  let h1 = 0xdeadbeef ^ seed.length;
  let h2 = 0x41c6ce57 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  const hex = (n: number) => (n >>> 0).toString(16).padStart(8, '0');
  const part = `${hex(h1)}${hex(h2)}${hex(h1 ^ 0x9e3779b9)}${hex(h2 ^ 0x85ebca6b)}${hex(h1 + h2)}${hex(h1 * 3 + h2)}`;
  return part.slice(0, 48);
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
