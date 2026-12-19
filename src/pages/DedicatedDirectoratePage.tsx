import React from 'react';
import { useParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight, Building2, Clock, Target, Compass } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { OfficialPortraitPlaceholder } from '../components/OfficialPortraitPlaceholder';
import { DIRECTORATES } from '../data/institutionalData';

export const DedicatedDirectoratePage: React.FC<{ forcedSlug?: string }> = ({ forcedSlug }) => {
  const { slug } = useParams();
  const target = (forcedSlug || slug || 'dict').toLowerCase();
  const dir = DIRECTORATES.find((d) => d.slug === target) || DIRECTORATES[0];

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[
          { label: 'Directorates', to: '/dict' },
          { label: dir.acronym },
        ]}
        badge={`Statutory Directorate · ${dir.acronym}`}
        title={dir.name}
        subtitle={dir.mandate}
        aside={
          <div className="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-1.5 text-xs">
            <div className="text-[#e8b84b] font-bold">Office of the Director</div>
            <div className="font-editorial text-lg font-semibold text-white">{dir.director}</div>
            <div className="text-emerald-100/80">{dir.directorTitle}</div>
            <a href={`mailto:${dir.email}`} className="inline-flex items-center gap-1.5 text-[#e8b84b] font-semibold hover:underline pt-1 break-all">
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{dir.email}</span>
            </a>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 min-w-0 space-y-6">
          {/* Director's Welcome Message with Official Portrait Placeholder */}
          <div className="fua-glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <OfficialPortraitPlaceholder name={dir.director} roleLabel={`Director, ${dir.acronym}`} />
            <div className="min-w-0 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">
                Director’s Welcome Message
              </div>
              <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                {dir.director}
              </h2>
              <p className="text-xs font-semibold text-[#8a6112]">{dir.directorTitle}</p>
              <p className="text-sm text-[#3d4d44] leading-relaxed">
                Welcome to the {dir.name} ({dir.acronym}) at the Federal University of Agriculture and Technology, Obio Akpa.{' '}
                {dir.description}
              </p>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="fua-glass-card rounded-2xl p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#006B3C] text-xs font-bold uppercase tracking-wider">
                <Compass className="w-4 h-4 text-[#C8962A]" />
                <span>Directorate Vision</span>
              </div>
              <p className="text-sm text-[#3d4d44] leading-relaxed">
                To deliver world-class, transparent, and digitally enabled {dir.name.replace('Directorate of ', '').toLowerCase()} standards that uphold FUATech’s mandate of eco-innovation, institutional integrity, and academic excellence.
              </p>
            </div>
            <div className="fua-glass-card rounded-2xl p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#006B3C] text-xs font-bold uppercase tracking-wider">
                <Target className="w-4 h-4 text-[#C8962A]" />
                <span>Statutory Mission</span>
              </div>
              <p className="text-sm text-[#3d4d44] leading-relaxed">
                {dir.mandate}
              </p>
            </div>
          </div>

          {/* Core Services & Statutory Functions */}
          <div className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
              Statutory Functions &amp; Core Services
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {dir.services.map((s) => (
                <div key={s.title} className="p-4 rounded-xl bg-white border border-[#d3e0d7] space-y-1.5">
                  <div className="text-sm font-bold text-[#004d2b]">{s.title}</div>
                  <p className="text-xs text-[#47594e] leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* SERVICOM SLA Benchmarks */}
          <div className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#006B3C] text-xs font-bold uppercase tracking-wider">
              <Clock className="w-4 h-4 text-[#C8962A]" />
              <span>SERVICOM Service Level Agreements (SLAs)</span>
            </div>
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-white border border-[#d3e0d7]">
                <div className="font-mono font-bold text-[#006B3C] text-base">24 Hours</div>
                <div className="font-bold text-[#004d2b] mt-1">Initial Acknowledgement</div>
                <div className="text-[#47594e] mt-0.5">All official emails &amp; portal requests logged with tracking ref.</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#d3e0d7]">
                <div className="font-mono font-bold text-[#006B3C] text-base">48–72 Hours</div>
                <div className="font-bold text-[#004d2b] mt-1">Standard Resolution</div>
                <div className="text-[#47594e] mt-0.5">Operational requests resolved by assigned {dir.acronym} unit head.</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#d3e0d7]">
                <div className="font-mono font-bold text-[#C8962A] text-base">Zero Fee</div>
                <div className="font-bold text-[#004d2b] mt-1">Anti-Bribery Guarantee</div>
                <div className="text-[#47594e] mt-0.5">All statutory fees are paid strictly via official Remita TSA RRR.</div>
              </div>
            </div>
          </div>

          {dir.quickLinks && dir.quickLinks.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {dir.quickLinks.map((ql) => (
                <Link
                  key={ql.to}
                  to={ql.to}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C] transition-colors"
                >
                  <span>{ql.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#e8b84b]" />
                </Link>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 min-w-0 space-y-6">
          <div className="fua-glass-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#004d2b]">
              <Building2 className="w-4 h-4 text-[#C8962A]" />
              <h3 className="text-sm font-bold">Operational Units</h3>
            </div>
            <ul className="space-y-2.5 text-xs text-[#47594e]">
              {dir.units.map((u) => (
                <li key={u} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                  <span className="font-medium text-[#102419]">{u}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#d3e0d7] space-y-2 text-xs text-[#47594e]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#006B3C] shrink-0" />
                <span>{dir.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#006B3C] shrink-0" />
                <span>{dir.phone}</span>
              </div>
              <a href={`mailto:${dir.email}`} className="flex items-center gap-2 font-bold text-[#006B3C] hover:underline break-all">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{dir.email}</span>
              </a>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#004d2b] text-white space-y-3 shadow-lg">
            <div className="text-xs font-bold uppercase tracking-wider text-[#e8b84b]">All University Directorates</div>
            <div className="space-y-1.5">
              {DIRECTORATES.map((other) => (
                <Link
                  key={other.slug}
                  to={`/directorates/${other.slug}`}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    other.slug === dir.slug ? 'bg-[#C8962A] text-[#062516] font-bold' : 'bg-white/8 hover:bg-white/15 text-white'
                  }`}
                >
                  <span className="truncate">{other.acronym} — {other.name.replace('Directorate of ', '').replace('Division', '')}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
