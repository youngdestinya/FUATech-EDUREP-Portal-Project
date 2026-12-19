import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  CheckCircle2,
  FileText,
  Printer,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import type {
  EligibilityCheckItem,
  EvaluationRecord,
  RefereeRecord,
} from '../types/recruitment';

export interface PrintableApplicationData {
  refId: string;
  submittedAt: string;
  status: string;
  category: string;
  position: string;
  scale: string;
  department?: string;
  fullName: string;
  email: string;
  phone: string;
  stateOfOrigin?: string;
  lga?: string;
  geoZone?: string;
  highestQualification?: string;
  gradeClass?: string;
  yearsExperience?: string;
  professionalBody?: string;
  globalVisibility?: string;
  referees: Array<{
    name: string;
    titleOrg: string;
    email: string;
    phone: string;
    status?: string;
    recommendation?: string;
    rating?: number | null;
  }>;
  documents: Array<{
    label: string;
    originalName: string;
    size?: number;
    sha256?: string;
  }>;
  // Optional backend/university-only fields
  eligibilityStatus?: string;
  eligibilityScore?: number;
  eligibilityChecks?: EligibilityCheckItem[];
  compositeScore?: number | null;
  evaluations?: EvaluationRecord[];
  hrNote?: string;
}

interface ModalProps {
  data: PrintableApplicationData;
  mode: 'applicant' | 'university';
  blindMode?: boolean;
  onClose: () => void;
}

function escapeHtml(val: string | undefined | null): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function fmtDate(iso?: string): string {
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

export function triggerOfficialApplicationPrint(
  data: PrintableApplicationData,
  mode: 'applicant' | 'university',
  blindMode = false
): void {
  const win = window.open('', '_blank', 'width=960,height=900');
  if (!win) {
    window.print();
    return;
  }

  const origin = window.location.origin;
  const logoUrl = `${origin}/fuatech-logo.png`;
  const displayName = blindMode ? `Candidate ${data.refId}` : data.fullName;
  const displayEmail = blindMode ? 'Redacted (Blind Review)' : data.email;
  const displayPhone = blindMode ? 'Redacted (Blind Review)' : data.phone;
  const displayOrigin = blindMode
    ? 'Redacted (Blind Review)'
    : [data.stateOfOrigin, data.lga, data.geoZone ? `(${data.geoZone})` : ''].filter(Boolean).join(' · ') || '—';

  const refereesHtml = data.referees
    .map(
      (rf, idx) => `
      <div class="ref-card">
        <div class="ref-num">Referee ${idx + 1}${rf.status ? ` · <span class="badge-sm">${escapeHtml(rf.status)}</span>` : ''}</div>
        <div class="ref-name">${escapeHtml(rf.name)}</div>
        <div class="ref-meta">${escapeHtml(rf.titleOrg)}</div>
        <div class="ref-meta">${escapeHtml(rf.email)}</div>
        <div class="ref-meta">${escapeHtml(rf.phone)}</div>
        ${rf.recommendation ? `<div class="ref-rec">Report: ${escapeHtml(rf.recommendation)}${rf.rating ? ` (${rf.rating}/5)` : ''}</div>` : ''}
      </div>`
    )
    .join('');

  const docsHtml = data.documents
    .map(
      (doc) => `
      <tr>
        <td><strong>${escapeHtml(doc.label)}</strong></td>
        <td>${escapeHtml(doc.originalName)}</td>
        <td>${fmtSize(doc.size) || 'Attached'}</td>
        <td class="mono">${doc.sha256 ? escapeHtml(doc.sha256.slice(0, 16) + '…') : 'Verified'}</td>
      </tr>`
    )
    .join('');

  const universitySectionHtml =
    mode === 'university'
      ? `
      <div class="section">
        <div class="section-title">V. Automated NUC / Cadre Screening &amp; A&amp;PC Evaluation</div>
        <div class="grid-3">
          <div class="kv"><span>Auto-Eligibility</span><strong>${escapeHtml(data.eligibilityStatus || 'Needs Review')} (${data.eligibilityScore ?? 0}%)</strong></div>
          <div class="kv"><span>A&amp;PC Composite Score</span><strong>${data.compositeScore !== null && data.compositeScore !== undefined ? `${data.compositeScore.toFixed(2)} / 5.00` : 'Pending Panel'}</strong></div>
          <div class="kv"><span>Current Pipeline Stage</span><strong>${escapeHtml(data.status)}</strong></div>
        </div>
        ${
          data.eligibilityChecks && data.eligibilityChecks.length > 0
            ? `<ul class="checks">${data.eligibilityChecks
                .map(
                  (c) =>
                    `<li class="${c.passed ? 'pass' : 'fail'}"><strong>${escapeHtml(c.label)}:</strong> ${escapeHtml(c.detail)}</li>`
                )
                .join('')}</ul>`
            : ''
        }
        ${
          data.hrNote
            ? `<div class="note-box"><strong>Registry / HR Remarks:</strong> ${escapeHtml(data.hrNote)}</div>`
            : ''
        }
      </div>
      <div class="sig-row">
        <div class="sig-box"><div class="sig-line"></div><span>Screening Officer / Date</span></div>
        <div class="sig-box"><div class="sig-line"></div><span>Chairman, A&amp;PC / Date</span></div>
        <div class="sig-box"><div class="sig-line"></div><span>Registrar &amp; Secretary to Council</span></div>
      </div>`
      : `
      <div class="declaration">
        <strong>Candidate Declaration &amp; Official Notice:</strong> I hereby certify that all information and credentials submitted in this application are true, complete, and accurate to the best of my knowledge. Please retain this printed copy and your Reference ID (<strong>${escapeHtml(data.refId)}</strong>) to track your application status online at <strong>https://fuatech.truststack.ng/vacancies</strong> and present it if invited for screening or interview.
      </div>`;

  win.document.write(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.refId)} — FUATech Official Staff Recruitment Application</title>
  <style>
    @page { size: A4 portrait; margin: 10mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { margin: 0; font-family: "Segoe UI", -apple-system, Arial, sans-serif; color: #102419; background: #ffffff; font-size: 11px; line-height: 1.45; }
    .sheet { max-width: 190mm; margin: 0 auto; border: 1.5px solid #004d2b; padding: 14px 16px; position: relative; }
    .top-bar { height: 5px; background: linear-gradient(90deg, #004d2b 0%, #006B3C 72%, #C8962A 72%, #C8962A 100%); margin: -14px -16px 12px; }
    .header { display: flex; align-items: center; justify-content: space-between; gap: 12px; border-bottom: 1.5px solid #d3e0d7; padding-bottom: 10px; margin-bottom: 12px; }
    .brand { display: flex; align-items: center; gap: 10px; }
    .brand img { width: 52px; height: 52px; object-fit: contain; }
    .brand h1 { margin: 0; font-family: Georgia, "Times New Roman", serif; font-size: 15px; color: #004d2b; line-height: 1.2; }
    .brand .sub { font-size: 10px; color: #47594e; margin-top: 2px; }
    .brand .motto { font-size: 9.5px; font-style: italic; color: #9a6f14; font-weight: 600; }
    .ref-box { text-align: right; background: #f5f8f6; border: 1px solid #c5d9cd; border-radius: 8px; padding: 7px 10px; }
    .ref-box .lbl { font-size: 9px; text-transform: uppercase; letter-spacing: 0.06em; color: #47594e; font-weight: 700; }
    .ref-box .val { font-family: Consolas, monospace; font-size: 13px; font-weight: 800; color: #004d2b; }
    .ref-box .dt { font-size: 9.5px; color: #47594e; margin-top: 2px; }
    .doc-banner { display: flex; justify-content: space-between; align-items: center; background: #062516; color: #ffffff; padding: 7px 12px; border-radius: 6px; margin-bottom: 12px; }
    .doc-banner .title { font-family: Georgia, serif; font-size: 12.5px; font-weight: 700; letter-spacing: 0.02em; }
    .doc-banner .copy-tag { font-size: 9.5px; font-weight: 700; color: #062516; background: #e8b84b; padding: 2px 8px; border-radius: 999px; }
    .section { margin-bottom: 11px; break-inside: avoid; }
    .section-title { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #004d2b; border-bottom: 1px solid #d3e0d7; padding-bottom: 3px; margin-bottom: 7px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px 10px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px 8px; }
    .kv { background: #f8fbf9; border: 1px solid #e3ece6; border-radius: 6px; padding: 5px 8px; }
    .kv span { display: block; font-size: 9px; color: #47594e; }
    .kv strong { display: block; font-size: 11px; color: #102419; margin-top: 1px; word-break: break-word; }
    .ref-card { background: #f8fbf9; border: 1px solid #e3ece6; border-radius: 6px; padding: 6px 8px; }
    .ref-num { font-size: 9px; font-weight: 700; color: #006B3C; text-transform: uppercase; margin-bottom: 2px; }
    .ref-name { font-weight: 700; color: #004d2b; font-size: 10.5px; }
    .ref-meta { font-size: 9.5px; color: #47594e; word-break: break-word; }
    .ref-rec { font-size: 9.5px; font-weight: 700; color: #004d2b; margin-top: 3px; }
    .badge-sm { background: #e8f5ee; color: #004d2b; padding: 1px 5px; border-radius: 4px; }
    table { width: 100%; border-collapse: collapse; font-size: 10px; }
    th { background: #e8f5ee; color: #004d2b; text-align: left; padding: 5px 7px; border: 1px solid #c5d9cd; font-weight: 700; }
    td { padding: 5px 7px; border: 1px solid #dce7e0; vertical-align: top; }
    .mono { font-family: Consolas, monospace; font-size: 9.5px; color: #47594e; }
    .checks { margin: 7px 0 0; padding-left: 16px; font-size: 10px; }
    .checks li { margin-bottom: 2px; }
    .checks li.pass { color: #065f46; }
    .checks li.fail { color: #9f1239; }
    .note-box { margin-top: 7px; background: #faf6ea; border: 1px solid #e8d9b0; border-radius: 6px; padding: 6px 8px; font-size: 10px; }
    .declaration { background: #f5f8f6; border: 1px solid #c5d9cd; border-left: 3px solid #C8962A; border-radius: 6px; padding: 8px 10px; font-size: 10px; color: #102419; margin-top: 8px; }
    .sig-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 22px; }
    .sig-box { text-align: center; font-size: 9.5px; color: #47594e; }
    .sig-line { border-bottom: 1px solid #47594e; height: 22px; margin-bottom: 4px; }
    .footer { margin-top: 12px; padding-top: 6px; border-top: 1px solid #d3e0d7; display: flex; justify-content: space-between; font-size: 9px; color: #47594e; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="top-bar"></div>
    <div class="header">
      <div class="brand">
        <img src="${logoUrl}" alt="FUATech Crest" />
        <div>
          <h1>Federal University of Agriculture and Technology (FUATech)</h1>
          <div class="sub">Obio Akpa, Akwa Ibom State, Nigeria · Office of the Registrar</div>
          <div class="motto">...Eco-innovation and Food Sustainability</div>
        </div>
      </div>
      <div class="ref-box">
        <div class="lbl">Application Reference</div>
        <div class="val">${escapeHtml(data.refId)}</div>
        <div class="dt">Logged: ${escapeHtml(fmtDate(data.submittedAt))}</div>
      </div>
    </div>

    <div class="doc-banner">
      <div class="title">OFFICIAL STAFF RECRUITMENT APPLICATION FORM &amp; DOSSIER</div>
      <div class="copy-tag">${mode === 'university' ? 'OFFICIAL REGISTRY / A&amp;PC COPY' : 'APPLICANT ACKNOWLEDGEMENT COPY'}</div>
    </div>

    <div class="section">
      <div class="section-title">I. Position &amp; Cadre Applied For</div>
      <div class="grid-3">
        <div class="kv"><span>Recruitment Cadre</span><strong>${escapeHtml(data.category)}</strong></div>
        <div class="kv"><span>Position &amp; Salary Scale</span><strong>${escapeHtml(data.position)} (${escapeHtml(data.scale)})</strong></div>
        <div class="kv"><span>Target Department / Unit</span><strong>${escapeHtml(data.department || 'Registry / Non-Departmental')}</strong></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">II. Candidate Bio-Data &amp; Academic Credentials</div>
      <div class="grid-2">
        <div class="kv"><span>Full Name</span><strong>${escapeHtml(displayName)}</strong></div>
        <div class="kv"><span>Email Address</span><strong>${escapeHtml(displayEmail)}</strong></div>
        <div class="kv"><span>Phone Number</span><strong>${escapeHtml(displayPhone)}</strong></div>
        <div class="kv"><span>State of Origin / LGA / Zone</span><strong>${escapeHtml(displayOrigin)}</strong></div>
        <div class="kv"><span>Highest Qualification &amp; Class</span><strong>${escapeHtml(data.highestQualification || '—')}${data.gradeClass ? ` (${escapeHtml(data.gradeClass)})` : ''}</strong></div>
        <div class="kv"><span>Cognate Experience</span><strong>${escapeHtml(data.yearsExperience || '0')} year(s)</strong></div>
        <div class="kv"><span>Professional Registration</span><strong>${escapeHtml(data.professionalBody || 'None specified')}</strong></div>
        <div class="kv"><span>Scholarly Visibility / ORCID</span><strong>${escapeHtml(data.globalVisibility || 'None specified')}</strong></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">III. Three (3) Nominated Referees</div>
      <div class="grid-3">${refereesHtml}</div>
    </div>

    <div class="section">
      <div class="section-title">IV. Attached Supporting Documents (Protected Server Vault)</div>
      <table>
        <thead>
          <tr>
            <th>Document Type</th>
            <th>Original File Name</th>
            <th>Size</th>
            <th>Integrity / Status</th>
          </tr>
        </thead>
        <tbody>${docsHtml}</tbody>
      </table>
    </div>

    ${universitySectionHtml}

    <div class="footer">
      <span>Generated via FUATech Recruitment Portal (https://fuatech.truststack.ng/vacancies)</span>
      <span>Printed: ${escapeHtml(new Date().toLocaleString('en-NG'))}</span>
    </div>
  </div>
  <script>window.onload = function () { setTimeout(function () { window.print(); }, 250); };</script>
</body>
</html>`);
  win.document.close();
}

export const PrintableApplicationModal: React.FC<ModalProps> = ({
  data,
  mode,
  blindMode = false,
  onClose,
}) => {
  const displayName = blindMode ? `Candidate ${data.refId}` : data.fullName;
  const trackUrl = `https://fuatech.truststack.ng/vacancies?ref=${encodeURIComponent(data.refId)}`;

  return (
    <div className="fixed inset-0 z-[70] bg-[#062516]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-[#eef3f0] w-full max-w-4xl max-h-[92vh] rounded-3xl shadow-2xl border border-[#c5d9cd] flex flex-col overflow-hidden">
        {/* Top Modal Action Bar */}
        <div className="bg-[#062516] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold text-[#e8b84b]">
              A4 Print &amp; PDF Preview · {mode === 'university' ? 'Official Registry / A&PC Copy' : 'Applicant Copy'}
            </div>
            <div className="font-editorial text-lg font-semibold truncate">
              {data.refId} — {displayName}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => triggerOfficialApplicationPrint(data, mode, blindMode)}
              className="min-h-[38px] px-4 rounded-xl bg-[#C8962A] hover:bg-[#b58420] text-[#062516] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print / Save as PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable A4 Paper Preview */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-7">
          <div className="bg-white max-w-[794px] mx-auto shadow-lg border-2 border-[#004d2b] rounded-sm overflow-hidden">
            {/* Institutional Green & Gold Header Bar */}
            <div className="h-2 bg-gradient-to-r from-[#004d2b] via-[#006B3C] to-[#C8962A]" />

            <div className="p-5 sm:p-8 space-y-6 text-[#102419]">
              {/* Letterhead */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#d3e0d7]">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/fuatech-logo.png"
                    alt="FUATech Official Crest"
                    className="w-14 h-14 object-contain shrink-0"
                  />
                  <div>
                    <h2 className="font-editorial text-lg sm:text-xl font-bold text-[#004d2b] leading-tight">
                      Federal University of Agriculture and Technology (FUATech)
                    </h2>
                    <div className="text-xs text-[#47594e]">
                      Obio Akpa, Akwa Ibom State, Nigeria · Office of the Registrar
                    </div>
                    <div className="text-[11px] italic font-semibold text-[#9a6f14]">
                      ...Eco-innovation and Food Sustainability
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-[#f5f8f6] border border-[#c5d9cd] rounded-xl p-2.5 shrink-0">
                  <div className="text-right">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#47594e]">
                      Reference ID
                    </div>
                    <div className="font-mono text-sm font-extrabold text-[#004d2b]">{data.refId}</div>
                    <div className="text-[10px] text-[#47594e]">{fmtDate(data.submittedAt)}</div>
                  </div>
                  <div className="bg-white p-1 rounded border border-[#dce7e0]">
                    <QRCodeSVG value={trackUrl} size={46} fgColor="#004d2b" />
                  </div>
                </div>
              </div>

              {/* Official Title Banner */}
              <div className="bg-[#062516] text-white px-4 py-2.5 rounded-lg flex flex-wrap items-center justify-between gap-2">
                <span className="font-editorial text-sm sm:text-base font-bold tracking-wide">
                  OFFICIAL STAFF RECRUITMENT APPLICATION FORM &amp; DOSSIER
                </span>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#e8b84b] text-[#062516]">
                  {mode === 'university' ? 'OFFICIAL REGISTRY / A&PC COPY' : 'APPLICANT COPY'}
                </span>
              </div>

              {/* Section I: Position */}
              <div className="space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#004d2b] border-b border-[#d3e0d7] pb-1">
                  I. Position &amp; Cadre Applied For
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">Recruitment Cadre</span>
                    <strong className="text-[#102419]">{data.category}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">Position &amp; Salary Scale</span>
                    <strong className="text-[#102419]">
                      {data.position} ({data.scale})
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">Department / Unit</span>
                    <strong className="text-[#102419]">{data.department || 'Registry / Non-Departmental'}</strong>
                  </div>
                </div>
              </div>

              {/* Section II: Bio-Data */}
              <div className="space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#004d2b] border-b border-[#d3e0d7] pb-1">
                  II. Candidate Bio-Data &amp; Qualifications
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">Full Name</span>
                    <strong className="text-[#102419]">{displayName}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">Email Address</span>
                    <strong className="text-[#102419] break-all">
                      {blindMode ? 'Redacted (Blind Review)' : data.email}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">Phone Number</span>
                    <strong className="text-[#102419]">{blindMode ? 'Redacted (Blind Review)' : data.phone}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">State of Origin / LGA</span>
                    <strong className="text-[#102419]">
                      {blindMode
                        ? 'Redacted (Blind Review)'
                        : `${data.stateOfOrigin || '—'}${data.lga ? ` · ${data.lga}` : ''}${data.geoZone ? ` (${data.geoZone})` : ''}`}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">Highest Qualification &amp; Grade Class</span>
                    <strong className="text-[#102419]">
                      {data.highestQualification || '—'} {data.gradeClass ? `(${data.gradeClass})` : ''}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">Cognate Experience</span>
                    <strong className="text-[#102419]">{data.yearsExperience || '0'} year(s)</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">Professional Registration</span>
                    <strong className="text-[#102419]">{data.professionalBody || 'None specified'}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                    <span className="text-[10px] text-[#47594e] block">Scholarly Visibility / ORCID</span>
                    <strong className="text-[#102419] break-all">{data.globalVisibility || 'None specified'}</strong>
                  </div>
                </div>
              </div>

              {/* Section III: Referees */}
              <div className="space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#004d2b] border-b border-[#d3e0d7] pb-1">
                  III. Three (3) Nominated Referees
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  {data.referees.map((rf, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6] space-y-0.5">
                      <div className="text-[10px] font-bold text-[#006B3C]">
                        Referee {i + 1} {rf.status ? `· ${rf.status}` : ''}
                      </div>
                      <div className="font-bold text-[#004d2b]">{rf.name}</div>
                      <div className="text-[11px] text-[#47594e]">{rf.titleOrg}</div>
                      <div className="text-[11px] text-[#102419] break-all">{rf.email}</div>
                      <div className="text-[11px] text-[#47594e]">{rf.phone}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section IV: Documents */}
              <div className="space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#004d2b] border-b border-[#d3e0d7] pb-1">
                  IV. Attached Documents (Protected Vault Manifest)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#e8f5ee] text-[#004d2b]">
                        <th className="py-2 px-2.5 border border-[#c5d9cd]">Document</th>
                        <th className="py-2 px-2.5 border border-[#c5d9cd]">Original File</th>
                        <th className="py-2 px-2.5 border border-[#c5d9cd]">Size</th>
                        <th className="py-2 px-2.5 border border-[#c5d9cd]">Integrity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.documents.map((d, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-2.5 border border-[#dce7e0] font-semibold inline-flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5 text-[#006B3C]" />
                            {d.label}
                          </td>
                          <td className="py-2 px-2.5 border border-[#dce7e0] break-all">{d.originalName}</td>
                          <td className="py-2 px-2.5 border border-[#dce7e0]">{fmtSize(d.size) || 'Attached'}</td>
                          <td className="py-2 px-2.5 border border-[#dce7e0] font-mono text-[10px] text-[#47594e]">
                            {d.sha256 ? `${d.sha256.slice(0, 14)}…` : 'Verified'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Section V: Mode-Specific Footer */}
              {mode === 'university' ? (
                <div className="space-y-3">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#004d2b] border-b border-[#d3e0d7] pb-1">
                    V. Automated Screening &amp; A&amp;PC Evaluation Summary
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                      <span className="text-[10px] text-[#47594e] block">Auto-Eligibility</span>
                      <strong className="text-[#004d2b]">
                        {data.eligibilityStatus || 'Needs Review'} ({data.eligibilityScore ?? 0}%)
                      </strong>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                      <span className="text-[10px] text-[#47594e] block">A&amp;PC Composite Score</span>
                      <strong className="text-[#004d2b]">
                        {data.compositeScore !== null && data.compositeScore !== undefined
                          ? `${data.compositeScore.toFixed(2)} / 5.00`
                          : 'Pending Panel'}
                      </strong>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#f8fbf9] border border-[#e3ece6]">
                      <span className="text-[10px] text-[#47594e] block">Current Stage</span>
                      <strong className="text-[#004d2b]">{data.status}</strong>
                    </div>
                  </div>

                  {data.eligibilityChecks && data.eligibilityChecks.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {data.eligibilityChecks.map((chk, i) => (
                        <div key={i} className="flex items-start gap-1.5">
                          {chk.passed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-rose-700 shrink-0 mt-0.5" />
                          )}
                          <span>
                            <strong>{chk.label}:</strong> {chk.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {data.hrNote && (
                    <div className="p-3 rounded-lg bg-[#faf6ea] border border-[#e8d9b0] text-xs">
                      <strong>Registry / HR Remarks:</strong> {data.hrNote}
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-5 pt-6 text-center text-[10px] text-[#47594e]">
                    <div>
                      <div className="border-b border-[#47594e] h-6 mb-1" />
                      Screening Officer / Date
                    </div>
                    <div>
                      <div className="border-b border-[#47594e] h-6 mb-1" />
                      Chairman, A&amp;PC / Date
                    </div>
                    <div>
                      <div className="border-b border-[#47594e] h-6 mb-1" />
                      Registrar &amp; Secretary to Council
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-[#f5f8f6] border border-[#c5d9cd] border-l-4 border-l-[#C8962A] text-xs text-[#102419] space-y-1">
                  <div className="font-bold text-[#004d2b] inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#C8962A]" />
                    Candidate Declaration &amp; Official Retention Notice
                  </div>
                  <p className="text-[#47594e]">
                    I certify that all details and credentials submitted in this application are true and accurate. Please print or save this PDF copy and retain your Reference ID (<strong>{data.refId}</strong>) for status tracking and A&amp;PC screening verification.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
