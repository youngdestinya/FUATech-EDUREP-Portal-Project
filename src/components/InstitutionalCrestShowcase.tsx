import React from 'react';
import { FUATECH_IDENTITY } from '../data/institutionalData';

interface InstitutionalCrestShowcaseProps {
  /** 'hero' sits cleanly above the Homepage Campus Dock; 'charter' is standalone for AboutPage */
  variant?: 'hero' | 'charter';
}

/**
 * Minimal, stately heraldic centerpiece for FUATech, Obio Akpa.
 */
export const InstitutionalCrestShowcase: React.FC<InstitutionalCrestShowcaseProps> = ({
  variant = 'hero',
}) => {
  const isCharter = variant === 'charter';

  return (
    <div
      className={`relative overflow-hidden select-none text-white flex-1 flex flex-col justify-center ${
        isCharter ? 'px-6 py-10 sm:py-12' : 'px-6 py-8 sm:py-10'
      }`}
      style={{
        background:
          'radial-gradient(ellipse 90% 80% at 50% 32%, #0a683c 0%, #004d2b 54%, #052113 100%)',
      }}
    >
      {/* Subtle Architectural Grid + Orbital Ring Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 520 360"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
      >
        <defs>
          <pattern id="fuatech-coord-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" stroke="rgba(232,184,75,0.14)" strokeWidth="0.65" />
          </pattern>
          <radialGradient id="fuatech-crest-aura" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#e8b84b" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#008f52" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#052113" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="520" height="360" fill="url(#fuatech-coord-grid)" />
        <rect width="520" height="360" fill="url(#fuatech-crest-aura)" />

        <circle cx="260" cy="160" r="88" stroke="rgba(232,184,75,0.3)" strokeWidth="1" />
        <circle cx="260" cy="160" r="124" stroke="rgba(232,184,75,0.18)" strokeWidth="0.9" strokeDasharray="4 6" />
        <circle cx="260" cy="160" r="168" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
      </svg>

      {/* Clean Minimal Foreground Composition */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-5">
        {/* Elevated Heraldic Crest Medallion */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-full blur-xl opacity-45"
            style={{
              background:
                'radial-gradient(circle, rgba(232,184,75,0.75) 0%, rgba(0,143,82,0.2) 65%, transparent 100%)',
            }}
          />
          <div className="relative p-2 rounded-full bg-gradient-to-br from-[#e8b84b] via-[#C8962A] to-[#7c5a14] shadow-2xl">
            <div className="p-2.5 sm:p-3 rounded-full bg-[#fcfbf7] ring-2 ring-[#004d2b]/15">
              <img
                src="/fuatech-logo.png"
                alt="FUATech Official University Seal"
                className="h-28 w-28 sm:h-32 sm:w-32 object-contain"
              />
            </div>
          </div>
        </div>

        {/* Minimal Editorial Motto & Campus Label */}
        <div className="space-y-1.5 max-w-md">
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8b84b]">
            Federal Charter · Est. 2025 · Obio Akpa
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white leading-tight">
            {FUATECH_IDENTITY.motto}
          </h2>
        </div>
      </div>

      {/* Bottom Hairline Gold Accent Separator */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e8b84b]/55 to-transparent"
      />
    </div>
  );
};
