import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import {
  Search,
  BookOpen,
  ExternalLink,
  Clock,
  ShieldCheck,
  Mail,
  CheckCircle2,
  Sparkles,
  FileText,
  Quote,
  Bookmark,
  BookmarkCheck,
  Download,
  Globe,
  GraduationCap,
  Sprout,
  Cpu,
  HeartPulse,
  Compass,
  Library,
  Layers,
  Copy,
  Check,
  Trash2,
  X,
  Wifi,
  Send,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ALL_OPEN_ACCESS_REPOSITORIES,
  CATEGORY_THEME,
  DiscoveryWork,
  FACULTY_TOPIC_PRESETS,
  FEATURED_FALLBACK_WORKS,
  formatCitation,
  OpenAccessCategory,
} from '../data/openAccessLibraryData';

type DiscoverySource = 'openalex' | 'openlibrary' | 'europepmc';
type CitationStyle = 'APA' | 'IEEE' | 'Harvard' | 'BibTeX';

const SHELF_STORAGE_KEY = 'fuatech_elibrary_reading_shelf_v1';

const SOURCE_META: Record<
  DiscoverySource,
  {
    label: string;
    shortLabel: string;
    count: string;
    badgeClass: string;
    tabActiveClass: string;
    description: string;
  }
> = {
  openalex: {
    label: 'Scholarly Papers & PDFs',
    shortLabel: 'OpenAlex OA',
    count: '250M+ Works',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    tabActiveClass: 'bg-gradient-to-r from-[#004d2b] to-[#006B3C] text-white shadow-md shadow-emerald-950/15',
    description: 'Peer-reviewed open-access journal articles with direct PDF links & citation counts.',
  },
  openlibrary: {
    label: 'Free Textbooks & Books',
    shortLabel: 'Open Library',
    count: '4M+ Books',
    badgeClass: 'bg-amber-100 text-amber-950 border-amber-200',
    tabActiveClass: 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md shadow-amber-900/15',
    description: 'Digitized university textbooks, reference handbooks, and readable monographs.',
  },
  europepmc: {
    label: 'Agro-Life & Health',
    shortLabel: 'Europe PMC',
    count: '10M+ Articles',
    badgeClass: 'bg-teal-100 text-teal-900 border-teal-200',
    tabActiveClass: 'bg-gradient-to-r from-teal-700 to-cyan-700 text-white shadow-md shadow-teal-900/15',
    description: 'Full-text open-access biomedical, food safety, biotechnology, and environmental papers.',
  },
};

const TOPIC_ACCENT_STYLES: Record<string, string> = {
  emerald: 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-600 hover:text-white hover:border-emerald-600',
  amber: 'bg-amber-50 text-amber-950 border-amber-200 hover:bg-amber-600 hover:text-white hover:border-amber-600',
  indigo: 'bg-indigo-50 text-indigo-900 border-indigo-200 hover:bg-indigo-600 hover:text-white hover:border-indigo-600',
  violet: 'bg-violet-50 text-violet-900 border-violet-200 hover:bg-violet-600 hover:text-white hover:border-violet-600',
  teal: 'bg-teal-50 text-teal-900 border-teal-200 hover:bg-teal-600 hover:text-white hover:border-teal-600',
  rose: 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-600 hover:text-white hover:border-rose-600',
};

function reconstructOpenAlexAbstract(inverted?: Record<string, number[]> | null): string | undefined {
  if (!inverted || typeof inverted !== 'object') return undefined;
  const words: string[] = [];
  for (const [word, positions] of Object.entries(inverted)) {
    for (const pos of positions) {
      if (pos < 42) words[pos] = word;
    }
  }
  const text = words.filter(Boolean).join(' ').trim();
  return text ? (text.length > 220 ? `${text.slice(0, 217)}...` : text) : undefined;
}

function getCategoryIcon(category: OpenAccessCategory) {
  switch (category) {
    case 'Agriculture & Food':
      return <Sprout className="w-4 h-4" aria-hidden="true" />;
    case 'Engineering & Computing':
      return <Cpu className="w-4 h-4" aria-hidden="true" />;
    case 'Health & Environment':
      return <HeartPulse className="w-4 h-4" aria-hidden="true" />;
    case 'Open Textbooks (OER)':
      return <BookOpen className="w-4 h-4" aria-hidden="true" />;
    case 'African Scholarship':
      return <Globe className="w-4 h-4" aria-hidden="true" />;
    case 'Multidisciplinary':
      return <Layers className="w-4 h-4" aria-hidden="true" />;
    default:
      return <Library className="w-4 h-4" aria-hidden="true" />;
  }
}

function attachLightDismissFallback(dialog: HTMLDialogElement | null) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return () => {};
  const outside = (e: PointerEvent) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  const onDown = (e: PointerEvent) => {
    pressedOutside = outside(e);
  };
  const onUp = (e: PointerEvent) => {
    if (pressedOutside && outside(e)) dialog.close();
  };
  dialog.addEventListener('pointerdown', onDown);
  dialog.addEventListener('pointerup', onUp);
  return () => {
    dialog.removeEventListener('pointerdown', onDown);
    dialog.removeEventListener('pointerup', onUp);
  };
}

export const ELibraryPage: React.FC = () => {
  // Live Federated Discovery state (Europe PMC default: fast, open, direct OA PDFs)
  const [source, setSource] = useState<DiscoverySource>('europepmc');
  const [discoveryInput, setDiscoveryInput] = useState('climate smart agriculture Nigeria');
  const [activeQuery, setActiveQuery] = useState('climate smart agriculture Nigeria');
  const [yearFilter, setYearFilter] = useState<'all' | '5y' | '2y'>('all');
  const [pdfOnly, setPdfOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'relevance' | 'cited' | 'newest'>('relevance');
  const [works, setWorks] = useState<DiscoveryWork[]>(FEATURED_FALLBACK_WORKS);
  const [loadingWorks, setLoadingWorks] = useState(false);
  const [liveStatus, setLiveStatus] = useState<'idle' | 'live' | 'fallback'>('idle');
  const [totalHits, setTotalHits] = useState<number | null>(null);

  // Curated Repositories state
  const [repoQuery, setRepoQuery] = useState('');
  const [repoCat, setRepoCat] = useState<'ALL' | OpenAccessCategory>('ALL');
  const [lowBandwidthOnly, setLowBandwidthOnly] = useState(false);

  // Reading Shelf state (persisted in localStorage)
  const [shelf, setShelf] = useState<DiscoveryWork[]>(() => {
    try {
      const raw = localStorage.getItem(SHELF_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Native <dialog> refs & modal state
  const citeDialogRef = useRef<HTMLDialogElement>(null);
  const shelfDialogRef = useRef<HTMLDialogElement>(null);
  const requestDialogRef = useRef<HTMLDialogElement>(null);

  const [citingWork, setCitingWork] = useState<DiscoveryWork | null>(null);
  const [citeStyle, setCiteStyle] = useState<CitationStyle>('APA');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Request a Book/Paper form state
  const [reqName, setReqName] = useState('');
  const [reqEmail, setReqEmail] = useState('');
  const [reqType, setReqType] = useState<'Article / Journal PDF' | 'Open Textbook' | 'Thesis / Dataset' | 'Research Consultation'>('Article / Journal PDF');
  const [reqDetails, setReqDetails] = useState('');
  const [reqSubmitted, setReqSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SHELF_STORAGE_KEY, JSON.stringify(shelf));
    } catch {
      // ignore storage quota errors
    }
  }, [shelf]);

  useEffect(() => {
    const cleanups = [
      attachLightDismissFallback(citeDialogRef.current),
      attachLightDismissFallback(shelfDialogRef.current),
      attachLightDismissFallback(requestDialogRef.current),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const fetchDiscovery = useCallback(
    async (q: string, src: DiscoverySource, yr: 'all' | '5y' | '2y', sort: 'relevance' | 'cited' | 'newest', signal: AbortSignal) => {
      const trimmed = q.trim() || 'sustainable agriculture technology';
      setLoadingWorks(true);
      try {
        if (src === 'openalex') {
          const filters = ['is_oa:true'];
          if (yr === '5y') filters.push('from_publication_date:2022-01-01');
          if (yr === '2y') filters.push('from_publication_date:2024-01-01');
          const sortParam =
            sort === 'cited'
              ? '&sort=cited_by_count:desc'
              : sort === 'newest'
                ? '&sort=publication_year:desc'
                : '';
          const url = `https://api.openalex.org/works?search=${encodeURIComponent(trimmed)}&filter=${filters.join(',')}&per-page=12${sortParam}&mailto=elibrary@fuatech.edu.ng`;
          const res = await fetch(url, { signal });
          if (!res.ok) throw new Error(`OpenAlex HTTP ${res.status}`);
          const data = await res.json();
          const mapped: DiscoveryWork[] = (data.results || []).map((item: any) => {
            const pdf =
              item.best_oa_location?.pdf_url ||
              item.open_access?.oa_url ||
              item.primary_location?.pdf_url ||
              undefined;
            const landing =
              item.best_oa_location?.landing_page_url ||
              item.primary_location?.landing_page_url ||
              item.doi ||
              item.id;
            const authors: string[] = (item.authorships || [])
              .slice(0, 5)
              .map((a: any) => a?.author?.display_name)
              .filter(Boolean);
            return {
              id: `oa-${item.id}`,
              source: 'OpenAlex',
              title: item.display_name || item.title || 'Untitled Scholarly Work',
              authors: authors.length ? authors : ['OpenAlex Indexed Authors'],
              year: item.publication_year ?? null,
              venue:
                item.primary_location?.source?.display_name ||
                item.best_oa_location?.source?.display_name ||
                'Open Access Scholarly Journal',
              abstractSnippet: reconstructOpenAlexAbstract(item.abstract_inverted_index),
              citations: typeof item.cited_by_count === 'number' ? item.cited_by_count : undefined,
              pdfUrl: pdf,
              landingUrl: landing,
              doi: item.doi || undefined,
              isDirectPdf: Boolean(pdf && (pdf.toLowerCase().includes('.pdf') || item.best_oa_location?.pdf_url)),
              subjectTag: item.primary_topic?.display_name || item.concepts?.[0]?.display_name || 'Open Access',
            };
          });
          setWorks(mapped.length ? mapped : FEATURED_FALLBACK_WORKS);
          setTotalHits(typeof data.meta?.count === 'number' ? data.meta.count : mapped.length);
          setLiveStatus(mapped.length ? 'live' : 'fallback');
        } else if (src === 'openlibrary') {
          const sortParam = sort === 'newest' ? '&sort=new' : '';
          const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(trimmed)}&has_fulltext=true&limit=12${sortParam}`;
          const res = await fetch(url, { signal });
          if (!res.ok) throw new Error(`Open Library HTTP ${res.status}`);
          const data = await res.json();
          const minYear = yr === '2y' ? 2024 : yr === '5y' ? 2022 : 0;
          const mapped: DiscoveryWork[] = (data.docs || [])
            .filter((d: any) => !minYear || (d.first_publish_year && d.first_publish_year >= minYear))
            .slice(0, 12)
            .map((doc: any) => {
              const workUrl = `https://openlibrary.org${doc.key}`;
              const iaId = Array.isArray(doc.ia) && doc.ia.length ? doc.ia[0] : null;
              const readUrl = iaId ? `https://archive.org/details/${iaId}` : workUrl;
              return {
                id: `ol-${doc.key}`,
                source: 'Open Library',
                title: doc.title || 'Untitled Book',
                authors: Array.isArray(doc.author_name) && doc.author_name.length ? doc.author_name.slice(0, 4) : ['Various Authors'],
                year: doc.first_publish_year ?? null,
                venue: Array.isArray(doc.publisher) && doc.publisher.length ? doc.publisher[0] : 'Open Library Digital Collection',
                abstractSnippet: Array.isArray(doc.subject)
                  ? `Subjects: ${doc.subject.slice(0, 5).join(' • ')}`
                  : 'Full-text readable academic book available via Open Library & Internet Archive.',
                pdfUrl: readUrl,
                landingUrl: workUrl,
                isDirectPdf: Boolean(iaId),
                subjectTag: Array.isArray(doc.subject) && doc.subject[0] ? doc.subject[0] : 'Open Textbook',
                coverUrl: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : undefined,
              };
            });
          setWorks(mapped.length ? mapped : FEATURED_FALLBACK_WORKS);
          setTotalHits(typeof data.numFound === 'number' ? data.numFound : mapped.length);
          setLiveStatus(mapped.length ? 'live' : 'fallback');
        } else {
          const yearClause =
            yr === '2y' ? ' AND (PUB_YEAR:[2024 TO 2026])' : yr === '5y' ? ' AND (PUB_YEAR:[2022 TO 2026])' : '';
          const sortClause =
            sort === 'cited' ? '&sort=CITED desc' : sort === 'newest' ? '&sort=P_PDATE_D desc' : '';
          const url = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(
            `(${trimmed}) AND OPEN_ACCESS:y${yearClause}`,
          )}&format=json&pageSize=12${sortClause}`;
          const res = await fetch(url, { signal });
          if (!res.ok) throw new Error(`Europe PMC HTTP ${res.status}`);
          const data = await res.json();
          const list = data.resultList?.result || [];
          const mapped: DiscoveryWork[] = list.map((item: any) => {
            const pmcid = item.pmcid;
            const pdf = pmcid ? `https://europepmc.org/articles/${pmcid}?pdf=render` : undefined;
            const landing = pmcid
              ? `https://europepmc.org/article/PMC/${pmcid.replace(/^PMC/i, '')}`
              : item.doi
                ? `https://doi.org/${item.doi}`
                : 'https://europepmc.org/';
            const authors = item.authorString
              ? item.authorString
                  .split(',')
                  .map((s: string) => s.trim())
                  .filter(Boolean)
                  .slice(0, 5)
              : ['Europe PMC Authors'];
            return {
              id: `epmc-${item.id || pmcid || item.title}`,
              source: 'Europe PMC',
              title: item.title || 'Untitled Open Access Article',
              authors,
              year: item.pubYear ? Number(item.pubYear) : null,
              venue: item.journalTitle || 'Europe PMC Open Access',
              abstractSnippet: item.journalInfo?.journal?.title
                ? `Published in ${item.journalInfo.journal.title} • Open Access full text indexed by EMBL-EBI Europe PMC.`
                : 'Peer-reviewed open-access article with full text via EMBL-EBI Europe PMC.',
              citations: typeof item.citedByCount === 'number' ? item.citedByCount : undefined,
              pdfUrl: pdf,
              landingUrl: landing,
              doi: item.doi || undefined,
              isDirectPdf: Boolean(pdf),
              subjectTag: 'Life & Agro-Health',
            };
          });
          setWorks(mapped.length ? mapped : FEATURED_FALLBACK_WORKS);
          setTotalHits(typeof data.hitCount === 'number' ? data.hitCount : mapped.length);
          setLiveStatus(mapped.length ? 'live' : 'fallback');
        }
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
        setWorks(FEATURED_FALLBACK_WORKS);
        setTotalHits(null);
        setLiveStatus('fallback');
      } finally {
        if (!signal.aborted) setLoadingWorks(false);
      }
    },
    [],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchDiscovery(activeQuery, source, yearFilter, sortBy, controller.signal);
    return () => controller.abort();
  }, [activeQuery, source, yearFilter, sortBy, fetchDiscovery]);

  const displayedWorks = useMemo(() => {
    if (!pdfOnly) return works;
    return works.filter((w) => w.isDirectPdf || Boolean(w.pdfUrl));
  }, [works, pdfOnly]);

  const categories: ('ALL' | OpenAccessCategory)[] = [
    'ALL',
    'Agriculture & Food',
    'Open Textbooks (OER)',
    'Engineering & Computing',
    'Health & Environment',
    'African Scholarship',
    'Multidisciplinary',
    'Open Access',
  ];

  const filteredRepos = useMemo(() => {
    const q = repoQuery.trim().toLowerCase();
    return ALL_OPEN_ACCESS_REPOSITORIES.filter((d) => {
      if (repoCat !== 'ALL' && d.category !== repoCat) return false;
      if (lowBandwidthOnly && !d.lowBandwidth) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.provider.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [repoQuery, repoCat, lowBandwidthOnly]);

  const isSaved = useCallback((id: string) => shelf.some((w) => w.id === id), [shelf]);

  const toggleShelf = (work: DiscoveryWork) => {
    setShelf((prev) => (prev.some((w) => w.id === work.id) ? prev.filter((w) => w.id !== work.id) : [work, ...prev]));
  };

  const openCitationModal = (work: DiscoveryWork) => {
    setCitingWork(work);
    setCiteStyle('APA');
    citeDialogRef.current?.showModal();
  };

  const openShelfModal = () => {
    shelfDialogRef.current?.showModal();
  };

  const openRequestModal = () => {
    setReqSubmitted(false);
    requestDialogRef.current?.showModal();
  };

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2000);
    } catch {
      // fallback ignored
    }
  };

  const handleDiscoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveQuery(discoveryInput.trim() || 'sustainable agriculture technology');
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReqSubmitted(true);
  };

  const buildMailtoRequest = () => {
    const subject = encodeURIComponent(`[FUATech E-Library Request] ${reqType}`);
    const body = encodeURIComponent(
      `Name / Matric No: ${reqName}\nFUATech Email: ${reqEmail}\nRequest Type: ${reqType}\n\nResource / Research Details:\n${reqDetails}`,
    );
    return `mailto:elibrary@fuatech.edu.ng?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-[#f4f8f5] min-h-screen">
      <PageHero
        crumbs={[{ label: 'Academics', to: '/faculties' }, { label: 'Open Access E-Library' }]}
        badge="FUATech Global Open Access & Digital Scholarship Commons"
        title="World-Class Open Access E-Library"
        subtitle="Instant, paywall-free discovery of 250M+ peer-reviewed scholarly articles, 85,000+ open university textbooks, and 20 global & African research repositories — curated for FUATech students and faculty."
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="#live-discovery"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C8962A] to-[#e8b84b] text-[#062516] text-xs font-extrabold shadow-sm hover:brightness-105 transition"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Search 250M+ Free Papers</span>
            </a>
            <button
              type="button"
              onClick={openShelfModal}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 border border-white/30 text-white text-xs font-bold hover:bg-white/25 transition cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
              <span>My Reading Shelf ({shelf.length})</span>
            </button>
            <Link
              to="/e-library/courses?course=GST111"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-300/40 text-white text-xs font-bold hover:bg-emerald-500/30 transition"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
              <span>E-Library Courses LMS</span>
            </Link>
            <Link
              to="/open-courseware"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
              <span>Open Courseware</span>
            </Link>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        {/* Vibrant Jewel-Toned KPI Strip */}
        <section aria-label="Library Scale Metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              num: '250M+',
              label: 'Open Access Papers',
              sub: 'Live OpenAlex & PMC Index',
              gradient: 'from-emerald-600 to-teal-600',
              tint: 'bg-emerald-50/80 border-emerald-200/80',
              icon: <FileText className="w-5 h-5 text-white" aria-hidden="true" />,
            },
            {
              num: '85,000+',
              label: 'Free Textbooks & e-Books',
              sub: 'OpenStax, DOAB & Open Library',
              gradient: 'from-amber-500 to-orange-600',
              tint: 'bg-amber-50/80 border-amber-200/80',
              icon: <BookOpen className="w-5 h-5 text-white" aria-hidden="true" />,
            },
            {
              num: `${ALL_OPEN_ACCESS_REPOSITORIES.length} Hubs`,
              label: 'Global & African Portals',
              sub: 'FAO, AJOL, arXiv, MIT OCW',
              gradient: 'from-indigo-600 to-blue-600',
              tint: 'bg-indigo-50/80 border-indigo-200/80',
              icon: <Globe className="w-5 h-5 text-white" aria-hidden="true" />,
            },
            {
              num: '24/7 Free',
              label: 'Zero-Paywall Access',
              sub: 'Campus & Student Proxy',
              gradient: 'from-rose-600 to-pink-600',
              tint: 'bg-rose-50/80 border-rose-200/80',
              icon: <Wifi className="w-5 h-5 text-white" aria-hidden="true" />,
            },
          ].map((k) => (
            <div
              key={k.label}
              className={`min-w-0 p-4 sm:p-5 rounded-2xl border ${k.tint} shadow-xs flex flex-col sm:flex-row items-start gap-3 transition-transform hover:-translate-y-0.5`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${k.gradient} flex items-center justify-center shrink-0 shadow-sm`}>
                {k.icon}
              </div>
              <div className="min-w-0 w-full break-words">
                <div className="font-editorial text-xl sm:text-2xl font-bold text-[#102419] leading-tight">{k.num}</div>
                <div className="text-xs font-bold text-[#102419] mt-0.5">{k.label}</div>
                <div className="text-[11px] text-[#47594e] mt-0.5 leading-snug">{k.sub}</div>
              </div>
            </div>
          ))}
        </section>

        {/* LIVE FEDERATED OPEN-ACCESS DISCOVERY STUDIO */}
        <section
          id="live-discovery"
          aria-labelledby="discovery-heading"
          className="rounded-3xl bg-white border border-[#d3e0d7] shadow-sm overflow-hidden"
        >
          {/* Colorful Signature Spectrum Top Bar */}
          <div className="h-2 w-full bg-gradient-to-r from-[#004d2b] via-[#C8962A] via-50% to-indigo-600" />

          <div className="p-5 sm:p-7 space-y-6">
            {/* Header + Reading Shelf CTA */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-100 to-amber-100 text-[#004d2b] text-[11px] font-extrabold uppercase tracking-wider border border-emerald-200">
                  <Sparkles className="w-3.5 h-3.5 text-[#C8962A]" aria-hidden="true" />
                  <span>Live Federated Open Access Search</span>
                </div>
                <h2 id="discovery-heading" className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b]">
                  Discover Peer-Reviewed Papers &amp; Free Textbooks
                </h2>
                <p className="text-xs sm:text-sm text-[#47594e] max-w-2xl">
                  Search live across global open-access repositories, download legal full-text PDFs, generate APA/IEEE/BibTeX citations in one click, and save readings to your personal shelf.
                </p>
              </div>
              <button
                type="button"
                onClick={openShelfModal}
                className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#004d2b] to-[#006B3C] text-white text-xs font-bold shadow-sm hover:brightness-110 transition cursor-pointer shrink-0"
              >
                <BookmarkCheck className="w-4 h-4 text-[#e8b84b]" aria-hidden="true" />
                <span>My Reading Shelf</span>
                <span className="px-2 py-0.5 rounded-full bg-[#C8962A] text-[#062516] font-extrabold text-[11px] tabular-nums">
                  {shelf.length}
                </span>
              </button>
            </div>

            {/* Source Selector Tabs */}
            <div className="grid sm:grid-cols-3 gap-2.5" role="tablist" aria-label="Open Access Discovery Sources">
              {(Object.keys(SOURCE_META) as DiscoverySource[]).map((key) => {
                const meta = SOURCE_META[key];
                const active = source === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSource(key)}
                    className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                      active
                        ? `${meta.tabActiveClass} border-transparent`
                        : 'bg-[#f8fbf9] border-[#d3e0d7] text-[#102419] hover:border-[#006B3C]/50 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold">{meta.label}</span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          active ? 'bg-white/20 text-white' : 'bg-white text-[#004d2b] border border-[#d3e0d7]'
                        }`}
                      >
                        {meta.count}
                      </span>
                    </div>
                    <p className={`text-[11px] mt-1 leading-snug ${active ? 'text-white/90' : 'text-[#47594e]'}`}>
                      {meta.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Search Input Form */}
            <form onSubmit={handleDiscoverySubmit} className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-[#47594e] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  type="search"
                  value={discoveryInput}
                  onChange={(e) => setDiscoveryInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing) return;
                  }}
                  aria-label="Search open access papers, books, authors, or topics"
                  placeholder="Try: cassava agronomy, solar irrigation, food microbiology, machine learning, organic chemistry..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#f4f8f5] border-2 border-[#d3e0d7] text-sm text-[#102419] placeholder:text-[#607267] focus:bg-white focus:border-[#006B3C] focus:outline-none transition"
                />
              </div>
              <button
                type="submit"
                disabled={loadingWorks}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#006B3C] to-emerald-600 text-white text-sm font-bold shadow-sm hover:brightness-110 disabled:opacity-60 transition cursor-pointer shrink-0"
              >
                {loadingWorks ? (
                  <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Search className="w-4 h-4" aria-hidden="true" />
                )}
                <span>Search Open Access</span>
              </button>
            </form>

            {/* Colorful Faculty Quick-Topic Chips */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#47594e]">
                Quick-Start by FUATech Faculty Topic:
              </div>
              <div className="flex flex-wrap gap-2">
                {FACULTY_TOPIC_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setDiscoveryInput(preset.query);
                      setActiveQuery(preset.query);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${TOPIC_ACCENT_STYLES[preset.accent]}`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Smart Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#e5ede7]">
              <div className="flex flex-wrap items-center gap-2">
                <label className="text-xs font-bold text-[#47594e]" htmlFor="elibrary-year-select">
                  Year:
                </label>
                <select
                  id="elibrary-year-select"
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value as 'all' | '5y' | '2y')}
                  className="px-3 py-1.5 rounded-lg bg-[#f4f8f5] border border-[#d3e0d7] text-xs font-semibold text-[#102419] focus:border-[#006B3C] focus:outline-none"
                >
                  <option value="all">All Years</option>
                  <option value="5y">Last 5 Years (2022+)</option>
                  <option value="2y">Latest (2024–2026)</option>
                </select>

                <label className="text-xs font-bold text-[#47594e] ml-1" htmlFor="elibrary-sort-select">
                  Sort:
                </label>
                <select
                  id="elibrary-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'relevance' | 'cited' | 'newest')}
                  className="px-3 py-1.5 rounded-lg bg-[#f4f8f5] border border-[#d3e0d7] text-xs font-semibold text-[#102419] focus:border-[#006B3C] focus:outline-none"
                >
                  <option value="relevance">Best Match</option>
                  <option value="cited">Most Cited</option>
                  <option value="newest">Newest First</option>
                </select>

                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pdfOnly}
                    onChange={(e) => setPdfOnly(e.target.checked)}
                    className="accent-[#006B3C] w-3.5 h-3.5"
                  />
                  <span>Direct PDF / Full Text Only</span>
                </label>
              </div>

              <div className="text-xs text-[#47594e] font-medium tabular-nums">
                {loadingWorks ? (
                  <span className="text-[#006B3C] font-semibold">Querying {SOURCE_META[source].shortLabel}...</span>
                ) : liveStatus === 'live' ? (
                  <span>
                    Showing <strong className="text-[#004d2b]">{displayedWorks.length}</strong> open-access results
                    {totalHits ? ` of ${totalHits.toLocaleString()} indexed` : ''} for{' '}
                    <span className="font-semibold text-[#102419]">“{activeQuery}”</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>Showing curated FUATech open-access highlights</span>
                  </span>
                )}
              </div>
            </div>

            {/* Live Results Grid */}
            {loadingWorks ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4" aria-busy="true">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-[#f8fbf9] border border-[#e2ebe4] animate-pulse space-y-3">
                    <div className="flex justify-between">
                      <div className="h-5 w-24 rounded-full bg-emerald-100" />
                      <div className="h-5 w-14 rounded-full bg-amber-100" />
                    </div>
                    <div className="h-5 w-full rounded bg-slate-200" />
                    <div className="h-5 w-3/4 rounded bg-slate-200" />
                    <div className="h-12 w-full rounded bg-slate-100" />
                    <div className="flex gap-2 pt-2">
                      <div className="h-8 flex-1 rounded-lg bg-emerald-100" />
                      <div className="h-8 w-20 rounded-lg bg-slate-200" />
                    </div>
                  </div>
                ))}
              </div>
            ) : displayedWorks.length === 0 ? (
              <div className="p-8 rounded-2xl bg-[#f8fbf9] border border-dashed border-[#c5d6ca] text-center space-y-2">
                <p className="text-sm font-bold text-[#004d2b]">No direct-PDF matches for that filter combination.</p>
                <p className="text-xs text-[#47594e]">
                  Try unchecking “Direct PDF Only”, switching to “All Years”, or clicking one of the Faculty Topic chips above.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayedWorks.map((work) => {
                  const saved = isSaved(work.id);
                  const sourceBadge =
                    work.source === 'OpenAlex'
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-200'
                      : work.source === 'Open Library'
                        ? 'bg-amber-100 text-amber-950 border-amber-200'
                        : 'bg-teal-100 text-teal-900 border-teal-200';
                  const topAccent =
                    work.source === 'OpenAlex'
                      ? 'from-emerald-500 to-green-600'
                      : work.source === 'Open Library'
                        ? 'from-amber-500 to-orange-500'
                        : 'from-teal-500 to-cyan-600';

                  return (
                    <article
                      key={work.id}
                      className="min-w-0 rounded-2xl bg-white border border-[#d3e0d7] hover:border-[#006B3C]/60 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
                    >
                      <div className={`h-1.5 w-full bg-gradient-to-r ${topAccent}`} />
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                            <span className={`px-2.5 py-0.5 rounded-full font-bold border ${sourceBadge}`}>
                              {work.source}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {work.year && (
                                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 font-mono font-bold tabular-nums">
                                  {work.year}
                                </span>
                              )}
                              {typeof work.citations === 'number' && work.citations > 0 && (
                                <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold tabular-nums">
                                  {work.citations.toLocaleString()} cited
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            {work.coverUrl && (
                              <img
                                src={work.coverUrl}
                                alt=""
                                loading="lazy"
                                className="w-12 h-16 object-cover rounded-lg border border-amber-200 shrink-0 bg-amber-50"
                              />
                            )}
                            <h3 className="font-editorial text-base sm:text-lg font-bold text-[#102419] leading-snug line-clamp-3">
                              {work.title}
                            </h3>
                          </div>

                          <div className="text-xs text-[#47594e] font-medium line-clamp-1">
                            {work.authors.join(', ')}
                          </div>

                          <div className="text-[11px] font-semibold text-[#006B3C] line-clamp-1">
                            {work.venue}
                          </div>

                          {work.abstractSnippet && (
                            <p className="text-xs text-[#47594e] leading-relaxed line-clamp-3">
                              {work.abstractSnippet}
                            </p>
                          )}
                        </div>

                        <div className="pt-3 border-t border-[#ebf1ec] space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span className="inline-flex items-center gap-1 font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                              <span>{work.isDirectPdf ? 'Free Full-Text PDF' : 'Open Access'}</span>
                            </span>
                            {work.subjectTag && (
                              <span className="text-[#47594e] font-medium truncate max-w-[150px]">{work.subjectTag}</span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <a
                              href={work.pdfUrl || work.landingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-[#004d2b] to-[#006B3C] text-white text-xs font-bold hover:brightness-110 transition"
                            >
                              {work.isDirectPdf ? (
                                <Download className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
                              ) : (
                                <ExternalLink className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
                              )}
                              <span>{work.isDirectPdf ? 'Read / PDF' : 'Open Article'}</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => openCitationModal(work)}
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-indigo-50 text-indigo-900 border border-indigo-200 text-xs font-bold hover:bg-indigo-600 hover:text-white transition cursor-pointer"
                              title="Generate APA, IEEE, Harvard, or BibTeX citation"
                            >
                              <Quote className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Cite</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleShelf(work)}
                              aria-pressed={saved}
                              aria-label={saved ? 'Remove from My Reading Shelf' : 'Save to My Reading Shelf'}
                              className={`inline-flex items-center justify-center p-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                                saved
                                  ? 'bg-amber-500 text-white border-amber-500'
                                  : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-500 hover:text-white'
                              }`}
                            >
                              {saved ? (
                                <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                              ) : (
                                <Bookmark className="w-4 h-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* CURATED WORLD-CLASS OPEN ACCESS REPOSITORY HUBS */}
        <section aria-labelledby="repositories-heading" className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-900 border border-indigo-200 text-[11px] font-extrabold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                <span>Curated Global &amp; African Gateways</span>
              </div>
              <h2 id="repositories-heading" className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b]">
                World-Class Open Access Repositories &amp; Textbooks
              </h2>
              <p className="text-xs sm:text-sm text-[#47594e]">
                Verified international open-access libraries, free peer-reviewed STEM textbooks, and African research archives mapped to FUATech faculties.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#d3e0d7] text-xs font-bold text-[#004d2b] cursor-pointer self-start md:self-auto">
              <input
                type="checkbox"
                checked={lowBandwidthOnly}
                onChange={(e) => setLowBandwidthOnly(e.target.checked)}
                className="accent-[#006B3C] w-3.5 h-3.5"
              />
              <Wifi className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              <span>Mobile / Offline-PDF Friendly Only</span>
            </label>
          </div>

          {/* Search & Colorful Category Filter Bar */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#d3e0d7] shadow-xs space-y-3.5">
            <div className="relative">
              <Search className="w-4 h-4 text-[#47594e] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={repoQuery}
                onChange={(e) => setRepoQuery(e.target.value)}
                aria-label="Filter curated repositories"
                placeholder="Search OpenStax, DOAB, AJOL, arXiv, FAO..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f4f8f5] border border-[#d3e0d7] text-sm text-[#102419] focus:bg-white focus:border-[#006B3C] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((c) => {
                const isAll = c === 'ALL';
                const active = repoCat === c;
                const activeStyle = isAll
                  ? 'bg-gradient-to-r from-[#004d2b] to-[#006B3C] text-white shadow-sm'
                  : CATEGORY_THEME[c].pillActive;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setRepoCat(c)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? activeStyle
                        : 'bg-[#f4f8f5] text-[#47594e] border border-[#dce6df] hover:bg-white hover:text-[#004d2b]'
                    }`}
                  >
                    {!isAll && getCategoryIcon(c)}
                    <span>{isAll ? `All Repositories (${ALL_OPEN_ACCESS_REPOSITORIES.length})` : c}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Colorful Repositories Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRepos.map((db) => {
              const theme = CATEGORY_THEME[db.category];
              return (
                <article
                  key={db.id}
                  className={`min-w-0 rounded-2xl bg-white border border-[#d3e0d7] ${theme.borderHover} shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${theme.bar}`} />
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-bold ${theme.badgeBg} ${theme.badgeText}`}
                        >
                          {getCategoryIcon(db.category)}
                          <span>{db.category}</span>
                        </span>
                        <span className="font-mono font-extrabold text-[#9b6d0d] bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                          {db.titlesCount}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-editorial text-xl font-bold text-[#102419] leading-snug">{db.name}</h3>
                        <div className="text-xs font-semibold text-[#47594e] mt-0.5">Provider: {db.provider}</div>
                      </div>

                      <p className="text-xs sm:text-sm text-[#47594e] leading-relaxed">{db.description}</p>

                      <div className="flex flex-wrap gap-1.5">
                        {db.highlights.map((h) => (
                          <span
                            key={h}
                            className="px-2 py-0.5 rounded-md bg-[#f4f8f5] border border-[#dce6df] text-[11px] font-semibold text-[#2d4537]"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3.5 border-t border-[#ebf1ec] flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <div className="text-[#006B3C] font-bold truncate">{db.accessType}</div>
                        {db.lowBandwidth && (
                          <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-teal-700 mt-0.5">
                            <Wifi className="w-3 h-3" aria-hidden="true" />
                            <span>Lightweight / Offline PDF</span>
                          </div>
                        )}
                      </div>

                      {db.url.startsWith('/') ? (
                        <Link
                          to={db.url}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#004d2b] to-[#006B3C] text-white font-bold hover:brightness-110 shrink-0 transition"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
                          <span>Open</span>
                        </Link>
                      ) : (
                        <a
                          href={db.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#004d2b] to-[#006B3C] text-white font-bold hover:brightness-110 shrink-0 transition"
                        >
                          <span>Launch</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* STUDENT RESEARCH TOOLKIT & CAMPUS/REMOTE ACCESS GUIDE */}
        <section aria-label="Student Research Toolkit and Library Support" className="grid lg:grid-cols-3 gap-6">
          {/* Card 1: Remote Access & Research4Life */}
          <div className="min-w-0 rounded-2xl bg-white border border-indigo-200/80 shadow-xs overflow-hidden flex flex-col">
            <div className="h-1.5 bg-gradient-to-r from-indigo-600 to-sky-500" />
            <div className="p-6 space-y-3.5 flex-1">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#102419]">
                  Campus &amp; Research4Life Access
                </h3>
              </div>
              <p className="text-xs text-[#47594e] leading-relaxed">
                Open Access repositories work anywhere with zero login. For UN Research4Life (AGORA, HINARI, OARE) and campus-licensed portals:
              </p>
              <ol className="space-y-2 text-xs text-[#263b2f]">
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Sign in with your <strong className="font-mono">@student.fuatech.edu.ng</strong> or{' '}
                    <strong className="font-mono">@fuatech.edu.ng</strong> Microsoft 365 account.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>Connect to FUATech Obio Akpa campus Wi-Fi for automatic IP authentication, or request off-campus proxy credentials from the Librarian Desk.</span>
                </li>
              </ol>
              <div className="pt-1">
                <Link
                  to="/m365"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline"
                >
                  <span>Activate @student.fuatech.edu.ng Account</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: Academic Integrity & Free Reference Tools */}
          <div className="min-w-0 rounded-2xl bg-white border border-amber-200/80 shadow-xs overflow-hidden flex flex-col">
            <div className="h-1.5 bg-gradient-to-r from-amber-500 to-orange-500" />
            <div className="p-6 space-y-3.5 flex-1">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#102419]">
                  Citation &amp; Integrity Toolkit
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs text-[#47594e]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#102419]">Instant Cite Button:</strong> Export APA 7th, IEEE, Harvard, and BibTeX from every live search result above.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#102419]">Free Reference Managers:</strong>{' '}
                    <a href="https://www.zotero.org/" target="_blank" rel="noopener noreferrer" className="text-[#006B3C] font-bold hover:underline">
                      Zotero
                    </a>{' '}
                    &amp;{' '}
                    <a href="https://orcid.org/" target="_blank" rel="noopener noreferrer" className="text-[#006B3C] font-bold hover:underline">
                      ORCID Researcher ID
                    </a>{' '}
                    for final-year projects and theses.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#102419]">Originality Screening:</strong> Turnitin &amp; NUC plagiarism compliance checks via the Central Library.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 3: Physical Workstation Commons */}
          <div className="min-w-0 rounded-2xl bg-white border border-teal-200/80 shadow-xs overflow-hidden flex flex-col">
            <div className="h-1.5 bg-gradient-to-r from-teal-600 to-emerald-500" />
            <div className="p-6 space-y-3.5 flex-1">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#102419]">
                  Obio Akpa Workstation Commons
                </h3>
              </div>
              <p className="text-xs text-[#47594e] leading-relaxed">
                High-speed fiber research workstations, quiet study carrels, power-backed reading halls, and campus Wi-Fi auto-login at FUATech Obio Akpa.
              </p>
              <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200/70 text-xs space-y-1 text-[#102419] font-semibold">
                <div>Monday – Friday: 8:00 AM – 6:00 PM</div>
                <div>Saturday: 9:00 AM – 2:00 PM</div>
                <div className="text-teal-800 font-bold">Digital E-Library: Open 24/7 Worldwide</div>
              </div>
            </div>
          </div>
        </section>

        {/* OFFICE OF THE UNIVERSITY LIBRARIAN & ASK-A-LIBRARIAN BANNER */}
        <section
          aria-labelledby="librarian-heading"
          className="rounded-3xl bg-gradient-to-br from-[#062516] via-[#004d2b] to-[#0a5c38] text-white p-6 sm:p-8 shadow-md relative overflow-hidden"
        >
          <div className="grid lg:grid-cols-12 gap-6 items-center relative z-10">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8962A]/20 border border-[#e8b84b]/40 text-[#e8b84b] text-[11px] font-bold uppercase tracking-wider">
                <span>Office of the University Librarian</span>
              </div>
              <h2 id="librarian-heading" className="font-editorial text-2xl sm:text-3xl font-bold text-white">
                Dr. Mboutidem Umoh, Esq.
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
                Can’t find a specific journal article, textbook, dataset, or past thesis? Reach the FUATech Bibliographic &amp; Inter-Library Loan Desk for free research consultations, Research4Life credentials, and thesis deposit support.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-mono">
                <a href="mailto:librarian@fuatech.edu.ng" className="inline-flex items-center gap-1.5 text-[#e8b84b] hover:underline">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>librarian@fuatech.edu.ng</span>
                </a>
                <a href="mailto:elibrary@fuatech.edu.ng" className="inline-flex items-center gap-1.5 text-[#e8b84b] hover:underline">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>elibrary@fuatech.edu.ng</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={openRequestModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#C8962A] to-[#e8b84b] text-[#062516] text-xs font-extrabold shadow-sm hover:brightness-105 transition cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Request a Book or Paper</span>
              </button>
              <Link
                to="/open-courseware"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/25 text-white text-xs font-bold hover:bg-white/20 transition"
              >
                <BookOpen className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                <span>FUATech Institutional Repository</span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* NATIVE <dialog> 1: CITATION GENERATOR */}
      <dialog
        ref={citeDialogRef}
        aria-labelledby="cite-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-[min(92vw,38rem)] rounded-3xl bg-white border border-[#d3e0d7] p-0 shadow-2xl text-[#102419]"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-[#006B3C] to-[#C8962A]" />
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                FUATech Citation Studio
              </span>
              <h1 id="cite-dialog-title" className="font-editorial text-xl font-bold text-[#004d2b] mt-0.5">
                Export Formatted Reference
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                aria-label="Close citation dialog"
                className="p-2 rounded-xl bg-[#f4f8f5] text-[#47594e] hover:bg-[#e3ede6] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {citingWork && (
            <>
              <div className="p-3.5 rounded-xl bg-[#f8fbf9] border border-[#dce6df] text-xs font-semibold text-[#102419]">
                {citingWork.title}
              </div>

              <div className="flex flex-wrap gap-2">
                {(['APA', 'IEEE', 'Harvard', 'BibTeX'] as CitationStyle[]).map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setCiteStyle(style)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      citeStyle === style
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-indigo-50 text-indigo-900 border border-indigo-200 hover:bg-indigo-100'
                    }`}
                  >
                    {style === 'APA' ? 'APA 7th' : style}
                  </button>
                ))}
              </div>

              <pre className="p-4 rounded-2xl bg-[#062516] text-emerald-50 text-xs font-mono whitespace-pre-wrap break-words leading-relaxed overflow-x-auto">
                {formatCitation(citingWork, citeStyle)}
              </pre>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  autoFocus
                  onClick={() => copyText(formatCitation(citingWork, citeStyle), `cite-${citeStyle}`)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#004d2b] to-[#006B3C] text-white text-xs font-bold hover:brightness-110 cursor-pointer"
                >
                  {copiedKey === `cite-${citeStyle}` ? (
                    <>
                      <Check className="w-4 h-4 text-[#e8b84b]" aria-hidden="true" />
                      <span>Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#e8b84b]" aria-hidden="true" />
                      <span>Copy {citeStyle} Citation</span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </dialog>

      {/* NATIVE <dialog> 2: MY READING SHELF */}
      <dialog
        ref={shelfDialogRef}
        aria-labelledby="shelf-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-[min(94vw,44rem)] max-h-[85vh] rounded-3xl bg-white border border-[#d3e0d7] p-0 shadow-2xl text-[#102419]"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#C8962A] via-emerald-600 to-teal-600" />
        <div className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                Saved in Your Browser
              </span>
              <h1 id="shelf-dialog-title" className="font-editorial text-2xl font-bold text-[#004d2b]">
                My Reading Shelf ({shelf.length})
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close reading shelf"
                className="p-2 rounded-xl bg-[#f4f8f5] text-[#47594e] hover:bg-[#e3ede6] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {shelf.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#f8fbf9] border border-dashed border-[#c5d6ca] text-center space-y-2">
              <Bookmark className="w-8 h-8 text-[#C8962A] mx-auto" aria-hidden="true" />
              <p className="text-sm font-bold text-[#004d2b]">Your Reading Shelf is empty</p>
              <p className="text-xs text-[#47594e]">
                Click the bookmark icon on any live Open Access paper or textbook to save it here and export your full bibliography.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#e5ede7]">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        shelf.map((w) => formatCitation(w, 'APA')).join('\n\n'),
                        'shelf-apa',
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-bold hover:bg-emerald-600 hover:text-white transition cursor-pointer"
                  >
                    {copiedKey === 'shelf-apa' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'shelf-apa' ? 'Copied APA List' : 'Copy All (APA 7th)'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        shelf.map((w) => formatCitation(w, 'BibTeX')).join('\n\n'),
                        'shelf-bib',
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 text-indigo-900 border border-indigo-200 text-xs font-bold hover:bg-indigo-600 hover:text-white transition cursor-pointer"
                  >
                    {copiedKey === 'shelf-bib' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'shelf-bib' ? 'Copied BibTeX' : 'Copy All (BibTeX)'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShelf([])}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold hover:bg-rose-600 hover:text-white transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear Shelf</span>
                </button>
              </div>

              <div className="space-y-3">
                {shelf.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-[#f8fbf9] border border-[#dce6df] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="font-bold text-[#006B3C]">{item.source}</span>
                        {item.year && <span className="font-mono text-[#47594e]">({item.year})</span>}
                      </div>
                      <div className="font-editorial text-sm font-bold text-[#102419] leading-snug">{item.title}</div>
                      <div className="text-xs text-[#47594e] truncate">{item.authors.join(', ')}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={item.pdfUrl || item.landingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#006B3C] text-white text-xs font-bold hover:bg-[#004d2b]"
                      >
                        <span>Open</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleShelf(item)}
                        aria-label={`Remove ${item.title} from shelf`}
                        className="p-1.5 rounded-lg bg-white border border-rose-200 text-rose-700 hover:bg-rose-600 hover:text-white cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </dialog>

      {/* NATIVE <dialog> 3: REQUEST A BOOK OR PAPER */}
      <dialog
        ref={requestDialogRef}
        aria-labelledby="request-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-[min(92vw,34rem)] rounded-3xl bg-white border border-[#d3e0d7] p-0 shadow-2xl text-[#102419]"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#004d2b] via-[#C8962A] to-emerald-500" />
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#006B3C]">
                FUATech Bibliographic Desk
              </span>
              <h1 id="request-dialog-title" className="font-editorial text-2xl font-bold text-[#004d2b]">
                Request a Book or Research Paper
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                aria-label="Close request dialog"
                className="p-2 rounded-xl bg-[#f4f8f5] text-[#47594e] hover:bg-[#e3ede6] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {reqSubmitted ? (
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Request Prepared for FUATech Library Desk</span>
              </div>
              <p className="text-xs text-[#263b2f] leading-relaxed">
                Click below to dispatch your structured request directly to <strong>elibrary@fuatech.edu.ng</strong> from your student or staff email client.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={buildMailtoRequest()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
                  <span>Send via Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={() => requestDialogRef.current?.close()}
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#d3e0d7] text-xs font-bold text-[#102419] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleRequestSubmit} className="space-y-3.5">
              <div>
                <label htmlFor="req-name" className="block text-xs font-bold text-[#102419] mb-1">
                  Full Name &amp; Matric / Staff ID
                </label>
                <input
                  id="req-name"
                  type="text"
                  required
                  autoFocus
                  value={reqName}
                  onChange={(e) => setReqName(e.target.value)}
                  placeholder="e.g. Iniobong Akpan — FUATECH/2026/AGR/0142"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f8f5] border border-[#d3e0d7] text-xs focus:bg-white focus:border-[#006B3C] focus:outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="req-email" className="block text-xs font-bold text-[#102419] mb-1">
                    Institutional Email
                  </label>
                  <input
                    id="req-email"
                    type="email"
                    required
                    value={reqEmail}
                    onChange={(e) => setReqEmail(e.target.value)}
                    placeholder="name@student.fuatech.edu.ng"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f8f5] border border-[#d3e0d7] text-xs focus:bg-white focus:border-[#006B3C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="req-type" className="block text-xs font-bold text-[#102419] mb-1">
                    Request Category
                  </label>
                  <select
                    id="req-type"
                    value={reqType}
                    onChange={(e) => setReqType(e.target.value as typeof reqType)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f8f5] border border-[#d3e0d7] text-xs font-semibold focus:bg-white focus:border-[#006B3C] focus:outline-none"
                  >
                    <option>Article / Journal PDF</option>
                    <option>Open Textbook</option>
                    <option>Thesis / Dataset</option>
                    <option>Research Consultation</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="req-details" className="block text-xs font-bold text-[#102419] mb-1">
                  Title, Author, DOI, or Research Topic
                </label>
                <textarea
                  id="req-details"
                  required
                  rows={3}
                  value={reqDetails}
                  onChange={(e) => setReqDetails(e.target.value)}
                  placeholder="Provide the article title, DOI, textbook ISBN, or topic you need help sourcing..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f8f5] border border-[#d3e0d7] text-xs focus:bg-white focus:border-[#006B3C] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => requestDialogRef.current?.close()}
                  className="px-4 py-2.5 rounded-xl bg-[#f4f8f5] text-[#47594e] text-xs font-bold hover:bg-[#e5ede7] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#004d2b] to-[#006B3C] text-white text-xs font-bold hover:brightness-110 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#e8b84b]" aria-hidden="true" />
                  <span>Prepare Library Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </div>
  );
};
