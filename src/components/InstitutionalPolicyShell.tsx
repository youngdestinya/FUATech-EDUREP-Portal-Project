import React, { useState } from 'react';
import { SiteLink as Link } from './SiteLink';
import { QRCodeSVG } from 'qrcode.react';
import {
  Printer,
  Copy,
  Check,
  Landmark,
  ArrowRight,
  ChevronRight,
  FileCheck2,
  Shield,
  Wifi,
  Laptop,
  Mail,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { OFFICIAL_MAIN_URL } from '../config/siteConfig';

export interface PolicyAnchor {
  href: string;
  label: string;
}

export interface PolicyMeta {
  policyRef: string;
  edition: string;
  authority: string;
  custodian: string;
  effectiveDate: string;
  reviewCycle: string;
  canonicalPath: string;
}

export interface InstitutionalPolicyShellProps {
  titleLeading: string;
  titleHighlight: string;
  titleTrailing?: string;
  badgeText: string;
  subtitle: string;
  meta: PolicyMeta;
  alignedWith: string[];
  anchors: PolicyAnchor[];
  mastheadGradient: string;
  HeaderIcon: LucideIcon;
  attestationThirdTitle?: string;
  attestationThirdSubtitle?: string;
  relatedLinks?: { label: string; to: string }[];
  children: React.ReactNode;
}

export const INSTITUTIONAL_POLICY_SUITE: {
  label: string;
  shortLabel: string;
  to: string;
  refCode: string;
  Icon: LucideIcon;
}[] = [
  {
    label: 'Network Use Policy',
    shortLabel: 'Network Use',
    to: '/network-use-policy',
    refCode: 'FUAT/SEN/POL/NET/2026/02',
    Icon: Wifi,
  },
  {
    label: 'Information Security Policy',
    shortLabel: 'Info Security',
    to: '/information-security-policy',
    refCode: 'FUAT/SEN/POL/ISP/2026/03',
    Icon: Shield,
  },
  {
    label: 'Computer Use Policy',
    shortLabel: 'Computer Use',
    to: '/computer-use-policy',
    refCode: 'FUAT/SEN/POL/CUP/2026/04',
    Icon: Laptop,
  },
  {
    label: 'University Email Use Policy',
    shortLabel: 'Email Use',
    to: '/email-use-policy',
    refCode: 'FUAT/SEN/POL/EML/2026/05',
    Icon: Mail,
  },
  {
    label: 'AI Use & Safety Policy',
    shortLabel: 'AI Use & Safety',
    to: '/ai-policy',
    refCode: 'FUAT/SEN/POL/AI/2026/01',
    Icon: Sparkles,
  },
];

export const InstitutionalPolicyShell: React.FC<InstitutionalPolicyShellProps> = ({
  titleLeading,
  titleHighlight,
  titleTrailing = '',
  badgeText,
  subtitle,
  meta,
  alignedWith,
  anchors,
  mastheadGradient,
  HeaderIcon,
  attestationThirdTitle = 'Directorate of ICT (DICT)',
  attestationThirdSubtitle = 'Policy Custodian & Technical Compliance',
  relatedLinks = [
    { label: 'DICT — ICT Directorate', to: '/dict' },
    { label: 'Transparency & FOI Hub', to: '/transparency' },
    { label: 'Complaints & SERVICOM', to: '/complaints' },
  ],
  children,
}) => {
  const [copied, setCopied] = useState(false);

  const canonicalUrl = `${OFFICIAL_MAIN_URL}${meta.canonicalPath}`;
  const fullTitle = `${titleLeading} ${titleHighlight}${titleTrailing ? ` ${titleTrailing}` : ''}`.trim();

  const handleCopyRef = () => {
    navigator.clipboard?.writeText(
      `FUATech ${fullTitle} (${meta.policyRef}) — ${canonicalUrl}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F2FAF6] via-[#FCFBF7] to-[#F4F7FB] pb-16 print:bg-white print:pb-0">
      {/* INTERACTIVE ACTION & SECTION NAVIGATION TOOLBAR (HIDDEN IN PDF PRINT) */}
      <div className="no-print sticky top-[72px] sm:top-[112px] z-30 bg-white/95 backdrop-blur-md border-b border-[#D5E3DB] shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
            {anchors.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-2.5 py-1 rounded-full bg-[#EFF7F2] hover:bg-[#006B3C] text-[#004d2b] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyRef}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#D4E2DA] bg-[#FAFDFB] hover:bg-[#EDF6F1] text-xs font-bold text-[#004d2b] cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied Citation</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#006B3C]" />
                  <span>Copy Citation</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#004d2b] via-[#006B3C] to-[#0f766e] hover:brightness-110 text-white text-xs font-extrabold shadow-md cursor-pointer transition-all"
            >
              <Printer className="w-4 h-4 text-[#fde68a]" />
              <span>Print / Save Official PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* PRINTABLE OFFICIAL POLICY DOCUMENT SHELL */}
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 print:max-w-full print:px-0 print:pt-0 space-y-6 print:space-y-4">
        {/* BREADCRUMB & POLICY SUITE SWITCHER (HIDDEN IN PRINT) */}
        <div className="no-print space-y-3">
          <nav
            aria-label="Policy Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#525e57]"
          >
            <Link to="/" className="hover:text-[#006B3C] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9ca8a0]" />
            <Link to="/about" className="hover:text-[#006B3C] transition-colors">
              Administration
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9ca8a0]" />
            <span className="text-[#004d2b]">Institutional Policies</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#9ca8a0]" />
            <span className="text-[#006B3C] font-bold">{fullTitle}</span>
          </nav>

          {/* Institutional Policies Quick Switcher */}
          <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-2xl bg-white border border-[#D5E3DB] shadow-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#004d2b]">
              <FileCheck2 className="w-3.5 h-3.5 text-[#C8962A]" />
              <span>Institutional Policies:</span>
            </span>
            {INSTITUTIONAL_POLICY_SUITE.map(({ shortLabel, to, Icon }) => {
              const isCurrent = to === meta.canonicalPath;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isCurrent
                      ? 'bg-[#004d2b] text-white shadow-xs ring-1 ring-[#C8962A]'
                      : 'bg-[#F5F8F6] text-[#284235] hover:bg-[#e8f5ee] hover:text-[#004d2b]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isCurrent ? 'text-[#fde68a]' : 'text-[#C8962A]'}`} />
                  <span>{shortLabel}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* MASTHEAD / OFFICIAL SENATE COVER BANNER */}
        <header
          className={`relative overflow-hidden rounded-3xl print:rounded-2xl ${mastheadGradient} text-white border-2 border-[#C8962A] shadow-xl print:shadow-none p-6 sm:p-9 print:p-6`}
        >
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#e8b84b]/25 blur-3xl print:hidden" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl print:hidden" />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-white p-1.5 ring-2 ring-[#e8b84b] shadow-lg shrink-0">
                <img
                  src="/fuatech-logo.png"
                  alt="FUATech Official Crest"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-[#e8b84b]/60 text-[#fde68a] text-[10.5px] font-extrabold uppercase tracking-widest">
                  <HeaderIcon className="w-3.5 h-3.5 text-[#e8b84b]" />
                  <span>{badgeText}</span>
                </div>
                <h1 className="font-editorial text-2xl sm:text-4xl font-bold leading-tight">
                  {titleLeading}{' '}
                  <span className="text-[#fde68a]">{titleHighlight}</span>
                  {titleTrailing ? ` ${titleTrailing}` : ''}
                </h1>
                <p className="text-xs sm:text-sm text-emerald-100/95 max-w-2xl leading-relaxed">
                  {subtitle}
                </p>
              </div>
            </div>

            <div className="shrink-0 bg-white/10 backdrop-blur-md border border-white/25 rounded-2xl p-4 text-xs space-y-1.5 min-w-[240px]">
              <div className="flex justify-between gap-3">
                <span className="text-emerald-200">Policy Ref:</span>
                <strong className="font-mono text-[#fde68a]">{meta.policyRef}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-emerald-200">Edition:</span>
                <strong>{meta.edition}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-emerald-200">Authority:</span>
                <strong>{meta.authority}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-emerald-200">Custodian:</span>
                <strong>{meta.custodian}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-emerald-200">Effective:</span>
                <strong>{meta.effectiveDate}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-emerald-200">Review Cycle:</span>
                <strong>{meta.reviewCycle}</strong>
              </div>
            </div>
          </div>

          {/* Compliance Alignment Strip */}
          <div className="relative mt-6 pt-4 border-t border-white/20 flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="text-[#fde68a] uppercase tracking-wider mr-1">Aligned With:</span>
            {alignedWith.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-white/12 border border-white/20 text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* POLICY BODY SECTIONS */}
        {children}

        {/* FORMAL SENATE ATTESTATION & PDF SIGN-OFF BLOCK */}
        <footer className="break-inside-avoid rounded-2xl bg-gradient-to-br from-[#FCFBF7] via-white to-[#F2FAF6] border-2 border-[#006B3C] p-6 shadow-md print:shadow-none">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1 space-y-4 w-full">
              <div className="flex items-center gap-2 text-[#004d2b]">
                <Landmark className="w-5 h-5 text-[#C8962A]" />
                <h3 className="font-editorial text-lg font-bold">
                  Senate Ratification &amp; Institutional Attestation
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
                <div className="border-t-2 border-[#006B3C]/40 pt-2">
                  <div className="font-bold text-[#004d2b]">Prof. Joseph Essien</div>
                  <div className="text-[11px] text-[#525e57]">
                    Vice-Chancellor &amp; Chairman of Senate
                  </div>
                </div>
                <div className="border-t-2 border-[#006B3C]/40 pt-2">
                  <div className="font-bold text-[#004d2b]">Barr. Mfonabasi Isaiah</div>
                  <div className="text-[11px] text-[#525e57]">
                    Registrar &amp; Secretary to Council
                  </div>
                </div>
                <div className="border-t-2 border-[#006B3C]/40 pt-2">
                  <div className="font-bold text-[#004d2b]">{attestationThirdTitle}</div>
                  <div className="text-[11px] text-[#525e57]">{attestationThirdSubtitle}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center p-3 rounded-xl bg-white border border-[#D5E3DB] shrink-0">
              <QRCodeSVG value={canonicalUrl} size={88} fgColor="#004d2b" level="M" />
              <span className="text-[9.5px] font-mono font-bold text-[#006B3C] mt-1.5">
                {meta.policyRef}
              </span>
            </div>
          </div>

          {/* Bottom interactive links (hidden in print) */}
          <div className="no-print mt-6 pt-4 border-t border-[#E2ECE6] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap gap-4">
              {relatedLinks.map((rl) => (
                <Link
                  key={rl.to}
                  to={rl.to}
                  className="inline-flex items-center gap-1 font-bold text-[#006B3C] hover:underline"
                >
                  <span>{rl.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C8962A] hover:bg-[#e8b84b] text-[#003a20] font-extrabold cursor-pointer transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Save Official PDF</span>
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
};
