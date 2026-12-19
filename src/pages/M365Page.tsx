import React, { useState } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import {
  Mail,
  ShieldCheck,
  ExternalLink,
  KeyRound,
  Smartphone,
  Cloud,
  Video,
  Grid,
  CheckCircle2,
  LifeBuoy,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';

type M365AccountType = 'staff' | 'student' | 'pg';

export const M365Page: React.FC = () => {
  const [accountType, setAccountType] = useState<M365AccountType>('staff');
  const [username, setUsername] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const suffix =
    accountType === 'staff'
      ? '@fuatech.edu.ng'
      : accountType === 'student'
        ? '@student.fuatech.edu.ng'
        : '@pg.fuatech.edu.ng';

  const fullEmail = username.includes('@')
    ? username.trim()
    : username.trim()
      ? `${username.trim()}${suffix}`
      : '';

  const handleLaunchM365 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullEmail) return;
    setConnecting(true);
    setStatusMessage(`Routing ${fullEmail} to Microsoft Entra ID Education Tenant for FUATech Obio Akpa...`);
    window.setTimeout(() => {
      setConnecting(false);
      window.open(
        `https://login.microsoftonline.com/?login_hint=${encodeURIComponent(fullEmail)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }, 650);
  };

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'ePortal', to: '/eportal' }, { label: 'Microsoft 365 Cloud Portal' }]}
        badge="Directorate of ICT (DICT) · Microsoft 365 Education Tenant"
        title="Institutional Email & Microsoft 365 Cloud Portal"
        subtitle="Official single sign-on gateway for FUATech staff (@fuatech.edu.ng), undergraduates (@student.fuatech.edu.ng), and postgraduate scholars (@pg.fuatech.edu.ng) — powering Outlook Webmail, Microsoft Teams, and 1 TB OneDrive cloud storage."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Sign-In Gateway */}
        <div className="lg:col-span-7 min-w-0 space-y-6">
          <div className="fua-glass-card rounded-3xl p-6 sm:p-8 border-2 border-[#006B3C]/20 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="/fuatech-logo.png"
                  alt="FUATech Official Crest"
                  className="w-12 h-12 object-contain rounded-full bg-white p-0.5 border border-[#006B3C]/20 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">
                    Microsoft 365 Verified Portal
                  </div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                    Sign in with University Identity
                  </h2>
                </div>
              </div>
              <ShieldCheck className="w-6 h-6 text-[#C8962A] shrink-0" />
            </div>

            {/* Staff / UG / PG Switcher */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#e8f5ee] border border-[#c5d9cd]">
              {(
                [
                  { id: 'staff', label: 'Staff', sub: '@fuatech.edu.ng' },
                  { id: 'student', label: 'UG Student', sub: '@student.fuatech' },
                  { id: 'pg', label: 'PG Scholar', sub: '@pg.fuatech' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAccountType(tab.id)}
                  className={`py-2 px-1.5 rounded-lg text-center transition-colors cursor-pointer ${
                    accountType === tab.id
                      ? 'bg-[#004d2b] text-white shadow'
                      : 'text-[#004d2b] hover:bg-white/60'
                  }`}
                >
                  <div className="text-xs font-bold leading-tight">{tab.label}</div>
                  <div className={`text-[10px] font-mono truncate ${accountType === tab.id ? 'text-[#e8b84b]' : 'text-[#47594e]'}`}>
                    {tab.sub}
                  </div>
                </button>
              ))}
            </div>

            <form onSubmit={handleLaunchM365} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#004d2b] block">
                  University Username or Institutional Email
                </label>
                <div className="flex flex-col sm:flex-row rounded-xl border border-[#c5d9cd] bg-white overflow-hidden focus-within:border-[#004d2b]">
                  <input
                    required
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={
                      accountType === 'staff'
                        ? 'e.g. registrar or vc'
                        : accountType === 'student'
                          ? 'e.g. fuat2026cdt001'
                          : 'e.g. pg.scholar'
                    }
                    className="flex-1 min-w-0 min-h-[46px] px-4 py-3 text-sm bg-white focus:outline-none font-mono"
                  />
                  {!username.includes('@') && (
                    <span className="px-3.5 py-2 sm:py-3 bg-[#e8f5ee] text-[#004d2b] text-xs font-mono font-bold flex items-center border-t sm:border-t-0 sm:border-l border-[#c5d9cd] shrink-0">
                      {suffix}
                    </span>
                  )}
                </div>
                {fullEmail && (
                  <div className="text-xs text-[#006B3C] font-semibold">
                    Resolved Entra ID: <span className="font-mono break-all">{fullEmail}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={connecting}
                className="w-full min-h-[48px] py-3.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <Mail className="w-4 h-4 text-[#e8b84b]" />
                <span>{connecting ? 'Connecting to Microsoft Entra...' : 'Sign in with Microsoft 365'}</span>
                <ExternalLink className="w-4 h-4" />
              </button>

              {statusMessage && (
                <div className="p-3.5 rounded-xl bg-[#e8f5ee] border border-[#006B3C]/20 text-xs text-[#004d2b] font-semibold">
                  {statusMessage}
                </div>
              )}
            </form>

            {/* Direct Application Launchers */}
            <div className="pt-4 border-t border-[#d3e0d7] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#004d2b]">
                Direct Application Access
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { name: 'Outlook', sub: 'Webmail', url: 'https://outlook.office.com/mail/', icon: Mail },
                  { name: 'Teams', sub: 'Live Lectures', url: 'https://teams.microsoft.com/', icon: Video },
                  { name: 'OneDrive', sub: '1 TB Storage', url: 'https://www.office.com/launch/onedrive', icon: Cloud },
                  { name: 'Office Hub', sub: 'All Web Apps', url: 'https://www.office.com/', icon: Grid },
                ].map((app) => {
                  const Icon = app.icon;
                  return (
                    <a
                      key={app.name}
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl bg-white border border-[#c5d9cd] hover:border-[#004d2b] hover:bg-[#e8f5ee]/70 transition-colors text-center space-y-1"
                    >
                      <Icon className="w-5 h-5 text-[#006B3C] mx-auto" />
                      <div className="text-xs font-bold text-[#004d2b]">{app.name}</div>
                      <div className="text-[11px] text-[#47594e]">{app.sub}</div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Self-Service & MFA Guidelines */}
        <aside className="lg:col-span-5 min-w-0 space-y-5">
          <div className="fua-glass-card rounded-3xl p-6 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">
              Account Security &amp; Self-Service
            </div>
            <h3 className="font-editorial text-xl font-semibold text-[#004d2b]">
              First-Time User Guidelines
            </h3>
            <ul className="space-y-3 text-xs text-[#3d4d44] leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#004d2b]">Automatic Provisioning:</strong> Newly matriculated UG &amp; PG students receive their{' '}
                  <code className="font-mono text-[#006B3C]">@student.fuatech.edu.ng</code> or{' '}
                  <code className="font-mono text-[#006B3C]">@pg.fuatech.edu.ng</code> mailbox immediately upon Registry clearance on EduERP.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Smartphone className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#004d2b]">Mandatory MFA:</strong> Pair the <strong>Microsoft Authenticator</strong> mobile app during first sign-in to protect academic records, LMS coursework, and official correspondence.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <KeyRound className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#004d2b]">Password Recovery:</strong> Use verified recovery SMS/alternate email via Microsoft Self-Service Password Reset (SSPR).
                </span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="https://passwordreset.microsoftonline.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-[#e8f5ee] text-[#004d2b] text-xs font-bold hover:bg-[#004d2b] hover:text-white transition-colors"
              >
                Reset Password (SSPR)
              </a>
              <a
                href="https://mysignins.microsoft.com/security-info"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-white border border-[#c5d9cd] text-[#004d2b] text-xs font-bold hover:border-[#004d2b]"
              >
                Manage MFA Devices
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-[#004d2b] text-white p-6 space-y-3 shadow-lg">
            <div className="flex items-center gap-2 text-[#e8b84b] text-xs font-bold uppercase tracking-wider">
              <LifeBuoy className="w-4 h-4" />
              <span>Need DICT Assistance?</span>
            </div>
            <p className="text-xs text-emerald-100/90 leading-relaxed">
              Account locked, new staff onboarding, or departmental alias requests? Contact our Directorate of ICT (DICT) service desk:
            </p>
            <div className="space-y-1 text-xs font-mono">
              <a href="mailto:dict@fuatech.edu.ng" className="block text-[#e8b84b] hover:underline">dict@fuatech.edu.ng</a>
              <a href="mailto:ict@fuatech.edu.ng" className="block text-[#e8b84b] hover:underline">ict@fuatech.edu.ng</a>
              <a href="mailto:support@fuatech.edu.ng" className="block text-[#e8b84b] hover:underline">support@fuatech.edu.ng</a>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <Link to="/directorates/dict" className="px-4 py-2 rounded-lg bg-[#C8962A] text-[#062516] text-xs font-bold hover:bg-[#e8b84b]">
                Visit DICT Page
              </Link>
              <Link to="/email-use-policy" className="px-4 py-2 rounded-lg border border-white/25 text-white text-xs font-semibold hover:bg-white/10">
                Email Use Policy
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
