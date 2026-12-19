import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { PortalProvider } from './context/PortalContext';
import { InstitutionProvider } from './context/InstitutionContext';
import { Layout } from './components/Layout';
import { SeoHead } from './components/SeoHead';
import { HomePage } from './pages/HomePage';
import {
  PrivacyPolicyPage,
  ConsentPolicyPage,
  TermsOfUsePage,
} from './components/LegalCompliancePages';
import {
  IS_PORTAL_APP,
  MAIN_SITE_ORIGIN,
  PORTAL_SITE_ORIGIN,
  isPortalRoute,
} from './config/siteConfig';

// Main Institutional Website Pages (fuatech.truststack.ng)
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const FacultiesPage = lazy(() => import('./pages/FacultiesPage').then((m) => ({ default: m.FacultiesPage })));
const DedicatedFacultyPage = lazy(() => import('./pages/DedicatedFacultyPage').then((m) => ({ default: m.DedicatedFacultyPage })));
const ProgrammesPage = lazy(() => import('./pages/ProgrammesPage').then((m) => ({ default: m.ProgrammesPage })));
const DedicatedProgrammePage = lazy(() => import('./pages/DedicatedProgrammePage').then((m) => ({ default: m.DedicatedProgrammePage })));
const AdmissionsPage = lazy(() => import('./pages/AdmissionsPage').then((m) => ({ default: m.AdmissionsPage })));
const AcademicCalendarPage = lazy(() => import('./pages/AcademicCalendarPage').then((m) => ({ default: m.AcademicCalendarPage })));
const PeopleDirectoryPage = lazy(() => import('./pages/PeopleDirectoryPage').then((m) => ({ default: m.PeopleDirectoryPage })));
const ResearchPage = lazy(() => import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage })));
const DedicatedResearchPage = lazy(() => import('./pages/DedicatedResearchPage').then((m) => ({ default: m.DedicatedResearchPage })));
const DedicatedDirectoratePage = lazy(() =>
  import('./pages/DedicatedDirectoratePage').then((m) => ({ default: m.DedicatedDirectoratePage }))
);
const ELibraryPage = lazy(() => import('./pages/ELibraryPage').then((m) => ({ default: m.ELibraryPage })));
const ELibraryLmsPage = lazy(() => import('./pages/ELibraryLmsPage').then((m) => ({ default: m.ELibraryLmsPage })));
const OpenCoursewarePage = lazy(() => import('./pages/OpenCoursewarePage').then((m) => ({ default: m.OpenCoursewarePage })));
const MediaPage = lazy(() => import('./pages/MediaPage').then((m) => ({ default: m.MediaPage })));
const NewsDetailPage = lazy(() => import('./pages/NewsDetailPage').then((m) => ({ default: m.NewsDetailPage })));
const TransparencyPage = lazy(() => import('./pages/TransparencyPage').then((m) => ({ default: m.TransparencyPage })));
const SportsPage = lazy(() => import('./pages/SportsPage').then((m) => ({ default: m.SportsPage })));
const CampusLifePage = lazy(() => import('./pages/CampusLifePage').then((m) => ({ default: m.CampusLifePage })));
const FAQPage = lazy(() => import('./pages/FAQPage').then((m) => ({ default: m.FAQPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const CareerPage = lazy(() => import('./pages/CareerPage').then((m) => ({ default: m.CareerPage })));
const VacanciesApplicationPage = lazy(() =>
  import('./pages/VacanciesApplicationPage').then((m) => ({ default: m.VacanciesApplicationPage }))
);
const RefereeSubmissionPage = lazy(() =>
  import('./pages/RefereeSubmissionPage').then((m) => ({ default: m.RefereeSubmissionPage }))
);
const RecruitmentAdminPage = lazy(() =>
  import('./pages/RecruitmentAdminPage').then((m) => ({ default: m.RecruitmentAdminPage }))
);
const SitemapPage = lazy(() => import('./pages/SitemapPage').then((m) => ({ default: m.SitemapPage })));
const GenericContentPage = lazy(() => import('./pages/GenericContentPage').then((m) => ({ default: m.GenericContentPage })));

// Integrated Portal Pages (fuatechportal.truststack.ng)
const PortalsPage = lazy(() => import('./pages/PortalsPage').then((m) => ({ default: m.PortalsPage })));
const UndergraduateAdmissionPage = lazy(() =>
  import('./pages/UndergraduateAdmissionPage').then((m) => ({ default: m.UndergraduateAdmissionPage }))
);
const EduErpPage = lazy(() => import('./pages/EduErpPage').then((m) => ({ default: m.EduErpPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const M365Page = lazy(() => import('./pages/M365Page').then((m) => ({ default: m.M365Page })));
const LmsPage = lazy(() => import('./pages/LmsPage').then((m) => ({ default: m.LmsPage })));
const VerifyPage = lazy(() => import('./pages/VerifyPage').then((m) => ({ default: m.VerifyPage })));
const CertificatePage = lazy(() => import('./pages/CertificatePage').then((m) => ({ default: m.CertificatePage })));
const TranscriptPage = lazy(() => import('./pages/TranscriptPage').then((m) => ({ default: m.TranscriptPage })));
const StudentComplaintsPage = lazy(() => import('./pages/StudentComplaintsPage').then((m) => ({ default: m.StudentComplaintsPage })));
const CMSDashboardPage = lazy(() => import('./pages/CMSDashboardPage').then((m) => ({ default: m.CMSDashboardPage })));
const AlumniPage = lazy(() => import('./pages/AlumniPage').then((m) => ({ default: m.AlumniPage })));
const AiSafetyPolicyPage = lazy(() => import('./pages/AiSafetyPolicyPage').then((m) => ({ default: m.AiSafetyPolicyPage })));
const NetworkUsePolicyPage = lazy(() => import('./pages/NetworkUsePolicyPage').then((m) => ({ default: m.NetworkUsePolicyPage })));
const InformationSecurityPolicyPage = lazy(() =>
  import('./pages/InformationSecurityPolicyPage').then((m) => ({ default: m.InformationSecurityPolicyPage }))
);
const ComputerUsePolicyPage = lazy(() =>
  import('./pages/ComputerUsePolicyPage').then((m) => ({ default: m.ComputerUsePolicyPage }))
);
const EmailUsePolicyPage = lazy(() =>
  import('./pages/EmailUsePolicyPage').then((m) => ({ default: m.EmailUsePolicyPage }))
);
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const CookiePolicyPage = lazy(() => import('./pages/CookiePolicyPage').then((m) => ({ default: m.CookiePolicyPage })));

const PageLoader: React.FC = () => (
  <div className="min-h-[55vh] flex flex-col items-center justify-center space-y-4">
    <div className="w-11 h-11 rounded-full border-4 border-[#e8f5ee] border-t-[#C8962A] animate-spin" />
    <span className="text-xs font-bold tracking-wide text-[#004d2b]">
      {IS_PORTAL_APP ? 'Loading FUATech Integrated Portal...' : 'Loading FUATech...'}
    </span>
  </div>
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

const SiblingRedirectOrNotFound: React.FC = () => {
  const { pathname, search, hash } = useLocation();
  const shouldForwardToPortal = !IS_PORTAL_APP && isPortalRoute(pathname);

  const mainRoutePrefixes = [
    '/about',
    '/admissions',
    '/academic-calendar',
    '/calendar',
    '/people',
    '/faculty',
    '/directory',
    '/faculties',
    '/schools',
    '/school',
    '/programmes',
    '/programme',
    '/e-library',
    '/library',
    '/elibrary',
    '/open-courseware',
    '/courseware',
    '/dict',
    '/sad',
    '/dap',
    '/dow',
    '/dpp',
    '/gst',
    '/directorates',
    '/directorate',
    '/research',
    '/craft',
    '/crair',
    '/crcds',
    '/cbser',
    '/crmeest',
    '/ttirc',
    '/aarc',
    '/media',
    '/news',
    '/public-circular',
    '/press',
    '/press-releases',
    '/photo-gallery',
    '/gallery',
    '/video-gallery',
    '/videos',
    '/bulletin',
    '/bulletins',
    '/transparency',
    '/sports',
    '/sport',
    '/campus-life',
    '/campus-map',
    '/hostels',
    '/student-life',
    '/faq',
    '/faqs',
    '/contact',
    '/career',
    '/careers',
    '/vacancies',
    '/vancancies',
    '/recruitment',
    '/apply-vacancy',
    '/sitemap',
    '/site-map',
    '/page',
  ];

  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const shouldForwardToMain =
    IS_PORTAL_APP &&
    mainRoutePrefixes.some((p) => clean === p || clean.startsWith(`${p}/`));

  const redirectTarget = shouldForwardToPortal
    ? `${PORTAL_SITE_ORIGIN}${pathname}${search}${hash}`
    : shouldForwardToMain
      ? `${MAIN_SITE_ORIGIN}${pathname}${search}${hash}`
      : null;

  useEffect(() => {
    if (redirectTarget) {
      window.location.replace(redirectTarget);
    }
  }, [redirectTarget]);

  if (redirectTarget) {
    return (
      <div className="min-h-[55vh] flex flex-col items-center justify-center space-y-4 px-4 text-center">
        <div className="w-11 h-11 rounded-full border-4 border-[#e8f5ee] border-t-[#C8962A] animate-spin" />
        <p className="text-sm font-bold text-[#004d2b]">
          Redirecting to {shouldForwardToPortal ? 'FUATech Integrated Portal' : 'FUATech Main Website'}...
        </p>
        <a href={redirectTarget} className="text-xs font-semibold text-[#006B3C] underline">
          Click here if you are not redirected automatically
        </a>
      </div>
    );
  }

  return <Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense>;
};

const wrap = (node: React.ReactNode) => <Suspense fallback={<PageLoader />}>{node}</Suspense>;

export function App() {
  return (
    <InstitutionProvider>
      <PortalProvider>
        <BrowserRouter>
          <ScrollToTop />
          <SeoHead />
          <Routes>
            {IS_PORTAL_APP && (
              <>
                <Route path="/recruitment-admin" element={wrap(<RecruitmentAdminPage />)} />
                <Route path="/hr-dashboard" element={wrap(<RecruitmentAdminPage />)} />
                <Route path="/apc-portal" element={wrap(<RecruitmentAdminPage />)} />
              </>
            )}
            <Route path="/" element={<Layout />}>
              {IS_PORTAL_APP ? (
                <>
                  {/* Integrated Portal Hub (fuatechportal.truststack.ng) */}
                  <Route index element={wrap(<PortalsPage />)} />
                  <Route path="eportal" element={wrap(<PortalsPage />)} />
                  <Route path="portals" element={wrap(<PortalsPage />)} />

                  {/* Undergraduate Admissions Portal */}
                  <Route path="undergraduate-admission" element={wrap(<UndergraduateAdmissionPage />)} />

                  {/* Enterprise EduERP & Role Dashboards */}
                  <Route path="portal" element={wrap(<EduErpPage />)} />
                  <Route path="student-portal" element={wrap(<EduErpPage />)} />
                  <Route path="portal-demo" element={wrap(<EduErpPage />)} />
                  <Route path="eduerp" element={wrap(<EduErpPage />)} />
                  <Route path="admissions-portal" element={wrap(<EduErpPage />)} />
                  <Route path="global-admin" element={wrap(<EduErpPage />)} />

                  {/* Auth / Portal Sign-In */}
                  <Route path="login" element={wrap(<LoginPage />)} />
                  <Route path="portal/login" element={wrap(<LoginPage />)} />
                  <Route path="portal-access" element={wrap(<LoginPage />)} />
                  <Route path="staff-login" element={wrap(<LoginPage />)} />
                  <Route path="iportal" element={wrap(<LoginPage />)} />
                  <Route path="restricted" element={wrap(<LoginPage />)} />

                  {/* Microsoft 365 & Institutional Webmail */}
                  <Route path="m365" element={wrap(<M365Page />)} />
                  <Route path="M365" element={wrap(<M365Page />)} />
                  <Route path="email" element={wrap(<M365Page />)} />
                  <Route path="webmail" element={wrap(<M365Page />)} />
                  <Route path="mail" element={wrap(<M365Page />)} />
                  <Route path="institutional-email" element={wrap(<M365Page />)} />

                  {/* Hybrid LMS Virtual Classroom */}
                  <Route path="lms" element={wrap(<LmsPage />)} />
                  <Route path="e-learning" element={wrap(<LmsPage />)} />
                  <Route path="elearning" element={wrap(<LmsPage />)} />
                  <Route path="e-learning/lms" element={wrap(<LmsPage />)} />

                  {/* Unified Verification, Credentials & Transcripts */}
                  <Route path="alumni" element={wrap(<AlumniPage />)} />
                  <Route path="graduates" element={wrap(<AlumniPage />)} />
                  <Route path="verify" element={wrap(<VerifyPage />)} />
                  <Route path="verification" element={wrap(<VerifyPage />)} />
                  <Route path="result-verification" element={wrap(<VerifyPage initialTab="result" />)} />
                  <Route path="studentship-verification" element={wrap(<VerifyPage initialTab="studentship" />)} />
                  <Route path="studentship" element={wrap(<VerifyPage initialTab="studentship" />)} />
                  <Route path="certificate" element={wrap(<CertificatePage />)} />
                  <Route path="credential-confirmation" element={wrap(<CertificatePage />)} />
                  <Route path="credential-verification" element={wrap(<CertificatePage />)} />
                  <Route path="confirm-credential" element={wrap(<CertificatePage />)} />
                  <Route path="transcript" element={wrap(<TranscriptPage />)} />
                  <Route path="transcripts" element={wrap(<TranscriptPage />)} />
                  <Route path="apply-transcript" element={wrap(<TranscriptPage />)} />

                  {/* Student Complaints & SERVICOM Ombudsman Desk */}
                  <Route path="student-complaints" element={wrap(<StudentComplaintsPage />)} />
                  <Route path="complaints" element={wrap(<StudentComplaintsPage />)} />
                  <Route path="complaint" element={wrap(<StudentComplaintsPage />)} />
                  <Route path="student-complaint" element={wrap(<StudentComplaintsPage />)} />
                  <Route path="grievance" element={wrap(<StudentComplaintsPage />)} />

                  {/* Standalone Editorial CMS Studio */}
                  <Route path="cms" element={wrap(<CMSDashboardPage />)} />
                  <Route path="admin" element={wrap(<CMSDashboardPage />)} />
                  <Route path="admin/cms" element={wrap(<CMSDashboardPage />)} />
                  <Route path="cms-dashboard" element={wrap(<CMSDashboardPage />)} />
                  <Route path="admin/posts" element={wrap(<CMSDashboardPage />)} />
                  <Route path="admin/new" element={wrap(<CMSDashboardPage />)} />

                  {/* Institutional Policies & NDPA Legal Suite */}
                  <Route path="ai-policy" element={wrap(<AiSafetyPolicyPage />)} />
                  <Route path="ai-safety-policy" element={wrap(<AiSafetyPolicyPage />)} />
                  <Route path="network-use-policy" element={wrap(<NetworkUsePolicyPage />)} />
                  <Route path="information-security-policy" element={wrap(<InformationSecurityPolicyPage />)} />
                  <Route path="computer-use-policy" element={wrap(<ComputerUsePolicyPage />)} />
                  <Route path="email-use-policy" element={wrap(<EmailUsePolicyPage />)} />
                  <Route path="privacy" element={<PrivacyPolicyPage />} />
                  <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="consent-policy" element={<ConsentPolicyPage />} />
                  <Route path="consent" element={<ConsentPolicyPage />} />
                  <Route path="cookies" element={wrap(<CookiePolicyPage />)} />
                  <Route path="cookie-policy" element={wrap(<CookiePolicyPage />)} />
                  <Route path="terms" element={<TermsOfUsePage />} />
                  <Route path="terms-of-use" element={<TermsOfUsePage />} />

                  <Route path="*" element={<SiblingRedirectOrNotFound />} />
                </>
              ) : (
                <>
                  {/* Main Institutional Website (fuatech.truststack.ng) */}
                  <Route index element={<HomePage />} />
                  <Route path="about" element={wrap(<AboutPage />)} />
                  <Route path="admissions" element={wrap(<AdmissionsPage />)} />
                  <Route path="alumni" element={wrap(<AlumniPage />)} />
                  <Route path="graduates" element={wrap(<AlumniPage />)} />
                  <Route path="academic-calendar" element={wrap(<AcademicCalendarPage />)} />
                  <Route path="calendar" element={wrap(<AcademicCalendarPage />)} />
                  <Route path="people" element={wrap(<PeopleDirectoryPage />)} />
                  <Route path="faculty" element={wrap(<PeopleDirectoryPage />)} />
                  <Route path="directory" element={wrap(<PeopleDirectoryPage />)} />

                  {/* Faculties & Programmes */}
                  <Route path="faculties" element={wrap(<FacultiesPage />)} />
                  <Route path="faculties/:facultyId" element={wrap(<DedicatedFacultyPage />)} />
                  <Route path="faculties/:facultyId/:progSlug" element={wrap(<DedicatedProgrammePage />)} />
                  <Route path="schools" element={wrap(<FacultiesPage />)} />
                  <Route path="schools/:schoolId" element={wrap(<DedicatedFacultyPage />)} />
                  <Route path="school/:slug" element={wrap(<DedicatedFacultyPage />)} />
                  <Route path="school/:schoolId/:progSlug" element={wrap(<DedicatedProgrammePage />)} />
                  <Route path="programmes" element={wrap(<ProgrammesPage />)} />
                  <Route path="programme/:progSlug" element={wrap(<DedicatedProgrammePage />)} />
                  <Route path="programmes/:progSlug" element={wrap(<DedicatedProgrammePage />)} />

                  {/* E-Library & Open Courseware */}
                  <Route path="e-library" element={wrap(<ELibraryPage />)} />
                  <Route path="e-library/courses" element={wrap(<ELibraryLmsPage />)} />
                  <Route path="e-library-lms" element={wrap(<ELibraryLmsPage />)} />
                  <Route path="library" element={wrap(<ELibraryPage />)} />
                  <Route path="elibrary" element={wrap(<ELibraryPage />)} />
                  <Route path="open-courseware" element={wrap(<OpenCoursewarePage />)} />
                  <Route path="open-courseware/study" element={wrap(<LmsPage />)} />
                  <Route path="courseware" element={wrap(<OpenCoursewarePage />)} />
                  <Route path="courseware/study" element={wrap(<LmsPage />)} />

                  {/* University Directorates */}
                  <Route path="dict" element={wrap(<DedicatedDirectoratePage forcedSlug="dict" />)} />
                  <Route path="sad" element={wrap(<DedicatedDirectoratePage forcedSlug="sad" />)} />
                  <Route path="dap" element={wrap(<DedicatedDirectoratePage forcedSlug="dap" />)} />
                  <Route path="dow" element={wrap(<DedicatedDirectoratePage forcedSlug="dow" />)} />
                  <Route path="dpp" element={wrap(<DedicatedDirectoratePage forcedSlug="dpp" />)} />
                  <Route path="gst" element={wrap(<DedicatedDirectoratePage forcedSlug="gst" />)} />
                  <Route path="directorates/:slug" element={wrap(<DedicatedDirectoratePage />)} />
                  <Route path="directorate/:slug" element={wrap(<DedicatedDirectoratePage />)} />

                  {/* Research Hub & 7 Specialized Research Centres */}
                  <Route path="research" element={wrap(<ResearchPage />)} />
                  <Route path="craft" element={wrap(<DedicatedResearchPage forcedSlug="craft" />)} />
                  <Route path="crair" element={wrap(<DedicatedResearchPage forcedSlug="crair" />)} />
                  <Route path="crcds" element={wrap(<DedicatedResearchPage forcedSlug="crcds" />)} />
                  <Route path="cbser" element={wrap(<DedicatedResearchPage forcedSlug="cbser" />)} />
                  <Route path="crmeest" element={wrap(<DedicatedResearchPage forcedSlug="crmeest" />)} />
                  <Route path="ttirc" element={wrap(<DedicatedResearchPage forcedSlug="ttirc" />)} />
                  <Route path="aarc" element={wrap(<DedicatedResearchPage forcedSlug="aarc" />)} />
                  <Route path="research/:centreId" element={wrap(<DedicatedResearchPage />)} />

                  {/* Media, News & Overlapping Single-Post View */}
                  <Route path="media" element={wrap(<MediaPage />)} />
                  <Route path="media/:tab" element={wrap(<MediaPage />)} />
                  <Route path="news" element={wrap(<MediaPage forcedTab="news" />)} />
                  <Route path="news/:slug" element={wrap(<NewsDetailPage />)} />
                  <Route path="public-circular" element={wrap(<NewsDetailPage />)} />
                  <Route path="press-releases" element={wrap(<MediaPage forcedTab="press" />)} />
                  <Route path="press" element={wrap(<MediaPage forcedTab="press" />)} />
                  <Route path="photo-gallery" element={wrap(<MediaPage forcedTab="gallery" />)} />
                  <Route path="gallery" element={wrap(<MediaPage forcedTab="gallery" />)} />
                  <Route path="video-gallery" element={wrap(<MediaPage forcedTab="videos" />)} />
                  <Route path="videos" element={wrap(<MediaPage forcedTab="videos" />)} />
                  <Route path="bulletin" element={wrap(<MediaPage forcedTab="bulletins" />)} />
                  <Route path="bulletins" element={wrap(<MediaPage forcedTab="bulletins" />)} />

                  {/* Institutional Policies, Governance, Support & NDPA Legal Suite */}
                  <Route path="transparency" element={wrap(<TransparencyPage />)} />
                  <Route path="ai-policy" element={wrap(<AiSafetyPolicyPage />)} />
                  <Route path="ai-safety-policy" element={wrap(<AiSafetyPolicyPage />)} />
                  <Route path="network-use-policy" element={wrap(<NetworkUsePolicyPage />)} />
                  <Route path="network-policy" element={wrap(<NetworkUsePolicyPage />)} />
                  <Route path="policies/network-use" element={wrap(<NetworkUsePolicyPage />)} />
                  <Route path="information-security-policy" element={wrap(<InformationSecurityPolicyPage />)} />
                  <Route path="infosec-policy" element={wrap(<InformationSecurityPolicyPage />)} />
                  <Route path="security-policy" element={wrap(<InformationSecurityPolicyPage />)} />
                  <Route path="policies/information-security" element={wrap(<InformationSecurityPolicyPage />)} />
                  <Route path="computer-use-policy" element={wrap(<ComputerUsePolicyPage />)} />
                  <Route path="computer-policy" element={wrap(<ComputerUsePolicyPage />)} />
                  <Route path="acceptable-use-policy" element={wrap(<ComputerUsePolicyPage />)} />
                  <Route path="policies/computer-use" element={wrap(<ComputerUsePolicyPage />)} />
                  <Route path="email-use-policy" element={wrap(<EmailUsePolicyPage />)} />
                  <Route path="university-email-policy" element={wrap(<EmailUsePolicyPage />)} />
                  <Route path="email-policy" element={wrap(<EmailUsePolicyPage />)} />
                  <Route path="policies/email-use" element={wrap(<EmailUsePolicyPage />)} />
                  <Route path="sports" element={wrap(<SportsPage />)} />
                  <Route path="sport" element={wrap(<SportsPage />)} />
                  <Route path="campus-life" element={wrap(<CampusLifePage />)} />
                  <Route path="campus-map" element={wrap(<CampusLifePage />)} />
                  <Route path="hostels" element={wrap(<CampusLifePage />)} />
                  <Route path="student-life" element={wrap(<CampusLifePage />)} />
                  <Route path="faq" element={wrap(<FAQPage />)} />
                  <Route path="faqs" element={wrap(<FAQPage />)} />
                  <Route path="contact" element={wrap(<ContactPage />)} />
                  <Route path="career" element={wrap(<CareerPage />)} />
                  <Route path="careers" element={wrap(<CareerPage />)} />
                  <Route path="vacancies" element={wrap(<VacanciesApplicationPage />)} />
                  <Route path="vancancies" element={wrap(<VacanciesApplicationPage />)} />
                  <Route path="recruitment" element={wrap(<VacanciesApplicationPage />)} />
                  <Route path="apply-vacancy" element={wrap(<VacanciesApplicationPage />)} />
                  <Route path="referee-submit" element={wrap(<RefereeSubmissionPage />)} />
                  <Route path="privacy" element={<PrivacyPolicyPage />} />
                  <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="consent-policy" element={<ConsentPolicyPage />} />
                  <Route path="consent" element={<ConsentPolicyPage />} />
                  <Route path="cookies" element={wrap(<CookiePolicyPage />)} />
                  <Route path="cookie-policy" element={wrap(<CookiePolicyPage />)} />
                  <Route path="terms" element={<TermsOfUsePage />} />
                  <Route path="terms-of-use" element={<TermsOfUsePage />} />
                  <Route path="sitemap" element={wrap(<SitemapPage />)} />
                  <Route path="site-map" element={wrap(<SitemapPage />)} />
                  <Route path="page/:slug" element={wrap(<GenericContentPage />)} />

                  {/* Forward portal deep links to fuatechportal.truststack.ng */}
                  <Route path="*" element={<SiblingRedirectOrNotFound />} />
                </>
              )}
            </Route>
          </Routes>
        </BrowserRouter>
      </PortalProvider>
    </InstitutionProvider>
  );
}

export default App;
