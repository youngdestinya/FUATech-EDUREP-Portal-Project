import React, { useState } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { Mail, MapPin, Award, CheckCircle2, Music, ArrowRight, Building2, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { InstitutionalCrestShowcase } from '../components/InstitutionalCrestShowcase';
import { CORE_VALUES, FUATECH_IDENTITY, PRINCIPAL_OFFICERS } from '../data/institutionalData';

export const AboutPage: React.FC = () => {
  const [showAnthem, setShowAnthem] = useState(false);

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'About FUATech' }]}
        badge="Federal University • Est. 2025 • Obio Akpa"
        title="About the Federal University of Agriculture and Technology (FUATech)"
        subtitle="Building a globally respected citadel of eco-innovation, climate-smart agriculture, engineering, and enterprise technology in Akwa Ibom State, Nigeria."
        actions={
          <>
            <Link
              to="/faculties"
              className="px-5 py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] transition-colors"
            >
              Explore 7 Faculties
            </Link>
            <Link
              to="/people"
              className="px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
            >
              People Directory
            </Link>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Historical Genesis & Identity */}
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-bold text-[#C8962A]">Historical Genesis &amp; Mandate</div>
            <h2 className="font-editorial text-3xl font-semibold text-[#004d2b]">
              Pioneering Smart Agriculture &amp; Applied Technology from Obio Akpa
            </h2>
            <p className="text-sm sm:text-base text-[#525e57] leading-relaxed">
              The Federal University of Agriculture and Technology (FUATech), Obio Akpa, Oruk Anam LGA, Akwa Ibom State was established by the Federal Government of Nigeria to bridge tropical food production systems with cutting-edge engineering, biotechnology, agribusiness, and digital computing.
            </p>
            <p className="text-sm sm:text-base text-[#525e57] leading-relaxed">
              Guided by its official motto — <strong className="text-[#004d2b]">{FUATECH_IDENTITY.motto}</strong> — FUATech pairs NUC CCMAS-aligned academic rigour with hands-on laboratory, workshop, and 25-hectare smart-farm immersion so graduates enter the global economy as innovators and job creators.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-white border border-[#d9dfd9] space-y-1.5">
                <div className="text-xs font-bold text-[#006B3C]">Active Learner Paradigm</div>
                <p className="text-xs text-[#525e57] leading-relaxed">
                  Every programme integrates fieldwork, Hybrid LMS classrooms, SIWES industrial attachments, and enterprise venture design.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-[#d9dfd9] space-y-1.5">
                <div className="text-xs font-bold text-[#C8962A]">Societal &amp; Economic Impact</div>
                <p className="text-xs text-[#525e57] leading-relaxed">
                  Direct research transfer to smallholder cooperatives, agro-processors, and technology ecosystems across Akwa Ibom State and Nigeria.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-white border border-[#d9dfd9] shadow-sm">
              <InstitutionalCrestShowcase variant="charter" />
              <div className="p-5 flex items-center gap-4 border-t border-[#eceee9]">
                <img src="/fuatech-logo.png" alt="FUATech Crest" className="w-12 h-12 object-contain shrink-0" />
                <div>
                  <div className="text-xs font-bold text-[#004d2b]">Official University Seal &amp; Charter</div>
                  <div className="text-xs text-[#525e57]">{FUATECH_IDENTITY.motto} • {FUATECH_IDENTITY.secondaryMotto}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission Band */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="p-7 rounded-2xl bg-[#004d2b] text-white space-y-3">
            <div className="text-xs font-bold text-[#e8b84b]">University Vision</div>
            <h3 className="font-editorial text-2xl font-semibold">Where We Are Leading</h3>
            <p className="text-sm text-emerald-100/90 leading-relaxed">{FUATECH_IDENTITY.vision}</p>
          </div>
          <div className="p-7 rounded-2xl bg-white border-2 border-[#C8962A]/40 space-y-3">
            <div className="text-xs font-bold text-[#C8962A]">University Mission</div>
            <h3 className="font-editorial text-2xl font-semibold text-[#004d2b]">How We Deliver Excellence</h3>
            <p className="text-sm text-[#525e57] leading-relaxed">{FUATECH_IDENTITY.mission}</p>
          </div>
        </section>

        {/* Vice-Chancellor's Desk */}
        <section className="rounded-2xl bg-white border border-[#d9dfd9] p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex flex-col items-center text-center space-y-3">
            <img
              src={PRINCIPAL_OFFICERS[0].portrait}
              alt={PRINCIPAL_OFFICERS[0].name}
              className="w-40 h-40 rounded-2xl object-cover border-4 border-[#C8962A] shadow-md"
            />
            <div>
              <div className="font-editorial text-xl font-bold text-[#004d2b]">{PRINCIPAL_OFFICERS[0].name}</div>
              <div className="text-xs font-semibold text-[#C8962A]">{PRINCIPAL_OFFICERS[0].role}</div>
              <a href="mailto:vc@fuatech.edu.ng" className="text-xs text-[#006B3C] font-semibold hover:underline">
                vc@fuatech.edu.ng
              </a>
            </div>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <div className="text-xs font-bold text-[#C8962A]">From the Vice-Chancellor’s Desk</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
              “Building a Digitally Sovereign, Solution-Driven University for the 21st Century.”
            </h2>
            <p className="text-sm text-[#525e57] leading-relaxed">
              Welcome to the Federal University of Agriculture and Technology (FUATech), Obio Akpa. Nigeria’s future prosperity depends on modernizing our agricultural value chains with robotics, biotechnology, precision irrigation, clean energy, and resilient enterprise software.
            </p>
            <p className="text-sm text-[#525e57] leading-relaxed">
              From day one, we designed FUATech as an integrated Enterprise ERP campus — guaranteeing transparent JAMB CAPS admissions, Remita TSA financial accountability, Microsoft 365 cloud collaboration, and globally verifiable academic credentials for every scholar who walks through our gates.
            </p>
          </div>
        </section>

        {/* Principal Officers */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-[#C8962A]">Executive Leadership</div>
              <h2 className="font-editorial text-3xl font-semibold text-[#004d2b]">Principal Officers</h2>
            </div>
            <div className="flex gap-3 text-xs font-bold">
              <Link to="/page/governing-council" className="text-[#006B3C] hover:underline">Governing Council</Link>
              <Link to="/page/organogram" className="text-[#006B3C] hover:underline">Leadership Organogram</Link>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRINCIPAL_OFFICERS.map((po) => (
              <div key={po.id} className="rounded-2xl bg-white border border-[#d9dfd9] p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={po.portrait}
                      alt={po.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#C8962A]"
                    />
                    <div>
                      <div className="text-[11px] font-bold text-[#C8962A]">{po.role}</div>
                      <div className="font-editorial text-lg font-semibold text-[#004d2b] leading-snug">{po.name}</div>
                    </div>
                  </div>
                  <p className="text-xs text-[#525e57] leading-relaxed">{po.bio}</p>
                </div>
                <div className="pt-3 border-t border-[#eceee9] space-y-1 text-xs">
                  <a href={`mailto:${po.email}`} className="font-bold text-[#006B3C] hover:underline flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#C8962A]" />
                    <span>{po.email}</span>
                  </a>
                  <div className="text-[11px] text-[#525e57] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{po.office}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Core Values */}
        <section className="space-y-6">
          <div>
            <div className="text-xs font-bold text-[#C8962A]">What We Stand For</div>
            <h2 className="font-editorial text-3xl font-semibold text-[#004d2b]">Our Eight Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_VALUES.map((val) => (
              <div key={val.title} className="p-5 rounded-xl bg-white border border-[#d9dfd9] space-y-2">
                <div className="flex items-center gap-2 text-[#006B3C]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <h3 className="text-sm font-bold text-[#004d2b]">{val.title}</h3>
                </div>
                <p className="text-xs text-[#525e57] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Official Anthem Card */}
        <section className="rounded-2xl bg-[#004d2b] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#e8b84b]">
              <Music className="w-4 h-4" />
              <span>University Identity</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">The Official FUATech Anthem</h2>
            <p className="text-xs sm:text-sm text-emerald-100/85">
              “Hail FUATech, proud beacon of our land — Eco-innovation, food sustainability!”
            </p>
            {showAnthem && (
              <div className="mt-4 p-4 rounded-xl bg-white/10 text-xs sm:text-sm space-y-2 text-emerald-50">
                <p><strong>Stanza I:</strong> Hail FUATech, proud beacon of our land, In Obio Akpa where bright visions stand; With fertile earth and science intertwined, We forge the future for all humankind.</p>
                <p><strong>Chorus:</strong> Eco-innovation, food sustainability! Smart technology, excellence and integrity! Rise O FUATech, shine across the globe, Building Nigeria with wisdom and hope!</p>
                <p><strong>Stanza II:</strong> From fields of harvest to the digital sky, Our minds are sharpened and our standards high; In labs and farms we innovate and lead, Sustaining nations through each noble deed.</p>
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowAnthem(!showAnthem)}
              className="px-5 py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] cursor-pointer"
            >
              {showAnthem ? 'Hide Anthem Lyrics' : 'Read Anthem Lyrics'}
            </button>
            <Link
              to="/transparency"
              className="px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-[#e8b84b]" />
              <span>Governance &amp; Transparency</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
