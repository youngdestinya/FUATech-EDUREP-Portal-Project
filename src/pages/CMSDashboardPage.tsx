import React, { useState } from 'react';
import { Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CmsStudio, type CmsSession } from '../components/CmsStudio';

const CMS_STORAGE_KEY = 'fuatech_cms_session_v2';

function authenticateCms(emailInput: string, passcodeInput: string): CmsSession | null {
  const u = emailInput.trim().toLowerCase();
  const k = passcodeInput.trim();
  if (!u || !k) return null;

  if ((u === 'admin@fuatech.edu.ng' || u === 'youngdestinya@fuatech.edu.ng') && k === '500908#Major') {
    return {
      name: u === 'youngdestinya@fuatech.edu.ng' ? 'System Architect' : 'FUATech Chief CMS Admin',
      email: u,
      role: 'Global Administrator (CMS Override)',
      passcode: k,
    };
  }
  if (['pr.media@fuatech.edu.ng', 'pr@fuatech.edu.ng', 'media@fuatech.edu.ng'].includes(u) && (k === 'FUATechPr@2026!' || k === 'FUATechCms@2026!')) {
    return {
      name: 'FUATech PR & Media',
      email: 'pr.media@fuatech.edu.ng',
      role: 'Publishing User — Public Relations & Media',
      passcode: k,
    };
  }
  if (['cms@fuatech.edu.ng', 'editor@fuatech.edu.ng', 'contact@fuatech.edu.ng', 'registrar@fuatech.edu.ng'].includes(u) && k === 'FUATechCms@2026!') {
    return {
      name: 'FUATech Editorial Officer',
      email: u,
      role: 'Authorised Editorial & Public Affairs Officer',
      passcode: k,
    };
  }

  try {
    const raw = localStorage.getItem('fuatech_cms_users_v2');
    const customUsers = raw ? JSON.parse(raw) : [];
    if (Array.isArray(customUsers)) {
      const match = customUsers.find(
        (cu: { email?: string; passcode?: string; status?: string }) =>
          cu.status === 'Active' &&
          cu.email?.toLowerCase() === u &&
          cu.passcode === k
      );
      if (match) {
        return {
          name: match.name || u,
          email: match.email || u,
          role: match.role || 'Publishing User',
          passcode: k,
        };
      }
    }
  } catch {
    // ignore
  }
  return null;
}

export const CMSDashboardPage: React.FC = () => {
  const [cmsSession, setCmsSession] = useState<CmsSession | null>(() => {
    try {
      const raw = sessionStorage.getItem(CMS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = authenticateCms(email, passcode);
    if (!valid) {
      setError('Invalid FUATech CMS credentials. Use authorised @fuatech.edu.ng PR/Media or Global Admin credentials.');
      return;
    }
    setError('');
    setCmsSession(valid);
    try {
      sessionStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(valid));
    } catch {}
  };

  const handleLogout = () => {
    setCmsSession(null);
    try {
      sessionStorage.removeItem(CMS_STORAGE_KEY);
    } catch {}
  };

  if (cmsSession) {
    return <CmsStudio cmsSession={cmsSession} onLogout={handleLogout} />;
  }

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'Media', to: '/media' }, { label: 'Editorial CMS Studio' }]}
        badge="Directorate of Information & Public Relations · Restricted Publishing Gate"
        title="FUATech Editorial CMS Studio"
        subtitle="Authenticated WordPress-style publishing console for official news dispatches, Senate circulars, photo galleries, SEO metadata, and live sitemap synchronization."
        compact
      />

      <div className="max-w-lg mx-auto px-4 sm:px-6 py-12">
        <div className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#004d2b] text-[#e8b84b] flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                Sign in to Publishing Studio
              </h2>
              <p className="text-xs text-[#47594e]">
                PR/Media Officers &amp; Global Administrator Override
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#004d2b] block">Institutional Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@fuatech.edu.ng or pr.media@fuatech.edu.ng"
                className="w-full min-h-[46px] px-4 rounded-xl bg-white border border-[#c5d9cd] text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#004d2b] block">CMS Publishing Passcode</label>
              <input
                required
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter authorised passcode"
                className="w-full min-h-[46px] px-4 rounded-xl bg-white border border-[#c5d9cd] text-sm"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#e8b84b]" />
              <span>Unlock Editorial Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-[#d3e0d7] text-xs text-[#47594e] space-y-1">
            <div className="font-semibold text-[#004d2b]">Live PHP Backend Sync</div>
            <p>
              Connected to <code className="font-mono text-[#006B3C]">/api/cms.php</code> &amp;{' '}
              <code className="font-mono text-[#006B3C]">/api/upload.php</code> with automatic OpenGraph &amp; sitemap updates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
