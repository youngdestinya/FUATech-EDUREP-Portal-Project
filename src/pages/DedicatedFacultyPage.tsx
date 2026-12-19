import React from 'react';
import { useParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import { Mail, MapPin, CheckCircle2, ArrowRight, GraduationCap, BookOpen, FlaskConical, Compass, Target } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { OfficialPortraitPlaceholder } from '../components/OfficialPortraitPlaceholder';
import { ACADEMIC_FACULTIES, ALL_PROGRAMMES } from '../data/institutionalData';
import { getProgrammeVisual } from '../data/programmeVisuals';
import { DedicatedProgrammePage } from './DedicatedProgrammePage';

const ALIAS_MAP: Record<string, string> = {
  scit: 'fcmp',
  fcdt: 'fcmp',
  seet: 'feng',
  spas: 'fast',
  sagr: 'fagr',
  fmgt: 'famt',
};

export const DedicatedFacultyPage: React.FC = () => {
  const { facultyId, schoolId, slug } = useParams();
  const raw = (facultyId || schoolId || slug || 'fagr').toLowerCase();

  const matchingProg = ALL_PROGRAMMES.find((p) => p.slug === raw);
  if (matchingProg) {
    return <DedicatedProgrammePage forcedSlug={matchingProg.slug} />;
  }

  const resolvedId = ALIAS_MAP[raw] || raw;
  const faculty = ACADEMIC_FACULTIES.find((f) => f.id === resolvedId || f.code.toLowerCase() === resolvedId) || ACADEMIC_FACULTIES[0];

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[
          { label: 'Faculties', to: '/faculties' },
          { label: faculty.shortName },
        ]}
        badge={`${faculty.code} · ${faculty.degreeAward} · UTME Cut-Off ${faculty.utmeCutOff}`}
        title={faculty.name}
        subtitle={faculty.tagline}
        actions={
          <>
            <Link
              to="/undergraduate-admission"
              className="min-h-[42px] px-5 py-2.5 rounded-xl bg-[#C8962A] text-[#062516] text-xs font-bold hover:bg-[#e8b84b] transition-colors inline-flex items-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Apply to {faculty.code}</span>
            </Link>
            <Link
              to="/lms"
              className="min-h-[42px] px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4 text-[#e8b84b]" />
              <span>Launch LMS Classroom</span>
            </Link>
          </>
        }
        aside={
          <div className="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-2 text-xs">
            <div className="text-[#e8b84b] font-bold">Office of the Dean</div>
            <div className="font-editorial text-lg font-semibold text-white">{faculty.dean}</div>
            <div className="text-emerald-100/80">{faculty.deanTitle}</div>
            <a href={`mailto:${faculty.deanEmail}`} className="inline-flex items-center gap-1.5 text-[#e8b84b] font-semibold hover:underline pt-1 break-all">
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{faculty.deanEmail}</span>
            </a>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 min-w-0 space-y-8">
          {/* Dean's Welcome Message + Official Portrait Placeholder */}
          <div className="fua-glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <OfficialPortraitPlaceholder name={faculty.dean} roleLabel={`Dean, ${faculty.code}`} />
            <div className="min-w-0 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">
                Dean’s Welcome Address
              </div>
              <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">{faculty.dean}</h2>
              <p className="text-xs font-semibold text-[#8a6112]">{faculty.deanTitle}</p>
              <p className="text-sm text-[#3d4d44] leading-relaxed">{faculty.description}</p>
            </div>
          </div>

          {/* Metrics + Vision & Mission */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="fua-glass-card p-5 rounded-2xl">
              <div className="text-xs text-[#47594e]">Degree Award</div>
              <div className="font-editorial text-xl font-bold text-[#004d2b] mt-0.5">{faculty.degreeAward}</div>
            </div>
            <div className="fua-glass-card p-5 rounded-2xl">
              <div className="text-xs text-[#47594e]">Minimum UTME Cut-Off</div>
              <div className="font-editorial text-xl font-bold text-[#004d2b] tabular-nums mt-0.5">{faculty.utmeCutOff} / 400</div>
            </div>
            <div className="fua-glass-card p-5 rounded-2xl">
              <div className="text-xs text-[#47594e]">Approved Admission Quota</div>
              <div className="font-editorial text-xl font-bold text-[#C8962A] tabular-nums mt-0.5">{faculty.quota} Seats</div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="fua-glass-card p-6 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#006B3C]">
                <Compass className="w-4 h-4 text-[#C8962A]" /> Faculty Vision
              </div>
              <p className="text-xs sm:text-sm text-[#3d4d44] leading-relaxed">
                To be a national benchmark in {faculty.shortName.toLowerCase()} education, applied research, and sustainable agri-industrial innovation aligned with NUC CCMAS standards.
              </p>
            </div>
            <div className="fua-glass-card p-6 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#006B3C]">
                <Target className="w-4 h-4 text-[#C8962A]" /> Academic Mission
              </div>
              <p className="text-xs sm:text-sm text-[#3d4d44] leading-relaxed">
                Equipping graduates across {faculty.programmes.length} accredited departments with hands-on laboratory fluency, SIWES industry exposure, and entrepreneurial problem-solving skills.
              </p>
            </div>
          </div>

          {/* Accredited Departments & Degree Programmes */}
          <div className="space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
              Departments &amp; Degree Programmes ({faculty.programmes.length})
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {faculty.programmes.map((prog) => {
                const visual = getProgrammeVisual(prog.slug, GraduationCap);
                const ProgIcon = visual.icon;

                return (
                  <Link
                    key={prog.slug}
                    to={`/programme/${prog.slug}`}
                    className="group relative p-5 rounded-2xl border backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg flex flex-col justify-between gap-3.5 overflow-hidden min-w-0"
                    style={{
                      background: `linear-gradient(145deg, rgba(${visual.rgb}, 0.14) 0%, rgba(255, 255, 255, 0.74) 56%, rgba(${visual.rgb}, 0.09) 100%)`,
                      borderColor: `rgba(${visual.rgb}, 0.26)`,
                      boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 6px 18px -12px rgba(${visual.rgb}, 0.35)`,
                    }}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[3px] opacity-85 group-hover:opacity-100 transition-opacity"
                      style={{
                        background: `linear-gradient(90deg, ${visual.accent}, rgba(${visual.rgb}, 0.4))`,
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-45 group-hover:opacity-70 transition-opacity duration-300"
                      style={{ backgroundColor: `rgba(${visual.rgb}, 0.22)` }}
                    />

                    <div className="relative space-y-2.5 pt-0.5">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className="font-bold px-2.5 py-0.5 rounded-md shrink-0 backdrop-blur-xs"
                          style={{
                            backgroundColor: `rgba(${visual.rgb}, 0.14)`,
                            color: visual.deep,
                            border: `1px solid rgba(${visual.rgb}, 0.2)`,
                          }}
                        >
                          {prog.degree}
                        </span>
                        <span className="text-[#47594e] font-medium truncate">Cut-Off: {prog.utmeCutOff} · {prog.duration.split('/')[0].trim()}</span>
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
                        <h3 className="font-editorial text-lg font-semibold text-[#14231b] leading-snug pt-0.5">
                          {prog.name}
                        </h3>
                      </div>

                      <p className="text-xs text-[#47594e] line-clamp-2 leading-relaxed">{prog.overview}</p>
                    </div>

                    <div
                      className="relative pt-2.5 border-t text-xs font-bold inline-flex items-center justify-between"
                      style={{
                        borderColor: `rgba(${visual.rgb}, 0.16)`,
                        color: visual.accent,
                      }}
                    >
                      <span>Explore CCMAS curriculum &amp; fees</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 min-w-0 space-y-6">
          <div className="fua-glass-card p-6 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-[#004d2b]">
              <FlaskConical className="w-4 h-4 text-[#C8962A]" />
              <h3 className="text-sm font-bold">Laboratories &amp; Teaching Facilities</h3>
            </div>
            <ul className="space-y-2.5 text-xs text-[#47594e]">
              {faculty.facilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#d3e0d7] text-xs space-y-1.5 text-[#47594e]">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#006B3C] shrink-0" />
                <span>{faculty.location}</span>
              </div>
              <a href={`mailto:${faculty.officeEmail}`} className="flex items-center gap-1.5 text-[#006B3C] font-semibold hover:underline break-all">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{faculty.officeEmail}</span>
              </a>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#004d2b] text-white space-y-3 shadow-lg">
            <div className="text-xs font-bold uppercase tracking-wider text-[#e8b84b]">Other FUATech Faculties</div>
            <div className="space-y-1.5">
              {ACADEMIC_FACULTIES.filter((f) => f.id !== faculty.id).map((other) => (
                <Link
                  key={other.id}
                  to={`/faculties/${other.id}`}
                  className="block px-3.5 py-2.5 rounded-xl bg-white/8 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
                >
                  {other.shortName} ({other.code})
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
