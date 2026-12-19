import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import { Newspaper, Image as ImageIcon, Video, FileText, Eye, ArrowRight, PenSquare, Mail, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useInstitution } from '../context/InstitutionContext';

type MediaTab = 'news' | 'press' | 'gallery' | 'videos' | 'bulletins';

const PHOTO_ALBUMS = [
  {
    id: 'alb-1',
    title: 'Obio Akpa Senate Building & Campus Masterplan Showcase',
    date: 'Dec 2026',
    image: '/images/campus-senate.jpg',
    caption: 'Architectural daylight view of FUATech’s administrative and innovation complex in Obio Akpa.',
  },
  {
    id: 'alb-2',
    title: '25-Hectare Smart Hydroponics & Agritech Research Lab',
    date: 'Nov 2026',
    image: '/images/smart-agritech-lab.jpg',
    caption: 'Students and faculty researchers calibrating precision IoT sensors inside the Obio Akpa smart greenhouse.',
  },
  {
    id: 'alb-3',
    title: 'FUATech Official Branding & Institutional Launch Banner',
    date: 'Nov 2026',
    image: '/fuatech-banner.jpg',
    caption: 'Official ceremonial banner celebrating Eco-innovation & Food Sustainability.',
  },
];

const VIDEO_BROADCASTS = [
  {
    id: 'vid-1',
    title: 'Vice-Chancellor’s Address on FUATech’s Smart Agriculture & EduERP Vision',
    duration: '12:40',
    date: '04 Dec 2026',
    thumb: '/images/campus-senate.jpg',
    summary: 'Prof. Joseph Essien outlines FUATech’s pioneer roadmap uniting 7 faculties, 25-hectare smart farm operations, and 100% digital EduERP governance.',
  },
  {
    id: 'vid-2',
    title: 'Inside the Obio Akpa Hydroponics, Solar Drip & Edge AI Innovation Lab',
    duration: '08:15',
    date: '22 Nov 2026',
    thumb: '/images/smart-agritech-lab.jpg',
    summary: 'Field documentary showcasing CRAIR and CRAFT teams deploying solar irrigation and offline cassava diagnostics.',
  },
];

export const MediaPage: React.FC<{ forcedTab?: MediaTab }> = ({ forcedTab }) => {
  const { tab } = useParams();
  const { articles } = useInstitution();
  const [activeTab, setActiveTab] = useState<MediaTab>(forcedTab || (tab as MediaTab) || 'news');
  const [lightbox, setLightbox] = useState<(typeof PHOTO_ALBUMS)[0] | null>(null);

  useEffect(() => {
    if (forcedTab) setActiveTab(forcedTab);
    else if (tab && ['news', 'press', 'gallery', 'videos', 'bulletins'].includes(tab)) {
      setActiveTab(tab as MediaTab);
    }
  }, [forcedTab, tab]);

  const pressArticles = articles.filter((a) => a.category === 'Press Release' || a.category === 'Official Circular');
  const bulletinArticles = articles.filter((a) => a.category === 'Bulletin' || a.category === 'Official Circular');

  return (
    <div className="bg-[#f5f5f2]">
      <PageHero
        crumbs={[{ label: 'Media & Communications Hub' }]}
        badge="Directorate of Information, Protocol & Public Relations"
        title="FUATech Media, News & Official Bulletins"
        subtitle="Verified institutional news, Vice-Chancellor press statements, Senate circulars, campus photo archives, and quarterly digests."
        actions={
          <>
            <Link
              to="/cms"
              className="px-4 py-2.5 rounded-xl bg-[#C8962A] text-[#0a1a10] text-xs font-bold hover:bg-[#e8b84b] inline-flex items-center gap-1.5"
            >
              <PenSquare className="w-4 h-4" />
              <span>CMS Publishing Suite</span>
            </Link>
            <a
              href="mailto:media@fuatech.edu.ng"
              className="px-4 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 inline-flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4 text-[#e8b84b]" />
              <span>media@fuatech.edu.ng</span>
            </a>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Media Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#d9dfd9] pb-3">
          {(
            [
              ['news', 'All News & Stories', Newspaper],
              ['press', 'Press Releases & Circulars', FileText],
              ['gallery', 'Photo Gallery', ImageIcon],
              ['videos', 'Video Broadcasts', Video],
              ['bulletins', 'FUATech Bulletins', FileText],
            ] as [MediaTab, string, React.ElementType][]
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                activeTab === id
                  ? 'bg-[#004d2b] text-white'
                  : 'bg-white border border-[#d9dfd9] text-[#525e57] hover:text-[#004d2b]'
              }`}
            >
              <Icon className="w-4 h-4 text-[#C8962A]" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {(activeTab === 'news' || activeTab === 'press' || activeTab === 'bulletins') && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(activeTab === 'news' ? articles : activeTab === 'press' ? pressArticles : bulletinArticles).map((art) => (
              <Link
                key={art.slug}
                to={`/news/${art.slug}`}
                className="group rounded-2xl bg-white border border-[#d9dfd9] overflow-hidden hover:border-[#006B3C] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 overflow-hidden bg-[#004d2b]">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-[#e8f5ee] text-[#006B3C] font-bold">{art.category}</span>
                      <span className="text-[#525e57]">{art.date}</span>
                    </div>
                    <h2 className="font-editorial text-xl font-semibold text-[#004d2b] group-hover:text-[#006B3C] leading-snug">
                      {art.title}
                    </h2>
                    <p className="text-xs text-[#525e57] leading-relaxed line-clamp-3">{art.excerpt}</p>
                  </div>
                </div>
                <div className="px-5 py-3 border-t border-[#eceee9] flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 text-[#525e57]">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{art.views.toLocaleString()}</span>
                  </span>
                  <span className="font-bold text-[#006B3C] inline-flex items-center gap-1">
                    <span>Read Full Dispatch</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C8962A]" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="grid md:grid-cols-3 gap-5">
            {PHOTO_ALBUMS.map((alb) => (
              <button
                key={alb.id}
                type="button"
                onClick={() => setLightbox(alb)}
                className="text-left group rounded-2xl bg-white border border-[#d9dfd9] overflow-hidden hover:border-[#006B3C] cursor-pointer"
              >
                <div className="h-56 overflow-hidden">
                  <img src={alb.image} alt={alb.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4 space-y-1">
                  <div className="text-[11px] font-bold text-[#C8962A]">{alb.date} • Official Archive</div>
                  <h3 className="font-editorial text-lg font-semibold text-[#004d2b]">{alb.title}</h3>
                  <p className="text-xs text-[#525e57]">{alb.caption}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'videos' && (
          <div className="grid md:grid-cols-2 gap-6">
            {VIDEO_BROADCASTS.map((v) => (
              <div key={v.id} className="rounded-2xl bg-white border border-[#d9dfd9] overflow-hidden">
                <div className="relative h-56 bg-[#004d2b]">
                  <img src={v.thumb} alt={v.title} className="w-full h-full object-cover opacity-80" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="px-4 py-2 rounded-full bg-[#C8962A] text-[#0a1a10] text-xs font-bold shadow-lg inline-flex items-center gap-2">
                      <Video className="w-4 h-4" />
                      <span>Official Broadcast • {v.duration}</span>
                    </span>
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <div className="text-[11px] font-bold text-[#006B3C]">{v.date} • FUATech Media Studio</div>
                  <h3 className="font-editorial text-xl font-semibold text-[#004d2b]">{v.title}</h3>
                  <p className="text-xs text-[#525e57] leading-relaxed">{v.summary}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 bg-[#004d2b] text-white flex items-center justify-between">
              <span className="font-editorial text-lg font-semibold">{lightbox.title}</span>
              <button type="button" onClick={() => setLightbox(null)} className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <img src={lightbox.image} alt={lightbox.title} className="w-full max-h-[70vh] object-contain bg-[#0a1a10]" />
            <div className="p-4 text-xs text-[#525e57]">{lightbox.caption}</div>
          </div>
        </div>
      )}
    </div>
  );
};
