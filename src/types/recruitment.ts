import { IS_PORTAL_APP, MAIN_SITE_ORIGIN } from '../config/siteConfig';

export const RECRUITMENT_STAGES = [
  'Received',
  'Screened',
  'Under Review',
  'Shortlisted',
  'Interview Invited',
  'Recommended',
  'Not Shortlisted',
] as const;

export type RecruitmentStage = (typeof RECRUITMENT_STAGES)[number];

export interface RecruitmentActor {
  email: string;
  name: string;
  role: string;
  scopeCadre: string;
  scopeDepartment: string;
  blindReviewEnforced: boolean;
}

export interface RecruitmentSession {
  token: string;
  user: RecruitmentActor;
}

export interface EligibilityCheckItem {
  label: string;
  passed: boolean;
  detail: string;
}

export interface VaultDocument {
  storedName: string;
  originalName: string;
  size?: number;
  sha256?: string;
}

export interface RefereeRecord {
  id?: number;
  slotIndex?: number;
  name: string;
  titleOrg: string;
  email: string;
  phone: string;
  token?: string;
  status?: 'Pending' | 'Submitted' | string;
  requestedAt?: string | null;
  submittedAt?: string | null;
  relationship?: string;
  recommendation?: string;
  rating?: number | null;
  comments?: string;
  letterStoredName?: string;
  letterOriginalName?: string;
}

export interface EvaluationRecord {
  id: number;
  evaluatorEmail: string;
  evaluatorName: string;
  evaluatorRole: string;
  scoreQualification: number;
  scoreExperience: number;
  scoreResearch: number;
  scoreProfessional: number;
  scoreFit: number;
  weightedTotal: number;
  recommendation: string;
  justification: string;
  updatedAt: string;
}

export interface RecruitmentApplication {
  refId: string;
  submittedAt: string;
  updatedAt: string;
  status: string;
  category: string;
  position: string;
  scale: string;
  department: string;
  fullName: string;
  email: string;
  phone: string;
  stateOfOrigin: string;
  lga: string;
  geoZone: string;
  highestQualification: string;
  gradeClass: string;
  yearsExperience: string;
  professionalBody: string;
  globalVisibility: string;
  documents: {
    applicationLetter?: VaultDocument | null;
    cv?: VaultDocument | null;
    supportingDocs?: VaultDocument | null;
  };
  eligibilityStatus: 'Meets Criteria' | 'Needs Review' | 'Below Minimum' | string;
  eligibilityScore: number;
  eligibilityChecks: EligibilityCheckItem[];
  compositeScore: number | null;
  hrNote: string;
  updatedBy: string;
  referees: RefereeRecord[];
  evaluations: EvaluationRecord[];
}

export interface RecruitmentAnalytics {
  total: number;
  byStatus: Record<string, number>;
  byCategory: Record<string, number>;
  byEligibility: Record<string, number>;
  byZone: Record<string, number>;
  byState: Record<string, number>;
  byDepartment: Record<string, number>;
  refereesTotal: number;
  refereesSubmitted: number;
}

export interface AuditLogEntry {
  id: number;
  app_ref_id: string;
  actor_email: string;
  actor_name: string;
  actor_role: string;
  action: string;
  details: string;
  created_at: string;
}

export interface EmailLogEntry {
  id: number;
  app_ref_id: string;
  recipient: string;
  subject: string;
  transport: string;
  status: string;
  error_message: string;
  created_at: string;
}

export interface SmtpConfig {
  enabled: boolean;
  host: string;
  port: number;
  encryption: 'ssl' | 'tls' | 'none';
  username: string;
  password: string;
  hasPassword?: boolean;
  fromEmail: string;
  fromName: string;
  replyTo: string;
  registryInbox: string;
  ccInbox: string;
  fallbackToPhpMail: boolean;
}

export interface HrUserRecord {
  id: number;
  email: string;
  name: string;
  role: string;
  scope_cadre: string;
  scope_department: string;
  blind_review_enforced: number;
  status: string;
  created_at: string;
}

export const RECRUITMENT_API_BASE = IS_PORTAL_APP
  ? `${MAIN_SITE_ORIGIN}/api/recruitment.php`
  : '/api/recruitment.php';

export function stageBadgeClass(status: string): string {
  switch (status) {
    case 'Shortlisted':
      return 'bg-emerald-100 text-emerald-900 border-emerald-300';
    case 'Interview Invited':
      return 'bg-amber-100 text-amber-950 border-amber-300';
    case 'Recommended':
      return 'bg-[#004d2b] text-[#f5d78e] border-[#004d2b]';
    case 'Under Review':
    case 'Screened':
      return 'bg-sky-100 text-sky-900 border-sky-300';
    case 'Not Shortlisted':
      return 'bg-rose-100 text-rose-900 border-rose-300';
    default:
      return 'bg-slate-100 text-slate-800 border-slate-300';
  }
}

export function eligibilityBadgeClass(elig: string): string {
  if (elig === 'Meets Criteria') return 'bg-emerald-50 text-emerald-800 border-emerald-200';
  if (elig === 'Needs Review') return 'bg-amber-50 text-amber-900 border-amber-200';
  return 'bg-rose-50 text-rose-800 border-rose-200';
}

export function formatShortDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-NG', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-NG', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function exportApplicationsCsv(apps: RecruitmentApplication[], blindMode: boolean): void {
  const headers = [
    'Ref ID',
    'Submitted',
    'Status',
    'Auto Eligibility',
    'Eligibility Score',
    'A&PC Composite (/5)',
    'Cadre',
    'Position',
    'Scale',
    'Department',
    'Applicant Name',
    'Email',
    'Phone',
    'State of Origin',
    'LGA',
    'Geopolitical Zone',
    'Qualification',
    'Grade Class',
    'Years Experience',
    'Professional Body',
    'Referees Submitted',
    'HR Note',
  ];

  const rows = apps.map((a) => {
    const submittedRefs = a.referees.filter((r) => r.status === 'Submitted').length;
    return [
      a.refId,
      formatDateTime(a.submittedAt),
      a.status,
      a.eligibilityStatus,
      `${a.eligibilityScore}%`,
      a.compositeScore !== null ? a.compositeScore.toFixed(2) : '',
      a.category,
      a.position,
      a.scale,
      a.department,
      blindMode ? `Candidate ${a.refId}` : a.fullName,
      blindMode ? '[REDACTED]' : a.email,
      blindMode ? '[REDACTED]' : a.phone,
      blindMode ? '[REDACTED]' : a.stateOfOrigin,
      blindMode ? '[REDACTED]' : a.lga,
      blindMode ? '[REDACTED]' : a.geoZone,
      a.highestQualification,
      a.gradeClass,
      a.yearsExperience,
      a.professionalBody,
      `${submittedRefs}/${a.referees.length}`,
      a.hrNote,
    ];
  });

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\r\n');

  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `fuatech-apc-shortlist-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function openPrintableApcSheet(apps: RecruitmentApplication[], title: string, blindMode: boolean): void {
  const win = window.open('', '_blank', 'width=1024,height=800');
  if (!win) return;

  const rowsHtml = apps
    .map(
      (a, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${a.refId}</strong><br/><span class="muted">${formatShortDate(a.submittedAt)}</span></td>
        <td><strong>${blindMode ? `Candidate ${a.refId}` : escapeHtml(a.fullName)}</strong><br/>
          <span class="muted">${blindMode ? 'Identity masked (Blind Review)' : `${escapeHtml(a.email)} · ${escapeHtml(a.phone)}`}</span></td>
        <td><strong>${escapeHtml(a.position)}</strong> (${escapeHtml(a.scale)})<br/>
          <span class="muted">${escapeHtml(a.category)}${a.department ? ` · ${escapeHtml(a.department)}` : ''}</span></td>
        <td>${escapeHtml(a.highestQualification)} ${a.gradeClass ? `(${escapeHtml(a.gradeClass)})` : ''}<br/>
          <span class="muted">${escapeHtml(a.yearsExperience)} yr(s) exp${a.professionalBody ? ` · ${escapeHtml(a.professionalBody)}` : ''}</span></td>
        <td>${blindMode ? '—' : `${escapeHtml(a.stateOfOrigin)}<br/><span class="muted">${escapeHtml(a.geoZone)}</span>`}</td>
        <td><strong>${escapeHtml(a.eligibilityStatus)}</strong> (${a.eligibilityScore}%)<br/>
          <span class="muted">A&amp;PC: ${a.compositeScore !== null ? `${a.compositeScore.toFixed(2)}/5.00` : 'Pending'}</span></td>
        <td><strong>${escapeHtml(a.status)}</strong></td>
      </tr>`
    )
    .join('');

  win.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)} — FUATech Office of the Registrar</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color: #102419; font-size: 11px; margin: 0; }
    .hdr { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #004d2b; padding-bottom: 10px; margin-bottom: 14px; }
    .hdr h1 { margin: 0; font-size: 16px; color: #004d2b; }
    .hdr p { margin: 2px 0 0; color: #47594e; font-size: 11px; }
    table { width: 100%; border-collapse: collapse; }
    th { background: #004d2b; color: #ffffff; text-align: left; padding: 6px 7px; font-size: 10px; }
    td { border-bottom: 1px solid #d3e0d7; padding: 6px 7px; vertical-align: top; }
    tr:nth-child(even) td { background: #f7faf8; }
    .muted { color: #54685d; font-size: 10px; }
    .ftr { margin-top: 16px; display: flex; justify-content: space-between; font-size: 10px; color: #47594e; border-top: 1px solid #d3e0d7; padding-top: 8px; }
  </style>
</head>
<body>
  <div class="hdr">
    <div>
      <h1>Federal University of Agriculture and Technology (FUATech), Obio Akpa</h1>
      <p>Office of the Registrar · Appointments &amp; Promotions Committee (A&amp;PC) — ${escapeHtml(title)}</p>
    </div>
    <div style="text-align:right">
      <strong>Total Candidates: ${apps.length}</strong><br/>
      <span class="muted">Generated ${new Date().toLocaleString('en-NG')}</span>
    </div>
  </div>
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Reference</th>
        <th>Candidate</th>
        <th>Position &amp; Cadre</th>
        <th>Qualification &amp; Experience</th>
        <th>Origin / Zone</th>
        <th>Screening &amp; Rubric</th>
        <th>Stage</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <div class="ftr">
    <span>CONFIDENTIAL — FOR OFFICIAL A&amp;PC / GOVERNING COUNCIL USE ONLY</span>
    <span>Registrar Signature: ____________________________   Date: ______________</span>
  </div>
  <script>window.onload = function(){ window.print(); };</script>
</body>
</html>`);
  win.document.close();
}

function escapeHtml(str: string): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
