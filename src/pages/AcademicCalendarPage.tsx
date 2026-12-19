import React, { useState, useMemo } from 'react';
import {
  Calendar,
  Search,
  Printer,
  Download,
  Share2,
  Plus,
  Trash2,
  Lock,
  Unlock,
  RotateCcw,
  List,
  Clock,
  Check,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useInstitution } from '../context/InstitutionContext';
import { CalendarEvent, FUATECH_IDENTITY } from '../data/institutionalData';

const CATEGORIES: CalendarEvent['category'][] = [
  'Session Commencement',
  'Registration & Penalties',
  'Lectures & Resumption',
  'Semester Examinations',
  'Senate Meetings',
  'Ceremonials & Matriculation',
  'Breaks & Holidays',
  'Revision Weeks',
];

export const AcademicCalendarPage: React.FC = () => {
  const { calendarEvents, addCalendarEvent, deleteCalendarEvent, resetCalendar } = useInstitution();
  const [semester, setSemester] = useState<'ALL' | CalendarEvent['semester']>('ALL');
  const [category, setCategory] = useState<'ALL' | CalendarEvent['category']>('ALL');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'timeline'>('table');
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [copied, setCopied] = useState(false);

  // Admin add-event form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDateRange, setNewDateRange] = useState('');
  const [newSemester, setNewSemester] = useState<CalendarEvent['semester']>('First Semester');
  const [newCategory, setNewCategory] = useState<CalendarEvent['category']>('Senate Meetings');
  const [newVenue, setNewVenue] = useState('Obio Akpa Main Campus');
  const [newDetails, setNewDetails] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return calendarEvents.filter((ev) => {
      if (semester !== 'ALL' && ev.semester !== semester) return false;
      if (category !== 'ALL' && ev.category !== category) return false;
      if (!q) return true;
      return (
        ev.title.toLowerCase().includes(q) ||
        ev.dateRange.toLowerCase().includes(q) ||
        ev.details.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q)
      );
    });
  }, [calendarEvents, semester, category, query]);

  const counts = {
    total: calendarEvents.length,
    first: calendarEvents.filter((e) => e.semester === 'First Semester').length,
    second: calendarEvents.filter((e) => e.semester === 'Second Semester').length,
    senate: calendarEvents.filter((e) => e.semester === 'Statutory Senate').length,
  };

  const handleExportCsv = () => {
    const header = ['Date Range', 'Event Title', 'Semester', 'Category', 'Status', 'Venue', 'Details'];
    const rows = filtered.map((e) => [
      e.dateRange,
      e.title,
      e.semester,
      e.category,
      e.status,
      e.venue || '',
      e.details,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'FUATech-Senate-Academic-Calendar-2026-2027.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText('https://fuatech.edu.ng/academic-calendar');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDateRange.trim()) return;
    addCalendarEvent({
      id: `cal-${Date.now()}`,
      title: newTitle.trim(),
      dateRange: newDateRange.trim(),
      startDate: new Date().toISOString().slice(0, 10),
      semester: newSemester,
      category: newCategory,
      status: 'Upcoming',
      venue: newVenue.trim() || 'Obio Akpa Campus',
      details: newDetails.trim() || 'Ratified by the University Senate.',
    });
    setNewTitle('');
    setNewDateRange('');
    setNewDetails('');
    setShowAddForm(false);
  };

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Academics', to: '/faculties' }, { label: 'Senate Academic Calendar' }]}
        badge="Official Academic Directorate • 2026/2027 Session"
        title="Senate-Approved Academic Calendar (2026/2027)"
        subtitle="Verified institutional schedule of semester resumptions, Form 01 registration windows, matriculation, examinations, and statutory Senate sittings."
        actions={
          <>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Official Senate Document</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-4 py-2.5 rounded-xl bg-white/12 border border-white/25 text-white text-xs font-semibold hover:bg-white/20 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#e8b84b]" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#e8b84b]" /> : <Share2 className="w-4 h-4 text-[#e8b84b]" />}
              <span>{copied ? 'Link Copied' : 'Share Link'}</span>
            </button>
          </>
        }
      />

      {/* Print-Only Formal Senate Masthead */}
      <div className="hidden print:block p-6 border-b-2 border-[#004d2b] text-center space-y-1">
        <img src="/fuatech-logo.png" alt="FUATech" className="w-16 h-16 mx-auto object-contain" />
        <h1 className="font-editorial text-2xl font-bold text-[#004d2b] uppercase">
          {FUATECH_IDENTITY.fullName} (FUATech)
        </h1>
        <p className="text-xs font-semibold text-[#525e57]">{FUATECH_IDENTITY.pmb} • https://fuatech.edu.ng</p>
        <p className="text-sm font-bold text-[#004d2b] pt-1">
          OFFICIAL SENATE-APPROVED ACADEMIC CALENDAR — 2026/2027 ACADEMIC SESSION
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* KPI Summary Cards */}
        <div className="no-print grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Scheduled Events', val: counts.total, sub: 'Full 2026/2027 Year', filter: 'ALL' as const },
            { label: '1st Semester (2026/27)', val: counts.first, sub: 'Oct 2026 – Mar 2027', filter: 'First Semester' as const },
            { label: '2nd Semester (2026/27)', val: counts.second, sub: 'Mar 2027 – Oct 2027', filter: 'Second Semester' as const },
            { label: 'Statutory Senate Meetings', val: counts.senate, sub: 'Scheduled Regular Sittings', filter: 'Statutory Senate' as const },
          ].map((k) => (
            <button
              key={k.label}
              type="button"
              onClick={() => setSemester(k.filter)}
              className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
                semester === k.filter
                  ? 'bg-[#004d2b] text-white border-[#004d2b]'
                  : 'bg-white text-[#1a1a1a] border-[#d9dfd9] hover:border-[#006B3C]'
              }`}
            >
              <div className={`text-xs font-semibold ${semester === k.filter ? 'text-[#e8b84b]' : 'text-[#525e57]'}`}>
                {k.label}
              </div>
              <div className="font-editorial text-3xl font-bold tabular-nums mt-1">{k.val}</div>
              <div className={`text-[11px] mt-0.5 ${semester === k.filter ? 'text-emerald-100/80' : 'text-[#525e57]'}`}>
                {k.sub}
              </div>
            </button>
          ))}
        </div>

        {/* Filter & Controls Toolbar */}
        <div className="no-print p-4 rounded-2xl bg-white border border-[#d9dfd9] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[260px]">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[#525e57] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search milestone, date, or keyword..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-xs sm:text-sm focus:border-[#006B3C] focus:outline-none"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as 'ALL' | CalendarEvent['category'])}
              className="px-3 py-2 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-xs font-semibold focus:border-[#006B3C] focus:outline-none"
            >
              <option value="ALL">All Event Types</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            {(semester !== 'ALL' || category !== 'ALL' || query) && (
              <button
                type="button"
                onClick={() => {
                  setSemester('ALL');
                  setCategory('ALL');
                  setQuery('');
                }}
                className="px-3 py-2 rounded-xl border border-[#d9dfd9] text-xs font-semibold text-[#525e57] hover:text-[#004d2b] inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl border border-[#d9dfd9] p-0.5 bg-[#f5f5f2] text-xs font-bold">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1 cursor-pointer ${
                  viewMode === 'table' ? 'bg-[#004d2b] text-white' : 'text-[#525e57]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Table</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('timeline')}
                className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1 cursor-pointer ${
                  viewMode === 'timeline' ? 'bg-[#004d2b] text-white' : 'text-[#525e57]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Timeline</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAdminUnlocked(!adminUnlocked)}
              className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border cursor-pointer ${
                adminUnlocked
                  ? 'bg-[#faf3e1] text-[#004d2b] border-[#C8962A]'
                  : 'bg-[#f5f5f2] text-[#525e57] border-[#d9dfd9] hover:text-[#004d2b]'
              }`}
            >
              {adminUnlocked ? <Unlock className="w-3.5 h-3.5 text-[#C8962A]" /> : <Lock className="w-3.5 h-3.5" />}
              <span>{adminUnlocked ? 'Senate Admin Active' : 'Senate Admin'}</span>
            </button>
          </div>
        </div>

        {/* Senate Admin Panel */}
        {adminUnlocked && (
          <div className="no-print p-5 rounded-2xl bg-[#faf3e1] border border-[#C8962A]/60 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-[#004d2b]">Senate Academic Calendar Management</div>
                <div className="text-[11.5px] text-[#525e57]">Add statutory events or restore baseline 2026/2027 Senate calendar.</div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="px-3.5 py-2 rounded-lg bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Event</span>
                </button>
                <button
                  type="button"
                  onClick={resetCalendar}
                  className="px-3.5 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs font-bold text-[#004d2b] cursor-pointer"
                >
                  Restore Baseline
                </button>
              </div>
            </div>

            {showAddForm && (
              <form onSubmit={handleAddEvent} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-[#C8962A]/30">
                <input
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Event title *"
                  className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs"
                />
                <input
                  required
                  value={newDateRange}
                  onChange={(e) => setNewDateRange(e.target.value)}
                  placeholder="Date range (e.g. Thu, 20 May 2027) *"
                  className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs"
                />
                <select
                  value={newSemester}
                  onChange={(e) => setNewSemester(e.target.value as CalendarEvent['semester'])}
                  className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs"
                >
                  <option value="First Semester">First Semester</option>
                  <option value="Second Semester">Second Semester</option>
                  <option value="Statutory Senate">Statutory Senate</option>
                </select>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as CalendarEvent['category'])}
                  className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input
                  value={newVenue}
                  onChange={(e) => setNewVenue(e.target.value)}
                  placeholder="Venue"
                  className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs"
                />
                <input
                  value={newDetails}
                  onChange={(e) => setNewDetails(e.target.value)}
                  placeholder="Event notes / directive"
                  className="px-3 py-2 rounded-lg bg-white border border-[#d9dfd9] text-xs"
                />
                <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#004d2b] text-white text-xs font-bold hover:bg-[#006B3C] cursor-pointer"
                  >
                    Publish to Calendar
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Table View */}
        {viewMode === 'table' ? (
          <div className="overflow-x-auto rounded-2xl border border-[#d9dfd9] bg-white print-only-sheet">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#004d2b] text-white">
                  <th className="py-3.5 px-4 font-bold">Date / Period</th>
                  <th className="py-3.5 px-4 font-bold">Academic Milestone &amp; Notes</th>
                  <th className="py-3.5 px-4 font-bold">Semester</th>
                  <th className="py-3.5 px-4 font-bold">Category</th>
                  <th className="py-3.5 px-4 font-bold">Status</th>
                  {adminUnlocked && <th className="no-print py-3.5 px-4 font-bold text-right">Action</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eceee9]">
                {filtered.map((ev) => (
                  <tr key={ev.id} className="hover:bg-[#f5f5f2] align-top">
                    <td className="py-3.5 px-4 font-mono text-xs font-bold text-[#004d2b] whitespace-nowrap">
                      {ev.dateRange}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[#1a1a1a]">{ev.title}</div>
                      <div className="text-xs text-[#525e57] mt-0.5">{ev.details}</div>
                      {ev.venue && <div className="text-[11px] text-[#006B3C] font-semibold mt-0.5">Venue: {ev.venue}</div>}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs font-semibold text-[#525e57]">{ev.semester}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-[#e8f5ee] text-[#006B3C] text-[11px] font-bold">
                        {ev.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          ev.status === 'Active'
                            ? 'bg-[#C8962A] text-[#0a1a10]'
                            : ev.status === 'Completed'
                            ? 'bg-[#eceee9] text-[#525e57]'
                            : 'bg-[#e8f5ee] text-[#004d2b]'
                        }`}
                      >
                        {ev.status}
                      </span>
                    </td>
                    {adminUnlocked && (
                      <td className="no-print py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => deleteCalendarEvent(ev.id)}
                          className="p-1.5 rounded-lg text-red-700 hover:bg-red-50 cursor-pointer"
                          title="Delete event"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Timeline View */
          <div className="space-y-3 border-l-2 border-[#006B3C]/30 pl-5 ml-2">
            {filtered.map((ev) => (
              <div key={ev.id} className="relative p-5 rounded-2xl bg-white border border-[#d9dfd9]">
                <span className="absolute -left-[29px] top-6 w-3.5 h-3.5 rounded-full bg-[#C8962A] border-2 border-white shadow-xs" />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
                  <span className="font-mono font-bold text-[#006B3C]">{ev.dateRange}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#e8f5ee] text-[#004d2b] font-bold text-[11px]">{ev.category}</span>
                    <span className="text-[11px] font-semibold text-[#525e57]">{ev.semester}</span>
                  </div>
                </div>
                <h3 className="font-editorial text-lg font-semibold text-[#004d2b]">{ev.title}</h3>
                <p className="text-xs text-[#525e57] mt-1 leading-relaxed">{ev.details}</p>
              </div>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="p-10 text-center rounded-2xl bg-white border border-[#d9dfd9] space-y-2">
            <Calendar className="w-8 h-8 text-[#C8962A] mx-auto" />
            <div className="font-editorial text-xl font-semibold text-[#004d2b]">No Academic Events Match Your Search</div>
            <p className="text-xs text-[#525e57]">Try adjusting your keyword, category, or semester filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};
