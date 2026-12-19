import React from 'react';
import { SiteLink as Link } from './SiteLink';
import { ChevronRight, Home } from 'lucide-react';

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  crumbs: Crumb[];
  title: string;
  subtitle: string;
  badge?: string;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  compact?: boolean;
}

export const PageHero: React.FC<PageHeroProps> = ({
  crumbs,
  title,
  subtitle,
  badge,
  actions,
  aside,
  compact = false,
}) => {
  return (
    <section className="no-print relative overflow-hidden bg-gradient-to-br from-[#00361e] via-[#004d2b] to-[#006B3C] text-white border-b border-white/10">
      <div className="absolute inset-0 bg-fua-grid opacity-30 pointer-events-none" />
      <div
        className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
          compact ? 'py-9 md:py-12' : 'py-12 md:py-16'
        }`}
      >
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm text-emerald-100/80 mb-5"
        >
          <Link to="/" className="inline-flex items-center gap-1.5 py-1 hover:text-[#e8b84b] transition-colors">
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
          {crumbs.map((c, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="w-4 h-4 text-emerald-200/45" />
              {c.to ? (
                <Link to={c.to} className="py-1 hover:text-[#e8b84b] transition-colors">
                  {c.label}
                </Link>
              ) : (
                <span className="text-[#e8b84b] font-medium">{c.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className={`grid gap-8 items-end ${aside ? 'lg:grid-cols-12' : ''}`}>
          <div className={aside ? 'lg:col-span-8 min-w-0 space-y-4' : 'max-w-3xl space-y-4'}>
            {badge && (
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-sm font-medium text-[#e8b84b]">
                {badge}
              </div>
            )}
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-semibold tracking-tight leading-[1.12] text-white">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-emerald-50/85 leading-relaxed max-w-[62ch]">
              {subtitle}
            </p>
            {actions && <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>}
          </div>
          {aside && <div className="lg:col-span-4 min-w-0">{aside}</div>}
        </div>
      </div>
    </section>
  );
};
