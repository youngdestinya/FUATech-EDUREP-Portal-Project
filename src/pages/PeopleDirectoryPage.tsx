import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Download,
  Printer,
  Mail,
  MapPin,
  Lock,
  Unlock,
  Plus,
  Trash2,
  LayoutGrid,
  Table as TableIcon,
  Award,
  X,
  Copy,
  Check,
  Building2,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  FileText,
  Quote,
  Pencil,
  Save,
  Globe,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useInstitution } from '../context/InstitutionContext';
import {
  DirectoryPerson,
  FUATECH_IDENTITY,
  PRINCIPAL_OFFICERS,
} from '../data/institutionalData';

interface RowTheme {
  rowBg: string;
  rowHover: string;
  accentBar: string;
  badgeBg: string;
  badgeText: string;
  avatarBg: string;
  avatarText: string;
  label: string;
}

const ROW_THEMES: RowTheme[] = [
  // 0: Principal Officers — Imperial Gold / Warm Ivory
  {
    rowBg: 'bg-[#fdf8ea]/80',
    rowHover: 'hover:bg-[#faf0d2]',
    accentBar: 'border-l-[#C8962A]',
    badgeBg: 'bg-[#faf0d2] border border-[#C8962A]/40',
    badgeText: 'text-[#875f10]',
    avatarBg: 'bg-[#004d2b]',
    avatarText: 'text-[#e8b84b]',
    label: 'Principal Officer',
  },
  // 1: Emerald Botanical (Agriculture / Life)
  {
    rowBg: 'bg-[#eef8f2]/85',
    rowHover: 'hover:bg-[#dff2e7]',
    accentBar: 'border-l-[#006B3C]',
    badgeBg: 'bg-[#dcf3e6] border border-[#006B3C]/25',
    badgeText: 'text-[#004d2b]',
    avatarBg: 'bg-[#006B3C]',
    avatarText: 'text-white',
    label: 'Academic Faculty',
  },
  // 2: Coastal Teal (Health / Environment / Food)
  {
    rowBg: 'bg-[#edf8f7]/85',
    rowHover: 'hover:bg-[#dcf2f0]',
    accentBar: 'border-l-[#0f766e]',
    badgeBg: 'bg-[#d9f2ef] border border-[#0f766e]/25',
    badgeText: 'text-[#115e59]',
    avatarBg: 'bg-[#0f766e]',
    avatarText: 'text-white',
    label: 'Academic Faculty',
  },
  // 3: Precision Cobalt (Computing / Engineering / ICT)
  {
    rowBg: 'bg-[#eff5fd]/85',
    rowHover: 'hover:bg-[#e1ecfb]',
    accentBar: 'border-l-[#1d4ed8]',
    badgeBg: 'bg-[#dde9fc] border border-[#1d4ed8]/25',
    badgeText: 'text-[#1e40af]',
    avatarBg: 'bg-[#1d4ed8]',
    avatarText: 'text-white',
    label: 'STEM & Computing',
  },
  // 4: Orchid Plum (Applied Science / Research)
  {
    rowBg: 'bg-[#f6f1fc]/85',
    rowHover: 'hover:bg-[#ece2f9]',
    accentBar: 'border-l-[#7c3aed]',
    badgeBg: 'bg-[#eadffc] border border-[#7c3aed]/25',
    badgeText: 'text-[#5b21b6]',
    avatarBg: 'bg-[#6d28d9]',
    avatarText: 'text-white',
    label: 'Research & Science',
  },
  // 5: Terracotta Rose (Agribusiness / Management / Directorates)
  {
    rowBg: 'bg-[#fdf2ef]/85',
    rowHover: 'hover:bg-[#fae3dc]',
    accentBar: 'border-l-[#c2410c]',
    badgeBg: 'bg-[#fce2d8] border border-[#c2410c]/25',
    badgeText: 'text-[#9a3412]',
    avatarBg: 'bg-[#c2410c]',
    avatarText: 'text-white',
    label: 'Directorates & Admin',
  },
];

function getPersonTheme(p: DirectoryPerson, index: number): RowTheme {
  if (p.category === 'Principal Officers') return ROW_THEMES[0];
  const u = `${p.unit} ${p.role}`.toLowerCase();
  if (u.includes('computing') || u.includes('engineering') || u.includes('dict') || u.includes('ict')) return ROW_THEMES[3];
  if (u.includes('health') || u.includes('food') || u.includes('environment')) return ROW_THEMES[2];
  if (u.includes('applied science') || u.includes('research') || u.includes('centre')) return ROW_THEMES[4];
  if (p.category === 'Directorates & Registry' || u.includes('agribusiness') || u.includes('management')) return ROW_THEMES[5];
  if (u.includes('agriculture')) return ROW_THEMES[1];
  return ROW_THEMES[(index % 5) + 1];
}

function getInitials(name: string): string {
  return name
    .replace(/^(Prof\.|Dr\.|Barr\.|Engr\.|Arch\.|Surv\.|\(Mrs\.\)|\(Mr\.\)|Mr\.|Mrs\.)\s*/gi, '')
    .replace(/^(Prof\.|Dr\.|Barr\.|Engr\.|Arch\.|Surv\.|\(Mrs\.\)|\(Mr\.\)|Mr\.|Mrs\.)\s*/gi, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

const XSocialIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const OrcidIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm-3.1 15.1H7.3V9.5h1.6Zm-.8-8.7a1 1 0 1 1 1-1 1 1 0 0 1-1 1Zm8.2 8.7h-4.7V9.5h4.5c2.6 0 4.1 1.6 4.1 3.8s-1.6 3.8-3.9 3.8Zm-.2-6.2h-2.9v4.8h2.9c1.5 0 2.4-.9 2.4-2.4s-.9-2.4-2.4-2.4Z" />
  </svg>
);

function normalizeExternalUrl(url: string | undefined): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function resolveOrcidHref(orcidId: string | undefined, personName: string): string {
  const clean = (orcidId || '').trim().replace(/^https?:\/\/orcid\.org\//i, '');
  if (clean) return `https://orcid.org/${clean}`;
  return `https://orcid.org/orcid-search/search?searchQuery=${encodeURIComponent(personName)}`;
}

function resolveSocialHref(url: string | undefined, platform: 'linkedin' | 'x', personName: string): string {
  const trimmed = (url || '').trim();
  if (trimmed) {
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  }
  const q = encodeURIComponent(`${personName} FUATech`);
  return platform === 'linkedin'
    ? `https://www.linkedin.com/search/results/all/?keywords=${q}`
    : `https://x.com/search?q=${q}`;
}

export const PeopleDirectoryPage: React.FC = () => {
  const { directoryPeople, addDirectoryPerson, updateDirectoryPerson, deleteDirectoryPerson } = useInstitution();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | DirectoryPerson['category']>('ALL');
  const [unitFilter, setUnitFilter] = useState('ALL');
  const [qualFilter, setQualFilter] = useState<'ALL' | 'PHD' | 'PROF'>('ALL');
  const [view, setView] = useState<'table' | 'cards'>('table');
  const [pageSize, setPageSize] = useState<number>(10);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [adminActive, setAdminActive] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [editingPerson, setEditingPerson] = useState<DirectoryPerson | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [newName, setNewName] = useState('');
  const [newRank, setNewRank] = useState('Senior Lecturer');
  const [newRole, setNewRole] = useState('');
  const [newUnit, setNewUnit] = useState('Faculty of Agriculture (FAGR)');
  const [newEmail, setNewEmail] = useState('');
  const [newQual, setNewQual] = useState('B.Sc., M.Sc., Ph.D.');
  const [newLinkedin, setNewLinkedin] = useState('');
  const [newX, setNewX] = useState('');
  const [newWebsite, setNewWebsite] = useState('');
  const [newOrcid, setNewOrcid] = useState('');

  const units = useMemo(() => Array.from(new Set(directoryPeople.map((p) => p.unit))), [directoryPeople]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return directoryPeople.filter((p) => {
      if (categoryFilter !== 'ALL' && p.category !== categoryFilter) return false;
      if (unitFilter !== 'ALL' && p.unit !== unitFilter) return false;
      if (qualFilter === 'PHD' && !p.hasPhd) return false;
      if (qualFilter === 'PROF' && !p.isProfessorOrDean) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.rank.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.unit.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.specialization.toLowerCase().includes(q) ||
        p.qualifications.toLowerCase().includes(q)
      );
    });
  }, [directoryPeople, query, categoryFilter, unitFilter, qualFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const paginatedPeople = useMemo(
    () => filtered.slice(startIdx, startIdx + pageSize),
    [filtered, startIdx, pageSize]
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [query, categoryFilter, unitFilter, qualFilter, pageSize]);

  const pageNumbers = useMemo(() => {
    const pages: (number | 'ellipsis')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push('ellipsis');
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (safePage < totalPages - 2) pages.push('ellipsis');
      pages.push(totalPages);
    }
    return pages;
  }, [totalPages, safePage]);

  const selectedIndex = useMemo(
    () => (selectedPersonId ? filtered.findIndex((p) => p.id === selectedPersonId) : -1),
    [filtered, selectedPersonId]
  );

  const selectedPerson = useMemo(() => {
    if (!selectedPersonId) return null;
    return filtered[selectedIndex] || directoryPeople.find((p) => p.id === selectedPersonId) || null;
  }, [selectedPersonId, selectedIndex, filtered, directoryPeople]);

  const matchedPrincipalOfficer = useMemo(() => {
    if (!selectedPerson) return null;
    return (
      PRINCIPAL_OFFICERS.find(
        (po) =>
          po.email.toLowerCase() === selectedPerson.email.toLowerCase() ||
          po.name.toLowerCase() === selectedPerson.name.toLowerCase()
      ) || null
    );
  }, [selectedPerson]);

  useEffect(() => {
    if (!selectedPerson) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPersonId(null);
      if (e.key === 'ArrowRight' && selectedIndex >= 0 && selectedIndex < filtered.length - 1) {
        setSelectedPersonId(filtered[selectedIndex + 1].id);
      }
      if (e.key === 'ArrowLeft' && selectedIndex > 0) {
        setSelectedPersonId(filtered[selectedIndex - 1].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPerson, selectedIndex, filtered]);

  const totalCitations = directoryPeople.reduce((s, p) => s + p.citations, 0);
  const phdCount = directoryPeople.filter((p) => p.hasPhd).length;
  const phdRatio = directoryPeople.length ? Math.round((phdCount / directoryPeople.length) * 100) : 0;

  const handleCopyEmail = (email: string) => {
    navigator.clipboard?.writeText(email);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleExportCsv = () => {
    const header = ['S/No', 'Full Name', 'Rank', 'Role', 'Category', 'Unit', 'Qualifications', 'Email', 'Office', 'Citations'];
    const rows = filtered.map((p, idx) => [
      idx + 1,
      p.name,
      p.rank,
      p.role,
      p.category,
      p.unit,
      p.qualifications,
      p.email,
      p.office,
      p.citations,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'FUATech-Institutional-Personnel-Register-2026.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddPerson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;
    const item: DirectoryPerson = {
      id: `dir-${Date.now()}`,
      name: newName.trim(),
      rank: newRank.trim(),
      role: newRole.trim() || newRank.trim(),
      unit: newUnit,
      category: 'Academic Faculty',
      qualifications: newQual.trim(),
      hasPhd: newQual.toLowerCase().includes('ph.d') || newQual.toLowerCase().includes('phd'),
      isProfessorOrDean: newRank.toLowerCase().includes('prof') || newRole.toLowerCase().includes('dean'),
      email: newEmail.trim(),
      office: 'Obio Akpa Main Campus',
      specialization: 'Teaching, Applied Research & Community Impact',
      citations: 120,
      linkedinUrl: newLinkedin.trim() || undefined,
      xUrl: newX.trim() || undefined,
      websiteUrl: newWebsite.trim() || undefined,
      orcidId: newOrcid.trim() || undefined,
    };
    addDirectoryPerson(item);
    setNewName('');
    setNewRole('');
    setNewEmail('');
    setNewLinkedin('');
    setNewX('');
    setNewWebsite('');
    setNewOrcid('');
    setShowAdd(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPerson) return;
    updateDirectoryPerson(editingPerson.id, {
      name: editingPerson.name.trim(),
      rank: editingPerson.rank.trim(),
      role: editingPerson.role.trim(),
      unit: editingPerson.unit.trim(),
      qualifications: editingPerson.qualifications.trim(),
      email: editingPerson.email.trim(),
      office: editingPerson.office.trim(),
      specialization: editingPerson.specialization.trim(),
      linkedinUrl: editingPerson.linkedinUrl?.trim() || undefined,
      xUrl: editingPerson.xUrl?.trim() || undefined,
      websiteUrl: editingPerson.websiteUrl?.trim() || undefined,
      orcidId: editingPerson.orcidId?.trim() || undefined,
    });
    setEditingPerson(null);
  };

  return (
    <div className="bg-[#f5f5f2] min-h-screen">
      <PageHero
        crumbs={[{ label: 'Administration', to: '/about' }, { label: 'People & Staff Directory' }]}
        badge="University Registry & Academic Planning • Institutional Staff Census"
        title="People, Faculty & Personnel Directory"
        subtitle="Verified register of Principal Officers, Deans, Directorate Heads, Research Leaders, and Academic Scholars at FUATech, Obio Akpa. Click any name to open their full official dossier."
        actions={
          <>
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export Register (CSV)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#e8b84b]" />
              <span>Print Register</span>
            </button>
          </>
        }
      />

      {/* Print-Only Formal Register Masthead */}
      <div className="hidden print:block p-5 border-b-2 border-[#004d2b] text-center space-y-1">
        <div className="text-xs font-mono font-bold text-[#004d2b]">FUATech/REG/EST/2026/DOC-04</div>
        <h1 className="font-editorial text-2xl font-bold text-[#004d2b] uppercase">{FUATECH_IDENTITY.fullName} (FUATech)</h1>
        <p className="text-xs text-[#525e57]">{FUATECH_IDENTITY.pmb} • https://fuatech.edu.ng • info@fuatech.edu.ng</p>
        <p className="text-sm font-bold text-[#004d2b]">VERIFIED INSTITUTIONAL PERSONNEL &amp; SCHOLARS REGISTER</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        {/* Lightly Colorful Census KPI Strip */}
        <div className="no-print grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#eef8f2] to-white border border-[#cce4d6] shadow-xs">
            <div className="text-xs font-semibold text-[#3f5749]">Total Indexed Personnel</div>
            <div className="font-editorial text-3xl font-bold text-[#004d2b] tabular-nums mt-1">{directoryPeople.length}</div>
            <div className="text-[11px] text-[#006B3C] font-bold mt-0.5">Verified Official Register</div>
          </div>
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#fdf8ea] to-white border border-[#ead9ac] shadow-xs">
            <div className="text-xs font-semibold text-[#6b531b]">Doctoral (Ph.D.) Density</div>
            <div className="font-editorial text-3xl font-bold text-[#8a6314] tabular-nums mt-1">{phdRatio}%</div>
            <div className="text-[11px] text-[#C8962A] font-bold mt-0.5">Key NUC &amp; Global Ranking Metric</div>
          </div>
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#eff5fd] to-white border border-[#cde0f7] shadow-xs">
            <div className="text-xs font-semibold text-[#2e4a78]">Professors &amp; Deans</div>
            <div className="font-editorial text-3xl font-bold text-[#1e40af] tabular-nums mt-1">
              {directoryPeople.filter((p) => p.isProfessorOrDean).length}
            </div>
            <div className="text-[11px] text-[#1d4ed8] font-bold mt-0.5">Senior Academic Leadership</div>
          </div>
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#f6f1fc] to-white border border-[#dfd2f5] shadow-xs">
            <div className="text-xs font-semibold text-[#533384]">Indexed Citations</div>
            <div className="font-editorial text-3xl font-bold text-[#5b21b6] tabular-nums mt-1">
              {totalCitations.toLocaleString()}+
            </div>
            <div className="text-[11px] text-[#7c3aed] font-bold mt-0.5">Google Scholar &amp; Scopus</div>
          </div>
        </div>

        {/* Category Filter Pills + Search & View Controls */}
        <div className="no-print p-4 sm:p-5 rounded-2xl bg-white border border-[#d3e0d7] shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'ALL', label: `All Personnel (${directoryPeople.length})` },
                  {
                    id: 'Principal Officers',
                    label: `Principal Officers (${directoryPeople.filter((p) => p.category === 'Principal Officers').length})`,
                  },
                  {
                    id: 'Academic Faculty',
                    label: `Academic Faculty (${directoryPeople.filter((p) => p.category === 'Academic Faculty').length})`,
                  },
                  {
                    id: 'Directorates & Registry',
                    label: `Directorates & Registry (${directoryPeople.filter((p) => p.category === 'Directorates & Registry').length})`,
                  },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                    categoryFilter === cat.id
                      ? 'bg-[#004d2b] text-[#e8b84b] border-[#004d2b]'
                      : 'bg-[#f5f8f6] text-[#3d5246] border-[#dce7e0] hover:bg-[#e8f5ee]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#006B3C] bg-[#e8f5ee] px-3 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#C8962A]" />
              <span>Click any name to open full dossier</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#eef3f0]">
            <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-0">
              <div className="relative flex-1 min-w-[210px]">
                <Search className="w-4 h-4 text-[#525e57] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name, rank, email, faculty, or specialization..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#f5f8f6] border border-[#d3e0d7] text-xs sm:text-sm focus:border-[#006B3C] focus:bg-white focus:outline-none"
                />
              </div>

              <select
                value={unitFilter}
                onChange={(e) => setUnitFilter(e.target.value)}
                aria-label="Filter by faculty or directorate"
                className="px-3 py-2.5 rounded-xl bg-[#f5f8f6] border border-[#d3e0d7] text-xs font-semibold text-[#004d2b] max-w-full"
              >
                <option value="ALL">All Faculties &amp; Directorates</option>
                {units.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>

              <select
                value={qualFilter}
                onChange={(e) => setQualFilter(e.target.value as 'ALL' | 'PHD' | 'PROF')}
                aria-label="Filter by qualification"
                className="px-3 py-2.5 rounded-xl bg-[#f5f8f6] border border-[#d3e0d7] text-xs font-semibold text-[#004d2b]"
              >
                <option value="ALL">All Qualifications</option>
                <option value="PHD">Doctoral (Ph.D.) Holders</option>
                <option value="PROF">Professors &amp; Deans</option>
              </select>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="inline-flex rounded-xl border border-[#d3e0d7] p-0.5 bg-[#f5f8f6] text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setView('table')}
                  className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1 cursor-pointer ${
                    view === 'table' ? 'bg-[#004d2b] text-white' : 'text-[#525e57]'
                  }`}
                >
                  <TableIcon className="w-3.5 h-3.5" />
                  <span>Table</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView('cards')}
                  className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1 cursor-pointer ${
                    view === 'cards' ? 'bg-[#004d2b] text-white' : 'text-[#525e57]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Cards</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setAdminActive(!adminActive)}
                className={`px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  adminActive
                    ? 'bg-[#faf3e1] text-[#004d2b] border-[#C8962A]'
                    : 'bg-[#f5f8f6] text-[#525e57] border-[#d3e0d7]'
                }`}
              >
                {adminActive ? <Unlock className="w-3.5 h-3.5 text-[#C8962A]" /> : <Lock className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">Registry Admin</span>
              </button>
            </div>
          </div>
        </div>

        {/* Registry Admin Add Staff */}
        {adminActive && (
          <div className="no-print p-5 rounded-2xl bg-[#faf3e1] border border-[#C8962A]/60 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-[#004d2b]">Registry Establishments Admin Hub</div>
              <button
                type="button"
                onClick={() => setShowAdd(!showAdd)}
                className="px-3.5 py-1.5 rounded-lg bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Staff Record</span>
              </button>
            </div>
            {showAdd && (
              <form onSubmit={handleAddPerson} className="grid sm:grid-cols-3 gap-3 pt-2 border-t border-[#C8962A]/30">
                <input required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Full Name *" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <input required value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="Official Email (@fuatech.edu.ng) *" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <input value={newRank} onChange={(e) => setNewRank(e.target.value)} placeholder="Rank / Title" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <input value={newRole} onChange={(e) => setNewRole(e.target.value)} placeholder="Office / Role" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <input value={newUnit} onChange={(e) => setNewUnit(e.target.value)} placeholder="Faculty / Directorate" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <input value={newQual} onChange={(e) => setNewQual(e.target.value)} placeholder="Qualifications" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <input value={newLinkedin} onChange={(e) => setNewLinkedin(e.target.value)} placeholder="LinkedIn Profile URL (https://linkedin.com/in/...)" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <input value={newX} onChange={(e) => setNewX(e.target.value)} placeholder="X Profile URL (https://x.com/...)" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <input value={newWebsite} onChange={(e) => setNewWebsite(e.target.value)} placeholder="Personal Website URL (https://...)" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs" />
                <input value={newOrcid} onChange={(e) => setNewOrcid(e.target.value)} placeholder="ORCID iD (e.g. 0000-0002-1825-0097)" className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs sm:col-span-2 font-mono" />
                <div className="sm:col-span-3 flex justify-end">
                  <button type="submit" className="px-5 py-2 rounded-lg bg-[#004d2b] text-white text-xs font-bold cursor-pointer">
                    Save to Institutional Register
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* MAIN VIEW: PREMIUM COLORFUL TABLE (Desktop Table + Mobile Responsive Colorful Rows) */}
        {view === 'table' ? (
          <>
            {/* Desktop Colorful Table */}
            <div className="hidden md:block overflow-x-auto rounded-3xl border border-[#cde0d4] bg-white shadow-sm print-only-sheet">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-[#003b20] via-[#004d2b] to-[#006B3C] text-white text-xs uppercase tracking-wider">
                    <th className="py-4 pl-5 pr-3 font-bold w-12">#</th>
                    <th className="py-4 px-4 font-bold">Person &amp; Official Title</th>
                    <th className="py-4 px-4 font-bold">Faculty / Directorate</th>
                    <th className="py-4 px-4 font-bold">Qualifications &amp; Impact</th>
                    <th className="py-4 px-4 font-bold">Official Contact</th>
                    <th className="py-4 pl-3 pr-5 font-bold text-right no-print">Dossier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e4ece7]">
                  {paginatedPeople.map((p, idx) => {
                    const globalIdx = startIdx + idx;
                    const theme = getPersonTheme(p, globalIdx);
                    return (
                      <tr
                        key={p.id}
                        className={`${theme.rowBg} ${theme.rowHover} transition-colors`}
                      >
                        <td className="py-4 pl-5 pr-3 font-mono text-xs font-bold text-[#525e57] align-middle">
                          {String(globalIdx + 1).padStart(2, '0')}
                        </td>

                        {/* Name & Portrait (Clickable to open full dossier) */}
                        <td className="py-4 px-4 align-middle">
                          <div className="flex items-center gap-3.5">
                            <button
                              type="button"
                              onClick={() => setSelectedPersonId(p.id)}
                              className="shrink-0 cursor-pointer group"
                              aria-label={`Open full dossier for ${p.name}`}
                            >
                              {p.portrait ? (
                                <img
                                  src={p.portrait}
                                  alt={p.name}
                                  className="w-11 h-11 rounded-full object-cover border-2 border-[#C8962A] shadow-xs group-hover:scale-105 transition-transform"
                                />
                              ) : (
                                <div
                                  className={`w-11 h-11 rounded-full ${theme.avatarBg} ${theme.avatarText} font-editorial text-sm font-bold flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform`}
                                >
                                  {getInitials(p.name)}
                                </div>
                              )}
                            </button>
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => setSelectedPersonId(p.id)}
                                className="font-editorial text-base font-bold text-[#004d2b] hover:text-[#006B3C] hover:underline text-left leading-snug cursor-pointer"
                              >
                                {p.name}
                              </button>
                              <div className="text-xs font-semibold text-[#1f3327] mt-0.5">{p.role}</div>
                              <div className="text-[11px] text-[#525e57]">{p.rank}</div>
                            </div>
                          </div>
                        </td>

                        {/* Unit & Category Pill */}
                        <td className="py-4 px-4 align-middle">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${theme.badgeBg} ${theme.badgeText}`}
                          >
                            {p.category}
                          </span>
                          <div className="text-xs font-semibold text-[#1a2e22] mt-1.5 leading-snug">{p.unit}</div>
                          <div className="text-[11px] text-[#525e57] mt-0.5 line-clamp-1">{p.office}</div>
                        </td>

                        {/* Qualifications & Citations */}
                        <td className="py-4 px-4 align-middle">
                          <div className="inline-block px-2.5 py-1 rounded-lg bg-white/90 border border-[#d3e0d7] text-xs font-bold text-[#006B3C]">
                            {p.qualifications}
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#47594e] mt-1.5">
                            <Award className="w-3.5 h-3.5 text-[#C8962A] shrink-0" />
                            <span>{p.citations.toLocaleString()} indexed citations</span>
                          </div>
                        </td>

                        {/* Email & Socials */}
                        <td className="py-4 px-4 align-middle">
                          <a
                            href={`mailto:${p.email}`}
                            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#004d2b] hover:text-[#006B3C] hover:underline break-all"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#C8962A] shrink-0" />
                            <span>{p.email}</span>
                          </a>
                          <div className="flex items-center gap-1.5 mt-2 no-print">
                            <a
                              href={resolveSocialHref(p.linkedinUrl, 'linkedin', p.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={p.linkedinUrl ? `LinkedIn: ${p.linkedinUrl}` : `Find ${p.name} on LinkedIn`}
                              aria-label={`${p.name} LinkedIn profile`}
                              className="w-7 h-7 rounded-lg bg-[#0A66C2]/10 hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white inline-flex items-center justify-center transition-colors"
                            >
                              <LinkedInIcon className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={resolveSocialHref(p.xUrl, 'x', p.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={p.xUrl ? `X: ${p.xUrl}` : `Find ${p.name} on X`}
                              aria-label={`${p.name} X profile`}
                              className="w-7 h-7 rounded-lg bg-[#102419]/10 hover:bg-[#102419] text-[#102419] hover:text-white inline-flex items-center justify-center transition-colors"
                            >
                              <XSocialIcon className="w-3 h-3" />
                            </a>
                            <a
                              href={resolveOrcidHref(p.orcidId, p.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={p.orcidId ? `ORCID iD: ${p.orcidId}` : `Search ${p.name} on ORCID`}
                              aria-label={`${p.name} ORCID profile`}
                              className="w-7 h-7 rounded-lg bg-[#A6CE39]/20 hover:bg-[#7ea31a] text-[#5c7a0c] hover:text-white inline-flex items-center justify-center transition-colors"
                            >
                              <OrcidIcon className="w-3.5 h-3.5" />
                            </a>
                            {p.websiteUrl && (
                              <a
                                href={normalizeExternalUrl(p.websiteUrl)}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`Personal Website: ${p.websiteUrl}`}
                                aria-label={`${p.name} personal website`}
                                className="w-7 h-7 rounded-lg bg-[#006B3C]/10 hover:bg-[#006B3C] text-[#006B3C] hover:text-white inline-flex items-center justify-center transition-colors"
                              >
                                <Globe className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                          {p.orcidId && (
                            <div className="text-[10px] font-mono font-semibold text-[#525e57] mt-1">
                              ORCID: {p.orcidId}
                            </div>
                          )}
                        </td>

                        {/* Action */}
                        <td className="py-4 pl-3 pr-5 text-right align-middle no-print">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedPersonId(p.id)}
                              className="px-3 py-1.5 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                            >
                              <FileText className="w-3.5 h-3.5 text-[#e8b84b]" />
                              <span>Dossier</span>
                            </button>
                            {adminActive && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => setEditingPerson({ ...p })}
                                  aria-label={`Edit ${p.name}`}
                                  title="Edit profile & social links"
                                  className="p-1.5 text-[#004d2b] bg-[#faf3e1] hover:bg-[#f2e2b8] rounded-lg cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteDirectoryPerson(p.id)}
                                  aria-label={`Delete ${p.name}`}
                                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Colorful Stacked Rows (0px horizontal overflow on 390px screens) */}
            <div className="md:hidden space-y-3">
              {paginatedPeople.map((p, idx) => {
                const theme = getPersonTheme(p, startIdx + idx);
                return (
                  <div
                    key={p.id}
                    className={`rounded-2xl border border-[#d3e0d7] ${theme.rowBg} p-4 shadow-xs space-y-3`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedPersonId(p.id)}
                        className="flex items-center gap-3 text-left min-w-0 flex-1 cursor-pointer"
                      >
                        {p.portrait ? (
                          <img
                            src={p.portrait}
                            alt={p.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-[#C8962A] shrink-0"
                          />
                        ) : (
                          <div
                            className={`w-12 h-12 rounded-full ${theme.avatarBg} ${theme.avatarText} font-editorial text-sm font-bold flex items-center justify-center shrink-0`}
                          >
                            {getInitials(p.name)}
                          </div>
                        )}
                        <div className="min-w-0">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${theme.badgeBg} ${theme.badgeText}`}
                          >
                            {p.category}
                          </span>
                          <div className="font-editorial text-lg font-bold text-[#004d2b] leading-snug mt-0.5 underline decoration-[#C8962A]/60 underline-offset-2">
                            {p.name}
                          </div>
                          <div className="text-xs font-semibold text-[#1f3327]">{p.role}</div>
                        </div>
                      </button>
                      {adminActive && (
                        <button
                          type="button"
                          onClick={() => deleteDirectoryPerson(p.id)}
                          aria-label={`Delete ${p.name}`}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-1.5 text-xs text-[#3f5749] pt-2 border-t border-black/5">
                      <div className="font-semibold text-[#004d2b]">{p.unit}</div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-white border border-[#d3e0d7] font-bold text-[#006B3C] text-[11px]">
                          {p.qualifications}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold">
                          <Award className="w-3.5 h-3.5 text-[#C8962A]" /> {p.citations} citations
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <a href={`mailto:${p.email}`} className="font-mono text-[11px] font-bold text-[#006B3C] break-all">
                          {p.email}
                        </a>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <a
                            href={resolveSocialHref(p.linkedinUrl, 'linkedin', p.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${p.name} LinkedIn profile`}
                            className="w-7 h-7 rounded-lg bg-[#0A66C2]/10 text-[#0A66C2] inline-flex items-center justify-center"
                          >
                            <LinkedInIcon className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href={resolveSocialHref(p.xUrl, 'x', p.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${p.name} X profile`}
                            className="w-7 h-7 rounded-lg bg-[#102419]/10 text-[#102419] inline-flex items-center justify-center"
                          >
                            <XSocialIcon className="w-3 h-3" />
                          </a>
                          <a
                            href={resolveOrcidHref(p.orcidId, p.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${p.name} ORCID profile`}
                            className="w-7 h-7 rounded-lg bg-[#A6CE39]/25 text-[#5c7a0c] inline-flex items-center justify-center"
                          >
                            <OrcidIcon className="w-3.5 h-3.5" />
                          </a>
                          {p.websiteUrl && (
                            <a
                              href={normalizeExternalUrl(p.websiteUrl)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${p.name} personal website`}
                              className="w-7 h-7 rounded-lg bg-[#006B3C]/10 text-[#006B3C] inline-flex items-center justify-center"
                            >
                              <Globe className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {adminActive && (
                            <button
                              type="button"
                              onClick={() => setEditingPerson({ ...p })}
                              aria-label={`Edit ${p.name}`}
                              className="w-7 h-7 rounded-lg bg-[#faf3e1] text-[#004d2b] inline-flex items-center justify-center cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedPersonId(p.id)}
                      className="w-full py-2.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#e8b84b]" />
                      <span>Open Full Dossier</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* Optional Cards View (also lightly colorful & clickable for Dossier) */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedPeople.map((p, idx) => {
              const theme = getPersonTheme(p, startIdx + idx);
              return (
                <div
                  key={p.id}
                  className={`p-5 rounded-2xl border border-[#d3e0d7] border-t-4 ${theme.accentBar.replace('border-l-', 'border-t-')} ${theme.rowBg} flex flex-col justify-between gap-4 shadow-xs`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedPersonId(p.id)}
                        className="flex items-center gap-3 text-left min-w-0 flex-1 cursor-pointer group"
                      >
                        {p.portrait ? (
                          <img src={p.portrait} alt={p.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#C8962A] shrink-0" />
                        ) : (
                          <div className={`w-12 h-12 rounded-full ${theme.avatarBg} ${theme.avatarText} font-editorial text-lg font-bold flex items-center justify-center shrink-0`}>
                            {getInitials(p.name)}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-[#C8962A]">{p.rank}</div>
                          <h3 className="font-editorial text-lg font-bold text-[#004d2b] group-hover:underline leading-snug">
                            {p.name}
                          </h3>
                        </div>
                      </button>
                      {adminActive && (
                        <button
                          type="button"
                          onClick={() => deleteDirectoryPerson(p.id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="text-xs font-semibold text-[#1a1a1a]">{p.role}</div>
                    <div className="text-[11.5px] text-[#47594e]">{p.unit}</div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-white border border-[#d3e0d7] text-[#006B3C] font-semibold">
                        {p.qualifications}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#525e57]">
                        <Award className="w-3 h-3 text-[#C8962A]" />
                        <span>{p.citations} citations</span>
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2 text-xs">
                    <a href={`mailto:${p.email}`} className="font-bold text-[#006B3C] hover:underline truncate">
                      {p.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedPersonId(p.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#004d2b] text-white text-[11px] font-bold shrink-0 cursor-pointer"
                    >
                      Dossier →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="p-10 rounded-2xl bg-white border border-[#d3e0d7] text-center space-y-2">
            <div className="font-editorial text-xl font-bold text-[#004d2b]">No matching personnel found</div>
            <p className="text-xs text-[#525e57]">Try clearing your search filter or switching categories.</p>
          </div>
        )}

        {/* Pagination Bar (scales cleanly as personnel register grows) */}
        {filtered.length > 0 && (
          <div className="no-print p-4 rounded-2xl bg-white border border-[#d3e0d7] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-[#47594e]">
              <span>
                Showing <strong className="text-[#004d2b] tabular-nums">{startIdx + 1}</strong>–
                <strong className="text-[#004d2b] tabular-nums">{Math.min(startIdx + pageSize, filtered.length)}</strong> of{' '}
                <strong className="text-[#004d2b] tabular-nums">{filtered.length}</strong> personnel
              </span>
              <label className="inline-flex items-center gap-1.5">
                <span className="text-[#525e57]">Per page:</span>
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  aria-label="Personnel rows per page"
                  className="px-2.5 py-1.5 rounded-lg bg-[#f5f8f6] border border-[#d3e0d7] text-xs font-bold text-[#004d2b]"
                >
                  {[10, 20, 50, 100].map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <nav aria-label="Directory pagination" className="flex flex-wrap items-center justify-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] hover:bg-[#e8f5ee] text-xs font-bold text-[#004d2b] disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              {pageNumbers.map((item, idx) =>
                item === 'ellipsis' ? (
                  <span key={`el-${idx}`} className="px-2 text-xs text-[#6b7d72] select-none">
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCurrentPage(item)}
                    aria-current={safePage === item ? 'page' : undefined}
                    className={`min-h-[36px] min-w-[36px] px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                      safePage === item
                        ? 'bg-[#004d2b] text-[#e8b84b] border-[#004d2b]'
                        : 'bg-white text-[#004d2b] border-[#d3e0d7] hover:bg-[#e8f5ee]'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] hover:bg-[#e8f5ee] text-xs font-bold text-[#004d2b] disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </nav>
          </div>
        )}
      </div>

      {/* =====================================================================
          FULL EXECUTIVE DOSSIER MODAL (Opens when any Person's Name is Clicked)
         ===================================================================== */}
      {selectedPerson && (
        <div
          className="no-print fixed inset-0 z-[100] bg-[#062516]/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Official Dossier — ${selectedPerson.name}`}
          onClick={() => setSelectedPersonId(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white border border-[#c5d9cd] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dossier Masthead */}
            <div className="bg-gradient-to-br from-[#00361e] via-[#004d2b] to-[#006B3C] text-white p-5 sm:p-7 relative">
              <button
                type="button"
                onClick={() => setSelectedPersonId(null)}
                aria-label="Close dossier"
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center gap-5 pr-10">
                {selectedPerson.portrait ? (
                  <img
                    src={selectedPerson.portrait}
                    alt={selectedPerson.name}
                    className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover object-top border-2 border-[#e8b84b] shadow-xl shrink-0"
                  />
                ) : (
                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-white/15 border-2 border-[#e8b84b]/70 text-[#e8b84b] font-editorial text-4xl font-bold flex items-center justify-center shrink-0 shadow-xl">
                    {getInitials(selectedPerson.name)}
                  </div>
                )}

                <div className="space-y-1 min-w-0">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C8962A] text-[#062516] text-[10px] font-extrabold uppercase tracking-wide">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{selectedPerson.category} • Official FUATech Dossier</span>
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {selectedPerson.name}
                  </h2>
                  <div className="text-sm font-semibold text-[#e8b84b]">{selectedPerson.role}</div>
                  <div className="text-xs text-emerald-100/85">{selectedPerson.rank}</div>
                </div>
              </div>
            </div>

            {/* Dossier Scrollable Body */}
            <div className="p-5 sm:p-7 overflow-y-auto space-y-5 flex-1 bg-[#fafbf9]">
              {/* Key Credentials Grid */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-[#dce8e0] space-y-1">
                  <div className="text-[11px] font-extrabold uppercase text-[#9a701c] inline-flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" /> Academic Qualifications
                  </div>
                  <div className="text-sm font-bold text-[#004d2b]">{selectedPerson.qualifications}</div>
                  <div className="text-[11px] text-[#525e57]">
                    {selectedPerson.hasPhd ? 'Verified Doctoral Scholar (Ph.D.)' : 'Senior Institutional Specialist'}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#dce8e0] space-y-1">
                  <div className="text-[11px] font-extrabold uppercase text-[#9a701c] inline-flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5" /> Faculty / Directorate
                  </div>
                  <div className="text-sm font-bold text-[#004d2b]">{selectedPerson.unit}</div>
                  <div className="text-[11px] text-[#525e57] inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#006B3C] shrink-0" />
                    <span>{selectedPerson.office}</span>
                  </div>
                </div>
              </div>

              {/* Executive Bio & Vision Quote (for Principal Officers) */}
              {matchedPrincipalOfficer && (
                <div className="p-5 rounded-2xl bg-[#fdf8ea] border border-[#e5d2a0] space-y-3">
                  <div className="text-[11px] font-extrabold uppercase text-[#8a6314]">Executive Biography</div>
                  <p className="text-xs sm:text-sm text-[#2d3a32] leading-relaxed">{matchedPrincipalOfficer.bio}</p>
                  <blockquote className="pt-2 border-t border-[#e5d2a0] flex items-start gap-2 text-xs italic text-[#004d2b] font-medium">
                    <Quote className="w-4 h-4 text-[#C8962A] shrink-0 mt-0.5" />
                    <span>&ldquo;{matchedPrincipalOfficer.quote}&rdquo;</span>
                  </blockquote>
                </div>
              )}

              {/* Research Specialization & Scholarly Impact */}
              <div className="p-5 rounded-2xl bg-white border border-[#dce8e0] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] font-extrabold uppercase text-[#006B3C] inline-flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-[#C8962A]" /> Research Specialization &amp; Academic Mandate
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e8f5ee] text-[#004d2b] text-xs font-bold">
                    <Award className="w-3.5 h-3.5 text-[#C8962A]" />
                    {selectedPerson.citations.toLocaleString()} Citations
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#3f5749] leading-relaxed">{selectedPerson.specialization}</p>
              </div>

              {/* Scholarly Identifiers & Personal Website */}
              <div className="grid sm:grid-cols-2 gap-3">
                <a
                  href={resolveOrcidHref(selectedPerson.orcidId, selectedPerson.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-white border border-[#dce8e0] hover:border-[#7ea31a] flex items-center gap-3 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#A6CE39]/25 text-[#5c7a0c] flex items-center justify-center shrink-0">
                    <OrcidIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-extrabold uppercase text-[#5c7a0c]">ORCID iD</div>
                    <div className="font-mono text-xs font-bold text-[#004d2b] truncate">
                      {selectedPerson.orcidId || 'Search ORCID Registry →'}
                    </div>
                  </div>
                </a>

                {selectedPerson.websiteUrl ? (
                  <a
                    href={normalizeExternalUrl(selectedPerson.websiteUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl bg-white border border-[#dce8e0] hover:border-[#006B3C] flex items-center gap-3 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#e8f5ee] text-[#006B3C] flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold uppercase text-[#006B3C]">Personal Website</div>
                      <div className="text-xs font-bold text-[#004d2b] truncate">{selectedPerson.websiteUrl}</div>
                    </div>
                  </a>
                ) : (
                  <div className="p-3.5 rounded-2xl bg-white/70 border border-dashed border-[#cddad1] flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#f1f5f2] text-[#6b7d72] flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold uppercase text-[#525e57]">Personal Website</div>
                      <div className="text-xs text-[#6b7d72]">Add via Registry Admin</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Official Contact Strip */}
              <div className="p-4 rounded-2xl bg-[#eef8f2] border border-[#cde3d6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold uppercase text-[#006B3C]">Official Institutional Email</div>
                  <a
                    href={`mailto:${selectedPerson.email}`}
                    className="font-mono text-xs sm:text-sm font-bold text-[#004d2b] hover:underline break-all"
                  >
                    {selectedPerson.email}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={resolveSocialHref(selectedPerson.linkedinUrl, 'linkedin', selectedPerson.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={selectedPerson.linkedinUrl || `Find ${selectedPerson.name} on LinkedIn`}
                    className="px-3 py-2 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <LinkedInIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={resolveSocialHref(selectedPerson.xUrl, 'x', selectedPerson.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={selectedPerson.xUrl || `Find ${selectedPerson.name} on X`}
                    className="px-3 py-2 rounded-xl bg-[#102419] hover:bg-black text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <XSocialIcon className="w-3 h-3" />
                    <span>X</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(selectedPerson.email)}
                    className="px-3 py-2 rounded-xl bg-white border border-[#c5d9cd] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#e8f5ee] cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#006B3C]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                  <a
                    href={`mailto:${selectedPerson.email}`}
                    className="px-3.5 py-2 rounded-xl bg-[#004d2b] text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#006B3C]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#e8b84b]" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Dossier Footer Navigation */}
            <div className="px-5 py-3.5 bg-white border-t border-[#e2ece6] flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={selectedIndex <= 0}
                  onClick={() => selectedIndex > 0 && setSelectedPersonId(filtered[selectedIndex - 1].id)}
                  className="px-3 py-1.5 rounded-xl border border-[#d3e0d7] text-xs font-bold text-[#004d2b] hover:bg-[#e8f5ee] disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={selectedIndex < 0 || selectedIndex >= filtered.length - 1}
                  onClick={() =>
                    selectedIndex >= 0 &&
                    selectedIndex < filtered.length - 1 &&
                    setSelectedPersonId(filtered[selectedIndex + 1].id)
                  }
                  className="px-3 py-1.5 rounded-xl border border-[#d3e0d7] text-xs font-bold text-[#004d2b] hover:bg-[#e8f5ee] disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {adminActive && (
                  <button
                    type="button"
                    onClick={() => setEditingPerson({ ...selectedPerson })}
                    className="px-3.5 py-1.5 rounded-xl bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5 text-[#e8b84b]" />
                    <span>Edit Profile</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 rounded-xl bg-[#faf3e1] border border-[#C8962A]/40 text-[#004d2b] text-xs font-bold hover:bg-[#f3e5bf] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[#C8962A]" />
                  <span>Print Register</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          PEOPLE BACKEND DASHBOARD: EDIT STAFF & SOCIAL PROFILES MODAL
         ===================================================================== */}
      {editingPerson && (
        <div
          className="no-print fixed inset-0 z-[110] bg-[#062516]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Edit ${editingPerson.name}`}
          onClick={() => setEditingPerson(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-white border border-[#c5d9cd] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="px-6 py-4 bg-[#004d2b] text-white flex items-center justify-between">
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wide text-[#e8b84b]">
                  People Backend Dashboard • Registry Admin
                </div>
                <h3 className="font-editorial text-xl font-bold">Update Personnel Record &amp; Social Profiles</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingPerson(null)}
                aria-label="Close editor"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto grid sm:grid-cols-2 gap-3.5 text-xs">
              <label className="space-y-1 sm:col-span-2">
                <span className="font-bold text-[#004d2b]">Full Name</span>
                <input
                  required
                  value={editingPerson.name}
                  onChange={(e) => setEditingPerson({ ...editingPerson, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] focus:bg-white focus:border-[#006B3C] focus:outline-none"
                />
              </label>

              <label className="space-y-1">
                <span className="font-bold text-[#004d2b]">Rank / Title</span>
                <input
                  value={editingPerson.rank}
                  onChange={(e) => setEditingPerson({ ...editingPerson, rank: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] focus:bg-white focus:border-[#006B3C] focus:outline-none"
                />
              </label>

              <label className="space-y-1">
                <span className="font-bold text-[#004d2b]">Official Role</span>
                <input
                  value={editingPerson.role}
                  onChange={(e) => setEditingPerson({ ...editingPerson, role: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] focus:bg-white focus:border-[#006B3C] focus:outline-none"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-bold text-[#004d2b]">Faculty / Directorate</span>
                <input
                  value={editingPerson.unit}
                  onChange={(e) => setEditingPerson({ ...editingPerson, unit: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] focus:bg-white focus:border-[#006B3C] focus:outline-none"
                />
              </label>

              <label className="space-y-1">
                <span className="font-bold text-[#004d2b]">Qualifications</span>
                <input
                  value={editingPerson.qualifications}
                  onChange={(e) => setEditingPerson({ ...editingPerson, qualifications: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] focus:bg-white focus:border-[#006B3C] focus:outline-none"
                />
              </label>

              <label className="space-y-1">
                <span className="font-bold text-[#004d2b]">Official Email</span>
                <input
                  required
                  value={editingPerson.email}
                  onChange={(e) => setEditingPerson({ ...editingPerson, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] focus:bg-white focus:border-[#006B3C] focus:outline-none font-mono"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-bold text-[#0A66C2] inline-flex items-center gap-1.5">
                  <LinkedInIcon className="w-3.5 h-3.5" /> LinkedIn Profile URL
                </span>
                <input
                  type="url"
                  value={editingPerson.linkedinUrl || ''}
                  onChange={(e) => setEditingPerson({ ...editingPerson, linkedinUrl: e.target.value })}
                  placeholder="https://www.linkedin.com/in/username"
                  className="w-full px-3 py-2 rounded-xl border border-[#c7daf2] bg-[#f4f8fe] focus:bg-white focus:border-[#0A66C2] focus:outline-none font-mono"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-bold text-[#102419] inline-flex items-center gap-1.5">
                  <XSocialIcon className="w-3 h-3" /> X (Twitter) Profile URL
                </span>
                <input
                  type="url"
                  value={editingPerson.xUrl || ''}
                  onChange={(e) => setEditingPerson({ ...editingPerson, xUrl: e.target.value })}
                  placeholder="https://x.com/handle"
                  className="w-full px-3 py-2 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] focus:bg-white focus:border-[#102419] focus:outline-none font-mono"
                />
              </label>

              <label className="space-y-1">
                <span className="font-bold text-[#006B3C] inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" /> Personal Website URL
                </span>
                <input
                  type="url"
                  value={editingPerson.websiteUrl || ''}
                  onChange={(e) => setEditingPerson({ ...editingPerson, websiteUrl: e.target.value })}
                  placeholder="https://scholar-site.edu.ng"
                  className="w-full px-3 py-2 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] focus:bg-white focus:border-[#006B3C] focus:outline-none font-mono"
                />
              </label>

              <label className="space-y-1">
                <span className="font-bold text-[#5c7a0c] inline-flex items-center gap-1.5">
                  <OrcidIcon className="w-3.5 h-3.5" /> ORCID iD No.
                </span>
                <input
                  value={editingPerson.orcidId || ''}
                  onChange={(e) => setEditingPerson({ ...editingPerson, orcidId: e.target.value })}
                  placeholder="0000-0002-1825-0097"
                  className="w-full px-3 py-2 rounded-xl border border-[#d8e8a8] bg-[#f9fcf0] focus:bg-white focus:border-[#7ea31a] focus:outline-none font-mono"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-bold text-[#004d2b]">Research Specialization</span>
                <textarea
                  rows={2}
                  value={editingPerson.specialization}
                  onChange={(e) => setEditingPerson({ ...editingPerson, specialization: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#d3e0d7] bg-[#f8fbf9] focus:bg-white focus:border-[#006B3C] focus:outline-none"
                />
              </label>
            </div>

            <div className="px-6 py-3.5 bg-[#f8fbf9] border-t border-[#e2ece6] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingPerson(null)}
                className="px-4 py-2 rounded-xl border border-[#d3e0d7] text-xs font-bold text-[#47594e] hover:bg-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5 text-[#e8b84b]" />
                <span>Save Updates</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
