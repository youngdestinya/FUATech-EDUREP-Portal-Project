import React from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { ArrowRight, GraduationCap, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ACADEMIC_FACULTIES, ALL_PROGRAMMES } from '../data/institutionalData';

export const FacultiesPage: React.FC = () => {
  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Academics' }, { label: 'Faculties' }]}
        badge={`7 Academic Faculties • ${ALL_PROGRAMMES.length} NUC CCMAS Programmes`}
        title="Academic Faculties at FUATech"
        subtitle="Explore our seven specialized faculties uniting tropical agricultural sciences, food technology, environmental health, engineering, computing, applied sciences, and agribusiness."
        actions={
          <>
            <Link
              to="/programmes"
              className="px-5 py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] transition-colors"
            >
              Browse All {ALL_PROGRAMMES.length} Programmes
            </Link>
            <Link
              to="/undergraduate-admission"
              className="px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
            >
              Apply for Admission
            </Link>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        {ACADEMIC_FACULTIES.map((fac) => (
          <div
            key={fac.id}
            className="rounded-2xl bg-white border border-[#d9dfd9] overflow-hidden grid lg:grid-cols-12"
          >
            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#004d2b] text-white flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded bg-[#C8962A] text-[#0a1a10] font-mono font-bold">
                    {fac.code}
                  </span>
                  <span className="text-emerald-200 font-semibold">{fac.degreeAward}</span>
                  <span className="text-emerald-300/70">•</span>
                  <span className="text-[#e8b84b] font-semibold">UTME Cut-Off: {fac.utmeCutOff}</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white leading-snug">
                  {fac.name}
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">{fac.description}</p>
              </div>

              <div className="pt-4 border-t border-white/15 space-y-2 text-xs">
                <div className="font-bold text-[#e8b84b]">Dean: {fac.dean}</div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-emerald-100/80">
                  <a href={`mailto:${fac.deanEmail}`} className="inline-flex items-center gap-1 hover:text-[#e8b84b]">
                    <Mail className="w-3.5 h-3.5" />
                    <span>{fac.deanEmail}</span>
                  </a>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{fac.location}</span>
                  </span>
                </div>
                <div className="pt-2">
                  <Link
                    to={`/faculties/${fac.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#004d2b] font-bold hover:bg-[#e8b84b] hover:text-[#0a1a10] transition-colors"
                  >
                    <span>Explore Faculty &amp; Labs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-[#004d2b]">
                    Accredited Degree Programmes ({fac.programmes.length})
                  </h3>
                  <span className="text-[11px] text-[#525e57]">NUC CCMAS Compliant</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {fac.programmes.map((prog) => (
                    <Link
                      key={prog.slug}
                      to={`/programme/${prog.slug}`}
                      className="p-3 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] hover:border-[#006B3C] hover:bg-[#e8f5ee]/50 transition-colors flex items-center justify-between gap-2 group"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#1a1a1a] group-hover:text-[#006B3C]">
                          {prog.name}
                        </div>
                        <div className="text-[11px] text-[#525e57]">
                          {prog.degree} • {prog.duration.split('/')[0].trim()}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C8962A] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#eceee9] flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-2 text-[#525e57]">
                  <CheckCircle2 className="w-4 h-4 text-[#006B3C]" />
                  <span>Flagship Lab: <strong className="text-[#1a1a1a]">{fac.facilities[0]}</strong></span>
                </div>
                <Link
                  to="/undergraduate-admission"
                  className="inline-flex items-center gap-1.5 font-bold text-[#006B3C] hover:underline"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Apply to {fac.code}</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
