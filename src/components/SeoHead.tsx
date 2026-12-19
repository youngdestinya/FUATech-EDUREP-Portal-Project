import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { IS_PORTAL_APP, MAIN_SITE_ORIGIN, PORTAL_SITE_ORIGIN } from '../config/siteConfig';
import { useInstitution } from '../context/InstitutionContext';

const ACTIVE_ORIGIN = IS_PORTAL_APP ? PORTAL_SITE_ORIGIN : MAIN_SITE_ORIGIN;
const DEFAULT_OG_IMAGE = `${ACTIVE_ORIGIN}/og-fuatech-share.jpg`;
const NEWS_OG_IMAGE = `${ACTIVE_ORIGIN}/og-fuatech-share.jpg`;

interface RouteSeoMeta {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
}

const ROUTE_META: Record<string, RouteSeoMeta> = {
  '/': {
    title: IS_PORTAL_APP
      ? 'FUATech eportal | Integrated Portal & Enterprise EduERP'
      : 'FUATech | Federal University of Agriculture and Technology, Obio Akpa',
    description: IS_PORTAL_APP
      ? 'Official FUATech eportal — Student & Staff EduERP, Hybrid LMS, JAMB CAPS Admissions, M365 Webmail, E-Transcripts, and Cryptographic Verification.'
      : 'Official Website of the Federal University of Agriculture and Technology (FUATech), Obio Akpa, Akwa Ibom State, Nigeria. Eco-innovation & Food Sustainability.',
    image: DEFAULT_OG_IMAGE,
  },
  '/about': {
    title: 'About FUATech | Mission, Vision, Leadership & Heritage',
    description:
      'Learn about the Federal University of Agriculture and Technology (FUATech), Obio Akpa — Principal Officers, motto, vision, mission, and core values.',
  },
  '/page/governing-council': {
    title: 'Governing Council & University Leadership Organogram | FUATech',
    description:
      'Statutory governance hierarchy of FUATech, Obio Akpa — Visitor, Pro-Chancellor & Chairman of Council, Vice-Chancellor, and Principal Officers.',
  },
  '/page/organogram': {
    title: 'University Leadership Organogram | FUATech Obio Akpa',
    description:
      'Statutory governance structure connecting the Visitor, Governing Council, Vice-Chancellor, Registrar, Bursar, Librarian, Faculties, and Directorates.',
  },
  '/page/anthem': {
    title: 'The Official FUATech Anthem | Eco-innovation & Food Sustainability',
    description:
      'Read the official institutional anthem of the Federal University of Agriculture and Technology (FUATech), Obio Akpa.',
  },
  '/faculties': {
    title: 'Academic Faculties | FUATech Obio Akpa',
    description: 'Explore all 7 academic faculties and 40 NUC CCMAS degree programmes at FUATech.',
  },
  '/programmes': {
    title: 'Degree Programmes Catalogue | FUATech Obio Akpa',
    description: 'Browse all 40 NUC-approved undergraduate programmes across Agriculture, Engineering, Computing, Food Science, Health & Management.',
  },
  '/admissions': {
    title: 'Admissions 2026/2027 | FUATech Obio Akpa',
    description: 'UTME & Direct Entry requirements, cut-off marks, fee schedules, scholarships, and online application steps for FUATech.',
  },
  '/career': {
    title: 'Advertisement for Academic & Non-Teaching Staff Vacancies | FUATech Obio Akpa',
    description: 'Official recruitment advertisement from the Office of the Registrar for Academic (CONUASS), Library, and Non-Teaching (CONTISS/CONMESS/CONHESS) staff positions across 25 departments at FUATech, Obio Akpa.',
  },
  '/careers': {
    title: 'Advertisement for Academic & Non-Teaching Staff Vacancies | FUATech Obio Akpa',
    description: 'Official recruitment advertisement from the Office of the Registrar for Academic, Library, and Non-Teaching staff positions at FUATech, Obio Akpa.',
  },
  '/vacancies': {
    title: 'Application for Recruitment | FUATech Obio Akpa',
    description: 'Apply online for Academic, Library, and Non-Teaching staff vacancies at the Federal University of Agriculture and Technology (FUATech), Obio Akpa. Upload your Application Letter and CV and track your status.',
  },
  '/vancancies': {
    title: 'Application for Recruitment | FUATech Obio Akpa',
    description: 'Apply online for Academic, Library, and Non-Teaching staff vacancies at the Federal University of Agriculture and Technology (FUATech), Obio Akpa.',
  },
  '/undergraduate-admission': {
    title: 'Undergraduate Admission Application Portal | FUATech eportal',
    description: 'Apply online for 2026/2027 undergraduate admission at FUATech via JAMB CAPS and Remita TSA.',
  },
  '/eportal': {
    title: 'FUATech eportal & Enterprise EduERP Hub',
    description: 'Single-access gateway to FUATech EduERP, Hybrid LMS, M365 Webmail, E-Library, iTranscript, and Verification.',
  },
  '/portals': {
    title: 'FUATech eportal & Enterprise EduERP Hub',
    description: 'Single-access gateway to FUATech EduERP, Hybrid LMS, M365 Webmail, E-Library, iTranscript, and Verification.',
  },
  '/eduerp': {
    title: 'Enterprise EduERP & Student Portal | FUATech eportal',
    description: 'Unified student records, Form 01 course registration, Remita TSA fees, results, hostel allocation, and staff RBAC workflows.',
  },
  '/student-portal': {
    title: 'Enterprise EduERP & Student Portal | FUATech eportal',
    description: 'Unified student records, Form 01 course registration, Remita TSA fees, results, hostel allocation, and staff RBAC workflows.',
  },
  '/login': {
    title: 'Sign In | FUATech eportal & EduERP',
    description: 'Authenticated single sign-on portal for FUATech students, academic staff, and registry officers.',
  },
  '/academic-calendar': {
    title: 'Senate-Approved Academic Calendar (2026/2027) | FUATech',
    description: 'Official FUATech Senate Academic Calendar with semester dates, matriculation, examinations, and CSV/print export.',
  },
  '/people': {
    title: 'People, Faculty & Staff Directory | FUATech',
    description: 'Official institutional directory of Principal Officers, Deans, HODs, Directors, and Academic Staff at FUATech.',
  },
  '/alumni': {
    title: 'Official Alumni & Graduates Directory | FUATech Obio Akpa',
    description: 'Searchable FUATech Convocation Roll & Alumni Registry with instant cryptographic certificate verification.',
  },
  '/m365': {
    title: 'Microsoft 365 Institutional Email (@fuatech.edu.ng) | FUATech DICT',
    description: 'Access verified @fuatech.edu.ng staff, @student.fuatech.edu.ng UG, and @pg.fuatech.edu.ng Microsoft 365 cloud email, Teams, and OneDrive.',
  },
  '/research': {
    title: 'Research & Innovation Centres | FUATech Obio Akpa',
    description: 'Discover FUATech’s 7 specialized research centres advancing agri-food science, AI robotics, biotechnology, and climate-smart sustainability.',
  },
  '/directorates': {
    title: 'Statutory Directorates & Administrative Units | FUATech',
    description: 'Explore FUATech’s 6 statutory directorates: DICT, SAD, DAP, DOW, DPP, and GST.',
  },
  '/e-library': {
    title: 'FUATech E-Library & Digital Knowledge Commons',
    description: '24/7 access to AGORA, Research4Life, ScienceDirect, IEEE Xplore, JSTOR, and FUATech institutional repositories.',
  },
  '/lms': {
    title: 'Hybrid LMS Virtual Classroom | FUATech eportal',
    description: 'Interactive online coursework, Obio-AI study assistant, practical labs, and quizzes for FUATech students.',
  },
  '/e-learning': {
    title: 'Hybrid LMS Virtual Classroom | FUATech eportal',
    description: 'Interactive online coursework, Obio-AI study assistant, practical labs, and quizzes for FUATech students.',
  },
  '/open-courseware': {
    title: 'Open Courseware & Syllabi Repository | FUATech',
    description: 'Free public access to NUC CCMAS-aligned course syllabi, topics, and study outlines across FUATech.',
  },
  '/media': {
    title: 'Media, News, Press Releases & Bulletins | FUATech',
    description: 'Official university news, press statements, circulars, photo albums, video broadcasts, and quarterly bulletins.',
    image: NEWS_OG_IMAGE,
  },
  '/sports': {
    title: 'Sports & Campus Life | FUATech Obio Akpa',
    description: 'VC’s Cup, NUGA athletics, student clubs, hostels, and vibrant campus life at FUATech, Obio Akpa.',
  },
  '/transparency': {
    title: 'Institutional Transparency & Statutory Disclosures | FUATech',
    description: 'FTIGTP governance compliance, FOIA 2011 desk, ACTU integrity unit, NUC accreditation, and TETFund project disclosures.',
  },
  '/verification': {
    title: 'Unified Certificate & Transcript Verification | FUATech eportal',
    description: 'Instant SHA-256 cryptographic and 2D QR verification of FUATech degrees, official transcripts, and active studentship.',
  },
  '/certificate': {
    title: 'Official Credential & Certificate Confirmation | FUATech eportal',
    description: 'Verify and confirm official FUATech degree certificates and academic credentials online.',
  },
  '/transcript': {
    title: 'Official iTranscript Application & Dispatch | FUATech eportal',
    description: 'Apply for Student Copy digital PDF or Official Receiving Body / WES / DHL Express transcripts from FUATech Registry.',
  },
  '/student-complaints': {
    title: 'Student Complaints & SERVICOM Ombudsman Desk | FUATech',
    description: 'Identified and 100% anonymous whistleblower grievance submission with 4-digit Confidentiality PIN and live 4-stage resolution tracking.',
  },
  '/complaints': {
    title: 'Student Complaints & SERVICOM Ombudsman Desk | FUATech',
    description: 'Identified and 100% anonymous whistleblower grievance submission with 4-digit Confidentiality PIN and live 4-stage resolution tracking.',
  },
  '/ai-policy': {
    title: 'AI Use & Safety Policy (NDPA 2023) | FUATech',
    description: 'Senate-ratified Artificial Intelligence governance, traffic-light academic integrity tiers, and Obio-AI safety framework.',
  },
  '/information-security-policy': {
    title: 'Information Security Policy (ISO 27001 & NDPA) | FUATech',
    description: 'Enterprise cybersecurity, 5-tier RBAC, encryption, and incident response standards for FUATech digital systems.',
  },
  '/network-use-policy': {
    title: 'Campus Network Use Policy | FUATech DICT',
    description: 'Acceptable use policy for FUATech campus fiber, Wi-Fi, NgREN research links, and IoT agricultural telemetry.',
  },
  '/computer-use-policy': {
    title: 'Computer & CBT Lab Use Policy | FUATech DICT',
    description: 'Policy governing university workstations, CBT examination centres, software licensing, and laboratory computing.',
  },
  '/email-use-policy': {
    title: 'University Email Use Policy (@fuatech.edu.ng) | FUATech',
    description: 'Official Microsoft 365 institutional email governance, anti-phishing controls, and official communication standards.',
  },
  '/privacy': {
    title: 'Institutional Privacy & Data Protection Policy (NDPA 2023) | FUATech',
    description: '12-clause NDPA 2023 & NDPC GAID 2025 privacy governance notice, retention schedule, 30-day DSAR SLA, and DPO contact.',
  },
  '/consent-policy': {
    title: 'Consent & Preference Management Policy (NDPA 2023) | FUATech',
    description: 'Live interactive NDPA 2023 Consent Preference Centre, timestamped Receipt ID, one-click withdrawal, and transparent Browser Storage Register.',
  },
  '/terms': {
    title: 'Official Terms of Use & Portal Governance Agreement | FUATech',
    description: '12-clause binding Terms of Use covering Remita TSA anti-fraud rules, Cybercrimes Amendment Act 2024 compliance, and Senate governance.',
  },
  '/faq': {
    title: 'Frequently Asked Questions | FUATech Obio Akpa',
    description: 'Searchable answers on FUATech admissions, Remita TSA fees, EduERP, M365 email, transcript verification, and SERVICOM.',
  },
  '/contact': {
    title: 'Contact FUATech & Official Email Directory | fuatech.edu.ng',
    description: 'Reach FUATech via contact@fuatech.edu.ng, admissions@fuatech.edu.ng, registrar@fuatech.edu.ng, and servicom@fuatech.edu.ng.',
  },
  '/cms': {
    title: 'Editorial CMS Publishing Studio | FUATech',
    description: 'Authorized institutional content management suite for publishing news, press releases, recruitment review, and official Senate circulars.',
    image: NEWS_OG_IMAGE,
  },
  '/sitemap': {
    title: 'Complete Institutional Sitemap | FUATech',
    description: 'Full index of every page, faculty, degree programme, directorate, research centre, and digital portal at FUATech.',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function toAbsoluteImageUrl(img?: string): string {
  if (!img || img.startsWith('data:')) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(img)) return img;
  return `${ACTIVE_ORIGIN}${img.startsWith('/') ? img : `/${img}`}`;
}

export const SeoHead: React.FC = () => {
  const { pathname } = useLocation();
  const { articles } = useInstitution();

  useEffect(() => {
    let meta: RouteSeoMeta | undefined = ROUTE_META[pathname];

    if (!meta && pathname.startsWith('/news/')) {
      const slug = decodeURIComponent(pathname.replace(/^\/news\//, '').replace(/\/+$/, ''));
      const article = articles.find((a) => a.slug === slug);
      if (article) {
        meta = {
          title: `${article.title} | FUATech Obio Akpa`,
          description: article.excerpt,
          image: toAbsoluteImageUrl(article.image || NEWS_OG_IMAGE),
          type: 'article',
        };
      }
    }

    if (!meta) {
      meta = Object.entries(ROUTE_META).find(([k]) => k !== '/' && pathname.startsWith(k))?.[1] || ROUTE_META['/'];
    }

    const canonicalUrl = `${ACTIVE_ORIGIN}${pathname === '/' ? '/' : pathname}`;
    const ogImage = toAbsoluteImageUrl(meta.image);
    const ogType = meta.type || 'website';

    document.title = meta.title;

    // Standard Meta
    upsertMeta('name', 'description', meta.description);

    // Canonical & image_src (WhatsApp / LinkedIn legacy fallback)
    const canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute('href', canonicalUrl);
    const imgSrc = document.querySelector('link[rel="image_src"]');
    if (imgSrc) imgSrc.setAttribute('href', ogImage);

    // Open Graph (Facebook, LinkedIn, WhatsApp)
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', 'Federal University of Agriculture and Technology (FUATech)');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:url', ogImage);
    upsertMeta('property', 'og:image:secure_url', ogImage);
    upsertMeta('property', 'og:image:type', ogImage.endsWith('.png') ? 'image/png' : 'image/jpeg');
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', meta.title);

    // Twitter / X Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:site', '@FUATechSocial');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', ogImage);
    upsertMeta('name', 'twitter:image:alt', meta.title);
  }, [pathname, articles]);

  return null;
};
