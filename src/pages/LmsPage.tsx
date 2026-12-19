import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import { PORTAL_SITE_ORIGIN } from '../config/siteConfig';
import { QRCodeSVG } from 'qrcode.react';
import {
  BookOpen,
  CheckCircle2,
  Award,
  Sparkles,
  FlaskConical,
  Send,
  Printer,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  X,
  Home,
  Bell,
  Play,
  Pause,
  FileText,
  Menu,
  User,
  LogOut,
  GraduationCap,
  ShieldCheck,
  Library,
  Bookmark,
  Check,
  Search,
  Layers,
  MessageSquare,
  Download,
  RotateCw,
  Eye,
  Compass,
  Clock,
  Target,
  ExternalLink,
} from 'lucide-react';
import { LMS_COURSES, UNIVERSITY_PROFILE, FacultyCourseLMS } from '../data/fuatechData';
import { CDT_100L_LMS_CATALOG } from '../data/cdtLmsCatalog';
import { OPEN_COURSEWARE } from '../data/institutionalData';
import { usePortal } from '../context/PortalContext';

// Curated STEM & Computing Educational Lecture Video IDs (YouTube HD + FUATech Studio Poster Fallback)
const COURSE_VIDEO_META: Record<string, { youtubeId: string; source: string; runtime: string; license: string }> = {
  'CSC 101': { youtubeId: 'tpIctyqH29Q', source: 'CrashCourse Computer Science #1 & FUATech ICT Studio', runtime: '11m 52s', license: 'CC BY 4.0 / FUATech Open Courseware' },
  'CSC 102': { youtubeId: 'kqtD5dpn9C8', source: 'Python Programming Foundations & FUATech Code Studio', runtime: '14m 20s', license: 'CC BY 4.0 / FUATech Open Courseware' },
  'DTS 104': { youtubeId: 'M988_fsOSWo', source: 'Cloud Computing & Digital Transformation Studio', runtime: '10m 45s', license: 'CC BY 4.0 / FUATech Open Courseware' },
  'MTH 101': { youtubeId: 'fNk_zzaMoSs', source: '3Blue1Brown Linear Algebra & FUATech Maths Studio', runtime: '10m 00s', license: 'CC BY 4.0 / FUATech Open Courseware' },
  'PHY 101': { youtubeId: 'ZM8ECpBuQYE', source: 'CrashCourse Physics & FUATech Instrumentation Lab', runtime: '10m 10s', license: 'CC BY 4.0 / FUATech Open Courseware' },
  'GST 111': { youtubeId: 'n4b6S6S_32w', source: 'Academic & Technical Writing Seminar — FUATech GST', runtime: '09m 35s', license: 'CC BY 4.0 / FUATech Open Courseware' },
  'CSC 108': { youtubeId: '6mBO2vqLv38', source: 'IoT & Embedded Prototyping — FUATech Makerspace', runtime: '12m 15s', license: 'CC BY 4.0 / FUATech Open Courseware' },
  'CYB 106': { youtubeId: 'inWWhr5tnEA', source: 'Cybersecurity & Cryptography — FUATech SOC Lab', runtime: '08m 40s', license: 'CC BY 4.0 / FUATech Open Courseware' },
  'AID 110': { youtubeId: 'aircAruvnKk', source: 'Neural Networks & Applied AI — FUATech AI Hub', runtime: '15m 12s', license: 'CC BY 4.0 / FUATech Open Courseware' },
  'AGR 101': { youtubeId: 'g0j2dVuhr6s', source: 'Climate-Smart Agriculture Studio — FUATech FAGR', runtime: '11m 15s', license: 'CC BY-NC-SA 4.0 / FUATech Open Courseware' },
};

const OFFICIAL_STUDY_GUIDES: Record<
  string,
  { url: string; title: string; edition: string; pages: string; highlights: string }
> = {
  'GST 111': {
    url: '/courseware/GST111-Study-Guide-FUATech.pdf',
    title: 'GST 111 Official Study Guide eBook',
    edition: '2026 Official eBook Edition • Alegreya Sans',
    pages: '12 Pages • A4 Print-Ready PDF',
    highlights:
      'Complete 4-module IMRaD writing manual, Keshav 3-Pass reading framework, APA 7th vs. IEEE citation reference table, 10-minute seminar blueprint, 100-mark oral rubric, and 10-question practice exam with Answer Key.',
  },
  'AGR 101': {
    url: '/courseware/AGR101-Study-Guide-FUATech.pdf',
    title: 'AGR 101 Official 100L Study Guide eBook',
    edition: '2026 Official 100L Edition • Alegreya Sans',
    pages: '6 Pages • A4 Print-Ready PDF',
    highlights:
      'Niger Delta agro-ecology, acidic Ultisol remediation with cassava-peel biochar, circular crop-livestock-aquaculture loops, LoRaWAN smart farm sensors, applied field drill, and 8-question practice exam.',
  },
  'CSC 101': {
    url: '/courseware/CSC101-Study-Guide-FUATech.pdf',
    title: 'CSC 101 Official 100L Study Guide eBook',
    edition: '2026 Official 100L Edition • Alegreya Sans',
    pages: '6 Pages • A4 Print-Ready PDF',
    highlights:
      'Von Neumann architecture, binary/hex conversions, algorithmic complexity, Python 3 agri-computing scripting, Agri-IoT & cloud APIs, applied coding drill, and 8-question practice exam.',
  },
  'MTH 101': {
    url: '/courseware/MTH101-Study-Guide-FUATech.pdf',
    title: 'MTH 101 Official 100L Study Guide eBook',
    edition: '2026 Official 100L Edition • Alegreya Sans',
    pages: '6 Pages • A4 Print-Ready PDF',
    highlights:
      'Set theory & mathematical induction, AP/GP & binomial theorem, complex numbers & De Moivre’s theorem, vectors/matrices & Cramer’s rule, applied drill, and 8-question practice exam.',
  },
  'PHY 101': {
    url: '/courseware/PHY101-Study-Guide-FUATech.pdf',
    title: 'PHY 101 Official 100L Study Guide eBook',
    edition: '2026 Official 100L Edition • Alegreya Sans',
    pages: '6 Pages • A4 Print-Ready PDF',
    highlights:
      'SI dimensional analysis, kinematics & Newtonian dynamics, hydraulic pump power & Bernoulli irrigation flow, thermal physics & sensor calibration, applied calculation drill, and 8-question practice exam.',
  },
  'CHM 101': {
    url: '/courseware/CHM101-Study-Guide-FUATech.pdf',
    title: 'CHM 101 Official 100L Study Guide eBook',
    edition: '2026 Official 100L Edition • Alegreya Sans',
    pages: '6 Pages • A4 Print-Ready PDF',
    highlights:
      'Atomic orbitals & plant micronutrients, hydrogen bonding & water chemistry, stoichiometry/molarity/ppm dilutions, soil liming acid-base buffers & redox equilibria, applied titration drill, and 8-question practice exam.',
  },
  'BIO 101': {
    url: '/courseware/BIO101-Study-Guide-FUATech.pdf',
    title: 'BIO 101 Official 100L Study Guide eBook',
    edition: '2026 Official 100L Edition • Alegreya Sans',
    pages: '6 Pages • A4 Print-Ready PDF',
    highlights:
      'Cell biology & osmosis, C3 vs. C4 tropical photosynthesis & respiration, mitosis/meiosis & Mendelian crop genetics, Rhizobium nitrogen fixation & agro-biodiversity, applied Punnett drill, and 8-question practice exam.',
  },
  'ENG 101': {
    url: '/courseware/ENG101-Study-Guide-FUATech.pdf',
    title: 'ENG 101 Official 100L Study Guide eBook',
    edition: '2026 Official 100L Edition • Alegreya Sans',
    pages: '6 Pages • A4 Print-Ready PDF',
    highlights:
      'COREN engineering ethics & design loop, ISO first-angle orthographic projection, 30° isometric drawing/sectioning & CAD, workshop PPE & safety metrology, applied drawing drill, and 8-question practice exam.',
  },
  'EHS 101': {
    url: '/courseware/EHS101-Study-Guide-FUATech.pdf',
    title: 'EHS 101 Official 100L Study Guide eBook',
    edition: '2026 Official 100L Edition • Alegreya Sans',
    pages: '6 Pages • A4 Print-Ready PDF',
    highlights:
      'One Health & agro-industrial hazards, 5-tier NIOSH Hierarchy of Controls, WHO/SON WASH & POME effluent remediation, BSL-1/BSL-2 lab biosafety & ISO 45001, applied drill, and 8-question practice exam.',
  },
  'ABM 101': {
    url: '/courseware/ABM101-Study-Guide-FUATech.pdf',
    title: 'ABM 101 Official 100L Study Guide eBook',
    edition: '2026 Official 100L Edition • Alegreya Sans',
    pages: '6 Pages • A4 Print-Ready PDF',
    highlights:
      'Nigerian agribusiness value chains, farm production microeconomics, gross-margin & break-even budgeting, cooperative finance & NAFDAC digital enterprise, applied budgeting drill, and 8-question practice exam.',
  },
};

const normalizeCourseKey = (code: string) => code.replace(/\s+/g, '').toUpperCase();

const CDT_100L_LMS_COURSES: FacultyCourseLMS[] = CDT_100L_LMS_CATALOG;

const EXISTING_LMS_CODES = new Set(
  [...CDT_100L_LMS_COURSES, ...LMS_COURSES].map((c) => normalizeCourseKey(c.courseCode))
);

const OPEN_COURSEWARE_SYNTH_COURSES: FacultyCourseLMS[] = OPEN_COURSEWARE.filter(
  (ocw) => !EXISTING_LMS_CODES.has(normalizeCourseKey(ocw.code))
).map((ocw) => {
  const slug = normalizeCourseKey(ocw.code).toLowerCase();
  return {
    facultyId: `ocw-${slug}`,
    facultyCode: ocw.facultyCode,
    facultyName: ocw.facultyName,
    courseCode: ocw.code,
    courseTitle: ocw.title,
    programme: `${ocw.level} • Open Courseware (${ocw.semester})`,
    units: ocw.units,
    coordinator: ocw.instructor,
    coordinatorTitle: `Course Coordinator • ${ocw.facultyName}`,
    overview: ocw.summary,
    labFacility: `FUATech ${ocw.facultyName} Studio & Smart Campus Lab`,
    aiPrompts: [
      {
        label: `Summarize ${ocw.code} core learning outcomes`,
        answer: `${ocw.code} (${ocw.title}) builds foundational mastery across ${ocw.topics.join(', ')}. Prerequisites: ${ocw.prerequisites}.`,
      },
      {
        label: `How do I prepare for ${ocw.code} assessments?`,
        answer: `Review all ${ocw.topics.length} weekly modules in the Study Guide tab, complete each Practice Lab deliverable, and score at least 80% on the Knowledge Check.`,
      },
    ],
    modules: ocw.topics.map((topic, idx) => ({
      id: `ocw-${slug}-m${idx + 1}`,
      number: String(idx + 1).padStart(2, '0'),
      title: topic,
      duration: `${35 + idx * 5} mins`,
      summary: `Module ${idx + 1} explores ${topic} within ${ocw.title}, tailored for Nigerian agricultural, scientific, and technological contexts at FUATech Obio Akpa.`,
      keyConcepts: [topic, `${ocw.code} NUC CCMAS Standard`, ocw.facultyCode, 'Applied Field Practice'],
      practicalTask: `Prepare a concise 1-page technical brief applying "${topic}" to a real-world ${ocw.facultyName} scenario in Akwa Ibom State, citing at least two verified sources from the FUATech Open Access E-Library.`,
      lectureNotes: [
        `Core Objective: Master the principles, methodology, and quantitative benchmarks of ${topic} in ${ocw.code}.`,
        `Institutional Context: ${ocw.summary}`,
        `Applied Standards: Align all calculations, measurements, and technical citations with NUC CCMAS 2026 benchmarks and FUATech academic integrity policy (<15% Turnitin similarity).`,
      ],
      quiz: {
        question: `Which of the following best reflects the primary focus of Module ${idx + 1} (${topic}) in ${ocw.code}?`,
        options: [
          `Applying evidence-based ${topic} methods to solve real-world ${ocw.facultyName} challenges`,
          'Memorizing unverified opinions without quantitative data or citations',
          'Skipping prerequisite safety and documentation protocols',
          'Relying solely on informal social media posts instead of peer-reviewed literature',
        ],
        correctIndex: 0,
        explanation: `${ocw.code} emphasizes rigorous, reproducible application of ${topic} backed by verifiable evidence and NUC CCMAS standards.`,
      },
    })),
  };
});

type ClassroomTab =
  | 'video'
  | 'overview'
  | 'visual'
  | 'guide'
  | 'practice'
  | 'quiz'
  | 'flashcards'
  | 'roundtable'
  | 'resources'
  | 'credential';

type VideoToolbarTab = 'overview' | 'notebook' | 'record';
type HubTab = 'overview' | 'courses' | 'records' | 'settings';

const ACTIVITY_TABS: {
  id: ClassroomTab;
  num: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tint: string;
  activeClass: string;
}[] = [
  { id: 'video', num: '01', label: 'Video Lecture', icon: Play, tint: 'bg-[#EEF5EE] text-[#004d2b] border-[#C9DEC9]', activeClass: 'bg-[#004d2b] text-white border-[#C8962A]' },
  { id: 'overview', num: '02', label: 'Overview', icon: Compass, tint: 'bg-[#F8F3E6] text-[#5C420E] border-[#E6D6AE]', activeClass: 'bg-[#006B3C] text-white border-[#C8962A]' },
  { id: 'visual', num: '03', label: 'Visual Lesson', icon: Layers, tint: 'bg-[#EDF3F8] text-[#1D3B52] border-[#C8DCEB]', activeClass: 'bg-[#006B3C] text-white border-[#C8962A]' },
  { id: 'guide', num: '04', label: 'Study Guide', icon: BookOpen, tint: 'bg-[#EEF6F0] text-[#1A472A] border-[#C5E0CE]', activeClass: 'bg-[#006B3C] text-white border-[#C8962A]' },
  { id: 'practice', num: '05', label: 'Practice Lab', icon: FlaskConical, tint: 'bg-[#FBF3E8] text-[#6B4214] border-[#EAD2B2]', activeClass: 'bg-[#006B3C] text-white border-[#C8962A]' },
  { id: 'quiz', num: '06', label: 'Knowledge Check', icon: CheckCircle2, tint: 'bg-[#F3EEF8] text-[#3F245C] border-[#D9CBEB]', activeClass: 'bg-[#006B3C] text-white border-[#C8962A]' },
  { id: 'flashcards', num: '07', label: 'Flashcards', icon: RotateCw, tint: 'bg-[#EBF6F5] text-[#134A47] border-[#BEE2DF]', activeClass: 'bg-[#006B3C] text-white border-[#C8962A]' },
  { id: 'roundtable', num: '08', label: 'Roundtable', icon: MessageSquare, tint: 'bg-[#F8EFEF] text-[#5E2323] border-[#E8CACA]', activeClass: 'bg-[#006B3C] text-white border-[#C8962A]' },
  { id: 'resources', num: '09', label: 'Resources', icon: Library, tint: 'bg-[#F2F4EC] text-[#2D3E1C] border-[#D4DCC6]', activeClass: 'bg-[#006B3C] text-white border-[#C8962A]' },
  { id: 'credential', num: '10', label: 'Credential', icon: Award, tint: 'bg-[#F9F3DF] text-[#5E4409] border-[#E4CF94]', activeClass: 'bg-[#004d2b] text-[#e8b84b] border-[#C8962A]' },
];

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const LmsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    session,
    logout,
    activeStudent,
    demoApp,
    completeLmsModule,
    lmsPracticeResponses,
    saveLmsPractice,
    lmsQuizScoresPct,
    saveLmsQuizScore,
    lmsNotifications,
    markAllLmsRead,
  } = usePortal();

  const baseAllCourses: FacultyCourseLMS[] = [
    ...CDT_100L_LMS_COURSES,
    ...LMS_COURSES,
    ...OPEN_COURSEWARE_SYNTH_COURSES,
  ];
  const gstFirst = baseAllCourses.find((c) => normalizeCourseKey(c.courseCode) === 'GST111');
  const allAvailableCourses: FacultyCourseLMS[] = gstFirst
    ? [gstFirst, ...baseAllCourses.filter((c) => c.facultyId !== gstFirst.facultyId)]
    : baseAllCourses;

  const isHeroComputingStudent =
    session?.role === 'student' &&
    (session.userId === 'demo-applicant' ||
      session.matricNo === demoApp.matricNo ||
      session.matricNo === demoApp.appNo);

  const registeredCdtLms = CDT_100L_LMS_COURSES.filter((c) =>
    demoApp.registeredCourseCodes.includes(c.courseCode)
  );

  const paramCourse = searchParams.get('course') || '';
  const normalizedParamCourse = normalizeCourseKey(paramCourse);
  const requestedFromAll = normalizedParamCourse
    ? allAvailableCourses.find(
        (c) =>
          c.facultyId.toLowerCase() === paramCourse.toLowerCase() ||
          normalizeCourseKey(c.courseCode) === normalizedParamCourse
      )
    : undefined;

  const baseVisibleCourses = isHeroComputingStudent
    ? registeredCdtLms.length > 0
      ? registeredCdtLms
      : CDT_100L_LMS_COURSES
    : session?.role === 'student'
    ? [
        ...LMS_COURSES.filter((c) => c.facultyId === activeStudent.facultyId),
        ...CDT_100L_LMS_COURSES.slice(0, 3),
      ]
    : allAvailableCourses;

  const visibleCourses =
    requestedFromAll && !baseVisibleCourses.some((c) => c.facultyId === requestedFromAll.facultyId)
      ? [requestedFromAll, ...baseVisibleCourses]
      : baseVisibleCourses;

  const initialCourse = requestedFromAll || visibleCourses[0];

  const paramTab = searchParams.get('tab') as ClassroomTab | null;
  const validInitialTab: ClassroomTab =
    paramTab && ACTIVITY_TABS.some((t) => t.id === paramTab) ? paramTab : 'video';

  const [selectedCourseId, setSelectedCourseId] = useState<string>(initialCourse.facultyId);
  const course = visibleCourses.find((c) => c.facultyId === selectedCourseId) || visibleCourses[0];

  const [moduleIndex, setModuleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<ClassroomTab>(validInitialTab);
  const [videoToolbarTab, setVideoToolbarTab] = useState<VideoToolbarTab>('overview');
  const [curriculumSearch, setCurriculumSearch] = useState('');
  const [expandedModuleIdx, setExpandedModuleIdx] = useState<number | null>(0);

  // Video player & chapters
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoChapter, setVideoChapter] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  // Visual stepper stage
  const [visualStage, setVisualStage] = useState(0);

  // Flashcards state
  const [flashcardIdx, setFlashcardIdx] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);

  // Drawers & modals
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [updatesOpen, setUpdatesOpen] = useState(false);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const [hubOpen, setHubOpen] = useState(false);
  const [hubTab, setHubTab] = useState<HubTab>('overview');
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [studyGoal, setStudyGoal] = useState('Achieve First Class Honours & build an Obio Akpa Agri-AI Capstone');
  const [pdfPreviewModIdx, setPdfPreviewModIdx] = useState<number | null>(null);
  const [showLmsCert, setShowLmsCert] = useState(false);

  // Notebook (localStorage per module)
  const currentModule = course.modules[moduleIndex] || course.modules[0];
  const [notebookText, setNotebookText] = useState('');
  const [notebookSaved, setNotebookSaved] = useState(false);

  // Practice Lab & Model Approach toggle
  const [practiceDraft, setPracticeDraft] = useState('');
  const [practiceSavedToast, setPracticeSavedToast] = useState(false);
  const [showModelApproach, setShowModelApproach] = useState(false);

  // Knowledge Check
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Roundtable Cohort Discussion (localStorage per course)
  const [roundtablePosts, setRoundtablePosts] = useState<{ author: string; role: string; text: string; time: string }[]>([]);
  const [roundtableInput, setRoundtableInput] = useState('');

  // Obio-AI Chat state
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([]);

  const profileRef = useRef<HTMLDivElement>(null);

  // Sync per-module state when module changes
  useEffect(() => {
    setPracticeDraft(lmsPracticeResponses[currentModule.id] || '');
    setSelectedOption(null);
    setQuizSubmitted(false);
    setVideoChapter(0);
    setIsPlaying(false);
    setVisualStage(0);
    setFlashcardIdx(0);
    setFlashcardFlipped(false);
    setShowModelApproach(false);

    try {
      const savedNote = localStorage.getItem(`fuatech_note_${currentModule.id}`) || '';
      setNotebookText(savedNote);
    } catch {
      setNotebookText('');
    }

    setAiMessages([
      {
        role: 'ai',
        text: `Hello ${session?.fullName || activeStudent.fullName}! I am Obio-AI, your course-grounded tutor for ${course.courseCode} — Module ${currentModule.number}: ${currentModule.title}. Ask anything about this lesson or click a quick prompt below.`,
      },
    ]);
  }, [
    currentModule.id,
    course.courseCode,
    currentModule.number,
    currentModule.title,
    lmsPracticeResponses,
    session?.fullName,
    activeStudent.fullName,
  ]);

  // Load roundtable posts per course
  useEffect(() => {
    try {
      const raw = localStorage.getItem(`fuatech_roundtable_${course.courseCode}`);
      if (raw) {
        setRoundtablePosts(JSON.parse(raw));
      } else {
        setRoundtablePosts([
          {
            author: course.coordinator,
            role: 'Course Coordinator',
            text: `Welcome to ${course.courseCode} (${course.courseTitle}) Roundtable! Share your observations from ${course.labFacility} or ask questions on Module ${currentModule.number}.`,
            time: 'Cohort Pin',
          },
        ]);
      }
    } catch {
      setRoundtablePosts([]);
    }
  }, [course.courseCode, course.courseTitle, course.coordinator, course.labFacility, currentModule.number]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    if (showLmsCert || pdfPreviewModIdx !== null) {
      document.body.classList.add('has-print-modal');
    } else {
      document.body.classList.remove('has-print-modal');
    }
    return () => document.body.classList.remove('has-print-modal');
  }, [showLmsCert, pdfPreviewModIdx]);

  // Derived Learner Profile
  const learnerName = session?.fullName || activeStudent.fullName;
  const learnerMatric = isHeroComputingStudent
    ? demoApp.matricNo || demoApp.appNo
    : session?.matricNo || activeStudent.matricNo;
  const learnerEmail = isHeroComputingStudent
    ? demoApp.institutionalEmail || demoApp.email
    : session?.email || activeStudent.email;
  const learnerFaculty = isHeroComputingStudent ? demoApp.facultyName : activeStudent.facultyName;
  const learnerProgramme = isHeroComputingStudent ? demoApp.programme : activeStudent.programme;
  const learnerLevel = isHeroComputingStudent ? '100 Level (Pioneer Undergraduate)' : activeStudent.level;
  const learnerInitials = learnerName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  const completedInCourse = course.modules.filter((m) =>
    activeStudent.lmsCompletedModules.includes(m.id)
  ).length;
  const progressPct = Math.round((completedInCourse / course.modules.length) * 100);
  const quizzesPassed = course.modules.filter(
    (m) => (lmsQuizScoresPct[m.id] || 0) >= 70 || activeStudent.lmsQuizScores[m.id]
  ).length;
  const practicesDone = course.modules.filter(
    (m) => (lmsPracticeResponses[m.id] || '').trim().length > 0
  ).length;
  const unreadCount = lmsNotifications.filter((n) => n.unread).length;

  const isCurrentModDone = activeStudent.lmsCompletedModules.includes(currentModule.id);
  const currentQuizPct = lmsQuizScoresPct[currentModule.id] || (activeStudent.lmsQuizScores[currentModule.id] ? 100 : 0);
  const currentPracticeSaved = (lmsPracticeResponses[currentModule.id] || '').trim().length > 0;

  // Filtered curriculum modules
  const filteredModules = course.modules
    .map((m, idx) => ({ mod: m, idx }))
    .filter(({ mod }) => {
      if (!curriculumSearch.trim()) return true;
      const q = curriculumSearch.toLowerCase();
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.summary.toLowerCase().includes(q) ||
        mod.keyConcepts.some((k) => k.toLowerCase().includes(q))
      );
    });

  // Flashcards built from currentModule concepts + lecture notes
  const flashcards = [
    ...currentModule.keyConcepts.map((concept, i) => ({
      front: concept,
      back:
        currentModule.lectureNotes[i % currentModule.lectureNotes.length] ||
        currentModule.summary,
    })),
    {
      front: `Practical Application — ${course.courseCode}`,
      back: currentModule.practicalTask,
    },
  ];

  // Visual 4-Stage Stepper derived from module
  const visualStages = [
    {
      step: '01',
      title: 'Concept & Theory',
      subtitle: currentModule.keyConcepts[0] || 'Core Foundations',
      detail: currentModule.summary,
    },
    {
      step: '02',
      title: 'System Architecture',
      subtitle: currentModule.keyConcepts[1] || 'Technical Model',
      detail: currentModule.lectureNotes[0] || currentModule.summary,
    },
    {
      step: '03',
      title: 'Obio Akpa Lab Execution',
      subtitle: course.labFacility,
      detail: currentModule.practicalTask,
    },
    {
      step: '04',
      title: 'Verification & Mastery',
      subtitle: currentModule.keyConcepts[2] || 'Assessment & Ethics',
      detail:
        currentModule.lectureNotes[1] ||
        `Validate your understanding through the ${course.courseCode} Knowledge Check and peer Roundtable.`,
    },
  ];

  const videoChapters = [
    { label: '01. Foundations & Context', time: '00:00 – 14:20', note: currentModule.summary },
    { label: '02. Core Technical Architecture', time: '14:20 – 31:05', note: currentModule.lectureNotes[0] || currentModule.summary },
    { label: '03. Obio Akpa Lab Demonstration', time: '31:05 – 45:00', note: currentModule.practicalTask },
  ];

  const handleSaveNotebook = () => {
    try {
      localStorage.setItem(`fuatech_note_${currentModule.id}`, notebookText);
    } catch {
      // ignore storage quota errors
    }
    setNotebookSaved(true);
    setTimeout(() => setNotebookSaved(false), 2500);
  };

  const handleSavePractice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!practiceDraft.trim()) return;
    saveLmsPractice(currentModule.id, practiceDraft.trim());
    setPracticeSavedToast(true);
    setTimeout(() => setPracticeSavedToast(false), 3000);
  };

  const handleGradeQuiz = () => {
    if (selectedOption === null) return;
    setQuizSubmitted(true);
    const pct = selectedOption === currentModule.quiz.correctIndex ? 100 : 40;
    saveLmsQuizScore(currentModule.id, pct);
  };

  const handlePostRoundtable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roundtableInput.trim()) return;
    const next = [
      {
        author: learnerName,
        role: `${learnerMatric} • Student`,
        text: roundtableInput.trim(),
        time: 'Just now',
      },
      ...roundtablePosts,
    ];
    setRoundtablePosts(next);
    setRoundtableInput('');
    try {
      localStorage.setItem(`fuatech_roundtable_${course.courseCode}`, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAskAi = (promptText: string, presetAnswer?: string) => {
    const q = promptText.trim();
    if (!q) return;
    const reply =
      presetAnswer ||
      `Grounded in ${course.courseCode} Module ${currentModule.number} (${currentModule.title}): focus on ${currentModule.keyConcepts.join(', ')}. Apply these principles directly to your ${course.labFacility} lab task.`;
    setAiMessages((prev) => [...prev, { role: 'user', text: q }, { role: 'ai', text: reply }]);
    setAiInput('');
  };

  const switchCourse = (facultyId: string) => {
    setSelectedCourseId(facultyId);
    setModuleIndex(0);
    setExpandedModuleIdx(0);
    setSearchParams({ course: facultyId });
    setMobileSidebarOpen(false);
  };

  const selectModuleAndTab = (idx: number, tab: ClassroomTab) => {
    setModuleIndex(idx);
    setExpandedModuleIdx(idx);
    setActiveTab(tab);
    setMobileSidebarOpen(false);
  };

  const videoMeta = COURSE_VIDEO_META[course.courseCode] || {
    youtubeId: 'tpIctyqH29Q',
    source: `FUATech Digital Studio — ${course.coordinator}`,
    runtime: '12m 00s',
    license: 'CC BY 4.0 / FUATech Open Courseware',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f2] text-[#1a1a1a]">
      {/* =================================================================== */}
      {/* TOP UTILITY STRIP (Institutional LMS Status & Quick Navigation)     */}
      {/* =================================================================== */}
      <div className="no-print bg-[#0a1a10] text-[#E6E0D0] border-b border-[#C8962A]/30 text-[11px]">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-6 py-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded bg-[#006B3C] text-[#e8b84b] font-extrabold uppercase tracking-wider text-[10px] shrink-0">
              DIGITAL LMS
            </span>
            <span className="truncate text-[#D7E3DC]">
              {UNIVERSITY_PROFILE.name} • {course.courseCode}: {course.courseTitle} ({UNIVERSITY_PROFILE.session} Session)
            </span>
          </div>
          <Link
            to="/portal"
            className="inline-flex items-center gap-1 text-[#e8b84b] hover:text-white font-semibold shrink-0"
          >
            <span>Student Portal</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* =================================================================== */}
      {/* MAIN LMS HEADER BAR                                                 */}
      {/* =================================================================== */}
      <header className="no-print sticky top-0 z-40 bg-[#FCFBF7]/95 backdrop-blur-md border-b border-[#E2DAC7] shadow-sm">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left: Mobile Curriculum Toggle + Brand */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[40px] rounded-xl bg-[#004d2b] text-white text-xs font-bold cursor-pointer shrink-0"
              aria-label="Toggle Course Curriculum"
            >
              <Menu className="w-4 h-4 text-[#e8b84b]" />
              <span className="hidden sm:inline">Curriculum</span>
            </button>

            <Link to="/portal" className="flex items-center gap-2 min-w-0">
              <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white p-0.5 ring-2 ring-[#C8962A] shadow-sm shrink-0">
                <img src="/fuatech-logo.png" alt="FUATech Seal" className="h-full w-full object-contain" />
              </div>
              <div className="leading-tight min-w-0">
                <div className="font-editorial text-sm sm:text-base font-bold text-[#004d2b] whitespace-nowrap">
                  <span className="sm:hidden">FUATech LMS</span>
                  <span className="hidden sm:inline">FUATech Digital LMS</span>
                </div>
                <div className="hidden sm:block text-[10px] font-bold tracking-wider uppercase text-[#9a701c] truncate">
                  Obio Akpa • Open Courseware & Lab Studio
                </div>
              </div>
            </Link>
          </div>

          {/* Right: Portal Home, Obio-AI Companion, Notifications, Learner Hub */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/portal"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#D4CCB8] hover:border-[#006B3C] text-xs font-bold text-[#004d2b] transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-[#006B3C]" />
              <span>EduERP Portal</span>
            </Link>

            <button
              onClick={() => setAiDrawerOpen(true)}
              aria-label="Open Obio-AI Learning Companion"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[40px] rounded-xl bg-[#004d2b] hover:bg-[#2B5826] text-white text-xs font-bold shadow-sm cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#e8b84b]" />
              <span className="hidden sm:inline">Obio-AI Tutor</span>
            </button>

            <button
              onClick={() => {
                setUpdatesOpen(true);
                markAllLmsRead();
              }}
              className="relative p-2.5 rounded-xl border border-[#D4CCB8] hover:border-[#006B3C] text-[#004d2b] cursor-pointer"
              aria-label="Course Updates"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#C8962A] text-[#004d2b] text-[10px] font-extrabold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Learner Hub Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl bg-[#f5f5f2] border border-[#D4CCB8] hover:border-[#006B3C] cursor-pointer"
              >
                <div className="h-7 w-7 rounded-lg bg-[#006B3C] text-[#F5E7BE] text-xs font-extrabold flex items-center justify-center shrink-0">
                  {learnerInitials || 'ST'}
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <div className="text-xs font-bold text-[#004d2b] max-w-[120px] truncate">{learnerName}</div>
                  <div className="text-[10px] font-mono text-[#006B3C]">{learnerMatric}</div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#525e57]" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-[#E2DAC7] shadow-2xl p-3 space-y-2 z-50 text-xs">
                  <div className="pb-2 border-b border-[#EFECE3]">
                    <div className="font-bold text-[#004d2b]">{learnerName}</div>
                    <div className="font-mono text-[11px] text-[#006B3C] truncate">{learnerEmail}</div>
                  </div>
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      setHubTab('overview');
                      setHubOpen(true);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#f5f5f2] font-semibold flex items-center gap-2 cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5 text-[#006B3C]" /> Learner Hub & Progress
                  </button>
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      setHubTab('records');
                      setHubOpen(true);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#f5f5f2] font-semibold flex items-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#006B3C]" /> Course Transcript & Records
                  </button>
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      setShowLmsCert(true);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#f5f5f2] font-semibold flex items-center gap-2 cursor-pointer"
                  >
                    <Award className="w-3.5 h-3.5 text-[#9a701c]" /> View Mastery Certificate
                  </button>
                  <div className="pt-1 border-t border-[#EFECE3]">
                    <button
                      onClick={() => {
                        logout();
                        navigate('/login');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-red-50 text-red-700 font-bold flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out of EduERP
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* =================================================================== */}
      {/* WORKSPACE SHELL: PERSISTENT CURRICULUM SIDEBAR + MAIN STAGE          */}
      {/* =================================================================== */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto flex relative">
        {/* Mobile Sidebar Backdrop */}
        {mobileSidebarOpen && (
          <div
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-[#0a1a10]/60 backdrop-blur-xs lg:hidden"
          />
        )}

        {/* LEFT CURRICULUM SIDEBAR */}
        <aside
          className={`no-print fixed lg:sticky top-0 lg:top-16 z-50 lg:z-20 h-screen lg:h-[calc(100vh-4rem)] w-80 shrink-0 bg-[#FCFBF7] border-r border-[#E2DAC7] flex flex-col transition-transform duration-200 ${
            mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          {/* Mobile close header */}
          <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-[#E2DAC7] bg-[#004d2b] text-white">
            <span className="font-editorial font-bold text-sm">Course Curriculum</span>
            <button
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close Course Curriculum"
              className="p-2.5 rounded-lg hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-4 border-b border-[#E2DAC7]">
            {/* Course Switcher */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#9a701c] mb-1.5">
                Active Registered Course
              </label>
              <select
                value={course.facultyId}
                onChange={(e) => switchCourse(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#D4CCB8] focus:border-[#006B3C] text-xs font-bold text-[#004d2b] outline-none cursor-pointer"
              >
                {visibleCourses.map((c) => (
                  <option key={c.facultyId} value={c.facultyId}>
                    {c.courseCode} — {c.courseTitle}
                  </option>
                ))}
              </select>
            </div>

            {/* Learning Path & Progress */}
            <div className="p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] space-y-2">
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-[#006B3C]">
                <span>Your Learning Path</span>
                <span className="tabular-nums">{progressPct}%</span>
              </div>
              <div className="font-editorial text-sm font-bold text-[#004d2b] leading-snug">
                {course.courseCode}: {course.courseTitle}
              </div>
              <div className="h-2 rounded-full bg-[#E2DAC7] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#008f52] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="text-[11px] text-[#525e57]">
                {completedInCourse}/{course.modules.length} modules completed • {practicesDone} lab(s) saved
              </div>
            </div>

            {/* Search Curriculum */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#5B6F65] absolute left-3 top-3" />
              <input
                value={curriculumSearch}
                onChange={(e) => setCurriculumSearch(e.target.value)}
                placeholder="Search curriculum..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-[#D4CCB8] focus:border-[#006B3C] text-xs outline-none"
              />
            </div>
          </div>

          {/* Module Accordion Tree */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {filteredModules.length === 0 ? (
              <div className="p-4 text-center text-xs text-[#5B6F65] bg-white rounded-xl border border-[#E2DAC7]">
                No matching module. Try another keyword.
              </div>
            ) : (
              filteredModules.map(({ mod, idx }) => {
                const isSelected = idx === moduleIndex;
                const isExpanded = expandedModuleIdx === idx;
                const done = activeStudent.lmsCompletedModules.includes(mod.id);
                return (
                  <div
                    key={mod.id}
                    className={`rounded-xl border transition-all overflow-hidden ${
                      isSelected
                        ? 'border-[#006B3C] bg-white shadow-sm'
                        : 'border-[#E2DAC7] bg-white/70 hover:bg-white'
                    }`}
                  >
                    <button
                      onClick={() => {
                        setModuleIndex(idx);
                        setExpandedModuleIdx(isExpanded ? null : idx);
                      }}
                      className="w-full p-3 text-left flex items-start gap-2.5 cursor-pointer"
                    >
                      <span
                        className={`h-7 w-7 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                          done
                            ? 'bg-[#008f52] text-white'
                            : isSelected
                            ? 'bg-[#004d2b] text-[#e8b84b]'
                            : 'bg-[#f5f5f2] text-[#004d2b] border border-[#E2DAC7]'
                        }`}
                      >
                        {done ? <Check className="w-3.5 h-3.5" /> : mod.number}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-[#004d2b] leading-snug">{mod.title}</div>
                        <div className="text-[10px] text-[#5B6F65] mt-0.5">{mod.duration}</div>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#5B6F65] shrink-0 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="px-3 pb-3 pt-1 border-t border-[#F0ECE1] space-y-1">
                        {[
                          { tab: 'video' as ClassroomTab, label: 'Video Lecture' },
                          { tab: 'overview' as ClassroomTab, label: 'Overview' },
                          { tab: 'visual' as ClassroomTab, label: 'Visual Lesson' },
                          { tab: 'guide' as ClassroomTab, label: 'Study Guide' },
                          { tab: 'practice' as ClassroomTab, label: 'Practice Lab' },
                          { tab: 'quiz' as ClassroomTab, label: 'Knowledge Check' },
                          { tab: 'flashcards' as ClassroomTab, label: 'Flashcards' },
                        ].map((link) => (
                          <button
                            key={link.tab}
                            onClick={() => selectModuleAndTab(idx, link.tab)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                              isSelected && activeTab === link.tab
                                ? 'bg-[#004d2b] text-[#e8b84b]'
                                : 'text-[#3C5247] hover:bg-[#f5f5f2]'
                            }`}
                          >
                            <span>{link.label}</span>
                            <ChevronRight className="w-3 h-3 opacity-60" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="p-3.5 border-t border-[#E2DAC7] bg-[#f5f5f2] text-[11px] text-[#525e57] flex items-center justify-between gap-2">
            <span>Learn at your own pace • Synced to EduERP</span>
            <button
              onClick={() => {
                setHubTab('overview');
                setHubOpen(true);
              }}
              className="text-[#006B3C] font-bold hover:underline cursor-pointer shrink-0"
            >
              Hub
            </button>
          </div>
        </aside>

        {/* ================================================================= */}
        {/* MAIN LEARNING WORKSPACE                                           */}
        {/* ================================================================= */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* MODULE HERO BANNER (FUATech Green & Gold) */}
          <section className="rounded-2xl bg-[#004d2b] text-white border border-[#C8962A]/50 shadow-xl overflow-hidden">
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                  <span className="text-[#e8b84b]">{course.facultyName}</span>
                  <span className="text-white/40">/</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#006B3C] text-[#F5E7BE]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    MODULE {currentModule.number}
                  </span>
                </div>

                <h1 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                  {currentModule.title}{' '}
                  <span className="text-[#e8b84b]">({course.courseCode})</span>
                </h1>

                <p className="text-xs sm:text-sm text-[#D0E2D9] max-w-2xl leading-relaxed">
                  {currentModule.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-[#EFE9D8]">
                    <Clock className="w-3.5 h-3.5 text-[#e8b84b]" /> {currentModule.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-[#EFE9D8]">
                    <BookOpen className="w-3.5 h-3.5 text-[#e8b84b]" /> Structured Guide & Notes
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-[#EFE9D8]">
                    <FlaskConical className="w-3.5 h-3.5 text-[#e8b84b]" /> {course.labFacility}
                  </span>
                </div>
              </div>

              {/* Right Emblem Card */}
              <div className="lg:col-span-4 flex lg:justify-end">
                <div className="w-full max-w-xs rounded-2xl bg-[#0a1a10]/90 border border-[#C8962A]/40 p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-white p-1 ring-2 ring-[#C8962A] shrink-0">
                      <img src="/fuatech-logo.png" alt="FUATech Crest" className="h-full w-full object-contain" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8b84b]">Module Progress</div>
                      <div className="font-editorial text-2xl font-bold text-white tabular-nums">
                        {currentModule.number} / 0{course.modules.length}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => completeLmsModule(activeStudent.id, currentModule.id, !isCurrentModDone)}
                    className={`px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                      isCurrentModDone
                        ? 'bg-[#008f52] text-white'
                        : 'bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b]'
                    }`}
                  >
                    {isCurrentModDone ? 'Completed ✓' : 'Mark Done'}
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Strip */}
            <div className="bg-[#0a1a10] px-6 sm:px-8 py-3 border-t border-[#C8962A]/25 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded bg-[#006B3C] text-[#F5E7BE] font-extrabold text-[10px] uppercase">
                  {learnerLevel.split(' ')[0]} {learnerLevel.split(' ')[1] || 'LEVEL'}
                </span>
                <span className="italic text-[#CBB882]">“{UNIVERSITY_PROFILE.motto}”</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  disabled={moduleIndex === 0}
                  onClick={() => selectModuleAndTab(Math.max(0, moduleIndex - 1), activeTab)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white font-bold cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev
                </button>
                <button
                  disabled={moduleIndex >= course.modules.length - 1}
                  onClick={() => selectModuleAndTab(Math.min(course.modules.length - 1, moduleIndex + 1), activeTab)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C8962A] hover:bg-[#C2A04E] disabled:opacity-40 text-[#004d2b] font-extrabold cursor-pointer"
                >
                  Next Module <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* 10-TAB ACTIVITY RIBBON (Responsive Wrap — All 10 Tabs Visible) */}
          <nav aria-label="Learning activities" className="no-print">
            <div className="flex flex-wrap items-center gap-1.5">
              {ACTIVITY_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold whitespace-nowrap cursor-pointer transition-all ${
                      active ? `${tab.activeClass} shadow-sm` : `${tab.tint} hover:brightness-95`
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="opacity-70 font-mono text-[10px]">{tab.num}</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* ================================================================= */}
          {/* ACTIVITY 01: VIDEO LECTURE + 3-TAB TOOLBAR + RIGHT RAIL           */}
          {/* ================================================================= */}
          {activeTab === 'video' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              {/* Left 8 Cols: Video Player + 3-Tab Toolbar */}
              <div className="xl:col-span-8 space-y-5">
                <div className="bg-white rounded-2xl border border-[#E2DAC7] shadow-sm overflow-hidden">
                  {/* Video Player Stage */}
                  <div className="bg-[#0a1a10] aspect-video relative flex flex-col justify-between p-5 text-white">
                    {isPlaying ? (
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src={`https://www.youtube-nocookie.com/embed/${videoMeta.youtubeId}?autoplay=1&rel=0`}
                        title={`${course.courseCode} Lecture`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <>
                        <img
                          src="/lms-lecture-poster.jpg"
                          alt="FUATech Lecture Studio"
                          className="absolute inset-0 w-full h-full object-cover opacity-35"
                        />
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-lg bg-[#006B3C] text-[#F5E7BE] text-[10px] font-extrabold uppercase">
                            {course.courseCode} • {videoMeta.runtime}
                          </span>
                          <a
                            href={`https://www.youtube.com/watch?v=${videoMeta.youtubeId}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/50 hover:bg-black/75 text-xs text-white"
                          >
                            Watch on YouTube <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>

                        <div className="relative z-10 text-center space-y-3 my-auto">
                          <button
                            onClick={() => setIsPlaying(true)}
                            className="h-16 w-16 rounded-full bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] flex items-center justify-center mx-auto shadow-2xl cursor-pointer transition-transform hover:scale-105"
                            aria-label="Play Video Lecture"
                          >
                            <Play className="w-7 h-7 ml-0.5" />
                          </button>
                          <div>
                            <div className="font-editorial text-lg sm:text-xl font-bold">{currentModule.title}</div>
                            <div className="text-xs text-[#D0E2D9]">{videoMeta.source}</div>
                          </div>
                        </div>

                        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#D7E3DC]">
                          <span>Chapter: {videoChapters[videoChapter].label}</span>
                          <span>{videoMeta.license}</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Chapter Selector + Transcript Toggle */}
                  <div className="p-4 bg-[#FCFBF7] border-b border-[#E2DAC7] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {videoChapters.map((ch, idx) => (
                        <button
                          key={ch.label}
                          onClick={() => setVideoChapter(idx)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                            videoChapter === idx
                              ? 'bg-[#004d2b] text-[#e8b84b]'
                              : 'bg-white border border-[#E2DAC7] text-[#3C5247] hover:border-[#006B3C]'
                          }`}
                        >
                          {ch.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      {isPlaying && (
                        <button
                          onClick={() => setIsPlaying(false)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#f5f5f2] border border-[#D4CCB8] text-xs font-bold cursor-pointer"
                        >
                          <Pause className="w-3.5 h-3.5" /> Close Player
                        </button>
                      )}
                      <button
                        onClick={() => setShowTranscript(!showTranscript)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#006B3C]/10 text-[#006B3C] text-xs font-bold cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" /> {showTranscript ? 'Hide Transcript' : 'Transcript'}
                      </button>
                    </div>
                  </div>

                  {showTranscript && (
                    <div className="p-4 bg-[#f5f5f2] border-b border-[#E2DAC7] text-xs text-[#2F463B] space-y-1.5">
                      <div className="font-bold text-[#004d2b]">
                        {videoChapters[videoChapter].label} ({videoChapters[videoChapter].time})
                      </div>
                      <p>{videoChapters[videoChapter].note}</p>
                    </div>
                  )}

                  {/* Integrated 3-Tab Video Toolbar: Overview | Notebook | Learning Record */}
                  <div className="p-5 space-y-5">
                    <div className="flex items-center gap-2 border-b border-[#E2DAC7] pb-3">
                      {[
                        { id: 'overview' as VideoToolbarTab, label: 'Overview' },
                        { id: 'notebook' as VideoToolbarTab, label: 'Notebook' },
                        { id: 'record' as VideoToolbarTab, label: 'Learning Record' },
                      ].map((vt) => (
                        <button
                          key={vt.id}
                          onClick={() => setVideoToolbarTab(vt.id)}
                          className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                            videoToolbarTab === vt.id
                              ? 'bg-[#004d2b] text-[#e8b84b]'
                              : 'bg-[#f5f5f2] text-[#3C5247] hover:bg-[#EAE5D5]'
                          }`}
                        >
                          {vt.label}
                        </button>
                      ))}
                    </div>

                    {videoToolbarTab === 'overview' && (
                      <div className="space-y-5">
                        {/* Facilitator Card */}
                        <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="h-11 w-11 rounded-full bg-[#006B3C] text-[#F5E7BE] font-bold text-sm flex items-center justify-center shrink-0">
                              {course.coordinator.split(' ').slice(0, 2).map((n) => n[0]).join('')}
                            </div>
                            <div>
                              <div className="text-[10px] font-extrabold uppercase text-[#9a701c]">Course Coordinator</div>
                              <div className="font-bold text-sm text-[#004d2b]">{course.coordinator}</div>
                              <div className="text-xs text-[#525e57]">{course.facultyName}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => setActiveTab('guide')}
                            className="px-4 py-2 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-bold cursor-pointer shrink-0"
                          >
                            Open Study Guide →
                          </button>
                        </div>

                        {/* Written Video Takeaways */}
                        <div>
                          <h3 className="font-editorial text-lg font-bold text-[#004d2b] mb-3">
                            Written Lecture Takeaways
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {currentModule.lectureNotes.map((note, i) => (
                              <div key={i} className="p-3.5 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] text-xs leading-relaxed flex gap-2.5">
                                <span className="h-5 w-5 rounded-md bg-[#006B3C] text-[#F5E7BE] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                                  0{i + 1}
                                </span>
                                <span className="text-[#2F463B]">{note}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {videoToolbarTab === 'notebook' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="font-editorial text-lg font-bold text-[#004d2b]">
                            My Module Reflection & Notes
                          </h3>
                          {notebookSaved && (
                            <span className="text-xs font-bold text-[#008f52]">✓ Saved locally</span>
                          )}
                        </div>
                        <textarea
                          rows={5}
                          value={notebookText}
                          onChange={(e) => setNotebookText(e.target.value)}
                          placeholder={`Jot down key takeaways for ${currentModule.title}...`}
                          className="w-full p-3.5 rounded-xl bg-[#FCFBF7] border border-[#D4CCB8] focus:border-[#006B3C] text-xs outline-none"
                        />
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={handleSaveNotebook}
                            className="px-4 py-2 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-bold cursor-pointer"
                          >
                            Save Notebook
                          </button>
                          <button
                            onClick={() =>
                              downloadTextFile(
                                `${course.courseCode}-Module-${currentModule.number}-Notes.txt`,
                                `${UNIVERSITY_PROFILE.name}\n${course.courseCode}: ${course.courseTitle}\nModule ${currentModule.number}: ${currentModule.title}\n\n${notebookText}`
                              )
                            }
                            className="px-4 py-2 rounded-xl border border-[#D4CCB8] hover:border-[#006B3C] text-xs font-bold text-[#004d2b] flex items-center gap-1.5 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" /> Download Notes (.txt)
                          </button>
                        </div>
                      </div>
                    )}

                    {videoToolbarTab === 'record' && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                          <div className="p-3.5 rounded-xl bg-[#004d2b] text-white">
                            <span className="text-[10px] uppercase text-[#e8b84b] font-bold">Course Progress</span>
                            <div className="text-2xl font-extrabold mt-1 tabular-nums">{progressPct}%</div>
                          </div>
                          <div className="p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7]">
                            <span className="text-[10px] uppercase text-[#5B6F65] font-bold">Modules Done</span>
                            <div className="text-2xl font-extrabold text-[#004d2b] mt-1 tabular-nums">
                              {completedInCourse}/{course.modules.length}
                            </div>
                          </div>
                          <div className="p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7]">
                            <span className="text-[10px] uppercase text-[#5B6F65] font-bold">Lab Deliverable</span>
                            <div className="text-sm font-extrabold text-[#006B3C] mt-2">
                              {currentPracticeSaved ? 'Submitted ✓' : 'Pending'}
                            </div>
                          </div>
                          <div className="p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7]">
                            <span className="text-[10px] uppercase text-[#5B6F65] font-bold">Knowledge Check</span>
                            <div className="text-sm font-extrabold text-[#006B3C] mt-2">
                              {currentQuizPct > 0 ? `${currentQuizPct}%` : 'Not Attempted'}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => setActiveTab('practice')}
                            className="px-4 py-2 rounded-xl bg-[#006B3C] text-white text-xs font-bold cursor-pointer"
                          >
                            Open Practice Lab
                          </button>
                          <button
                            onClick={() => setActiveTab('quiz')}
                            className="px-4 py-2 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer"
                          >
                            Open Knowledge Check
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right 4 Cols: Module Completion Checklist + Upcoming Modules */}
              <div className="xl:col-span-4 space-y-5">
                <div className="bg-white rounded-2xl border-2 border-[#C8962A] p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-editorial text-lg font-bold text-[#004d2b]">
                      Finish Module {currentModule.number}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#004d2b] text-[#e8b84b] text-[10px] font-extrabold">
                      Checklist
                    </span>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    {[
                      { label: 'Read Study Guide & Notes', done: isCurrentModDone, tab: 'guide' as ClassroomTab },
                      { label: 'Submit Practice Lab Deliverable', done: currentPracticeSaved, tab: 'practice' as ClassroomTab },
                      { label: 'Pass Knowledge Check (≥ 70%)', done: currentQuizPct >= 70, tab: 'quiz' as ClassroomTab },
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={() => setActiveTab(item.tab)}
                        className="w-full p-3 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] hover:border-[#006B3C] flex items-center justify-between gap-2 text-left cursor-pointer"
                      >
                        <span className="flex items-center gap-2 font-semibold text-[#004d2b]">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 ${item.done ? 'text-[#008f52]' : 'text-[#C8BFA6]'}`} />
                          {item.label}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#5B6F65]" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-[#E2DAC7] p-5 shadow-sm space-y-3">
                  <h3 className="font-editorial text-base font-bold text-[#004d2b]">Course Modules</h3>
                  <div className="space-y-2">
                    {course.modules.map((m, idx) => (
                      <button
                        key={m.id}
                        onClick={() => selectModuleAndTab(idx, 'video')}
                        className={`w-full p-2.5 rounded-xl border text-left text-xs flex items-center justify-between gap-2 cursor-pointer ${
                          idx === moduleIndex
                            ? 'bg-[#004d2b] text-white border-[#C8962A]'
                            : 'bg-[#FCFBF7] border-[#E2DAC7] hover:border-[#006B3C] text-[#004d2b]'
                        }`}
                      >
                        <span className="truncate font-semibold">
                          {m.number}. {m.title}
                        </span>
                        <span className="text-[10px] opacity-75 shrink-0">{m.duration}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* ACTIVITY 02: OVERVIEW                                             */}
          {/* ================================================================= */}
          {activeTab === 'overview' && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a701c]">
                  02 / Module Orientation
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] mt-1">
                  Conceptual Pillars & Learning Outcomes
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: 'Core Foundations', desc: currentModule.keyConcepts[0] || 'Fundamental principles' },
                  { title: 'Systems Thinking', desc: currentModule.keyConcepts[1] || 'Architectural structure' },
                  { title: 'Applied Rigour', desc: currentModule.keyConcepts[2] || 'Quantitative analysis' },
                  { title: 'Field & Lab Evidence', desc: course.labFacility },
                ].map((pillar, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] space-y-1.5">
                    <div className="text-[10px] font-extrabold uppercase text-[#006B3C]">Pillar 0{i + 1}</div>
                    <div className="font-editorial font-bold text-base text-[#004d2b]">{pillar.title}</div>
                    <p className="text-xs text-[#525e57]">{pillar.desc}</p>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl bg-[#004d2b] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#e8b84b]">
                    Put Knowledge Into Practice
                  </div>
                  <p className="text-xs sm:text-sm text-[#D7E3DC] mt-1">{currentModule.practicalTask}</p>
                </div>
                <button
                  onClick={() => setActiveTab('practice')}
                  className="px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#004d2b] text-xs font-extrabold cursor-pointer shrink-0"
                >
                  Open Practice Lab →
                </button>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* ACTIVITY 03: VISUAL LESSON (INTERACTIVE 4-STAGE STEPPER)          */}
          {/* ================================================================= */}
          {activeTab === 'visual' && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a701c]">
                  03 / Visual Architecture Stepper
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] mt-1">
                  Interactive Concept Flow — {currentModule.title}
                </h2>
              </div>

              {/* Horizontal 4-Stage Stepper */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {visualStages.map((st, idx) => {
                  const active = visualStage === idx;
                  return (
                    <button
                      key={st.step}
                      onClick={() => setVisualStage(idx)}
                      className={`p-4 rounded-xl border-2 text-left cursor-pointer transition-all ${
                        active
                          ? 'bg-[#004d2b] text-white border-[#C8962A] shadow-md'
                          : 'bg-[#FCFBF7] border-[#E2DAC7] hover:border-[#006B3C] text-[#004d2b]'
                      }`}
                    >
                      <div className={`text-[10px] font-extrabold uppercase ${active ? 'text-[#e8b84b]' : 'text-[#006B3C]'}`}>
                        Stage {st.step}
                      </div>
                      <div className="font-editorial font-bold text-base mt-1">{st.title}</div>
                      <div className={`text-xs mt-0.5 truncate ${active ? 'text-[#D0E2D9]' : 'text-[#5B6F65]'}`}>
                        {st.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Explanation */}
              <div className="p-6 rounded-2xl bg-[#f5f5f2] border border-[#E2DAC7] space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#006B3C]">
                  <Target className="w-4 h-4 text-[#9a701c]" />
                  Stage {visualStages[visualStage].step}: {visualStages[visualStage].title}
                </div>
                <p className="text-sm text-[#1a1a1a] leading-relaxed">
                  {visualStages[visualStage].detail}
                </p>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* ACTIVITY 04: STUDY GUIDE & OFFLINE PDF                            */}
          {/* ================================================================= */}
          {activeTab === 'guide' && (() => {
            const officialGuide = OFFICIAL_STUDY_GUIDES[course.courseCode];
            return (
              <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-6">
                <div className="p-5 rounded-2xl bg-[#004d2b] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#e8b84b]">
                      04 / Digital Study Guide &amp; Offline PDF
                    </div>
                    <h2 className="font-editorial text-xl sm:text-2xl font-bold mt-0.5">
                      {course.courseCode} — Module {currentModule.number} Reader
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {officialGuide && (
                      <a
                        href={officialGuide.url}
                        download
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C8962A] hover:bg-[#e8b84b] text-[#062516] text-xs font-extrabold transition-colors"
                      >
                        <Download className="w-4 h-4" /> Download Official Study Guide PDF
                      </a>
                    )}
                    <button
                      onClick={() => setPdfPreviewModIdx(moduleIndex)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                        officialGuide
                          ? 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
                          : 'bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b]'
                      }`}
                    >
                      <Printer className="w-4 h-4" /> Print Module Summary
                    </button>
                  </div>
                </div>

                {officialGuide && (
                  <div className="rounded-2xl border border-[#C8962A]/45 bg-gradient-to-br from-[#FCFBF7] via-white to-[#EEF6F0] p-5 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#004d2b] text-[#e8b84b] text-[10px] font-extrabold uppercase tracking-wider">
                          <FileText className="w-3.5 h-3.5" /> Attached Official Course eBook
                        </div>
                        <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#004d2b]">
                          {officialGuide.title}
                        </h3>
                        <p className="text-xs text-[#47594e] leading-relaxed max-w-2xl">
                          {officialGuide.highlights}
                        </p>
                        <div className="text-[11px] font-semibold text-[#006B3C]">
                          {officialGuide.edition} • {officialGuide.pages}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 shrink-0">
                        <a
                          href={officialGuide.url}
                          download
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold transition-colors"
                        >
                          <Download className="w-4 h-4 text-[#e8b84b]" /> Download PDF
                        </a>
                        <a
                          href={officialGuide.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#EEF6F0] text-[#004d2b] border border-[#C5E0CE] text-xs font-bold transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" /> Open Full Screen
                        </a>
                      </div>
                    </div>

                    <div className="rounded-xl overflow-hidden border border-[#d3e0d7] bg-[#102419] shadow-inner">
                      <iframe
                        src={`${officialGuide.url}#view=FitH`}
                        title={officialGuide.title}
                        className="w-full h-[540px] sm:h-[640px] bg-white"
                      />
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {currentModule.keyConcepts.map((kc) => (
                    <span key={kc} className="px-3 py-1 rounded-full bg-[#EEF5EE] border border-[#C9DEC9] text-[#004d2b] text-xs font-bold">
                      {kc}
                    </span>
                  ))}
                </div>

                <div className="space-y-3">
                  {currentModule.lectureNotes.map((note, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] flex gap-3 text-sm leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#008f52] shrink-0 mt-1" />
                      <span className="text-[#1a1a1a]">{note}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFECE3]">
                  <button
                    onClick={() => {
                      completeLmsModule(activeStudent.id, currentModule.id, true);
                      setActiveTab('practice');
                    }}
                    className="px-5 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer"
                  >
                    Mark Module Read &amp; Continue to Practice Lab →
                  </button>
                </div>
              </div>
            );
          })()}

          {/* ================================================================= */}
          {/* ACTIVITY 05: PRACTICE LAB                                         */}
          {/* ================================================================= */}
          {activeTab === 'practice' && (
            <form onSubmit={handleSavePractice} className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-5">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a701c]">
                  05 / Practical Deliverable • {course.labFacility}
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#004d2b] mt-1">
                  Applied Laboratory & Documentation Task
                </h2>
              </div>

              <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#C8962A]/60 text-xs sm:text-sm text-[#1a1a1a] leading-relaxed">
                <strong className="text-[#006B3C] uppercase block text-[10px] mb-1">Scenario Prompt:</strong>
                {currentModule.practicalTask}
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#004d2b] mb-1.5">
                  <span>Your Practical Submission</span>
                  <span className="font-mono text-[#5B6F65]">{practiceDraft.trim().length} characters</span>
                </div>
                <textarea
                  rows={6}
                  required
                  value={practiceDraft}
                  onChange={(e) => setPracticeDraft(e.target.value)}
                  placeholder="Write your methodology, calculations, observations, or code architecture here..."
                  className="w-full p-4 rounded-xl bg-[#FCFBF7] border border-[#D4CCB8] focus:border-[#006B3C] text-sm outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer"
                >
                  Save Practical Deliverable
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      `${course.courseCode}-Module-${currentModule.number}-Lab.txt`,
                      `${UNIVERSITY_PROFILE.name}\nStudent: ${learnerName} (${learnerMatric})\n${course.courseCode} — Module ${currentModule.number}\n\n${practiceDraft}`
                    )
                  }
                  className="px-4 py-3 rounded-xl border border-[#D4CCB8] hover:border-[#006B3C] text-xs font-bold text-[#004d2b] flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download Response (.txt)
                </button>
                <button
                  type="button"
                  onClick={() => setShowModelApproach(!showModelApproach)}
                  className="px-4 py-3 rounded-xl bg-[#f5f5f2] text-xs font-bold text-[#9a701c] flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" /> {showModelApproach ? 'Hide Model Approach' : 'View Model Approach'}
                </button>
                {practiceSavedToast && (
                  <span className="text-xs font-bold text-[#008f52]">✓ Deliverable saved to your EduERP record</span>
                )}
              </div>

              {showModelApproach && (
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-[#008f52]/40 text-xs text-[#004d2b] space-y-1">
                  <strong className="uppercase text-[10px] text-[#006B3C]">Recommended Structure:</strong>
                  <p>
                    1. State the objective tied to {currentModule.keyConcepts[0] || currentModule.title}. 2. Document your
                    step-by-step procedure in {course.labFacility}. 3. Summarize measurable outcomes and verification checks.
                  </p>
                </div>
              )}
            </form>
          )}

          {/* ================================================================= */}
          {/* ACTIVITY 06: KNOWLEDGE CHECK                                      */}
          {/* ================================================================= */}
          {activeTab === 'quiz' && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-5 max-w-3xl">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a701c]">
                  06 / Formative Knowledge Check
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#004d2b] mt-1">
                  {currentModule.quiz.question}
                </h2>
              </div>

              <div className="space-y-2.5">
                {currentModule.quiz.options.map((opt, idx) => {
                  const chosen = selectedOption === idx;
                  const isCorrect = idx === currentModule.quiz.correctIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedOption(idx);
                        setQuizSubmitted(false);
                      }}
                      className={`w-full text-left p-4 rounded-xl border-2 text-xs sm:text-sm font-semibold cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        quizSubmitted
                          ? isCorrect
                            ? 'bg-emerald-50 border-[#008f52] text-[#004d2b]'
                            : chosen
                            ? 'bg-red-50 border-red-400 text-red-800'
                            : 'bg-[#FCFBF7] border-[#E2DAC7]'
                          : chosen
                          ? 'bg-[#004d2b] text-white border-[#C8962A]'
                          : 'bg-[#FCFBF7] border-[#E2DAC7] hover:border-[#006B3C]'
                      }`}
                    >
                      <span>{opt}</span>
                      {quizSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-[#008f52] shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleGradeQuiz}
                  className="px-5 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] disabled:opacity-40 text-white text-xs font-extrabold cursor-pointer"
                >
                  Check Answer
                </button>
                {quizSubmitted && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOption(null);
                      setQuizSubmitted(false);
                    }}
                    className="px-4 py-3 rounded-xl border border-[#D4CCB8] text-xs font-bold cursor-pointer"
                  >
                    Retry
                  </button>
                )}
              </div>

              {quizSubmitted && (
                <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#C8962A] text-xs leading-relaxed text-[#004d2b]">
                  <strong>Explanation:</strong> {currentModule.quiz.explanation}
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* ACTIVITY 07: FLASHCARDS                                           */}
          {/* ================================================================= */}
          {activeTab === 'flashcards' && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-6 max-w-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a701c]">
                    07 / Active Recall Deck
                  </div>
                  <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">
                    Key Concept Flashcards
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#004d2b] text-[#e8b84b] text-xs font-extrabold tabular-nums">
                  {flashcardIdx + 1} / {flashcards.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setFlashcardFlipped(!flashcardFlipped)}
                className={`w-full min-h-[220px] p-8 rounded-2xl border-2 text-center flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${
                  flashcardFlipped
                    ? 'bg-[#004d2b] text-white border-[#C8962A]'
                    : 'bg-[#f5f5f2] text-[#004d2b] border-[#006B3C]'
                }`}
              >
                <span className={`text-[10px] font-extrabold uppercase tracking-widest ${flashcardFlipped ? 'text-[#e8b84b]' : 'text-[#006B3C]'}`}>
                  {flashcardFlipped ? 'Answer / Explanation' : 'Concept Prompt (Click to Flip)'}
                </span>
                <div className="font-editorial text-xl sm:text-2xl font-bold leading-snug max-w-lg">
                  {flashcardFlipped ? flashcards[flashcardIdx].back : flashcards[flashcardIdx].front}
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] opacity-75 mt-2">
                  <RotateCw className="w-3.5 h-3.5" /> {flashcardFlipped ? 'Show prompt' : 'Reveal answer'}
                </span>
              </button>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  disabled={flashcardIdx === 0}
                  onClick={() => {
                    setFlashcardIdx((i) => Math.max(0, i - 1));
                    setFlashcardFlipped(false);
                  }}
                  className="px-4 py-2.5 rounded-xl border border-[#D4CCB8] disabled:opacity-40 text-xs font-bold cursor-pointer"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  disabled={flashcardIdx >= flashcards.length - 1}
                  onClick={() => {
                    setFlashcardIdx((i) => Math.min(flashcards.length - 1, i + 1));
                    setFlashcardFlipped(false);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#006B3C] disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* ACTIVITY 08: ROUNDTABLE COHORT DISCUSSION                         */}
          {/* ================================================================= */}
          {activeTab === 'roundtable' && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-5 max-w-3xl">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a701c]">
                  08 / Cohort Roundtable & Tutor Q&A
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#004d2b] mt-1">
                  {course.courseCode} Academic Discussion Thread
                </h2>
              </div>

              <form onSubmit={handlePostRoundtable} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  value={roundtableInput}
                  onChange={(e) => setRoundtableInput(e.target.value)}
                  placeholder="Share a reflection, lab finding, or question with your cohort..."
                  className="flex-1 px-4 py-3 rounded-xl bg-[#FCFBF7] border border-[#D4CCB8] focus:border-[#006B3C] text-xs outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer shrink-0"
                >
                  Post to Thread
                </button>
              </form>

              <div className="space-y-3">
                {roundtablePosts.map((post, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <strong className="text-[#004d2b]">{post.author}</strong>{' '}
                        <span className="text-[10px] font-bold text-[#006B3C] uppercase">• {post.role}</span>
                      </div>
                      <span className="text-[10px] text-[#5B6F65]">{post.time}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#2F463B] leading-relaxed">{post.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* ACTIVITY 09: RESOURCES TOOLKIT                                    */}
          {/* ================================================================= */}
          {activeTab === 'resources' && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a701c]">
                  09 / Learning Toolkit & Downloads
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#004d2b] mt-1">
                  Courseware & Reference Materials
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] flex flex-col justify-between gap-4">
                  <div>
                    <div className="font-editorial text-base font-bold text-[#004d2b]">Module {currentModule.number} Study Guide</div>
                    <p className="text-[#525e57] mt-1">Printable PDF reader with lecture notes and lab brief.</p>
                  </div>
                  <button
                    onClick={() => setPdfPreviewModIdx(moduleIndex)}
                    className="py-2.5 rounded-xl bg-[#006B3C] text-white font-bold cursor-pointer"
                  >
                    Open Printable Guide
                  </button>
                </div>

                <div className="p-5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] flex flex-col justify-between gap-4">
                  <div>
                    <div className="font-editorial text-base font-bold text-[#004d2b]">Export Notebook</div>
                    <p className="text-[#525e57] mt-1">Download your saved module reflections as a plain text file.</p>
                  </div>
                  <button
                    onClick={() =>
                      downloadTextFile(
                        `${course.courseCode}-Module-${currentModule.number}-Notes.txt`,
                        notebookText || 'No notes recorded yet.'
                      )
                    }
                    className="py-2.5 rounded-xl bg-[#004d2b] text-[#e8b84b] font-bold cursor-pointer"
                  >
                    Download Notes (.txt)
                  </button>
                </div>

                <div className="p-5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] flex flex-col justify-between gap-4">
                  <div>
                    <div className="font-editorial text-base font-bold text-[#004d2b]">Course Syllabus Summary</div>
                    <p className="text-[#525e57] mt-1">All {course.modules.length} modules and coordinator details for {course.courseCode}.</p>
                  </div>
                  <button
                    onClick={() =>
                      downloadTextFile(
                        `${course.courseCode}-Syllabus.txt`,
                        `${UNIVERSITY_PROFILE.name}\n${course.courseCode}: ${course.courseTitle}\nCoordinator: ${course.coordinator}\nLab: ${course.labFacility}\n\n` +
                          course.modules.map((m) => `Module ${m.number}: ${m.title} (${m.duration})\n${m.summary}`).join('\n\n')
                      )
                    }
                    className="py-2.5 rounded-xl border border-[#006B3C] text-[#006B3C] font-bold cursor-pointer"
                  >
                    Export Syllabus (.txt)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* ACTIVITY 10: CREDENTIAL & COMPLETION CHECKLIST                    */}
          {/* ================================================================= */}
          {activeTab === 'credential' && (
            <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a701c]">
                    10 / Verified Mastery Credential
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] mt-1">
                    {course.courseCode} Completion Checklist
                  </h2>
                </div>
                <button
                  onClick={() => setShowLmsCert(true)}
                  className="px-5 py-3 rounded-xl bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-xs font-extrabold flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <Award className="w-4 h-4" /> Open QR Certificate
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7]">
                  <span className="text-[10px] uppercase text-[#5B6F65] font-bold">Modules Completed</span>
                  <div className="text-2xl font-extrabold text-[#004d2b] mt-1 tabular-nums">
                    {completedInCourse} / {course.modules.length}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7]">
                  <span className="text-[10px] uppercase text-[#5B6F65] font-bold">Practice Labs Saved</span>
                  <div className="text-2xl font-extrabold text-[#006B3C] mt-1 tabular-nums">
                    {practicesDone} / {course.modules.length}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7]">
                  <span className="text-[10px] uppercase text-[#5B6F65] font-bold">Knowledge Checks Passed</span>
                  <div className="text-2xl font-extrabold text-[#006B3C] mt-1 tabular-nums">
                    {quizzesPassed} / {course.modules.length}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* =================================================================== */}
      {/* OBIO-AI LEARNING COMPANION DRAWER                                   */}
      {/* =================================================================== */}
      {aiDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Obio-AI Learning Companion"
          className="no-print fixed inset-0 z-50 bg-[#0a1a10]/70 backdrop-blur-xs flex justify-end"
        >
          <div className="bg-white w-full max-w-md h-full flex flex-col border-l-2 border-[#C8962A] shadow-2xl">
            <div className="bg-[#004d2b] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#e8b84b]" />
                <div>
                  <div className="font-editorial font-bold text-sm">Obio-AI Learning Companion</div>
                  <div className="text-[10px] text-[#e8b84b] uppercase font-bold">
                    {course.courseCode} • Module {currentModule.number}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setAiDrawerOpen(false)}
                aria-label="Close Obio-AI Learning Companion"
                className="p-2.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f5f5f2]">
              {aiMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#006B3C] text-white ml-8'
                      : 'bg-white border border-[#E2DAC7] text-[#1a1a1a] mr-6'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="p-3 bg-white border-t border-[#E2DAC7] space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Explain simply', ans: `${currentModule.title}: ${currentModule.summary}` },
                  { label: 'Key takeaways', ans: currentModule.lectureNotes.join(' • ') },
                  { label: 'Practice hint', ans: `For your lab in ${course.labFacility}: ${currentModule.practicalTask}` },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => handleAskAi(chip.label, chip.ans)}
                    className="px-2.5 py-1 rounded-full bg-[#EEF5EE] hover:bg-[#006B3C] hover:text-white text-[#004d2b] text-[11px] font-bold cursor-pointer transition-colors"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAskAi(aiInput);
                }}
                className="flex gap-2"
              >
                <input
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Ask Obio-AI about this module..."
                  className="flex-1 px-3 py-2 rounded-xl border border-[#D4CCB8] text-xs outline-none"
                />
                <button type="submit" className="px-3.5 py-2 rounded-xl bg-[#004d2b] text-[#e8b84b] cursor-pointer">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* COURSE UPDATES DRAWER                                               */}
      {/* =================================================================== */}
      {updatesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Course and Senate Updates"
          className="no-print fixed inset-0 z-50 bg-[#0a1a10]/70 backdrop-blur-xs flex justify-end"
        >
          <div className="bg-white w-full max-w-md h-full flex flex-col border-l-2 border-[#C8962A] shadow-2xl">
            <div className="bg-[#004d2b] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-editorial font-bold text-sm">
                <Bell className="w-4 h-4 text-[#e8b84b]" /> Course & Senate Updates
              </div>
              <button
                onClick={() => setUpdatesOpen(false)}
                aria-label="Close Course Updates"
                className="p-2.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {lmsNotifications.map((n) => (
                <div key={n.id} className="p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] text-xs space-y-1">
                  <div className="font-bold text-[#004d2b]">{n.title}</div>
                  <p className="text-[#525e57]">{n.body}</p>
                  <div className="text-[10px] font-mono text-[#9a701c]">{n.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* LEARNER HUB MODAL (Overview | Courses | Records | Settings)         */}
      {/* =================================================================== */}
      {hubOpen && (
        <div className="no-print fixed inset-0 z-50 bg-[#0a1a10]/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full border-2 border-[#C8962A] shadow-2xl overflow-hidden">
            <div className="bg-[#004d2b] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-[#006B3C] text-[#F5E7BE] font-extrabold flex items-center justify-center">
                  {learnerInitials}
                </div>
                <div>
                  <div className="font-editorial text-lg font-bold">{learnerName}</div>
                  <div className="text-xs text-[#e8b84b] font-mono">{learnerMatric} • {learnerEmail}</div>
                </div>
              </div>
              <button onClick={() => setHubOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex gap-2 px-5 pt-3 border-b border-[#E2DAC7] bg-[#FCFBF7] text-xs">
              {(['overview', 'courses', 'records', 'settings'] as HubTab[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setHubTab(t)}
                  className={`px-3 py-2 font-bold capitalize border-b-2 cursor-pointer ${
                    hubTab === t ? 'border-[#006B3C] text-[#004d2b]' : 'border-transparent text-[#5B6F65]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="p-6 text-xs space-y-4 max-h-[60vh] overflow-y-auto">
              {hubTab === 'overview' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7]">
                    <span className="text-[10px] uppercase text-[#5B6F65] block">Faculty</span>
                    <strong className="text-[#004d2b]">{learnerFaculty}</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7]">
                    <span className="text-[10px] uppercase text-[#5B6F65] block">Programme</span>
                    <strong className="text-[#004d2b]">{learnerProgramme}</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] sm:col-span-2">
                    <span className="text-[10px] uppercase text-[#5B6F65] block">Study Goal</span>
                    <strong className="text-[#006B3C]">{studyGoal}</strong>
                  </div>
                </div>
              )}

              {hubTab === 'courses' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {visibleCourses.map((c) => (
                    <button
                      key={c.facultyId}
                      onClick={() => {
                        switchCourse(c.facultyId);
                        setHubOpen(false);
                      }}
                      className={`p-3 rounded-xl border text-left cursor-pointer ${
                        c.facultyId === course.facultyId
                          ? 'bg-[#004d2b] text-white border-[#C8962A]'
                          : 'bg-[#f5f5f2] border-[#E2DAC7] text-[#004d2b]'
                      }`}
                    >
                      <div className="font-bold">{c.courseCode}</div>
                      <div className="opacity-85 truncate">{c.courseTitle}</div>
                    </button>
                  ))}
                </div>
              )}

              {hubTab === 'records' && (
                <div className="space-y-3">
                  <p className="text-[#525e57]">
                    Active LMS progress for {course.courseCode}: {progressPct}% ({completedInCourse}/{course.modules.length} modules).
                  </p>
                  <button
                    onClick={() =>
                      downloadTextFile(
                        `${learnerMatric}-LMS-Record.txt`,
                        `${UNIVERSITY_PROFILE.name}\nLearner: ${learnerName} (${learnerMatric})\nCourse: ${course.courseCode} - ${course.courseTitle}\nProgress: ${progressPct}%`
                      )
                    }
                    className="px-4 py-2.5 rounded-xl bg-[#006B3C] text-white font-bold cursor-pointer"
                  >
                    Download Learning Record (.txt)
                  </button>
                </div>
              )}

              {hubTab === 'settings' && (
                <div className="space-y-3">
                  <label className="block font-bold text-[#004d2b]">Personal Study Goal</label>
                  <input
                    value={studyGoal}
                    onChange={(e) => setStudyGoal(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#D4CCB8] outline-none"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PORTALED PRINTABLE STUDY GUIDE PDF                                  */}
      {/* =================================================================== */}
      {pdfPreviewModIdx !== null && (() => {
        const mod = course.modules[pdfPreviewModIdx] || currentModule;
        return createPortal(
          <div className="print-modal-overlay fixed inset-0 z-50 bg-[#0a1a10]/85 backdrop-blur-sm flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto">
            <div className="print-protected bg-white rounded-2xl max-w-3xl w-full my-2 overflow-hidden border-2 border-[#C8962A] shadow-2xl print-only-sheet text-[#1a1a1a]">
              <div className="no-print bg-[#004d2b] text-white px-5 py-3 flex items-center justify-between gap-3">
                <span className="text-xs font-bold flex items-center gap-1.5">
                  <Bookmark className="w-4 h-4 text-[#e8b84b]" /> FUATech Printable Study Guide
                </span>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => window.print()} className="px-3.5 py-1.5 rounded-lg bg-[#C8962A] text-[#004d2b] text-xs font-extrabold flex items-center gap-1 cursor-pointer">
                    <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                  </button>
                  <button onClick={() => setPdfPreviewModIdx(null)} className="p-1.5 hover:bg-white/10 rounded cursor-pointer"><X className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="p-6 sm:p-10 space-y-5">
                <div className="flex items-center justify-between border-b-2 border-[#006B3C] pb-4">
                  <div className="flex items-center gap-3">
                    <img src="/fuatech-logo.png" alt="FUATech" className="h-14 w-14 object-contain" />
                    <div>
                      <div className="font-editorial text-lg font-bold text-[#006B3C] uppercase">{UNIVERSITY_PROFILE.name}</div>
                      <div className="text-xs font-bold text-[#6B4C10]">{course.courseCode}: {course.courseTitle}</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#006B3C]">MODULE {mod.number}</span>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">{mod.title}</h2>
                <p className="text-sm text-[#2F463B]">{mod.summary}</p>
                <div className="space-y-2.5 text-sm">
                  {mod.lectureNotes.map((n, i) => (
                    <div key={i} className="p-3 rounded-lg bg-[#f5f5f2] border border-[#DFD8C5] flex gap-2">
                      <Check className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                      <span>{n}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl border border-[#006B3C] bg-white text-xs">
                  <strong className="text-[#006B3C] uppercase block mb-1">Practical Laboratory Task:</strong>
                  {mod.practicalTask}
                </div>
                <div className="text-[11px] text-[#5B6F65] pt-4 border-t border-[#DFD8C5] flex justify-between">
                  <span>Prepared for: {learnerName} ({learnerMatric})</span>
                  <span>Coordinator: {course.coordinator}</span>
                </div>
              </div>
            </div>
          </div>,
          document.body
        );
      })()}

      {/* =================================================================== */}
      {/* PORTALED PRINTABLE LMS COURSE MASTERY CERTIFICATE                   */}
      {/* =================================================================== */}
      {showLmsCert &&
        createPortal(
          <div className="print-modal-overlay fixed inset-0 z-50 bg-[#0a1a10]/85 backdrop-blur-sm flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto">
            <div className="print-protected bg-white rounded-2xl max-w-3xl w-full my-2 overflow-hidden border-2 border-[#C8962A] shadow-2xl print-only-sheet text-[#1a1a1a]">
              <div className="no-print bg-[#004d2b] text-white px-5 py-3 flex items-center justify-between gap-3">
                <span className="text-xs font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#e8b84b]" /> Official Verified LMS Credential
                </span>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => window.print()} className="px-3.5 py-1.5 rounded-lg bg-[#C8962A] text-[#004d2b] text-xs font-extrabold flex items-center gap-1 cursor-pointer">
                    <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                  </button>
                  <button onClick={() => setShowLmsCert(false)} className="p-1.5 hover:bg-white/10 rounded cursor-pointer"><X className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="p-6 sm:p-10 text-center cert-border-pattern border-[8px] sm:border-[10px] border-double border-[#006B3C] m-3 sm:m-4 bg-white">
                <img src="/fuatech-logo.png" alt="FUATech Seal" className="h-20 w-20 mx-auto object-contain" />
                <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#6B4C10] mt-3">
                  Directorate of E-Learning & Open Courseware
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#006B3C] mt-1">
                  Certificate of Courseware & Laboratory Mastery
                </h2>
                <p className="text-xs text-[#2F463B] mt-3">This certifies that</p>
                <div className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] mt-1">{learnerName}</div>
                <div className="text-xs font-mono text-[#006B3C] mt-0.5 break-all">
                  {learnerMatric} • {learnerEmail}
                </div>
                <p className="text-sm text-[#1E3329] mt-4 max-w-xl mx-auto leading-relaxed">
                  has completed digital instruction, laboratory practice, and Continuous Assessment checks for{' '}
                  <strong>{course.courseCode}: {course.courseTitle}</strong> ({course.facultyName}) with mastery progress of{' '}
                  <strong>{progressPct}%</strong>.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-5 text-xs text-center sm:text-left pt-4 border-t border-[#C8BFA6]">
                  <div>
                    <div className="font-editorial text-lg italic font-bold text-[#006B3C]">{course.coordinator}</div>
                    <div className="text-[11px] text-[#3C5247]">Course Coordinator</div>
                  </div>
                  <QRCodeSVG
                    value={`${PORTAL_SITE_ORIGIN}/verify?id=${encodeURIComponent(learnerMatric)}`}
                    size={72}
                    fgColor="#004d2b"
                  />
                  <div className="sm:text-right">
                    <div className="font-editorial text-lg italic font-bold text-[#006B3C]">{UNIVERSITY_PROFILE.ictDirector}</div>
                    <div className="text-[11px] text-[#3C5247]">Director, ICT & E-Learning</div>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
