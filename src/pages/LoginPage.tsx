import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Mail,
  CheckCircle2,
  Receipt,
  ArrowRight,
  KeyRound,
  Building2,
  Landmark,
  Crown,
  ServerCog,
  GraduationCap,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { STAFF_ACCOUNTS, UserRole } from '../data/rbacAndDemoData';
import { UNIVERSITY_PROFILE, formatNaira } from '../data/fuatechData';
import { PrintableDocumentModal, PrintableDocType } from '../components/PrintableDocuments';
import { PasswordRecoveryModal } from '../components/PasswordRecoveryModal';

export const LoginPage: React.FC = () => {
  const { students, demoApp, loginWithCredentials, loginAsStaff, loginAsStudent } = usePortal();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [identifier, setIdentifier] = useState(demoApp.institutionalEmail || demoApp.appNo);
  const [passcode, setPasscode] = useState('FUATech2026');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTab, setActiveTab] = useState<'rbac' | 'rrr'>('rbac');
  const [recoveryOpen, setRecoveryOpen] = useState(false);

  useEffect(() => {
    const reqRole = searchParams.get('role') as UserRole | null;
    if (reqRole === 'global_admin') {
      const ga = STAFF_ACCOUNTS.find((a) => a.role === 'global_admin');
      if (ga) {
        setSelectedRole('global_admin');
        setIdentifier(ga.email);
        setPasscode('');
        setErrorMsg('');
        setTimeout(() => passwordInputRef.current?.focus(), 100);
      }
    }
  }, [searchParams]);

  // RRR Verification
  const [rrrQuery, setRrrQuery] = useState('3409-8825-7208');
  const [foundReceipt, setFoundReceipt] = useState<{ student: typeof students[0]; fee: typeof students[0]['fees'][0] } | null>(null);
  const [rrrNotFound, setRrrNotFound] = useState(false);
  const [printDoc, setPrintDoc] = useState<PrintableDocType | null>(null);

  const roleCards: {
    role: UserRole;
    label: string;
    short: string;
    icon: React.FC<{ className?: string }>;
    email: string;
    pass: string;
    holder: string;
    scope: string;
  }[] = [
    {
      role: 'student',
      label: 'Student / Applicant',
      short: 'Student',
      icon: GraduationCap,
      email: demoApp.institutionalEmail || demoApp.appNo,
      pass: 'FUATech2026',
      holder: demoApp.fullName,
      scope: 'Strictly scoped to Personal Student Dashboard, Fees, Form 01 Course Reg & Digital LMS.',
    },
    ...STAFF_ACCOUNTS.map((s) => ({
      role: s.role as UserRole,
      label: s.role === 'bursary' ? 'Financial Management' : s.role === 'registry' ? 'Academic Registry' : s.role === 'vc' ? 'Vice-Chancellor' : 'Global Admin',
      short: s.role === 'bursary' ? 'Bursary' : s.role === 'registry' ? 'Registry' : s.role === 'vc' ? 'VC' : 'Admin',
      icon: s.role === 'bursary' ? Landmark : s.role === 'registry' ? Building2 : s.role === 'vc' ? Crown : ServerCog,
      email: s.email,
      pass: s.passcode,
      holder: s.fullName,
      scope: s.permissions[0],
    })),
  ];

  const handleSelectRoleCard = (card: typeof roleCards[0]) => {
    setSelectedRole(card.role);
    setIdentifier(card.email);
    if (card.role === 'global_admin') {
      // Pre-fill username only; password must be entered manually for Global Admin
      setPasscode('');
      setTimeout(() => passwordInputRef.current?.focus(), 60);
    } else {
      setPasscode(card.pass);
    }
    setErrorMsg('');
  };

  const rawRedirect = searchParams.get('redirect') || '';
  const postLoginPath =
    rawRedirect.startsWith('/') && !rawRedirect.startsWith('//') ? rawRedirect : '/portal';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginWithCredentials(identifier, passcode);
    if (!res.ok) {
      setErrorMsg(res.message);
      return;
    }
    setErrorMsg('');
    navigate(postLoginPath);
  };

  const handleInstantRoleLaunch = (role: UserRole) => {
    if (role === 'global_admin') {
      const ga = STAFF_ACCOUNTS.find((a) => a.role === 'global_admin');
      setSelectedRole('global_admin');
      setIdentifier(ga?.email || 'youngdestinya@fuatech.edu.ng');
      setPasscode('');
      setErrorMsg('Enter your Tier-0 Global Admin password to sign in.');
      setTimeout(() => passwordInputRef.current?.focus(), 60);
      return;
    }
    if (role === 'student') {
      loginAsStudent(demoApp.matricNo || 'demo-applicant');
    } else {
      loginAsStaff(role);
    }
    navigate(role === 'student' ? postLoginPath : '/portal');
  };

  const handleVerifyRRR = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = rrrQuery.trim();
    for (const s of students) {
      const f = s.fees.find((item) => item.rrr === cleaned);
      if (f) {
        setFoundReceipt({ student: s, fee: f });
        setRrrNotFound(false);
        return;
      }
    }
    setFoundReceipt(null);
    setRrrNotFound(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="bg-[#004d2b] text-white rounded-2xl p-6 sm:p-8 border border-[#C8962A]/60 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-white p-1 ring-2 ring-[#C8962A] shrink-0">
              <img src="/fuatech-logo.png" alt="FUATech Seal" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#e8b84b]">
                Role-Based Access Control (RBAC) Gateway
              </div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold mt-0.5">
                FUATech EduERP Unified Sign-In — {UNIVERSITY_PROFILE.session}
              </h1>
              <p className="text-xs text-[#C2D8CE] mt-1">
                Sign in with your institutional role account. Students only access their personal Student Dashboard & LMS.
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('rbac')}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'rbac' ? 'bg-[#C8962A] text-[#004d2b]' : 'bg-white/10 text-white'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" /> Role Sign-In
            </button>
            <button
              onClick={() => setActiveTab('rrr')}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'rrr' ? 'bg-[#C8962A] text-[#004d2b]' : 'bg-white/10 text-white'
              }`}
            >
              <Receipt className="w-3.5 h-3.5" /> Verify Remita RRR
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'rbac' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 5 RBAC Role Accounts Selector */}
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#9a701c]">
              1. Select Institutional Role Account (Click to Autofill or Launch)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {roleCards.map((card) => {
                const Icon = card.icon;
                const active = selectedRole === card.role;
                return (
                  <div
                    key={card.role}
                    onClick={() => handleSelectRoleCard(card)}
                    className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                      active
                        ? 'bg-[#004d2b] text-white border-[#C8962A] shadow-lg'
                        : 'bg-white border-[#E2DAC7] hover:border-[#006B3C]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${active ? 'bg-[#C8962A] text-[#004d2b]' : 'bg-[#006B3C]/10 text-[#006B3C]'}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${active ? 'bg-white/15 text-[#e8b84b]' : 'bg-[#f5f5f2] text-[#9a701c]'}`}>
                          {card.role.replace('_', ' ')}
                        </span>
                      </div>
                      <div className="font-bold text-sm mt-2.5">{card.label}</div>
                      <div className={`text-xs font-semibold ${active ? 'text-[#e8b84b]' : 'text-[#006B3C]'}`}>{card.holder}</div>
                      <p className={`text-[11px] mt-1.5 leading-relaxed ${active ? 'text-[#C6D8CF]' : 'text-[#5B6F65]'}`}>
                        {card.scope}
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-current/10 flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono truncate opacity-85">{card.email}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleInstantRoleLaunch(card.role);
                        }}
                        className={`px-2.5 py-1 rounded-lg font-extrabold shrink-0 cursor-pointer ${
                          active ? 'bg-[#C8962A] text-[#004d2b]' : 'bg-[#006B3C] text-white'
                        }`}
                      >
                        {card.role === 'global_admin' ? 'Enter Password →' : 'Enter →'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Other 6 Faculty Student Demo Accounts */}
            <div className="bg-[#FCFBF7] rounded-2xl border border-[#E2DAC7] p-5">
              <div className="text-xs font-extrabold uppercase text-[#004d2b] mb-2">
                Or Sign In as Any of the 6 Faculty Scholars (Strictly Scoped Student View):
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {students.slice(0, 6).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      loginAsStudent(s.id);
                      navigate('/portal');
                    }}
                    className="text-left p-2.5 rounded-xl bg-white border border-[#E5DEC9] hover:border-[#006B3C] text-xs cursor-pointer flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[#004d2b] truncate">{s.fullName}</div>
                      <div className="font-mono text-[10px] text-[#006B3C] truncate">{s.email}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#004d2b] text-[#e8b84b] text-[10px] font-bold shrink-0">
                      {s.facultyCode}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Credential Sign-In Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-5 bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#EFECE3]">
              <div>
                <h2 className="font-bold text-xl text-[#004d2b]">EduERP Sign-In</h2>
                <p className="text-xs text-[#525e57] mt-0.5">Role-verified session authentication</p>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-[#006B3C] text-[11px] font-bold">
                <Lock className="w-3 h-3" /> RBAC Active
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#004d2b] mb-1.5">
                Institutional Email / Matric No / App No
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#5B6F65] absolute left-3.5 top-3.5" />
                <input
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#D4CCB8] focus:border-[#006B3C] outline-none text-sm font-mono"
                />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <label className="block text-xs font-bold text-[#004d2b]">
                  {selectedRole === 'global_admin' ? 'Global Admin Password (Manual Entry Required)' : 'Institutional Passcode'}
                </label>
                <button
                  type="button"
                  onClick={() => setRecoveryOpen(true)}
                  className="text-xs font-bold text-[#006B3C] hover:underline cursor-pointer"
                >
                  Forgot Password Retrieval?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#5B6F65] absolute left-3.5 top-3.5" />
                <input
                  ref={passwordInputRef}
                  type="password"
                  required
                  value={passcode}
                  placeholder={selectedRole === 'global_admin' ? 'Enter Global Admin password...' : '••••••••'}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#D4CCB8] focus:border-[#006B3C] outline-none text-sm"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <span>Authenticate & Launch EduERP</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] text-[11px] text-[#3C5247] space-y-1">
              <div className="font-bold text-[#004d2b] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#006B3C]" /> Institutional Access Reference:
              </div>
              <div>• Student / Applicant: <code>FUATech2026</code> (Pre-filled)</div>
              <div>• Financial Management: <code>bursar@fuatech.edu.ng</code> / <code>BURSARY2026</code></div>
              <div>• Academic Registry: <code>registrar@fuatech.edu.ng</code> / <code>REGISTRY2026</code></div>
              <div>• Vice-Chancellor: <code>vc@fuatech.edu.ng</code> / <code>VC2026</code></div>
              <div>• Global Admin: <code>youngdestinya@fuatech.edu.ng</code> (<strong>Manual password required</strong>)</div>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm max-w-3xl mx-auto">
          <h2 className="font-bold text-xl text-[#004d2b]">eBursary Collect™ — Remita RRR Verification</h2>
          <p className="text-xs text-[#525e57] mt-1">
            Verify any FUATech Remita Retrieval Reference (RRR), Paystack, or Flutterwave payment and print an official Bursary e-Receipt.
          </p>
          <form onSubmit={handleVerifyRRR} className="mt-5 flex flex-col sm:flex-row gap-3">
            <input
              value={rrrQuery}
              onChange={(e) => setRrrQuery(e.target.value)}
              placeholder="Enter Remita RRR (e.g. 3409-8825-7208)"
              className="flex-1 px-4 py-3 rounded-xl border border-[#D4CCB8] text-sm font-mono"
            />
            <button type="submit" className="px-6 py-3 rounded-xl bg-[#006B3C] text-white text-sm font-bold cursor-pointer">
              Verify RRR
            </button>
          </form>
          {rrrNotFound && <div className="mt-4 p-3 rounded-xl bg-amber-50 text-xs font-bold text-amber-900">RRR not found.</div>}
          {foundReceipt && (
            <div className="mt-5 p-5 rounded-xl bg-[#f5f5f2] border-2 border-[#006B3C] space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-[#006B3C] flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> PAID & RECONCILED
                </span>
                <strong className="text-lg">{formatNaira(foundReceipt.fee.amount)}</strong>
              </div>
              <div><strong>{foundReceipt.student.fullName}</strong> ({foundReceipt.student.matricNo}) — {foundReceipt.fee.description}</div>
              <button
                onClick={() => setPrintDoc({ kind: 'receipt', student: foundReceipt.student, fee: foundReceipt.fee })}
                className="px-4 py-2 rounded-xl bg-[#004d2b] text-white font-bold cursor-pointer"
              >
                Print Official Bursary e-Receipt
              </button>
            </div>
          )}
        </div>
      )}

      <PrintableDocumentModal doc={printDoc} onClose={() => setPrintDoc(null)} />

      <PasswordRecoveryModal
        open={recoveryOpen}
        initialIdentifier={identifier}
        onClose={() => setRecoveryOpen(false)}
        onResetComplete={(recoveredId) => {
          if (recoveredId) setIdentifier(recoveredId);
          setPasscode('');
          setErrorMsg('');
          setTimeout(() => passwordInputRef.current?.focus(), 80);
        }}
      />
    </div>
  );
};
