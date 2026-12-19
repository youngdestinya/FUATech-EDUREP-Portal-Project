import React from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { PageHero } from '../components/PageHero';
import { ACADEMIC_FACULTIES, DIRECTORATES, RESEARCH_CENTRES, STATIC_INSTITUTIONAL_PAGES } from '../data/institutionalData';

export const SitemapPage: React.FC = () => {
  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Sitemap' }]}
        badge="Complete Institutional Directory • fuatech.edu.ng"
        title="FUATech Site Index & Visual Sitemap"
        subtitle="Direct links to every institutional page, academic faculty, degree programme, statutory directorate, research centre, and EduERP portal."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#004d2b]">Primary Institutional Pages</h2>
          <ul className="space-y-1.5 text-xs font-semibold text-[#006B3C]">
            <li><Link to="/" className="hover:underline">Homepage (fuatech.edu.ng)</Link></li>
            <li><Link to="/about" className="hover:underline">About FUATech</Link></li>
            <li><Link to="/admissions" className="hover:underline">Admissions 2026/2027 Overview</Link></li>
            <li><Link to="/undergraduate-admission" className="hover:underline">Undergraduate Admission Application Portal</Link></li>
            <li><Link to="/faculties" className="hover:underline">All 7 Academic Faculties</Link></li>
            <li><Link to="/programmes" className="hover:underline">All 40 Degree Programmes</Link></li>
            <li><Link to="/academic-calendar" className="hover:underline">Senate Academic Calendar (2026/27)</Link></li>
            <li><Link to="/people" className="hover:underline">People &amp; Staff Census Directory</Link></li>
            <li><Link to="/transparency" className="hover:underline">Institutional Transparency &amp; FOI</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact &amp; Official Email Directory</Link></li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#004d2b]">Enterprise EduERP &amp; Digital Portals</h2>
          <ul className="space-y-1.5 text-xs font-semibold text-[#006B3C]">
            <li><Link to="/portals" className="hover:underline">Unified Portals Hub</Link></li>
            <li><Link to="/student-portal" className="hover:underline">Enterprise EduERP &amp; Student Portal</Link></li>
            <li><Link to="/login" className="hover:underline">RBAC Staff &amp; Student Sign-In</Link></li>
            <li><Link to="/m365" className="hover:underline">Microsoft 365 Institutional Email (@fuatech.edu.ng)</Link></li>
            <li><Link to="/e-learning" className="hover:underline">Hybrid LMS Virtual Classroom</Link></li>
            <li><Link to="/e-library" className="hover:underline">E-Library &amp; Knowledge Commons</Link></li>
            <li><Link to="/open-courseware" className="hover:underline">Open Courseware Repository</Link></li>
            <li><Link to="/transcript" className="hover:underline">Official iTranscript Application</Link></li>
            <li><Link to="/verification" className="hover:underline">Records &amp; Studentship Verification</Link></li>
            <li><Link to="/credential-confirmation" className="hover:underline">Degree Certificate Confirmation</Link></li>
            <li><Link to="/cms" className="hover:underline">Editorial CMS Publishing Studio</Link></li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#004d2b]">Campus Life, Media &amp; Legal</h2>
          <ul className="space-y-1.5 text-xs font-semibold text-[#006B3C]">
            <li><Link to="/media" className="hover:underline">News, Press Releases &amp; Bulletins</Link></li>
            <li><Link to="/photo-gallery" className="hover:underline">University Photo Gallery</Link></li>
            <li><Link to="/video-gallery" className="hover:underline">University Video Broadcasts</Link></li>
            <li><Link to="/sports" className="hover:underline">FUATech Sports Centre &amp; VC’s Cup</Link></li>
            <li><Link to="/complaints" className="hover:underline">Student Complaints &amp; SERVICOM</Link></li>
            <li><Link to="/faq" className="hover:underline">Frequently Asked Questions</Link></li>
            {Object.entries(STATIC_INSTITUTIONAL_PAGES).map(([slug, p]) => (
              <li key={slug}><Link to={`/page/${slug}`} className="hover:underline">{p.title}</Link></li>
            ))}
            <li><Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link to="/terms-of-use" className="hover:underline">Terms of Use</Link></li>
            <li><Link to="/cookie-policy" className="hover:underline">Cookie Policy</Link></li>
          </ul>
          <h3 className="font-editorial text-lg font-semibold text-[#004d2b] pt-2 border-t border-[#eceee9]">
            Institutional Policies (Senate)
          </h3>
          <ul className="space-y-1.5 text-xs font-semibold text-[#006B3C]">
            <li><Link to="/network-use-policy" className="hover:underline">Network Use Policy</Link></li>
            <li><Link to="/information-security-policy" className="hover:underline">Information Security Policy</Link></li>
            <li><Link to="/computer-use-policy" className="hover:underline">Computer Use Policy</Link></li>
            <li><Link to="/email-use-policy" className="hover:underline">University Email Use Policy</Link></li>
            <li><Link to="/ai-policy" className="hover:underline">AI Use &amp; Safety Policy</Link></li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#004d2b]">University Directorates (6)</h2>
          <ul className="space-y-1.5 text-xs font-semibold text-[#006B3C]">
            {DIRECTORATES.map((d) => (
              <li key={d.slug}><Link to={`/${d.slug}`} className="hover:underline">{d.acronym} — {d.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#004d2b]">Specialized Research Centres (7)</h2>
          <ul className="space-y-1.5 text-xs font-semibold text-[#006B3C]">
            {RESEARCH_CENTRES.map((c) => (
              <li key={c.id}><Link to={`/${c.id}`} className="hover:underline">{c.acronym} — {c.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#d9dfd9] space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#004d2b]">Academic Faculties (7)</h2>
          <ul className="space-y-1.5 text-xs font-semibold text-[#006B3C]">
            {ACADEMIC_FACULTIES.map((f) => (
              <li key={f.id}>
                <Link to={`/faculties/${f.id}`} className="hover:underline">
                  {f.name} ({f.programmes.length} Programmes)
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
