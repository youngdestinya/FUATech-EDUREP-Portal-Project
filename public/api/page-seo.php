<?php
/**
 * FUATech Universal Server-Side SEO & Social Share Pre-Renderer
 * Ensures Facebook Sharing Debugger, LinkedIn Post Inspector, X/Twitter,
 * WhatsApp, Telegram, and Googlebot receive exact route-specific <head>
 * Open Graph, Twitter Card, Canonical, and Universal 1200x630 Share Image
 * metadata on the very first HTTP byte for every Main & Portal route.
 */

declare(strict_types=1);

$siteRoot = dirname(__DIR__);
$indexPath = $siteRoot . '/index.html';

if (!file_exists($indexPath)) {
    http_response_code(404);
    echo 'FUATech entry not found.';
    exit;
}

$html = (string)file_get_contents($indexPath);
$host = $_SERVER['HTTP_HOST'] ?? 'fuatech.truststack.ng';
$isPortalHost = (bool)preg_match('/portal/i', $host);
$baseUrl = 'https://' . $host;

$reqUri = (string)($_SERVER['REQUEST_URI'] ?? '/');
$pathOnly = (string)(parse_url($reqUri, PHP_URL_PATH) ?? '/');
$cleanPath = '/' . trim($pathOnly, '/');
if ($cleanPath !== '/') {
    $cleanPath = strtolower($cleanPath);
}

$ogImage = $baseUrl . '/og-fuatech-share.jpg?v=20261219';
$canonical = $baseUrl . ($cleanPath === '/' ? '/' : $cleanPath);

$routes = [
    '/' => [
        'title' => $isPortalHost
            ? 'FUATech eportal | Integrated Portal & Enterprise EduERP'
            : 'FUATech | Federal University of Agriculture and Technology, Obio Akpa',
        'desc' => $isPortalHost
            ? 'Official FUATech eportal — Student & Staff EduERP, Hybrid LMS, JAMB CAPS Admissions, M365 Webmail, E-Transcripts, and Cryptographic Verification.'
            : 'Official Website of the Federal University of Agriculture and Technology (FUATech), Obio Akpa, Akwa Ibom State, Nigeria. Eco-innovation & Food Sustainability.',
    ],
    '/about' => [
        'title' => 'About FUATech | Mission, Vision, Leadership & Heritage',
        'desc' => 'Learn about the Federal University of Agriculture and Technology (FUATech), Obio Akpa — Principal Officers, motto, vision, mission, and core values.',
    ],
    '/page/governing-council' => [
        'title' => 'Governing Council & University Leadership Organogram | FUATech',
        'desc' => 'Statutory governance hierarchy of FUATech, Obio Akpa — Visitor, Pro-Chancellor & Chairman of Council, Vice-Chancellor, and Principal Officers.',
    ],
    '/page/organogram' => [
        'title' => 'University Leadership Organogram | FUATech Obio Akpa',
        'desc' => 'Statutory governance structure connecting the Visitor, Governing Council, Vice-Chancellor, Registrar, Bursar, Librarian, Faculties, and Directorates.',
    ],
    '/page/anthem' => [
        'title' => 'The Official FUATech Anthem | Eco-innovation & Food Sustainability',
        'desc' => 'Read the official institutional anthem of the Federal University of Agriculture and Technology (FUATech), Obio Akpa.',
    ],
    '/career' => [
        'title' => 'Advertisement for Academic & Non-Teaching Staff Vacancies | FUATech Obio Akpa',
        'desc' => 'Official recruitment advertisement from the Office of the Registrar for Academic (CONUASS), Library, and Non-Teaching (CONTISS/CONMESS/CONHESS) staff positions across 25 departments at FUATech, Obio Akpa.',
    ],
    '/careers' => [
        'title' => 'Advertisement for Academic & Non-Teaching Staff Vacancies | FUATech Obio Akpa',
        'desc' => 'Official recruitment advertisement from the Office of the Registrar for Academic, Library, and Non-Teaching staff positions at FUATech, Obio Akpa.',
    ],
    '/vacancies' => [
        'title' => 'Application for Recruitment | FUATech Obio Akpa',
        'desc' => 'Apply online for Academic, Library, and Non-Teaching staff vacancies at the Federal University of Agriculture and Technology (FUATech), Obio Akpa. Upload your Application Letter and CV and track your status.',
    ],
    '/vancancies' => [
        'title' => 'Application for Recruitment | FUATech Obio Akpa',
        'desc' => 'Apply online for Academic, Library, and Non-Teaching staff vacancies at the Federal University of Agriculture and Technology (FUATech), Obio Akpa.',
    ],
    '/recruitment' => [
        'title' => 'Application for Recruitment | FUATech Obio Akpa',
        'desc' => 'Apply online for Academic, Library, and Non-Teaching staff vacancies at FUATech, Obio Akpa.',
    ],
    '/admissions' => [
        'title' => 'Admissions 2026/2027 | FUATech Obio Akpa',
        'desc' => 'UTME & Direct Entry requirements, cut-off marks, fee schedules, scholarships, and online application steps for FUATech, Obio Akpa.',
    ],
    '/undergraduate-admission' => [
        'title' => 'Undergraduate Admission Application Portal | FUATech eportal',
        'desc' => 'Apply online for 2026/2027 undergraduate admission at FUATech via JAMB CAPS and Remita TSA.',
    ],
    '/faculties' => [
        'title' => 'Academic Faculties | FUATech Obio Akpa',
        'desc' => 'Explore all 7 academic faculties and 40 NUC CCMAS degree programmes at the Federal University of Agriculture and Technology, Obio Akpa.',
    ],
    '/programmes' => [
        'title' => 'Degree Programmes Catalogue | FUATech Obio Akpa',
        'desc' => 'Browse all 40 NUC-approved undergraduate programmes across Agriculture, Engineering, Computing, Food Science, Health & Management.',
    ],
    '/academic-calendar' => [
        'title' => 'Senate-Approved Academic Calendar (2026/2027) | FUATech',
        'desc' => 'Official FUATech Senate Academic Calendar with semester dates, matriculation, examinations, and printable schedule.',
    ],
    '/people' => [
        'title' => 'People, Faculty & Staff Directory | FUATech Obio Akpa',
        'desc' => 'Official institutional directory of Principal Officers, Deans, HODs, Directors, and Academic Staff at FUATech.',
    ],
    '/alumni' => [
        'title' => 'Official Alumni & Graduates Directory | FUATech Obio Akpa',
        'desc' => 'Searchable FUATech Convocation Roll & Alumni Registry with instant cryptographic certificate verification.',
    ],
    '/research' => [
        'title' => 'Research & Innovation Centres | FUATech Obio Akpa',
        'desc' => 'Discover FUATech’s 7 specialized research centres advancing agri-food science, AI robotics, biotechnology, and climate-smart sustainability.',
    ],
    '/e-library' => [
        'title' => 'FUATech E-Library & Digital Knowledge Commons',
        'desc' => '24/7 access to AGORA, Research4Life, ScienceDirect, IEEE Xplore, JSTOR, OpenAlex, and FUATech 100L Study Guides.',
    ],
    '/e-library/courses' => [
        'title' => 'E-Library Open Courseware Classroom | FUATech',
        'desc' => 'Interactive FUATech E-Library classroom with chaptered video lectures, downloadable 100L PDF study guides, and digital study notebook.',
    ],
    '/e-library-lms' => [
        'title' => 'E-Library Open Courseware Classroom | FUATech',
        'desc' => 'Interactive FUATech E-Library classroom with chaptered video lectures, downloadable 100L PDF study guides, and digital study notebook.',
    ],
    '/campus-life' => [
        'title' => 'Campus Life, Hostels & Obio Akpa Interactive Map | FUATech',
        'desc' => 'Explore FUATech Obio Akpa campus zones, student hostels (Obong Attah Hall), smart-agri farms, CBT halls, 24/7 clinic, and transport directions.',
    ],
    '/campus-map' => [
        'title' => 'Obio Akpa Interactive Campus Map | FUATech',
        'desc' => 'Interactive campus orientation map for FUATech, Obio Akpa — Senate Complex, DICT CBT Halls, E-Library, Smart-Agri Farms, and Hostels.',
    ],
    '/hostels' => [
        'title' => 'Student Hostels & Accommodation | FUATech Obio Akpa',
        'desc' => 'Safe, solar-assisted, fiber-connected on-campus student halls of residence at FUATech, Obio Akpa.',
    ],
    '/cookie-policy' => [
        'title' => 'Cookie Policy & Privacy Preferences | FUATech',
        'desc' => 'NDPA 2023 & GAID 2025 transparent cookie register and interactive privacy preference controls for FUATech websites and portals.',
    ],
    '/cookies' => [
        'title' => 'Cookie Policy & Privacy Preferences | FUATech',
        'desc' => 'NDPA 2023 & GAID 2025 transparent cookie register and interactive privacy preference controls for FUATech websites and portals.',
    ],
    '/open-courseware' => [
        'title' => 'Open Courseware & Syllabi Repository | FUATech',
        'desc' => 'Free public access to NUC CCMAS-aligned course syllabi, topics, and study outlines across FUATech.',
    ],
    '/media' => [
        'title' => 'Media, News, Press Releases & Bulletins | FUATech',
        'desc' => 'Official university news, press statements, circulars, photo albums, video broadcasts, and quarterly bulletins.',
    ],
    '/sports' => [
        'title' => 'Sports & Campus Life | FUATech Obio Akpa',
        'desc' => 'VC’s Cup, NUGA athletics, student clubs, hostels, and campus life at FUATech, Obio Akpa.',
    ],
    '/transparency' => [
        'title' => 'Institutional Transparency & Statutory Disclosures | FUATech',
        'desc' => 'FTIGTP governance compliance, FOIA 2011 desk, ACTU integrity unit, NUC accreditation, and TETFund project disclosures.',
    ],
    '/faq' => [
        'title' => 'Frequently Asked Questions | FUATech Obio Akpa',
        'desc' => 'Searchable answers on FUATech admissions, Remita TSA fees, EduERP, M365 email, transcript verification, and SERVICOM.',
    ],
    '/contact' => [
        'title' => 'Contact FUATech & Official Email Directory | fuatech.edu.ng',
        'desc' => 'Reach FUATech via contact@fuatech.edu.ng, admissions@fuatech.edu.ng, registrar@fuatech.edu.ng, and servicom@fuatech.edu.ng.',
    ],
    '/eportal' => [
        'title' => 'FUATech eportal & Enterprise EduERP Hub',
        'desc' => 'Single-access gateway to FUATech EduERP, Hybrid LMS, M365 Webmail, E-Library, iTranscript, and Verification.',
    ],
    '/eduerp' => [
        'title' => 'Enterprise EduERP & Student Portal | FUATech eportal',
        'desc' => 'Unified student records, Form 01 course registration, Remita TSA fees, results, hostel allocation, and staff RBAC workflows.',
    ],
    '/student-portal' => [
        'title' => 'Enterprise EduERP & Student Portal | FUATech eportal',
        'desc' => 'Unified student records, Form 01 course registration, Remita TSA fees, results, hostel allocation, and staff RBAC workflows.',
    ],
    '/lms' => [
        'title' => 'Hybrid LMS Virtual Classroom | FUATech eportal',
        'desc' => 'Interactive online coursework, Obio-AI study assistant, practical labs, and quizzes for FUATech students.',
    ],
    '/m365' => [
        'title' => 'Microsoft 365 Institutional Email (@fuatech.edu.ng) | FUATech DICT',
        'desc' => 'Access verified @fuatech.edu.ng staff, @student.fuatech.edu.ng UG, and @pg.fuatech.edu.ng Microsoft 365 cloud email, Teams, and OneDrive.',
    ],
    '/verification' => [
        'title' => 'Unified Certificate & Transcript Verification | FUATech eportal',
        'desc' => 'Instant SHA-256 cryptographic and 2D QR verification of FUATech degrees, official transcripts, and active studentship.',
    ],
    '/certificate' => [
        'title' => 'Official Credential & Certificate Confirmation | FUATech eportal',
        'desc' => 'Verify and confirm official FUATech degree certificates and academic credentials online.',
    ],
    '/transcript' => [
        'title' => 'Official iTranscript Application & Dispatch | FUATech eportal',
        'desc' => 'Apply for Student Copy digital PDF or Official Receiving Body / WES / DHL Express transcripts from FUATech Registry.',
    ],
    '/student-complaints' => [
        'title' => 'Student Complaints & SERVICOM Ombudsman Desk | FUATech',
        'desc' => 'Identified and 100% anonymous whistleblower grievance submission with 4-digit Confidentiality PIN and live 4-stage resolution tracking.',
    ],
    '/cms' => [
        'title' => 'Editorial CMS Publishing Studio | FUATech',
        'desc' => 'Authorized institutional content management suite for publishing news, press releases, recruitment review, and Senate circulars.',
        'robots' => 'noindex, nofollow',
    ],
    '/login' => [
        'title' => 'Sign In | FUATech eportal & EduERP',
        'desc' => 'Authenticated single sign-on portal for FUATech students, academic staff, and registry officers.',
        'robots' => 'noindex, nofollow',
    ],
    '/privacy' => [
        'title' => 'Institutional Privacy & Data Protection Policy (NDPA 2023) | FUATech',
        'desc' => '12-clause NDPA 2023 & NDPC GAID 2025 privacy governance notice, retention schedule, 30-day DSAR SLA, and DPO contact.',
    ],
    '/consent-policy' => [
        'title' => 'Consent & Preference Management Policy (NDPA 2023) | FUATech',
        'desc' => 'Live interactive NDPA 2023 Consent Preference Centre, timestamped Receipt ID, and transparent Browser Storage Register.',
    ],
    '/terms' => [
        'title' => 'Official Terms of Use & Portal Governance Agreement | FUATech',
        'desc' => '12-clause binding Terms of Use covering Remita TSA anti-fraud rules, Cybercrimes Amendment Act 2024 compliance, and Senate governance.',
    ],
    '/ai-policy' => [
        'title' => 'AI Use & Safety Policy (NDPA 2023) | FUATech',
        'desc' => 'Senate-ratified Artificial Intelligence governance, traffic-light academic integrity tiers, and Obio-AI safety framework.',
    ],
    '/information-security-policy' => [
        'title' => 'Information Security Policy (ISO 27001 & NDPA) | FUATech',
        'desc' => 'Enterprise cybersecurity, 5-tier RBAC, encryption, and incident response standards for FUATech digital systems.',
    ],
    '/network-use-policy' => [
        'title' => 'Campus Network Use Policy | FUATech DICT',
        'desc' => 'Acceptable use policy for FUATech campus fiber, Wi-Fi, NgREN research links, and IoT agricultural telemetry.',
    ],
    '/computer-use-policy' => [
        'title' => 'Computer & CBT Lab Use Policy | FUATech DICT',
        'desc' => 'Policy governing university workstations, CBT examination centres, software licensing, and laboratory computing.',
    ],
    '/email-use-policy' => [
        'title' => 'University Email Use Policy (@fuatech.edu.ng) | FUATech',
        'desc' => 'Official Microsoft 365 institutional email governance, anti-phishing controls, and official communication standards.',
    ],
    '/sitemap' => [
        'title' => 'Complete Institutional Sitemap | FUATech',
        'desc' => 'Full index of every page, faculty, degree programme, directorate, research centre, and digital portal at FUATech.',
    ],
];

$meta = $routes[$cleanPath] ?? null;
if ($meta === null) {
    foreach ($routes as $prefix => $candidate) {
        if ($prefix !== '/' && str_starts_with($cleanPath, $prefix . '/')) {
            $meta = $candidate;
            break;
        }
    }
}
if ($meta === null) {
    $meta = $routes['/'];
}

$esc = static fn(string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$title = $meta['title'];
$desc = $meta['desc'];
$robots = $meta['robots'] ?? 'index, follow, max-image-preview:large, max-snippet:-1';

$seoBlock = "\n    <!-- FUATech Server-Side First-Byte SEO (Google, Facebook, X, LinkedIn, WhatsApp) -->\n"
    . '    <title>' . $esc($title) . "</title>\n"
    . '    <meta name="description" content="' . $esc($desc) . "\" />\n"
    . '    <meta name="robots" content="' . $esc($robots) . "\" />\n"
    . '    <link rel="canonical" href="' . $esc($canonical) . "\" />\n"
    . '    <link rel="image_src" href="' . $esc($ogImage) . "\" />\n"
    . '    <meta itemprop="image" content="' . $esc($ogImage) . "\" />\n"
    . '    <meta property="og:type" content="website" />' . "\n"
    . '    <meta property="og:locale" content="en_NG" />' . "\n"
    . '    <meta property="og:site_name" content="Federal University of Agriculture and Technology (FUATech)" />' . "\n"
    . '    <meta property="og:url" content="' . $esc($canonical) . "\" />\n"
    . '    <meta property="og:title" content="' . $esc($title) . "\" />\n"
    . '    <meta property="og:description" content="' . $esc($desc) . "\" />\n"
    . '    <meta property="og:image" content="' . $esc($ogImage) . "\" />\n"
    . '    <meta property="og:image:url" content="' . $esc($ogImage) . "\" />\n"
    . '    <meta property="og:image:secure_url" content="' . $esc($ogImage) . "\" />\n"
    . '    <meta property="og:image:type" content="image/jpeg" />' . "\n"
    . '    <meta property="og:image:width" content="1200" />' . "\n"
    . '    <meta property="og:image:height" content="630" />' . "\n"
    . '    <meta property="og:image:alt" content="' . $esc($title) . "\" />\n"
    . '    <meta name="twitter:card" content="summary_large_image" />' . "\n"
    . '    <meta name="twitter:site" content="@FUATechSocial" />' . "\n"
    . '    <meta name="twitter:creator" content="@FUATechSocial" />' . "\n"
    . '    <meta name="twitter:title" content="' . $esc($title) . "\" />\n"
    . '    <meta name="twitter:description" content="' . $esc($desc) . "\" />\n"
    . '    <meta name="twitter:image" content="' . $esc($ogImage) . "\" />\n"
    . '    <meta name="twitter:image:alt" content="' . $esc($title) . "\" />\n";

// Strip static head tags that we are replacing dynamically per route
$patterns = [
    '#<title>.*?</title>#is',
    '#<meta\s+name="description"[^>]*>#is',
    '#<meta\s+name="robots"[^>]*>#is',
    '#<link\s+rel="canonical"[^>]*>#is',
    '#<link\s+rel="image_src"[^>]*>#is',
    '#<meta\s+itemprop="image"[^>]*>#is',
    '#<meta\s+property="og:[^"]*"[^>]*>#is',
    '#<meta\s+name="twitter:[^"]*"[^>]*>#is',
];
$html = (string)preg_replace($patterns, '', $html);
$html = str_replace('<head>', '<head>' . $seoBlock, $html);

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');
echo $html;
