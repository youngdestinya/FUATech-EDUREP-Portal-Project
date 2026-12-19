import React from 'react';
import { User } from 'lucide-react';

interface OfficialPortraitPlaceholderProps {
  name: string;
  roleLabel: string;
  size?: 'md' | 'lg';
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/\b(Prof\.|Dr\.|Engr\.|Arc\.|Barr\.|Rev\.|Mrs\.|Mr\.|Ms\.|Head of Department|Ag\.|MNIA|FNSE|FNCS|MCPN)\b/gi, '')
    .replace(/[^a-zA-Z\s]/g, ' ')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'FUA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const OfficialPortraitPlaceholder: React.FC<OfficialPortraitPlaceholderProps> = ({
  name,
  roleLabel,
  size = 'lg',
}) => {
  const initials = getInitials(name);
  const dims = size === 'lg' ? 'w-40 h-48 sm:w-44 sm:h-52' : 'w-32 h-38 sm:w-36 sm:h-44';

  return (
    <div
      className={`${dims} shrink-0 rounded-2xl overflow-hidden border-2 border-[#006B3C]/25 bg-gradient-to-b from-[#00361e] via-[#004d2b] to-[#002916] text-white flex flex-col items-center justify-between p-3.5 shadow-md relative`}
      aria-label={`${roleLabel} official portrait placeholder`}
    >
      {/* FUATech Crest Badge */}
      <img
        src="/fuatech-logo.png"
        alt=""
        aria-hidden="true"
        className="w-8 h-8 rounded-full bg-white/95 p-0.5 object-contain self-end shadow-sm"
      />

      <div className="flex flex-col items-center text-center my-auto">
        <div className="w-16 h-16 rounded-full bg-white/15 border border-[#e8b84b]/60 flex items-center justify-center relative">
          <User className="w-8 h-8 text-emerald-100/85" />
          <span className="absolute -bottom-1.5 px-2 py-0.5 rounded-full bg-[#e8b84b] text-[#062516] text-[10px] font-extrabold tracking-wider">
            {initials}
          </span>
        </div>
      </div>

      <div className="w-full text-center pt-2 border-t border-white/15">
        <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8b84b] truncate">
          {roleLabel}
        </div>
        <div className="text-[10px] text-emerald-100/80">Official Portrait</div>
      </div>
    </div>
  );
};
