import React, { useState } from 'react';
import {
  CheckCircle2,
  Cookie,
  Database,
  Globe,
  Lock,
  Mail,
  Printer,
  ShieldCheck,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SiteLink as Link } from '../components/SiteLink';

interface CookiePrefs {
  essential: true;
  functional: boolean;
  telemetry: boolean;
  updatedAt?: string;
}

const STORAGE_KEY = 'fuatech_cookie_preferences_v1';

const loadCookiePrefs = (): CookiePrefs => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        essential: true,
        functional: parsed.functional !== false,
        telemetry: Boolean(parsed.telemetry),
        updatedAt: parsed.updatedAt,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { essential: true, functional: true, telemetry: false };
};

export const CookiePolicyPage: React.FC = () => {
  const [prefs, setPrefs] = useState<CookiePrefs>(loadCookiePrefs);
  const [savedNotice, setSavedNotice] = useState('');

  const savePrefs = (next: CookiePrefs, label: string) => {
    const stamped: CookiePrefs = {
      ...next,
      essential: true,
      updatedAt: new Date().toLocaleString('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    setPrefs(stamped);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
    } catch {
      // ignore storage errors
    }
    setSavedNotice(label);
    setTimeout(() => setSavedNotice(''), 3500);
  };

  const sections = [
    { id: 'overview', num: '01', title: 'Scope & Legal Basis (NDPA 2023)' },
    { id: 'preferences', num: '02', title: 'Manage Your Cookie Preferences' },
    { id: 'inventory', num: '03', title: 'Active Cookies & Storage Inventory' },
    { id: 'no-ads', num: '04', title: 'Zero Third-Party Ad-Tracking Pledge' },
    { id: 'controls', num: '05', title: 'Browser Controls & DPO Contact' },
  ];

  const inventory = [
    {
      key: 'fuatech_session / RBAC Auth',
      category: 'Strictly Necessary',
      purpose: 'Maintains authenticated Student, Bursary, Registry, and Staff EduERP sessions securely.',
      retention: 'Session / Sign-out',
      accent: '#0A7C4A',
      tint: '#E6F7ED',
    },
    {
      key: 'fuatech_cookie_preferences_v1',
      category: 'Strictly Necessary',
      purpose: 'Stores your chosen cookie and browser storage consent preferences.',
      retention: '12 Months',
      accent: '#0A7C4A',
      tint: '#E6F7ED',
    },
    {
      key: 'fuatech_custom_passwords_v1',
      category: 'Strictly Necessary',
      purpose: 'Supports self-service EduERP password recovery and credential validation.',
      retention: 'Until Reset / Cleared',
      accent: '#0A7C4A',
      tint: '#E6F7ED',
    },
    {
      key: 'fuatech-pwa-v*',
      category: 'Functional',
      purpose: 'Caches official crest assets and portal UI bundles for fast offline-resilient campus access.',
      retention: 'Updated per Release',
      accent: '#2563B8',
      tint: '#E5EFFD',
    },
    {
      key: 'fuatech_newsletter_subscribers_v1',
      category: 'Functional',
      purpose: 'Records voluntary University Bulletin & Admissions Alert subscriptions.',
      retention: 'Until Unsubscribed',
      accent: '#2563B8',
      tint: '#E5EFFD',
    },
    {
      key: 'Security & Uptime Diagnostics',
      category: 'Performance & Security',
      purpose: 'Aggregate error, latency, and rate-limiting telemetry to protect against automated abuse.',
      retention: '30 Days',
      accent: '#B97415',
      tint: '#FDF2D8',
    },
  ];

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[
          { label: 'Legal & Governance', to: '/privacy-policy' },
          { label: 'Cookie Policy' },
        ]}
        badge="NDPA 2023 · GAID 2025 · Sovereign Browser Storage Governance"
        title="Institutional Cookie & Browser Storage Policy"
        subtitle="Transparent disclosure of the cookies, local storage keys, and session technologies used across FUATech login gateways, Enterprise EduERP, admissions forms, and institutional web services."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sticky Governance Metadata & TOC */}
        <aside className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-32">
          <div className="rounded-2xl bg-[#004d2b] text-white p-5 space-y-3 shadow-md">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#e8b84b]">
              <Cookie className="w-3.5 h-3.5" />
              <span>Statutory Document</span>
            </div>
            <div className="space-y-1.5 text-xs text-emerald-100">
              <div>
                <strong className="text-white">Document Code:</strong> FUATECH-DPO-POL-004
              </div>
              <div>
                <strong className="text-white">Effective Session:</strong> 2026/2027 Academic Year
              </div>
              <div>
                <strong className="text-white">Governing Statute:</strong> Nigeria Data Protection Act (NDPA) 2023
              </div>
              <div>
                <strong className="text-white">Controller:</strong> FUATech Directorate of ICT &amp; DPO
              </div>
              <div>
                <strong className="text-white">DPO Email:</strong> dpo@fuatech.edu.ng
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <Link
                to="/privacy-policy"
                className="px-3 py-1.5 rounded-lg bg-[#C8962A] text-[#062516] text-xs font-bold hover:bg-[#e8b84b] transition-colors"
              >
                Privacy Policy →
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            </div>
          </div>

          <div className="fua-glass-card rounded-2xl p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#004d2b] pb-2 border-b border-[#d3e0d7]">
              Policy Sections
            </div>
            <nav className="space-y-1">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#23382c] hover:bg-[#e8f5ee] hover:text-[#004d2b] transition-colors"
                >
                  <span className="font-mono text-[11px] font-bold text-[#C8962A]">{s.num}</span>
                  <span>{s.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Right Main Content */}
        <div className="lg:col-span-8 min-w-0 space-y-8">
          {/* 01 Overview */}
          <section
            id="overview"
            className="rounded-3xl bg-white border border-[#d8e3dc] p-6 sm:p-8 space-y-4 shadow-xs scroll-mt-32"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C8962A]">
              <span>01</span>
              <span>·</span>
              <span>Scope &amp; Legal Basis</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
              Why FUATech Uses Cookies &amp; Browser Storage
            </h2>
            <p className="text-[14.5px] text-[#3d4d44] leading-relaxed">
              Whenever you sign in to <strong>FUATech Enterprise EduERP</strong>, submit an
              undergraduate admission or staff recruitment application, request an official
              iTranscript, lodge a SERVICOM report, or verify an academic credential, our portals
              use strictly scoped cookies, Service Worker caches, and browser storage to keep your
              session authenticated, prevent unauthorized tampering, and preserve form progress.
            </p>
            <p className="text-[14.5px] text-[#3d4d44] leading-relaxed">
              This Cookie Policy operates alongside our{' '}
              <Link to="/privacy-policy" className="font-semibold text-[#006B3C] underline">
                Institutional Privacy Policy
              </Link>{' '}
              and{' '}
              <Link to="/consent-policy" className="font-semibold text-[#006B3C] underline">
                Consent Management Framework
              </Link>{' '}
              in full compliance with the <strong>Nigeria Data Protection Act (NDPA) 2023</strong>.
            </p>
          </section>

          {/* 02 Interactive Cookie Preferences */}
          <section
            id="preferences"
            className="rounded-3xl bg-white border border-[#d8e3dc] p-6 sm:p-8 space-y-5 shadow-xs scroll-mt-32"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8962A]">
                  <Sliders className="w-3.5 h-3.5" />
                  <span>02 · Interactive Controls</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
                  Manage Your Cookie Preferences
                </h2>
              </div>
              {prefs.updatedAt && (
                <span className="text-xs font-medium text-[#55665d]">
                  Last saved: {prefs.updatedAt}
                </span>
              )}
            </div>

            <div className="space-y-3.5">
              {/* Strictly Necessary */}
              <div
                className="p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(226, 246, 235, 0.72) 0%, rgba(255, 255, 255, 0.85) 100%)',
                  borderColor: 'rgba(10, 124, 74, 0.24)',
                }}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#0A7C4A] shrink-0" />
                    <span className="text-[15px] font-bold text-[#064E30]">
                      Strictly Necessary &amp; Authentication
                    </span>
                  </div>
                  <p className="text-[14px] text-[#3a4b42] leading-relaxed">
                    Essential for EduERP sign-in, RBAC role isolation, CSRF defense, OTP password
                    recovery, and Remita TSA payment verification. Cannot be disabled.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#0A7C4A] text-white text-xs font-bold shrink-0 self-start sm:self-center">
                  Always Active
                </span>
              </div>

              {/* Functional */}
              <div
                className="p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(226, 237, 254, 0.72) 0%, rgba(255, 255, 255, 0.85) 100%)',
                  borderColor: 'rgba(37, 99, 184, 0.24)',
                }}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#2563B8] shrink-0" />
                    <span className="text-[15px] font-bold text-[#153A70]">
                      Functional &amp; Portal Preferences
                    </span>
                  </div>
                  <p className="text-[14px] text-[#3a4b42] leading-relaxed">
                    Remembers your selected faculty filters, Hybrid LMS classroom progress, and
                    PWA offline asset caching for faster campus loading.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefs.functional}
                  onClick={() =>
                    setPrefs((p) => ({ ...p, functional: !p.functional }))
                  }
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer self-start sm:self-center ${
                    prefs.functional ? 'bg-[#2563B8]' : 'bg-[#c5d1ca]'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                      prefs.functional ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Performance & Security Telemetry */}
              <div
                className="p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(253, 241, 210, 0.72) 0%, rgba(255, 255, 255, 0.85) 100%)',
                  borderColor: 'rgba(185, 116, 21, 0.26)',
                }}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#B97415] shrink-0" />
                    <span className="text-[15px] font-bold text-[#6B4007]">
                      Performance &amp; Security Diagnostics
                    </span>
                  </div>
                  <p className="text-[14px] text-[#3a4b42] leading-relaxed">
                    Privacy-preserving uptime and error diagnostics managed exclusively by DICT to
                    maintain portal reliability during peak JAMB/registration windows.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefs.telemetry}
                  onClick={() =>
                    setPrefs((p) => ({ ...p, telemetry: !p.telemetry }))
                  }
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer self-start sm:self-center ${
                    prefs.telemetry ? 'bg-[#B97415]' : 'bg-[#c5d1ca]'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                      prefs.telemetry ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {savedNotice && (
              <div className="p-3.5 rounded-xl bg-[#e6f7ed] border border-[#b7e5cb] text-xs font-bold text-[#064E30] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0A7C4A] shrink-0" />
                <span>{savedNotice}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  savePrefs(prefs, 'Your custom cookie preferences have been saved.')
                }
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold cursor-pointer transition-colors"
              >
                Save My Preferences
              </button>
              <button
                type="button"
                onClick={() =>
                  savePrefs(
                    { essential: true, functional: true, telemetry: true },
                    'All institutional cookie categories enabled.'
                  )
                }
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#faf3e1] hover:bg-[#f3e3b8] border border-[#C8962A]/45 text-[#004d2b] text-xs font-bold cursor-pointer transition-colors"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() =>
                  savePrefs(
                    { essential: true, functional: false, telemetry: false },
                    'Only strictly necessary cookies remain active.'
                  )
                }
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-white hover:bg-[#f5f8f6] border border-[#cfdcd3] text-[#2c3d34] text-xs font-bold cursor-pointer transition-colors"
              >
                Essential Only
              </button>
            </div>
          </section>

          {/* 03 Cookie & Local Storage Inventory */}
          <section
            id="inventory"
            className="rounded-3xl bg-white border border-[#d8e3dc] p-6 sm:p-8 space-y-5 shadow-xs scroll-mt-32"
          >
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8962A]">
                <Database className="w-3.5 h-3.5" />
                <span>03 · Storage Transparency</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
                Active Cookies &amp; Browser Storage Inventory
              </h2>
            </div>

            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-[#d8e3dc] text-xs font-bold text-[#004d2b]">
                    <th className="py-3 pr-4">Identifier / Key</th>
                    <th className="py-3 pr-4">Category</th>
                    <th className="py-3 pr-4">Purpose</th>
                    <th className="py-3">Retention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eef3ef] text-[13.5px]">
                  {inventory.map((row) => (
                    <tr key={row.key}>
                      <td className="py-3.5 pr-4 font-mono text-xs font-bold text-[#14231b]">
                        {row.key}
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap"
                          style={{ backgroundColor: row.tint, color: row.accent }}
                        >
                          {row.category}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 text-[#43534a] leading-snug">{row.purpose}</td>
                      <td className="py-3.5 text-xs font-semibold text-[#55665d] whitespace-nowrap">
                        {row.retention}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 04 Zero Third-Party Ad-Tracking Pledge */}
          <section
            id="no-ads"
            className="rounded-3xl border border-[#b8e5cc] p-6 sm:p-8 space-y-3 scroll-mt-32"
            style={{
              background:
                'linear-gradient(145deg, rgba(226, 246, 235, 0.85) 0%, rgba(255, 255, 255, 0.92) 100%)',
            }}
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A7C4A]">
              <ShieldCheck className="w-4 h-4" />
              <span>04 · Sovereign Public University Commitment</span>
            </div>
            <h2 className="font-editorial text-2xl font-semibold text-[#064E30]">
              Zero Commercial Ad-Trackers or Behavioral Profiling
            </h2>
            <p className="text-[14px] text-[#2e4338] leading-relaxed">
              As a Federal University of Agriculture and Technology, FUATech does{' '}
              <strong>not</strong> sell student, applicant, or staff browsing data, nor do we embed
              third-party advertising pixels, cross-site retargeting beacons, or commercial data
              brokers inside our login gateways or EduERP portals.
            </p>
          </section>

          {/* 05 Browser Controls & DPO */}
          <section
            id="controls"
            className="rounded-3xl bg-white border border-[#d8e3dc] p-6 sm:p-8 space-y-4 shadow-xs scroll-mt-32"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8962A]">
              <Globe className="w-3.5 h-3.5" />
              <span>05 · Browser Controls &amp; DPO Desk</span>
            </div>
            <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
              Managing Cookies in Your Browser &amp; Contacting Our DPO
            </h2>
            <p className="text-[14px] text-[#3d4d44] leading-relaxed">
              You may clear or block cookies and site storage at any time via your browser settings
              (Chrome, Safari on iOS/macOS, Microsoft Edge, or Firefox). Note that disabling
              strictly necessary session storage may sign you out of Enterprise EduERP or prevent
              portal form submissions from completing.
            </p>
            <div className="p-4 rounded-2xl bg-[#f5f9f6] border border-[#d8e4dc] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5 text-xs">
                <div className="font-bold text-[#004d2b]">
                  Office of the Data Protection Officer (DPO)
                </div>
                <div className="text-[#4e5f56]">
                  Federal University of Agriculture and Technology, Obio Akpa, Akwa Ibom State
                </div>
              </div>
              <a
                href="mailto:dpo@fuatech.edu.ng"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C] transition-colors shrink-0 min-h-[42px]"
              >
                <Mail className="w-3.5 h-3.5 text-[#e8b84b]" />
                <span>dpo@fuatech.edu.ng</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
