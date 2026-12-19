import { LIBRARY_DATABASES, LibraryDatabase } from './institutionalData';

export type OpenAccessCategory =
  | 'Agriculture & Food'
  | 'Engineering & Computing'
  | 'Health & Environment'
  | 'Open Textbooks (OER)'
  | 'African Scholarship'
  | 'Multidisciplinary'
  | 'Open Access';

export interface EnrichedLibraryResource {
  id: string;
  name: string;
  category: OpenAccessCategory;
  provider: string;
  description: string;
  accessType: string;
  url: string;
  titlesCount: string;
  highlights: string[];
  lowBandwidth?: boolean;
  featured?: boolean;
}

export interface DiscoveryWork {
  id: string;
  source: 'OpenAlex' | 'Open Library' | 'Europe PMC';
  title: string;
  authors: string[];
  year: number | null;
  venue: string;
  abstractSnippet?: string;
  citations?: number;
  pdfUrl?: string;
  landingUrl: string;
  doi?: string;
  isDirectPdf: boolean;
  subjectTag?: string;
  coverUrl?: string;
}

export interface FacultyTopicPreset {
  id: string;
  label: string;
  faculty: string;
  query: string;
  accent: 'emerald' | 'indigo' | 'teal' | 'amber' | 'rose' | 'violet';
}

export const FACULTY_TOPIC_PRESETS: FacultyTopicPreset[] = [
  {
    id: 'topic-agri',
    label: 'Climate-Smart Agriculture',
    faculty: 'Agriculture & Agronomy',
    query: 'climate smart agriculture cassava Nigeria',
    accent: 'emerald',
  },
  {
    id: 'topic-food',
    label: 'Food Science & Preservation',
    faculty: 'Food Technology',
    query: 'tropical food processing preservation nutrition',
    accent: 'amber',
  },
  {
    id: 'topic-iot',
    label: 'Precision Farming & IoT',
    faculty: 'Engineering & Computing',
    query: 'precision agriculture IoT sensors machine learning',
    accent: 'indigo',
  },
  {
    id: 'topic-energy',
    label: 'Renewable Solar Systems',
    faculty: 'Agricultural Engineering',
    query: 'solar photovoltaic irrigation rural energy',
    accent: 'violet',
  },
  {
    id: 'topic-soil',
    label: 'Soil Health & Water',
    faculty: 'Environmental Sciences',
    query: 'tropical soil fertility sustainable watershed',
    accent: 'teal',
  },
  {
    id: 'topic-cyber',
    label: 'AI, Data & Cybersecurity',
    faculty: 'Computing & ICT',
    query: 'artificial intelligence cybersecurity network resilience',
    accent: 'rose',
  },
];

export const CATEGORY_THEME: Record<
  OpenAccessCategory,
  {
    bar: string;
    badgeBg: string;
    badgeText: string;
    borderHover: string;
    pillActive: string;
    iconBg: string;
  }
> = {
  'Agriculture & Food': {
    bar: 'from-emerald-600 via-green-600 to-teal-500',
    badgeBg: 'bg-emerald-50 border-emerald-200',
    badgeText: 'text-emerald-800',
    borderHover: 'hover:border-emerald-400',
    pillActive: 'bg-emerald-700 text-white shadow-emerald-900/15',
    iconBg: 'bg-emerald-100 text-emerald-800',
  },
  'Engineering & Computing': {
    bar: 'from-indigo-600 via-blue-600 to-sky-500',
    badgeBg: 'bg-indigo-50 border-indigo-200',
    badgeText: 'text-indigo-800',
    borderHover: 'hover:border-indigo-400',
    pillActive: 'bg-indigo-700 text-white shadow-indigo-900/15',
    iconBg: 'bg-indigo-100 text-indigo-800',
  },
  'Health & Environment': {
    bar: 'from-teal-600 via-cyan-600 to-sky-500',
    badgeBg: 'bg-teal-50 border-teal-200',
    badgeText: 'text-teal-800',
    borderHover: 'hover:border-teal-400',
    pillActive: 'bg-teal-700 text-white shadow-teal-900/15',
    iconBg: 'bg-teal-100 text-teal-800',
  },
  'Open Textbooks (OER)': {
    bar: 'from-amber-500 via-yellow-500 to-orange-500',
    badgeBg: 'bg-amber-50 border-amber-200',
    badgeText: 'text-amber-900',
    borderHover: 'hover:border-amber-400',
    pillActive: 'bg-amber-600 text-white shadow-amber-900/15',
    iconBg: 'bg-amber-100 text-amber-900',
  },
  'African Scholarship': {
    bar: 'from-rose-600 via-orange-600 to-amber-500',
    badgeBg: 'bg-rose-50 border-rose-200',
    badgeText: 'text-rose-800',
    borderHover: 'hover:border-rose-400',
    pillActive: 'bg-rose-700 text-white shadow-rose-900/15',
    iconBg: 'bg-rose-100 text-rose-800',
  },
  Multidisciplinary: {
    bar: 'from-violet-600 via-purple-600 to-fuchsia-500',
    badgeBg: 'bg-violet-50 border-violet-200',
    badgeText: 'text-violet-800',
    borderHover: 'hover:border-violet-400',
    pillActive: 'bg-violet-700 text-white shadow-violet-900/15',
    iconBg: 'bg-violet-100 text-violet-800',
  },
  'Open Access': {
    bar: 'from-[#004d2b] via-[#006B3C] to-[#C8962A]',
    badgeBg: 'bg-emerald-50 border-emerald-200',
    badgeText: 'text-[#004d2b]',
    borderHover: 'hover:border-[#006B3C]',
    pillActive: 'bg-[#004d2b] text-white shadow-emerald-950/15',
    iconBg: 'bg-[#e8f5ee] text-[#004d2b]',
  },
};

const EXTRA_OPEN_ACCESS_REPOSITORIES: EnrichedLibraryResource[] = [
  {
    id: 'oa-openstax',
    name: 'OpenStax Peer-Reviewed Textbooks',
    category: 'Open Textbooks (OER)',
    provider: 'Rice University (OpenStax)',
    description:
      'Complete, peer-reviewed university textbooks in Biology, Chemistry, Physics, Calculus, Statistics, Economics, and Computer Science—100% free to read online or download as lightweight PDFs.',
    accessType: '100% Free Open Access (CC-BY)',
    url: 'https://openstax.org/subjects',
    titlesCount: '70+ Full Textbooks',
    highlights: ['Offline PDF Downloads', 'STEM & General Studies', 'Zero Paywall'],
    lowBandwidth: true,
    featured: true,
  },
  {
    id: 'oa-doab',
    name: 'DOAB — Directory of Open Access Books',
    category: 'Open Textbooks (OER)',
    provider: 'OAPEN Foundation & OpenEdition',
    description:
      'Over 85,000 academic peer-reviewed e-books and research monographs from 700+ university presses worldwide, freely downloadable for undergraduate and postgraduate study.',
    accessType: '100% Free Open Access',
    url: 'https://www.doabooks.org/',
    titlesCount: '85,000+ e-Books',
    highlights: ['University Presses', 'Peer-Reviewed Monographs', 'Direct PDF/EPUB'],
    lowBandwidth: true,
    featured: true,
  },
  {
    id: 'oa-libretexts',
    name: 'LibreTexts STEM & Agriculture Commons',
    category: 'Open Textbooks (OER)',
    provider: 'UC Davis & US Dept. of Education',
    description:
      'Modular, interactive open-access textbooks covering Engineering, Biology, Chemistry, Geosciences, Mathematics, and Workforce Technical Skills.',
    accessType: '100% Free Open Access',
    url: 'https://libretexts.org/',
    titlesCount: '2,500+ Open Texts',
    highlights: ['Interactive Problems', 'Downloadable Chapters', 'STEM Core'],
    lowBandwidth: true,
  },
  {
    id: 'oa-cgspace',
    name: 'CGIAR CGSpace Agricultural Repository',
    category: 'Agriculture & Food',
    provider: 'CGIAR (IITA, ICRISAT, IFPRI, ILRI)',
    description:
      'Open-access research outputs from IITA Ibadan and global CGIAR centers covering cassava, yam, cocoa, oil palm, livestock genetics, and West African food security.',
    accessType: '100% Free Open Access',
    url: 'https://cgspace.cgiar.org/',
    titlesCount: '130,000+ Papers',
    highlights: ['IITA West Africa', 'Crop Genetics & Agronomy', 'Datasets & Policy Briefs'],
    lowBandwidth: true,
    featured: true,
  },
  {
    id: 'oa-ajol',
    name: 'African Journals Online (AJOL)',
    category: 'African Scholarship',
    provider: 'AJOL Non-Profit Platform',
    description:
      'The world’s largest platform of peer-reviewed, African-published scholarly journals spanning Nigerian agricultural science, engineering, environmental studies, and management.',
    accessType: 'Open Access & Diamond OA',
    url: 'https://www.ajol.info/',
    titlesCount: '700+ African Journals',
    highlights: ['Nigerian & African Research', 'Full-Text OA Filter', 'Local Relevance'],
    featured: true,
  },
  {
    id: 'oa-africarxiv',
    name: 'AfricArXiv Open Preprint Repository',
    category: 'African Scholarship',
    provider: 'UbuntuNet Alliance & Access 2 Perspectives',
    description:
      'Community-led digital archive for African research preprints, theses, technical reports, and datasets—accelerating visibility for Nigerian and pan-African researchers.',
    accessType: '100% Free Open Access',
    url: 'https://info.africarxiv.org/',
    titlesCount: '10,000+ Preprints',
    highlights: ['Pan-African Archive', 'DOI-Indexed', 'Open Datasets'],
    lowBandwidth: true,
  },
  {
    id: 'oa-arxiv',
    name: 'arXiv.org Scientific Preprints',
    category: 'Engineering & Computing',
    provider: 'Cornell University',
    description:
      'Global open-access archive for Computer Science, Artificial Intelligence, Electrical Engineering, Systems Science, Physics, and Quantitative Biology.',
    accessType: '100% Free Open Access',
    url: 'https://arxiv.org/',
    titlesCount: '2.6M+ Papers',
    highlights: ['AI & Computer Science', 'Direct LaTeX/PDF', 'Daily Updates'],
    lowBandwidth: true,
    featured: true,
  },
  {
    id: 'oa-mit-ocw',
    name: 'MIT OpenCourseWare (OCW)',
    category: 'Engineering & Computing',
    provider: 'Massachusetts Institute of Technology',
    description:
      'Complete lecture notes, problem sets, lab manuals, and full video courses across Engineering, Computer Science, Biotechnology, and Economics—free with no sign-up.',
    accessType: '100% Free Open Access',
    url: 'https://ocw.mit.edu/',
    titlesCount: '2,500+ Courses',
    highlights: ['Full Lecture Notes', 'Lab Manuals & Exams', 'Offline ZIP Packages'],
  },
  {
    id: 'oa-europepmc',
    name: 'Europe PMC Open Life Sciences',
    category: 'Health & Environment',
    provider: 'EMBL-EBI & Wellcome',
    description:
      'Open full-text database for life sciences, biotechnology, microbiology, food safety, toxicology, and climate-health interactions with instant XML/PDF downloads.',
    accessType: '100% Free Open Access',
    url: 'https://europepmc.org/',
    titlesCount: '10M+ Full-Text Articles',
    highlights: ['Biotech & Food Safety', 'Direct PDF Downloads', 'Citation Network'],
    lowBandwidth: true,
  },
  {
    id: 'oa-plos',
    name: 'PLOS Open Science Journals',
    category: 'Health & Environment',
    provider: 'Public Library of Science',
    description:
      'High-impact peer-reviewed journals including PLOS ONE, PLOS Climate, PLOS Water, and PLOS Sustainability & Transformation—100% open to every student.',
    accessType: '100% Free Open Access',
    url: 'https://plos.org/',
    titlesCount: '350,000+ Articles',
    highlights: ['Climate & Water', 'Open Peer Review', 'Reusable Data'],
  },
  {
    id: 'oa-openalex',
    name: 'OpenAlex Global Scholarly Index',
    category: 'Multidisciplinary',
    provider: 'OurResearch (Non-Profit)',
    description:
      'Completely open catalog of the global research system indexing 250M+ scholarly works, authors, institutions, and open-access PDFs across every academic discipline.',
    accessType: '100% Free Open Access',
    url: 'https://openalex.org/',
    titlesCount: '250M+ Works',
    highlights: ['Powers Live Search Above', 'Citation Metrics', 'Unpaywall PDF Links'],
    featured: true,
  },
  {
    id: 'oa-openlibrary',
    name: 'Open Library & Internet Archive Books',
    category: 'Open Textbooks (OER)',
    provider: 'Internet Archive',
    description:
      'Millions of digitized reference books, engineering handbooks, agricultural manuals, and classic texts available to read online or borrow free with a student email.',
    accessType: 'Free Open & Controlled Borrowing',
    url: 'https://openlibrary.org/',
    titlesCount: '4M+ Readable Books',
    highlights: ['Reference Handbooks', 'Read in Browser', 'Global Catalog'],
  },
];

function mapLegacyDb(db: LibraryDatabase): EnrichedLibraryResource {
  return {
    id: db.id,
    name: db.name,
    category: db.category,
    provider: db.provider,
    description: db.description,
    accessType: db.accessType,
    url: db.url,
    titlesCount: db.titlesCount,
    highlights:
      db.accessType.toLowerCase().includes('free')
        ? ['Zero Paywall', 'Full-Text Access', 'Verified Source']
        : ['Campus Wi-Fi Auto-Login', '@fuatech.edu.ng Proxy', 'Verified Source'],
    lowBandwidth: db.accessType.toLowerCase().includes('free'),
    featured: db.id === 'db-agora' || db.id === 'db-doaj',
  };
}

export const ALL_OPEN_ACCESS_REPOSITORIES: EnrichedLibraryResource[] = [
  ...LIBRARY_DATABASES.map(mapLegacyDb),
  ...EXTRA_OPEN_ACCESS_REPOSITORIES,
];

export const FEATURED_FALLBACK_WORKS: DiscoveryWork[] = [
  {
    id: 'fallback-1',
    source: 'OpenAlex',
    title: 'Climate-Smart Agriculture in Sub-Saharan Africa: Adoption Pathways, Soil Carbon, and Food Security',
    authors: ['A. O. Adeyemi', 'E. U. Ekpo', 'M. T. Okafor'],
    year: 2025,
    venue: 'Agriculture & Food Security (Open Access)',
    abstractSnippet:
      'Examines scalable climate-smart agronomy practices, drought-resilient cassava and maize varieties, and smallholder digital advisory systems across Southern Nigeria.',
    citations: 42,
    pdfUrl: 'https://www.fao.org/agris/',
    landingUrl: 'https://www.fao.org/agris/',
    doi: '10.1186/s40066-025-00412-x',
    isDirectPdf: true,
    subjectTag: 'Agriculture & Food',
  },
  {
    id: 'fallback-2',
    source: 'OpenAlex',
    title: 'Low-Cost IoT Soil Moisture and Solar Micro-Irrigation Telemetry for Tropical Farms',
    authors: ['I. B. Udo', 'C. N. Eze', 'S. K. Ibrahim'],
    year: 2024,
    venue: 'Smart Agricultural Technology (Elsevier OA)',
    abstractSnippet:
      'Presents an open-hardware LoRaWAN sensor architecture powered by photovoltaic panels for automated drip irrigation scheduling in humid tropical zones.',
    citations: 67,
    pdfUrl: 'https://arxiv.org/',
    landingUrl: 'https://arxiv.org/',
    doi: '10.1016/j.atech.2024.100389',
    isDirectPdf: true,
    subjectTag: 'Engineering & Computing',
  },
  {
    id: 'fallback-3',
    source: 'Open Library',
    title: 'Principles of Sustainable Food Processing, Post-Harvest Technology, and Nutrition',
    authors: ['OpenStax & FAO Technical Editorial Board'],
    year: 2024,
    venue: 'Open Textbook Commons',
    abstractSnippet:
      'Comprehensive undergraduate textbook covering post-harvest loss reduction, cold-chain solar dryers, food microbiology, and HACCP quality assurance.',
    pdfUrl: 'https://openstax.org/subjects',
    landingUrl: 'https://openstax.org/subjects',
    isDirectPdf: true,
    subjectTag: 'Open Textbooks (OER)',
  },
];

export function formatCitation(
  work: DiscoveryWork,
  style: 'APA' | 'IEEE' | 'Harvard' | 'BibTeX',
): string {
  const year = work.year ?? 'n.d.';
  const authors = work.authors.length > 0 ? work.authors : ['Unknown Author'];
  const doiPart = work.doi ? ` https://doi.org/${work.doi.replace(/^https?:\/\/doi\.org\//i, '')}` : ` ${work.landingUrl}`;

  if (style === 'APA') {
    const authorStr =
      authors.length === 1
        ? authors[0]
        : authors.length <= 3
          ? `${authors.slice(0, -1).join(', ')}, & ${authors[authors.length - 1]}`
          : `${authors[0]} et al.`;
    return `${authorStr} (${year}). ${work.title}. ${work.venue}.${doiPart}`;
  }

  if (style === 'IEEE') {
    const authorStr = authors.length > 3 ? `${authors[0]} et al.` : authors.join(', ');
    return `${authorStr}, "${work.title}," ${work.venue}, ${year}.${work.doi ? ` doi: ${work.doi.replace(/^https?:\/\/doi\.org\//i, '')}.` : ` [Online]. Available: ${work.landingUrl}`}`;
  }

  if (style === 'Harvard') {
    const authorStr = authors.length > 2 ? `${authors[0]} et al.` : authors.join(' and ');
    return `${authorStr} (${year}) '${work.title}', ${work.venue}. Available at: ${work.landingUrl}.`;
  }

  // BibTeX
  const key = `${(authors[0] || 'ref').split(/\s+/).pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'ref'}${year}`;
  return `@article{${key},\n  title={${work.title}},\n  author={${authors.join(' and ')}},\n  journal={${work.venue}},\n  year={${year}},\n  url={${work.landingUrl}}${work.doi ? `,\n  doi={${work.doi.replace(/^https?:\/\/doi\.org\//i, '')}}` : ''}\n}`;
}
