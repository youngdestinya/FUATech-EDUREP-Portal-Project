import React, { useState } from 'react';
import { Trophy, CheckCircle2, MapPin, Calendar, Mail, Users } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SPORTS_DISCIPLINES } from '../data/institutionalData';

export const SportsPage: React.FC = () => {
  const [selectedSport, setSelectedSport] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [matric, setMatric] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedSport(null);
      setName('');
      setMatric('');
    }, 2400);
  };

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Campus Life', to: '/sad' }, { label: 'Sports Centre' }]}
        badge="NUGA Accredited • Vice-Chancellor’s Cup • 10 Sporting Disciplines"
        title="FUATech Sports Centre & Athletic Complex"
        subtitle="Fostering physical wellness, inter-faculty camaraderie, teamwork, and national collegiate competitiveness at Obio Akpa."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Highlight Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: 'NUGA', label: 'Accredited Federal University' },
            { num: 'VC Cup', label: 'Annual Inter-Faculty Championship' },
            { num: '10+', label: 'Active Sporting Disciplines' },
            { num: '100% Free', label: 'For All FUATech Students & Staff' },
          ].map((m) => (
            <div key={m.label} className="p-5 rounded-2xl bg-white border border-[#d9dfd9]">
              <div className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b]">{m.num}</div>
              <div className="text-xs text-[#525e57] mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Leadership Vision */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#004d2b] text-white grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#e8b84b]">
              <Trophy className="w-4 h-4" />
              <span>Vice-Chancellor’s Vision for Campus Athletics</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
              “Tertiary Education Must Offer Intellectual Rigour, Practical Skill &amp; Athletic Character.”
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85">
              — Prof. Joseph Essien, Vice-Chancellor, FUATech Obio Akpa. Sports Unit Desk:{' '}
              <a href="mailto:sports@fuatech.edu.ng" className="text-[#e8b84b] font-bold underline">
                sports@fuatech.edu.ng
              </a>
            </p>
          </div>
          <div className="lg:col-span-4 space-y-2 text-xs">
            <div className="p-4 rounded-xl bg-white/10 space-y-1.5">
              <div className="font-bold text-[#e8b84b]">Saturday Community Aerobics</div>
              <div className="text-emerald-100">Every Saturday • 6:30 AM at Ceremonial Quadrangle</div>
            </div>
          </div>
        </div>

        {/* 10 Disciplines Grid */}
        <div className="space-y-4">
          <div>
            <div className="text-xs font-bold text-[#C8962A]">Varsity Teams &amp; Recreational Clubs</div>
            <h2 className="font-editorial text-3xl font-semibold text-[#004d2b]">10 Sporting Disciplines &amp; Leagues</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SPORTS_DISCIPLINES.map((sp) => (
              <div key={sp.name} className="p-5 rounded-2xl bg-white border border-[#d9dfd9] flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-[#e8f5ee] text-[#006B3C] text-[11px] font-bold">
                    {sp.flagship}
                  </span>
                  <h3 className="font-editorial text-xl font-semibold text-[#004d2b]">{sp.name}</h3>
                  <div className="space-y-1 text-xs text-[#525e57]">
                    <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#C8962A]" /><span>{sp.venue}</span></div>
                    <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#006B3C]" /><span>{sp.schedule}</span></div>
                    <div className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-[#006B3C]" /><span>{sp.coach}</span></div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSport(sp.name)}
                  className="w-full py-2.5 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] hover:bg-[#006B3C] hover:text-white hover:border-[#006B3C] text-xs font-bold text-[#004d2b] transition-colors cursor-pointer"
                >
                  Sign Up / Join Training
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sign Up Modal */}
      {selectedSport && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-[#d9dfd9] shadow-2xl space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#004d2b]">Join {selectedSport}</h3>
            {submitted ? (
              <div className="p-4 rounded-xl bg-[#e8f5ee] text-[#004d2b] text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#006B3C]" />
                <span>Registration logged with FUATech Sports Unit! Report at next scheduled training session.</span>
              </div>
            ) : (
              <form onSubmit={handleJoin} className="space-y-3">
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-sm"
                />
                <input
                  required
                  value={matric}
                  onChange={(e) => setMatric(e.target.value)}
                  placeholder="Matric No. or Staff ID *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f5f5f2] border border-[#d9dfd9] text-sm font-mono"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSport(null)}
                    className="px-4 py-2 rounded-xl border border-[#d9dfd9] text-xs font-bold text-[#525e57] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#006B3C] text-white text-xs font-bold hover:bg-[#004d2b] cursor-pointer"
                  >
                    Confirm Club Sign-Up
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
