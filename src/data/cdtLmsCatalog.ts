import { FacultyCourseLMS } from './fuatechData';

/**
 * Complete LMS Study Materials for ALL 9 Registerable 100-Level Computing & Digital Transformation Courses
 * Every course includes: Modules, Structured Lecture Notes, Key NUC CCMAS Competencies,
 * Practical Lab Tasks, Graded Knowledge Checks, Printable PDF Notes, and Obio-AI Prompts.
 */
export const CDT_100L_LMS_CATALOG: FacultyCourseLMS[] = [
  {
    facultyId: 'csc101',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    courseCode: 'CSC 101',
    courseTitle: 'Computer Science Fundamentals & Digital Agri-Computing',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    units: 4,
    coordinator: 'Dr. Edet M. Obot, MCPN',
    coordinatorTitle: 'Head, Department of Computer Science & AI Systems',
    overview:
      'Foundational computing architecture, binary & Boolean logic, networking, relational databases, and digital agriculture systems aligned with NUC CCMAS.',
    labFacility: 'FUATech AI, Cloud & Digital Computing Lab (Block C)',
    aiPrompts: [
      {
        label: 'Explain Von Neumann architecture with an Obio Akpa smart-farm analogy',
        answer:
          'Think of a mechanized cassava processing mill in Obio Akpa: Input sensors (moisture/weight scales) feed raw data into the CPU (Control Unit + ALU), Memory (RAM workbench holding active batch recipes), and Output actuators (automated dryers and packing printers).',
      },
      {
        label: 'How does binary & ASCII encoding enable IoT field telemetry?',
        answer:
          'Every soil-moisture reading (e.g., 28%) is quantized by an ADC into an 8-bit binary payload (00011100) and transmitted over low-power LoRaWAN packets to FUATech’s cloud dashboard, conserving rural battery and bandwidth.',
      },
    ],
    modules: [
      {
        id: 'csc101-m1',
        number: '01',
        title: 'Digital Computing Architecture & Von Neumann Execution Cycle',
        duration: '42 mins + Lab',
        summary: 'Fetch-Decode-Execute cycles, CPU registers, primary vs. secondary storage, and modern ARM edge processors.',
        keyConcepts: ['Fetch-Decode-Execute', 'ALU & Control Unit', 'RAM vs NVMe Storage', 'ARM Edge SoCs'],
        practicalTask: 'Diagram a 4-stage Input-Process-Storage-Output computing pipeline for an automated Obio Akpa poultry climate monitor and justify RAM vs. Flash storage choices.',
        lectureNotes: [
          'The Von Neumann architecture stores both program instructions and live sensor data in unified addressable memory.',
          'Each machine instruction cycles through Fetch (from RAM via Program Counter), Decode (Control Unit), Execute (ALU), and Write-Back.',
          'Low-power ARM microcontrollers bring Von Neumann execution directly onto solar-powered agricultural sensors in Akwa Ibom.',
        ],
        quiz: {
          question: 'Which CPU subsystem coordinates instruction fetching and orchestrates signals between memory and the ALU?',
          options: ['The Control Unit (CU)', 'The Secondary Solid-State Drive', 'The External Power Inverter', 'The Optical Display Cable'],
          correctIndex: 0,
          explanation: 'The Control Unit fetches instructions from memory, decodes opcodes, and directs data movement across the ALU and buses.',
        },
      },
      {
        id: 'csc101-m2',
        number: '02',
        title: 'Binary Systems, Boolean Logic & Structured Algorithms',
        duration: '48 mins + Lab',
        summary: 'Base-2/16 arithmetic, truth tables, flowcharts, and time-complexity intuition for scalable software.',
        keyConcepts: ['Binary & Hexadecimal', 'Boolean Gates', 'Pseudocode & Flowcharts', 'Big-O Efficiency'],
        practicalTask: 'Write clear pseudocode that triggers a drip-irrigation valve ONLY when (SoilMoisture < 25%) AND (RainForecast == FALSE) AND (TankLevel > 15%).',
        lectureNotes: [
          'Boolean AND/OR/NOT gates form the physical transistor foundation of all conditional business rules and farm automation triggers.',
          'Well-designed algorithms prevent O(n²) bottlenecks when processing thousands of student records or satellite crop tiles.',
        ],
        quiz: {
          question: 'Evaluate: (SoilMoisture < 25) AND (NOT RainForecast) when SoilMoisture = 18 and RainForecast = FALSE.',
          options: ['TRUE — irrigation actuator engages safely', 'FALSE — actuator stays off', 'UNDEFINED — syntax error', 'ZERO — divide by zero fault'],
          correctIndex: 0,
          explanation: '(18 < 25) is TRUE and (NOT FALSE) is TRUE; TRUE AND TRUE evaluates to TRUE.',
        },
      },
      {
        id: 'csc101-m3',
        number: '03',
        title: 'Computer Networks, TCP/IP & Campus Cloud Infrastructure',
        duration: '45 mins + Lab',
        summary: 'TCP/IP layering, DNS resolution, HTTPS/TLS encryption, and resilient campus Wi-Fi & LoRaWAN topologies.',
        keyConcepts: ['TCP/IP 4-Layer Model', 'DNS & HTTPS/TLS', 'Subnets & Gateways', 'Zero-Trust Access'],
        practicalTask: 'Trace the lifecycle of an HTTPS request from a student smartphone on Obio Akpa campus to fuatech.edu.ng.',
        lectureNotes: [
          'TLS 1.3 encrypts student credentials, Remita payment references, and exam scripts in transit against eavesdropping.',
          'DNS translates human-friendly domain names like fuatech.edu.ng into routable IP addresses.',
        ],
        quiz: {
          question: 'What primary security guarantee does HTTPS (TLS 1.3) provide on the FUATech EduERP portal?',
          options: ['End-to-end encryption, data integrity, and server identity authentication', 'Unlimited free cellular mobile data', 'Eliminates student passwords', 'Doubles CPU clock speed'],
          correctIndex: 0,
          explanation: 'TLS authenticates the portal server via X.509 certificates and encrypts all session traffic in transit.',
        },
      },
      {
        id: 'csc101-m4',
        number: '04',
        title: 'Relational Databases, SQL & Institutional Data Integrity',
        duration: '50 mins + SQL Lab',
        summary: 'Primary/foreign keys, 3rd Normal Form (3NF), ACID transactions, and NDPA 2023 compliance for EduERP systems.',
        keyConcepts: ['Primary & Foreign Keys', '3NF Normalization', 'ACID Transactions', 'NDPA 2023 Privacy'],
        practicalTask: 'Design a 3-table relational schema (Students, Courses, Registrations) preventing duplicate course enrollment.',
        lectureNotes: [
          'ACID database transactions guarantee that Bursary payment reconciliation and Matriculation minting never leave half-written records.',
          'Under the Nigeria Data Protection Act (NDPA 2023), Role-Based Access Control ensures students access only their personal records.',
        ],
        quiz: {
          question: 'Why does FUATech EduERP rely on ACID relational transactions for Bursary fee reconciliation?',
          options: ['Ensures every payment update is atomic, consistent, isolated, and durable', 'Allows duplicate receipts freely', 'Removes primary keys', 'Stores passwords in plain text'],
          correctIndex: 0,
          explanation: 'ACID properties guarantee financial ledger accuracy even under high concurrent student traffic.',
        },
      },
    ],
  },
  {
    facultyId: 'csc102',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    courseCode: 'CSC 102',
    courseTitle: 'Introduction to Problem Solving & Python Programming',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    units: 3,
    coordinator: 'Prof. Nsikak O. Akpan, FNCS',
    coordinatorTitle: 'Dean, Faculty of Computing & Digital Transformation',
    overview:
      'Hands-on Python programming covering variables, control flow, modular functions, file parsing, and GPA/agricultural yield calculators.',
    labFacility: 'FUATech Software Engineering Studio (Block C)',
    aiPrompts: [
      {
        label: 'Show a Python function to compute NUC 5.00 CGPA',
        answer:
          'def compute_gpa(courses):\n  pts = sum(grade_point(c["score"]) * c["units"] for c in courses)\n  units = sum(c["units"] for c in courses)\n  return round(pts / units, 2) if units else 0.0',
      },
      {
        label: 'Explain list comprehensions for filtering farm sensor logs',
        answer:
          'low_moisture = [r for r in readings if r["moisture"] < 25] filters thousands of soil sensor dictionaries in one readable, high-speed Python expression.',
      },
    ],
    modules: [
      {
        id: 'csc102-m1',
        number: '01',
        title: 'Python Syntax, Data Types & Modular Functions',
        duration: '45 mins + Code Lab',
        summary: 'Writing clean, readable Python scripts with lists, dictionaries, and type-safe functions.',
        keyConcepts: ['Variables & Types', 'Dictionaries & Lists', 'Pure Functions', 'Input Validation'],
        practicalTask: 'Write a Python function calculate_cgpa(scores_list) that maps Nigerian NUC scores (70+=5, 60+=4, 50+=3) to a 5.00 GPA.',
        lectureNotes: [
          'Decomposing problems into small, testable Python functions reduces bugs and makes academic software maintainable.',
          'Python dictionaries map unique keys (such as matriculation numbers or course codes) to structured student records in O(1) time.',
        ],
        quiz: {
          question: 'Which Python data structure is best suited for mapping unique course codes ("CSC 101") to credit units (4)?',
          options: ['Dictionary (dict)', 'Floating-point integer', 'Single Boolean flag', 'Empty comment line'],
          correctIndex: 0,
          explanation: 'Dictionaries provide O(1) key-value lookup, ideal for course codes mapped to metadata.',
        },
      },
      {
        id: 'csc102-m2',
        number: '02',
        title: 'Loops, CSV Data Processing & Agricultural Analytics',
        duration: '50 mins + Code Lab',
        summary: 'Reading real farm yield CSV datasets, filtering anomalies, and generating automated summary reports.',
        keyConcepts: ['For/While Iteration', 'CSV Parsing', 'List Comprehensions', 'Exception Handling'],
        practicalTask: 'Parse a 10-row cassava harvest CSV and compute the highest-yielding plot in Obio Akpa.',
        lectureNotes: [
          'Using try/except blocks protects production scripts against malformed user input or missing sensor readings.',
          'Python’s standard csv module streams large agricultural datasets safely without exhausting RAM.',
        ],
        quiz: {
          question: 'What is the purpose of a try/except block when reading external CSV files in Python?',
          options: ['Gracefully handle missing files or malformed rows without crashing', 'Delete the CSV file before reading it', 'Bypass Python indentation', 'Disable all loops'],
          correctIndex: 0,
          explanation: 'Exception handling allows resilient error recovery when working with external files and user inputs.',
        },
      },
    ],
  },
  {
    facultyId: 'dts104',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    courseCode: 'DTS 104',
    courseTitle: 'Digital Transformation, Data Literacy & Cloud Foundations',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    units: 3,
    coordinator: 'Engr. Dr. Anietie O. Udoh, FNCS',
    coordinatorTitle: 'Director of ICT & Digital Transformation',
    overview:
      'Explores enterprise digital transformation in Nigerian higher education, cloud architecture, SaaS governance, and verifiable digital credentials.',
    labFacility: 'FUATech Cloud & Enterprise Systems Centre',
    aiPrompts: [
      {
        label: 'How does EduERP transform manual university registries?',
        answer:
          'EduERP replaces fragmented paper files with a single source of truth connecting Admissions → Bursary Remita TSA → Registry Matriculation → Form 01 Course Reg → LMS → QR-Verified Degree Certificates.',
      },
      {
        label: 'Compare IaaS, PaaS, and SaaS for campus deployments',
        answer:
          'IaaS provides virtual servers (VPS/VMs), PaaS manages runtimes & databases, while SaaS delivers turnkey applications like Microsoft 365 Student Mail (@student.fuatech.edu.ng) directly over HTTPS.',
      },
    ],
    modules: [
      {
        id: 'dts104-m1',
        number: '01',
        title: 'Digital Campus Architecture & Role-Based Governance (RBAC)',
        duration: '40 mins + Case Study',
        summary: 'Designing paperless institutional workflows with strict least-privilege RBAC and immutable audit trails.',
        keyConcepts: ['Least-Privilege RBAC', 'Single Source of Truth', 'Audit Logs', 'Zero-Paper Workflows'],
        practicalTask: 'Map the separation of duties between Student, Financial Management, Academic Registry, and Vice-Chancellor in EduERP.',
        lectureNotes: [
          'Separation of duties ensures no single office can simultaneously collect fees, alter grades, and mint unverified degrees.',
          'Immutable audit logs record actor, timestamp, and reference ID for every institutional approval.',
        ],
        quiz: {
          question: 'Why must a Student account in EduERP be prevented from accessing Registry or Bursary controls?',
          options: ['Enforces the Principle of Least Privilege and protects institutional record integrity', 'Slows down page loading speed', 'Prevents taking LMS quizzes', 'Disables mobile viewing'],
          correctIndex: 0,
          explanation: 'Least-privilege RBAC ensures every user sees only data and actions authorized for their institutional role.',
        },
      },
      {
        id: 'dts104-m2',
        number: '02',
        title: 'Cloud Service Models, APIs & Digital Public Infrastructure',
        duration: '45 mins + Lab',
        summary: 'Connecting campus portals to JAMB CAPS, Remita TSA, Paystack webhooks, and global verification registries.',
        keyConcepts: ['REST APIs & Webhooks', 'Cloud Availability SLA', 'JAMB CAPS Integration', 'Remita TSA'],
        practicalTask: 'Document the JSON webhook payload exchanged when Remita TSA confirms a student’s ₦35,000 Acceptance Fee.',
        lectureNotes: [
          'Signed payment webhooks notify EduERP in real time once Remita TSA settles an RRR, eliminating manual bank teller queues.',
        ],
        quiz: {
          question: 'How do payment webhooks improve student fee reconciliation in EduERP?',
          options: ['Notify the Bursary portal automatically upon verified payment settlement', 'Require students to mail physical paper tellers', 'Turn off HTTPS encryption', 'Erase transaction history'],
          correctIndex: 0,
          explanation: 'Cryptographically signed webhooks automate real-time payment confirmation between payment gateways and university bursaries.',
        },
      },
    ],
  },
  {
    facultyId: 'mth101',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    courseCode: 'MTH 101',
    courseTitle: 'Elementary Mathematics I (Algebra & Discrete Structures)',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    units: 3,
    coordinator: 'Dr. Uwem B. Akpan',
    coordinatorTitle: 'Senior Lecturer, Computational Mathematics',
    overview:
      'Provides the mathematical backbone of computer science: set theory, mathematical induction, matrices, linear transformations, and discrete combinatorics.',
    labFacility: 'FUATech Quantitative & Computational Maths Studio',
    aiPrompts: [
      {
        label: 'How do Sets & Relations power SQL database joins?',
        answer:
          'Every SQL table is a mathematical relation (subset of a Cartesian product). INNER JOIN corresponds to set intersection on matching keys, while UNION merges compatible sets without duplicates.',
      },
      {
        label: 'Why are matrices essential in computer vision and AI?',
        answer:
          'Digital images of cassava leaves are 3D numeric matrices (Height × Width × RGB). Neural networks detect crop blight by multiplying pixel matrices against learned convolutional weight tensors.',
      },
    ],
    modules: [
      {
        id: 'mth101-m1',
        number: '01',
        title: 'Set Theory, Logic & Mathematical Induction for Computing',
        duration: '45 mins + Tutorial',
        summary: 'Venn operations, De Morgan’s Laws, propositional equivalence, and inductive proofs for recursive algorithms.',
        keyConcepts: ['Set Operations', 'De Morgan’s Laws', 'Propositional Logic', 'Mathematical Induction'],
        practicalTask: 'Use De Morgan’s Law to simplify NOT(FeeUnpaid OR CourseOverload) and verify with a 4-row truth table.',
        lectureNotes: [
          'De Morgan’s Laws — NOT(A OR B) ≡ (NOT A) AND (NOT B) — simplify complex portal eligibility checks cleanly.',
          'Mathematical induction proves that recursive sorting and tree-traversal algorithms terminate accurately for all N ≥ 1.',
        ],
        quiz: {
          question: 'According to De Morgan’s Law, what is logically equivalent to NOT (A OR B)?',
          options: ['(NOT A) AND (NOT B)', '(NOT A) OR (NOT B)', 'A AND B', 'A XOR B'],
          correctIndex: 0,
          explanation: 'Negating a disjunction distributes the negation and flips OR into AND: ¬(A ∨ B) ≡ (¬A) ∧ (¬B).',
        },
      },
      {
        id: 'mth101-m2',
        number: '02',
        title: 'Matrices, Determinants & Linear Systems in Data Science',
        duration: '50 mins + Problem Set',
        summary: 'Matrix multiplication, determinants, Gaussian elimination, and vector projections for machine learning.',
        keyConcepts: ['Matrix Multiplication', 'Determinants', 'Gaussian Elimination', 'Feature Vectors'],
        practicalTask: 'Model fertilizer NPK blending ratios for 3 Obio Akpa farm plots as a 3×3 linear system Ax = b and compute det(A).',
        lectureNotes: [
          'A square matrix A has an inverse A⁻¹ if and only if its determinant det(A) ≠ 0 (non-singular).',
          'Modern GPU accelerators execute millions of parallel matrix multiplications per second to train agricultural AI models.',
        ],
        quiz: {
          question: 'When does a square matrix A possess a unique multiplicative inverse A⁻¹?',
          options: ['When its determinant det(A) is non-zero', 'When every entry equals zero', 'Only when it has 100 columns', 'When two rows are identical'],
          correctIndex: 0,
          explanation: 'A square matrix is invertible (non-singular) precisely when det(A) ≠ 0.',
        },
      },
    ],
  },
  {
    facultyId: 'phy101',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    courseCode: 'PHY 101',
    courseTitle: 'General Physics I (Mechanics & Sensor Instrumentation)',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    units: 3,
    coordinator: 'Dr. Ime S. Udofia',
    coordinatorTitle: 'Senior Lecturer, Applied Physics & Instrumentation',
    overview:
      'Links Newtonian mechanics, energy conservation, fluid pressure, and electrical circuit fundamentals directly to modern agricultural IoT sensors and solar power.',
    labFacility: 'FUATech Applied Physics & Instrumentation Lab',
    aiPrompts: [
      {
        label: 'How does Ohm’s Law guide solar sensor power budgeting?',
        answer:
          'Using V = I·R and P = V·I, a 3.3V LoRaWAN moisture node drawing 45 mA during transmission consumes 0.1485 W. Calculating daily amp-hour draw lets engineers size a reliable 12V LiFePO₄ solar battery.',
      },
    ],
    modules: [
      {
        id: 'phy101-m1',
        number: '01',
        title: 'Kinematics, Newtonian Dynamics & Solar Energy Conservation',
        duration: '45 mins + Physics Lab',
        summary: 'Vector kinematics, work-energy theorem, mechanical efficiency, and photovoltaic energy conversion.',
        keyConcepts: ['SI Units & Vectors', 'Newton’s Laws', 'Work-Energy Theorem', 'Photovoltaic Efficiency'],
        practicalTask: 'Compute the electrical power (Watts) required to lift 2,000 kg of irrigation water vertically by 18 meters in 10 minutes at 75% pump efficiency.',
        lectureNotes: [
          'Gravitational potential energy ΔE = m·g·h quantifies the minimum work needed to pump borehole water to overhead farm tanks.',
          'Accounting for real-world pump and inverter efficiency prevents undersizing solar installations in Akwa Ibom.',
        ],
        quiz: {
          question: 'Which formula gives the minimum gravitational potential energy required to lift mass m to vertical height h?',
          options: ['E = m · g · h', 'E = m / h', 'E = g + h', 'E = m · v'],
          correctIndex: 0,
          explanation: 'Potential energy gained against gravity equals mass × gravitational acceleration (9.81 m/s²) × vertical height.',
        },
      },
      {
        id: 'phy101-m2',
        number: '02',
        title: 'DC Circuits, Transducers & Agricultural Sensor Calibration',
        duration: '45 mins + Bench Lab',
        summary: 'Ohm’s Law, Wheatstone bridges, analog-to-digital conversion (ADC), and thermistor/capacitive probe calibration.',
        keyConcepts: ['Ohm’s Law (V=IR)', 'Voltage Dividers', 'Capacitive Moisture Probes', 'ADC Calibration'],
        practicalTask: 'Calculate the output voltage across a 10 kΩ voltage divider connected to a 5V soil temperature thermistor.',
        lectureNotes: [
          'Physical transducers convert environmental quantities (temperature, humidity, soil dielectric constant) into measurable voltages for microcontrollers.',
        ],
        quiz: {
          question: 'What is the primary function of an environmental transducer in a smart-farm monitoring station?',
          options: ['Convert a physical parameter (e.g. temperature/moisture) into an electrical signal', 'Print paper degree certificates', 'Increase gravitational acceleration', 'Block Wi-Fi signals'],
          correctIndex: 0,
          explanation: 'Transducers translate physical environmental states into proportional electrical voltages or currents.',
        },
      },
    ],
  },
  {
    facultyId: 'gst111',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    courseCode: 'GST 111',
    courseTitle: 'Communication in English & Digital Academic Writing',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    units: 2,
    coordinator: 'Dr. (Mrs.) Ekaette N. Essien',
    coordinatorTitle: 'Coordinator, General Studies & Technical Communication',
    overview:
      'Develops clear academic writing, technical documentation, citation integrity (APA/IEEE), oral presentation skills, and professional institutional correspondence.',
    labFacility: 'FUATech Language & Digital Communication Studio',
    aiPrompts: [
      {
        label: 'How should computing students structure a technical lab report?',
        answer:
          'Follow the IEEE/IMRaD structure: Title & Abstract → Introduction & Objective → System Architecture/Methodology → Experimental Results (with labelled tables/charts) → Discussion & Conclusion → References.',
      },
    ],
    modules: [
      {
        id: 'gst111-m1',
        number: '01',
        title: 'Academic Integrity, Technical Writing & IEEE/APA Citations',
        duration: '38 mins + Seminar',
        summary: 'Clarity, active voice, plagiarism prevention, structured technical reports, and ethical AI attribution.',
        keyConcepts: ['Active Technical Prose', 'IEEE & APA Citations', 'Plagiarism Prevention', 'Executive Summaries'],
        practicalTask: 'Draft a crisp 150-word executive abstract describing how FUATech EduERP improves university governance.',
        lectureNotes: [
          'Effective technical writing prioritizes precision, active verbs, and unambiguous structure over flowery filler.',
          'Properly citing primary sources protects scholarly integrity and enables peer reproducibility.',
        ],
        quiz: {
          question: 'Which quality is MOST essential in university technical and scientific documentation?',
          options: ['Clarity, precision, verifiable evidence, and proper source attribution', 'Ambiguous jargon without references', 'Uncited copying from web pages', 'Eliminating section headings'],
          correctIndex: 0,
          explanation: 'Clear, precise prose backed by properly cited evidence is the hallmark of rigorous academic communication.',
        },
      },
    ],
  },
  {
    facultyId: 'csc108',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    courseCode: 'CSC 108',
    courseTitle: 'Agri-IoT Hardware Lab & Embedded Prototyping (Elective)',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    units: 2,
    coordinator: 'Dr. Edet M. Obot, MCPN',
    coordinatorTitle: 'Head, Department of Computer Science & AI Systems',
    overview:
      'Practical prototyping with ESP32/Arduino microcontrollers, capacitive soil probes, MQTT brokers, and solar enclosures for Obio Akpa smart farms.',
    labFacility: 'FUATech Hardware & Agri-IoT Makerspace',
    aiPrompts: [
      {
        label: 'Why use ESP32 deep-sleep mode on remote farm sensors?',
        answer:
          'Deep sleep drops ESP32 current draw from ~160 mA down to ~10 µA between 15-minute sensor wakeups, extending a single 18650 solar battery pack to months of maintenance-free operation.',
      },
    ],
    modules: [
      {
        id: 'csc108-m1',
        number: '01',
        title: 'ESP32 Microcontrollers, GPIO Wiring & Soil Telemetry Nodes',
        duration: '45 mins + Hardware Lab',
        summary: 'Reading analog/I2C sensors safely, deep-sleep power optimization, and publishing JSON telemetry via MQTT.',
        keyConcepts: ['ESP32 GPIO & I2C', 'Deep-Sleep Power Saving', 'MQTT JSON Payloads', 'IP65 Weatherproofing'],
        practicalTask: 'Write a JSON telemetry packet containing nodeId, timestamp, soilMoisturePct, and batteryVolts for Plot A4.',
        lectureNotes: [
          'Capacitive soil sensors outperform resistive forks in tropical soils because they resist electrolytic corrosion.',
          'Publishing compact JSON packets over MQTT keeps rural cellular data costs under ₦200/month per farm station.',
        ],
        quiz: {
          question: 'Why are capacitive soil moisture sensors preferred over exposed resistive probes in tropical farm deployments?',
          options: ['They resist corrosion and deliver stable readings over multiple planting seasons', 'They require 240V AC wall sockets', 'They cannot connect to microcontrollers', 'They dissolve after one rainfall'],
          correctIndex: 0,
          explanation: 'Capacitive probes have sealed electrodes with no exposed DC current path through wet soil, preventing rapid rust.',
        },
      },
    ],
  },
  {
    facultyId: 'cyb106',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    courseCode: 'CYB 106',
    courseTitle: 'Foundations of Cybersecurity & Digital Hygiene (Elective)',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    units: 2,
    coordinator: 'Engr. Dr. Anietie O. Udoh, FNCS',
    coordinatorTitle: 'Director of ICT & Cybersecurity Governance',
    overview:
      'Hands-on cybersecurity fundamentals: CIA Triad, MFA, phishing defence, cryptographic hashing (SHA-256), and Nigeria Data Protection Act (NDPA 2023).',
    labFacility: 'FUATech Defensive Cybersecurity Operations Lab',
    aiPrompts: [
      {
        label: 'Explain how SHA-256 prevents forged university degree certificates',
        answer:
          'Each FUATech degree certificate hashes MatricNo + Name + Programme + CGPA into a unique 256-bit digest embedded in the QR verification registry. Altering a single digit changes the hash completely, exposing forgery immediately.',
      },
    ],
    modules: [
      {
        id: 'cyb106-m1',
        number: '01',
        title: 'The CIA Triad, Phishing Defence & Cryptographic Credentials',
        duration: '42 mins + Cyber Lab',
        summary: 'Confidentiality, Integrity, Availability, multi-factor authentication, and verifying authentic institutional URLs.',
        keyConcepts: ['CIA Triad', 'Multi-Factor Auth (MFA)', 'SHA-256 Integrity', 'Anti-Phishing Checks'],
        practicalTask: 'Audit 3 simulated student portal login links and identify typosquatting, missing HTTPS, and credential-harvesting red flags.',
        lectureNotes: [
          'Confidentiality keeps private records secret; Integrity ensures transcripts cannot be altered silently; Availability keeps portals online during exam registration.',
          'Always verify the exact domain (fuatech.edu.ng / portal.fuatech.edu.ng) before entering institutional passcodes.',
        ],
        quiz: {
          question: 'Which pillar of the CIA Triad is directly protected by SHA-256 verification hashes on FUATech E-Transcripts?',
          options: ['Integrity — ensuring records have not been tampered with', 'Unlimited screen brightness', 'Physical classroom seating', 'Paper font size'],
          correctIndex: 0,
          explanation: 'Cryptographic hashes guarantee data integrity by immediately detecting any unauthorized alteration.',
        },
      },
    ],
  },
  {
    facultyId: 'aid110',
    facultyCode: 'FCDT',
    facultyName: 'Faculty of Computing and Digital Transformation',
    courseCode: 'AID 110',
    courseTitle: 'Applied Artificial Intelligence & Prompt Engineering for Agri-Tech (Elective)',
    programme: 'B.Sc. Computer Science & Digital Agri-Systems',
    units: 2,
    coordinator: 'Prof. Nsikak O. Akpan, FNCS',
    coordinatorTitle: 'Dean, Faculty of Computing & Digital Transformation',
    overview:
      'Practical introduction to Large Language Models, grounded Retrieval-Augmented Generation (RAG), computer-vision crop diagnostics, and responsible AI ethics.',
    labFacility: 'FUATech Generative AI & Digital Pedagogy Lab',
    aiPrompts: [
      {
        label: 'How does RAG prevent AI hallucinations in academic tutors like Obio-AI?',
        answer:
          'Retrieval-Augmented Generation retrieves verified paragraphs from the official NUC CCMAS syllabus and lecture notes first, instructing the LLM to ground its answer strictly in those cited university documents.',
      },
    ],
    modules: [
      {
        id: 'aid110-m1',
        number: '01',
        title: 'Grounded AI Tutors (RAG), Prompt Engineering & Responsible AI',
        duration: '45 mins + AI Studio',
        summary: 'Designing structured prompts, grounding LLM answers with university courseware, and mitigating bias in agri-AI.',
        keyConcepts: ['Structured Prompting', 'RAG Grounding', 'Hallucination Checks', 'AI Academic Integrity'],
        practicalTask: 'Craft a structured system prompt for an Akwa Ibom extension-agent chatbot that cites local soil pH guidelines and refuses unverified chemical dosages.',
        lectureNotes: [
          'Clear role, context, constraints, and output format transform generic AI outputs into reliable engineering workflows.',
          'Socratic AI tutors guide learners step-by-step instead of handing out raw quiz answers, preserving true mastery.',
        ],
        quiz: {
          question: 'Why does Obio-AI use Retrieval-Augmented Generation (RAG) grounded in FUATech courseware?',
          options: ['To keep responses accurate, syllabus-aligned, and resistant to factual hallucinations', 'To invent random unverified grades', 'To bypass course registration', 'To disable student quizzes'],
          correctIndex: 0,
          explanation: 'Grounding LLMs in curated institutional documents dramatically improves factual precision and curriculum relevance.',
        },
      },
    ],
  },
];
