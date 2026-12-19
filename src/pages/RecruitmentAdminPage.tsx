import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Filter,
  Kanban,
  LayoutList,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Menu,
  Printer,
  RefreshCw,
  Search,
  Send,
  Server,
  Shield,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { HIRING_DEPARTMENTS, NIGERIAN_STATES } from '../data/recruitmentData';
import { RecruitmentDossierDrawer } from '../components/RecruitmentDossierDrawer';
import { PremiumApplicationsTable } from '../components/PremiumApplicationsTable';
import {
  RECRUITMENT_API_BASE,
  RECRUITMENT_STAGES,
  eligibilityBadgeClass,
  exportApplicationsCsv,
  formatDateTime,
  openPrintableApcSheet,
  type AuditLogEntry,
  type EmailLogEntry,
  type HrUserRecord,
  type RecruitmentAnalytics,
  type RecruitmentApplication,
  type RecruitmentSession,
  type SmtpConfig,
} from '../types/recruitment';

const SESSION_KEY = 'fuatech_rec_ats_session_v2';

type AdminNav = 'overview' | 'pipeline' | 'audit' | 'smtp' | 'users';

const DEFAULT_SMTP: SmtpConfig = {
  enabled: false,
  host: 'mail.fuatech.edu.ng',
  port: 465,
  encryption: 'ssl',
  username: 'recruitment@fuatech.edu.ng',
  password: '',
  fromEmail: 'recruitment@fuatech.edu.ng',
  fromName: 'FUATech Recruitment Desk',
  replyTo: 'recruitment@fuatech.edu.ng',
  registryInbox: 'recruitment@fuatech.edu.ng',
  ccInbox: 'recruitment.fuatech@gmail.com',
  fallbackToPhpMail: true,
};

export const RecruitmentAdminPage: React.FC = () => {
  const [session, setSession] = useState<RecruitmentSession | null>(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as RecruitmentSession) : null;
    } catch {
      return null;
    }
  });

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Shell & navigation state
  const [nav, setNav] = useState<AdminNav>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: 'success' | 'error' } | null>(null);

  // Core data state
  const [apps, setApps] = useState<RecruitmentApplication[]>([]);
  const [analytics, setAnalytics] = useState<RecruitmentAnalytics | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedRefId, setSelectedRefId] = useState<string | null>(null);

  // Pipeline controls
  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [blindMode, setBlindMode] = useState(false);
  const [search, setSearch] = useState('');
  const [cadreFilter, setCadreFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [eligFilter, setEligFilter] = useState('ALL');
  const [stateFilter, setStateFilter] = useState('ALL');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkTargetStatus, setBulkTargetStatus] = useState('Shortlisted');
  const [bulkNotify, setBulkNotify] = useState(false);
  const [bulkSaving, setBulkSaving] = useState(false);

  // Audit & Email logs state
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [emailLogs, setEmailLogs] = useState<EmailLogEntry[]>([]);
  const [auditLoading, setAuditLoading] = useState(false);

  // SMTP config state
  const [smtp, setSmtp] = useState<SmtpConfig>(DEFAULT_SMTP);
  const [smtpLoading, setSmtpLoading] = useState(false);
  const [smtpSaving, setSmtpSaving] = useState(false);
  const [testEmailTo, setTestEmailTo] = useState('');
  const [testingSmtp, setTestingSmtp] = useState(false);

  // RBAC users state
  const [hrUsers, setHrUsers] = useState<HrUserRecord[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'A&PC Panelist',
    scopeCadre: 'ALL',
    scopeDepartment: 'ALL',
    blindReviewEnforced: true,
    password: '',
  });
  const [savingUser, setSavingUser] = useState(false);

  const showToast = useCallback((msg: string, tone: 'success' | 'error' = 'success') => {
    setToast({ msg, tone });
    window.setTimeout(() => setToast(null), 4500);
  }, []);

  const isPrivileged = useMemo(() => {
    const r = session?.user?.role || '';
    return r === 'Global Administrator' || r === 'Vice-Chancellor' || r === 'Registrar';
  }, [session]);

  const effectiveBlindMode = session?.user?.blindReviewEnforced ? true : blindMode;

  const handleLogout = useCallback(() => {
    setSession(null);
    setApps([]);
    setAnalytics(null);
    setSelectedRefId(null);
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  }, []);

  const loadApplications = useCallback(async () => {
    if (!session) return;
    setLoading(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?admin=1`, {
        headers: { Authorization: `Bearer ${session.token}` },
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      const json = await res.json();
      if (json?.ok) {
        setApps(Array.isArray(json.applications) ? json.applications : []);
        setAnalytics(json.analytics || null);
      } else {
        showToast(json?.error || 'Could not load applications.', 'error');
      }
    } catch {
      showToast('Unable to reach recruitment backend API.', 'error');
    } finally {
      setLoading(false);
    }
  }, [session, handleLogout, showToast]);

  const loadAuditAndEmails = useCallback(async () => {
    if (!session) return;
    setAuditLoading(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=audit`, {
        headers: { Authorization: `Bearer ${session.token}` },
      });
      const json = await res.json();
      if (json?.ok) {
        setAuditLogs(json.auditLogs || []);
        setEmailLogs(json.emailLogs || []);
      }
    } catch {
      showToast('Could not load audit trail.', 'error');
    } finally {
      setAuditLoading(false);
    }
  }, [session, showToast]);

  const loadSmtpConfig = useCallback(async () => {
    if (!session || !isPrivileged) return;
    setSmtpLoading(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=smtp_get`, {
        headers: { Authorization: `Bearer ${session.token}` },
      });
      const json = await res.json();
      if (json?.ok && json.smtp) {
        setSmtp(json.smtp);
        if (!testEmailTo) setTestEmailTo(session.user.email);
      }
    } catch {
      showToast('Could not load SMTP configuration.', 'error');
    } finally {
      setSmtpLoading(false);
    }
  }, [session, isPrivileged, showToast, testEmailTo]);

  const loadHrUsers = useCallback(async () => {
    if (!session || !isPrivileged) return;
    setUsersLoading(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=users`, {
        headers: { Authorization: `Bearer ${session.token}` },
      });
      const json = await res.json();
      if (json?.ok && Array.isArray(json.users)) {
        setHrUsers(json.users);
      }
    } catch {
      showToast('Could not load HR & A&PC user directory.', 'error');
    } finally {
      setUsersLoading(false);
    }
  }, [session, isPrivileged, showToast]);

  useEffect(() => {
    if (session) {
      if (session.user.blindReviewEnforced) setBlindMode(true);
      void loadApplications();
    }
  }, [session, loadApplications]);

  useEffect(() => {
    if (!session) return;
    if (nav === 'audit') void loadAuditAndEmails();
    if (nav === 'smtp') void loadSmtpConfig();
    if (nav === 'users') void loadHrUsers();
  }, [nav, session, loadAuditAndEmails, loadSmtpConfig, loadHrUsers]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPass.trim() }),
      });
      const json = await res.json();
      if (!res.ok || !json?.ok) {
        setLoginError(json?.error || 'Invalid credentials.');
      } else {
        const nextSession: RecruitmentSession = { token: json.token, user: json.user };
        setSession(nextSession);
        try {
          sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
        } catch {
          // ignore
        }
      }
    } catch {
      setLoginError('Unable to reach FUATech Recruitment API. Check your connection.');
    } finally {
      setLoginLoading(false);
    }
  };

  const filteredApps = useMemo(() => {
    const q = search.trim().toLowerCase();
    const matched = apps.filter((a) => {
      if (cadreFilter !== 'ALL' && a.category !== cadreFilter) return false;
      if (statusFilter !== 'ALL' && a.status !== statusFilter) return false;
      if (eligFilter !== 'ALL' && a.eligibilityStatus !== eligFilter) return false;
      if (stateFilter !== 'ALL' && a.stateOfOrigin !== stateFilter) return false;
      if (deptFilter !== 'ALL' && a.department !== deptFilter) return false;
      if (!q) return true;
      return (
        a.refId.toLowerCase().includes(q) ||
        (!effectiveBlindMode && a.fullName.toLowerCase().includes(q)) ||
        (!effectiveBlindMode && a.email.toLowerCase().includes(q)) ||
        a.position.toLowerCase().includes(q) ||
        a.department.toLowerCase().includes(q) ||
        a.highestQualification.toLowerCase().includes(q)
      );
    });
    return [...matched].sort((a, b) => {
      const ta = new Date(a.submittedAt).getTime() || 0;
      const tb = new Date(b.submittedAt).getTime() || 0;
      return sortOrder === 'newest' ? tb - ta : ta - tb;
    });
  }, [apps, search, cadreFilter, statusFilter, eligFilter, stateFilter, deptFilter, effectiveBlindMode, sortOrder]);

  const selectedApp = useMemo(
    () => apps.find((a) => a.refId === selectedRefId) || null,
    [apps, selectedRefId]
  );

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredApps.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredApps.map((a) => a.refId));
    }
  };

  const toggleSelectOne = (refId: string) => {
    setSelectedIds((prev) => (prev.includes(refId) ? prev.filter((id) => id !== refId) : [...prev, refId]));
  };

  const handleBulkStatus = async () => {
    if (!session || selectedIds.length === 0) return;
    setBulkSaving(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=bulk_status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify({
          refIds: selectedIds,
          status: bulkTargetStatus,
          notifyApplicant: bulkNotify,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json?.ok) {
        showToast(json?.error || 'Bulk update failed.', 'error');
      } else {
        showToast(
          `Moved ${json.updated} application(s) to ${bulkTargetStatus}${bulkNotify ? ` (${json.emailed} emailed)` : ''}.`
        );
        setSelectedIds([]);
        await loadApplications();
      }
    } catch {
      showToast('Network error during bulk status update.', 'error');
    } finally {
      setBulkSaving(false);
    }
  };

  const handleSaveSmtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) return;
    setSmtpSaving(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=smtp_save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify(smtp),
      });
      const json = await res.json();
      if (!res.ok || !json?.ok) {
        showToast(json?.error || 'Could not save SMTP settings.', 'error');
      } else {
        setSmtp(json.smtp);
        showToast('SMTP settings saved to protected server vault.');
      }
    } catch {
      showToast('Network error saving SMTP settings.', 'error');
    } finally {
      setSmtpSaving(false);
    }
  };

  const handleTestSmtp = async () => {
    if (!session) return;
    setTestingSmtp(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=smtp_test`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify({ to: testEmailTo.trim() || session.user.email }),
      });
      const json = await res.json();
      if (json?.ok) {
        showToast(`Test email delivered via ${json.transport}${json.error ? ` (${json.error})` : ''}.`);
      } else {
        showToast(json?.error || 'SMTP test delivery failed.', 'error');
      }
    } catch {
      showToast('Network error testing SMTP.', 'error');
    } finally {
      setTestingSmtp(false);
    }
  };

  const handleResendEmail = async (id: number) => {
    if (!session) return;
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=resend_email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify({ id }),
      });
      const json = await res.json();
      if (json?.ok) {
        showToast(`Email resent via ${json.transport}.`);
        await loadAuditAndEmails();
      } else {
        showToast(json?.error || 'Resend failed.', 'error');
      }
    } catch {
      showToast('Network error resending email.', 'error');
    }
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) return;
    setSavingUser(true);
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=user_save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify(newUser),
      });
      const json = await res.json();
      if (!res.ok || !json?.ok) {
        showToast(json?.error || 'Could not save committee user.', 'error');
      } else {
        showToast(`Saved access for ${newUser.email}.`);
        setNewUser({
          name: '',
          email: '',
          role: 'A&PC Panelist',
          scopeCadre: 'ALL',
          scopeDepartment: 'ALL',
          blindReviewEnforced: true,
          password: '',
        });
        await loadHrUsers();
      }
    } catch {
      showToast('Network error saving user.', 'error');
    } finally {
      setSavingUser(false);
    }
  };

  const handleDeleteUser = async (email: string) => {
    if (!session || !window.confirm(`Revoke Recruitment Command Center access for ${email}?`)) return;
    try {
      const res = await fetch(`${RECRUITMENT_API_BASE}?action=user_delete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok || !json?.ok) {
        showToast(json?.error || 'Could not delete user.', 'error');
      } else {
        showToast(`Revoked access for ${email}.`);
        await loadHrUsers();
      }
    } catch {
      showToast('Network error revoking user.', 'error');
    }
  };

  // ==================== LOGIN GATE ====================
  if (!session) {
    return (
      <div className="min-h-screen bg-[#f5f8f6] flex flex-col justify-center px-4 py-12">
        <div className="max-w-md w-full mx-auto bg-white rounded-3xl border border-[#d3e0d7] shadow-xl overflow-hidden">
          <div className="bg-[#062516] px-7 py-6 text-white flex items-center gap-4">
            <img
              src="/fuatech-logo.png"
              alt="FUATech Crest"
              className="w-12 h-12 rounded-full bg-white p-1 object-contain shrink-0"
            />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-[#e8b84b]">Office of the Registrar · A&amp;PC</div>
              <h1 className="font-editorial text-xl font-semibold text-white leading-tight">
                Recruitment Command Center
              </h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="p-7 space-y-4">
            <p className="text-xs text-[#47594e]">
              Sign in with your authorised <code className="font-mono text-[#006B3C]">@fuatech.edu.ng</code> Vice-Chancellor,
              Registrar, HR Desk, or A&amp;PC Panelist credentials.
            </p>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#004d2b] block">Institutional Email</label>
              <input
                required
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="registrar@fuatech.edu.ng"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#004d2b] block">Passcode</label>
              <input
                required
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Enter authorised passcode"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full min-h-[46px] rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
            >
              {loginLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-4 h-4 text-[#e8b84b]" />
              )}
              <span>Sign In to ATS Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-3 border-t border-[#e3ece6] text-[11px] text-[#47594e] flex items-center justify-between">
              <span>SQLite WAL Vault · NDPA 2023 Compliant</span>
              <span className="font-mono text-[#006B3C]">v2.0</span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ==================== AUTHENTICATED COMMAND CENTER ====================
  const navItems: Array<{ id: AdminNav; label: string; icon: React.ReactNode; badge?: number; privileged?: boolean }> = [
    { id: 'overview', label: 'Overview & Federal Character', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'pipeline', label: 'Applications Pipeline', icon: <Briefcase className="w-4 h-4" />, badge: apps.length },
    { id: 'audit', label: 'Audit & Email Delivery', icon: <Activity className="w-4 h-4" /> },
    { id: 'smtp', label: 'SMTP & Email Settings', icon: <Server className="w-4 h-4" />, privileged: true },
    { id: 'users', label: 'Committee & HR Access', icon: <Shield className="w-4 h-4" />, privileged: true },
  ];

  const totalApps = analytics?.total ?? apps.length;
  const qualifiedCount = analytics?.byEligibility?.['Meets Criteria'] ?? 0;
  const qualifiedPct = totalApps > 0 ? Math.round((qualifiedCount / totalApps) * 100) : 0;
  const shortlistedCount =
    (analytics?.byStatus?.['Shortlisted'] ?? 0) +
    (analytics?.byStatus?.['Interview Invited'] ?? 0) +
    (analytics?.byStatus?.['Recommended'] ?? 0);
  const interviewCount = analytics?.byStatus?.['Interview Invited'] ?? 0;
  const refRate =
    analytics && analytics.refereesTotal > 0
      ? Math.round((analytics.refereesSubmitted / analytics.refereesTotal) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col lg:flex-row">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-[60] max-w-sm px-4 py-3 rounded-xl shadow-lg border text-xs font-semibold flex items-center gap-2 ${
            toast.tone === 'error'
              ? 'bg-rose-950 text-rose-100 border-rose-800'
              : 'bg-[#062516] text-white border-[#C8962A]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-[#e8b84b] shrink-0" />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Mobile Top Header */}
      <div className="lg:hidden bg-[#062516] text-white px-4 py-3 flex items-center justify-between gap-3 sticky top-0 z-30">
        <div className="flex items-center gap-2.5 min-w-0">
          <img src="/fuatech-logo.png" alt="FUATech" className="w-8 h-8 rounded-full bg-white p-0.5 shrink-0" />
          <div className="min-w-0">
            <div className="font-editorial text-base font-semibold truncate">Recruitment Command</div>
            <div className="text-[11px] text-[#b8d4c5] truncate">{session.user.role}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center cursor-pointer"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Left Command Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } lg:flex lg:flex-col w-full lg:w-72 bg-[#062516] text-white shrink-0 lg:min-h-screen lg:sticky lg:top-0`}
      >
        <div className="hidden lg:flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <img
            src="/fuatech-logo.png"
            alt="FUATech Crest"
            className="w-10 h-10 rounded-full bg-white p-0.5 object-contain shrink-0"
          />
          <div className="min-w-0">
            <div className="text-[10px] font-semibold text-[#e8b84b]">Office of the Registrar</div>
            <div className="font-editorial text-lg font-semibold leading-tight truncate">
              Recruitment ATS
            </div>
          </div>
        </div>

        <nav className="p-3 space-y-1 flex-1">
          {navItems
            .filter((item) => !item.privileged || isPrivileged)
            .map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setNav(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full min-h-[42px] px-3.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  nav === item.id
                    ? 'bg-[#006B3C] text-white shadow-sm'
                    : 'text-[#cde2d6] hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/15 text-[#e8b84b] tabular-nums">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
        </nav>

        {/* Signed-in Officer Card */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="px-3 py-2.5 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs font-bold text-white truncate">{session.user.name}</div>
            <div className="text-[11px] text-[#e8b84b] truncate">{session.user.role}</div>
            <div className="text-[10px] text-[#9fc2af] truncate mt-0.5">{session.user.email}</div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full min-h-[38px] px-3 rounded-xl bg-white/10 hover:bg-rose-900/60 text-xs font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
              {nav === 'overview' && 'Executive Recruitment Overview'}
              {nav === 'pipeline' && 'Staff Applications Pipeline'}
              {nav === 'audit' && 'Immutable Audit Trail & Email Delivery'}
              {nav === 'smtp' && 'SMTP & Automated Email Configuration'}
              {nav === 'users' && 'Committee & HR Access Control'}
            </h1>
            <p className="text-xs sm:text-sm text-[#47594e]">
              Federal University of Agriculture and Technology (FUATech), Obio Akpa · SQLite WAL Protected Vault
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (session.user.blindReviewEnforced) {
                  showToast('Blind Review is locked on for your A&PC Panelist role.', 'error');
                  return;
                }
                setBlindMode((v) => !v);
              }}
              className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                effectiveBlindMode
                  ? 'bg-amber-100 border-amber-300 text-amber-950'
                  : 'bg-white border-[#c5d9cd] text-[#004d2b] hover:bg-[#e8f5ee]'
              }`}
            >
              {effectiveBlindMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {effectiveBlindMode ? 'Blind Review ON' : 'Blind Review OFF'}
            </button>

            <button
              type="button"
              onClick={() => void loadApplications()}
              className="min-h-[40px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] hover:bg-[#e8f5ee] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Sync
            </button>

            <button
              type="button"
              onClick={() => exportApplicationsCsv(filteredApps, effectiveBlindMode)}
              disabled={filteredApps.length === 0}
              className="min-h-[40px] px-3.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5 text-[#e8b84b]" />
              Export CSV
            </button>
          </div>
        </div>

        {/* ==================== OVERVIEW TAB ==================== */}
        {nav === 'overview' && (
          <div className="space-y-6">
            {/* KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
              {[
                { label: 'Total Applications', value: totalApps, sub: 'Logged in SQLite WAL', accent: 'text-[#004d2b]' },
                { label: 'Auto-Qualified', value: `${qualifiedPct}%`, sub: `${qualifiedCount} meet NUC/Cadre rules`, accent: 'text-emerald-700' },
                { label: 'Shortlisted + Above', value: shortlistedCount, sub: 'Ready for A&PC / Council', accent: 'text-[#006B3C]' },
                { label: 'Interview Invited', value: interviewCount, sub: 'Active panel invites', accent: 'text-amber-700' },
                { label: 'Referees Submitted', value: `${refRate}%`, sub: `${analytics?.refereesSubmitted ?? 0}/${analytics?.refereesTotal ?? 0} reports`, accent: 'text-[#004d2b]' },
              ].map((kpi) => (
                <div key={kpi.label} className="bg-white rounded-2xl border border-[#d3e0d7] p-4 sm:p-5">
                  <div className="text-xs font-semibold text-[#47594e]">{kpi.label}</div>
                  <div className={`font-editorial text-3xl font-bold tabular-nums mt-1 ${kpi.accent}`}>
                    {kpi.value}
                  </div>
                  <div className="text-[11px] text-[#47594e] mt-1">{kpi.sub}</div>
                </div>
              ))}
            </div>

            {/* Submitted Applications Master Register (Ordered by Date & Time) */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#004d2b]">
                    Submitted Applications Register
                  </h2>
                  <p className="text-xs text-[#47594e]">
                    Ordered by submission date &amp; time ({sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}). Click any applicant row to open their full dossier.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[#47594e] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Quick search applicant or position..."
                      className="min-h-[38px] pl-8 pr-3 rounded-xl bg-white border border-[#c5d9cd] text-xs w-56 sm:w-64"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setNav('pipeline')}
                    className="min-h-[38px] px-3.5 rounded-xl bg-[#e8f5ee] hover:bg-[#d4ebde] text-[#004d2b] text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    Filters &amp; Board
                  </button>
                </div>
              </div>

              <PremiumApplicationsTable
                apps={filteredApps}
                loading={loading}
                blindMode={effectiveBlindMode}
                sortOrder={sortOrder}
                onToggleSortOrder={() => setSortOrder((s) => (s === 'newest' ? 'oldest' : 'newest'))}
                onOpenDossier={(refId) => setSelectedRefId(refId)}
                showSelection={false}
              />
            </div>

            {/* Stage Funnel & Cadre Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-4 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-editorial text-lg font-semibold text-[#004d2b]">Recruitment Stage Funnel</h2>
                  <button
                    type="button"
                    onClick={() => setNav('pipeline')}
                    className="text-xs font-bold text-[#006B3C] hover:underline cursor-pointer"
                  >
                    Open Pipeline
                  </button>
                </div>
                <div className="space-y-2.5">
                  {RECRUITMENT_STAGES.map((stage) => {
                    const count = analytics?.byStatus?.[stage] ?? 0;
                    const pct = totalApps > 0 ? Math.round((count / totalApps) * 100) : 0;
                    return (
                      <div key={stage} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#102419]">{stage}</span>
                          <span className="tabular-nums text-[#47594e]">
                            <strong className="text-[#004d2b]">{count}</strong> ({pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[#edf3ef] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#006B3C] transition-all"
                            style={{ width: `${Math.max(pct, count > 0 ? 4 : 0)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-4 min-w-0">
                <h2 className="font-editorial text-lg font-semibold text-[#004d2b]">Cadre &amp; Screening Health</h2>
                <div className="space-y-3">
                  {['Academic Staff', 'Library Staff', 'Non-Teaching Staff'].map((cat) => {
                    const count = analytics?.byCategory?.[cat] ?? 0;
                    const pct = totalApps > 0 ? Math.round((count / totalApps) * 100) : 0;
                    return (
                      <div key={cat} className="p-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6] flex items-center justify-between">
                        <span className="text-xs font-bold text-[#004d2b]">{cat}</span>
                        <span className="text-xs font-bold tabular-nums text-[#102419]">
                          {count} <span className="text-[#47594e] font-normal">({pct}%)</span>
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-[#e3ece6] space-y-2">
                  <div className="text-xs font-bold text-[#47594e]">Automated Eligibility Distribution</div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {(['Meets Criteria', 'Needs Review', 'Below Minimum'] as const).map((flag) => (
                      <div key={flag} className={`p-2.5 rounded-xl border ${eligibilityBadgeClass(flag)}`}>
                        <div className="text-lg font-bold tabular-nums">
                          {analytics?.byEligibility?.[flag] ?? 0}
                        </div>
                        <div className="text-[10px] font-semibold leading-tight">{flag}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Federal Character Geopolitical Zone & State Distribution */}
            <div className="bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-editorial text-lg font-semibold text-[#004d2b]">
                    Federal Character &amp; Geopolitical Distribution
                  </h2>
                  <p className="text-xs text-[#47594e]">
                    Real-time state and geopolitical zone spread for Federal Character Commission compliance reporting.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openPrintableApcSheet(filteredApps, 'Federal Character & A&PC Master Register', effectiveBlindMode)}
                  disabled={filteredApps.length === 0}
                  className="min-h-[38px] px-3.5 rounded-xl bg-[#e8f5ee] hover:bg-[#d4ebde] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print A4 Register
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {['South-South', 'South-East', 'South-West', 'North-Central', 'North-East', 'North-West'].map((zone) => {
                  const cnt = analytics?.byZone?.[zone] ?? 0;
                  const pct = totalApps > 0 ? Math.round((cnt / totalApps) * 100) : 0;
                  return (
                    <div key={zone} className="p-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6]">
                      <div className="text-[11px] font-semibold text-[#47594e]">{zone}</div>
                      <div className="text-xl font-bold text-[#004d2b] tabular-nums mt-0.5">{cnt}</div>
                      <div className="text-[10px] text-[#47594e]">{pct}% of pool</div>
                    </div>
                  );
                })}
              </div>

              {analytics && Object.keys(analytics.byState).length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {Object.entries(analytics.byState)
                    .slice(0, 14)
                    .map(([st, count]) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setStateFilter(st);
                          setNav('pipeline');
                        }}
                        className="px-3 py-1.5 rounded-full bg-white border border-[#c5d9cd] hover:border-[#004d2b] text-xs font-semibold text-[#102419] cursor-pointer"
                      >
                        {st}: <strong className="text-[#004d2b] tabular-nums">{count}</strong>
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== PIPELINE TAB ==================== */}
        {nav === 'pipeline' && (
          <div className="space-y-4">
            {/* Multi-Facet Filter Bar */}
            <div className="bg-white rounded-2xl border border-[#d3e0d7] p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5">
                <div className="lg:col-span-4 relative">
                  <Search className="w-4 h-4 text-[#47594e] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search Ref ID, name, position, department..."
                    className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-white border border-[#c5d9cd] text-xs"
                  />
                </div>
                <select
                  value={cadreFilter}
                  onChange={(e) => setCadreFilter(e.target.value)}
                  className="lg:col-span-2 min-h-[40px] px-2.5 rounded-xl bg-white border border-[#c5d9cd] text-xs"
                >
                  <option value="ALL">All Cadres</option>
                  <option value="Academic Staff">Academic Staff</option>
                  <option value="Library Staff">Library Staff</option>
                  <option value="Non-Teaching Staff">Non-Teaching Staff</option>
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="lg:col-span-2 min-h-[40px] px-2.5 rounded-xl bg-white border border-[#c5d9cd] text-xs"
                >
                  <option value="ALL">All Stages</option>
                  {RECRUITMENT_STAGES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <select
                  value={eligFilter}
                  onChange={(e) => setEligFilter(e.target.value)}
                  className="lg:col-span-2 min-h-[40px] px-2.5 rounded-xl bg-white border border-[#c5d9cd] text-xs"
                >
                  <option value="ALL">All Eligibility</option>
                  <option value="Meets Criteria">Meets Criteria</option>
                  <option value="Needs Review">Needs Review</option>
                  <option value="Below Minimum">Below Minimum</option>
                </select>
                <select
                  value={stateFilter}
                  onChange={(e) => setStateFilter(e.target.value)}
                  className="lg:col-span-2 min-h-[40px] px-2.5 rounded-xl bg-white border border-[#c5d9cd] text-xs"
                >
                  <option value="ALL">All States</option>
                  {NIGERIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#edf3ef]">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#47594e]">
                  <Filter className="w-3.5 h-3.5 text-[#004d2b]" />
                  <span>
                    Showing <strong className="text-[#004d2b] tabular-nums">{filteredApps.length}</strong> of {apps.length}
                  </span>
                  <select
                    value={deptFilter}
                    onChange={(e) => setDeptFilter(e.target.value)}
                    className="min-h-[34px] px-2.5 rounded-lg bg-[#f5f8f6] border border-[#c5d9cd] text-xs"
                  >
                    <option value="ALL">All Departments</option>
                    {HIRING_DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  {(search || cadreFilter !== 'ALL' || statusFilter !== 'ALL' || eligFilter !== 'ALL' || stateFilter !== 'ALL' || deptFilter !== 'ALL') && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearch('');
                        setCadreFilter('ALL');
                        setStatusFilter('ALL');
                        setEligFilter('ALL');
                        setStateFilter('ALL');
                        setDeptFilter('ALL');
                      }}
                      className="text-xs font-bold text-[#006B3C] hover:underline cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openPrintableApcSheet(filteredApps, 'Filtered A&PC Shortlisting Sheet', effectiveBlindMode)}
                    disabled={filteredApps.length === 0}
                    className="min-h-[34px] px-3 rounded-lg bg-[#faf6ea] border border-[#e8d9b0] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print A4 Pack
                  </button>
                  <div className="inline-flex rounded-lg border border-[#c5d9cd] overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => setViewMode('table')}
                      className={`min-h-[34px] px-3 text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                        viewMode === 'table' ? 'bg-[#004d2b] text-white' : 'text-[#47594e]'
                      }`}
                    >
                      <LayoutList className="w-3.5 h-3.5" /> Table
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('kanban')}
                      className={`min-h-[34px] px-3 text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                        viewMode === 'kanban' ? 'bg-[#004d2b] text-white' : 'text-[#47594e]'
                      }`}
                    >
                      <Kanban className="w-3.5 h-3.5" /> Board
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bulk Actions Bar */}
            {selectedIds.length > 0 && (
              <div className="bg-[#062516] text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-bold">
                  <span className="text-[#e8b84b] tabular-nums">{selectedIds.length}</span> candidate(s) selected
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={bulkTargetStatus}
                    onChange={(e) => setBulkTargetStatus(e.target.value)}
                    className="min-h-[36px] px-3 rounded-lg bg-white text-[#102419] text-xs font-bold"
                  >
                    {RECRUITMENT_STAGES.map((st) => (
                      <option key={st} value={st}>
                        Move to: {st}
                      </option>
                    ))}
                  </select>
                  <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={bulkNotify}
                      onChange={(e) => setBulkNotify(e.target.checked)}
                      className="accent-[#e8b84b]"
                    />
                    Email candidates
                  </label>
                  <button
                    type="button"
                    disabled={bulkSaving}
                    onClick={() => void handleBulkStatus()}
                    className="min-h-[36px] px-4 rounded-lg bg-[#C8962A] hover:bg-[#b58420] text-[#062516] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {bulkSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                    Apply Bulk Action
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="text-xs text-[#b8d4c5] hover:text-white underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}

            {/* Table View */}
            {viewMode === 'table' && (
              <PremiumApplicationsTable
                apps={filteredApps}
                loading={loading}
                blindMode={effectiveBlindMode}
                sortOrder={sortOrder}
                onToggleSortOrder={() => setSortOrder((s) => (s === 'newest' ? 'oldest' : 'newest'))}
                selectedIds={selectedIds}
                onToggleSelectAll={toggleSelectAll}
                onToggleSelectOne={toggleSelectOne}
                onOpenDossier={(refId) => setSelectedRefId(refId)}
                showSelection
              />
            )}

            {/* Kanban Board View */}
            {viewMode === 'kanban' && (
              <div className="flex gap-3.5 overflow-x-auto pb-3">
                {RECRUITMENT_STAGES.map((stage) => {
                  const colApps = filteredApps.filter((a) => a.status === stage);
                  return (
                    <div
                      key={stage}
                      className="w-72 shrink-0 bg-white rounded-2xl border border-[#d3e0d7] flex flex-col max-h-[680px]"
                    >
                      <div className="px-4 py-3 border-b border-[#edf3ef] flex items-center justify-between">
                        <span className="text-xs font-bold text-[#004d2b]">{stage}</span>
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#e8f5ee] text-[#004d2b] tabular-nums">
                          {colApps.length}
                        </span>
                      </div>
                      <div className="p-2.5 space-y-2.5 overflow-y-auto flex-1">
                        {colApps.length === 0 ? (
                          <div className="p-4 text-center text-[11px] text-[#47594e]">No candidates in stage</div>
                        ) : (
                          colApps.map((app) => (
                            <button
                              key={app.refId}
                              type="button"
                              onClick={() => setSelectedRefId(app.refId)}
                              className="w-full text-left p-3 rounded-xl bg-[#f8fbf9] hover:bg-[#e8f5ee] border border-[#dce7e0] space-y-1.5 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-mono text-[10px] font-bold text-[#47594e]">{app.refId}</span>
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${eligibilityBadgeClass(app.eligibilityStatus)}`}
                                >
                                  {app.eligibilityScore}%
                                </span>
                              </div>
                              <div className="text-xs font-bold text-[#004d2b] truncate">
                                {effectiveBlindMode ? `Candidate ${app.refId}` : app.fullName}
                              </div>
                              <div className="text-[11px] text-[#102419] truncate">{app.position}</div>
                              <div className="text-[10px] text-[#47594e] flex items-center justify-between pt-1">
                                <span>{app.highestQualification}</span>
                                {app.compositeScore !== null && (
                                  <strong className="text-[#004d2b] tabular-nums">{app.compositeScore.toFixed(1)}/5</strong>
                                )}
                              </div>
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================== AUDIT & EMAIL LOGS TAB ==================== */}
        {nav === 'audit' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-3 min-w-0">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-lg font-semibold text-[#004d2b]">Immutable Audit Trail</h2>
                <button
                  type="button"
                  onClick={() => void loadAuditAndEmails()}
                  className="text-xs font-bold text-[#006B3C] cursor-pointer"
                >
                  {auditLoading ? 'Loading...' : 'Refresh'}
                </button>
              </div>
              <div className="space-y-2 max-h-[560px] overflow-y-auto">
                {auditLogs.length === 0 ? (
                  <p className="text-xs text-[#47594e] py-6 text-center">No audit events recorded yet.</p>
                ) : (
                  auditLogs.map((log) => (
                    <div key={log.id} className="p-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6] text-xs space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#004d2b]">{log.action.replace(/_/g, ' ')}</span>
                        <span className="text-[10px] text-[#47594e]">{formatDateTime(log.created_at)}</span>
                      </div>
                      <div className="text-[#102419]">{log.details}</div>
                      <div className="text-[11px] text-[#47594e]">
                        {log.actor_name} ({log.actor_role}) {log.app_ref_id ? `· ${log.app_ref_id}` : ''}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#d3e0d7] p-5 space-y-3 min-w-0">
              <h2 className="font-editorial text-lg font-semibold text-[#004d2b]">Transactional Email Delivery Log</h2>
              <div className="space-y-2 max-h-[560px] overflow-y-auto">
                {emailLogs.length === 0 ? (
                  <p className="text-xs text-[#47594e] py-6 text-center">No emails dispatched yet.</p>
                ) : (
                  emailLogs.map((em) => (
                    <div key={em.id} className="p-3 rounded-xl bg-[#f5f8f6] border border-[#e3ece6] text-xs space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-[#004d2b] truncate">{em.recipient}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            em.status === 'sent'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {em.status} · {em.transport}
                        </span>
                      </div>
                      <div className="text-[#102419] font-medium truncate">{em.subject}</div>
                      {em.error_message && <div className="text-[11px] text-amber-900">{em.error_message}</div>}
                      <div className="flex items-center justify-between text-[10px] text-[#47594e]">
                        <span>{formatDateTime(em.created_at)}</span>
                        <button
                          type="button"
                          onClick={() => void handleResendEmail(em.id)}
                          className="font-bold text-[#006B3C] hover:underline cursor-pointer"
                        >
                          Resend
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== SMTP SETTINGS TAB ==================== */}
        {nav === 'smtp' && isPrivileged && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <form onSubmit={handleSaveSmtp} className="lg:col-span-8 bg-white rounded-2xl border border-[#d3e0d7] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#edf3ef]">
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#004d2b]">
                    Official SMTP Mail Transport
                  </h2>
                  <p className="text-xs text-[#47594e]">
                    Configure <code className="font-mono text-[#006B3C]">recruitment@fuatech.edu.ng</code> once created on cPanel/Microsoft 365.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#004d2b] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={smtp.enabled}
                    onChange={(e) => setSmtp((prev) => ({ ...prev, enabled: e.target.checked }))}
                    className="w-4 h-4 accent-[#004d2b]"
                  />
                  Enable Authenticated SMTP
                </label>
              </div>

              {smtpLoading ? (
                <div className="py-8 text-center text-xs text-[#47594e]">Loading server SMTP configuration...</div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-6 space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">SMTP Host</label>
                      <input
                        type="text"
                        value={smtp.host}
                        onChange={(e) => setSmtp((p) => ({ ...p, host: e.target.value }))}
                        placeholder="mail.fuatech.edu.ng or smtp.office365.com"
                        className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#c5d9cd] text-sm"
                      />
                    </div>
                    <div className="sm:col-span-3 space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Port</label>
                      <input
                        type="number"
                        value={smtp.port}
                        onChange={(e) => setSmtp((p) => ({ ...p, port: Number(e.target.value) || 465 }))}
                        className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#c5d9cd] text-sm"
                      />
                    </div>
                    <div className="sm:col-span-3 space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Encryption</label>
                      <select
                        value={smtp.encryption}
                        onChange={(e) => setSmtp((p) => ({ ...p, encryption: e.target.value as 'ssl' | 'tls' | 'none' }))}
                        className="w-full min-h-[42px] px-3 rounded-xl border border-[#c5d9cd] text-sm"
                      >
                        <option value="ssl">SSL / SMTPS (465)</option>
                        <option value="tls">STARTTLS (587)</option>
                        <option value="none">None (25)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">SMTP Username</label>
                      <input
                        type="text"
                        value={smtp.username}
                        onChange={(e) => setSmtp((p) => ({ ...p, username: e.target.value }))}
                        placeholder="recruitment@fuatech.edu.ng"
                        className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#c5d9cd] text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">SMTP Password / App Password</label>
                      <input
                        type="password"
                        value={smtp.password}
                        onChange={(e) => setSmtp((p) => ({ ...p, password: e.target.value }))}
                        placeholder="Leave as ******** to keep existing password"
                        className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#c5d9cd] text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">From Email Address</label>
                      <input
                        type="email"
                        value={smtp.fromEmail}
                        onChange={(e) => setSmtp((p) => ({ ...p, fromEmail: e.target.value }))}
                        className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#c5d9cd] text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">From Display Name</label>
                      <input
                        type="text"
                        value={smtp.fromName}
                        onChange={(e) => setSmtp((p) => ({ ...p, fromName: e.target.value }))}
                        className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#c5d9cd] text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Primary Registry Inbox</label>
                      <input
                        type="email"
                        value={smtp.registryInbox}
                        onChange={(e) => setSmtp((p) => ({ ...p, registryInbox: e.target.value }))}
                        className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#c5d9cd] text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#004d2b] block">Secondary / Backup CC Inbox</label>
                      <input
                        type="email"
                        value={smtp.ccInbox}
                        onChange={(e) => setSmtp((p) => ({ ...p, ccInbox: e.target.value }))}
                        className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#c5d9cd] text-sm"
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#f5f8f6] border border-[#e3ece6] text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={smtp.fallbackToPhpMail}
                      onChange={(e) => setSmtp((p) => ({ ...p, fallbackToPhpMail: e.target.checked }))}
                      className="w-4 h-4 mt-0.5 accent-[#004d2b]"
                    />
                    <span>
                      <strong className="text-[#004d2b] block">Graceful Fallback to Server PHP mail()</strong>
                      If authenticated SMTP is temporarily unreachable or not yet provisioned, automatically fall back to cPanel&apos;s local mail transport and log the event.
                    </span>
                  </label>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={smtpSaving}
                      className="min-h-[42px] px-5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {smtpSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4 text-[#e8b84b]" />}
                      Save SMTP Configuration
                    </button>
                  </div>
                </>
              )}
            </form>

            <div className="lg:col-span-4 bg-white rounded-2xl border border-[#d3e0d7] p-6 space-y-4 h-fit">
              <div className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-[#004d2b]" />
                <h3 className="font-editorial text-lg font-semibold text-[#004d2b]">Send Verification Email</h3>
              </div>
              <p className="text-xs text-[#47594e]">
                Test your active SMTP or fallback configuration immediately and verify delivery in your inbox.
              </p>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#004d2b] block">Recipient Email</label>
                <input
                  type="email"
                  value={testEmailTo}
                  onChange={(e) => setTestEmailTo(e.target.value)}
                  placeholder="your-email@fuatech.edu.ng"
                  className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#c5d9cd] text-sm"
                />
              </div>
              <button
                type="button"
                disabled={testingSmtp}
                onClick={() => void handleTestSmtp()}
                className="w-full min-h-[42px] rounded-xl bg-[#faf6ea] hover:bg-[#f2e8cc] border border-[#e8d9b0] text-[#004d2b] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {testingSmtp ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                Dispatch Test Email
              </button>
            </div>
          </div>
        )}

        {/* ==================== RBAC USERS TAB ==================== */}
        {nav === 'users' && isPrivileged && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <form onSubmit={handleSaveUser} className="lg:col-span-5 bg-white rounded-2xl border border-[#d3e0d7] p-6 space-y-4 h-fit">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-[#004d2b]" />
                <h2 className="font-editorial text-lg font-semibold text-[#004d2b]">Add / Update Officer or Panelist</h2>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#004d2b] block">Full Name &amp; Title</label>
                  <input
                    required
                    type="text"
                    value={newUser.name}
                    onChange={(e) => setNewUser((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Prof. John Doe (Dean, Computing)"
                    className="w-full min-h-[40px] px-3 rounded-xl border border-[#c5d9cd] text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#004d2b] block">Institutional Email</label>
                  <input
                    required
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser((p) => ({ ...p, email: e.target.value }))}
                    placeholder="panelist@fuatech.edu.ng"
                    className="w-full min-h-[40px] px-3 rounded-xl border border-[#c5d9cd] text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#004d2b] block">Role</label>
                    <select
                      value={newUser.role}
                      onChange={(e) => setNewUser((p) => ({ ...p, role: e.target.value }))}
                      className="w-full min-h-[40px] px-2.5 rounded-xl border border-[#c5d9cd] text-xs"
                    >
                      <option value="Vice-Chancellor">Vice-Chancellor (Full Access)</option>
                      <option value="Registrar">Registrar (Full Access)</option>
                      <option value="HR Desk Officer">HR Desk Officer</option>
                      <option value="A&PC Panelist">A&amp;PC Panelist</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#004d2b] block">Cadre Scope</label>
                    <select
                      value={newUser.scopeCadre}
                      onChange={(e) => setNewUser((p) => ({ ...p, scopeCadre: e.target.value }))}
                      className="w-full min-h-[40px] px-2.5 rounded-xl border border-[#c5d9cd] text-xs"
                    >
                      <option value="ALL">All Cadres</option>
                      <option value="Academic Staff">Academic Staff</option>
                      <option value="Library Staff">Library Staff</option>
                      <option value="Non-Teaching Staff">Non-Teaching Staff</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#004d2b] block">Department Scope</label>
                  <select
                    value={newUser.scopeDepartment}
                    onChange={(e) => setNewUser((p) => ({ ...p, scopeDepartment: e.target.value }))}
                    className="w-full min-h-[40px] px-2.5 rounded-xl border border-[#c5d9cd] text-xs"
                  >
                    <option value="ALL">All Departments</option>
                    {HIRING_DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#004d2b] block">Password (min 8 chars)</label>
                  <input
                    type="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser((p) => ({ ...p, password: e.target.value }))}
                    placeholder="Required for new accounts"
                    className="w-full min-h-[40px] px-3 rounded-xl border border-[#c5d9cd] text-xs"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold text-[#102419] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newUser.blindReviewEnforced}
                    onChange={(e) => setNewUser((p) => ({ ...p, blindReviewEnforced: e.target.checked }))}
                    className="accent-[#004d2b]"
                  />
                  Enforce Blind Review (hide applicant identity)
                </label>
              </div>

              <button
                type="submit"
                disabled={savingUser}
                className="w-full min-h-[42px] rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {savingUser ? <Loader2 className="w-4 h-4 animate-spin" /> : <Users className="w-4 h-4 text-[#e8b84b]" />}
                Save Committee Account
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#d3e0d7] p-6 space-y-4">
              <h2 className="font-editorial text-lg font-semibold text-[#004d2b]">Authorised Recruitment Officers</h2>
              {usersLoading ? (
                <div className="py-8 text-center text-xs text-[#47594e]">Loading users...</div>
              ) : (
                <div className="space-y-2.5">
                  {hrUsers.map((u) => (
                    <div
                      key={u.id}
                      className="p-3.5 rounded-xl bg-[#f5f8f6] border border-[#e3ece6] flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#004d2b]">{u.name}</div>
                        <div className="text-[11px] text-[#47594e] break-all">
                          {u.email} · <strong>{u.role}</strong>
                        </div>
                        <div className="text-[10px] text-[#47594e] mt-0.5">
                          Scope: {u.scope_cadre} / {u.scope_department}
                          {u.blind_review_enforced === 1 ? ' · Blind Review Locked' : ''}
                        </div>
                      </div>
                      {!['admin@fuatech.edu.ng', 'youngdestinya@fuatech.edu.ng', 'vc@fuatech.edu.ng'].includes(u.email) && (
                        <button
                          type="button"
                          onClick={() => void handleDeleteUser(u.email)}
                          className="min-h-[32px] px-2.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Revoke
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Slide-Over Candidate Dossier Drawer */}
      {selectedApp && (
        <RecruitmentDossierDrawer
          app={selectedApp}
          token={session.token}
          actor={session.user}
          blindMode={effectiveBlindMode}
          onClose={() => setSelectedRefId(null)}
          onRefresh={loadApplications}
          onToast={showToast}
        />
      )}
    </div>
  );
};
