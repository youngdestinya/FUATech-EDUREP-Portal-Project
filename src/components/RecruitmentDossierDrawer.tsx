import React, { useEffect, useMemo, useState } from 'react';
import {
  Archive,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Mail,
  Printer,
  Send,
  ShieldCheck,
  Star,
  UserCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  RECRUITMENT_API_BASE,
  RECRUITMENT_STAGES,
  eligibilityBadgeClass,
  formatDateTime,
  stageBadgeClass,
  type RecruitmentActor,
  type RecruitmentApplication,
} from '../types/recruitment';
import {
  PrintableApplicationModal,
  type PrintableApplicationData,
} from './PrintableApplicationDossier';

interface Props {
  app: RecruitmentApplication;
  token: string;
  actor: RecruitmentActor;
  blindMode: boolean;
  onClose: () => void;
  onRefresh: () => Promise<void>;
  onToast: (msg: string, tone?: 'success' | 'error') => void;
}

type DrawerTab = 'profile' | 'documents' | 'rubric' | 'referees';

const RUBRIC_CRITERIA = [
  {
    key: 'scoreQualification' as const,
    label: 'Academic & Professional Qualifications',
    weight: 30,
    hint: '1 = Below minimum · 3 = Meets NUC/CONUASS/CONTISS requirement · 5 = Exceeds with distinction',
  },
  {
    key: 'scoreExperience' as const,
    label: 'Cognate Experience & Track Record',
    weight: 25,
    hint: '1 = Insufficient · 3 = Meets required years · 5 = Extensive university/industry leadership',
  },
  {
    key: 'scoreResearch' as const,
    label: 'Scholarly Output / Technical Impact',
    weight: 20,
    hint: '1 = None evidenced · 3 = Solid portfolio/publications · 5 = High-impact international visibility',
  },
  {
    key: 'scoreProfessional' as const,
    label: 'Regulatory Registration & Compliance',
    weight: 15,
    hint: '1 = Missing required body · 3 = Verified active registration · 5 = Fellow / multiple recognitions',
  },
  {
    key: 'scoreFit' as const,
    label: 'Alignment with FUATech Mission',
    weight: 10,
    hint: '1 = Weak alignment · 3 = Clear fit · 5 = Exceptional eco-innovation & institutional contribution',
  },
];

export const RecruitmentDossierDrawer: React.FC<Props> = ({
  app,
  token,
  actor,
  blindMode,
  onClose,
  onRefresh,
  onToast,
}) => {
  const [tab, setTab] = useState<DrawerTab>('profile');
  const [showOfficialPdf, setShowOfficialPdf] = useState(false);

  const printableDossierData = useMemo<PrintableApplicationData>(() => {
    const docs: PrintableApplicationData['documents'] = [];
    if (app.documents?.applicationLetter?.originalName) {
      docs.push({
        label: 'Application Letter',
        originalName: app.documents.applicationLetter.originalName,
        size: app.documents.applicationLetter.size,
        sha256: app.documents.applicationLetter.sha256,
      });
    }
    if (app.documents?.cv?.originalName) {
      docs.push({
        label: 'Curriculum Vitae (CV)',
        originalName: app.documents.cv.originalName,
        size: app.documents.cv.size,
        sha256: app.documents.cv.sha256,
      });
    }
    if (app.documents?.supportingDocs?.originalName) {
      docs.push({
        label: 'Supporting Credentials',
        originalName: app.documents.supportingDocs.originalName,
        size: app.documents.supportingDocs.size,
        sha256: app.documents.supportingDocs.sha256,
      });
    }
    app.referees.forEach((rf, i) => {
      if (rf.letterOriginalName) {
        docs.push({
          label: `Referee ${i + 1} Confidential Letter`,
          originalName: rf.letterOriginalName,
        });
      }
    });
    return {
      refId: app.refId,
      submittedAt: app.submittedAt,
      status: app.status,
      category: app.category,
      position: app.position,
      scale: app.scale,
      department: app.department,
      fullName: app.fullName,
      email: app.email,
      phone: app.phone,
      stateOfOrigin: app.stateOfOrigin,
      lga: app.lga,
      geoZone: app.geoZone,
      highestQualification: app.highestQualification,
      gradeClass: app.gradeClass,
      yearsExperience: app.yearsExperience,
      professionalBody: app.professionalBody,
      globalVisibility: app.globalVisibility,
      referees: app.referees.map((r) => ({
        name: r.name,
        titleOrg: r.titleOrg,
        email: r.email,
        phone: r.phone,
        status: r.status,
        recommendation: r.recommendation,
        rating: r.rating,
      })),
      documents: docs,
      eligibilityStatus: app.eligibilityStatus,
      eligibilityScore: app.eligibilityScore,
      eligibilityChecks: app.eligibilityChecks,
      compositeScore: app.compositeScore,
      evaluations: app.evaluations,
      hrNote: app.hrNote,
    };
  }, [app]);

  // Status & HR Note state
  const [statusVal, setStatusVal] = useState(app.status);
  const [hrNote, setHrNote] = useState(app.hrNote || '');
  const [notifyApplicant, setNotifyApplicant] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);

  // Document Preview state
  const docList = useMemo(() => {
    const items: Array<{ key: string; label: string; storedName: string; originalName: string; sha256?: string }> = [];
    if (app.documents?.applicationLetter?.storedName) {
      items.push({
        key: 'letter',
        label: 'Application Letter',
        storedName: app.documents.applicationLetter.storedName,
        originalName: app.documents.applicationLetter.originalName,
        sha256: app.documents.applicationLetter.sha256,
      });
    }
    if (app.documents?.cv?.storedName) {
      items.push({
        key: 'cv',
        label: 'Curriculum Vitae (CV)',
        storedName: app.documents.cv.storedName,
        originalName: app.documents.cv.originalName,
        sha256: app.documents.cv.sha256,
      });
    }
    if (app.documents?.supportingDocs?.storedName) {
      items.push({
        key: 'supporting',
        label: 'Supporting Credentials',
        storedName: app.documents.supportingDocs.storedName,
        originalName: app.documents.supportingDocs.originalName,
        sha256: app.documents.supportingDocs.sha256,
      });
    }
    app.referees.forEach((rf, i) => {
      if (rf.letterStoredName) {
        items.push({
          key: `ref-${i}`,
          label: `Referee ${i + 1} Letter`,
          storedName: rf.letterStoredName,
          originalName: rf.letterOriginalName || rf.letterStoredName,
        });
      }
    });
    return items;
  }, [app]);

  const [selectedDocKey, setSelectedDocKey] = useState<string>(docList[0]?.key || '');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewMime, setPreviewMime] = useState<string>('');
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState('');

  // Rubric evaluation state (pre-fill from actor's existing evaluation if present)
  const myExistingEval = useMemo(
    () => app.evaluations.find((e) => e.evaluatorEmail.toLowerCase() === actor.email.toLowerCase()),
    [app.evaluations, actor.email]
  );

  const [scores, setScores] = useState({
    scoreQualification: myExistingEval?.scoreQualification ?? 3,
    scoreExperience: myExistingEval?.scoreExperience ?? 3,
    scoreResearch: myExistingEval?.scoreResearch ?? 3,
    scoreProfessional: myExistingEval?.scoreProfessional ?? 3,
    scoreFit: myExistingEval?.scoreFit ?? 3,
  });
  const [recommendation, setRecommendation] = useState(myExistingEval?.recommendation ?? 'Shortlist');
  const [justification, setJustification] = useState(myExistingEval?.justification ?? '');
  const [savingEval, setSavingEval] = useState(false);
  const [requestingRefs, setRequestingRefs] = useState(false);

  useEffect(() => {
    setStatusVal(app.status);
    setHrNote(app.hrNote || '');
    setSelectedDocKey(docList[0]?.key || '');
  }, [app.refId, app.status, app.hrNote, docList]);

  useEffect(() => {
    if (tab !== 'documents' || !selectedDocKey) return;
    const doc = docList.find((d) => d.key === selectedDocKey);
    if (!doc) return;

    let active = true;
    let objectUrl: string | null = null;

    const loadPreview = async () => {
      setPreviewLoading(true);
      setPreviewError('');
      setPreviewUrl(null);
      try {
        const res = await fetch(
          `${RECRUITMENT_API_BASE}?download=1&inline=1&ref=${encodeURIComponent(app.refId)}&file=${encodeURIComponent(doc.storedName)}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!res.ok) {
          throw new Error('Could not load document preview from protected vault.');
        }
        const blob = await res.blob();
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setPreviewMime(blob.type || '');
        setPreviewUrl(objectUrl);
      } catch (err) {
        if (active) setPreviewError(err instanceof Error ? err.message : 'Preview unavailable.');
      } finally {
        if (active) setPreviewLoading(false);
      }
    };

    void loadPreview();
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [tab, selectedDocKey, app.refId, docList, token]);

  const liveWeightedScore = useMemo(() => {
    return (
      scores.scoreQualification * 0.3 +
      scores.scoreExperience * 0.25 +
      scores.scoreResearch * 0.2 +
      scores.scoreProfessional * 0.15 +
      scores.scoreFit * 0.1
    );
  }, [scores]);

  const handleSaveStatus = async () => {
    setSavingStatus(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          refId: app.refId,
          status: statusVal,
          hrNote,
          notifyApplicant,
          customMessage,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        onToast(json.error || 'Failed to update status.', 'error');
      } else {
        onToast(
          notifyApplicant
            ? `Updated to ${statusVal} and emailed applicant.`
            : `Application ${app.refId} updated to ${statusVal}.`
        );
        setNotifyApplicant(false);
        setCustomMessage('');
        await onRefresh();
      }
    } catch {
      onToast('Network error while saving status.', 'error');
    } finally {
      setSavingStatus(false);
    }
  };

  const handleSaveEvaluation = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingEval(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=evaluate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          refId: app.refId,
          ...scores,
          recommendation,
          justification,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        onToast(json.error || 'Could not record evaluation.', 'error');
      } else {
        onToast(`Rubric saved (${json.weightedTotal}/5.00 · Composite ${json.compositeScore}/5.00).`);
        await onRefresh();
      }
    } catch {
      onToast('Network error while saving evaluation.', 'error');
    } finally {
      setSavingEval(false);
    }
  };

  const handleDownloadFile = async (storedName: string, originalName: string) => {
    try {
      const res = await fetch(
        `${RECRUITMENT_API_BASE}?download=1&ref=${encodeURIComponent(app.refId)}&file=${encodeURIComponent(storedName)}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!res.ok) throw new Error('Download failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = originalName || storedName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      onToast('Failed to download document from vault.', 'error');
    }
  };

  const handleDownloadZip = async () => {
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?zip=1&ref=${encodeURIComponent(app.refId)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('ZIP export failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${app.refId}-dossier.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      onToast(`Downloaded complete dossier ZIP for ${app.refId}.`);
    } catch {
      onToast('Could not generate dossier ZIP archive.', 'error');
    }
  };

  const handleRequestReferees = async () => {
    setRequestingRefs(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=request_referees`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ refId: app.refId }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        onToast(json.error || 'Could not dispatch referee requests.', 'error');
      } else {
        onToast(`Dispatched ${json.attempted} referee link(s) (${json.delivered} delivered).`);
        await onRefresh();
      }
    } catch {
      onToast('Network error dispatching referee requests.', 'error');
    } finally {
      setRequestingRefs(false);
    }
  };

  const copyRefereeLink = (refToken: string) => {
    const link = `https://fuatech.truststack.ng/referee-submit?token=${refToken}`;
    void navigator.clipboard.writeText(link);
    onToast('Copied confidential referee link to clipboard.');
  };

  const displayName = blindMode ? `Candidate ${app.refId}` : app.fullName;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#062516]/55 backdrop-blur-xs">
      <div className="w-full max-w-4xl bg-[#f8fbf9] h-full shadow-2xl flex flex-col border-l border-[#c5d9cd] overflow-hidden">
        {/* Top Dossier Header */}
        <div className="bg-[#062516] text-white px-5 sm:px-6 py-4 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-white/10 text-[#e8b84b] border border-white/15">
                {app.refId}
              </span>
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${stageBadgeClass(app.status)}`}>
                {app.status}
              </span>
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${eligibilityBadgeClass(app.eligibilityStatus)}`}>
                {app.eligibilityStatus} ({app.eligibilityScore}%)
              </span>
              {blindMode && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 inline-flex items-center gap-1">
                  <EyeOff className="w-3 h-3" /> Blind Review
                </span>
              )}
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white mt-1.5 truncate">
              {displayName}
            </h2>
            <p className="text-xs text-[#b8d4c5] truncate">
              {app.position} ({app.scale}) · {app.category}
              {app.department ? ` · Dept. of ${app.department}` : ''}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              title="Download Complete Candidate ZIP"
              className="min-h-[38px] px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Archive className="w-3.5 h-3.5 text-[#e8b84b]" />
              <span className="hidden sm:inline">ZIP Dossier</span>
            </button>
            <button
              type="button"
              onClick={() => setShowOfficialPdf(true)}
              title="Preview & Print Official Application Form (PDF)"
              className="min-h-[38px] px-3 rounded-lg bg-[#C8962A] hover:bg-[#b58420] text-[#062516] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PDF Preview &amp; Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dossier"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dossier Navigation Tabs */}
        <div className="bg-white border-b border-[#d3e0d7] px-4 sm:px-6 flex items-center gap-1 overflow-x-auto shrink-0">
          {[
            { id: 'profile' as const, label: 'Profile & Eligibility', icon: <ClipboardCheck className="w-4 h-4" /> },
            { id: 'documents' as const, label: `Documents (${docList.length})`, icon: <FileText className="w-4 h-4" /> },
            { id: 'rubric' as const, label: `A&PC Scorecard (${app.evaluations.length})`, icon: <Award className="w-4 h-4" /> },
            {
              id: 'referees' as const,
              label: `Referees (${app.referees.filter((r) => r.status === 'Submitted').length}/${app.referees.length})`,
              icon: <Users className="w-4 h-4" />,
            },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[46px] px-3.5 text-xs font-bold inline-flex items-center gap-1.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                tab === t.id
                  ? 'border-[#004d2b] text-[#004d2b]'
                  : 'border-transparent text-[#47594e] hover:text-[#004d2b]'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* Dossier Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {tab === 'profile' && (
            <>
              {/* Automated NUC / CONUASS / CONTISS Eligibility Breakdown */}
              <div className="bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[#004d2b]">
                      Automated NUC &amp; Cadre Eligibility Screening
                    </h3>
                    <p className="text-xs text-[#47594e]">
                      Evaluated against FUATech official qualification, experience, and regulatory body criteria.
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold tabular-nums text-[#004d2b]">{app.eligibilityScore}%</div>
                    <div className="text-[11px] font-semibold text-[#47594e]">{app.eligibilityStatus}</div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {app.eligibilityChecks.map((chk, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                        chk.passed
                          ? 'bg-emerald-50/70 border-emerald-200'
                          : 'bg-rose-50/70 border-rose-200'
                      }`}
                    >
                      {chk.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#102419]">{chk.label}</div>
                        <div className="text-xs text-[#47594e]">{chk.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Candidate Bio-Data & Qualifications */}
              <div className="bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-4">
                <h3 className="font-editorial text-lg font-semibold text-[#004d2b]">
                  Candidate Bio-Data &amp; Academic Credentials
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6]">
                    <span className="text-[#47594e] block">Email Address</span>
                    <strong className="text-[#102419] break-all">{blindMode ? 'Hidden in Blind Review' : app.email}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6]">
                    <span className="text-[#47594e] block">Phone Number</span>
                    <strong className="text-[#102419]">{blindMode ? 'Hidden in Blind Review' : app.phone}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6]">
                    <span className="text-[#47594e] block">State of Origin / LGA</span>
                    <strong className="text-[#102419]">
                      {blindMode ? 'Hidden in Blind Review' : `${app.stateOfOrigin || '—'} · ${app.lga || '—'} (${app.geoZone})`}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6]">
                    <span className="text-[#47594e] block">Highest Qualification</span>
                    <strong className="text-[#102419]">
                      {app.highestQualification || '—'} {app.gradeClass ? `(${app.gradeClass})` : ''}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6]">
                    <span className="text-[#47594e] block">Cognate Experience</span>
                    <strong className="text-[#102419]">{app.yearsExperience || '0'} year(s)</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6]">
                    <span className="text-[#47594e] block">Professional Registration</span>
                    <strong className="text-[#102419]">{app.professionalBody || 'None specified'}</strong>
                  </div>
                </div>
                {app.globalVisibility && (
                  <div className="p-3 rounded-xl bg-[#faf6ea] border border-[#e8d9b0] text-xs">
                    <span className="text-[#6d5418] font-bold block mb-0.5">Scholarly Visibility / ORCID / Google Scholar</span>
                    <span className="text-[#102419] break-all">{app.globalVisibility}</span>
                  </div>
                )}
              </div>

              {/* Stage Decision & Applicant Notification */}
              <div className="bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-4">
                <h3 className="font-editorial text-lg font-semibold text-[#004d2b]">
                  Pipeline Stage &amp; Registrar Decision
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#004d2b] block">Application Stage</label>
                    <select
                      value={statusVal}
                      onChange={(e) => setStatusVal(e.target.value)}
                      className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#c5d9cd] text-sm font-semibold text-[#102419]"
                    >
                      {RECRUITMENT_STAGES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#004d2b] block">Last Updated</label>
                    <div className="min-h-[42px] px-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6] text-xs text-[#47594e] flex items-center">
                      {formatDateTime(app.updatedAt)} {app.updatedBy ? `by ${app.updatedBy}` : ''}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#004d2b] block">Internal HR / Registrar Note</label>
                  <textarea
                    rows={3}
                    value={hrNote}
                    onChange={(e) => setHrNote(e.target.value)}
                    placeholder="Record committee remarks, interview date, or verification notes..."
                    className="w-full p-3 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs font-semibold text-[#102419] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyApplicant}
                    onChange={(e) => setNotifyApplicant(e.target.checked)}
                    className="w-4 h-4 accent-[#004d2b]"
                  />
                  <span>Email candidate automatically about this status update</span>
                </label>

                {notifyApplicant && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#004d2b] block">Optional Message to Candidate</label>
                    <textarea
                      rows={2}
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      placeholder="e.g. You are invited to appear before the A&PC panel on..."
                      className="w-full p-3 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                    />
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={savingStatus}
                    onClick={() => void handleSaveStatus()}
                    className="min-h-[42px] px-5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {savingStatus ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4 text-[#e8b84b]" />}
                    Save Decision
                  </button>
                </div>
              </div>
            </>
          )}

          {tab === 'documents' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {docList.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => setSelectedDocKey(d.key)}
                    className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border cursor-pointer ${
                      selectedDocKey === d.key
                        ? 'bg-[#004d2b] text-white border-[#004d2b]'
                        : 'bg-white text-[#004d2b] border-[#c5d9cd] hover:bg-[#e8f5ee]'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {d.label}
                  </button>
                ))}
              </div>

              {(() => {
                const activeDoc = docList.find((d) => d.key === selectedDocKey);
                if (!activeDoc) {
                  return (
                    <div className="bg-white rounded-2xl border border-[#d3e0d7] p-8 text-center text-sm text-[#47594e]">
                      No uploaded documents available for this candidate.
                    </div>
                  );
                }
                return (
                  <div className="bg-white rounded-2xl border border-[#d3e0d7] overflow-hidden">
                    <div className="px-4 py-3 bg-[#f5f8f6] border-b border-[#d3e0d7] flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#004d2b] truncate">{activeDoc.originalName}</div>
                        {activeDoc.sha256 && (
                          <div className="text-[10px] font-mono text-[#47594e] truncate">
                            SHA-256: {activeDoc.sha256.slice(0, 24)}…
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDownloadFile(activeDoc.storedName, activeDoc.originalName)}
                        className="min-h-[36px] px-3.5 rounded-lg bg-[#004d2b] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-[#e8b84b]" />
                        Download Original
                      </button>
                    </div>

                    <div className="h-[520px] bg-[#edf2ef] flex items-center justify-center">
                      {previewLoading ? (
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#004d2b]">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Loading encrypted vault preview...
                        </div>
                      ) : previewError ? (
                        <div className="p-6 text-center text-xs text-rose-700">{previewError}</div>
                      ) : previewUrl && previewMime.includes('pdf') ? (
                        <iframe src={previewUrl} title={activeDoc.originalName} className="w-full h-full border-0" />
                      ) : previewUrl && previewMime.startsWith('image/') ? (
                        <img src={previewUrl} alt={activeDoc.originalName} className="max-h-full max-w-full object-contain p-3" />
                      ) : (
                        <div className="p-6 text-center space-y-2">
                          <FileText className="w-10 h-10 text-[#004d2b] mx-auto" />
                          <p className="text-xs text-[#47594e]">
                            Word documents (.doc/.docx) cannot be previewed inline in the browser.
                          </p>
                          <button
                            type="button"
                            onClick={() => void handleDownloadFile(activeDoc.storedName, activeDoc.originalName)}
                            className="min-h-[38px] px-4 rounded-lg bg-[#004d2b] text-white text-xs font-bold cursor-pointer"
                          >
                            Download {activeDoc.originalName}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {tab === 'rubric' && (
            <div className="space-y-5">
              {/* Composite Banner */}
              <div className="bg-[#062516] text-white rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#b8d4c5]">A&amp;PC Composite Panel Score</div>
                  <div className="font-editorial text-3xl font-bold text-[#e8b84b] tabular-nums">
                    {app.compositeScore !== null ? `${app.compositeScore.toFixed(2)} / 5.00` : 'Awaiting Panelist Scores'}
                  </div>
                </div>
                <div className="text-xs text-[#b8d4c5]">
                  {app.evaluations.length} panelist evaluation(s) recorded
                </div>
              </div>

              {/* Panelist Scorecard Form */}
              <form onSubmit={handleSaveEvaluation} className="bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[#004d2b]">
                      Your Structured A&amp;PC Evaluation
                    </h3>
                    <p className="text-xs text-[#47594e]">
                      Scoring as <strong>{actor.name}</strong> ({actor.role}). Ratings of 1 or 5 require a brief written justification.
                    </p>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-[#faf6ea] border border-[#e8d9b0] text-xs font-bold text-[#004d2b] tabular-nums">
                    Weighted Total: {liveWeightedScore.toFixed(2)} / 5.00
                  </div>
                </div>

                <div className="space-y-3">
                  {RUBRIC_CRITERIA.map((crit) => (
                    <div key={crit.key} className="p-3.5 rounded-xl bg-[#f5f8f6] border border-[#e3ece6] space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#102419]">
                          {crit.label} <span className="text-[#47594e] font-normal">({crit.weight}%)</span>
                        </span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setScores((prev) => ({ ...prev, [crit.key]: n }))}
                              className={`w-8 h-8 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                                scores[crit.key] === n
                                  ? 'bg-[#004d2b] text-[#e8b84b]'
                                  : 'bg-white border border-[#c5d9cd] text-[#47594e] hover:bg-[#e8f5ee]'
                              }`}
                            >
                              {n}
                            </button>
                          ))}
                        </div>
                      </div>
                      <p className="text-[11px] text-[#47594e]">{crit.hint}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#004d2b] block">Panelist Recommendation</label>
                    <select
                      value={recommendation}
                      onChange={(e) => setRecommendation(e.target.value)}
                      className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                    >
                      <option value="Strongly Recommend">Strongly Recommend</option>
                      <option value="Shortlist">Shortlist for Interview</option>
                      <option value="Consider">Consider / Reserve</option>
                      <option value="Do Not Shortlist">Do Not Shortlist</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#004d2b] block">Evaluation Justification &amp; Remarks</label>
                  <textarea
                    rows={3}
                    value={justification}
                    onChange={(e) => setJustification(e.target.value)}
                    placeholder="Document evidence from CV, publications, or credentials supporting your score..."
                    className="w-full p-3 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingEval}
                    className="min-h-[42px] px-5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {savingEval ? <Loader2 className="w-4 h-4 animate-spin" /> : <Star className="w-4 h-4 text-[#e8b84b]" />}
                    Record A&amp;PC Scorecard
                  </button>
                </div>
              </form>

              {/* All Panelists' Evaluations */}
              {app.evaluations.length > 0 && (
                <div className="bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-3">
                  <h4 className="text-xs font-bold text-[#004d2b]">Recorded Committee Evaluations</h4>
                  <div className="space-y-2.5">
                    {app.evaluations.map((ev) => (
                      <div key={ev.id} className="p-3.5 rounded-xl bg-[#f5f8f6] border border-[#e3ece6] text-xs space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-[#004d2b]">
                            {ev.evaluatorName} <span className="font-normal text-[#47594e]">({ev.evaluatorRole})</span>
                          </span>
                          <span className="font-bold text-[#004d2b] tabular-nums">
                            {ev.weightedTotal.toFixed(2)} / 5.00 · {ev.recommendation}
                          </span>
                        </div>
                        {ev.justification && <p className="text-[#102419]">{ev.justification}</p>}
                        <div className="text-[11px] text-[#47594e]">
                          Qual: {ev.scoreQualification} · Exp: {ev.scoreExperience} · Output: {ev.scoreResearch} · Reg: {ev.scoreProfessional} · Fit: {ev.scoreFit} · {formatDateTime(ev.updatedAt)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'referees' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-[#d3e0d7] p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-editorial text-lg font-semibold text-[#004d2b]">
                    Confidential Referee Verification
                  </h3>
                  <p className="text-xs text-[#47594e]">
                    Dispatch secure single-use submission links to all pending referees or copy a link directly.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={requestingRefs}
                  onClick={() => void handleRequestReferees()}
                  className="min-h-[40px] px-4 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {requestingRefs ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5 text-[#e8b84b]" />}
                  Email Pending Referees
                </button>
              </div>

              <div className="space-y-3">
                {app.referees.map((rf, idx) => (
                  <div key={rf.id ?? idx} className="bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#004d2b]">{rf.name}</span>
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                              rf.status === 'Submitted'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-amber-50 text-amber-900 border-amber-200'
                            }`}
                          >
                            {rf.status || 'Pending'}
                          </span>
                        </div>
                        <div className="text-xs text-[#47594e] mt-0.5">{rf.titleOrg}</div>
                        <div className="text-xs text-[#006B3C] mt-0.5 flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Mail className="w-3 h-3" /> {rf.email}
                          </span>
                          <span>{rf.phone}</span>
                        </div>
                      </div>

                      {rf.token && rf.status !== 'Submitted' && (
                        <button
                          type="button"
                          onClick={() => copyRefereeLink(rf.token!)}
                          className="min-h-[34px] px-3 rounded-lg bg-[#e8f5ee] hover:bg-[#d4ebde] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          Copy Referee Link
                        </button>
                      )}
                    </div>

                    {rf.status === 'Submitted' && (
                      <div className="p-3.5 rounded-xl bg-[#f5f8f6] border border-[#d3e0d7] text-xs space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-[#004d2b] inline-flex items-center gap-1">
                            <UserCheck className="w-3.5 h-3.5" /> {rf.recommendation} ({rf.rating}/5)
                          </span>
                          <span className="text-[#47594e]">Submitted {formatDateTime(rf.submittedAt)}</span>
                        </div>
                        <div className="text-[#47594e]">Relationship: {rf.relationship}</div>
                        <p className="text-[#102419] whitespace-pre-wrap">{rf.comments}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {showOfficialPdf && (
        <PrintableApplicationModal
          data={printableDossierData}
          mode="university"
          blindMode={blindMode}
          onClose={() => setShowOfficialPdf(false)}
        />
      )}
    </div>
  );
};
