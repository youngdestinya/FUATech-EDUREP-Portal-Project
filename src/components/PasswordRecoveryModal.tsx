import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserCheck,
  X,
} from 'lucide-react';
import { RecoveryAccountLookup, usePortal } from '../context/PortalContext';

interface PasswordRecoveryModalProps {
  open: boolean;
  initialIdentifier?: string;
  onClose: () => void;
  onResetComplete?: (identifier: string) => void;
}

type RecoveryStep = 'identify' | 'otp' | 'reset' | 'done';

function generateSixDigitOtp(): string {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return String(100000 + (arr[0] % 900000));
  }
  return String(Math.floor(100000 + Math.random() * 900000));
}

export const PasswordRecoveryModal: React.FC<PasswordRecoveryModalProps> = ({
  open,
  initialIdentifier = '',
  onClose,
  onResetComplete,
}) => {
  const { lookupRecoveryAccount, resetAccountPassword, demoApp } = usePortal();

  const [step, setStep] = useState<RecoveryStep>('identify');
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [channel, setChannel] = useState<'email' | 'sms'>('email');
  const [account, setAccount] = useState<RecoveryAccountLookup | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [attemptsLeft, setAttemptsLeft] = useState(5);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [copiedOtp, setCopiedOtp] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (open) {
      setStep('identify');
      setIdentifier(initialIdentifier);
      setAccount(null);
      setErrorMsg('');
      setOtpInput('');
      setAttemptsLeft(5);
      setResendCooldown(0);
      setNewPassword('');
      setConfirmPassword('');
      setShowNew(false);
      setShowConfirm(false);
    }
  }, [open, initialIdentifier]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  if (!open) return null;

  const passwordChecks = {
    length: newPassword.length >= 8,
    upper: /[A-Z]/.test(newPassword),
    lower: /[a-z]/.test(newPassword),
    number: /\d/.test(newPassword),
  };
  const passwordStrong =
    passwordChecks.length &&
    passwordChecks.upper &&
    passwordChecks.lower &&
    passwordChecks.number;

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const result = lookupRecoveryAccount(identifier);
    setAccount(result);

    if (!result.ok) {
      setErrorMsg(result.message || 'Unable to locate account.');
      return;
    }

    const code = generateSixDigitOtp();
    setGeneratedOtp(code);
    setOtpInput('');
    setAttemptsLeft(5);
    setResendCooldown(60);
    setStep('otp');
  };

  const handleResendOtp = () => {
    if (resendCooldown > 0) return;
    const code = generateSixDigitOtp();
    setGeneratedOtp(code);
    setOtpInput('');
    setAttemptsLeft(5);
    setResendCooldown(60);
    setErrorMsg('');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (attemptsLeft <= 0) {
      setErrorMsg('Maximum OTP attempts reached. Request a fresh verification code.');
      return;
    }
    if (otpInput.trim() !== generatedOtp) {
      const next = attemptsLeft - 1;
      setAttemptsLeft(next);
      setErrorMsg(
        next > 0
          ? `Incorrect 6-digit code. ${next} attempt${next === 1 ? '' : 's'} remaining.`
          : 'Maximum OTP attempts reached. Please resend a new code.'
      );
      return;
    }
    setStep('reset');
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!passwordStrong) {
      setErrorMsg('Please meet all four password security requirements below.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match. Re-enter both fields identically.');
      return;
    }
    if (account?.accountKey) {
      resetAccountPassword(account.accountKey, newPassword, account.displayName);
    }
    setStep('done');
  };

  const handleFinish = () => {
    onResetComplete?.(identifier.trim());
    onClose();
  };

  const stepIndex = step === 'identify' ? 1 : step === 'otp' ? 2 : 3;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-[#062516]/65 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwd-recovery-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white border border-[#cfe0d5] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent & Header */}
        <div
          className="relative px-5 sm:px-7 pt-6 pb-5 text-center border-b border-[#dce6df]"
          style={{
            background:
              'radial-gradient(85% 95% at 50% 0%, #e7f6ee 0%, #ffffff 78%)',
          }}
        >
          <span
            className="absolute inset-x-0 top-0 h-1"
            style={{
              background: 'linear-gradient(90deg, #006B3C 0%, #C8962A 50%, #006B3C 100%)',
            }}
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close password recovery modal"
            className="absolute right-4 top-4 w-9 h-9 rounded-xl bg-white/90 border border-[#d6e2da] text-[#35473e] hover:text-[#004d2b] hover:bg-[#e8f5ee] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col items-center">
            <div className="p-1 rounded-full bg-gradient-to-br from-[#f2d37c] via-[#C8962A] to-[#8a6212] shadow-md mb-2.5">
              <div className="w-14 h-14 rounded-full bg-white p-1.5 flex items-center justify-center">
                <img
                  src="/fuatech-logo.png"
                  alt="FUATech Official Seal"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9a6d16]">
              Student &amp; EduERP Account Recovery
            </div>
            <h2
              id="pwd-recovery-title"
              className="mt-1 font-editorial text-2xl font-semibold text-[#004d2b]"
            >
              Forgot Password Retrieval
            </h2>

            {/* 3-Step Indicator */}
            {step !== 'done' && (
              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] font-bold">
                {[
                  { n: 1, label: 'Verify ID' },
                  { n: 2, label: 'OTP Code' },
                  { n: 3, label: 'New Password' },
                ].map((s, idx) => {
                  const active = stepIndex === s.n;
                  const done = stepIndex > s.n;
                  return (
                    <React.Fragment key={s.n}>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border ${
                          active
                            ? 'bg-[#004d2b] text-white border-[#004d2b]'
                            : done
                              ? 'bg-[#e6f7ed] text-[#006B3C] border-[#b7e5cb]'
                              : 'bg-white text-[#64756c] border-[#dde5df]'
                        }`}
                      >
                        <span>{s.n}.</span>
                        <span>{s.label}</span>
                      </span>
                      {idx < 2 && <span className="w-3 h-px bg-[#cddad1]" />}
                    </React.Fragment>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7">
          {/* STEP 1: IDENTIFY ACCOUNT */}
          {step === 'identify' && (
            <form onSubmit={handleLookupSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="recovery-identifier"
                  className="block text-[13px] font-bold text-[#14231b]"
                >
                  Matriculation No., Application No., or Institutional Email
                </label>
                <div className="relative">
                  <UserCheck className="w-4 h-4 text-[#006B3C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="recovery-identifier"
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      setErrorMsg('');
                      setAccount(null);
                    }}
                    placeholder="e.g. FUAT2026AGR001 or student@fuatech.edu.ng"
                    className="w-full min-h-[46px] pl-10 pr-4 py-3 rounded-xl bg-white border border-[#cddad1] text-base sm:text-[14px] text-[#102419] placeholder:text-[#76877e] focus:outline-none focus:ring-2 focus:ring-[#006B3C]"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11.5px] text-[#55665d]">
                  <span>Quick test:</span>
                  <button
                    type="button"
                    onClick={() => setIdentifier(demoApp.institutionalEmail || demoApp.appNo)}
                    className="font-semibold text-[#006B3C] hover:underline cursor-pointer"
                  >
                    {demoApp.institutionalEmail || demoApp.appNo}
                  </button>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={() => setIdentifier('bursar@fuatech.edu.ng')}
                    className="font-semibold text-[#006B3C] hover:underline cursor-pointer"
                  >
                    bursar@fuatech.edu.ng
                  </button>
                </div>
              </div>

              {/* Delivery Channel */}
              <div className="space-y-1.5">
                <div className="text-[12.5px] font-bold text-[#14231b]">
                  OTP Delivery Channel
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setChannel('email')}
                    className={`min-h-[44px] px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                      channel === 'email'
                        ? 'bg-[#e8f5ee] border-[#006B3C] text-[#004d2b]'
                        : 'bg-white border-[#dce5df] text-[#4c5d54] hover:border-[#b8d4c3]'
                    }`}
                  >
                    <Mail className="w-4 h-4 text-[#006B3C]" />
                    <span>Institutional Email</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel('sms')}
                    className={`min-h-[44px] px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                      channel === 'sms'
                        ? 'bg-[#e8f5ee] border-[#006B3C] text-[#004d2b]'
                        : 'bg-white border-[#dce5df] text-[#4c5d54] hover:border-[#b8d4c3]'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-[#006B3C]" />
                    <span>Registered SMS</span>
                  </button>
                </div>
              </div>

              {account?.blocked ? (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs text-amber-950">
                    <div className="font-bold">Tier-0 Security Escalation Required</div>
                    <p className="leading-relaxed">{account.message}</p>
                  </div>
                </div>
              ) : (
                errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {errorMsg}
                  </div>
                )
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <span>Send 6-Digit Verification Code</span>
                <ArrowRight className="w-4 h-4 text-[#e8b84b]" />
              </button>
            </form>
          )}

          {/* STEP 2: OTP VERIFICATION */}
          {step === 'otp' && account && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-[#f3faf6] border border-[#cde6d7] space-y-1">
                <div className="text-xs font-bold text-[#004d2b]">
                  Account Verified: {account.displayName}
                </div>
                <div className="text-xs text-[#47594e]">
                  6-digit recovery code dispatched via{' '}
                  <strong>{channel === 'email' ? 'Institutional Email' : 'SMS'}</strong> to{' '}
                  <span className="font-mono font-bold text-[#004d2b]">
                    {channel === 'email' ? account.maskedEmail : account.maskedPhone}
                  </span>
                </div>
              </div>

              {/* Interactive Demo OTP Delivery Box */}
              <div className="p-3.5 rounded-2xl bg-[#fef9ec] border border-[#e9cf91] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a6d16]">
                    Demo OTP Dispatch Preview (Valid 10 min)
                  </div>
                  <div className="font-mono text-xl font-extrabold tracking-[0.25em] text-[#004d2b] mt-0.5">
                    {generatedOtp}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOtpInput(generatedOtp);
                    setCopiedOtp(true);
                    setTimeout(() => setCopiedOtp(false), 1800);
                  }}
                  className="px-3 py-2 rounded-xl bg-white border border-[#dfc178] text-xs font-bold text-[#004d2b] hover:bg-[#faf3e1] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-[#C8962A]" />
                  <span>{copiedOtp ? 'Filled!' : 'Auto-Fill'}</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="recovery-otp"
                  className="block text-[13px] font-bold text-[#14231b]"
                >
                  Enter 6-Digit Verification Code
                </label>
                <input
                  id="recovery-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otpInput}
                  onChange={(e) => {
                    setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6));
                    setErrorMsg('');
                  }}
                  placeholder="• • • • • •"
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border border-[#cddad1] font-mono text-center text-lg font-bold tracking-[0.35em] text-[#004d2b] focus:outline-none focus:ring-2 focus:ring-[#006B3C]"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {errorMsg}
                </div>
              )}

              <div className="flex items-center justify-between text-xs pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setStep('identify');
                    setErrorMsg('');
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-[#55665d] hover:text-[#004d2b] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Change Account</span>
                </button>
                <button
                  type="button"
                  disabled={resendCooldown > 0}
                  onClick={handleResendOtp}
                  className={`inline-flex items-center gap-1 font-bold ${
                    resendCooldown > 0
                      ? 'text-[#8c9c93] cursor-not-allowed'
                      : 'text-[#006B3C] hover:underline cursor-pointer'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}
                  </span>
                </button>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <span>Verify Code &amp; Continue</span>
                <ArrowRight className="w-4 h-4 text-[#e8b84b]" />
              </button>
            </form>
          )}

          {/* STEP 3: CREATE NEW PASSWORD */}
          {step === 'reset' && account && (
            <form onSubmit={handleResetSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="recovery-new-pass"
                  className="block text-[13px] font-bold text-[#14231b]"
                >
                  Create New Password
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#006B3C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="recovery-new-pass"
                    type={showNew ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="Minimum 8 characters"
                    className="w-full min-h-[46px] pl-10 pr-11 py-3 rounded-xl bg-white border border-[#cddad1] text-base sm:text-[14px] text-[#102419] focus:outline-none focus:ring-2 focus:ring-[#006B3C]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((v) => !v)}
                    aria-label={showNew ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-[#55665d] hover:text-[#004d2b] cursor-pointer"
                  >
                    {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="recovery-confirm-pass"
                  className="block text-[13px] font-bold text-[#14231b]"
                >
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#006B3C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="recovery-confirm-pass"
                    type={showConfirm ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="Re-enter new password"
                    className="w-full min-h-[46px] pl-10 pr-11 py-3 rounded-xl bg-white border border-[#cddad1] text-base sm:text-[14px] text-[#102419] focus:outline-none focus:ring-2 focus:ring-[#006B3C]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? 'Hide confirmation' : 'Show confirmation'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-[#55665d] hover:text-[#004d2b] cursor-pointer"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Live Strength Checklist */}
              <div className="grid grid-cols-2 gap-1.5 p-3 rounded-xl bg-[#f6faf7] border border-[#dce6df] text-[11.5px]">
                {[
                  { ok: passwordChecks.length, label: '8+ characters' },
                  { ok: passwordChecks.upper, label: 'Uppercase (A–Z)' },
                  { ok: passwordChecks.lower, label: 'Lowercase (a–z)' },
                  { ok: passwordChecks.number, label: 'Number (0–9)' },
                ].map((rule) => (
                  <div
                    key={rule.label}
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      rule.ok ? 'text-[#006B3C]' : 'text-[#6c7d74]'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        rule.ok ? 'text-[#006B3C]' : 'text-[#b7c6bd]'
                      }`}
                    />
                    <span>{rule.label}</span>
                  </div>
                ))}
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 text-[#e8b84b]" />
                <span>Update Password &amp; Secure Account</span>
              </button>
            </form>
          )}

          {/* STEP 4: SUCCESS */}
          {step === 'done' && account && (
            <div className="text-center space-y-4 py-2">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#e6f7ed] text-[#006B3C] flex items-center justify-center border border-[#b7e5cb]">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                  Password Updated Successfully
                </h3>
                <p className="text-[14px] text-[#4a5c53] leading-relaxed">
                  Your new EduERP password for <strong>{account.displayName}</strong> is active
                  immediately and logged in the security audit trail.
                </p>
              </div>
              <button
                type="button"
                onClick={handleFinish}
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <span>Return to Sign In</span>
                <ArrowRight className="w-4 h-4 text-[#e8b84b]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
