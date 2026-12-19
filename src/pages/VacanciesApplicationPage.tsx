import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  FileCheck2,
  FileText,
  GraduationCap,
  Loader2,
  Mail,
  Phone,
  Printer,
  Search,
  ShieldCheck,
  Upload,
  UserCheck,
  Users,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  PrintableApplicationModal,
  triggerOfficialApplicationPrint,
  type PrintableApplicationData,
} from '../components/PrintableApplicationDossier';
import {
  ACADEMIC_POSITIONS,
  HIRING_DEPARTMENTS,
  LIBRARY_POSITIONS,
  NIGERIAN_STATES,
  NON_TEACHING_POSITIONS,
  type RecruitmentCategory,
} from '../data/recruitmentData';
import { NIGERIAN_STATES_LGAS } from '../data/nigeriaLgas';

interface RefereeEntry {
  name: string;
  titleOrg: string;
  email: string;
  phone: string;
}

interface SubmittedReceipt {
  refId: string;
  submittedAt: string;
  status: string;
  category: string;
  position: string;
  scale: string;
  department: string;
  fullName: string;
  email: string;
  syncedToServer: boolean;
  uploadedFiles: string[];
  printableData: PrintableApplicationData;
}

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTS = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];
const LOCAL_APPS_KEY = 'fuatech_recruitment_apps_v1';

const STEPS = [
  { id: 1, label: 'Position & Cadre', short: 'Position' },
  { id: 2, label: 'Candidate Bio-Data', short: 'Bio-Data' },
  { id: 3, label: 'Three Referees', short: 'Referees' },
  { id: 4, label: 'Upload Documents', short: 'Documents' },
  { id: 5, label: 'Review & Submit', short: 'Review' },
];

function validateFile(file: File | null, label: string): string | null {
  if (!file) return `${label} is required.`;
  if (file.size > MAX_FILE_BYTES) return `${label} exceeds the 5 MB limit.`;
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (!ALLOWED_EXTS.includes(ext)) {
    return `${label} must be PDF, DOC, DOCX, JPG, or PNG.`;
  }
  return null;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const VacanciesApplicationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategoryParam = searchParams.get('category') as RecruitmentCategory | null;
  const initialPositionParam = searchParams.get('position') || '';

  const [mode, setMode] = useState<'apply' | 'track'>('apply');
  const [step, setStep] = useState<number>(1);
  const [formError, setFormError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [showPdfPreview, setShowPdfPreview] = useState<boolean>(false);

  // Step 1: Position & Cadre
  const [category, setCategory] = useState<RecruitmentCategory>(
    initialCategoryParam && ['Academic Staff', 'Library Staff', 'Non-Teaching Staff'].includes(initialCategoryParam)
      ? initialCategoryParam
      : 'Academic Staff'
  );
  const [position, setPosition] = useState<string>(initialPositionParam);
  const [department, setDepartment] = useState<string>('');

  // Step 2: Candidate Bio-Data
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [stateOfOrigin, setStateOfOrigin] = useState('');
  const [lga, setLga] = useState('');
  const [highestQualification, setHighestQualification] = useState('');
  const [gradeClass, setGradeClass] = useState('');
  const [yearsExperience, setYearsExperience] = useState('');
  const [professionalBody, setProfessionalBody] = useState('');
  const [globalVisibility, setGlobalVisibility] = useState('');

  // Step 3: Three Referees
  const [referees, setReferees] = useState<RefereeEntry[]>([
    { name: '', titleOrg: '', email: '', phone: '' },
    { name: '', titleOrg: '', email: '', phone: '' },
    { name: '', titleOrg: '', email: '', phone: '' },
  ]);

  // Step 4: Documents
  const [letterFile, setLetterFile] = useState<File | null>(null);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [supportingFile, setSupportingFile] = useState<File | null>(null);

  // Step 5: Declaration
  const [declared, setDeclared] = useState(false);

  // Status Tracker state
  const [trackRef, setTrackRef] = useState('');
  const [trackEmail, setTrackEmail] = useState('');
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackError, setTrackError] = useState('');
  const [trackResult, setTrackResult] = useState<{
    refId: string;
    fullName: string;
    category: string;
    position: string;
    scale: string;
    department?: string;
    status: string;
    submittedAt: string;
  } | null>(null);

  const availablePositions = useMemo(() => {
    if (category === 'Academic Staff') {
      return ACADEMIC_POSITIONS.map((p) => ({
        name: p.position,
        scaleLabel: p.scale,
        qualification: p.qualification,
        requiresProfessionalBody: p.requiresProfessionalBody,
      }));
    }
    if (category === 'Library Staff') {
      return LIBRARY_POSITIONS.map((p) => ({
        name: p.position,
        scaleLabel: p.scale,
        qualification: p.qualification,
        requiresProfessionalBody: p.requiresProfessionalBody,
      }));
    }
    return NON_TEACHING_POSITIONS.map((p) => ({
      name: p.position,
      scaleLabel: `${p.scale} ${p.gl}`,
      qualification: p.qualification,
      requiresProfessionalBody: p.requiresProfessionalBody,
    }));
  }, [category]);

  const selectedPositionMeta = useMemo(
    () => availablePositions.find((p) => p.name === position) || null,
    [availablePositions, position]
  );

  const availableLgas = useMemo(
    () => (stateOfOrigin ? NIGERIAN_STATES_LGAS[stateOfOrigin] || [] : []),
    [stateOfOrigin]
  );

  const handleCategoryChange = (nextCat: RecruitmentCategory) => {
    setCategory(nextCat);
    setPosition('');
    setDepartment('');
    setFormError('');
  };

  const updateReferee = (index: number, field: keyof RefereeEntry, value: string) => {
    setReferees((prev) => prev.map((r, i) => (i === index ? { ...r, [field]: value } : r)));
  };

  const validateStep = (targetStep: number): string | null => {
    if (targetStep === 1) {
      if (!position) return 'Please select the exact position you are applying for.';
      if (category === 'Academic Staff' && !department) {
        return 'Please select your target Academic Department.';
      }
    }
    if (targetStep === 2) {
      if (!fullName.trim()) return 'Please enter your full name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Please enter a valid email address.';
      if (phone.trim().length < 8) return 'Please enter a valid phone number.';
      if (!stateOfOrigin) return 'Please select your State of Origin.';
      if (!lga) return 'Please select your Local Government Area (LGA).';
      if (!highestQualification) return 'Please select your highest academic/professional qualification.';
      if (yearsExperience === '' || Number(yearsExperience) < 0) {
        return 'Please specify your years of cognate experience (enter 0 if fresh graduate).';
      }
    }
    if (targetStep === 3) {
      for (let i = 0; i < 3; i++) {
        const r = referees[i];
        if (!r.name.trim() || !r.titleOrg.trim() || !r.email.trim() || !r.phone.trim()) {
          return `Please complete all fields for Referee ${i + 1} (3 referees are mandatory).`;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email.trim())) {
          return `Please enter a valid email address for Referee ${i + 1}.`;
        }
      }
    }
    if (targetStep === 4) {
      const letterErr = validateFile(letterFile, 'Application Letter');
      if (letterErr) return letterErr;
      const cvErr = validateFile(cvFile, 'Curriculum Vitae (CV)');
      if (cvErr) return cvErr;
      if (supportingFile) {
        const supErr = validateFile(supportingFile, 'Supporting Credentials');
        if (supErr) return supErr;
      }
    }
    if (targetStep === 5) {
      if (!declared) return 'Please confirm the accuracy declaration before submitting your application.';
    }
    return null;
  };

  const handleNext = () => {
    const err = validateStep(step);
    if (err) {
      setFormError(err);
      return;
    }
    setFormError('');
    setStep((s) => Math.min(5, s + 1));
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const handleBack = () => {
    setFormError('');
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    for (let s = 1; s <= 5; s++) {
      const err = validateStep(s);
      if (err) {
        setStep(s);
        setFormError(err);
        return;
      }
    }

    setSubmitting(true);
    setFormError('');

    const scaleValue = selectedPositionMeta?.scaleLabel || '';
    const uploadedNames = [
      letterFile?.name || '',
      cvFile?.name || '',
      supportingFile?.name || '',
    ].filter(Boolean);

    const buildPrintable = (refId: string, submittedAt: string, status: string): PrintableApplicationData => ({
      refId,
      submittedAt,
      status,
      category,
      position,
      scale: scaleValue,
      department,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      stateOfOrigin,
      lga: lga.trim(),
      highestQualification,
      gradeClass: gradeClass.trim(),
      yearsExperience,
      professionalBody: professionalBody.trim(),
      globalVisibility: globalVisibility.trim(),
      referees: referees.map((r) => ({
        name: r.name.trim(),
        titleOrg: r.titleOrg.trim(),
        email: r.email.trim(),
        phone: r.phone.trim(),
      })),
      documents: [
        ...(letterFile ? [{ label: 'Application Letter', originalName: letterFile.name, size: letterFile.size }] : []),
        ...(cvFile ? [{ label: 'Curriculum Vitae (CV)', originalName: cvFile.name, size: cvFile.size }] : []),
        ...(supportingFile
          ? [{ label: 'Supporting Credentials', originalName: supportingFile.name, size: supportingFile.size }]
          : []),
      ],
    });

    try {
      const fd = new FormData();
      fd.append('category', category);
      fd.append('position', position);
      fd.append('scale', scaleValue);
      fd.append('department', department);
      fd.append('fullName', fullName.trim());
      fd.append('email', email.trim().toLowerCase());
      fd.append('phone', phone.trim());
      fd.append('stateOfOrigin', stateOfOrigin);
      fd.append('lga', lga.trim());
      fd.append('highestQualification', highestQualification);
      fd.append('gradeClass', gradeClass.trim());
      fd.append('yearsExperience', yearsExperience);
      fd.append('professionalBody', professionalBody.trim());
      fd.append('globalVisibility', globalVisibility.trim());
      fd.append('referees', JSON.stringify(referees));
      if (letterFile) fd.append('applicationLetter', letterFile);
      if (cvFile) fd.append('cv', cvFile);
      if (supportingFile) fd.append('supportingDocs', supportingFile);

      const res = await fetch('/api/recruitment.php', {
        method: 'POST',
        body: fd,
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const json = await res.json();
        if (res.ok && json?.ok && json?.application) {
          const rec: SubmittedReceipt = {
            ...json.application,
            syncedToServer: true,
            uploadedFiles: uploadedNames,
            printableData: buildPrintable(
              json.application.refId,
              json.application.submittedAt,
              json.application.status || 'Received'
            ),
          };
          setReceipt(rec);
          setSubmitting(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        setFormError(json?.error || 'Submission failed. Please check your entries and try again.');
        setSubmitting(false);
        return;
      }
    } catch {
      // Fallback for local preview without PHP runtime
    }

    // Local preview fallback (stores in localStorage so testing works offline too)
    const fallbackRef = `FUAT-REC-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowIso = new Date().toISOString();
    const localRecord = {
      refId: fallbackRef,
      submittedAt: nowIso,
      updatedAt: nowIso,
      status: 'Received',
      category,
      position,
      scale: scaleValue,
      department,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      stateOfOrigin,
      lga: lga.trim(),
      highestQualification,
      gradeClass: gradeClass.trim(),
      yearsExperience,
      professionalBody: professionalBody.trim(),
      globalVisibility: globalVisibility.trim(),
      referees,
      documents: {
        applicationLetter: letterFile ? { storedName: letterFile.name, originalName: letterFile.name, size: letterFile.size } : null,
        cv: cvFile ? { storedName: cvFile.name, originalName: cvFile.name, size: cvFile.size } : null,
        supportingDocs: supportingFile ? { storedName: supportingFile.name, originalName: supportingFile.name, size: supportingFile.size } : null,
      },
      hrNote: '',
    };
    try {
      const existing = JSON.parse(localStorage.getItem(LOCAL_APPS_KEY) || '[]');
      localStorage.setItem(LOCAL_APPS_KEY, JSON.stringify([localRecord, ...(Array.isArray(existing) ? existing : [])]));
    } catch {
      // ignore
    }

    setReceipt({
      refId: fallbackRef,
      submittedAt: nowIso,
      status: 'Received',
      category,
      position,
      scale: scaleValue,
      department,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      syncedToServer: false,
      uploadedFiles: uploadedNames,
      printableData: buildPrintable(fallbackRef, nowIso, 'Received'),
    });
    setSubmitting(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTrackStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError('');
    setTrackResult(null);
    const refClean = trackRef.trim().toUpperCase();
    const emailClean = trackEmail.trim().toLowerCase();
    if (!refClean || !emailClean) {
      setTrackError('Please enter both your Application Reference ID and Email Address.');
      return;
    }

    setTrackLoading(true);
    try {
      const res = await fetch(
        `/api/recruitment.php?ref=${encodeURIComponent(refClean)}&email=${encodeURIComponent(emailClean)}`,
        { cache: 'no-store' }
      );
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const json = await res.json();
        if (res.ok && json?.ok && json?.application) {
          setTrackResult(json.application);
          setTrackLoading(false);
          return;
        }
        setTrackError(json?.error || 'Application not found.');
        setTrackLoading(false);
        return;
      }
    } catch {
      // fallback to localStorage in offline preview
    }

    try {
      const localApps = JSON.parse(localStorage.getItem(LOCAL_APPS_KEY) || '[]');
      if (Array.isArray(localApps)) {
        const match = localApps.find(
          (a: { refId?: string; email?: string }) =>
            a.refId?.toUpperCase() === refClean && a.email?.toLowerCase() === emailClean
        );
        if (match) {
          setTrackResult(match);
          setTrackLoading(false);
          return;
        }
      }
    } catch {
      // ignore
    }

    setTrackError('No matching application found for that Reference ID and Email.');
    setTrackLoading(false);
  };

  return (
    <div className="bg-[#f5f5f2] text-[#102419] min-h-screen overflow-x-clip">
      <PageHero
        crumbs={[
          { label: 'Careers & Vacancies', to: '/career' },
          { label: 'Application for Recruitment' },
        ]}
        badge="Office of the Registrar · Automated Online Recruitment Portal"
        title="Application for Recruitment"
        subtitle="Complete your online staff recruitment application for Academic, Library, or Non-Teaching positions at the Federal University of Agriculture and Technology (FUATech), Obio Akpa."
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        {/* Top Mode Switcher + Link Back to Full Advert */}
        <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-white border border-[#d9dfd9] shadow-xs">
          <div className="grid grid-cols-2 sm:inline-flex gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setMode('apply')}
              className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                mode === 'apply'
                  ? 'bg-[#004d2b] text-white shadow-xs'
                  : 'bg-[#f4f7f5] text-[#004d2b] hover:bg-[#e8f5ee]'
              }`}
            >
              <ClipboardCheck className="w-4 h-4 text-[#e8b84b]" />
              <span>Apply Online</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('track')}
              className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                mode === 'track'
                  ? 'bg-[#004d2b] text-white shadow-xs'
                  : 'bg-[#f4f7f5] text-[#004d2b] hover:bg-[#e8f5ee]'
              }`}
            >
              <Search className="w-4 h-4 text-[#e8b84b]" />
              <span>Track Application</span>
            </button>
          </div>

          <Link
            to="/career"
            className="min-h-[42px] px-4 rounded-xl bg-[#faf6ea] border border-[#C8962A]/45 text-[#004d2b] hover:bg-[#f4ecd3] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <FileText className="w-4 h-4 text-[#8a6112]" />
            <span>Read Full Vacancy Advertisement</span>
          </Link>
        </div>

        {/* =================================================================
            MODE 1: TRACK APPLICATION STATUS
           ================================================================= */}
        {mode === 'track' && (
          <div className="rounded-2xl bg-white border border-[#d9dfd9] p-5 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                Track Recruitment Application Status
              </h2>
              <p className="text-sm text-[#525e57] mt-1">
                Enter the Reference ID issued upon submission and the email address used during your application.
              </p>
            </div>

            <form onSubmit={handleTrackStatus} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-5 space-y-1.5">
                <label className="text-xs font-bold text-[#004d2b] block">Application Reference ID *</label>
                <input
                  required
                  type="text"
                  value={trackRef}
                  onChange={(e) => setTrackRef(e.target.value)}
                  placeholder="e.g. FUAT-REC-2026-A1B2C3"
                  className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm font-mono uppercase"
                />
              </div>
              <div className="sm:col-span-5 space-y-1.5">
                <label className="text-xs font-bold text-[#004d2b] block">Applicant Email Address *</label>
                <input
                  required
                  type="email"
                  value={trackEmail}
                  onChange={(e) => setTrackEmail(e.target.value)}
                  placeholder="applicant@example.com"
                  className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={trackLoading}
                  className="w-full min-h-[46px] px-4 rounded-xl bg-[#006B3C] hover:bg-[#004d2b] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {trackLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                  <span>Check</span>
                </button>
              </div>
            </form>

            {trackError && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-sm font-medium flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{trackError}</span>
              </div>
            )}

            {trackResult && (
              <div className="p-5 sm:p-6 rounded-2xl bg-[#f7faf8] border border-[#006B3C]/30 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#d3e0d7]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#525e57]">Reference ID</div>
                    <div className="font-mono text-lg font-bold text-[#004d2b]">{trackResult.refId}</div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#006B3C] text-white text-xs font-bold">
                    {trackResult.status}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-[#525e57] block text-xs">Applicant Name</span>
                    <strong className="text-[#004d2b]">{trackResult.fullName}</strong>
                  </div>
                  <div>
                    <span className="text-[#525e57] block text-xs">Position &amp; Scale</span>
                    <strong className="text-[#004d2b]">
                      {trackResult.position} ({trackResult.scale})
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#525e57] block text-xs">Category</span>
                    <strong className="text-[#004d2b]">{trackResult.category}</strong>
                  </div>
                  {trackResult.department && (
                    <div>
                      <span className="text-[#525e57] block text-xs">Department</span>
                      <strong className="text-[#004d2b]">{trackResult.department}</strong>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =================================================================
            MODE 2: SUBMISSION ACKNOWLEDGEMENT SLIP
           ================================================================= */}
        {mode === 'apply' && receipt && (
          <div className="rounded-2xl bg-white border-2 border-[#006B3C] shadow-md overflow-hidden">
            <div className="bg-[#004d2b] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-8 h-8 text-[#e8b84b] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#e8b84b]">
                    Official Application Acknowledgement Slip
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold mt-0.5">
                    Application Submitted Successfully
                  </h2>
                  <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
                    Office of the Registrar — Federal University of Agriculture and Technology (FUATech), Obio Akpa
                  </p>
                </div>
              </div>
              <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowPdfPreview(true)}
                  className="min-h-[44px] px-4 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#e8b84b]" />
                  <span>PDF Preview</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerOfficialApplicationPrint(receipt.printableData, 'applicant')}
                  className="min-h-[44px] px-4 rounded-xl bg-[#e8b84b] hover:bg-[#d8a73a] text-[#062516] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#f7faf8] border border-[#c5d9cd] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#525e57]">
                    Application Reference Number
                  </div>
                  <div className="font-mono text-xl sm:text-2xl font-extrabold text-[#004d2b] mt-0.5">
                    {receipt.refId}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#e8f5ee] border border-[#006B3C]/25 text-[#004d2b] text-xs font-bold self-start sm:self-center">
                  <ShieldCheck className="w-4 h-4 text-[#006B3C]" />
                  <span>{receipt.status}</span>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-xl bg-[#fbfcfa] border border-[#e5ece7]">
                  <span className="text-xs text-[#525e57] block">Applicant Full Name</span>
                  <strong className="text-[#004d2b]">{receipt.fullName}</strong>
                </div>
                <div className="p-3.5 rounded-xl bg-[#fbfcfa] border border-[#e5ece7]">
                  <span className="text-xs text-[#525e57] block">Email Address</span>
                  <strong className="text-[#004d2b] break-all">{receipt.email}</strong>
                </div>
                <div className="p-3.5 rounded-xl bg-[#fbfcfa] border border-[#e5ece7]">
                  <span className="text-xs text-[#525e57] block">Position Applied For</span>
                  <strong className="text-[#004d2b]">
                    {receipt.position} ({receipt.scale})
                  </strong>
                </div>
                <div className="p-3.5 rounded-xl bg-[#fbfcfa] border border-[#e5ece7]">
                  <span className="text-xs text-[#525e57] block">Staff Cadre / Department</span>
                  <strong className="text-[#004d2b]">
                    {receipt.category}
                    {receipt.department ? ` — ${receipt.department}` : ''}
                  </strong>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#47594e]">
                  Uploaded Supporting Files
                </div>
                <div className="flex flex-wrap gap-2">
                  {receipt.uploadedFiles.map((fn) => (
                    <span
                      key={fn}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e8f5ee] text-[#004d2b] text-xs font-semibold"
                    >
                      <FileCheck2 className="w-3.5 h-3.5 text-[#006B3C]" />
                      <span className="truncate max-w-[240px]">{fn}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="no-print pt-4 border-t border-[#e5ece7] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setStep(1);
                    setLetterFile(null);
                    setCvFile(null);
                    setSupportingFile(null);
                    setDeclared(false);
                  }}
                  className="min-h-[44px] px-5 rounded-xl bg-[#f4f7f5] hover:bg-[#e8f5ee] border border-[#c5d9cd] text-[#004d2b] text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Submit Another Application
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTrackRef(receipt.refId);
                    setTrackEmail(receipt.email);
                    setMode('track');
                  }}
                  className="min-h-[44px] px-5 rounded-xl bg-[#006B3C] hover:bg-[#004d2b] text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Track This Application →
                </button>
              </div>
              {showPdfPreview && (
                <PrintableApplicationModal
                  data={receipt.printableData}
                  mode="applicant"
                  onClose={() => setShowPdfPreview(false)}
                />
              )}
            </div>
          </div>
        )}

        {/* =================================================================
            MODE 3: 5-STEP AUTOMATED APPLICATION WORKFLOW
           ================================================================= */}
        {mode === 'apply' && !receipt && (
          <div className="space-y-6">
            {/* Responsive Step Progress Bar (Mobile-first + Desktop stepper) */}
            <div className="rounded-2xl bg-white border border-[#d9dfd9] p-4 sm:p-5 shadow-xs">
              {/* Mobile Compact Progress */}
              <div className="md:hidden space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#004d2b]">
                  <span>
                    Step {step} of {STEPS.length}: {STEPS[step - 1].label}
                  </span>
                  <span className="text-[#006B3C]">{Math.round((step / STEPS.length) * 100)}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#e8f5ee] overflow-hidden">
                  <div
                    className="h-full bg-[#006B3C] rounded-full transition-all duration-300"
                    style={{ width: `${(step / STEPS.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Desktop Horizontal Stepper */}
              <div className="hidden md:grid md:grid-cols-5 gap-2">
                {STEPS.map((st) => {
                  const isActive = step === st.id;
                  const isDone = step > st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        if (st.id < step) {
                          setFormError('');
                          setStep(st.id);
                        }
                      }}
                      className={`p-3 rounded-xl border text-left transition-colors ${
                        isActive
                          ? 'bg-[#004d2b] text-white border-[#004d2b] shadow-xs'
                          : isDone
                            ? 'bg-[#e8f5ee] text-[#004d2b] border-[#006B3C]/30 cursor-pointer'
                            : 'bg-[#f7faf8] text-[#525e57] border-[#e5ece7] cursor-default'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider ${
                            isActive ? 'text-[#e8b84b]' : isDone ? 'text-[#006B3C]' : 'text-[#525e57]'
                          }`}
                        >
                          Step {st.id}
                        </span>
                        {isDone && <CheckCircle2 className="w-4 h-4 text-[#006B3C]" />}
                      </div>
                      <div className="text-xs font-bold mt-1 truncate">{st.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {formError && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-sm font-semibold flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmitApplication}
              className="rounded-2xl bg-white border border-[#d9dfd9] p-5 sm:p-8 shadow-xs space-y-6"
            >
              {/* STEP 1: POSITION & CADRE */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                      1. Select Staff Cadre &amp; Position
                    </h2>
                    <p className="text-sm text-[#525e57] mt-1">
                      Choose your staff category and exact position to verify the official salary scale and qualification requirements.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(
                      [
                        { id: 'Academic Staff' as RecruitmentCategory, sub: '6 Ranks · CONUASS 2–7', icon: GraduationCap },
                        { id: 'Library Staff' as RecruitmentCategory, sub: '4 Cadres · CONUASS 2–5', icon: BookOpen },
                        { id: 'Non-Teaching Staff' as RecruitmentCategory, sub: '36 Roles · CONTISS/CONMESS/CONHESS', icon: Briefcase },
                      ] as const
                    ).map((cat) => {
                      const Icon = cat.icon;
                      const active = category === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleCategoryChange(cat.id)}
                          className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-[#004d2b] text-white border-[#004d2b] shadow-sm'
                              : 'bg-[#f7faf8] text-[#004d2b] border-[#d9dfd9] hover:border-[#006B3C]/50'
                          }`}
                        >
                          <Icon className={`w-5 h-5 mb-2 ${active ? 'text-[#e8b84b]' : 'text-[#006B3C]'}`} />
                          <div className="text-sm font-bold">{cat.id}</div>
                          <div className={`text-[11px] mt-0.5 ${active ? 'text-emerald-100/85' : 'text-[#525e57]'}`}>
                            {cat.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Position Applied For *</label>
                      <select
                        required
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
                        className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm text-[#102419]"
                      >
                        <option value="">-- Select a Position --</option>
                        {availablePositions.map((p) => (
                          <option key={p.name} value={p.name}>
                            {p.name} ({p.scaleLabel})
                          </option>
                        ))}
                      </select>
                    </div>

                    {category === 'Academic Staff' && (
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#004d2b] block">Academic Department *</label>
                        <select
                          required
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm text-[#102419]"
                        >
                          <option value="">-- Select Department (25 Available) --</option>
                          {HIRING_DEPARTMENTS.map((dept) => (
                            <option key={dept} value={dept}>
                              {dept}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {selectedPositionMeta && (
                    <div className="p-4 sm:p-5 rounded-xl bg-[#e8f5ee]/70 border border-[#006B3C]/25 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#004d2b]">
                          Official Qualification Requirement
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#006B3C] text-white text-xs font-bold">
                          {selectedPositionMeta.scaleLabel}
                        </span>
                      </div>
                      <p className="text-sm text-[#102419] leading-relaxed">
                        {selectedPositionMeta.qualification}
                      </p>
                      {category === 'Academic Staff' && (
                        <p className="text-xs italic text-[#004d2b] font-medium">
                          Note: Evidence of global visibility will be an added advantage.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2: CANDIDATE BIO-DATA & CREDENTIALS */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                      2. Candidate Bio-Data &amp; Qualifications
                    </h2>
                    <p className="text-sm text-[#525e57] mt-1">
                      Applying for: <strong className="text-[#004d2b]">{position}</strong> ({selectedPositionMeta?.scaleLabel})
                      {department ? ` · Dept. of ${department}` : ''}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Full Name (Surname First) *</label>
                      <input
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. UDOM, Iniobong Edet"
                        className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Email Address *</label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="candidate@example.com"
                        className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Phone Number *</label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">State of Origin *</label>
                      <select
                        required
                        value={stateOfOrigin}
                        onChange={(e) => {
                          setStateOfOrigin(e.target.value);
                          setLga('');
                        }}
                        className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm"
                      >
                        <option value="">-- Select State --</option>
                        {NIGERIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Local Government Area (LGA) *</label>
                      <select
                        required
                        disabled={!stateOfOrigin}
                        value={lga}
                        onChange={(e) => setLga(e.target.value)}
                        className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <option value="">
                          {stateOfOrigin ? `-- Select LGA in ${stateOfOrigin} --` : '-- Select State First --'}
                        </option>
                        {availableLgas.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Highest Qualification *</label>
                      <select
                        required
                        value={highestQualification}
                        onChange={(e) => setHighestQualification(e.target.value)}
                        className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm"
                      >
                        <option value="">-- Select Qualification --</option>
                        <option value="PhD">PhD / Doctorate</option>
                        <option value="Master's Degree (M.Sc / M.Eng / M.A / MBA)">Master&apos;s Degree (M.Sc / M.Eng / M.A / MBA)</option>
                        <option value="MBBS / Medical Degree">MBBS / Medical Degree</option>
                        <option value="Bachelor's Degree (B.Sc / B.Eng / B.A / B.Agric / B.Tech)">Bachelor&apos;s Degree</option>
                        <option value="HND">Higher National Diploma (HND)</option>
                        <option value="RN / RM Nursing">RN / RM Nursing Qualification</option>
                        <option value="OND">Ordinary National Diploma (OND)</option>
                        <option value="Trade Test Certificate">Trade Test Certificate</option>
                        <option value="WASSCE / NECO / SSCE">WASSCE / NECO / Equivalent</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Class of Degree / Grade</label>
                      <input
                        type="text"
                        value={gradeClass}
                        onChange={(e) => setGradeClass(e.target.value)}
                        placeholder="e.g. Second Class Upper / Lower Credit / Pass"
                        className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Years of Cognate Experience *</label>
                      <input
                        required
                        type="number"
                        min={0}
                        max={50}
                        value={yearsExperience}
                        onChange={(e) => setYearsExperience(e.target.value)}
                        placeholder="e.g. 6"
                        className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">
                        {selectedPositionMeta?.requiresProfessionalBody || 'Professional Body Registration (If Applicable)'}
                      </label>
                      <input
                        type="text"
                        value={professionalBody}
                        onChange={(e) => setProfessionalBody(e.target.value)}
                        placeholder="e.g. LRCN / ICAN / COREN / MDCN / NMCN / MLSCN No."
                        className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm"
                      />
                    </div>

                    {category === 'Academic Staff' && (
                      <div className="sm:col-span-2 space-y-1.5">
                        <label className="text-xs font-bold text-[#004d2b] block">
                          Global Visibility Profile Link (ORCID / Google Scholar / Scopus — Added Advantage)
                        </label>
                        <input
                          type="url"
                          value={globalVisibility}
                          onChange={(e) => setGlobalVisibility(e.target.value)}
                          placeholder="https://orcid.org/... or https://scholar.google.com/..."
                          className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#f7faf8] border border-[#c5d9cd] text-base sm:text-sm"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 3: THREE REFEREES */}
              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#004d2b] flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#006B3C]" />
                      <span>3. Three (3) Referees</span>
                    </h2>
                    <p className="text-sm text-[#525e57] mt-1">
                      In compliance with Section E(b) of the advertisement, provide the names and contact details of three (3) referees.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {referees.map((ref, idx) => (
                      <div
                        key={idx}
                        className="p-4 sm:p-5 rounded-xl bg-[#f7faf8] border border-[#d9dfd9] space-y-3"
                      >
                        <div className="text-xs font-extrabold uppercase tracking-wider text-[#004d2b]">
                          Referee {idx + 1} *
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            required
                            type="text"
                            value={ref.name}
                            onChange={(e) => updateReferee(idx, 'name', e.target.value)}
                            placeholder="Full Name (e.g. Prof. Okon Bassey)"
                            className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-base sm:text-sm"
                          />
                          <input
                            required
                            type="text"
                            value={ref.titleOrg}
                            onChange={(e) => updateReferee(idx, 'titleOrg', e.target.value)}
                            placeholder="Rank / Organization"
                            className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-base sm:text-sm"
                          />
                          <input
                            required
                            type="email"
                            value={ref.email}
                            onChange={(e) => updateReferee(idx, 'email', e.target.value)}
                            placeholder="Referee Email Address"
                            className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-base sm:text-sm"
                          />
                          <input
                            required
                            type="tel"
                            value={ref.phone}
                            onChange={(e) => updateReferee(idx, 'phone', e.target.value)}
                            placeholder="Referee Phone Number"
                            className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-base sm:text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4: UPLOAD REQUIRED DOCUMENTS */}
              {step === 4 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                      4. Upload Required Documents
                    </h2>
                    <p className="text-sm text-[#525e57] mt-1">
                      Accepted formats: <strong>PDF, DOC, DOCX, JPG, PNG</strong> (Maximum 5 MB per file). Files are stored in an encrypted, access-restricted Registry vault.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* (a) Application Letter */}
                    <label className="block p-4 sm:p-5 rounded-xl border-2 border-dashed border-[#006B3C]/35 hover:border-[#006B3C] bg-[#f7faf8] transition-colors cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#004d2b] text-[#e8b84b] flex items-center justify-center shrink-0">
                          <Upload className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-[#004d2b]">
                            (a) Application Letter Indicating Position Applied For *
                          </div>
                          <div className="text-xs text-[#525e57] mt-0.5">
                            {letterFile
                              ? `${letterFile.name} (${formatBytes(letterFile.size)})`
                              : 'Tap to select PDF or DOCX file (Max 5 MB)'}
                          </div>
                        </div>
                        {letterFile && <CheckCircle2 className="w-5 h-5 text-[#006B3C] shrink-0" />}
                      </div>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        onChange={(e) => setLetterFile(e.target.files?.[0] || null)}
                        className="sr-only"
                      />
                    </label>

                    {/* (b) Detailed CV */}
                    <label className="block p-4 sm:p-5 rounded-xl border-2 border-dashed border-[#006B3C]/35 hover:border-[#006B3C] bg-[#f7faf8] transition-colors cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#004d2b] text-[#e8b84b] flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-[#004d2b]">
                            (b) Detailed Curriculum Vitae (CV) with 3 Referees *
                          </div>
                          <div className="text-xs text-[#525e57] mt-0.5">
                            {cvFile
                              ? `${cvFile.name} (${formatBytes(cvFile.size)})`
                              : 'Tap to select PDF or DOCX file (Max 5 MB)'}
                          </div>
                        </div>
                        {cvFile && <CheckCircle2 className="w-5 h-5 text-[#006B3C] shrink-0" />}
                      </div>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                        className="sr-only"
                      />
                    </label>

                    {/* (c) Optional Supporting Credentials */}
                    <label className="block p-4 sm:p-5 rounded-xl border border-dashed border-[#c5d9cd] hover:border-[#006B3C] bg-white transition-colors cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#e8f5ee] text-[#006B3C] flex items-center justify-center shrink-0">
                          <UserCheck className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-[#004d2b]">
                            (c) Academic Certificates / Professional Registration / NYSC (Optional — Combined PDF)
                          </div>
                          <div className="text-xs text-[#525e57] mt-0.5">
                            {supportingFile
                              ? `${supportingFile.name} (${formatBytes(supportingFile.size)})`
                              : 'Optional: Tap to attach combined credentials PDF or image (Max 5 MB)'}
                          </div>
                        </div>
                        {supportingFile && <CheckCircle2 className="w-5 h-5 text-[#006B3C] shrink-0" />}
                      </div>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        onChange={(e) => setSupportingFile(e.target.files?.[0] || null)}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 5: REVIEW & DECLARATION */}
              {step === 5 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                      5. Review &amp; Submit Application
                    </h2>
                    <p className="text-sm text-[#525e57] mt-1">
                      Verify your information before final transmission to the Office of the Registrar.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="p-3.5 rounded-xl bg-[#f7faf8] border border-[#e5ece7]">
                      <span className="text-xs text-[#525e57] block">Cadre &amp; Position</span>
                      <strong className="text-[#004d2b]">
                        {position} ({selectedPositionMeta?.scaleLabel})
                      </strong>
                      <div className="text-xs text-[#525e57] mt-0.5">
                        {category}
                        {department ? ` · ${department}` : ''}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#f7faf8] border border-[#e5ece7]">
                      <span className="text-xs text-[#525e57] block">Candidate</span>
                      <strong className="text-[#004d2b]">{fullName}</strong>
                      <div className="text-xs text-[#525e57] mt-0.5 break-all">
                        {email} · {phone}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#f7faf8] border border-[#e5ece7]">
                      <span className="text-xs text-[#525e57] block">Qualification &amp; Experience</span>
                      <strong className="text-[#004d2b]">
                        {highestQualification} {gradeClass ? `(${gradeClass})` : ''}
                      </strong>
                      <div className="text-xs text-[#525e57] mt-0.5">
                        {yearsExperience} year(s) cognate experience · {stateOfOrigin}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#f7faf8] border border-[#e5ece7]">
                      <span className="text-xs text-[#525e57] block">Documents Attached</span>
                      <div className="text-xs font-semibold text-[#004d2b] mt-0.5 space-y-0.5">
                        <div className="truncate">• Letter: {letterFile?.name}</div>
                        <div className="truncate">• CV: {cvFile?.name}</div>
                        {supportingFile && <div className="truncate">• Credentials: {supportingFile.name}</div>}
                      </div>
                    </div>
                  </div>

                  <label className="flex items-start gap-3 p-4 rounded-xl bg-[#faf6ea] border border-[#C8962A]/45 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={declared}
                      onChange={(e) => setDeclared(e.target.checked)}
                      className="w-5 h-5 mt-0.5 accent-[#006B3C] shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-[#102419] leading-relaxed">
                      I solemnly declare that all particulars, qualifications, referees, and uploaded documents submitted in this application to the Federal University of Agriculture and Technology (FUATech), Obio Akpa are true and accurate. I understand that any false declaration will result in automatic disqualification.
                    </span>
                  </label>
                </div>
              )}

              {/* Step Navigation Footer */}
              <div className="pt-5 border-t border-[#e5ece7] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="min-h-[46px] px-5 rounded-xl bg-[#f4f7f5] hover:bg-[#e8f5ee] border border-[#c5d9cd] text-[#004d2b] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous Step</span>
                  </button>
                ) : (
                  <div className="text-xs text-[#525e57] flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#006B3C] shrink-0" />
                    <span>Registry Enquiries: +2348034616195</span>
                  </div>
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[46px] px-6 rounded-xl bg-[#006B3C] hover:bg-[#004d2b] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <span>Continue to {STEPS[step].short}</span>
                    <ArrowRight className="w-4 h-4 text-[#e8b84b]" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[48px] px-7 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#e8b84b]" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 text-[#e8b84b]" />
                        <span>Submit Official Application</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
