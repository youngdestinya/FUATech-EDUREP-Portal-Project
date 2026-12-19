export type AppMode = 'main' | 'portal';

const stripTrailingSlash = (url: string) => url.replace(/\/+$/, '');

export const APP_MODE: AppMode =
  import.meta.env.VITE_APP_MODE === 'portal' ? 'portal' : 'main';

export const IS_PORTAL_APP = APP_MODE === 'portal';
export const IS_MAIN_APP = APP_MODE === 'main';

/**
 * Active live staging origins:
 * - Main Institutional Website: https://fuatech.truststack.ng
 * - Integrated Portal & EduERP: https://fuatechportal.truststack.ng
 */
export const MAIN_SITE_ORIGIN = stripTrailingSlash(
  import.meta.env.VITE_MAIN_SITE_URL || 'https://fuatech.truststack.ng'
);

export const PORTAL_SITE_ORIGIN = stripTrailingSlash(
  import.meta.env.VITE_PORTAL_SITE_URL || 'https://fuatechportal.truststack.ng'
);

/**
 * Official institutional launch domains displayed across UI chrome & legal documents.
 */
export const OFFICIAL_MAIN_DOMAIN = 'fuatech.edu.ng';
export const OFFICIAL_PORTAL_DOMAIN = 'eportal.fuatech.edu.ng';
export const OFFICIAL_MAIN_URL = `https://${OFFICIAL_MAIN_DOMAIN}`;
export const OFFICIAL_PORTAL_URL = `https://${OFFICIAL_PORTAL_DOMAIN}`;

/**
 * Route prefixes domiciled on the Integrated Portal (fuatechportal.truststack.ng).
 */
const PORTAL_ROUTE_PREFIXES = [
  '/eportal',
  '/portals',
  '/undergraduate-admission',
  '/student-portal',
  '/portal-demo',
  '/eduerp',
  '/admissions-portal',
  '/global-admin',
  '/login',
  '/portal-access',
  '/staff-login',
  '/iportal',
  '/restricted',
  '/lms',
  '/e-learning',
  '/elearning',
  '/m365',
  '/email',
  '/webmail',
  '/mail',
  '/institutional-email',
  '/verify',
  '/verification',
  '/result-verification',
  '/studentship-verification',
  '/studentship',
  '/certificate',
  '/credential-confirmation',
  '/credential-verification',
  '/confirm-credential',
  '/transcript',
  '/transcripts',
  '/apply-transcript',
  '/student-complaints',
  '/complaints',
  '/complaint',
  '/student-complaint',
  '/grievance',
  '/cms',
  '/cms-dashboard',
  '/admin',
  '/recruitment-admin',
  '/hr-dashboard',
  '/apc-portal',
];

export function isPortalRoute(path: string): boolean {
  const clean = path.split(/[?#]/)[0].toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/portal' || clean.startsWith('/portal/')) return true;
  return PORTAL_ROUTE_PREFIXES.some(
    (prefix) => clean === prefix || clean.startsWith(`${prefix}/`)
  );
}

export function resolveSiteDestination(
  to: string,
  targetSite?: AppMode
): { isExternal: boolean; href: string } {
  if (/^(https?:|mailto:|tel:|#)/i.test(to)) {
    return { isExternal: true, href: to };
  }

  const normalized = to.startsWith('/') ? to : `/${to}`;

  if (targetSite === 'portal') {
    return IS_PORTAL_APP
      ? { isExternal: false, href: normalized }
      : { isExternal: true, href: `${PORTAL_SITE_ORIGIN}${normalized}` };
  }

  if (targetSite === 'main') {
    return IS_MAIN_APP
      ? { isExternal: false, href: normalized }
      : { isExternal: true, href: `${MAIN_SITE_ORIGIN}${normalized}` };
  }

  const portalTarget = isPortalRoute(normalized);

  if (IS_MAIN_APP) {
    if (portalTarget) {
      return { isExternal: true, href: `${PORTAL_SITE_ORIGIN}${normalized}` };
    }
    return { isExternal: false, href: normalized };
  }

  // Portal app mode: portal routes + shared policies, alumni, and NDPA legal pages stay local
  const cleanPath = normalized.split(/[?#]/)[0].toLowerCase().replace(/\/+$/, '') || '/';
  if (
    portalTarget ||
    cleanPath === '/' ||
    cleanPath === '/alumni' ||
    cleanPath === '/graduates' ||
    cleanPath === '/privacy' ||
    cleanPath === '/privacy-policy' ||
    cleanPath === '/consent-policy' ||
    cleanPath === '/consent' ||
    cleanPath === '/cookie-policy' ||
    cleanPath === '/cookies' ||
    cleanPath === '/terms' ||
    cleanPath === '/terms-of-use' ||
    cleanPath === '/ai-policy' ||
    cleanPath === '/ai-safety-policy' ||
    cleanPath === '/network-use-policy' ||
    cleanPath === '/information-security-policy' ||
    cleanPath === '/computer-use-policy' ||
    cleanPath === '/email-use-policy'
  ) {
    return { isExternal: false, href: normalized };
  }

  return { isExternal: true, href: `${MAIN_SITE_ORIGIN}${normalized}` };
}

export function getPortalUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${PORTAL_SITE_ORIGIN}${normalized}`;
}

export function getMainUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${MAIN_SITE_ORIGIN}${normalized}`;
}
