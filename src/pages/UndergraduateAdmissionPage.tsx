import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { PORTAL_SITE_ORIGIN } from '../config/siteConfig';
import {
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  CreditCard,
  FileText,
  Printer,
  ArrowRight,
  GraduationCap,
  Sparkles,
  UserCheck,
  Building2,
  Upload,
  Lock,
  MessageSquare,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { UNIVERSITY_PROFILE, formatNaira } from '../data/fuatechData';

type WizardStep = 'guidelines' | 'account' | 'otp' | 'invoice' | 'login' | 'form' | 'submitted';

export const UndergraduateAdmissionPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    demoApp,
    updateDemoApp,
    verifyDemoOtp,
    payScreeningFee,
    submitDemoApplication,
    loginAsStudent,
    loginAsStaff,
  } = usePortal();

  const initialStep: WizardStep = demoApp.submitted
    ? 'submitted'
    : demoApp.screeningPaid
    ? 'form'
    : 'guidelines';

  const [step, setStep] = useState<WizardStep>(initialStep);
  const [otpInput, setOtpInput] = useState('');
  const [showSmsToast, setShowSmsToast] = useState(false);
  const [gateway, setGateway] = useState<'Remita TSA' | 'Paystack' | 'Flutterwave'>('Remita TSA');
  const [loginAppNo, setLoginAppNo] = useState(demoApp.appNo);
  const [loginSurname, setLoginSurname] = useState(demoApp.surname);
  const [formSection, setFormSection] = useState<'bio' | 'jamb' | 'olevel' | 'passport'>('bio');
  const [printMode, setPrintMode] = useState<'none' | 'regform' | 'receipt'>('none');
  const [errorMsg, setErrorMsg] = useState('');

  const utmeTotal = demoApp.utmeSubjects.reduce((sum, s) => sum + Number(s.score || 0), 0);

  const stepsRail: { id: WizardStep; num: string; label: string }[] = [
    { id: 'guidelines', num: '01', label: 'Guidelines' },
    { id: 'account', num: '02', label: 'Create Account' },
    { id: 'otp', num: '03', label: 'SMS OTP' },
    { id: 'invoice', num: '04', label: 'Screening Fee' },
    { id: 'login', num: '05', label: 'Applicant Login' },
    { id: 'form', num: '06', label: 'JAMB & O’Level' },
    { id: 'submitted', num: '07', label: 'Submitted' },
  ];

  const stepIndex = stepsRail.findIndex((s) => s.id === step);

  const handleAccountNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
    setShowSmsToast(true);
  };

  const handleConfirmOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput.trim() !== demoApp.otpCode) {
      setErrorMsg(`Invalid OTP. Click "Autofill OTP (${demoApp.otpCode})" in the simulated SMS toast.`);
      return;
    }
    setErrorMsg('');
    verifyDemoOtp();
    setShowSmsToast(false);
    setStep('invoice');
  };

  const handlePayScreening = () => {
    payScreeningFee(gateway);
  };

  const handleApplicantLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      loginAppNo.trim().toUpperCase() !== demoApp.appNo.toUpperCase() ||
      loginSurname.trim().toLowerCase() !== demoApp.surname.toLowerCase()
    ) {
      setErrorMsg(`Use Registration Number ${demoApp.appNo} and Surname "${demoApp.surname}".`);
      return;
    }
    setErrorMsg('');
    setStep('form');
  };

  const handleSubmitFinal = (e: React.FormEvent) => {
    e.preventDefault();
    if (utmeTotal < 220) {
      setErrorMsg('UTME Total must meet or exceed the 220 cut-off for Faculty of Computing & Digital Transformation.');
      return;
    }
    setErrorMsg('');
    submitDemoApplication();
    setStep('submitted');
  };

  const triggerPrintDocument = (kind: 'regform' | 'receipt') => {
    setPrintMode(kind);
    setTimeout(() => {
      window.print();
      setTimeout(() => setPrintMode('none'), 300);
    }, 100);
  };

  return (
    <div className="pb-14">
      {/* Simulated Live SMS OTP Toast (AUE Pattern) */}
      {showSmsToast && (
        <div className="no-print fixed top-20 right-4 z-50 max-w-sm w-[calc(100vw-2rem)] bg-[#004d2b] text-white border-2 border-[#C8962A] rounded-2xl p-4 shadow-2xl">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#e8b84b]">
              <MessageSquare className="w-4 h-4" /> FUATech SMS OTP GATEWAY
            </div>
            <button onClick={() => setShowSmsToast(false)} className="text-xs text-[#9AB5A8] hover:text-white cursor-pointer">
              ✕
            </button>
          </div>
          <p className="text-xs text-[#E4EFE9] mt-2 leading-relaxed">
            <strong>FUATech EduERP:</strong> Your Undergraduate Admissions verification OTP for{' '}
            <span className="font-mono">{demoApp.phone}</span> is{' '}
            <strong className="text-[#e8b84b] text-sm font-mono">{demoApp.otpCode}</strong>.
          </p>
          <button
            onClick={() => setOtpInput(demoApp.otpCode)}
            className="mt-3 w-full py-2 rounded-xl bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-xs font-extrabold cursor-pointer"
          >
            Autofill OTP ({demoApp.otpCode})
          </button>
        </div>
      )}

      {/* Top Hero Banner */}
      <div className="no-print bg-[#004d2b] text-white border-b-4 border-[#C8962A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded bg-[#006B3C] border border-[#e8b84b]/60 text-[#e8b84b] font-extrabold uppercase text-[10px]">
                  2026/2027 Undergraduate Admission • OPEN
                </span>
                <span className="text-[#C4D9CF]">Office of the Registrar • JAMB CAPS Synchronised</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold mt-1.5">
                FUATech EduERP — Undergraduate Admission Portal
              </h1>
              <p className="text-xs sm:text-sm text-[#C2D8CE] mt-1 max-w-2xl">
                Official 2026/2027 admissions workflow for <strong>Faculty of Computing and Digital Transformation</strong> —{' '}
                <strong>B.Sc. Computer Science & Digital Agri-Systems</strong> (UTME Cut-Off: 220).
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                onClick={() => setStep('login')}
                className="px-4 py-2.5 rounded-xl border border-[#C8962A]/70 text-[#EFE6CE] hover:bg-white/10 text-xs font-bold cursor-pointer"
              >
                Already Paid? Main Login
              </button>
              <button
                onClick={() => {
                  loginAsStudent('demo-applicant');
                  navigate('/portal');
                }}
                className="px-4 py-2.5 rounded-xl bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-xs font-extrabold cursor-pointer"
              >
                Track Status on Student Dashboard →
              </button>
            </div>
          </div>

          {/* 7-Step Horizontal Progress Stepper */}
          <div className="mt-6 pt-4 border-t border-white/15 flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {stepsRail.map((s, idx) => {
              const active = idx === stepIndex;
              const done = idx < stepIndex;
              return (
                <button
                  key={s.id}
                  onClick={() => setStep(s.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                    active
                      ? 'bg-[#C8962A] text-[#004d2b] shadow'
                      : done
                      ? 'bg-[#006B3C] text-white'
                      : 'bg-white/10 text-[#C6D8CF] hover:bg-white/20'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-80">{s.num}</span>
                  <span>{s.label}</span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#e8b84b]" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="no-print max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* STEP 1: OFFICIAL GUIDELINES & 10 STATUTORY STEPS */}
        {step === 'guidelines' && (
          <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#EFECE3]">
              <div>
                <div className="text-xs font-extrabold uppercase text-[#9a701c]">
                  Official Admission Guidelines • {UNIVERSITY_PROFILE.session} Session
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] mt-0.5">
                  Statutory Undergraduate Registration Procedure
                </h2>
              </div>
              <button
                onClick={() => setStep('account')}
                className="px-6 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer shadow-md shrink-0"
              >
                <GraduationCap className="w-4 h-4 text-[#e8b84b]" />
                Start Application (Computing & Digital Trans.) →
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#f5f5f2] border border-[#C8962A]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-[#1a1a1a]">
                <strong className="text-[#006B3C]">Applicant Profile Pre-Loaded:</strong>{' '}
                <strong>{demoApp.fullName}</strong> • JAMB Reg <code className="font-mono">{demoApp.jambRegNo}</code> •{' '}
                UTME Score <strong className="text-[#006B3C]">302 / 400</strong> • Target:{' '}
                <strong>B.Sc. Computer Science & Digital Agri-Systems (FCDT)</strong>.
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-[#006B3C] text-[11px] font-extrabold shrink-0">
                Meets 220 Cut-Off ✓
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {[
                '1. Confirm minimum JAMB UTME cut-off (220 for Faculty of Computing & Digital Transformation).',
                '2. Create an Applicant Account using exact names matching your JAMB Registration Slip.',
                '3. Verify mobile phone number via 6-digit SMS OTP gateway.',
                '4. Settle ₦15,000 Admission Screening Invoice via Remita TSA, Paystack, or Flutterwave.',
                '5. Obtain Official Application Registration Number (FUA-APP-2026-0041) & log in.',
                '6. Enter Bio-Data, UTME 4-Subject scores, 5+ O’Level credits (WAEC/NECO), and passport.',
                '7. Academic Registry screens JAMB CAPS & O’Level OCR and recommends Merit Admission.',
                '8. Vice-Chancellor grants Executive Approval and releases Offer of Provisional Admission.',
                '9. Accept Offer, pay Acceptance (₦35,000), Tuition (₦125,000) & Hostel fees reconciled by Bursary.',
                '10. Receive Matriculation No (FUAT2026CDT002), register Form 01 courses & begin FUATech LMS!',
              ].map((line, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-[#FCFBF7] border border-[#EFECE3] text-[#1F352B] leading-relaxed">
                  {line}
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => setStep('account')}
                className="px-6 py-3.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
              >
                Proceed to Step 02: Create Applicant Account <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: CREATE APPLICANT ACCOUNT */}
        {step === 'account' && (
          <form onSubmit={handleAccountNext} className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-5">
            <div>
              <div className="text-xs font-extrabold uppercase text-[#9a701c]">Undergraduate • Step 02</div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b]">Create Applicant Account</h2>
              <p className="text-xs text-[#525e57] mt-1">
                Enter your names exactly as they appear on your JAMB registration slip. Review or update your applicant details below.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-bold mb-1">Surname *</label>
                <input
                  required
                  value={demoApp.surname}
                  onChange={(e) => updateDemoApp({ surname: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8]"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">First Name *</label>
                <input
                  required
                  value={demoApp.firstName}
                  onChange={(e) => updateDemoApp({ firstName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8]"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Middle Name</label>
                <input
                  value={demoApp.middleName}
                  onChange={(e) => updateDemoApp({ middleName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8]"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Applicant Category *</label>
                <select
                  value={demoApp.category}
                  onChange={(e) => updateDemoApp({ category: e.target.value as typeof demoApp.category })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8] bg-white"
                >
                  <option value="Nigerian UTME">Nigerian UTME (JAMB Required)</option>
                  <option value="Direct Entry">Direct Entry (ND / A-Level)</option>
                  <option value="International">International Candidate</option>
                </select>
              </div>
              <div>
                <label className="block font-bold mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={demoApp.email}
                  onChange={(e) => updateDemoApp({ email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8]"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Mobile Number (for SMS OTP) *</label>
                <input
                  required
                  value={demoApp.phone}
                  onChange={(e) => updateDemoApp({ phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8] font-mono"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-wrap justify-between gap-3">
              <button type="button" onClick={() => setStep('guidelines')} className="px-4 py-2.5 rounded-xl border border-[#D4CCB8] text-xs font-bold cursor-pointer">
                ← Back
              </button>
              <button type="submit" className="px-6 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer">
                <Smartphone className="w-4 h-4" /> Get SMS Verification OTP →
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: SMS OTP VERIFICATION */}
        {step === 'otp' && (
          <form onSubmit={handleConfirmOtp} className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm max-w-xl mx-auto space-y-5">
            <div>
              <div className="text-xs font-extrabold uppercase text-[#9a701c]">Undergraduate • Step 03</div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b]">Verify Your Mobile Number</h2>
              <p className="text-xs text-[#525e57] mt-1">
                A 6-digit verification code was dispatched to <strong className="font-mono">{demoApp.phone}</strong>. Check the SMS OTP notification at the top right.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">Enter 6-Digit SMS OTP</label>
              <input
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                placeholder="482916"
                maxLength={6}
                className="w-full px-4 py-3.5 rounded-xl border-2 border-[#006B3C]/40 focus:border-[#006B3C] text-center text-2xl font-mono font-extrabold tracking-[0.4em] outline-none"
              />
            </div>

            {errorMsg && <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold">{errorMsg}</div>}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setOtpInput(demoApp.otpCode);
                  setErrorMsg('');
                }}
                className="px-4 py-2.5 rounded-xl bg-[#f5f5f2] border border-[#C8962A] text-[#6B4C10] text-xs font-bold cursor-pointer"
              >
                Quick Fill OTP ({demoApp.otpCode})
              </button>
              <button type="submit" className="flex-1 py-2.5 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer">
                Confirm OTP & Generate Invoice →
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: SCREENING FEE INVOICE & PAYMENT */}
        {step === 'invoice' && (
          <div className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm max-w-2xl mx-auto space-y-6">
            <div>
              <div className="text-xs font-extrabold uppercase text-[#9a701c]">Undergraduate • Step 04 · Remita TSA Invoice</div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b]">Application & Screening Fee Invoice</h2>
            </div>

            <div className="rounded-xl border border-[#E2DAC7] overflow-hidden text-xs">
              <div className="bg-[#004d2b] text-white px-4 py-3 flex justify-between font-bold">
                <span>Description</span>
                <span>Amount (₦)</span>
              </div>
              <div className="p-4 space-y-2.5 bg-[#FCFBF7]">
                <div className="flex justify-between">
                  <span>2026/2027 Undergraduate Screening & JAMB CAPS Processing Fee</span>
                  <strong className="tabular-nums">{formatNaira(15000)}</strong>
                </div>
                <div className="flex justify-between text-[#5B6F65]">
                  <span>Payment Gateway Processing Charge (Absorbed by University)</span>
                  <span>₦0</span>
                </div>
                <div className="pt-2.5 border-t border-[#DFD8C5] flex justify-between text-sm font-extrabold text-[#006B3C]">
                  <span>Total Amount Payable (RRR: {demoApp.screeningRRR})</span>
                  <span className="tabular-nums">{formatNaira(15000)}</span>
                </div>
              </div>
            </div>

            {!demoApp.screeningPaid ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-[#525e57]">Select Gateway:</span>
                  {(['Remita TSA', 'Paystack', 'Flutterwave'] as const).map((gw) => (
                    <button
                      key={gw}
                      onClick={() => setGateway(gw)}
                      className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                        gateway === gw ? 'bg-[#004d2b] text-[#e8b84b]' : 'bg-[#f5f5f2] text-[#004d2b]'
                      }`}
                    >
                      {gw}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handlePayScreening}
                  className="w-full py-3.5 rounded-xl bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <CreditCard className="w-4 h-4" /> Pay ₦15,000 via {gateway} (Simulate Verified Settlement)
                </button>
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-[#006B3C] space-y-4">
                <div className="flex items-center gap-2 text-[#006B3C] font-extrabold text-sm">
                  <CheckCircle2 className="w-5 h-5" /> Payment Confirmed — Application Number Issued!
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white p-4 rounded-xl border border-emerald-200">
                  <div>
                    <span className="text-[10px] uppercase text-[#5B6F65] block">Official Registration Number</span>
                    <strong className="font-mono text-base text-[#004d2b]">{demoApp.appNo}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#5B6F65] block">Login Password (Surname)</span>
                    <strong className="font-mono text-base text-[#006B3C]">{demoApp.surname}</strong>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => triggerPrintDocument('receipt')}
                    className="px-4 py-2.5 rounded-xl bg-white border border-[#006B3C] text-[#006B3C] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" /> Print Bursary Receipt
                  </button>
                  <button
                    onClick={() => {
                      setLoginAppNo(demoApp.appNo);
                      setLoginSurname(demoApp.surname);
                      setStep('login');
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer"
                  >
                    Proceed to Applicant Main Login →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 5: APPLICANT MAIN LOGIN */}
        {step === 'login' && (
          <form onSubmit={handleApplicantLogin} className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm max-w-xl mx-auto space-y-5">
            <div>
              <div className="text-xs font-extrabold uppercase text-[#9a701c]">Undergraduate • Step 05</div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b]">Applicant Main Login</h2>
              <p className="text-xs text-[#525e57] mt-1">
                Sign in with your issued Registration Number and Surname to complete your JAMB UTME & O’Level dossier.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Registration Number</label>
                <input
                  required
                  value={loginAppNo}
                  onChange={(e) => setLoginAppNo(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8] font-mono font-bold"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Password (Surname)</label>
                <input
                  required
                  value={loginSurname}
                  onChange={(e) => setLoginSurname(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8]"
                />
              </div>
            </div>

            {errorMsg && <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold">{errorMsg}</div>}

            <div className="p-3.5 rounded-xl bg-[#f5f5f2] border border-[#E2DAC7] flex items-center justify-between gap-2 text-xs">
              <div>
                <div className="font-bold text-[#004d2b]">Registered Computing Applicant:</div>
                <div className="font-mono text-[11px] text-[#006B3C]">
                  {demoApp.appNo} / {demoApp.surname}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLoginAppNo(demoApp.appNo);
                  setLoginSurname(demoApp.surname);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#004d2b] text-[#e8b84b] font-bold cursor-pointer"
              >
                Autofill
              </button>
            </div>

            <button type="submit" className="w-full py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-xs font-extrabold cursor-pointer">
              Login & Open Application Form →
            </button>
          </form>
        )}

        {/* STEP 6: COMPLETE MULTI-SECTION APPLICATION FORM (BIO, JAMB 302, O'LEVEL, PASSPORT) */}
        {step === 'form' && (
          <form onSubmit={handleSubmitFinal} className="bg-white rounded-2xl border border-[#E2DAC7] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EFECE3]">
              <div>
                <div className="text-xs font-extrabold uppercase text-[#9a701c]">
                  Application Ref: {demoApp.appNo} • Faculty of Computing & Digital Transformation
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b]">
                  Complete Undergraduate Admission Dossier
                </h2>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#004d2b] text-[#e8b84b] text-xs font-extrabold tabular-nums">
                UTME Total: {utmeTotal} / 400
              </div>
            </div>

            {/* Section Tabs */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {[
                { id: 'bio', label: '1. Bio-Data & Programme' },
                { id: 'jamb', label: `2. UTME (JAMB: ${utmeTotal})` },
                { id: 'olevel', label: `3. O'Level (${demoApp.olevelResults.length} Credits)` },
                { id: 'passport', label: '4. Passport & Submit' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFormSection(t.id as typeof formSection)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                    formSection === t.id ? 'bg-[#006B3C] text-white' : 'bg-[#f5f5f2] text-[#004d2b]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Sub-section 1: Bio & Programme */}
            {formSection === 'bio' && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold mb-1">Selected Faculty</label>
                    <input disabled value={demoApp.facultyName} className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD8C5] bg-[#f5f5f2] font-bold text-[#006B3C]" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Degree Programme</label>
                    <input disabled value={demoApp.programme} className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD8C5] bg-[#f5f5f2] font-bold text-[#004d2b]" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Date of Birth</label>
                    <input type="date" value={demoApp.dob} onChange={(e) => updateDemoApp({ dob: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8]" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Gender</label>
                    <select value={demoApp.gender} onChange={(e) => updateDemoApp({ gender: e.target.value as 'Male' | 'Female' })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8] bg-white">
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold mb-1">State of Origin</label>
                    <input value={demoApp.stateOfOrigin} onChange={(e) => updateDemoApp({ stateOfOrigin: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8]" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Local Government Area (LGA)</label>
                    <input value={demoApp.lga} onChange={(e) => updateDemoApp({ lga: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8]" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button type="button" onClick={() => setFormSection('jamb')} className="px-5 py-2.5 rounded-xl bg-[#004d2b] text-white font-bold cursor-pointer">
                    Next: JAMB UTME Scores →
                  </button>
                </div>
              </div>
            )}

            {/* Sub-section 2: JAMB UTME */}
            {formSection === 'jamb' && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold mb-1">JAMB Registration Number *</label>
                    <input
                      value={demoApp.jambRegNo}
                      onChange={(e) => updateDemoApp({ jambRegNo: e.target.value.toUpperCase() })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8] font-mono font-bold text-[#006B3C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">UTME Examination Year</label>
                    <input value={demoApp.utmeYear} onChange={(e) => updateDemoApp({ utmeYear: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CCB8]" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {demoApp.utmeSubjects.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] flex items-center justify-between gap-3">
                      <span className="font-bold text-[#004d2b]">{item.subject}</span>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={item.score}
                        onChange={(e) => {
                          const next = [...demoApp.utmeSubjects];
                          next[idx] = { ...next[idx], score: Math.min(100, Math.max(0, Number(e.target.value))) };
                          updateDemoApp({ utmeSubjects: next });
                        }}
                        className="w-20 px-2.5 py-1.5 rounded-lg border border-[#D4CCB8] text-center font-extrabold tabular-nums bg-white"
                      />
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                  <span className="font-bold text-[#006B3C]">
                    ✓ Verified JAMB UTME Aggregate Eligibility (Cut-off: 220)
                  </span>
                  <strong className="text-lg text-[#006B3C] tabular-nums">{utmeTotal} / 400</strong>
                </div>

                <div className="flex justify-between">
                  <button type="button" onClick={() => setFormSection('bio')} className="px-4 py-2 rounded-xl border border-[#D4CCB8] font-bold cursor-pointer">← Bio-Data</button>
                  <button type="button" onClick={() => setFormSection('olevel')} className="px-5 py-2.5 rounded-xl bg-[#004d2b] text-white font-bold cursor-pointer">Next: O'Level Results →</button>
                </div>
              </div>
            )}

            {/* Sub-section 3: O'Level WAEC/NECO */}
            {formSection === 'olevel' && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold mb-1">Exam Body</label>
                    <select value={demoApp.olevelType} onChange={(e) => updateDemoApp({ olevelType: e.target.value as typeof demoApp.olevelType })} className="w-full px-3 py-2 rounded-xl border border-[#D4CCB8] bg-white">
                      <option value="WAEC">WAEC (SSCE)</option>
                      <option value="NECO">NECO (SSCE)</option>
                      <option value="NABTEB">NABTEB</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Exam Year</label>
                    <input value={demoApp.olevelYear} onChange={(e) => updateDemoApp({ olevelYear: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#D4CCB8]" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Exam Number</label>
                    <input value={demoApp.olevelExamNo} onChange={(e) => updateDemoApp({ olevelExamNo: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#D4CCB8] font-mono" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {demoApp.olevelResults.map((r, i) => (
                    <div key={i} className="p-3 rounded-xl bg-[#FCFBF7] border border-[#E2DAC7] flex items-center justify-between">
                      <span className="font-semibold">{r.subject}</span>
                      <span className="px-2.5 py-0.5 rounded bg-[#006B3C] text-white font-extrabold">{r.grade}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between">
                  <button type="button" onClick={() => setFormSection('jamb')} className="px-4 py-2 rounded-xl border border-[#D4CCB8] font-bold cursor-pointer">← JAMB UTME</button>
                  <button type="button" onClick={() => setFormSection('passport')} className="px-5 py-2.5 rounded-xl bg-[#004d2b] text-white font-bold cursor-pointer">Next: Passport & Submit →</button>
                </div>
              </div>
            )}

            {/* Sub-section 4: Passport & Final Submit */}
            {formSection === 'passport' && (
              <div className="space-y-5 text-xs">
                <div className="p-5 rounded-2xl bg-[#f5f5f2] border border-[#E2DAC7] flex flex-col sm:flex-row items-center gap-5">
                  <div className="h-24 w-24 rounded-2xl bg-[#004d2b] text-[#e8b84b] font-editorial text-3xl font-bold flex items-center justify-center ring-4 ring-[#C8962A]/60 shadow-lg shrink-0">
                    {demoApp.passportInitials}
                  </div>
                  <div className="space-y-1 text-center sm:text-left">
                    <div className="inline-flex items-center gap-1 text-[#006B3C] font-extrabold">
                      <Upload className="w-3.5 h-3.5" /> Biometric Passport & Credentials Verified
                    </div>
                    <div className="font-bold text-sm text-[#004d2b]">{demoApp.fullName}</div>
                    <div className="text-[#525e57]">
                      JAMB {demoApp.jambRegNo} ({utmeTotal}/400) • {demoApp.olevelType} {demoApp.olevelYear} (6 Credits OCR Match)
                    </div>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 p-4 rounded-xl bg-[#FCFBF7] border border-[#D4CCB8] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={demoApp.declarationAccepted}
                    onChange={(e) => updateDemoApp({ declarationAccepted: e.target.checked })}
                    className="mt-0.5 accent-[#006B3C]"
                  />
                  <span className="leading-relaxed text-[#1F352B]">
                    I certify that all JAMB UTME ({utmeTotal}/400), O’Level, and biographical details submitted for{' '}
                    <strong>B.Sc. Computer Science & Digital Agri-Systems</strong> are authentic and verifiable on JAMB CAPS.
                  </span>
                </label>

                {errorMsg && <div className="p-3 rounded-xl bg-red-50 text-red-700 font-semibold">{errorMsg}</div>}

                <div className="flex flex-wrap justify-between gap-3">
                  <button type="button" onClick={() => setFormSection('olevel')} className="px-4 py-2.5 rounded-xl border border-[#D4CCB8] font-bold cursor-pointer">← O'Level</button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#006B3C] hover:bg-[#2B5826] text-white text-sm font-extrabold flex items-center gap-2 cursor-pointer shadow-lg"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#e8b84b]" /> Submit Completed Application →
                  </button>
                </div>
              </div>
            )}
          </form>
        )}

        {/* STEP 7: SUBMITTED CONFIRMATION + HANDOFF TO ACADEMIC REGISTRY / STUDENT PORTAL */}
        {step === 'submitted' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border-2 border-[#006B3C] p-6 sm:p-8 shadow-lg space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#EFECE3]">
                <div className="flex items-center gap-3.5">
                  <div className="h-14 w-14 rounded-2xl bg-emerald-100 text-[#006B3C] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#006B3C] text-[10px] font-extrabold uppercase">
                      Submitted • Synchronised to Academic Registry
                    </span>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] mt-0.5">
                      Application Submitted Successfully!
                    </h2>
                    <div className="text-xs text-[#525e57]">
                      {demoApp.fullName} • App No <strong className="font-mono">{demoApp.appNo}</strong> • UTME{' '}
                      <strong className="text-[#006B3C]">{utmeTotal}/400</strong>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => triggerPrintDocument('regform')}
                    className="px-3.5 py-2 rounded-xl bg-[#004d2b] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" /> Print Registration Form
                  </button>
                  <button
                    onClick={() => triggerPrintDocument('receipt')}
                    className="px-3.5 py-2 rounded-xl border border-[#006B3C] text-[#006B3C] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" /> Print Screening Receipt
                  </button>
                </div>
              </div>

              {/* Executive Presentation Handoff Box */}
              <div className="p-5 rounded-2xl bg-[#004d2b] text-white space-y-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#e8b84b]">
                  <Sparkles className="w-4 h-4" /> Next Institutional Workflow Steps
                </div>
                <p className="text-xs sm:text-sm text-[#D6EAE0] leading-relaxed">
                  <strong>{demoApp.fullName}</strong>’s application (<code className="text-[#F0D68A]">{demoApp.appNo}</code>) is now queued in the{' '}
                  <strong>Office of the Registrar (Academic Registry)</strong>. Continue the full-circle workflow by signing in as the Registrar to recommend Merit Admission to the Vice-Chancellor, or open the Student Dashboard!
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    onClick={() => {
                      loginAsStaff('registry');
                      navigate('/portal');
                    }}
                    className="py-3 px-4 rounded-xl bg-[#C8962A] hover:bg-[#C2A04E] text-[#004d2b] text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Building2 className="w-4 h-4" /> Next: Sign In as Registry →
                  </button>
                  <button
                    onClick={() => {
                      loginAsStaff('vc');
                      navigate('/portal');
                    }}
                    className="py-3 px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Lock className="w-4 h-4 text-[#e8b84b]" /> Sign In as Vice-Chancellor
                  </button>
                  <button
                    onClick={() => {
                      loginAsStudent('demo-applicant');
                      navigate('/portal');
                    }}
                    className="py-3 px-4 rounded-xl bg-[#006B3C] hover:bg-[#008f52] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <UserCheck className="w-4 h-4" /> Open Student Dashboard
                  </button>
                </div>
              </div>

              {/* Live Admission Event Log */}
              <div>
                <div className="text-xs font-extrabold uppercase text-[#004d2b] mb-2">
                  Live Admission Event Log ({demoApp.eventLog.length})
                </div>
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {demoApp.eventLog.map((ev, i) => (
                    <div key={i} className="p-3 rounded-xl bg-[#FCFBF7] border border-[#EFECE3] flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                      <div>
                        <strong className="text-[#006B3C]">{ev.actor}:</strong> {ev.message}
                      </div>
                      <span className="text-[10px] font-mono text-[#5B6F65] shrink-0">{ev.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Print-Only Registration Form / Screening Receipt */}
      {printMode !== 'none' && (
        <div className="print-protected print-only-sheet p-8 bg-white text-[#1a1a1a]">
          <div className="flex items-center justify-between border-b-2 border-[#006B3C] pb-4">
            <div className="flex items-center gap-3">
              <img src="/fuatech-logo.png" alt="FUATech" className="h-16 w-16 object-contain" />
              <div>
                <h1 className="font-editorial text-xl font-bold text-[#006B3C] uppercase">{UNIVERSITY_PROFILE.name}</h1>
                <p className="text-xs font-bold text-[#6B4C10] uppercase">
                  {printMode === 'regform'
                    ? '2026/2027 Official Undergraduate Admission Registration Form'
                    : 'Official Bursary Screening Fee Payment Receipt'}
                </p>
              </div>
            </div>
            <QRCodeSVG
              value={`${PORTAL_SITE_ORIGIN}/verify?id=${encodeURIComponent(demoApp.jambRegNo)}`}
              size={72}
              fgColor="#004d2b"
            />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-xs border border-[#C8BFA6] p-4 rounded-xl bg-[#f5f5f2]">
            <div><strong>Candidate:</strong> {demoApp.fullName}</div>
            <div><strong>App No:</strong> {demoApp.appNo}</div>
            <div><strong>JAMB Reg No:</strong> {demoApp.jambRegNo}</div>
            <div><strong>UTME Total:</strong> {utmeTotal} / 400</div>
            <div><strong>Faculty:</strong> {demoApp.facultyName}</div>
            <div><strong>Programme:</strong> {demoApp.programme}</div>
            <div><strong>Screening RRR:</strong> {demoApp.screeningRRR}</div>
            <div><strong>Receipt No:</strong> {demoApp.screeningReceiptNo} (₦15,000 PAID)</div>
          </div>
        </div>
      )}
    </div>
  );
};
