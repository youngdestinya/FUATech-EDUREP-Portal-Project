import React, { useState } from 'react';
import { SiteLink as Link } from './SiteLink';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Compass,
  Cpu,
  Dna,
  FlaskConical,
  Globe,
  HardHat,
  Landmark,
  Layers,
  Microscope,
  MonitorSmartphone,
  Sparkles,
  Sprout,
  Users,
  Wrench,
} from 'lucide-react';
import {
  CORE_VALUES,
  DIRECTORATES,
  FUATECH_IDENTITY,
  RESEARCH_CENTRES,
} from '../data/institutionalData';
import type { LucideIcon } from 'lucide-react';

interface PaletteAccent {
  icon: LucideIcon;
  accent: string;
  deep: string;
  softBg: string;
  tintBg: string;
  border: string;
}

const CENTRE_PALETTES: Record<string, PaletteAccent> = {
  craft: {
    icon: FlaskConical,
    accent: '#0A7C4A',
    deep: '#064E30',
    softBg: '#F1FBF5',
    tintBg: '#DFF5E8',
    border: '#B7E5CB',
  },
  crair: {
    icon: Cpu,
    accent: '#2563B8',
    deep: '#153A70',
    softBg: '#F2F7FE',
    tintBg: '#E0ECFD',
    border: '#BAD3FA',
  },
  crcds: {
    icon: Globe,
    accent: '#5B46C8',
    deep: '#33237D',
    softBg: '#F6F4FE',
    tintBg: '#E7E1FC',
    border: '#CCC0FA',
  },
  cbser: {
    icon: Dna,
    accent: '#8D3E9B',
    deep: '#511D5B',
    softBg: '#FBF3FC',
    tintBg: '#F0DFF4',
    border: '#DDBAE4',
  },
  crmeest: {
    icon: Sprout,
    accent: '#0E7C86',
    deep: '#0B4A52',
    softBg: '#F0FAFA',
    tintBg: '#DDF3F4',
    border: '#B0DFE2',
  },
  ttirc: {
    icon: Wrench,
    accent: '#B97415',
    deep: '#6B4007',
    softBg: '#FFFBF1',
    tintBg: '#FCEEC9',
    border: '#F0D390',
  },
  aarc: {
    icon: Compass,
    accent: '#C25634',
    deep: '#732A14',
    softBg: '#FFF5F1',
    tintBg: '#FBE3DA',
    border: '#F2C2B1',
  },
};

const DIRECTORATE_PALETTES: Record<string, PaletteAccent> = {
  dict: {
    icon: MonitorSmartphone,
    accent: '#2563B8',
    deep: '#163B70',
    softBg: '#F4F8FF',
    tintBg: '#E4EEFD',
    border: '#C5DAFA',
  },
  sad: {
    icon: Users,
    accent: '#C25634',
    deep: '#732A14',
    softBg: '#FFF7F4',
    tintBg: '#FCE7DF',
    border: '#F3C9BA',
  },
  dap: {
    icon: Layers,
    accent: '#5B46C8',
    deep: '#34237D',
    softBg: '#F7F5FF',
    tintBg: '#EAE4FD',
    border: '#D2C8FA',
  },
  dow: {
    icon: HardHat,
    accent: '#B97415',
    deep: '#6B4007',
    softBg: '#FFFBF2',
    tintBg: '#FCEFD0',
    border: '#F0D79C',
  },
  dpp: {
    icon: Building2,
    accent: '#0E7C86',
    deep: '#0B4A52',
    softBg: '#F1FAFA',
    tintBg: '#E0F4F5',
    border: '#B7E2E5',
  },
  gst: {
    icon: BookOpen,
    accent: '#0A7C4A',
    deep: '#064E30',
    softBg: '#F2FBF6',
    tintBg: '#E2F6EA',
    border: '#BCE6CE',
  },
};

const VALUE_DOT_COLORS = [
  '#0A7C4A',
  '#2563B8',
  '#0E7C86',
  '#B97415',
  '#5B46C8',
  '#C25634',
  '#8D3E9B',
  '#006B3C',
];

export const HomeResearchDirectoratesSection: React.FC = () => {
  const [activeCentreId, setActiveCentreId] = useState<string>(RESEARCH_CENTRES[0].id);
  const [activeValueIndex, setActiveValueIndex] = useState<number>(0);

  const activeCentre =
    RESEARCH_CENTRES.find((c) => c.id === activeCentreId) || RESEARCH_CENTRES[0];
  const activePalette = CENTRE_PALETTES[activeCentre.id] || CENTRE_PALETTES.craft;
  const ActiveCentreIcon = activePalette.icon;
  const activeValue = CORE_VALUES[activeValueIndex] || CORE_VALUES[0];

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#F9FBF9] to-[#F4F7F5] border-y border-[#dbe4dd]">
      {/* Delicate sunlit organic color washes */}
      <div
        className="pointer-events-none absolute top-10 right-0 w-72 sm:w-[24rem] h-72 sm:h-[24rem] rounded-full blur-3xl opacity-40"
        style={{ background: 'rgba(14, 152, 164, 0.11)' }}
      />
      <div
        className="pointer-events-none absolute bottom-12 -left-20 w-72 sm:w-[22rem] h-72 sm:h-[22rem] rounded-full blur-3xl opacity-40"
        style={{ background: 'rgba(200, 150, 42, 0.11)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* =================================================================
            PART A: APPLIED DISCOVERY — SPECIALIZED RESEARCH CENTRES
           ================================================================= */}
        <div className="space-y-6 sm:space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl min-w-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fef7e6] border border-[#C8962A]/25 text-[12px] sm:text-xs font-semibold text-[#8c6111]">
                <Microscope className="w-3.5 h-3.5 text-[#C8962A] shrink-0" />
                <span>Applied Discovery · TETFund NRF &amp; Industry R&amp;D</span>
              </div>
              <h2 className="font-editorial text-[1.75rem] sm:text-4xl font-semibold text-[#004d2b] leading-tight">
                Specialized Research Centres
              </h2>
              <p className="text-sm text-[#4e5e55] leading-relaxed">
                Seven mission-driven laboratories uniting tropical agronomy, edge AI robotics,
                genomics, geospatial analytics, and rural cold-chain engineering.
              </p>
            </div>

            <Link
              to="/research"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-2xl bg-white border border-[#cddad1] text-[#004d2b] text-[13px] sm:text-xs font-bold hover:border-[#006B3C] hover:bg-[#edf7f1] transition-colors shrink-0 shadow-xs min-h-[44px]"
            >
              <span>Explore All 7 Research Centres</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C8962A] shrink-0" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* Left: Interactive Live Spotlight Card (5 cols) */}
            <div
              className="lg:col-span-5 min-w-0 rounded-2xl sm:rounded-3xl border p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-5 sm:gap-6 transition-colors duration-300 shadow-sm relative overflow-hidden"
              style={{
                background: `linear-gradient(155deg, ${activePalette.softBg} 0%, #ffffff 78%)`,
                borderColor: activePalette.border,
              }}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center text-white shadow-xs shrink-0"
                      style={{ backgroundColor: activePalette.accent }}
                    >
                      <ActiveCentreIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div
                        className="text-xs font-mono font-bold tracking-wider"
                        style={{ color: activePalette.accent }}
                      >
                        {activeCentre.acronym}
                      </div>
                      <div className="text-[11.5px] sm:text-[11px] font-medium text-[#5c6d63]">
                        Active Research Spotlight
                      </div>
                    </div>
                  </div>
                  {activeCentre.flagshipProjects[0] && (
                    <span
                      className="text-[11.5px] sm:text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0"
                      style={{
                        backgroundColor: activePalette.tintBg,
                        color: activePalette.deep,
                      }}
                    >
                      {activeCentre.flagshipProjects[0].status}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <h3
                    className="font-editorial text-xl sm:text-2xl font-semibold leading-snug"
                    style={{ color: activePalette.deep }}
                  >
                    {activeCentre.name}
                  </h3>
                  <p
                    className="text-[13px] sm:text-xs font-semibold leading-snug"
                    style={{ color: activePalette.accent }}
                  >
                    {activeCentre.focusArea}
                  </p>
                  <p className="text-[14px] sm:text-sm text-[#43534a] leading-relaxed">
                    {activeCentre.description}
                  </p>
                </div>

                {/* Research Laboratories list */}
                {activeCentre.labs && activeCentre.labs.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="text-[12px] sm:text-[11px] font-bold text-[#52635a]">
                      Key Laboratories &amp; Units
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeCentre.labs.map((lab) => (
                        <span
                          key={lab}
                          className="px-2.5 py-1 rounded-lg bg-white/95 text-[12px] sm:text-[11px] font-medium text-[#24342b] border leading-snug break-words"
                          style={{ borderColor: activePalette.border }}
                        >
                          {lab}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div
                className="pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{ borderColor: `${activePalette.border}aa` }}
              >
                <div className="text-xs min-w-0">
                  <div className="text-[11.5px] sm:text-[11px] text-[#5c6d63]">Centre Director</div>
                  <div
                    className="font-bold text-[13.5px] sm:text-xs break-words"
                    style={{ color: activePalette.deep }}
                  >
                    {activeCentre.director}
                  </div>
                </div>
                <Link
                  to={`/${activeCentre.id}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-[13px] sm:text-xs font-bold transition-opacity hover:opacity-92 shadow-xs shrink-0 min-h-[44px]"
                  style={{ backgroundColor: activePalette.accent }}
                >
                  <span>Visit {activeCentre.acronym}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </div>
            </div>

            {/* Right: 7 Colour-Keyed Research Centre Tiles + 1 Overview Tile (7 cols) */}
            <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
              {RESEARCH_CENTRES.map((centre) => {
                const pal = CENTRE_PALETTES[centre.id] || CENTRE_PALETTES.craft;
                const Icon = pal.icon;
                const isSelected = centre.id === activeCentre.id;

                return (
                  <div
                    key={centre.id}
                    onClick={() => setActiveCentreId(centre.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveCentreId(centre.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    className={`group rounded-2xl p-4 border transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-2.5 min-w-0 ${
                      isSelected
                        ? 'shadow-sm'
                        : 'bg-white border-[#e0e8e2] hover:border-[#c3d5c9]'
                    }`}
                    style={
                      isSelected
                        ? {
                            backgroundColor: pal.softBg,
                            borderColor: pal.border,
                            boxShadow: `0 10px 22px -16px ${pal.accent}66`,
                          }
                        : undefined
                    }
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: isSelected ? pal.accent : pal.tintBg,
                              color: isSelected ? '#ffffff' : pal.accent,
                            }}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span
                            className="text-[11.5px] sm:text-[11px] font-mono font-bold px-2 py-0.5 rounded-md truncate"
                            style={{
                              backgroundColor: isSelected ? '#ffffff' : pal.tintBg,
                              color: pal.deep,
                            }}
                          >
                            {centre.acronym}
                          </span>
                        </div>

                        <Link
                          to={`/${centre.id}`}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open ${centre.name}`}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white shrink-0"
                          style={{ color: pal.accent }}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>

                      <div
                        className="text-[15px] font-bold leading-snug"
                        style={{ color: isSelected ? pal.deep : '#17241d' }}
                      >
                        {centre.name}
                      </div>
                    </div>

                    <p className="text-[14px] text-[#55665d] leading-relaxed">
                      {centre.focusArea}
                    </p>
                  </div>
                );
              })}

              {/* 8th Symmetrical Tile: Research Grants & Industry Collaboration */}
              <Link
                to="/research"
                className="group rounded-2xl p-4 sm:p-5 border border-[#d6e4da] bg-gradient-to-br from-[#004d2b] via-[#005f35] to-[#084534] text-white flex flex-col justify-between gap-3 hover:shadow-md transition-shadow duration-200 min-w-0"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[11.5px] sm:text-[11px] font-semibold text-[#f3d47d]">
                    <Sparkles className="w-3 h-3 shrink-0" />
                    <span>Research Ecosystem</span>
                  </div>
                  <div className="font-editorial text-lg font-semibold leading-snug text-white">
                    Partner with FUATech R&amp;D Labs
                  </div>
                  <p className="text-[14px] text-emerald-100/85 leading-relaxed">
                    Explore active TETFund NRF grants, shared pilot labs, and international
                    collaborations.
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[13px] sm:text-xs font-bold text-[#f3d47d]">
                  <span>Open Research Directory</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Soft architectural divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#cfdcd3] to-transparent" />

        {/* =================================================================
            PART B: CAMPUS ADMINISTRATION & 8 INSTITUTIONAL CORE VALUES
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* University Directorates (7 cols) */}
          <div className="lg:col-span-7 min-w-0 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#9c6f17]">
                  <Landmark className="w-3.5 h-3.5 text-[#C8962A] shrink-0" />
                  <span>Campus Administration</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
                  University Directorates
                </h2>
              </div>
              <span className="text-xs font-semibold text-[#55665d] hidden sm:inline">
                6 Statutory Operational Divisions
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
              {DIRECTORATES.map((dir) => {
                const pal = DIRECTORATE_PALETTES[dir.slug] || DIRECTORATE_PALETTES.dict;
                const Icon = pal.icon;

                return (
                  <Link
                    key={dir.slug}
                    to={`/${dir.slug}`}
                    className="group relative rounded-2xl p-4 border bg-white hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 overflow-hidden min-w-0"
                    style={{ borderColor: '#e0e8e2' }}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[3px] opacity-80 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: pal.accent }}
                    />

                    <div className="space-y-2.5 pt-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                            style={{ backgroundColor: pal.tintBg, color: pal.accent }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span
                            className="text-xs font-mono font-bold tracking-wide"
                            style={{ color: pal.accent }}
                          >
                            {dir.acronym}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 opacity-50 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ color: pal.accent }}
                        />
                      </div>

                      <div className="text-[15px] font-bold text-[#14231b] leading-snug group-hover:text-[#004d2b]">
                        {dir.name}
                      </div>
                      <p className="text-[14px] text-[#55665d] leading-relaxed line-clamp-2">
                        {dir.mandate}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Our 8 Institutional Core Values — Luminous Botanical Manifesto (5 cols) */}
          <div className="lg:col-span-5 min-w-0">
            <div
              className="rounded-2xl sm:rounded-3xl border border-[#e3d4ad] p-4 sm:p-6 lg:p-7 space-y-5 shadow-sm relative overflow-hidden"
              style={{
                background:
                  'linear-gradient(155deg, #FFFBF0 0%, #F4FBF6 54%, #F2F7FE 100%)',
              }}
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#9a6d16]">
                  <Sparkles className="w-3.5 h-3.5 text-[#C8962A] shrink-0" />
                  <span>Institutional Ethos</span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                  Our 8 Core Values
                </h3>
                <p className="text-[13px] sm:text-xs text-[#516258]">
                  Tap any pillar to read how it shapes life and scholarship at Obio Akpa.
                </p>
              </div>

              {/* Active Value Live Description Card (placed directly above selector for instant mobile feedback) */}
              <div className="rounded-2xl bg-white/95 border border-[#e2e7e0] p-4 space-y-1.5 shadow-2xs">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        VALUE_DOT_COLORS[activeValueIndex % VALUE_DOT_COLORS.length],
                    }}
                  />
                  <div className="text-[15px] font-bold text-[#004d2b]">
                    {activeValue.title}
                  </div>
                </div>
                <p className="text-[14px] text-[#45554c] leading-relaxed">
                  {activeValue.description}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                {CORE_VALUES.map((val, idx) => {
                  const dotColor = VALUE_DOT_COLORS[idx % VALUE_DOT_COLORS.length];
                  const isSelected = idx === activeValueIndex;
                  return (
                    <button
                      key={val.title}
                      type="button"
                      onClick={() => setActiveValueIndex(idx)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-xl text-[12px] sm:text-xs font-semibold border transition-colors duration-150 cursor-pointer text-left min-h-[40px] leading-snug ${
                        isSelected
                          ? 'bg-[#004d2b] text-white border-[#004d2b] shadow-xs'
                          : 'bg-white/95 text-[#1b2e23] border-[#dde4df] hover:border-[#006B3C]/40 hover:bg-white'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: isSelected ? '#f2cc6b' : dotColor }}
                      />
                      <span className="min-w-0 break-words">{val.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Institutional Quote */}
              <blockquote className="pt-4 border-t border-[#e1d4b0]/70 space-y-1.5">
                <p className="font-editorial italic text-[15px] text-[#004627] leading-relaxed">
                  “{FUATECH_IDENTITY.quote.text}”
                </p>
                <footer className="text-[14px] font-semibold text-[#8c6417]">
                  — {FUATECH_IDENTITY.quote.author}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
