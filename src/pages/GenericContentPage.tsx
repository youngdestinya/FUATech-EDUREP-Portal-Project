import React from 'react';
import { useParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import { ArrowRight, Crown, ShieldCheck, User } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PRINCIPAL_OFFICERS, STATIC_INSTITUTIONAL_PAGES } from '../data/institutionalData';

const GovernanceOrganogram: React.FC = () => {
  const vc = PRINCIPAL_OFFICERS.find((o) => o.id === 'vc');
  const registrar = PRINCIPAL_OFFICERS.find((o) => o.id === 'registrar');
  const bursar = PRINCIPAL_OFFICERS.find((o) => o.id === 'bursar');
  const librarian = PRINCIPAL_OFFICERS.find((o) => o.id === 'librarian');
  const principalOfficers = [registrar, bursar, librarian].filter(Boolean);

  return (
    <section
      aria-label="FUATech Statutory Governance Organogram"
      className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-white border border-[#d9dfd9] shadow-xs"
    >
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a6112]">
          <Crown className="w-3.5 h-3.5 text-[#C8962A]" />
          <span>Statutory Governance &amp; Executive Hierarchy</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
          University Leadership Organogram
        </h2>
        <p className="text-sm text-[#525e57]">
          Line of statutory authority from the Visitor through the Governing Council and Vice-Chancellor to the Principal Officers of FUATech, Obio Akpa.
        </p>
      </div>

      <div className="flex flex-col items-center">
        {/* TIER 1: VISITOR (PRESIDENT OF THE FEDERAL REPUBLIC OF NIGERIA) */}
        <div className="w-full max-w-md rounded-2xl bg-gradient-to-b from-[#00361e] to-[#004d2b] text-white border-2 border-[#C8962A]/70 shadow-md p-5 flex flex-col items-center text-center">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-[3px] border-[#e8b84b] shadow-md mb-3 bg-[#002916]">
            <img
              src="/images/visitor-tinubu.jpg"
              alt="His Excellency, President Bola Ahmed Tinubu, GCFR — Visitor to FUATech"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#e8b84b]/20 border border-[#e8b84b]/50 text-[#e8b84b] text-[10px] font-extrabold uppercase tracking-[0.14em] mb-2">
            The Visitor
          </span>
          <h3 className="font-editorial text-xl font-bold text-white leading-snug">
            H.E. Bola Ahmed Tinubu, GCFR
          </h3>
          <p className="text-xs text-emerald-100/90 mt-1 leading-relaxed">
            President &amp; Commander-in-Chief of the Armed Forces, Federal Republic of Nigeria
          </p>
        </div>

        {/* Connector: Visitor -> Pro-Chancellor */}
        <div className="flex flex-col items-center" aria-hidden="true">
          <div className="w-0.5 h-7 bg-[#006B3C]/45" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#C8962A] ring-4 ring-[#C8962A]/15" />
          <div className="w-0.5 h-4 bg-[#006B3C]/45" />
        </div>

        {/* TIER 2: PRO-CHANCELLOR & CHAIRMAN OF COUNCIL (PLACEHOLDER) */}
        <div className="w-full max-w-md rounded-2xl bg-[#f7faf8] border-2 border-dashed border-[#006B3C]/45 p-5 flex flex-col items-center text-center shadow-xs">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#006B3C]/40 bg-gradient-to-b from-[#004d2b] to-[#002916] text-white flex flex-col items-center justify-center relative mb-3 shadow-sm">
            <img
              src="/fuatech-logo.png"
              alt=""
              aria-hidden="true"
              className="w-6 h-6 rounded-full bg-white p-0.5 object-contain absolute top-2 right-2 opacity-90"
            />
            <User className="w-10 h-10 text-emerald-100/80" />
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#e8b84b] mt-0.5">
              Placeholder
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#e8f5ee] border border-[#006B3C]/25 text-[#004d2b] text-[10px] font-extrabold uppercase tracking-[0.12em] mb-2">
            <ShieldCheck className="w-3 h-3 text-[#006B3C]" />
            Pro-Chancellor &amp; Chairman of Council
          </span>
          <h3 className="font-editorial text-xl font-bold text-[#004d2b] leading-snug">
            Pro-Chancellor (Placeholder)
          </h3>
          <p className="text-xs text-[#525e57] mt-1 leading-relaxed">
            Chairman, Governing Council — Federal University of Agriculture and Technology, Obio Akpa
          </p>
        </div>

        {/* Connector: Pro-Chancellor -> Vice-Chancellor */}
        <div className="flex flex-col items-center" aria-hidden="true">
          <div className="w-0.5 h-7 bg-[#006B3C]/45" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#006B3C] ring-4 ring-[#006B3C]/15" />
          <div className="w-0.5 h-4 bg-[#006B3C]/45" />
        </div>

        {/* TIER 3: VICE-CHANCELLOR */}
        {vc && (
          <div className="w-full max-w-md rounded-2xl bg-white border-2 border-[#006B3C] shadow-md p-5 flex flex-col items-center text-center">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-[3px] border-[#006B3C] shadow-sm mb-3 bg-[#e8f5ee]">
              <img
                src={vc.portrait}
                alt={`${vc.name} — ${vc.role}`}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#006B3C] text-white text-[10px] font-extrabold uppercase tracking-[0.12em] mb-2">
              {vc.role}
            </span>
            <h3 className="font-editorial text-xl font-bold text-[#004d2b] leading-snug">
              {vc.name}
            </h3>
            <div className="text-[11px] font-semibold text-[#8a6112] mt-0.5">{vc.qualifications}</div>
            <p className="text-xs text-[#525e57] mt-1 leading-relaxed">
              Chief Executive &amp; Academic Officer · Chairman of Senate
            </p>
          </div>
        )}

        {/* Branch Connector: Vice-Chancellor -> 3 Principal Officers */}
        <div className="w-full flex flex-col items-center" aria-hidden="true">
          <div className="w-0.5 h-7 bg-[#006B3C]/45" />
          <div className="hidden md:block w-[66.666%] h-0.5 bg-[#006B3C]/45" />
          <div className="hidden md:grid md:grid-cols-3 w-full">
            <div className="flex justify-center">
              <div className="w-0.5 h-6 bg-[#006B3C]/45" />
            </div>
            <div className="flex justify-center">
              <div className="w-0.5 h-6 bg-[#006B3C]/45" />
            </div>
            <div className="flex justify-center">
              <div className="w-0.5 h-6 bg-[#006B3C]/45" />
            </div>
          </div>
        </div>

        {/* TIER 4: 3 PRINCIPAL OFFICERS */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-5 mt-2 md:mt-0">
          {principalOfficers.map((officer) =>
            officer ? (
              <div
                key={officer.id}
                className="rounded-2xl bg-[#fbfcfa] border border-[#c5d9cd] hover:border-[#006B3C]/60 transition-colors p-5 flex flex-col items-center text-center shadow-xs"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#C8962A]/75 shadow-sm mb-3 bg-[#e8f5ee]">
                  <img
                    src={officer.portrait}
                    alt={`${officer.name} — ${officer.role}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#e8f5ee] text-[#004d2b] text-[10px] font-bold uppercase tracking-[0.1em] mb-2">
                  {officer.role}
                </span>
                <h3 className="font-editorial text-lg font-bold text-[#004d2b] leading-snug">
                  {officer.name}
                </h3>
                <div className="text-[11px] font-semibold text-[#8a6112] mt-0.5">
                  {officer.qualifications}
                </div>
                <p className="text-xs text-[#525e57] mt-1.5 leading-relaxed">
                  {officer.office}
                </p>
              </div>
            ) : null
          )}
        </div>
      </div>
    </section>
  );
};

export const GenericContentPage: React.FC = () => {
  const { slug } = useParams();
  const key = (slug || 'governing-council').toLowerCase();
  const page = STATIC_INSTITUTIONAL_PAGES[key] || STATIC_INSTITUTIONAL_PAGES['governing-council'];
  const showOrganogram = key === 'governing-council' || key === 'organogram';

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: page.category }, { label: page.title }]}
        badge={page.category}
        title={page.title}
        subtitle={page.subtitle}
      />

      <div className={`${showOrganogram ? 'max-w-5xl' : 'max-w-4xl'} mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6`}>
        {showOrganogram && <GovernanceOrganogram />}

        {page.sections.map((sec) => (
          <div key={sec.heading} className="p-6 sm:p-8 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">{sec.heading}</h2>
            {sec.body.map((p, idx) => (
              <p key={idx} className="text-sm text-[#525e57] leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        ))}

        {page.cta && (
          <div className="pt-2">
            <Link
              to={page.cta.to}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#006B3C] text-white text-xs font-bold hover:bg-[#004d2b]"
            >
              <span>{page.cta.label}</span>
              <ArrowRight className="w-4 h-4 text-[#e8b84b]" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
