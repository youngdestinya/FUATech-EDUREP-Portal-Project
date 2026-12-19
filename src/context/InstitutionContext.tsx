import React, { createContext, useContext, useState, useEffect } from 'react';
import { IS_MAIN_APP, PORTAL_SITE_ORIGIN } from '../config/siteConfig';
import {
  INITIAL_CALENDAR_EVENTS,
  INITIAL_DIRECTORY_PEOPLE,
  INITIAL_NEWS_ARTICLES,
  INITIAL_DISCLOSURES,
  CalendarEvent,
  DirectoryPerson,
  NewsArticle,
  TransparencyDisclosure,
} from '../data/institutionalData';

export interface SiteAnnouncement {
  enabled: boolean;
  text: string;
  hasLink: boolean;
  linkUrl: string;
  linkLabel: string;
  updatedAt: string;
}

export interface ComplaintTicket {
  id: string;
  submittedAt: string;
  anonymous: boolean;
  studentName?: string;
  matricNo?: string;
  email?: string;
  category: string;
  urgency: 'Normal' | 'High' | 'Urgent / Safety';
  subject: string;
  location: string;
  incidentDate: string;
  description: string;
  witnesses?: string;
  status: 'Received — SERVICOM Triage' | 'Under Ombudsman Investigation' | 'Resolved & Closed';
  timeline: { date: string; note: string }[];
}

interface InstitutionContextValue {
  // News / CMS
  articles: NewsArticle[];
  addArticle: (article: NewsArticle) => void;
  updateArticle: (slug: string, updates: Partial<NewsArticle>) => void;
  deleteArticle: (slug: string) => void;
  resetArticles: () => void;

  // Header Announcement Alert Bar (CMS-managed)
  announcement: SiteAnnouncement;
  updateAnnouncement: (updates: Partial<SiteAnnouncement>) => void;
  resetAnnouncement: () => void;

  // Senate Academic Calendar
  calendarEvents: CalendarEvent[];
  addCalendarEvent: (ev: CalendarEvent) => void;
  deleteCalendarEvent: (id: string) => void;
  resetCalendar: () => void;

  // People Directory
  directoryPeople: DirectoryPerson[];
  addDirectoryPerson: (person: DirectoryPerson) => void;
  updateDirectoryPerson: (id: string, patch: Partial<DirectoryPerson>) => void;
  deleteDirectoryPerson: (id: string) => void;

  // Transparency Disclosures
  disclosures: TransparencyDisclosure[];
  addDisclosure: (item: TransparencyDisclosure) => void;
  deleteDisclosure: (id: string) => void;
  resetDisclosures: () => void;

  // Complaints / SERVICOM
  complaints: ComplaintTicket[];
  submitComplaint: (ticket: Omit<ComplaintTicket, 'id' | 'submittedAt' | 'status' | 'timeline'>) => ComplaintTicket;
}

const STORAGE_KEYS = {
  articles: 'fuatech_cms_articles_v1',
  announcement: 'fuatech_cms_announcement_v3',
  calendar: 'fuatech_senate_calendar_v1',
  people: 'fuatech_people_directory_v1',
  disclosures: 'fuatech_transparency_v1',
  complaints: 'fuatech_complaints_v2',
};

const INITIAL_ANNOUNCEMENT: SiteAnnouncement = {
  enabled: true,
  text: 'Vacancies: Advertisement for Academic & Non-Teaching Staff Recruitment at FUATech',
  hasLink: true,
  linkUrl: '/career',
  linkLabel: '',
  updatedAt: '18 Dec 2026',
};

const SEED_COMPLAINTS: ComplaintTicket[] = [
  {
    id: 'FUA-CMP-2026-4812',
    submittedAt: '08 Dec 2026 • 10:15 WAT',
    anonymous: false,
    studentName: 'Iniobong Daniel Umoren',
    matricNo: 'FUAT2026CDT001',
    email: 'fuat2026cdt001@student.fuatech.edu.ng',
    category: 'ICT / Portal & Payment Sync',
    urgency: 'Normal',
    subject: 'Delay in Hostel Block B Wi-Fi Router Provisioning',
    location: 'Obio Akpa Male Hostel Block B',
    incidentDate: '2026-12-06',
    description: 'Access point on Block B upper corridor intermittently drops during evening LMS study hours.',
    status: 'Under Ombudsman Investigation',
    timeline: [
      { date: '08 Dec 2026 • 10:15 WAT', note: 'Ticket logged into SERVICOM & Ombudsman Registry.' },
      { date: '09 Dec 2026 • 09:00 WAT', note: 'Assigned to Directorate of ICT (DICT) Network Operations Unit for field inspection.' },
    ],
  },
];

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const InstitutionContext = createContext<InstitutionContextValue | null>(null);

export const InstitutionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [articles, setArticles] = useState<NewsArticle[]>(() => loadLS(STORAGE_KEYS.articles, INITIAL_NEWS_ARTICLES));
  const [announcement, setAnnouncement] = useState<SiteAnnouncement>(() =>
    loadLS(STORAGE_KEYS.announcement, INITIAL_ANNOUNCEMENT)
  );
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(() =>
    loadLS(STORAGE_KEYS.calendar, INITIAL_CALENDAR_EVENTS)
  );
  const [directoryPeople, setDirectoryPeople] = useState<DirectoryPerson[]>(() =>
    loadLS(STORAGE_KEYS.people, INITIAL_DIRECTORY_PEOPLE)
  );
  const [disclosures, setDisclosures] = useState<TransparencyDisclosure[]>(() =>
    loadLS(STORAGE_KEYS.disclosures, INITIAL_DISCLOSURES)
  );
  const [complaints, setComplaints] = useState<ComplaintTicket[]>(() =>
    loadLS(STORAGE_KEYS.complaints, SEED_COMPLAINTS)
  );

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(articles)); } catch {}
  }, [articles]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.announcement, JSON.stringify(announcement)); } catch {}
  }, [announcement]);

  // Hydrate live CMS posts & announcement from canonical Portal CMS backend (where CMS Studio publishes)
  useEffect(() => {
    let active = true;
    const isLocalhost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
    const cmsEndpoint = !isLocalhost && IS_MAIN_APP ? `${PORTAL_SITE_ORIGIN}/api/cms.php` : '/api/cms.php';

    fetch(cmsEndpoint, { cache: 'no-store' })
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (!res.ok || !ct.includes('application/json')) return null;
        return res.json();
      })
      .then((data) => {
        if (!active || !data?.ok) return;

        if (Array.isArray(data.posts) && data.posts.length > 0) {
          const publishedPosts = (data.posts as (NewsArticle & { status?: string; gallery?: string[] })[])
            .filter(
              (p) =>
                p &&
                typeof p.slug === 'string' &&
                p.slug.trim() !== '' &&
                typeof p.title === 'string' &&
                p.title.trim() !== '' &&
                (p.status || 'published') === 'published'
            )
            .map((p) => {
              // Ensure CMS-uploaded /uploads/cms/* images resolve to Portal host when viewed on Main site
              if (!isLocalhost && IS_MAIN_APP && typeof p.image === 'string' && p.image.startsWith('/uploads/')) {
                return { ...p, image: `${PORTAL_SITE_ORIGIN}${p.image}` };
              }
              return p;
            });
          if (publishedPosts.length > 0) {
            setArticles(publishedPosts);
          }
        }

        if (data.announcement && typeof data.announcement === 'object') {
          const remote = data.announcement as Partial<SiteAnnouncement>;
          if (typeof remote.text === 'string' && remote.text.trim() !== '') {
            setAnnouncement((prev) => ({
              ...prev,
              enabled: typeof remote.enabled === 'boolean' ? remote.enabled : prev.enabled,
              text: remote.text ?? prev.text,
              hasLink: typeof remote.hasLink === 'boolean' ? remote.hasLink : prev.hasLink,
              linkUrl: typeof remote.linkUrl === 'string' ? remote.linkUrl : prev.linkUrl,
              linkLabel: typeof remote.linkLabel === 'string' ? remote.linkLabel : prev.linkLabel,
              updatedAt: typeof remote.updatedAt === 'string' ? remote.updatedAt : prev.updatedAt,
            }));
          }
        }
      })
      .catch(() => {
        // Local preview without PHP runtime — keep localStorage/default
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.calendar, JSON.stringify(calendarEvents)); } catch {}
  }, [calendarEvents]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.people, JSON.stringify(directoryPeople)); } catch {}
  }, [directoryPeople]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.disclosures, JSON.stringify(disclosures)); } catch {}
  }, [disclosures]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.complaints, JSON.stringify(complaints)); } catch {}
  }, [complaints]);

  const addArticle = (article: NewsArticle) => setArticles((prev) => [article, ...prev]);
  const updateArticle = (slug: string, updates: Partial<NewsArticle>) =>
    setArticles((prev) => prev.map((a) => (a.slug === slug ? { ...a, ...updates } : a)));
  const deleteArticle = (slug: string) => setArticles((prev) => prev.filter((a) => a.slug !== slug));
  const resetArticles = () => setArticles(INITIAL_NEWS_ARTICLES);

  const updateAnnouncement = (updates: Partial<SiteAnnouncement>) =>
    setAnnouncement((prev) => ({
      ...prev,
      ...updates,
      updatedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    }));
  const resetAnnouncement = () => setAnnouncement(INITIAL_ANNOUNCEMENT);

  const addCalendarEvent = (ev: CalendarEvent) => setCalendarEvents((prev) => [...prev, ev]);
  const deleteCalendarEvent = (id: string) => setCalendarEvents((prev) => prev.filter((e) => e.id !== id));
  const resetCalendar = () => setCalendarEvents(INITIAL_CALENDAR_EVENTS);

  const addDirectoryPerson = (person: DirectoryPerson) => setDirectoryPeople((prev) => [person, ...prev]);
  const updateDirectoryPerson = (id: string, patch: Partial<DirectoryPerson>) =>
    setDirectoryPeople((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  const deleteDirectoryPerson = (id: string) => setDirectoryPeople((prev) => prev.filter((p) => p.id !== id));

  const addDisclosure = (item: TransparencyDisclosure) => setDisclosures((prev) => [item, ...prev]);
  const deleteDisclosure = (id: string) => setDisclosures((prev) => prev.filter((d) => d.id !== id));
  const resetDisclosures = () => setDisclosures(INITIAL_DISCLOSURES);

  const submitComplaint: InstitutionContextValue['submitComplaint'] = (payload) => {
    const code = `FUA-CMP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toLocaleString('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }) + ' WAT';
    const ticket: ComplaintTicket = {
      ...payload,
      id: code,
      submittedAt: now,
      status: 'Received — SERVICOM Triage',
      timeline: [
        {
          date: now,
          note: payload.anonymous
            ? 'Encrypted anonymous grievance logged into Ombudsman & SERVICOM Registry.'
            : 'Confidential grievance logged and acknowledged by SERVICOM Registry.',
        },
      ],
    };
    setComplaints((prev) => [ticket, ...prev]);
    return ticket;
  };

  return (
    <InstitutionContext.Provider
      value={{
        articles,
        addArticle,
        updateArticle,
        deleteArticle,
        resetArticles,
        announcement,
        updateAnnouncement,
        resetAnnouncement,
        calendarEvents,
        addCalendarEvent,
        deleteCalendarEvent,
        resetCalendar,
        directoryPeople,
        addDirectoryPerson,
        updateDirectoryPerson,
        deleteDirectoryPerson,
        disclosures,
        addDisclosure,
        deleteDisclosure,
        resetDisclosures,
        complaints,
        submitComplaint,
      }}
    >
      {children}
    </InstitutionContext.Provider>
  );
};

export function useInstitution() {
  const ctx = useContext(InstitutionContext);
  if (!ctx) throw new Error('useInstitution must be used inside InstitutionProvider');
  return ctx;
}
