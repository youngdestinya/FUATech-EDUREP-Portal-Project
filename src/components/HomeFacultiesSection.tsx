import React, { useState } from 'react';
import { SiteLink as Link } from './SiteLink';
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  Building2,
  ChevronRight,
  Cog,
  Cpu,
  GraduationCap,
  HeartPulse,
  Leaf,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
  Wheat,
} from 'lucide-react';
import { ACADEMIC_FACULTIES, ALL_PROGRAMMES } from '../data/institutionalData';
import { getProgrammeVisual } from '../data/programmeVisuals';
import type { LucideIcon } from 'lucide-react';

interface FacultyTheme {
  icon: LucideIcon;
  accent: string;
  deep: string;
  softBg: string;
  tintBg: string;
  border: string;
  badgeBg: string;
  orbColor: string;
}

const FACULTY_THEMES: Record<string, FacultyTheme> = {
  fagr: {
    icon: Leaf,
    accent: '#0A7C4A',
    deep: '#064E30',
    softBg: '#F2FBF6',
    tintBg: '#E6F7ED',
    border: '#B8E5CC',
    badgeBg: '#D4F2E1',
    orbColor: 'rgba(16, 158, 96, 0.12)',
  },
  fohes: {
    icon: HeartPulse,
    accent: '#0E7C86',
    deep: '#0B4A52',
    softBg: '#F1FAFA',
    tintBg: '#E3F5F6',
    border: '#B4E2E5',
    badgeBg: '#CFEFF1',
    orbColor: 'rgba(14, 152, 164, 0.12)',
  },
  ffsn: {
    icon: Wheat,
    accent: '#B97415',
    deep: '#6B4007',
    softBg: '#FFFBF2',
    tintBg: '#FDF2D8',
    border: '#F1D69B',
    badgeBg: '#FCE8BC',
    orbColor: 'rgba(218, 154, 34, 0.14)',
  },
  feng: {
    icon: Cog,
    accent: '#2563B8',
    deep: '#153A70',
    softBg: '#F3F7FE',
    tintBg: '#E5EFFD',
    border: '#BCD4FA',
    badgeBg: '#D6E6FC',
    orbColor: 'rgba(46, 114, 214, 0.12)',
  },
  fcmp: {
    icon: Cpu,
    accent: '#5B46C8',
    deep: '#33237D',
    softBg: '#F6F4FE',
    tintBg: '#ECE7FD',
    border: '#CFC4FA',
    badgeBg: '#E1D9FC',
    orbColor: 'rgba(104, 80, 218, 0.12)',
  },
  famt: {
    icon: TrendingUp,
    accent: '#C25634',
    deep: '#732A14',
    softBg: '#FFF6F3',
    tintBg: '#FCE9E2',
    border: '#F3C7B8',
    badgeBg: '#FAD9CE',
    orbColor: 'rgba(212, 98, 62, 0.12)',
  },
  fast: {
    icon: Atom,
    accent: '#8D3E9B',
    deep: '#511D5B',
    softBg: '#FBF4FC',
    tintBg: '#F3E5F6',
    border: '#DFBEE6',
    badgeBg: '#ECD4F0',
    orbColor: 'rgba(158, 72, 174, 0.12)',
  },
};

const DEFAULT_THEME = FACULTY_THEMES.fagr;

export const HomeFacultiesSection: React.FC = () => {
  const [activeFacultyId, setActiveFacultyId] = useState<string>(ACADEMIC_FACULTIES[0].id);

  const activeFaculty =
    ACADEMIC_FACULTIES.find((f) => f.id === activeFacultyId) || ACADEMIC_FACULTIES[0];
  const theme = FACULTY_THEMES[activeFaculty.id] || DEFAULT_THEME;
  const ActiveIcon = theme.icon;

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-x-clip bg-gradient-to-b from-[#FAFBF9] via-[#FFFFFF] to-[#F5F9F6] border-y border-[#dbe4dd]">
      {/* Subtle ambient botanical washes */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 rounded-full blur-3xl opacity-55 transition-colors duration-500"
        style={{ background: theme.orbColor }}
      />
      <div
        className="pointer-events-none absolute -bottom-28 right-0 w-72 sm:w-[26rem] h-72 sm:h-[26rem] rounded-full blur-3xl opacity-45"
        style={{ background: 'rgba(200, 150, 42, 0.10)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8f5ee] border border-[#006B3C]/15 text-[12px] sm:text-xs font-semibold text-[#005932]">
              <Sparkles className="w-3.5 h-3.5 text-[#C8962A] shrink-0" />
              <span>Academic Architecture · NUC CCMAS</span>
            </div>
            <h2 className="font-editorial text-[1.75rem] sm:text-4xl lg:text-[2.65rem] font-semibold text-[#004d2b] leading-[1.14]">
              Seven Faculties. {ALL_PROGRAMMES.length} NUC CCMAS Programmes.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4c5b53] leading-relaxed">
              Choose a faculty below to explore its accredited degree pathways, UTME cut-off
              benchmarks, teaching laboratories, and academic leadership.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full lg:w-auto">
            <div className="hidden sm:flex items-center gap-4 px-4 py-2.5 rounded-2xl bg-white border border-[#dce4de] shadow-xs">
              <div>
                <div className="text-[11px] font-medium text-[#5c6d63]">Faculties</div>
                <div className="font-editorial text-lg font-bold text-[#004d2b] leading-none mt-0.5 tabular-nums">
                  {ACADEMIC_FACULTIES.length}
                </div>
              </div>
              <div className="w-px h-7 bg-[#e2e8e3]" />
              <div>
                <div className="text-[11px] font-medium text-[#5c6d63]">Degree Paths</div>
                <div className="font-editorial text-lg font-bold text-[#004d2b] leading-none mt-0.5 tabular-nums">
                  {ALL_PROGRAMMES.length}
                </div>
              </div>
            </div>

            <Link
              to="/programmes"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#004d2b] text-white text-[13px] sm:text-xs font-bold hover:bg-[#006B3C] transition-colors shadow-sm min-h-[44px]"
            >
              <Search className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#f0c762] shrink-0" />
              <span>Search Full Programme Catalogue</span>
            </Link>
          </div>
        </div>

        {/* Main Interactive Atlas: Responsive Grid Directory + Dynamic Tinted Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
          {/* Faculty Selector: 2-col grid on mobile, 3-col on tablet, vertical rail on desktop */}
          <div className="lg:col-span-4 min-w-0">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2 sm:gap-2.5">
              {ACADEMIC_FACULTIES.map((fac, idx) => {
                const fTheme = FACULTY_THEMES[fac.id] || DEFAULT_THEME;
                const Icon = fTheme.icon;
                const isSelected = fac.id === activeFaculty.id;
                const isLastOdd = idx === ACADEMIC_FACULTIES.length - 1;

                return (
                  <button
                    key={fac.id}
                    type="button"
                    onClick={() => setActiveFacultyId(fac.id)}
                    aria-pressed={isSelected}
                    className={`group w-full min-w-0 text-left rounded-2xl p-3 sm:p-3.5 border transition-colors duration-150 cursor-pointer flex items-center gap-2.5 sm:gap-3.5 min-h-[60px] ${
                      isLastOdd ? 'col-span-2 sm:col-span-3 lg:col-span-1' : ''
                    } ${
                      isSelected
                        ? 'shadow-sm'
                        : 'bg-white/95 border-[#e2e8e3] hover:bg-white hover:border-[#c6d6cb]'
                    }`}
                    style={
                      isSelected
                        ? {
                            backgroundColor: fTheme.softBg,
                            borderColor: fTheme.border,
                            boxShadow: `0 10px 22px -14px ${fTheme.accent}55`,
                          }
                        : undefined
                    }
                  >
                    <div
                      className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: isSelected ? fTheme.accent : fTheme.tintBg,
                        color: isSelected ? '#ffffff' : fTheme.accent,
                      }}
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className="text-[11px] font-bold tracking-wide truncate"
                          style={{ color: fTheme.accent }}
                        >
                          {fac.code}
                        </span>
                        <span
                          className="text-[10.5px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full tabular-nums shrink-0"
                          style={{
                            backgroundColor: isSelected ? '#ffffff' : fTheme.tintBg,
                            color: fTheme.deep,
                          }}
                        >
                          {fac.programmes.length}
                        </span>
                      </div>
                      <div
                        className="text-[14px] font-bold leading-snug line-clamp-2 sm:truncate mt-0.5"
                        style={{ color: isSelected ? fTheme.deep : '#18241d' }}
                      >
                        {fac.shortName}
                      </div>
                      <div className="hidden lg:block text-[11px] text-[#5e6e65] truncate mt-0.5">
                        {fac.degreeAward} · Cut-off {fac.utmeCutOff}
                      </div>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 hidden lg:block transition-transform duration-150 ${
                        isSelected ? 'translate-x-0.5' : 'opacity-40 group-hover:opacity-80'
                      }`}
                      style={{ color: isSelected ? fTheme.accent : '#5e6e65' }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Dynamic Color-Tinted Showcase Stage (8 cols) */}
          <div
            className="lg:col-span-8 min-w-0 rounded-2xl sm:rounded-3xl border overflow-hidden transition-colors duration-300 shadow-sm"
            style={{
              backgroundColor: theme.softBg,
              borderColor: theme.border,
            }}
          >
            {/* Top Faculty Editorial Banner */}
            <div
              className="relative p-4 sm:p-6 lg:p-8 border-b"
              style={{
                borderColor: theme.border,
                background: `linear-gradient(135deg, ${theme.tintBg} 0%, #ffffff 74%)`,
              }}
            >
              <div className="space-y-4 sm:space-y-5">
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-xs font-bold"
                      style={{ backgroundColor: theme.accent, color: '#ffffff' }}
                    >
                      <ActiveIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{activeFaculty.code}</span>
                    </span>
                    <span
                      className="px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-xs font-bold"
                      style={{
                        backgroundColor: '#ffffff',
                        color: theme.deep,
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      {activeFaculty.degreeAward}
                    </span>
                    <span
                      className="px-2.5 sm:px-3 py-1 rounded-full text-[12px] sm:text-xs font-semibold tabular-nums"
                      style={{ backgroundColor: theme.badgeBg, color: theme.deep }}
                    >
                      UTME Cut-Off: {activeFaculty.utmeCutOff}
                    </span>
                  </div>

                  <div className="inline-flex items-start sm:items-center gap-1.5 text-[12px] sm:text-xs font-medium text-[#526259] min-w-0">
                    <MapPin
                      className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0"
                      style={{ color: theme.accent }}
                    />
                    <span className="break-words">{activeFaculty.location}</span>
                  </div>
                </div>

                <div className="space-y-2 max-w-2xl">
                  <h3
                    className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight"
                    style={{ color: theme.deep }}
                  >
                    {activeFaculty.name}
                  </h3>
                  <p className="text-[14px] sm:text-sm text-[#43534a] leading-relaxed">
                    {activeFaculty.description}
                  </p>
                </div>

                {/* Key Teaching Facilities Chips */}
                {activeFaculty.facilities && activeFaculty.facilities.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {activeFaculty.facilities.slice(0, 3).map((facility) => (
                      <span
                        key={facility}
                        className="inline-flex items-start gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/90 border text-[12px] sm:text-[11.5px] font-medium text-[#2f3f36] leading-snug max-w-full"
                        style={{ borderColor: theme.border }}
                      >
                        <Building2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: theme.accent }}
                        />
                        <span className="break-words">{facility}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Dean Info + Primary Actions Strip */}
                <div
                  className="pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  style={{ borderColor: `${theme.border}aa` }}
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: theme.badgeBg, color: theme.deep }}
                    >
                      <GraduationCap className="w-5 h-5" style={{ color: theme.accent }} />
                    </div>
                    <div className="min-w-0">
                      <div
                        className="text-[13px] sm:text-xs font-bold break-words"
                        style={{ color: theme.deep }}
                      >
                        Dean: {activeFaculty.dean}
                      </div>
                      <div className="text-[12px] sm:text-[11.5px] text-[#55655c] leading-snug">
                        {activeFaculty.deanTitle}
                      </div>
                      <a
                        href={`mailto:${activeFaculty.deanEmail}`}
                        className="text-[12px] sm:text-[11.5px] font-semibold hover:underline block break-all mt-0.5"
                        style={{ color: theme.accent }}
                      >
                        {activeFaculty.deanEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0 w-full sm:w-auto">
                    <Link
                      to={`/faculties/${activeFaculty.id}`}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-[13px] sm:text-xs font-bold transition-opacity hover:opacity-92 shadow-xs min-h-[44px]"
                      style={{ backgroundColor: theme.accent }}
                    >
                      <span>Open Faculty Portal</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                    <Link
                      to="/undergraduate-admission"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[13px] sm:text-xs font-bold transition-colors hover:bg-[#fafcf9] min-h-[44px]"
                      style={{ color: theme.deep, border: `1px solid ${theme.border}` }}
                    >
                      <span>Apply to {activeFaculty.code}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Accredited Degree Programmes Grid */}
            <div className="p-4 sm:p-6 lg:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[13px] sm:text-xs font-bold" style={{ color: theme.deep }}>
                  Accredited Degree Programmes in {activeFaculty.shortName}
                </div>
                <span
                  className="text-[11.5px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white shrink-0"
                  style={{ color: theme.accent, border: `1px solid ${theme.border}` }}
                >
                  {activeFaculty.programmes.length} Programmes
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                {activeFaculty.programmes.map((prog) => {
                  const visual = getProgrammeVisual(prog.slug, theme.icon);
                  const ProgIcon = visual.icon;

                  return (
                    <Link
                      key={prog.slug}
                      to={`/programme/${prog.slug}`}
                      className="group relative rounded-2xl p-4 border backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg flex flex-col justify-between gap-3.5 overflow-hidden min-w-0"
                      style={{
                        background: `linear-gradient(145deg, rgba(${visual.rgb}, 0.14) 0%, rgba(255, 255, 255, 0.74) 56%, rgba(${visual.rgb}, 0.09) 100%)`,
                        borderColor: `rgba(${visual.rgb}, 0.26)`,
                        boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 6px 18px -12px rgba(${visual.rgb}, 0.35)`,
                      }}
                    >
                      {/* Delicate top translucent color accent bar */}
                      <span
                        className="absolute inset-x-0 top-0 h-[3px] opacity-85 group-hover:opacity-100 transition-opacity"
                        style={{
                          background: `linear-gradient(90deg, ${visual.accent}, rgba(${visual.rgb}, 0.4))`,
                        }}
                      />

                      {/* Subtle ambient translucent color glow */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-45 group-hover:opacity-70 transition-opacity duration-300"
                        style={{ backgroundColor: `rgba(${visual.rgb}, 0.22)` }}
                      />

                      <div className="relative space-y-3 pt-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[11.5px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-md shrink-0 backdrop-blur-xs"
                            style={{
                              backgroundColor: `rgba(${visual.rgb}, 0.14)`,
                              color: visual.deep,
                              border: `1px solid rgba(${visual.rgb}, 0.2)`,
                            }}
                          >
                            {prog.degree}
                          </span>
                          <span className="text-[11.5px] sm:text-[11px] font-medium text-[#526259] truncate">
                            {prog.duration.split('/')[0].trim()}
                          </span>
                        </div>

                        <div className="flex items-start gap-3">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                            style={{
                              backgroundColor: `rgba(${visual.rgb}, 0.15)`,
                              color: visual.accent,
                              border: `1px solid rgba(${visual.rgb}, 0.24)`,
                              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.65)',
                            }}
                          >
                            <ProgIcon className="w-5 h-5" strokeWidth={2} />
                          </div>

                          <div
                            className="text-[15.5px] font-bold leading-snug transition-colors pt-0.5"
                            style={{ color: '#14231b' }}
                          >
                            {prog.name}
                          </div>
                        </div>
                      </div>

                      <div
                        className="relative pt-2.5 border-t flex items-center justify-between text-[14px] font-semibold"
                        style={{
                          borderColor: `rgba(${visual.rgb}, 0.16)`,
                          color: visual.accent,
                        }}
                      >
                        <span>View curriculum &amp; requirements</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
