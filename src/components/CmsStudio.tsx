import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  CheckCircle2,
  Cloud,
  CloudOff,
  Copy,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  FilePlus2,
  FileText,
  FolderOpen,
  Globe,
  Image as ImageIcon,
  Images,
  LayoutDashboard,
  Link2,
  LogOut,
  Megaphone,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Tag,
  Trash2,
  Upload,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useInstitution, type SiteAnnouncement } from '../context/InstitutionContext';
import { IS_PORTAL_APP, MAIN_SITE_ORIGIN } from '../config/siteConfig';
import type { NewsArticle } from '../data/institutionalData';

export interface CmsSession {
  name: string;
  email: string;
  role: string;
  passcode: string;
}

export interface CmsCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface CmsMediaItem {
  id: string;
  name: string;
  url: string;
  filename?: string;
  uploadedAt: string;
}

export interface CmsUserRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Suspended';
  passcode?: string;
  createdAt: string;
}

type StudioTab = 'dashboard' | 'notice' | 'recruitment' | 'posts' | 'editor' | 'media' | 'categories' | 'users';

interface RecruitmentAppRecord {
  refId: string;
  submittedAt: string;
  updatedAt?: string;
  status: string;
  category: string;
  position: string;
  scale: string;
  department?: string;
  fullName: string;
  email: string;
  phone: string;
  stateOfOrigin?: string;
  lga?: string;
  highestQualification?: string;
  gradeClass?: string;
  yearsExperience?: string;
  professionalBody?: string;
  globalVisibility?: string;
  referees?: { name: string; titleOrg: string; email: string; phone: string }[];
  documents?: {
    applicationLetter?: { storedName: string; originalName: string; size: number } | null;
    cv?: { storedName: string; originalName: string; size: number } | null;
    supportingDocs?: { storedName: string; originalName: string; size: number } | null;
  };
  hrNote?: string;
}

interface ExtendedArticle extends NewsArticle {
  id?: string;
  status?: 'published' | 'draft';
  dateIso?: string;
  updatedAt?: string;
  gallery?: string[];
  tags?: string[];
  seoTitle?: string;
  seoDescription?: string;
  robots?: string;
}

interface EditorDraft {
  id: string | null;
  origSlug: string | null;
  title: string;
  slug: string;
  category: NewsArticle['category'];
  author: string;
  dateIso: string;
  status: 'published' | 'draft';
  featured: boolean;
  excerpt: string;
  bodyText: string;
  image: string;
  gallery: string[];
  tagsText: string;
  seoTitle: string;
  seoDescription: string;
  robots: string;
}

const DEFAULT_CATEGORIES: CmsCategory[] = [
  { id: 'cat-1', name: 'News', slug: 'news', description: 'General FUATech campus and institutional news' },
  { id: 'cat-2', name: 'Press Release', slug: 'press-release', description: 'Official Vice-Chancellor and Registrar statements' },
  { id: 'cat-3', name: 'Official Circular', slug: 'official-circular', description: 'Senate directives and statutory notices' },
  { id: 'cat-4', name: 'Admissions', slug: 'admissions', description: 'JAMB CAPS, UTME, Direct Entry and screening alerts' },
  { id: 'cat-5', name: 'Research', slug: 'research', description: 'Agri-tech, AI, biotechnology and grant milestones' },
  { id: 'cat-6', name: 'Bulletin', slug: 'bulletin', description: 'Weekly and quarterly university bulletins' },
];

const DEFAULT_MEDIA: CmsMediaItem[] = [
  { id: 'med-1', name: 'FUATech News Release Banner', url: '/fuatech-news-release-banner.jpg', uploadedAt: '2026-12-01' },
  { id: 'med-2', name: 'FUATech Campus Banner', url: '/fuatech-banner.jpg', uploadedAt: '2026-12-01' },
  { id: 'med-3', name: 'Vice-Chancellor Official Portrait', url: '/images/vc-essien.jpg', uploadedAt: '2026-12-01' },
  { id: 'med-4', name: 'Smart Agri-Tech Lab', url: '/images/smart-agritech-lab.jpg', uploadedAt: '2026-12-01' },
  { id: 'med-5', name: 'Senate Campus Building', url: '/images/campus-senate.jpg', uploadedAt: '2026-12-01' },
  { id: 'med-6', name: 'FUATech Official Crest', url: '/fuatech-logo.png', uploadedAt: '2026-12-01' },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function formatDateDisplay(iso: string): string {
  const d = new Date(iso + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

interface CmsStudioProps {
  cmsSession: CmsSession;
  onLogout: () => void;
}

export const CmsStudio: React.FC<CmsStudioProps> = ({ cmsSession, onLogout }) => {
  const {
    articles,
    addArticle,
    updateArticle,
    deleteArticle,
    announcement,
    updateAnnouncement,
    resetAnnouncement,
  } = useInstitution();

  const [noticeEnabled, setNoticeEnabled] = useState<boolean>(announcement.enabled);
  const [noticeText, setNoticeText] = useState<string>(announcement.text);
  const [noticeHasLink, setNoticeHasLink] = useState<boolean>(announcement.hasLink);
  const [noticeLinkUrl, setNoticeLinkUrl] = useState<string>(announcement.linkUrl);

  // Recruitment HR Applications state
  const [recruitmentApps, setRecruitmentApps] = useState<RecruitmentAppRecord[]>([]);
  const [recruitmentLoading, setRecruitmentLoading] = useState(false);
  const [recruitmentSearch, setRecruitmentSearch] = useState('');
  const [recruitmentStatusFilter, setRecruitmentStatusFilter] = useState('ALL');
  const [recruitmentCatFilter, setRecruitmentCatFilter] = useState('ALL');
  const [expandedAppRef, setExpandedAppRef] = useState<string | null>(null);

  const recruitmentApiBase = IS_PORTAL_APP ? `${MAIN_SITE_ORIGIN}/api/recruitment.php` : '/api/recruitment.php';

  const loadRecruitmentApps = async () => {
    setRecruitmentLoading(true);
    try {
      const res = await fetch(`${recruitmentApiBase}?admin=1`, {
        cache: 'no-store',
        headers: {
          'X-FUATECH-CMS-User': cmsSession.email,
          'X-FUATECH-CMS-Key': cmsSession.passcode,
        },
      });
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const json = await res.json();
        if (json?.ok && Array.isArray(json.applications)) {
          setRecruitmentApps(json.applications);
          setRecruitmentLoading(false);
          return;
        }
      }
    } catch {
      // Fallback to localStorage in offline preview
    }
    try {
      const local = JSON.parse(localStorage.getItem('fuatech_recruitment_apps_v1') || '[]');
      if (Array.isArray(local)) setRecruitmentApps(local);
    } catch {
      // ignore
    }
    setRecruitmentLoading(false);
  };

  const handleUpdateRecruitmentStatus = async (refId: string, status: string) => {
    setRecruitmentApps((prev) => prev.map((a) => (a.refId === refId ? { ...a, status } : a)));
    try {
      const res = await fetch(`${recruitmentApiBase}?action=status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-FUATECH-CMS-User': cmsSession.email,
          'X-FUATECH-CMS-Key': cmsSession.passcode,
        },
        body: JSON.stringify({ refId, status }),
      });
      if (res.ok) {
        notify(`Application ${refId} marked as "${status}".`);
        return;
      }
    } catch {
      // local fallback
    }
    try {
      const updated = recruitmentApps.map((a) => (a.refId === refId ? { ...a, status } : a));
      localStorage.setItem('fuatech_recruitment_apps_v1', JSON.stringify(updated));
    } catch {}
    notify(`Application ${refId} status updated locally to "${status}".`);
  };

  const handleDownloadRecruitmentFile = async (refId: string, storedName: string, originalName: string) => {
    try {
      const res = await fetch(
        `${recruitmentApiBase}?download=1&ref=${encodeURIComponent(refId)}&file=${encodeURIComponent(storedName)}`,
        {
          headers: {
            'X-FUATECH-CMS-User': cmsSession.email,
            'X-FUATECH-CMS-Key': cmsSession.passcode,
          },
        }
      );
      if (!res.ok) {
        notify('Unable to download document from server.', 'err');
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = originalName || storedName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      notify('Document download requires live cPanel PHP server.', 'err');
    }
  };

  const handleExportRecruitmentCsv = () => {
    const rows = [
      ['Ref ID', 'Submitted', 'Status', 'Category', 'Position', 'Scale', 'Department', 'Full Name', 'Email', 'Phone', 'State', 'Qualification', 'Experience (Yrs)', 'Professional Reg'],
      ...filteredRecruitmentApps.map((a) => [
        a.refId,
        a.submittedAt,
        a.status,
        a.category,
        a.position,
        a.scale,
        a.department || '',
        a.fullName,
        a.email,
        a.phone,
        a.stateOfOrigin || '',
        `${a.highestQualification || ''} ${a.gradeClass || ''}`.trim(),
        a.yearsExperience || '',
        a.professionalBody || '',
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fuatech-recruitment-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const filteredRecruitmentApps = useMemo(() => {
    const rq = recruitmentSearch.trim().toLowerCase();
    return recruitmentApps.filter((a) => {
      if (recruitmentStatusFilter !== 'ALL' && a.status !== recruitmentStatusFilter) return false;
      if (recruitmentCatFilter !== 'ALL' && a.category !== recruitmentCatFilter) return false;
      if (!rq) return true;
      return `${a.refId} ${a.fullName} ${a.email} ${a.position} ${a.department || ''} ${a.scale}`
        .toLowerCase()
        .includes(rq);
    });
  }, [recruitmentApps, recruitmentSearch, recruitmentStatusFilter, recruitmentCatFilter]);

  useEffect(() => {
    setNoticeEnabled(announcement.enabled);
    setNoticeText(announcement.text);
    setNoticeHasLink(announcement.hasLink);
    setNoticeLinkUrl(announcement.linkUrl);
  }, [announcement]);

  const [tab, setTab] = useState<StudioTab>('dashboard');

  useEffect(() => {
    if (tab === 'recruitment') {
      void loadRecruitmentApps();
    }
  }, [tab]);
  const [toast, setToast] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [syncState, setSyncState] = useState<{ connected: boolean; checking: boolean; saving: boolean }>({
    connected: false,
    checking: true,
    saving: false,
  });

  const [cmsPosts, setCmsPosts] = useState<ExtendedArticle[]>(() =>
    articles.map((a, idx) => ({
      ...a,
      id: `post-${idx}-${a.slug}`,
      status: 'published',
      dateIso: new Date().toISOString().slice(0, 10),
    }))
  );
  const [cmsCategories, setCmsCategories] = useState<CmsCategory[]>(() => {
    try {
      const saved = localStorage.getItem('fuatech_cms_categories_v2');
      return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
    } catch {
      return DEFAULT_CATEGORIES;
    }
  });
  const [cmsMedia, setCmsMedia] = useState<CmsMediaItem[]>(() => {
    try {
      const saved = localStorage.getItem('fuatech_cms_media_v2');
      return saved ? JSON.parse(saved) : DEFAULT_MEDIA;
    } catch {
      return DEFAULT_MEDIA;
    }
  });
  const [cmsUsers, setCmsUsers] = useState<CmsUserRecord[]>(() => {
    try {
      const saved = localStorage.getItem('fuatech_cms_users_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Filters
  const [postSearch, setPostSearch] = useState('');
  const [postStatusFilter, setPostStatusFilter] = useState<'all' | 'published' | 'draft' | 'featured'>('all');
  const [postCategoryFilter, setPostCategoryFilter] = useState('all');

  // Quick draft
  const [quickTitle, setQuickTitle] = useState('');
  const [quickBody, setQuickBody] = useState('');

  // Media / Category / User forms
  const [mediaSearch, setMediaSearch] = useState('');
  const [mediaPickerTarget, setMediaPickerTarget] = useState<null | 'cover' | 'gallery'>(null);
  const [uploading, setUploading] = useState(false);
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userRole, setUserRole] = useState('Publishing User — PR & Media Desk');
  const [userPass, setUserPass] = useState('');

  const bodyRef = useRef<HTMLTextAreaElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const libraryInputRef = useRef<HTMLInputElement | null>(null);

  const makeBlankDraft = (): EditorDraft => ({
    id: null,
    origSlug: null,
    title: '',
    slug: '',
    category: 'Press Release',
    author: cmsSession.name || 'FUATech PR & Media',
    dateIso: new Date().toISOString().slice(0, 10),
    status: 'published',
    featured: false,
    excerpt: '',
    bodyText: '',
    image: '/fuatech-news-release-banner.jpg',
    gallery: [],
    tagsText: 'FUATech, Obio Akpa',
    seoTitle: '',
    seoDescription: '',
    robots: 'index, follow',
  });

  const [draft, setDraft] = useState<EditorDraft>(makeBlankDraft);
  const [editorPreview, setEditorPreview] = useState(false);

  const notify = (text: string, kind: 'ok' | 'err' = 'ok') => {
    setToast({ kind, text });
    window.setTimeout(() => setToast((curr) => (curr?.text === text ? null : curr)), 4500);
  };

  // Ping /api/cms.php on mount
  const refreshFromServer = async () => {
    setSyncState((s) => ({ ...s, checking: true }));
    try {
      const ping = await fetch('/api/cms.php?ping=1', { cache: 'no-store' });
      const contentType = ping.headers.get('content-type') || '';
      if (ping.ok && contentType.includes('application/json')) {
        const pj = await ping.json();
        if (pj?.ok) {
          setSyncState({ connected: true, checking: false, saving: false });
          const res = await fetch('/api/cms.php', { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data?.posts) && data.posts.length > 0) setCmsPosts(data.posts);
            if (Array.isArray(data?.categories) && data.categories.length > 0) setCmsCategories(data.categories);
            if (Array.isArray(data?.media) && data.media.length > 0) setCmsMedia(data.media);
            if (Array.isArray(data?.users)) setCmsUsers(data.users);
            if (data?.announcement && typeof data.announcement === 'object' && typeof data.announcement.text === 'string') {
              updateAnnouncement(data.announcement);
            }
          }
          return;
        }
      }
    } catch {
      // Running in local Vite preview without PHP runtime
    }
    setSyncState({ connected: false, checking: false, saving: false });
  };

  useEffect(() => {
    void refreshFromServer();
  }, []);

  const persistStore = async (patch: {
    posts?: ExtendedArticle[];
    categories?: CmsCategory[];
    media?: CmsMediaItem[];
    users?: CmsUserRecord[];
    announcement?: SiteAnnouncement;
  }): Promise<{ ok: boolean; message: string }> => {
    const nextPosts = patch.posts ?? cmsPosts;
    const nextCats = patch.categories ?? cmsCategories;
    const nextMedia = patch.media ?? cmsMedia;
    const nextUsers = patch.users ?? cmsUsers;
    const nextAnnouncement = patch.announcement ?? announcement;

    if (patch.posts) setCmsPosts(nextPosts);
    if (patch.categories) {
      setCmsCategories(nextCats);
      try { localStorage.setItem('fuatech_cms_categories_v2', JSON.stringify(nextCats)); } catch {}
    }
    if (patch.media) {
      setCmsMedia(nextMedia);
      try { localStorage.setItem('fuatech_cms_media_v2', JSON.stringify(nextMedia)); } catch {}
    }
    if (patch.users) {
      setCmsUsers(nextUsers);
      try { localStorage.setItem('fuatech_cms_users_v2', JSON.stringify(nextUsers)); } catch {}
    }

    if (syncState.connected) {
      setSyncState((s) => ({ ...s, saving: true }));
      try {
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-FUATECH-CMS-User': cmsSession.email,
            'X-FUATECH-CMS-Key': cmsSession.passcode,
          },
          body: JSON.stringify({
            posts: nextPosts,
            categories: nextCats,
            media: nextMedia,
            users: nextUsers,
            announcement: nextAnnouncement,
          }),
        });
        const json = await res.json();
        // Mirror publish to Main website /api/cms.php so Main sitemap.xml & news-seo.php stay synced too
        if (res.ok && json?.ok && IS_PORTAL_APP) {
          fetch(`${MAIN_SITE_ORIGIN}/api/cms.php`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-FUATECH-CMS-User': cmsSession.email,
              'X-FUATECH-CMS-Key': cmsSession.passcode,
            },
            body: JSON.stringify({
              posts: nextPosts,
              categories: nextCats,
              media: nextMedia,
              users: nextUsers,
              announcement: nextAnnouncement,
            }),
          }).catch(() => {
            // Non-blocking mirror sync
          });
        }
        setSyncState((s) => ({ ...s, saving: false }));
        if (res.ok && json?.ok) {
          return { ok: true, message: 'Synced to live cPanel server & sitemap.xml.' };
        }
        return { ok: false, message: json?.error || 'Live sync failed.' };
      } catch {
        setSyncState((s) => ({ ...s, saving: false }));
      }
    }
    return { ok: true, message: 'Saved to local workspace (ready for live cPanel PHP sync).' };
  };

  const publishedCount = useMemo(
    () => cmsPosts.filter((p) => (p.status || 'published') === 'published').length,
    [cmsPosts]
  );
  const draftCount = useMemo(() => cmsPosts.filter((p) => p.status === 'draft').length, [cmsPosts]);

  const filteredPosts = useMemo(() => {
    const q = postSearch.trim().toLowerCase();
    return cmsPosts.filter((p) => {
      if (postStatusFilter === 'published' && (p.status || 'published') !== 'published') return false;
      if (postStatusFilter === 'draft' && p.status !== 'draft') return false;
      if (postStatusFilter === 'featured' && !p.featured) return false;
      if (postCategoryFilter !== 'all' && p.category !== postCategoryFilter) return false;
      if (q && !`${p.title} ${p.excerpt} ${p.author} ${p.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [cmsPosts, postSearch, postStatusFilter, postCategoryFilter]);

  const filteredMedia = useMemo(() => {
    const q = mediaSearch.trim().toLowerCase();
    if (!q) return cmsMedia;
    return cmsMedia.filter((m) => `${m.name} ${m.url}`.toLowerCase().includes(q));
  }, [cmsMedia, mediaSearch]);

  const openNewPost = () => {
    setDraft(makeBlankDraft());
    setEditorPreview(false);
    setTab('editor');
  };

  const openEditPost = (post: ExtendedArticle) => {
    setDraft({
      id: post.id || post.slug,
      origSlug: post.slug,
      title: post.title,
      slug: post.slug,
      category: post.category || 'News',
      author: post.author || cmsSession.name,
      dateIso: post.dateIso || new Date().toISOString().slice(0, 10),
      status: post.status || 'published',
      featured: Boolean(post.featured),
      excerpt: post.excerpt || '',
      bodyText: Array.isArray(post.body) ? post.body.join('\n\n') : '',
      image: post.image || '/fuatech-news-release-banner.jpg',
      gallery: Array.isArray(post.gallery) ? post.gallery : [],
      tagsText: Array.isArray(post.tags) ? post.tags.join(', ') : '',
      seoTitle: post.seoTitle || '',
      seoDescription: post.seoDescription || '',
      robots: post.robots || 'index, follow',
    });
    setEditorPreview(false);
    setTab('editor');
  };

  const insertFormatting = (before: string, after = '') => {
    const el = bodyRef.current;
    if (!el) {
      setDraft((d) => ({ ...d, bodyText: d.bodyText + before + after }));
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = draft.bodyText.slice(start, end) || 'Text';
    const next = draft.bodyText.slice(0, start) + before + selected + after + draft.bodyText.slice(end);
    setDraft((d) => ({ ...d, bodyText: next }));
  };

  const handleSavePost = async (overrideStatus?: 'published' | 'draft') => {
    const title = draft.title.trim();
    if (!title) {
      notify('Please enter an article headline before saving.', 'err');
      return;
    }
    const finalStatus = overrideStatus || draft.status;
    const finalSlug = slugify(draft.slug || title) || `post-${Date.now()}`;
    const paragraphs = draft.bodyText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    const finalExcerpt = draft.excerpt.trim() || paragraphs[0]?.slice(0, 220) || title;
    const tags = draft.tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const record: ExtendedArticle = {
      id: draft.id || `post-${Date.now()}`,
      slug: finalSlug,
      title,
      category: draft.category,
      date: formatDateDisplay(draft.dateIso),
      dateIso: draft.dateIso,
      updatedAt: new Date().toISOString(),
      author: draft.author.trim() || cmsSession.name,
      excerpt: finalExcerpt,
      body: paragraphs.length > 0 ? paragraphs : [finalExcerpt],
      image: draft.image.trim() || '/fuatech-news-release-banner.jpg',
      gallery: draft.gallery,
      views: 1,
      featured: draft.featured,
      status: finalStatus,
      tags,
      seoTitle: draft.seoTitle.trim() || title,
      seoDescription: draft.seoDescription.trim() || finalExcerpt,
      robots: draft.robots || 'index, follow',
    };

    const exists = cmsPosts.some((p) => p.id === record.id || p.slug === draft.origSlug);
    const nextPosts = exists
      ? cmsPosts.map((p) => (p.id === record.id || p.slug === draft.origSlug ? record : p))
      : [record, ...cmsPosts];

    // Also reflect in InstitutionContext for immediate Newsroom visibility
    if (finalStatus === 'published') {
      if (draft.origSlug && articles.some((a) => a.slug === draft.origSlug)) {
        updateArticle(draft.origSlug, record);
      } else if (!articles.some((a) => a.slug === record.slug)) {
        addArticle(record);
      }
    }

    const res = await persistStore({ posts: nextPosts });
    if (res.ok) {
      setDraft((d) => ({ ...d, id: record.id || null, origSlug: record.slug, slug: record.slug, status: finalStatus }));
      notify(
        finalStatus === 'published'
          ? `Published "${record.title}" — ${res.message}`
          : `Saved draft "${record.title}" — ${res.message}`
      );
    } else {
      notify(res.message, 'err');
    }
  };

  const handleQuickDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    const slug = slugify(quickTitle) || `draft-${Date.now()}`;
    const today = new Date().toISOString().slice(0, 10);
    const created: ExtendedArticle = {
      id: `post-${Date.now()}`,
      slug,
      title: quickTitle.trim(),
      category: 'Official Circular',
      date: formatDateDisplay(today),
      dateIso: today,
      updatedAt: new Date().toISOString(),
      author: cmsSession.name,
      excerpt: quickBody.trim() || quickTitle.trim(),
      body: quickBody.trim() ? quickBody.trim().split(/\n{2,}/) : [quickTitle.trim()],
      image: '/fuatech-news-release-banner.jpg',
      views: 0,
      status: 'draft',
    };
    const res = await persistStore({ posts: [created, ...cmsPosts] });
    if (res.ok) {
      setQuickTitle('');
      setQuickBody('');
      notify(`Quick draft saved: "${created.title}"`);
    }
  };

  const handleTogglePostStatus = async (post: ExtendedArticle) => {
    const nextStatus: 'published' | 'draft' = (post.status || 'published') === 'published' ? 'draft' : 'published';
    const nextPosts = cmsPosts.map((p) =>
      p.slug === post.slug ? { ...p, status: nextStatus, updatedAt: new Date().toISOString() } : p
    );
    if (nextStatus === 'published' && !articles.some((a) => a.slug === post.slug)) {
      addArticle(post);
    }
    const res = await persistStore({ posts: nextPosts });
    notify(res.ok ? `Moved "${post.title}" to ${nextStatus}.` : res.message, res.ok ? 'ok' : 'err');
  };

  const handleDuplicatePost = async (post: ExtendedArticle) => {
    const copy: ExtendedArticle = {
      ...post,
      id: `post-${Date.now()}`,
      title: `${post.title} (Copy)`,
      slug: `${post.slug}-copy-${Date.now().toString().slice(-4)}`,
      status: 'draft',
      updatedAt: new Date().toISOString(),
    };
    const res = await persistStore({ posts: [copy, ...cmsPosts] });
    notify(res.ok ? `Duplicated as draft: "${copy.title}"` : res.message, res.ok ? 'ok' : 'err');
  };

  const handleDeletePost = async (post: ExtendedArticle) => {
    if (!window.confirm(`Delete "${post.title}"? This removes it from the Newsroom.`)) return;
    const nextPosts = cmsPosts.filter((p) => p.slug !== post.slug);
    deleteArticle(post.slug);
    const res = await persistStore({ posts: nextPosts });
    notify(res.ok ? `Deleted "${post.title}".` : res.message, res.ok ? 'ok' : 'err');
  };

  const uploadSingleImage = async (file: File): Promise<CmsMediaItem | null> => {
    // Try PHP /api/upload.php first
    if (syncState.connected) {
      try {
        const fd = new FormData();
        fd.append('file', file);
        const res = await fetch('/api/upload.php', {
          method: 'POST',
          headers: {
            'X-FUATECH-CMS-User': cmsSession.email,
            'X-FUATECH-CMS-Key': cmsSession.passcode,
          },
          body: fd,
        });
        const json = await res.json();
        if (res.ok && json?.ok && json?.url) {
          return {
            id: json.id || `media-${Date.now()}`,
            name: file.name,
            url: json.url,
            filename: json.filename,
            uploadedAt: new Date().toISOString().slice(0, 10),
          };
        }
      } catch {
        // Fallback to local data URL preview
      }
    }
    return await new Promise<CmsMediaItem | null>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve({
            id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: file.name,
            url: reader.result,
            uploadedAt: new Date().toISOString().slice(0, 10),
          });
        } else {
          resolve(null);
        }
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  };

  const handleFilesUpload = async (files: FileList | null, target: 'library' | 'cover' | 'gallery') => {
    if (!files || files.length === 0) return;
    setUploading(true);
    const uploaded: CmsMediaItem[] = [];
    for (const file of Array.from(files)) {
      const item = await uploadSingleImage(file);
      if (item) uploaded.push(item);
    }
    setUploading(false);
    if (uploaded.length > 0) {
      const nextMedia = [...uploaded, ...cmsMedia];
      await persistStore({ media: nextMedia });
      if (target === 'cover') {
        setDraft((d) => ({ ...d, image: uploaded[0].url }));
      } else if (target === 'gallery') {
        setDraft((d) => ({ ...d, gallery: [...d.gallery, ...uploaded.map((u) => u.url)] }));
      }
      notify(`Uploaded ${uploaded.length} image${uploaded.length > 1 ? 's' : ''} to FUATech Media Library.`);
    }
  };

  const handleDeleteMedia = async (item: CmsMediaItem) => {
    const nextMedia = cmsMedia.filter((m) => m.id !== item.id);
    await persistStore({ media: nextMedia });
    notify(`Removed "${item.name}" from Media Library.`);
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = catName.trim();
    if (!name) return;
    if (cmsCategories.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
      notify('Category already exists.', 'err');
      return;
    }
    const created: CmsCategory = {
      id: `cat-${Date.now()}`,
      name,
      slug: slugify(name),
      description: catDesc.trim() || undefined,
    };
    await persistStore({ categories: [...cmsCategories, created] });
    setCatName('');
    setCatDesc('');
    notify(`Category "${created.name}" created.`);
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim() || !userPass.trim()) {
      notify('Enter display name, email, and passcode.', 'err');
      return;
    }
    const created: CmsUserRecord = {
      id: `user-${Date.now()}`,
      name: userName.trim(),
      email: userEmail.trim().toLowerCase(),
      role: userRole.trim() || 'Publishing User',
      status: 'Active',
      passcode: userPass.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    await persistStore({ users: [...cmsUsers, created] });
    setUserName('');
    setUserEmail('');
    setUserPass('');
    notify(`Publishing user "${created.name}" created and synced.`);
  };

  const handleSaveNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedText = noticeText.trim();
    if (!cleanedText) {
      notify('Alert/Notice text is required.', 'err');
      return;
    }
    const cleanedUrl = noticeHasLink ? noticeLinkUrl.trim() : '';
    const nextNotice: SiteAnnouncement = {
      enabled: noticeEnabled,
      text: cleanedText,
      hasLink: noticeHasLink && cleanedUrl.length > 0,
      linkUrl: cleanedUrl,
      linkLabel: '',
      updatedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    updateAnnouncement(nextNotice);
    const synced = await persistStore({ announcement: nextNotice });
    notify(`Alert/Notice Bar updated. ${synced.message}`, synced.ok ? 'ok' : 'err');
  };

  const handleResetNotice = async () => {
    resetAnnouncement();
    const defaultNotice: SiteAnnouncement = {
      enabled: true,
      text: 'Vacancies: Advertisement for Academic & Non-Teaching Staff Recruitment at FUATech',
      hasLink: true,
      linkUrl: '/career',
      linkLabel: '',
      updatedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    const synced = await persistStore({ announcement: defaultNotice });
    notify(`Alert/Notice Bar reset to default. ${synced.message}`, synced.ok ? 'ok' : 'err');
  };

  const navItems: { id: StudioTab; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'notice', label: 'Alert / Notice Bar', icon: <Megaphone className="w-4 h-4" /> },
    { id: 'recruitment', label: 'Recruitment HR', icon: <Briefcase className="w-4 h-4" />, count: recruitmentApps.length || undefined },
    { id: 'posts', label: 'All Posts', icon: <FileText className="w-4 h-4" />, count: cmsPosts.length },
    { id: 'editor', label: draft.id ? 'Edit Post' : 'Add New Post', icon: <FilePlus2 className="w-4 h-4" /> },
    { id: 'media', label: 'Media Library', icon: <Images className="w-4 h-4" />, count: cmsMedia.length },
    { id: 'categories', label: 'Categories', icon: <FolderOpen className="w-4 h-4" />, count: cmsCategories.length },
    { id: 'users', label: 'Publishing Users', icon: <Users className="w-4 h-4" />, count: cmsUsers.length + 5 },
  ];

  return (
    <div className="min-h-[82vh] fua-glass-stage overflow-x-clip">
      {/* Top Admin Bar */}
      <div className="bg-[#00361e] text-white border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img src="/fuatech-logo.png" alt="FUATech" className="w-8 h-8 rounded-full bg-white p-0.5 object-contain shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-bold tracking-wider uppercase text-[#e8b84b]">
                FUATech Editorial Publishing Studio
              </div>
              <div className="text-xs text-emerald-100/90 truncate">
                Signed in as <strong className="text-white">{cmsSession.name}</strong> ({cmsSession.email}) ·{' '}
                <span className="text-[#e8b84b]">{cmsSession.role}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
                syncState.connected
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                  : 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
              }`}
            >
              {syncState.connected ? <Cloud className="w-3.5 h-3.5" /> : <CloudOff className="w-3.5 h-3.5" />}
              {syncState.saving ? 'Syncing...' : syncState.connected ? 'Live PHP cPanel Sync' : 'Local Preview Mode'}
            </span>

            <button
              type="button"
              onClick={() => void refreshFromServer()}
              className="min-h-[36px] px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncState.checking ? 'animate-spin' : ''}`} /> Sync
            </button>

            <button
              type="button"
              onClick={openNewPost}
              className="min-h-[36px] px-3.5 rounded-lg bg-[#C8962A] text-[#062516] hover:bg-[#e8b84b] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> New Post
            </button>

            <Link
              to="/media"
              className="min-h-[36px] px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Visit Newsroom
            </Link>

            <button
              type="button"
              onClick={onLogout}
              className="min-h-[36px] px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-[#e8b84b]" /> Lock CMS
            </button>
          </div>
        </div>
      </div>

      {/* Main Two-Pane WordPress Shell */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-3 min-w-0 bg-[#004d2b] text-white rounded-2xl p-3 shadow-lg lg:sticky lg:top-28">
          <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-emerald-200/75">
            Publishing Menu
          </div>
          <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
            {navItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => (item.id === 'editor' && !draft.id ? openNewPost() : setTab(item.id))}
                  className={`w-full min-h-[42px] px-2.5 sm:px-3 rounded-xl text-left text-xs sm:text-sm font-semibold flex items-center justify-between gap-1.5 transition cursor-pointer ${
                    active ? 'bg-[#006B3C] text-white shadow ring-1 ring-[#e8b84b]/50' : 'text-emerald-100 hover:bg-white/10'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <span className={`shrink-0 ${active ? 'text-[#e8b84b]' : 'text-emerald-200'}`}>{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.count === 'number' && (
                    <span className="shrink-0 text-[10px] px-1.5 py-0.5 rounded-full bg-white/15 text-emerald-100">{item.count}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-white/10 px-3 pb-2 text-xs text-emerald-100/80 space-y-1">
            <div className="font-semibold text-[#e8b84b]">SEO &amp; Sitemap Engine</div>
            <p className="leading-relaxed">
              Published stories sync via <code className="text-white">/api/cms.php</code> and auto-update <code className="text-white">/sitemap.xml</code>.
            </p>
          </div>
        </aside>

        {/* Right Workspace Content */}
        <div className="lg:col-span-9 space-y-6 min-w-0">
          {toast && (
            <div
              className={`rounded-xl px-4 py-3 text-sm font-semibold flex items-center justify-between gap-3 border ${
                toast.kind === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-300 text-amber-900'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {toast.text}
              </span>
              <button type="button" onClick={() => setToast(null)} className="cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* 1B. ALERT / NOTICE BAR MANAGER */}
          {tab === 'notice' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
                    Site Alert / Notice Bar
                  </h1>
                  <p className="text-sm text-[#47594e]">
                    Manage the green header notice bar shown directly beneath the primary navigation line across the FUATech website.
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#e8f5ee] text-[#004d2b] border border-[#c5d9cd]">
                  Last updated: {announcement.updatedAt}
                </span>
              </div>

              {/* Live Preview */}
              <div className="fua-glass-card p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#47594e]">
                  Live Header Bar Preview (Hover text to preview gold highlight)
                </div>
                {noticeEnabled ? (
                  <div className="rounded-xl overflow-hidden border border-[#004d2b]/30 bg-[#006B3C] text-white px-4 py-2.5 text-xs sm:text-sm flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#e8b84b] shrink-0">Alert/Notice:</span>
                    {noticeHasLink && noticeLinkUrl.trim() ? (
                      <span className="text-white no-underline hover:text-[#e8b84b] transition-colors font-medium cursor-pointer">
                        {noticeText.trim() || 'Vacancies: FUATech Advertises for recruitment'}
                      </span>
                    ) : (
                      <span className="text-white no-underline hover:text-[#e8b84b] transition-colors font-medium cursor-default">
                        {noticeText.trim() || 'Vacancies: FUATech Advertises for recruitment'}
                      </span>
                    )}
                    {noticeHasLink && noticeLinkUrl.trim() && (
                      <span className="ml-auto text-[11px] text-emerald-100/80 font-mono truncate max-w-[260px]">
                        → {noticeLinkUrl.trim()}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-[#c5d9cd] bg-[#f4f7f5] px-4 py-3 text-xs text-[#47594e]">
                    Alert/Notice bar is currently hidden. Toggle it on below to publish it site-wide.
                  </div>
                )}
              </div>

              <form onSubmit={handleSaveNotice} className="fua-glass-card p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#d3e0d7]">
                  <div>
                    <div className="text-sm font-bold text-[#004d2b]">Display Alert/Notice Bar</div>
                    <div className="text-xs text-[#47594e]">Show this bar immediately below the main navigation menu.</div>
                  </div>
                  <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-semibold text-[#004d2b]">
                    <input
                      type="checkbox"
                      checked={noticeEnabled}
                      onChange={(e) => setNoticeEnabled(e.target.checked)}
                      className="w-4 h-4 accent-[#006B3C]"
                    />
                    <span>{noticeEnabled ? 'Active' : 'Hidden'}</span>
                  </label>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#004d2b] block">Alert/Notice Text *</label>
                  <input
                    required
                    type="text"
                    value={noticeText}
                    onChange={(e) => setNoticeText(e.target.value)}
                    placeholder="Vacancies: FUATech Advertises for recruitment"
                    className="w-full min-h-[46px] px-4 rounded-xl bg-white border border-[#c5d9cd] text-sm text-[#102419]"
                  />
                  <p className="text-xs text-[#47594e]">
                    Displayed right after <strong>Alert/Notice:</strong> on the green bar. Never underlined at rest; turns gold on mouseover.
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#d3e0d7]">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-bold text-[#004d2b]">
                    <input
                      type="checkbox"
                      checked={noticeHasLink}
                      onChange={(e) => setNoticeHasLink(e.target.checked)}
                      className="w-4 h-4 accent-[#006B3C]"
                    />
                    <Link2 className="w-4 h-4 text-[#006B3C]" />
                    <span>Attach Hyperlink (Optional)</span>
                  </label>

                  {noticeHasLink && (
                    <div className="grid sm:grid-cols-2 gap-4 pl-0 sm:pl-6">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#004d2b] block">Target URL or Internal Route</label>
                        <input
                          type="text"
                          value={noticeLinkUrl}
                          onChange={(e) => setNoticeLinkUrl(e.target.value)}
                          placeholder="/media or https://fuatech.edu.ng/..."
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#004d2b] block">Or Link to a Published CMS Post</label>
                        <select
                          value=""
                          onChange={(e) => {
                            if (e.target.value) setNoticeLinkUrl(e.target.value);
                          }}
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                        >
                          <option value="">Select a CMS article...</option>
                          {cmsPosts
                            .filter((p) => (p.status || 'published') === 'published')
                            .map((p) => (
                              <option key={p.slug} value={`/news/${p.slug}`}>
                                {p.title}
                              </option>
                            ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Megaphone className="w-4 h-4 text-[#e8b84b]" />
                    Save &amp; Publish Alert/Notice
                  </button>
                  <button
                    type="button"
                    onClick={handleResetNotice}
                    className="min-h-[44px] px-4 rounded-xl bg-white border border-[#c5d9cd] hover:bg-[#f4f7f5] text-[#004d2b] text-sm font-semibold cursor-pointer"
                  >
                    Reset to Default
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 1C. RECRUITMENT HR APPLICATIONS MANAGER */}
          {tab === 'recruitment' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
                    Recruitment Applications Desk
                  </h1>
                  <p className="text-sm text-[#47594e]">
                    Review submitted Academic, Library, and Non-Teaching staff applications, download uploaded documents, and export A&amp;PC shortlisting sheets.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="/recruitment-admin"
                    className="min-h-[42px] px-4 rounded-xl bg-[#C8962A] hover:bg-[#b58420] text-[#062516] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    Open Full ATS Command Center
                  </a>
                  <button
                    type="button"
                    onClick={() => void loadRecruitmentApps()}
                    className="min-h-[42px] px-4 rounded-xl bg-white border border-[#c5d9cd] hover:bg-[#f4f7f5] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${recruitmentLoading ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={handleExportRecruitmentCsv}
                    disabled={filteredRecruitmentApps.length === 0}
                    className="min-h-[42px] px-4 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5 text-[#e8b84b]" />
                    Export CSV ({filteredRecruitmentApps.length})
                  </button>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="fua-glass-card p-4 grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6 relative">
                  <Search className="w-4 h-4 text-[#47594e] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={recruitmentSearch}
                    onChange={(e) => setRecruitmentSearch(e.target.value)}
                    placeholder="Search by Ref ID, applicant name, position, or department..."
                    className="w-full min-h-[42px] pl-9 pr-3 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                  />
                </div>
                <div className="sm:col-span-3">
                  <select
                    value={recruitmentCatFilter}
                    onChange={(e) => setRecruitmentCatFilter(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                  >
                    <option value="ALL">All Cadres</option>
                    <option value="Academic Staff">Academic Staff</option>
                    <option value="Library Staff">Library Staff</option>
                    <option value="Non-Teaching Staff">Non-Teaching Staff</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <select
                    value={recruitmentStatusFilter}
                    onChange={(e) => setRecruitmentStatusFilter(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                  >
                    <option value="ALL">All Statuses</option>
                    <option value="Received">Received</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Interview Invited">Interview Invited</option>
                    <option value="Not Shortlisted">Not Shortlisted</option>
                  </select>
                </div>
              </div>

              {filteredRecruitmentApps.length === 0 ? (
                <div className="fua-glass-card p-8 text-center text-sm text-[#47594e]">
                  {recruitmentLoading ? 'Loading recruitment applications...' : 'No recruitment applications match your current filter.'}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredRecruitmentApps.map((app) => {
                    const expanded = expandedAppRef === app.refId;
                    return (
                      <div key={app.refId} className="fua-glass-card p-4 sm:p-5 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#e8f5ee] text-[#004d2b]">
                                {app.refId}
                              </span>
                              <span className="text-xs font-semibold text-[#47594e]">{app.category}</span>
                            </div>
                            <h3 className="font-editorial text-lg font-bold text-[#004d2b] mt-1">
                              {app.fullName} — <span className="text-[#006B3C]">{app.position}</span> ({app.scale})
                            </h3>
                            <div className="text-xs text-[#47594e] mt-0.5 break-all">
                              {app.email} · {app.phone}
                              {app.department ? ` · Dept. of ${app.department}` : ''}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <select
                              value={app.status}
                              onChange={(e) => void handleUpdateRecruitmentStatus(app.refId, e.target.value)}
                              className="min-h-[38px] px-3 rounded-lg bg-white border border-[#c5d9cd] text-xs font-bold text-[#004d2b]"
                            >
                              <option value="Received">Received</option>
                              <option value="Under Review">Under Review</option>
                              <option value="Shortlisted">Shortlisted</option>
                              <option value="Interview Invited">Interview Invited</option>
                              <option value="Not Shortlisted">Not Shortlisted</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => setExpandedAppRef(expanded ? null : app.refId)}
                              className="min-h-[38px] px-3 rounded-lg bg-[#004d2b] text-white text-xs font-semibold cursor-pointer"
                            >
                              {expanded ? 'Hide Details' : 'Inspect & Files'}
                            </button>
                          </div>
                        </div>

                        {expanded && (
                          <div className="pt-4 border-t border-[#d3e0d7] space-y-4 text-xs sm:text-sm">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="p-3 rounded-xl bg-white border border-[#e5ece7]">
                                <span className="text-[11px] text-[#47594e] block">Qualification &amp; Class</span>
                                <strong className="text-[#004d2b]">
                                  {app.highestQualification || '—'} {app.gradeClass ? `(${app.gradeClass})` : ''}
                                </strong>
                              </div>
                              <div className="p-3 rounded-xl bg-white border border-[#e5ece7]">
                                <span className="text-[11px] text-[#47594e] block">Experience &amp; Origin</span>
                                <strong className="text-[#004d2b]">
                                  {app.yearsExperience || '0'} yr(s) · {app.stateOfOrigin || '—'}
                                  {app.lga ? ` (${app.lga})` : ''}
                                </strong>
                              </div>
                              <div className="p-3 rounded-xl bg-white border border-[#e5ece7]">
                                <span className="text-[11px] text-[#47594e] block">Professional Registration</span>
                                <strong className="text-[#004d2b]">{app.professionalBody || 'None specified'}</strong>
                              </div>
                            </div>

                            {Array.isArray(app.referees) && app.referees.length > 0 && (
                              <div className="space-y-1.5">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#47594e]">
                                  Three (3) Referees
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                  {app.referees.map((rf, i) => (
                                    <div key={i} className="p-3 rounded-xl bg-white border border-[#e5ece7] text-xs space-y-0.5">
                                      <div className="font-bold text-[#004d2b]">{rf.name}</div>
                                      <div className="text-[#47594e]">{rf.titleOrg}</div>
                                      <div className="text-[#006B3C] break-all">{rf.email}</div>
                                      <div className="text-[#47594e]">{rf.phone}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="space-y-2">
                              <div className="text-xs font-bold uppercase tracking-wider text-[#47594e]">
                                Uploaded Documents (Protected Vault)
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {app.documents?.applicationLetter && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void handleDownloadRecruitmentFile(
                                        app.refId,
                                        app.documents!.applicationLetter!.storedName,
                                        app.documents!.applicationLetter!.originalName
                                      )
                                    }
                                    className="min-h-[38px] px-3.5 rounded-lg bg-[#e8f5ee] hover:bg-[#d4ebde] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                    Application Letter
                                  </button>
                                )}
                                {app.documents?.cv && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void handleDownloadRecruitmentFile(
                                        app.refId,
                                        app.documents!.cv!.storedName,
                                        app.documents!.cv!.originalName
                                      )
                                    }
                                    className="min-h-[38px] px-3.5 rounded-lg bg-[#e8f5ee] hover:bg-[#d4ebde] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                    Curriculum Vitae (CV)
                                  </button>
                                )}
                                {app.documents?.supportingDocs && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void handleDownloadRecruitmentFile(
                                        app.refId,
                                        app.documents!.supportingDocs!.storedName,
                                        app.documents!.supportingDocs!.originalName
                                      )
                                    }
                                    className="min-h-[38px] px-3.5 rounded-lg bg-[#faf6ea] hover:bg-[#f2e8cc] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                    Supporting Credentials
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 1. DASHBOARD */}
          {tab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
                    Editorial Dashboard
                  </h1>
                  <p className="text-sm text-[#47594e]">
                    Manage FUATech Newsroom dispatches, photo galleries, categories, SEO metadata, and publishing officers.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewPost}
                  className="min-h-[44px] px-5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <FilePlus2 className="w-4 h-4 text-[#e8b84b]" /> Write New Article
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Published Posts', value: publishedCount, sub: 'Live on Newsroom', onClick: () => setTab('posts') },
                  { label: 'Saved Drafts', value: draftCount, sub: 'Pending review', onClick: () => { setPostStatusFilter('draft'); setTab('posts'); } },
                  { label: 'Media Assets', value: cmsMedia.length, sub: '/uploads/cms/', onClick: () => setTab('media') },
                  { label: 'Categories', value: cmsCategories.length, sub: 'Newsroom taxonomy', onClick: () => setTab('categories') },
                ].map((k) => (
                  <button
                    key={k.label}
                    type="button"
                    onClick={k.onClick}
                    className="fua-glass-card p-5 text-left transition cursor-pointer min-w-0"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#47594e]">{k.label}</div>
                    <div className="font-editorial text-3xl font-bold text-[#004d2b] mt-1">{k.value}</div>
                    <div className="text-xs text-[#006B3C] font-medium mt-1">{k.sub}</div>
                  </button>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <form onSubmit={handleQuickDraft} className="lg:col-span-5 min-w-0 fua-glass-card p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-editorial text-xl font-semibold text-[#004d2b] flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#006B3C]" /> Quick Draft
                    </h2>
                    <span className="text-xs text-[#47594e]">Saves as Draft</span>
                  </div>
                  <input
                    value={quickTitle}
                    onChange={(e) => setQuickTitle(e.target.value)}
                    placeholder="Headline or Senate circular title..."
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                  />
                  <textarea
                    rows={4}
                    value={quickBody}
                    onChange={(e) => setQuickBody(e.target.value)}
                    placeholder="Jot down key points for the press release or circular..."
                    className="w-full p-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                  />
                  <button
                    type="submit"
                    className="min-h-[42px] px-5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-semibold cursor-pointer"
                  >
                    Save Quick Draft
                  </button>
                </form>

                <div className="lg:col-span-7 min-w-0 fua-glass-card p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-editorial text-xl font-semibold text-[#004d2b]">Recent Dispatches</h2>
                    <button
                      type="button"
                      onClick={() => setTab('posts')}
                      className="text-xs font-semibold text-[#006B3C] hover:underline cursor-pointer"
                    >
                      View All Posts →
                    </button>
                  </div>
                  <div className="divide-y divide-[#d3e0d7]">
                    {cmsPosts.slice(0, 5).map((p) => (
                      <div key={p.slug} className="py-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={p.image} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0 border border-[#c5d9cd]" />
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#004d2b] truncate">{p.title}</div>
                            <div className="text-xs text-[#47594e]">
                              {p.category} · {p.date} ·{' '}
                              <span className={(p.status || 'published') === 'published' ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'}>
                                {(p.status || 'published').toUpperCase()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => openEditPost(p)}
                          className="shrink-0 min-h-[34px] px-3 rounded-lg bg-[#e8f5ee] hover:bg-[#004d2b] hover:text-white text-[#004d2b] text-xs font-semibold cursor-pointer"
                        >
                          Edit
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. ALL POSTS */}
          {tab === 'posts' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">All Posts</h1>
                <button
                  type="button"
                  onClick={openNewPost}
                  className="min-h-[42px] px-5 rounded-xl bg-[#004d2b] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#e8b84b]" /> Add New Post
                </button>
              </div>

              <div className="fua-glass-card p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['all', 'published', 'draft', 'featured'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setPostStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                        postStatusFilter === st
                          ? 'bg-[#004d2b] text-white'
                          : 'bg-white text-[#004d2b] border border-[#c5d9cd]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2 flex-1 justify-end min-w-0">
                  <select
                    value={postCategoryFilter}
                    onChange={(e) => setPostCategoryFilter(e.target.value)}
                    className="min-h-[38px] px-3 rounded-lg bg-white border border-[#c5d9cd] text-xs font-medium text-[#004d2b]"
                  >
                    <option value="all">All Categories</option>
                    {cmsCategories.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                  <div className="relative min-w-[180px] flex-1 sm:flex-initial">
                    <Search className="w-3.5 h-3.5 text-[#47594e] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={postSearch}
                      onChange={(e) => setPostSearch(e.target.value)}
                      placeholder="Search posts..."
                      className="w-full min-h-[38px] pl-8 pr-3 rounded-lg bg-white border border-[#c5d9cd] text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="fua-glass-card overflow-hidden">
                <div className="divide-y divide-[#d3e0d7]">
                  {filteredPosts.length === 0 && (
                    <div className="p-10 text-center text-sm text-[#47594e]">No posts match your current filter.</div>
                  )}
                  {filteredPosts.map((p) => {
                    const isPub = (p.status || 'published') === 'published';
                    return (
                      <div key={p.slug} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/60">
                        <div className="flex items-start gap-4 min-w-0">
                          <img src={p.image} alt="" className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#c5d9cd]" />
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEditPost(p)}
                                className="text-left font-semibold text-[#004d2b] hover:text-[#006B3C] cursor-pointer"
                              >
                                {p.title}
                              </button>
                              {p.featured && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> Featured
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-[#47594e] flex flex-wrap items-center gap-x-3 gap-y-1">
                              <span className={`px-2 py-0.5 rounded-full font-semibold ${isPub ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'}`}>
                                {isPub ? 'Published' : 'Draft'}
                              </span>
                              <span>{p.category}</span>
                              <span>By {p.author}</span>
                              <span>{p.date}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          <button type="button" onClick={() => openEditPost(p)} className="min-h-[34px] px-3 rounded-lg bg-[#004d2b] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
                            <Edit3 className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button type="button" onClick={() => void handleTogglePostStatus(p)} className="min-h-[34px] px-3 rounded-lg bg-white border border-[#c5d9cd] text-[#004d2b] text-xs font-semibold cursor-pointer">
                            {isPub ? 'Unpublish' : 'Publish'}
                          </button>
                          <button type="button" onClick={() => void handleDuplicatePost(p)} className="min-h-[34px] px-2.5 rounded-lg bg-white border border-[#c5d9cd] text-[#004d2b] text-xs font-semibold cursor-pointer" title="Duplicate as Draft">
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <Link to={`/news/${p.slug}`} className="min-h-[34px] px-2.5 rounded-lg bg-white border border-[#c5d9cd] text-[#004d2b] text-xs font-semibold inline-flex items-center" title="View Live">
                            <Eye className="w-3.5 h-3.5" />
                          </Link>
                          <button type="button" onClick={() => void handleDeletePost(p)} className="min-h-[34px] px-2.5 rounded-lg bg-white border border-red-200 text-red-700 hover:bg-red-50 text-xs font-semibold cursor-pointer" title="Delete Post">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 3. TWO-COLUMN POST EDITOR */}
          {tab === 'editor' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">
                  {draft.id ? 'Edit Post' : 'Add New Post'}
                </h1>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditorPreview((v) => !v)}
                    className="min-h-[40px] px-4 rounded-xl bg-white border border-[#c5d9cd] text-[#004d2b] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" /> {editorPreview ? 'Back to Editor' : 'Preview Article'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSavePost('draft')}
                    className="min-h-[40px] px-4 rounded-xl bg-white border border-[#006B3C] text-[#006B3C] text-xs font-semibold cursor-pointer"
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSavePost('published')}
                    className="min-h-[40px] px-5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Globe className="w-4 h-4 text-[#e8b84b]" /> {draft.id ? 'Update & Sync Live' : 'Publish Live'}
                  </button>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 min-w-0 space-y-5">
                  <div className="fua-glass-card p-5 sm:p-6 space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#47594e] mb-1.5">
                        Article Headline
                      </label>
                      <input
                        value={draft.title}
                        onChange={(e) => {
                          const nextTitle = e.target.value;
                          setDraft((d) => ({ ...d, title: nextTitle, slug: d.id ? d.slug : slugify(nextTitle) }));
                        }}
                        placeholder="Add headline..."
                        className="w-full min-h-[50px] px-4 rounded-xl bg-white border border-[#c5d9cd] font-editorial text-xl font-semibold text-[#004d2b]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#47594e] bg-white/80 px-3.5 py-2 rounded-xl border border-[#d3e0d7]">
                      <span className="font-semibold text-[#004d2b]">Permalink:</span>
                      <span className="break-all">fuatechportal.truststack.ng/news/</span>
                      <input
                        value={draft.slug}
                        onChange={(e) => setDraft((d) => ({ ...d, slug: slugify(e.target.value) }))}
                        placeholder="article-url-slug"
                        className="flex-1 min-w-[120px] bg-transparent font-mono text-[#006B3C] font-semibold focus:outline-none"
                      />
                    </div>

                    {!editorPreview ? (
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-white border border-[#c5d9cd]">
                          {[
                            { label: 'Bold', fn: () => insertFormatting('**', '**') },
                            { label: 'Italic', fn: () => insertFormatting('*', '*') },
                            { label: 'Heading', fn: () => insertFormatting('\n\n## ', '\n\n') },
                            { label: 'Quote', fn: () => insertFormatting('\n\n> ', '\n\n') },
                            { label: 'Bullet', fn: () => insertFormatting('\n- ', '') },
                          ].map((btn) => (
                            <button
                              key={btn.label}
                              type="button"
                              onClick={btn.fn}
                              className="px-2.5 py-1.5 rounded-lg bg-[#e8f5ee] hover:bg-[#004d2b] hover:text-white text-[#004d2b] text-xs font-semibold cursor-pointer"
                            >
                              {btn.label}
                            </button>
                          ))}
                        </div>
                        <textarea
                          ref={bodyRef}
                          rows={12}
                          value={draft.bodyText}
                          onChange={(e) => setDraft((d) => ({ ...d, bodyText: e.target.value }))}
                          placeholder="Write your official FUATech dispatch here. Separate paragraphs with a blank line..."
                          className="w-full p-4 rounded-xl bg-white border border-[#c5d9cd] text-sm leading-relaxed"
                        />
                      </div>
                    ) : (
                      <article className="bg-white rounded-2xl border border-[#c5d9cd] p-6 space-y-4">
                        <img src={draft.image} alt="" className="w-full h-56 object-cover rounded-xl" />
                        <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">
                          {draft.category} · {formatDateDisplay(draft.dateIso)}
                        </div>
                        <h2 className="font-editorial text-2xl font-bold text-[#004d2b]">{draft.title || 'Untitled Dispatch'}</h2>
                        <div className="space-y-3 text-sm text-[#2c3c33] leading-relaxed">
                          {(draft.bodyText || 'No article content yet.').split(/\n{2,}/).map((para, i) => (
                            <p key={i}>{para}</p>
                          ))}
                        </div>
                      </article>
                    )}

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#47594e] mb-1.5">
                        Excerpt / Lead Summary
                      </label>
                      <textarea
                        rows={2}
                        value={draft.excerpt}
                        onChange={(e) => setDraft((d) => ({ ...d, excerpt: e.target.value }))}
                        placeholder="Concise summary for Newsroom cards and social shares..."
                        className="w-full p-3 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                      />
                    </div>
                  </div>

                  {/* SEO & Google SERP Preview */}
                  <div className="fua-glass-card p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-editorial text-lg font-semibold text-[#004d2b]">SEO &amp; Google SERP Preview</h2>
                      <span className="text-xs font-mono text-[#006B3C]">OpenGraph + JSON-LD Ready</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-[#d3e0d7] space-y-1">
                      <div className="text-xs text-[#47594e] truncate">
                        https://fuatechportal.truststack.ng/news/{draft.slug || 'article-slug'}
                      </div>
                      <div className="text-base font-semibold text-[#1a0dab] leading-snug">
                        {draft.seoTitle || draft.title || 'FUATech Official Dispatch Title'} | FUATech Obio Akpa
                      </div>
                      <div className="text-xs text-[#4d5156] leading-relaxed">
                        {draft.seoDescription || draft.excerpt || 'Official university news, admissions bulletin, or Senate circular from FUATech, Obio Akpa.'}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        value={draft.seoTitle}
                        onChange={(e) => setDraft((d) => ({ ...d, seoTitle: e.target.value }))}
                        placeholder="Custom SEO Title (optional)"
                        className="w-full min-h-[40px] px-3 rounded-xl bg-white border border-[#c5d9cd] text-xs"
                      />
                      <input
                        value={draft.tagsText}
                        onChange={(e) => setDraft((d) => ({ ...d, tagsText: e.target.value }))}
                        placeholder="Tags (comma separated)"
                        className="w-full min-h-[40px] px-3 rounded-xl bg-white border border-[#c5d9cd] text-xs"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={draft.seoDescription}
                      onChange={(e) => setDraft((d) => ({ ...d, seoDescription: e.target.value }))}
                      placeholder="Meta description (140–160 characters recommended)..."
                      className="w-full p-3 rounded-xl bg-white border border-[#c5d9cd] text-xs"
                    />
                  </div>
                </div>

                {/* Right Publishing Sidebar (4 cols) */}
                <aside className="lg:col-span-4 min-w-0 space-y-5">
                  <div className="fua-glass-card p-5 space-y-3.5">
                    <h3 className="font-editorial text-lg font-semibold text-[#004d2b]">Publish Settings</h3>
                    <div className="space-y-2.5 text-xs">
                      <label className="block">
                        <span className="font-semibold text-[#004d2b]">Category</span>
                        <select
                          value={draft.category}
                          onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value as NewsArticle['category'] }))}
                          className="mt-1 w-full min-h-[40px] px-3 rounded-xl bg-white border border-[#c5d9cd]"
                        >
                          {cmsCategories.map((c) => (
                            <option key={c.id} value={c.name}>{c.name}</option>
                          ))}
                        </select>
                      </label>
                      <label className="block">
                        <span className="font-semibold text-[#004d2b]">Author / Issuing Office</span>
                        <input
                          value={draft.author}
                          onChange={(e) => setDraft((d) => ({ ...d, author: e.target.value }))}
                          className="mt-1 w-full min-h-[40px] px-3 rounded-xl bg-white border border-[#c5d9cd]"
                        />
                      </label>
                      <label className="block">
                        <span className="font-semibold text-[#004d2b]">Publish Date</span>
                        <input
                          type="date"
                          value={draft.dateIso}
                          onChange={(e) => setDraft((d) => ({ ...d, dateIso: e.target.value }))}
                          className="mt-1 w-full min-h-[40px] px-3 rounded-xl bg-white border border-[#c5d9cd]"
                        />
                      </label>
                      <label className="flex items-center gap-2 pt-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draft.featured}
                          onChange={(e) => setDraft((d) => ({ ...d, featured: e.target.checked }))}
                          className="rounded accent-[#004d2b]"
                        />
                        <span className="font-semibold text-[#004d2b]">Pin as Featured Homepage Story</span>
                      </label>
                    </div>
                  </div>

                  {/* Featured Cover Image */}
                  <div className="fua-glass-card p-5 space-y-3">
                    <h3 className="font-editorial text-lg font-semibold text-[#004d2b] flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#006B3C]" /> Featured Cover
                    </h3>
                    <img src={draft.image} alt="Cover preview" className="w-full h-36 object-cover rounded-xl border border-[#c5d9cd]" />
                    <input ref={coverInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => void handleFilesUpload(e.target.files, 'cover')} />
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={uploading}
                        onClick={() => coverInputRef.current?.click()}
                        className="min-h-[38px] px-3 rounded-xl bg-[#004d2b] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" /> {uploading ? 'Uploading...' : 'Upload'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMediaPickerTarget('cover')}
                        className="min-h-[38px] px-3 rounded-xl bg-white border border-[#c5d9cd] text-[#004d2b] text-xs font-semibold cursor-pointer"
                      >
                        Media Library
                      </button>
                    </div>
                  </div>

                  {/* Photo Gallery */}
                  <div className="fua-glass-card p-5 space-y-3">
                    <h3 className="font-editorial text-lg font-semibold text-[#004d2b]">Photo Gallery ({draft.gallery.length})</h3>
                    {draft.gallery.length > 0 && (
                      <div className="grid grid-cols-3 gap-2">
                        {draft.gallery.map((g, i) => (
                          <div key={`${g}-${i}`} className="relative group">
                            <img src={g} alt="" className="w-full h-16 object-cover rounded-lg border border-[#c5d9cd]" />
                            <button
                              type="button"
                              onClick={() => setDraft((d) => ({ ...d, gallery: d.gallery.filter((_, idx) => idx !== i) }))}
                              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    <input ref={galleryInputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => void handleFilesUpload(e.target.files, 'gallery')} />
                    <div className="grid grid-cols-2 gap-2">
                      <button type="button" onClick={() => galleryInputRef.current?.click()} className="min-h-[36px] px-3 rounded-xl bg-[#e8f5ee] text-[#004d2b] text-xs font-semibold cursor-pointer">
                        + Upload Photos
                      </button>
                      <button type="button" onClick={() => setMediaPickerTarget('gallery')} className="min-h-[36px] px-3 rounded-xl bg-white border border-[#c5d9cd] text-[#004d2b] text-xs font-semibold cursor-pointer">
                        Pick Library
                      </button>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          )}

          {/* 4. MEDIA LIBRARY */}
          {tab === 'media' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#004d2b]">Media Library</h1>
                <div className="flex items-center gap-2">
                  <input ref={libraryInputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => void handleFilesUpload(e.target.files, 'library')} />
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => libraryInputRef.current?.click()}
                    className="min-h-[42px] px-4 rounded-xl bg-[#004d2b] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-[#e8b84b]" /> {uploading ? 'Uploading...' : 'Upload Images'}
                  </button>
                </div>
              </div>

              <div className="fua-glass-card p-4">
                <input
                  value={mediaSearch}
                  onChange={(e) => setMediaSearch(e.target.value)}
                  placeholder="Search media by filename..."
                  className="w-full min-h-[40px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-xs"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredMedia.map((m) => (
                  <div key={m.id} className="fua-glass-card overflow-hidden flex flex-col">
                    <img src={m.url} alt={m.name} className="w-full h-36 object-cover bg-white" />
                    <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="text-xs font-semibold text-[#004d2b] truncate">{m.name}</div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#47594e]">{m.uploadedAt}</span>
                        <button type="button" onClick={() => void handleDeleteMedia(m)} className="text-red-700 hover:underline text-xs font-semibold cursor-pointer">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. CATEGORIES */}
          {tab === 'categories' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <form onSubmit={handleAddCategory} className="lg:col-span-5 min-w-0 fua-glass-card p-6 space-y-4">
                <h2 className="font-editorial text-xl font-semibold text-[#004d2b] flex items-center gap-2">
                  <Tag className="w-5 h-5 text-[#006B3C]" /> Add New Category
                </h2>
                <input
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="Category Name (e.g., Senate Notices)"
                  className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                />
                <textarea
                  rows={3}
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  placeholder="Short description..."
                  className="w-full p-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                />
                <button type="submit" className="min-h-[42px] px-5 rounded-xl bg-[#004d2b] text-white text-sm font-semibold cursor-pointer">
                  Create Category
                </button>
              </form>

              <div className="lg:col-span-7 min-w-0 fua-glass-card divide-y divide-[#d3e0d7]">
                {cmsCategories.map((c) => (
                  <div key={c.id} className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#004d2b]">{c.name}</div>
                      <div className="text-xs text-[#47594e]">{c.description || `/${c.slug}`}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void persistStore({ categories: cmsCategories.filter((x) => x.id !== c.id) })}
                      className="text-xs font-semibold text-red-700 hover:underline cursor-pointer shrink-0"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. PUBLISHING USERS */}
          {tab === 'users' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <form onSubmit={handleAddUser} className="lg:col-span-5 min-w-0 fua-glass-card p-6 space-y-4">
                <h2 className="font-editorial text-xl font-semibold text-[#004d2b] flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-[#006B3C]" /> Add Publishing User
                </h2>
                <input required value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Full Name" className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />
                <input required type="email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} placeholder="officer@fuatech.edu.ng" className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />
                <input value={userRole} onChange={(e) => setUserRole(e.target.value)} placeholder="Role Title" className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />
                <input required type="password" value={userPass} onChange={(e) => setUserPass(e.target.value)} placeholder="Publishing Passcode" className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm" />
                <button type="submit" className="min-h-[42px] px-5 rounded-xl bg-[#004d2b] text-white text-sm font-semibold cursor-pointer">
                  Provision User
                </button>
              </form>

              <div className="lg:col-span-7 min-w-0 fua-glass-card divide-y divide-[#d3e0d7]">
                {[
                  { name: 'FUATech Chief CMS Administrator', email: 'admin@fuatech.edu.ng', role: 'Global Administrator Override', builtIn: true },
                  { name: 'System Architect', email: 'youngdestinya@fuatech.edu.ng', role: 'Global Administrator Override', builtIn: true },
                  { name: 'FUATech PR & Media', email: 'pr.media@fuatech.edu.ng', role: 'Primary Publishing User', builtIn: true },
                  { name: 'Editorial & Public Affairs', email: 'cms@fuatech.edu.ng', role: 'Authorised Editorial Officer', builtIn: true },
                  { name: 'Office of the Registrar', email: 'registrar@fuatech.edu.ng', role: 'Statutory Circular Publisher', builtIn: true },
                ].map((b) => (
                  <div key={b.email} className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#004d2b]">{b.name}</div>
                      <div className="text-xs font-mono text-[#47594e] truncate">{b.email} · {b.role}</div>
                    </div>
                    <span className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">System</span>
                  </div>
                ))}
                {cmsUsers.map((u) => (
                  <div key={u.id} className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#004d2b]">{u.name}</div>
                      <div className="text-xs font-mono text-[#47594e] truncate">{u.email} · {u.role}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void persistStore({ users: cmsUsers.filter((x) => x.id !== u.id) })}
                      className="text-xs font-semibold text-red-700 hover:underline cursor-pointer shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Media Picker Modal */}
      {mediaPickerTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-xl font-semibold text-[#004d2b]">Select Image from Media Library</h3>
              <button type="button" onClick={() => setMediaPickerTarget(null)} className="cursor-pointer">
                <X className="w-5 h-5 text-[#47594e]" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {cmsMedia.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    if (mediaPickerTarget === 'cover') setDraft((d) => ({ ...d, image: m.url }));
                    if (mediaPickerTarget === 'gallery') setDraft((d) => ({ ...d, gallery: [...d.gallery, m.url] }));
                    setMediaPickerTarget(null);
                  }}
                  className="rounded-xl overflow-hidden border border-[#c5d9cd] hover:border-[#004d2b] text-left cursor-pointer"
                >
                  <img src={m.url} alt={m.name} className="w-full h-24 object-cover" />
                  <div className="p-2 text-[11px] font-semibold text-[#004d2b] truncate">{m.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
