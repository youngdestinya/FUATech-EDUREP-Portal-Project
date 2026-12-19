import React from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { FlaskConical, ArrowRight, Mail, CheckCircle2, Globe } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { RESEARCH_CENTRES } from '../data/institutionalData';

export const ResearchPage: React.FC = () => {
  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Research & Innovation' }]}
        badge="7 Specialized Research Centres • TETFund NRF & Industry R&D"
        title="Research, Eco-Innovation & Applied Discovery"
        subtitle="Research at FUATech is deliberately directed toward solving real-world agricultural, food processing, environmental, energy, and digital transformation challenges across Nigeria and Africa."
        actions={
          <>
            <a
              href="mailto:research@fuatech.edu.ng"
              className="px-5 py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] inline-flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4" />
              <span>Partner With FUATech (research@fuatech.edu.ng)</span>
            </a>
            <Link
              to="/e-library"
              className="px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10"
            >
              Institutional Repository &amp; E-Library
            </Link>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Highlight Feature Banner */}
        <div className="rounded-2xl overflow-hidden bg-white border border-[#d9dfd9] grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src="/images/smart-agritech-lab.jpg"
              alt="FUATech Agritech Innovation Laboratory"
              className="w-full h-full min-h-[240px] object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <div className="text-xs font-bold text-[#C8962A]">Obio Akpa Living Laboratory</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
              From Laboratory Discovery to Commercial Farm Impact
            </h2>
            <p className="text-sm text-[#525e57] leading-relaxed">
              Every FUATech research centre operates in tandem with our 25-hectare Smart Research Farm, pilot agro-processing plant, and GPU computing cluster — enabling rapid field validation with smallholder farmers, federal research institutes, and industrial partners.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-[#e8f5ee] text-[#004d2b]">
                <div className="font-editorial text-xl font-bold">7 Centres</div>
                <div className="text-[11px] font-medium">Interdisciplinary R&amp;D</div>
              </div>
              <div className="p-3 rounded-xl bg-[#faf3e1] text-[#004d2b]">
                <div className="font-editorial text-xl font-bold">25 Ha</div>
                <div className="text-[11px] font-medium">Smart Research Farm</div>
              </div>
              <div className="p-3 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-[#004d2b]">
                <div className="font-editorial text-xl font-bold">14+</div>
                <div className="text-[11px] font-medium">Active National Grants</div>
              </div>
            </div>
          </div>
        </div>

        {/* All 7 Centres Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {RESEARCH_CENTRES.map((centre) => (
            <div
              key={centre.id}
              className="p-6 rounded-2xl bg-white border border-[#d9dfd9] hover:border-[#006B3C] transition-colors flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#004d2b] text-[#e8b84b] font-mono text-xs font-bold">
                    {centre.acronym}
                  </span>
                  <span className="text-[11px] font-semibold text-[#006B3C]">{centre.focusArea}</span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#004d2b] leading-snug">
                  {centre.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#525e57] leading-relaxed">{centre.description}</p>
                <div className="space-y-1.5 pt-1">
                  {centre.objectives.slice(0, 2).map((obj) => (
                    <div key={obj} className="flex items-start gap-2 text-xs text-[#1a1a1a]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#006B3C] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#eceee9] flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="text-[#525e57]">
                  Director: <strong className="text-[#004d2b]">{centre.director}</strong>
                </div>
                <Link
                  to={`/${centre.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#e8f5ee] text-[#004d2b] font-bold hover:bg-[#006B3C] hover:text-white transition-colors"
                >
                  <span>Explore {centre.acronym}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
