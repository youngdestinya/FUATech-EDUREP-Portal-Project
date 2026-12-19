import React from 'react';
import { useParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import { GraduationCap, CheckCircle2, BookOpen, Briefcase, Clock, Award, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { OfficialPortraitPlaceholder } from '../components/OfficialPortraitPlaceholder';
import { ACADEMIC_FACULTIES, ALL_PROGRAMMES } from '../data/institutionalData';

export const DedicatedProgrammePage: React.FC<{ forcedSlug?: string }> = ({ forcedSlug }) => {
  const { progSlug } = useParams();
  const slug = (forcedSlug || progSlug || '').toLowerCase();
  const programme = ALL_PROGRAMMES.find((p) => p.slug === slug) || ALL_PROGRAMMES[0];
  const faculty = ACADEMIC_FACULTIES.find((f) => f.id === programme.facultyId) || ACADEMIC_FACULTIES[0];
  const hodLabel = `Ag. Head of Department, ${programme.name}`;

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[
          { label: 'Programmes', to: '/programmes' },
          { label: faculty.shortName, to: `/faculties/${faculty.id}` },
          { label: programme.name },
        ]}
        badge={`${programme.degree} · ${programme.accreditation}`}
        title={`${programme.degree} ${programme.name}`}
        subtitle={programme.overview}
        actions={
          <>
            <Link
              to="/undergraduate-admission"
              className="min-h-[42px] px-5 py-2.5 rounded-xl bg-[#C8962A] text-[#062516] text-xs font-bold hover:bg-[#e8b84b] transition-colors inline-flex items-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Apply for This Programme</span>
            </Link>
            <Link
              to={`/faculties/${faculty.id}`}
              className="min-h-[42px] px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
            >
              Visit {faculty.shortName}
            </Link>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 min-w-0 space-y-6">
          {/* HOD Welcome & Academic Advisory Card */}
          <div className="fua-glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <OfficialPortraitPlaceholder name={hodLabel} roleLabel="Head of Department" size="md" />
            <div className="min-w-0 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">
                Departmental Welcome &amp; NUC CCMAS Mandate
              </div>
              <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">
                Department of {programme.name}
              </h2>
              <p className="text-sm text-[#3d4d44] leading-relaxed">
                Hosted within the <strong>{faculty.name}</strong> ({faculty.code}), our {programme.degree} {programme.name} programme combines the National Universities Commission Core Curriculum and Minimum Academic Standards (CCMAS) with FUATech’s hands-on smart-campus laboratories and mandatory SIWES field immersion.
              </p>
            </div>
          </div>

          {/* Quick Specs */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="fua-glass-card p-5 rounded-2xl">
              <div className="flex items-center gap-1.5 text-xs text-[#47594e]">
                <Clock className="w-3.5 h-3.5 text-[#C8962A]" />
                <span>Duration</span>
              </div>
              <div className="font-bold text-sm text-[#004d2b] mt-1">{programme.duration}</div>
            </div>
            <div className="fua-glass-card p-5 rounded-2xl">
              <div className="flex items-center gap-1.5 text-xs text-[#47594e]">
                <Award className="w-3.5 h-3.5 text-[#C8962A]" />
                <span>Minimum UTME Cut-Off</span>
              </div>
              <div className="font-bold text-sm text-[#004d2b] mt-1 tabular-nums">{programme.utmeCutOff} / 400</div>
            </div>
            <div className="fua-glass-card p-5 rounded-2xl">
              <div className="flex items-center gap-1.5 text-xs text-[#47594e]">
                <GraduationCap className="w-3.5 h-3.5 text-[#C8962A]" />
                <span>Est. Sessional Charges</span>
              </div>
              <div className="font-bold text-sm text-[#006B3C] mt-1">{programme.tuitionEstimate}</div>
            </div>
          </div>

          {/* Entry Requirements */}
          <div className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">Admission &amp; Entry Requirements</h2>
            <div className="space-y-3 text-sm text-[#47594e]">
              <div>
                <div className="text-xs font-bold text-[#004d2b] mb-1.5">UTME Subject Combination</div>
                <div className="flex flex-wrap gap-2">
                  {programme.utmeSubjects.map((subj) => (
                    <span key={subj} className="px-3 py-1 rounded-lg bg-[#e8f5ee] text-[#004d2b] text-xs font-semibold">
                      {subj}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-[#004d2b] mb-1">O’Level Requirement</div>
                <p className="text-xs sm:text-sm leading-relaxed">{programme.olevelSummary}</p>
              </div>
              <div>
                <div className="text-xs font-bold text-[#004d2b] mb-1">Direct Entry (200 Level)</div>
                <p className="text-xs sm:text-sm leading-relaxed">
                  Minimum of Upper Credit ND / HND in a relevant discipline, or at least two A’Level / IJMB / JUPEB passes in core science or management subjects alongside full O’Level requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Real NUC CCMAS Core Modules */}
          <div className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">Selected NUC CCMAS Core Courses</h2>
              <Link to="/open-courseware" className="text-xs font-bold text-[#006B3C] hover:underline">
                Open Courseware →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {programme.coreModules.map((mod) => (
                <div key={mod} className="p-3.5 rounded-xl bg-white border border-[#d3e0d7] flex items-start gap-2.5 text-xs font-semibold text-[#102419]">
                  <BookOpen className="w-4 h-4 text-[#006B3C] shrink-0 mt-0.5" />
                  <span>{mod}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 min-w-0 space-y-6">
          <div className="fua-glass-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#004d2b]">
              <Briefcase className="w-4 h-4 text-[#C8962A]" />
              <h3 className="text-sm font-bold">Career Pathways</h3>
            </div>
            <ul className="space-y-2.5 text-xs text-[#47594e]">
              {programme.careerPaths.map((cp) => (
                <li key={cp} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006B3C] shrink-0" />
                  <span className="font-medium text-[#102419]">{cp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-[#004d2b] text-white space-y-3 shadow-lg">
            <div className="text-xs font-bold uppercase tracking-wider text-[#e8b84b]">Ready to Join FUATech?</div>
            <p className="text-xs text-emerald-100/85 leading-relaxed">
              Submit your 2026/2027 Post-UTME or Direct Entry screening application directly on the FUATech EduERP portal. Estimated sessional charges: <strong>{programme.tuitionEstimate}</strong> (payable strictly via Remita TSA RRR).
            </p>
            <Link
              to="/undergraduate-admission"
              className="flex items-center justify-center gap-1.5 w-full min-h-[44px] rounded-xl bg-[#C8962A] text-[#062516] text-xs font-bold hover:bg-[#e8b84b]"
            >
              <span>Start Application</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a href="mailto:admissions@fuatech.edu.ng" className="block text-center text-[11px] text-emerald-200 hover:text-[#e8b84b]">
              Questions? admissions@fuatech.edu.ng
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
};
