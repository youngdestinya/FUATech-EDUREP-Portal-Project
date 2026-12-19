import React from 'react';
import { useLocation } from 'react-router-dom';
import { Cookie } from 'lucide-react';
import { SiteLink } from './SiteLink';
import { IS_PORTAL_APP } from '../config/siteConfig';

/**
 * Routes where FUATech collects personal, academic, login, or submission information.
 * The bottom-left Cookie Policy button renders ONLY on these routes.
 */
const DATA_COLLECTION_PREFIXES = [
  '/login',
  '/portal/login',
  '/portal-access',
  '/staff-login',
  '/iportal',
  '/restricted',
  '/eportal',
  '/portals',
  '/student-portal',
  '/portal',
  '/portal-demo',
  '/eduerp',
  '/admissions-portal',
  '/global-admin',
  '/undergraduate-admission',
  '/m365',
  '/email',
  '/webmail',
  '/mail',
  '/institutional-email',
  '/transcript',
  '/transcripts',
  '/apply-transcript',
  '/student-complaints',
  '/complaints',
  '/complaint',
  '/student-complaint',
  '/grievance',
  '/contact',
  '/vacancies',
  '/vancancies',
  '/recruitment',
  '/apply-vacancy',
  '/referee-submit',
  '/cms',
  '/cms-dashboard',
  '/admin',
  '/recruitment-admin',
  '/hr-dashboard',
  '/apc-portal',
  '/verify',
  '/verification',
  '/result-verification',
  '/studentship-verification',
  '/studentship',
  '/certificate',
  '/credential-confirmation',
  '/credential-verification',
  '/confirm-credential',
];

function isDataCollectionRoute(pathname: string): boolean {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  // On the Integrated Portal app, '/' renders the /eportal login console
  if (IS_PORTAL_APP && clean === '/') return true;
  return DATA_COLLECTION_PREFIXES.some(
    (prefix) => clean === prefix || clean.startsWith(`${prefix}/`)
  );
}

export const FloatingCookieBadge: React.FC = () => {
  const { pathname } = useLocation();

  if (!isDataCollectionRoute(pathname)) {
    return null;
  }

  return (
    <SiteLink
      to="/cookie-policy"
      aria-label="Read FUATech Cookie Policy and manage cookie preferences"
      className="no-print fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-full bg-[#004d2b]/92 hover:bg-[#006B3C] text-white text-xs font-bold border border-[#e8b84b]/55 backdrop-blur-md shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
    >
      <span className="w-6 h-6 rounded-full bg-[#C8962A]/25 text-[#f2d37c] flex items-center justify-center shrink-0">
        <Cookie className="w-3.5 h-3.5" />
      </span>
      <span className="whitespace-nowrap">Cookie Policy</span>
    </SiteLink>
  );
};
