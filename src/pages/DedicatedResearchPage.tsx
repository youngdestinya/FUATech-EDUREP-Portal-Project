import React from 'react';
import { useParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import { FlaskConical, CheckCircle2, Mail, Handshake, ArrowRight, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { RESEARCH_CENTRES } from '../data/institutionalData';

export const DedicatedResearchPage: React.FC<{ forcedSlug?: string }> = ({ forcedSlug }) => {
  const { centreId } = useParams();
  const id = (forcedSlug || centreId || 'craft').toLowerCase();
  const centre = RESEARCH_CENTRES.find((c) => c.id === id) || RESEARCH_CENTRES[0];

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[
          { label: 'Research', to: '/research' },
          { label: centre.acronym },
        ]}
        badge={`${centre.acronym} • ${centre.focusArea}`}
        title={centre.name}
        subtitle={centre.tagline}
        aside={
          <div className="p-5 rounded-xl bg-white/10 border border-white/15 space-y-2 text-xs">
            <div className="text-[#e8b84b] font-bold">Centre Director</div>
            <div className="font-editorial text-lg font-semibold text-white">{centre.director}</div>
            <a href={`mailto:${centre.email}`} className="inline-flex items-center gap-1.5 text-[#e8b84b] font-semibold hover:underline">
              <Mail className="w-3.5 h-3.5" />
              <span>{centre.email}</span>
            </a>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#d9dfd9] space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">Mandate &amp; Research Scope</h2>
            <p className="text-sm text-[#525e57] leading-relaxed">{centre.description}</p>
            <div className="pt-2 space-y-2.5">
              <div className="text-xs font-bold text-[#004d2b]">Strategic Objectives</div>
              {centre.objectives.map((o) => (
                <div key={o} className="flex items-start gap-2.5 text-sm text-[#1a1a1a]">
                  <CheckCircle2 className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                  <span>{o}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#d9dfd9] space-y-4">
            <div className="flex items-center gap-2 text-[#004d2b]">
              <Sparkles className="w-4 h-4 text-[#C8962A]" />
              <h2 className="font-editorial text-2xl font-semibold">Flagship Projects &amp; Active Grants</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {centre.flagshipProjects.map((proj) => (
                <div key={proj.title} className="p-4 rounded-xl bg-[#f5f5f2] border border-[#eceee9] space-y-2">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#e8f5ee] text-[#006B3C] text-[10.5px] font-bold">
                    {proj.status}
                  </span>
                  <h3 className="text-sm font-bold text-[#004d2b]">{proj.title}</h3>
                  <p className="text-xs text-[#525e57] leading-relaxed">{proj.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-4">
            <div className="flex items-center gap-2 text-[#004d2b]">
              <FlaskConical className="w-4 h-4 text-[#C8962A]" />
              <h3 className="text-sm font-bold">Dedicated Laboratories</h3>
            </div>
            <ul className="space-y-2 text-xs text-[#525e57]">
              {centre.labs.map((lab) => (
                <li key={lab} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                  <span className="font-medium text-[#1a1a1a]">{lab}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
            <div className="flex items-center gap-2 text-[#004d2b]">
              <Handshake className="w-4 h-4 text-[#C8962A]" />
              <h3 className="text-sm font-bold">Institutional &amp; Industry Partners</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {centre.partners.map((p) => (
                <span key={p} className="px-2.5 py-1 rounded-lg bg-[#f5f5f2] border border-[#d9dfd9] text-xs font-semibold text-[#004d2b]">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#004d2b] text-white space-y-3">
            <div className="text-xs font-bold text-[#e8b84b]">Other FUATech Research Centres</div>
            <div className="space-y-1.5">
              {RESEARCH_CENTRES.filter((c) => c.id !== centre.id).map((other) => (
                <Link
                  key={other.id}
                  to={`/${other.id}`}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/8 hover:bg-white/15 text-xs font-semibold text-white"
                >
                  <span>{other.acronym}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#e8b84b]" />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
