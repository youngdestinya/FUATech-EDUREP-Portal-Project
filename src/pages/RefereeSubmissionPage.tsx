import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, FileText, Loader2, ShieldCheck, Upload } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { RECRUITMENT_API_BASE } from '../types/recruitment';

interface RefereeInviteInfo {
  refereeName: string;
  titleOrg: string;
  email: string;
  status: string;
  submittedAt?: string | null;
  candidateRefId: string;
  candidateName: string;
  position: string;
  scale: string;
  category: string;
  department?: string;
}

export const RefereeSubmissionPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';

  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState<RefereeInviteInfo | null>(null);
  const [loadError, setLoadError] = useState('');

  const [relationship, setRelationship] = useState('');
  const [recommendation, setRecommendation] = useState('Strongly Recommend');
  const [rating, setRating] = useState(4);
  const [comments, setComments] = useState('');
  const [letterFile, setLetterFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!token) {
      setLoadError('Missing referee verification token. Please use the secure link emailed by the Office of the Registrar.');
      setLoading(false);
      return;
    }
    let active = true;
    const load = async () => {
      try {
        const res = await fetch(`${RECRUITMENT_API_BASE}?referee_token=${encodeURIComponent(token)}`);
        const json = await res.json();
        if (!active) return;
        if (!res.ok || !json?.ok) {
          setLoadError(json?.error || 'This referee link is invalid or has expired.');
        } else {
          setInfo(json.referee);
          if (json.referee?.status === 'Submitted') setSubmitted(true);
        }
      } catch {
        if (active) setLoadError('Could not connect to FUATech Recruitment Verification Service.');
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('token', token);
      fd.append('relationship', relationship.trim());
      fd.append('recommendation', recommendation);
      fd.append('rating', String(rating));
      fd.append('comments', comments.trim());
      if (letterFile) fd.append('referenceLetter', letterFile);

      const res = await fetch(`${RECRUITMENT_API_BASE}?action=referee_submit`, {
        method: 'POST',
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || !json?.ok) {
        setSubmitError(json?.error || 'Could not record your reference report.');
      } else {
        setSubmitted(true);
      }
    } catch {
      setSubmitError('Network error while submitting your confidential reference.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fua-glass-stage min-h-screen">
      <PageHero
        crumbs={[{ label: 'Vacancies', to: '/vacancies' }, { label: 'Confidential Referee Portal' }]}
        badge="Office of the Registrar · Confidential Academic & Professional Reference"
        title="Confidential Referee Submission"
        subtitle="Submit your confidential evaluation directly to the FUATech Appointments & Promotions Committee (A&PC)."
        compact
      />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        {loading ? (
          <div className="fua-glass-card rounded-3xl p-10 text-center text-sm text-[#47594e] flex items-center justify-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-[#004d2b]" />
            Verifying referee invitation token...
          </div>
        ) : loadError ? (
          <div className="fua-glass-card rounded-3xl p-8 text-center space-y-2">
            <h2 className="font-editorial text-xl font-semibold text-[#004d2b]">Verification Link Unavailable</h2>
            <p className="text-sm text-rose-700">{loadError}</p>
          </div>
        ) : submitted ? (
          <div className="fua-glass-card rounded-3xl p-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
            <h2 className="font-editorial text-2xl font-semibold text-[#004d2b]">Confidential Reference Recorded</h2>
            <p className="text-sm text-[#47594e]">
              Thank you, <strong>{info?.refereeName}</strong>. Your confidential report for{' '}
              <strong>{info?.candidateName}</strong> ({info?.candidateRefId}) has been securely logged in the Office of the Registrar vault.
            </p>
          </div>
        ) : (
          info && (
            <form onSubmit={handleSubmit} className="fua-glass-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="p-4 rounded-2xl bg-[#f5f8f6] border border-[#d3e0d7] space-y-1 text-xs">
                <div className="text-[#47594e]">Candidate Under Evaluation</div>
                <div className="font-editorial text-lg font-bold text-[#004d2b]">{info.candidateName}</div>
                <div className="text-[#102419] font-semibold">
                  {info.position} ({info.scale}) · {info.category}
                  {info.department ? ` · Dept. of ${info.department}` : ''}
                </div>
                <div className="font-mono text-[#006B3C]">Ref: {info.candidateRefId}</div>
              </div>

              <div className="text-xs text-[#47594e]">
                Submitting as <strong className="text-[#004d2b]">{info.refereeName}</strong> ({info.titleOrg})
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#004d2b] block">Capacity &amp; Duration Known *</label>
                <input
                  required
                  type="text"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  placeholder="e.g. PhD Supervisor for 5 years / Head of Department (2020–2025)"
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#004d2b] block">Overall Recommendation *</label>
                  <select
                    value={recommendation}
                    onChange={(e) => setRecommendation(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                  >
                    <option value="Strongly Recommend">Strongly Recommend</option>
                    <option value="Recommend">Recommend</option>
                    <option value="Recommend with Reservations">Recommend with Reservations</option>
                    <option value="Do Not Recommend">Do Not Recommend</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#004d2b] block">Overall Rating (1–5) *</label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        className={`flex-1 min-h-[44px] rounded-xl text-sm font-bold cursor-pointer ${
                          rating === n
                            ? 'bg-[#004d2b] text-[#e8b84b]'
                            : 'bg-white border border-[#c5d9cd] text-[#47594e]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#004d2b] block">Confidential Assessment &amp; Character Report *</label>
                <textarea
                  required
                  rows={5}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Comment on the candidate's academic/professional competence, integrity, leadership, and suitability for appointment at FUATech..."
                  className="w-full p-3.5 rounded-xl bg-white border border-[#c5d9cd] text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#004d2b] block">
                  Optional Signed Reference Letter (PDF/DOCX, max 5 MB)
                </label>
                <label className="flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl border border-dashed border-[#006B3C] bg-[#f5f8f6] text-xs font-semibold text-[#004d2b] cursor-pointer">
                  {letterFile ? <FileText className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
                  <span>{letterFile ? letterFile.name : 'Choose optional letterhead reference file'}</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={(e) => setLetterFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>

              {submitError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4 text-[#e8b84b]" />}
                Submit Confidential Reference
              </button>
            </form>
          )
        )}
      </div>
    </div>
  );
};
