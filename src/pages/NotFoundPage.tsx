import React from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { Home, Compass, Search } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-16 bg-[#f5f5f2]">
      <div className="max-w-lg w-full p-8 rounded-2xl bg-white border border-[#d9dfd9] text-center space-y-5 shadow-xs">
        <img src="/fuatech-logo.png" alt="FUATech" className="w-16 h-16 mx-auto object-contain" />
        <div className="space-y-1">
          <div className="text-xs font-mono font-bold text-[#C8962A]">HTTP 404 • PAGE NOT FOUND</div>
          <h1 className="font-editorial text-3xl font-semibold text-[#004d2b]">This FUATech Page Could Not Be Located</h1>
          <p className="text-xs sm:text-sm text-[#525e57]">
            The address may have moved or been mistyped. Explore our main university hub, degree programmes, or Enterprise EduERP below.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5 pt-2">
          <Link to="/" className="px-4 py-2.5 rounded-xl bg-[#006B3C] text-white text-xs font-bold inline-flex items-center gap-1.5">
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link to="/portals" className="px-4 py-2.5 rounded-xl bg-[#e8f5ee] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            <span>Portals Hub</span>
          </Link>
          <Link to="/sitemap" className="px-4 py-2.5 rounded-xl border border-[#d9dfd9] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5">
            <Search className="w-4 h-4" />
            <span>Full Sitemap</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
