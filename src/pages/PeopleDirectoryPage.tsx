import React, { useState, useMemo } from 'react';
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
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useInstitution } from '../context/InstitutionContext';
import { DirectoryPerson, FUATECH_IDENTITY } from '../data/institutionalData';

export const PeopleDirectoryPage: React.FC = () => {
  const { directoryPeople, addDirectoryPerson, deleteDirectoryPerson } = useInstitution();
  const [query, setQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState('ALL');
  const [qualFilter, setQualFilter] = useState<'ALL' | 'PHD' | 'PROF'>('ALL');
  const [view, setView] = useState<'cards' | 'table'>('cards');
  const [adminActive, setAdminActive] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

  const [newName, setNewName] = useState('');
  const [newRank, setNewRank] = useState('Senior Lecturer');
  const [newRole, setNewRole] = useState('');
  const [newUnit, setNewUnit] = useState('Faculty of Agriculture (FAGR)');
  const [newEmail, setNewEmail] = useState('');
  const [newQual, setNewQual] = useState('B.Sc., M.Sc., Ph.D.');

  const units = useMemo(() => Array.from(new Set(directoryPeople.map((p) => p.unit))), [directoryPeople]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return directoryPeople.filter((p) => {
      if (unitFilter !== 'ALL' && p.unit !== unitFilter) return false;
      if (qualFilter === 'PHD' && !p.hasPhd) return false;
      if (qualFilter === 'PROF' && !p.isProfessorOrDean) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.unit.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.specialization.toLowerCase().includes(q)
      );
    });
  }, [directoryPeople, query, unitFilter, qualFilter]);

  const totalCitations = directoryPeople.reduce((s, p) => s + p.citations, 0);
  const phdCount = directoryPeople.filter((p) => p.hasPhd).length;
  const phdRatio = directoryPeople.length ? Math.round((phdCount / directoryPeople.length) * 100) : 0;

  const handleExportCsv = () => {
    const header = ['S/No', 'Full Name', 'Rank', 'Role', 'Unit', 'Qualifications', 'Email', 'Office', 'Citations'];
    const rows = filtered.map((p, idx) => [
      idx + 1,
      p.name,
      p.rank,
      p.role,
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
    };
    addDirectoryPerson(item);
    setNewName('');
    setNewRole('');
    setNewEmail('');
    setShowAdd(false);
  };

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Governance', to: '/about' }, { label: 'People & Staff Directory' }]}
        badge="University Registry & Academic Planning • Institutional Staff Census"
        title="People, Faculty & Personnel Directory"
        subtitle="Verified register of Principal Officers, Deans, Heads of Departments, Directorate Heads, and Academic Scholars at FUATech, Obio Akpa."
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Census KPI Cards */}
        <div className="no-print grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-[#d9dfd9]">
            <div className="text-xs text-[#525e57]">Total Indexed Personnel</div>
            <div className="font-editorial text-3xl font-bold text-[#004d2b] tabular-nums mt-1">{directoryPeople.length}</div>
            <div className="text-[11px] text-[#006B3C] font-semibold">Institutional Register</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#d9dfd9]">
            <div className="text-xs text-[#525e57]">Doctoral (Ph.D.) Density</div>
            <div className="font-editorial text-3xl font-bold text-[#004d2b] tabular-nums mt-1">{phdRatio}%</div>
            <div className="text-[11px] text-[#C8962A] font-semibold">Key NUC &amp; Global Ranking Metric</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#d9dfd9]">
            <div className="text-xs text-[#525e57]">Professors &amp; Deans</div>
            <div className="font-editorial text-3xl font-bold text-[#004d2b] tabular-nums mt-1">
              {directoryPeople.filter((p) => p.isProfessorOrDean).length}
            </div>
            <div className="text-[11px] text-[#525e57]">Senior Academic Leadership</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#d9dfd9]">
            <div className="text-xs text-[#525e57]">Indexed Citations</div>
            <div className="font-editorial text-3xl font-bold text-[#C8962A] tabular-nums mt-1">
              {totalCitations.toLocaleString()}+
            </div>
            <div className="text-[11px] text-[#525e57]">Google Scholar &amp; Scopus</div>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="no-print p-4 rounded-2xl bg-white border border-[#d9dfd9] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[#525e57] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, email, department, or specialization..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-xs sm:text-sm focus:border-[#006B3C] focus:outline-none"
              />
            </div>

            <select
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-xs font-semibold"
            >
              <option value="ALL">All Faculties &amp; Directorates</option>
              {units.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>

            <select
              value={qualFilter}
              onChange={(e) => setQualFilter(e.target.value as 'ALL' | 'PHD' | 'PROF')}
              className="px-3 py-2 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-xs font-semibold"
            >
              <option value="ALL">All Qualifications</option>
              <option value="PHD">Doctoral (Ph.D.) Holders</option>
              <option value="PROF">Professors &amp; Deans</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl border border-[#d9dfd9] p-0.5 bg-[#f5f5f2] text-xs font-bold">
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
            </div>

            <button
              type="button"
              onClick={() => setAdminActive(!adminActive)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                adminActive
                  ? 'bg-[#faf3e1] text-[#004d2b] border-[#C8962A]'
                  : 'bg-[#f5f5f2] text-[#525e57] border-[#d9dfd9]'
              }`}
            >
              {adminActive ? <Unlock className="w-3.5 h-3.5 text-[#C8962A]" /> : <Lock className="w-3.5 h-3.5" />}
              <span>Registry Admin</span>
            </button>
          </div>
        </div>

        {/* Registry Admin Add Staff */}
        {adminActive && (
          <div className="no-print p-5 rounded-2xl bg-[#faf3e1] border border-[#C8962A]/60 space-y-3">
            <div className="flex items-center justify-between">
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
                <div className="sm:col-span-3 flex justify-end">
                  <button type="submit" className="px-5 py-2 rounded-lg bg-[#004d2b] text-white text-xs font-bold cursor-pointer">
                    Save to Institutional Register
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Cards vs Table */}
        {view === 'cards' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <div key={p.id} className="p-5 rounded-2xl bg-white border border-[#d9dfd9] flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {p.portrait ? (
                        <img src={p.portrait} alt={p.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#C8962A]" />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#004d2b] text-[#e8b84b] font-editorial text-lg font-bold flex items-center justify-center shrink-0">
                          {p.name
                            .replace(/^(Prof\.|Dr\.|Barr\.|Engr\.|\(Mrs\.\)|\(Mr\.\))\s*/g, '')
                            .replace(/^(Prof\.|Dr\.|Barr\.|Engr\.|\(Mrs\.\)|\(Mr\.\))\s*/g, '')
                            .split(' ')
                            .filter(Boolean)
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join('')}
                        </div>
                      )}
                      <div>
                        <div className="text-[11px] font-bold text-[#C8962A]">{p.rank}</div>
                        <h3 className="font-editorial text-lg font-semibold text-[#004d2b] leading-snug">{p.name}</h3>
                      </div>
                    </div>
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
                  <div className="text-[11.5px] text-[#525e57]">{p.unit}</div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="px-2 py-0.5 rounded bg-[#e8f5ee] text-[#006B3C] font-semibold">{p.qualifications}</span>
                    <span className="inline-flex items-center gap-1 text-[#525e57]">
                      <Award className="w-3 h-3 text-[#C8962A]" />
                      <span>{p.citations} citations</span>
                    </span>
                  </div>
                  <p className="text-xs text-[#525e57] leading-relaxed">{p.specialization}</p>
                </div>

                <div className="pt-3 border-t border-[#eceee9] space-y-1 text-xs">
                  <a href={`mailto:${p.email}`} className="font-bold text-[#006B3C] hover:underline flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#C8962A]" />
                    <span>{p.email}</span>
                  </a>
                  <div className="text-[11px] text-[#525e57] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{p.office}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-[#d9dfd9] bg-white print-only-sheet">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#004d2b] text-white">
                  <th className="py-3 px-4 font-bold">S/No</th>
                  <th className="py-3 px-4 font-bold">Staff Member &amp; Rank</th>
                  <th className="py-3 px-4 font-bold">Qualifications</th>
                  <th className="py-3 px-4 font-bold">Department / Office</th>
                  <th className="py-3 px-4 font-bold">Official Email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eceee9]">
                {filtered.map((p, i) => (
                  <tr key={p.id} className="hover:bg-[#f5f5f2]">
                    <td className="py-3 px-4 font-mono text-xs">{i + 1}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-[#004d2b]">{p.name}</div>
                      <div className="text-xs text-[#525e57]">{p.role}</div>
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold text-[#006B3C]">{p.qualifications}</td>
                    <td className="py-3 px-4 text-xs text-[#525e57]">{p.unit}</td>
                    <td className="py-3 px-4 text-xs font-mono text-[#004d2b]">{p.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
