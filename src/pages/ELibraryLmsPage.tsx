import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import {
  Play,
  Pause,
  FileText,
  BookOpen,
  Download,
  ExternalLink,
  CheckCircle2,
  Circle,
  GraduationCap,
  Video,
  Upload,
  NotebookPen,
  Sparkles,
  ArrowLeft,
  Clock,
  Award,
  Layers,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { OPEN_COURSEWARE, OpenCoursewareItem } from '../data/institutionalData';

type ClassroomTab = 'overview' | 'pdf' | 'notebook';

interface CourseVideoConfig {
  youtubeId?: string;
  mp4Url?: string;
  runtime: string;
  source: string;
  license: string;
  pdfUrl?: string;
  pdfTitle?: string;
  pdfPages?: string;
  chapters: { label: string; time: string; note: string }[];
}

const ELIBRARY_COURSE_MEDIA: Record<string, CourseVideoConfig> = {
  'GST 111': {
    youtubeId: 'n4b6S6S_32w',
    runtime: '12m 40s',
    source: 'FUATech E-Library Open Courseware • Directorate of General Studies',
    license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
    pdfUrl: '/courseware/GST111-Study-Guide-FUATech.pdf',
    pdfTitle: 'GST 111 Official Premium Study Guide eBook (2026 Edition)',
    pdfPages: '12 Pages • A4 Alegreya Sans eBook',
    chapters: [
      {
        label: '01 • Technical Report Structure',
        time: '00:00',
        note: 'IMRaD scientific architecture (Introduction, Materials & Methods, Results, Discussion), quantitative SI precision, and converting conversational drafts into publication-ready prose.',
      },
      {
        label: '02 • Academic Reading & Summarization',
        time: '03:15',
        note: 'Keshav 3-Pass scientific paper reading workflow, distinguishing summarizing vs. paraphrasing vs. direct quoting, avoiding patchwriting, and applying SIFT + CRAAP source checks.',
      },
      {
        label: '03 • APA 7th & IEEE Citation Standards',
        time: '06:40',
        note: 'Side-by-side APA 7th (author–date) and IEEE (numeric bracketed) reference formatting, FUATech <15% Turnitin originality policy, and 1-click citations in the FUATech E-Library.',
      },
      {
        label: '04 • Oral Presentation Lab',
        time: '09:50',
        note: '10-minute scientific seminar pacing, Assertion–Evidence slide design rules, L-A-A-C Q&A defence method, and the official 100-mark FUATech Oral Presentation Rubric.',
      },
    ],
  },
  'AGR 101': {
    youtubeId: 'g0j2dVuhr6s',
    runtime: '11m 15s',
    source: 'FUATech E-Library Open Courseware • Faculty of Agriculture',
    license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
    pdfUrl: '/courseware/AGR101-Study-Guide-FUATech.pdf',
    pdfTitle: 'AGR 101 Official 100L Study Guide eBook (2026 Edition)',
    pdfPages: '6 Pages • A4 Alegreya Sans eBook',
    chapters: [
      { label: '01 • Niger Delta Agro-Ecology', time: '00:00', note: 'Humid tropical rainfall regimes, Ultisol management, and Akwa Ibom cropping calendars.' },
      { label: '02 • Soil Health & Biochar', time: '03:10', note: 'Cassava-peel biochar production, cation exchange capacity, and organic carbon retention.' },
      { label: '03 • Crop-Livestock Integration', time: '06:20', note: 'Circular nutrient cycling between poultry, aquaculture ponds, and arable food crops.' },
      { label: '04 • Precision Farming Sensors', time: '08:45', note: 'Deploying low-cost LoRaWAN soil moisture and weather telemetry across smallholder plots.' },
    ],
  },
  'CSC 101': {
    youtubeId: 'kqtD5dpn9C8',
    runtime: '14m 20s',
    source: 'FUATech E-Library Open Courseware • Faculty of Computing Technology',
    license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
    pdfUrl: '/courseware/CSC101-Study-Guide-FUATech.pdf',
    pdfTitle: 'CSC 101 Official 100L Study Guide eBook (2026 Edition)',
    pdfPages: '6 Pages • A4 Alegreya Sans eBook',
    chapters: [
      { label: '01 • Computing Architecture', time: '00:00', note: 'CPU, memory hierarchy, binary/hex encoding, and modern cloud infrastructure fundamentals.' },
      { label: '02 • Algorithms & Flowcharts', time: '03:45', note: 'Structured problem decomposition, pseudocode, and algorithmic complexity intuition.' },
      { label: '03 • Python Data Basics', time: '07:30', note: 'Variables, lists, dictionaries, and scripting simple agricultural yield calculators.' },
      { label: '04 • Agri-IoT & Cloud', time: '11:00', note: 'Connecting microcontroller telemetry nodes to cloud dashboards and analytics pipelines.' },
    ],
  },
  'MTH 101': {
    youtubeId: 'fNk_zzaMoSs',
    runtime: '10m 00s',
    source: 'FUATech E-Library Open Courseware • Faculty of Applied Science & Technology',
    license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
    pdfUrl: '/courseware/MTH101-Study-Guide-FUATech.pdf',
    pdfTitle: 'MTH 101 Official 100L Study Guide eBook (2026 Edition)',
    pdfPages: '6 Pages • A4 Alegreya Sans eBook',
    chapters: [
      { label: '01 • Set Theory & Induction', time: '00:00', note: 'Set operations, De Morgan’s laws, inequalities, and mathematical induction proofs.' },
      { label: '02 • Sequences & Binomial Theorem', time: '02:30', note: 'AP/GP formulas, infinite geometric series, and binomial expansions for engineering models.' },
      { label: '03 • Complex Numbers & Trig', time: '05:15', note: 'Argand plane, modulus-argument form, De Moivre’s theorem, and trigonometric identities.' },
      { label: '04 • Vectors & Linear Systems', time: '07:45', note: 'Dot/cross products, determinants, and Cramer’s rule for farm resource optimization.' },
    ],
  },
  'PHY 101': {
    youtubeId: 'ZM8ECpBuQYE',
    runtime: '10m 10s',
    source: 'FUATech E-Library Open Courseware • Faculty of Applied Science & Technology',
    license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
    pdfUrl: '/courseware/PHY101-Study-Guide-FUATech.pdf',
    pdfTitle: 'PHY 101 Official 100L Study Guide eBook (2026 Edition)',
    pdfPages: '6 Pages • A4 Alegreya Sans eBook',
    chapters: [
      { label: '01 • SI Units & Error Analysis', time: '00:00', note: 'SI base/derived units, dimensional analysis, and experimental uncertainty propagation.' },
      { label: '02 • Kinematics & Newton’s Laws', time: '02:35', note: 'Uniformly accelerated motion, friction on farm slopes, and centrifugal pump dynamics.' },
      { label: '03 • Work, Power & Fluids', time: '05:20', note: 'Hydraulic pump power (P = ρgQH), continuity equation, and Bernoulli irrigation head.' },
      { label: '04 • Thermal Physics & Sensors', time: '07:50', note: 'Specific heat capacity, solar crop drying thermodynamics, and sensor calibration curves.' },
    ],
  },
  'CHM 101': {
    youtubeId: 'bka20Q9TN6M',
    runtime: '11m 05s',
    source: 'FUATech E-Library Open Courseware • Faculty of Food Science & Nutrition',
    license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
    pdfUrl: '/courseware/CHM101-Study-Guide-FUATech.pdf',
    pdfTitle: 'CHM 101 Official 100L Study Guide eBook (2026 Edition)',
    pdfPages: '6 Pages • A4 Alegreya Sans eBook',
    chapters: [
      { label: '01 • Atomic Structure & Periodic Trends', time: '00:00', note: 'Orbitals, electronegativity, and essential plant macro/micronutrients on the periodic table.' },
      { label: '02 • Bonding & Water Chemistry', time: '02:50', note: 'Hydrogen bonding, ionic fertilizer salts, and lipid/emulsifier behavior in food systems.' },
      { label: '03 • Stoichiometry & Dilutions', time: '05:45', note: 'Moles, molarity (M = n/V), C₁V₁ = C₂V₂ dilutions, and ppm water/NAFDAC testing.' },
      { label: '04 • Acids, Bases, Buffers & Redox', time: '08:25', note: 'pH calculations, CaCO₃ soil liming chemistry, and antioxidant redox control.' },
    ],
  },
  'BIO 101': {
    youtubeId: 'URUJD5NEXC8',
    runtime: '10m 40s',
    source: 'FUATech E-Library Open Courseware • Faculty of Agriculture',
    license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
    pdfUrl: '/courseware/BIO101-Study-Guide-FUATech.pdf',
    pdfTitle: 'BIO 101 Official 100L Study Guide eBook (2026 Edition)',
    pdfPages: '6 Pages • A4 Alegreya Sans eBook',
    chapters: [
      { label: '01 • Cell Structure & Transport', time: '00:00', note: 'Prokaryotic vs. eukaryotic organelles, light microscopy, osmosis, and plant leaf turgor.' },
      { label: '02 • Photosynthesis & Respiration', time: '02:45', note: 'C3 vs. C4 tropical crops (cassava vs. maize) and aerobic ATP generation.' },
      { label: '03 • Cell Division & Genetics', time: '05:30', note: 'Mitosis, meiosis, Punnett squares, and disease-resistant tropical crop breeding.' },
      { label: '04 • Tropical Botany & Microbiome', time: '08:10', note: 'Rhizobium legume nitrogen fixation, mycorrhizal fungi, and Akwa Ibom biodiversity.' },
    ],
  },
  'ENG 101': {
    youtubeId: 'btGYcizV0iI',
    runtime: '11m 30s',
    source: 'FUATech E-Library Open Courseware • Faculty of Engineering & Technology',
    license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
    pdfUrl: '/courseware/ENG101-Study-Guide-FUATech.pdf',
    pdfTitle: 'ENG 101 Official 100L Study Guide eBook (2026 Edition)',
    pdfPages: '6 Pages • A4 Alegreya Sans eBook',
    chapters: [
      { label: '01 • Engineering & COREN Ethics', time: '00:00', note: 'Engineering design loop, sustainable local fabrication, and COREN professional conduct.' },
      { label: '02 • Orthographic Projection', time: '03:00', note: 'ISO title blocks, First-Angle vs. Third-Angle projection, and millimetre dimensioning.' },
      { label: '03 • Isometric, Sectioning & CAD', time: '06:00', note: '30° isometric axes, 45° sectional hatching, and parametric 2D/3D CAD workflows.' },
      { label: '04 • Workshop Safety & Fabrication', time: '08:45', note: 'Mandatory PPE, fire extinguisher classes, vernier metrology, and lockout/tagout.' },
    ],
  },
  'EHS 101': {
    youtubeId: '2x8kG6r3P4w',
    runtime: '09m 50s',
    source: 'FUATech E-Library Open Courseware • Faculty of Occupational Health & Env.',
    license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
    pdfUrl: '/courseware/EHS101-Study-Guide-FUATech.pdf',
    pdfTitle: 'EHS 101 Official 100L Study Guide eBook (2026 Edition)',
    pdfPages: '6 Pages • A4 Alegreya Sans eBook',
    chapters: [
      { label: '01 • Environmental & Occ. Health', time: '00:00', note: 'One Health linkages and chemical, biological, physical, and ergonomic agro-hazards.' },
      { label: '02 • NIOSH Hierarchy of Controls', time: '02:30', note: '5-step risk assessment prioritizing Elimination and Engineering Controls over PPE.' },
      { label: '03 • WASH & Agro-Waste', time: '05:10', note: 'WHO/SON drinking water limits (0 E. coli/100 mL) and POME BOD/COD remediation.' },
      { label: '04 • Lab Biosafety & ISO 45001', time: '07:40', note: '16-section Safety Data Sheets (SDS), GHS pictograms, and BSL-1/BSL-2 campus labs.' },
    ],
  },
  'ABM 101': {
    youtubeId: '3ez10ADR_gM',
    runtime: '10m 20s',
    source: 'FUATech E-Library Open Courseware • Faculty of Agribusiness & Management',
    license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
    pdfUrl: '/courseware/ABM101-Study-Guide-FUATech.pdf',
    pdfTitle: 'ABM 101 Official 100L Study Guide eBook (2026 Edition)',
    pdfPages: '6 Pages • A4 Alegreya Sans eBook',
    chapters: [
      { label: '01 • Agribusiness Value Chains', time: '00:00', note: 'Upstream inputs, farm-gate production, value-added processing, and retail branding.' },
      { label: '02 • Farm Microeconomics', time: '02:40', note: 'Supply/demand, staple price elasticity, and diminishing marginal returns on inputs.' },
      { label: '03 • Gross Margin & Break-Even', time: '05:25', note: 'Fixed vs. variable costs, Gross Margin budgeting, ROI, and break-even yield formulas.' },
      { label: '04 • Finance & Digital Enterprise', time: '08:00', note: 'Agricultural cooperatives, NIRSAL/BOA credit, NAFDAC branding, and digital payments.' },
    ],
  },
};

const NOTES_STORAGE_PREFIX = 'fuatech_elibrary_lms_notes_';
const PROGRESS_STORAGE_KEY = 'fuatech_elibrary_lms_progress_v1';

export const ELibraryLmsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCode = (searchParams.get('course') || 'GST 111').replace(/\s+/g, '').toUpperCase();
  const initialTab = (searchParams.get('tab') === 'pdf' ? 'pdf' : 'overview') as ClassroomTab;

  const courses = useMemo(() => {
    const gst = OPEN_COURSEWARE.find((c) => c.code === 'GST 111');
    const others = OPEN_COURSEWARE.filter((c) => c.code !== 'GST 111');
    return gst ? [gst, ...others] : OPEN_COURSEWARE;
  }, []);

  const [selectedCode, setSelectedCode] = useState<string>(() => {
    const match = courses.find((c) => c.code.replace(/\s+/g, '').toUpperCase() === requestedCode);
    return match ? match.code : 'GST 111';
  });

  const course: OpenCoursewareItem = useMemo(
    () => courses.find((c) => c.code === selectedCode) || courses[0],
    [courses, selectedCode],
  );

  const media: CourseVideoConfig = useMemo(() => {
    const preset = ELIBRARY_COURSE_MEDIA[course.code];
    if (preset) return preset;
    return {
      youtubeId: 'n4b6S6S_32w',
      runtime: '10m 00s',
      source: `FUATech E-Library Open Courseware • ${course.facultyName}`,
      license: 'CC BY-NC-SA 4.0 • FUATech Open Courseware',
      chapters: course.topics.map((t, i) => ({
        label: `0${i + 1} • ${t}`,
        time: `0${i * 2}:30`,
        note: `Module ${i + 1} overview covering ${t} under ${course.code} (${course.title}).`,
      })),
    };
  }, [course]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [videoChapter, setVideoChapter] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [activeTab, setActiveTab] = useState<ClassroomTab>(initialTab);

  // Custom local/hosted video preview state so lecturer/admin can drop in their MP4 immediately
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [customVideoLabel, setCustomVideoLabel] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [showVideoLoader, setShowVideoLoader] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Completed modules persisted in localStorage
  const [completedMap, setCompletedMap] = useState<Record<string, number[]>>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Student notebook persisted per course
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    try {
      setNoteText(localStorage.getItem(`${NOTES_STORAGE_PREFIX}${course.code}`) || '');
    } catch {
      setNoteText('');
    }
    setVideoChapter(0);
    setIsPlaying(false);
  }, [course.code]);

  useEffect(() => {
    try {
      localStorage.setItem(`${NOTES_STORAGE_PREFIX}${course.code}`, noteText);
    } catch {
      // ignore
    }
  }, [course.code, noteText]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(completedMap));
    } catch {
      // ignore
    }
  }, [completedMap]);

  const completedIndices = completedMap[course.code] || [];
  const progressPct = Math.round((completedIndices.length / Math.max(1, media.chapters.length)) * 100);

  const toggleModuleComplete = (idx: number) => {
    setCompletedMap((prev) => {
      const list = prev[course.code] || [];
      const next = list.includes(idx) ? list.filter((i) => i !== idx) : [...list, idx];
      return { ...prev, [course.code]: next };
    });
  };

  const selectCourse = (code: string) => {
    setSelectedCode(code);
    setCustomVideoUrl(null);
    setCustomVideoLabel(null);
    setSearchParams({ course: code.replace(/\s+/g, '') });
  };

  const handleLocalVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setCustomVideoUrl(blobUrl);
    setCustomVideoLabel(file.name);
    setIsPlaying(true);
    setShowVideoLoader(false);
  };

  const handleApplyVideoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlInput.trim();
    if (!cleaned) return;
    setCustomVideoUrl(cleaned);
    setCustomVideoLabel('Custom Course Video Stream');
    setIsPlaying(true);
    setShowVideoLoader(false);
  };

  const downloadNotes = () => {
    const blob = new Blob(
      [`FUATech E-Library LMS Notes — ${course.code}: ${course.title}\n\n${noteText}`],
      { type: 'text/plain;charset=utf-8' },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${course.code.replace(/\s+/g, '')}-Lecture-Notes.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeChapter = media.chapters[videoChapter] || media.chapters[0];
  const isCustomYoutube = customVideoUrl && /(youtube\.com|youtu\.be)/i.test(customVideoUrl);
  const resolvedYoutubeId = useMemo(() => {
    if (isCustomYoutube && customVideoUrl) {
      const m = customVideoUrl.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
      return m ? m[1] : media.youtubeId;
    }
    return media.youtubeId;
  }, [customVideoUrl, isCustomYoutube, media.youtubeId]);

  const activeMp4 = !isCustomYoutube ? customVideoUrl || media.mp4Url : undefined;

  return (
    <div className="bg-[#f4f8f5] min-h-screen">
      <PageHero
        crumbs={[
          { label: 'E-Library', to: '/e-library' },
          { label: 'E-Library Courses LMS' },
        ]}
        badge="FUATech Open Courseware • Video & eBook Classroom"
        title="FUATech E-Library Courses LMS"
        subtitle="Self-paced university open courses pairing HD lecture video playback, downloadable premium PDF study guides, interactive module checklists, and personal study notebooks."
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            {media.pdfUrl && (
              <a
                href={media.pdfUrl}
                download
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C8962A] to-[#e8b84b] text-[#062516] text-xs font-extrabold shadow-sm hover:brightness-105 transition"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download {course.code} Study Guide PDF</span>
              </a>
            )}
            <Link
              to="/e-library"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
              <span>Back to Open Access E-Library</span>
            </Link>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Course Switcher Strip */}
        <section aria-label="Select E-Library Open Course" className="bg-white rounded-2xl border border-[#d3e0d7] p-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#004d2b]">
              <Layers className="w-4 h-4 text-[#C8962A]" aria-hidden="true" />
              <span>University E-Library Open Courses ({courses.length})</span>
            </div>
            <span className="text-[11px] font-semibold text-[#47594e]">
              100% Free Open Access • Video Player + PDF eBook
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {courses.map((c) => {
              const active = c.code === course.code;
              const hasPdf = Boolean(ELIBRARY_COURSE_MEDIA[c.code]?.pdfUrl);
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => selectCourse(c.code)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-[#004d2b] text-white border-[#C8962A] shadow-sm'
                      : 'bg-[#f4f8f5] text-[#102419] border-[#d3e0d7] hover:border-[#006B3C]'
                  }`}
                >
                  <span className={`font-mono ${active ? 'text-[#e8b84b]' : 'text-[#006B3C]'}`}>{c.code}</span>
                  <span className="hidden sm:inline truncate max-w-[180px]">{c.title}</span>
                  {hasPdf && (
                    <span className="px-1.5 py-0.5 rounded bg-[#C8962A] text-[#062516] text-[10px] font-extrabold">
                      PDF eBook
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Main 12-Col Replicated LMS Classroom Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left 8 Cols: Video Player Stage + 3-Tab Classroom Toolbar */}
          <div className="xl:col-span-8 space-y-5 min-w-0">
            <div className="bg-white rounded-2xl border border-[#E2DAC7] shadow-sm overflow-hidden">
              {/* Replicated LMS Video Player Stage */}
              <div className="bg-[#0a1a10] aspect-video relative flex flex-col justify-between p-4 sm:p-5 text-white">
                {isPlaying ? (
                  activeMp4 ? (
                    <video
                      key={activeMp4}
                      src={activeMp4}
                      controls
                      autoPlay
                      playsInline
                      className="absolute inset-0 w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={`https://www.youtube-nocookie.com/embed/${resolvedYoutubeId}?autoplay=1&rel=0`}
                      title={`${course.code} Video Lecture`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )
                ) : (
                  <>
                    <img
                      src="/lms-lecture-poster.jpg"
                      alt="FUATech E-Library Lecture Studio"
                      className="absolute inset-0 w-full h-full object-cover opacity-35"
                    />
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-[#006B3C] text-[#F5E7BE] text-[10px] font-extrabold uppercase">
                        {course.code} • {media.runtime}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setShowVideoLoader((v) => !v)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#C8962A] text-[#062516] hover:bg-[#e8b84b] text-[11px] font-extrabold cursor-pointer"
                        >
                          <Upload className="w-3 h-3" aria-hidden="true" />
                          <span>Load Lecture Video</span>
                        </button>
                      </div>
                    </div>

                    <div className="relative z-10 text-center space-y-3 my-auto px-2">
                      <button
                        type="button"
                        onClick={() => setIsPlaying(true)}
                        className="h-16 w-16 rounded-full bg-[#C8962A] hover:bg-[#e8b84b] text-[#004d2b] flex items-center justify-center mx-auto shadow-2xl cursor-pointer transition-transform hover:scale-105"
                        aria-label={`Play ${course.code} Video Lecture`}
                      >
                        <Play className="w-7 h-7 ml-0.5" />
                      </button>
                      <div>
                        <div className="font-editorial text-lg sm:text-xl font-bold leading-snug">
                          {course.code}: {course.title}
                        </div>
                        <div className="text-xs text-[#D0E2D9] mt-0.5">
                          {customVideoLabel ? `Loaded: ${customVideoLabel}` : media.source}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#D7E3DC]">
                      <span>Module: {activeChapter.label}</span>
                      <span>{media.license}</span>
                    </div>
                  </>
                )}
              </div>

              {/* Optional Lecturer/Admin Video Loader Panel (Drop MP4 or Paste YouTube/MP4 URL) */}
              {showVideoLoader && (
                <div className="p-4 bg-amber-50 border-b border-amber-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-extrabold text-amber-950 flex items-center gap-1.5">
                      <Video className="w-4 h-4 text-amber-700" aria-hidden="true" />
                      <span>Attach or Preview Your Recorded Lecture Video ({course.code})</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowVideoLoader(false)}
                      className="text-xs font-bold text-amber-900 hover:underline cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/mp4,video/webm,video/ogg"
                      onChange={handleLocalVideoUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C] cursor-pointer shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
                      <span>Choose Local MP4 / WebM File</span>
                    </button>
                    <form onSubmit={handleApplyVideoUrl} className="flex-1 flex gap-2 min-w-0">
                      <input
                        type="url"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder="Or paste MP4 URL / YouTube link..."
                        className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-amber-300 text-xs focus:border-[#006B3C] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-2 rounded-xl bg-[#C8962A] text-[#062516] text-xs font-extrabold hover:bg-[#e8b84b] cursor-pointer shrink-0"
                      >
                        Load
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {/* Chapter Selector + Transcript + Close Player */}
              <div className="p-4 bg-[#FCFBF7] border-b border-[#E2DAC7] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {media.chapters.map((ch, idx) => (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={() => setVideoChapter(idx)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition ${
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
                      type="button"
                      onClick={() => setIsPlaying(false)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#f5f5f2] border border-[#D4CCB8] text-xs font-bold text-[#102419] cursor-pointer"
                    >
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Close Player</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowTranscript((v) => !v)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#006B3C]/10 text-[#006B3C] text-xs font-bold cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{showTranscript ? 'Hide Notes' : 'Module Notes'}</span>
                  </button>
                </div>
              </div>

              {showTranscript && (
                <div className="p-4 bg-[#f5f5f2] border-b border-[#E2DAC7] text-xs text-[#2F463B] space-y-1.5">
                  <div className="font-bold text-[#004d2b]">
                    {activeChapter.label} ({activeChapter.time})
                  </div>
                  <p className="leading-relaxed">{activeChapter.note}</p>
                </div>
              )}

              {/* Integrated 3-Tab Classroom Toolbar: Overview | Study Guide PDF | Student Notebook */}
              <div className="p-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2 border-b border-[#E2DAC7] pb-3">
                  {[
                    { id: 'overview' as ClassroomTab, label: 'Course Overview', icon: BookOpen },
                    { id: 'pdf' as ClassroomTab, label: 'Study Guide eBook PDF', icon: FileText },
                    { id: 'notebook' as ClassroomTab, label: 'Student Notebook', icon: NotebookPen },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                          activeTab === tab.id
                            ? 'bg-[#004d2b] text-[#e8b84b]'
                            : 'bg-[#f5f5f2] text-[#3C5247] hover:bg-[#EAE5D5]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {activeTab === 'overview' && (
                  <div className="space-y-5">
                    {/* Coordinator Card */}
                    <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-full bg-[#006B3C] text-[#F5E7BE] font-bold text-sm flex items-center justify-center shrink-0">
                          {course.instructor
                            .split(' ')
                            .filter((w) => !w.startsWith('(') && !w.endsWith('.'))
                            .slice(0, 2)
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        <div>
                          <div className="text-[10px] font-extrabold uppercase text-[#9a701c]">Course Coordinator</div>
                          <div className="font-bold text-sm text-[#004d2b]">{course.instructor}</div>
                          <div className="text-xs text-[#525e57]">
                            {course.facultyName} • {course.level} • {course.units} Units
                          </div>
                        </div>
                      </div>
                      {media.pdfUrl ? (
                        <button
                          type="button"
                          onClick={() => setActiveTab('pdf')}
                          className="px-4 py-2 rounded-xl bg-[#006B3C] hover:bg-[#004d2b] text-white text-xs font-bold cursor-pointer shrink-0"
                        >
                          Read Study Guide PDF →
                        </button>
                      ) : (
                        <Link
                          to="/open-courseware"
                          className="px-4 py-2 rounded-xl bg-[#006B3C] hover:bg-[#004d2b] text-white text-xs font-bold shrink-0"
                        >
                          View Full Syllabus →
                        </Link>
                      )}
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-editorial text-xl font-bold text-[#004d2b]">About This Open Course</h2>
                      <p className="text-xs sm:text-sm text-[#47594e] leading-relaxed">{course.summary}</p>
                    </div>

                    {media.pdfUrl && (
                      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-white to-amber-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#006B3C]">
                            <Sparkles className="w-3.5 h-3.5 text-[#C8962A]" aria-hidden="true" />
                            <span>Official Companion eBook Ready</span>
                          </div>
                          <div className="font-editorial text-lg font-bold text-[#004d2b]">{media.pdfTitle}</div>
                          <div className="text-xs text-[#47594e]">{media.pdfPages} • Institutional Branded Edition</div>
                        </div>
                        <div className="flex flex-wrap gap-2 shrink-0">
                          <a
                            href={media.pdfUrl}
                            download
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C]"
                          >
                            <Download className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
                            <span>Download PDF</span>
                          </a>
                          <a
                            href={media.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#d3e0d7] text-[#004d2b] text-xs font-bold hover:border-[#006B3C]"
                          >
                            <span>Open Tab</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'pdf' && (
                  <div className="space-y-4">
                    {media.pdfUrl ? (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <div className="font-editorial text-lg font-bold text-[#004d2b]">{media.pdfTitle}</div>
                            <div className="text-xs text-[#47594e]">{media.pdfPages}</div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <a
                              href={media.pdfUrl}
                              download
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C]"
                            >
                              <Download className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
                              <span>Download PDF</span>
                            </a>
                            <a
                              href={media.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#f4f8f5] border border-[#d3e0d7] text-[#004d2b] text-xs font-bold hover:bg-white"
                            >
                              <span>Open Fullscreen</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                        <div className="rounded-2xl overflow-hidden border border-[#d3e0d7] bg-[#1a2820]">
                          <iframe
                            src={media.pdfUrl}
                            title={`${course.code} Official PDF Study Guide`}
                            className="w-full h-[680px]"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="p-8 rounded-2xl bg-[#f8fbf9] border border-dashed border-[#c5d6ca] text-center space-y-2">
                        <FileText className="w-8 h-8 text-[#C8962A] mx-auto" aria-hidden="true" />
                        <p className="text-sm font-bold text-[#004d2b]">
                          Enriched PDF eBook for {course.code} is scheduled for publication.
                        </p>
                        <p className="text-xs text-[#47594e]">
                          Switch to <strong>GST 111</strong> above to explore the complete 12-page branded FUATech Study Guide eBook.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'notebook' && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-bold text-sm text-[#004d2b]">Personal Lecture Notebook ({course.code})</div>
                        <div className="text-xs text-[#47594e]">
                          Auto-saved in your browser as you watch the lecture and study the eBook.
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={downloadNotes}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006B3C] text-white text-xs font-bold hover:bg-[#004d2b] cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
                        <span>Export .txt</span>
                      </button>
                    </div>
                    <textarea
                      rows={9}
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder={`Write your ${course.code} lecture summaries, rewrite drills, and exam notes here...`}
                      className="w-full p-4 rounded-xl bg-[#f8fbf9] border border-[#d3e0d7] text-xs sm:text-sm text-[#102419] focus:bg-white focus:border-[#006B3C] focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Module Syllabus & Progress Sidebar */}
          <aside className="xl:col-span-4 space-y-5 min-w-0">
            <div className="bg-white rounded-2xl border border-[#E2DAC7] shadow-sm p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[#004d2b] font-bold text-sm">
                  <GraduationCap className="w-4 h-4 text-[#C8962A]" aria-hidden="true" />
                  <span>Course Progress</span>
                </div>
                <span className="font-mono text-xs font-extrabold text-[#006B3C] tabular-nums">{progressPct}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#e8f0eb] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#004d2b] via-[#006B3C] to-[#C8962A] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="text-[11px] text-[#47594e]">
                {completedIndices.length} of {media.chapters.length} core modules completed
              </div>

              <div className="space-y-2 pt-2 border-t border-[#ebf1ec]">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#47594e]">
                  Core Weekly Modules
                </div>
                {media.chapters.map((ch, idx) => {
                  const done = completedIndices.includes(idx);
                  const active = videoChapter === idx;
                  return (
                    <div
                      key={ch.label}
                      className={`p-3 rounded-xl border transition flex items-start gap-2.5 ${
                        active
                          ? 'bg-[#eef6f1] border-[#006B3C]'
                          : 'bg-[#fcfbf7] border-[#e5e2d7] hover:border-[#006B3C]/50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleModuleComplete(idx)}
                        aria-label={done ? `Mark ${ch.label} incomplete` : `Mark ${ch.label} complete`}
                        className="mt-0.5 text-[#006B3C] cursor-pointer shrink-0"
                      >
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#9aa89f]" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setVideoChapter(idx);
                          setShowTranscript(true);
                        }}
                        className="text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <div className="text-xs font-bold text-[#004d2b] leading-snug">{ch.label}</div>
                        <div className="text-[11px] text-[#47594e] mt-0.5 flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-[#C8962A]" aria-hidden="true" />
                          <span>Starts at {ch.time}</span>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Info Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#062516] via-[#004d2b] to-[#006B3C] text-white p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-[#e8b84b] text-xs font-extrabold uppercase">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Open Access E-Library LMS</span>
              </div>
              <p className="text-xs text-emerald-100/90 leading-relaxed">
                Need full credit-bearing quizzes, assignments, and attendance tracking? Launch the authenticated FUATech Hybrid LMS with your student portal credentials.
              </p>
              <Link
                to="/e-learning"
                className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#062516] text-xs font-extrabold hover:bg-[#e8b84b] transition"
              >
                <span>Open Full Hybrid LMS</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
