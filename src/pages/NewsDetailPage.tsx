import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SiteLink as Link } from '../components/SiteLink';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Copy,
  Edit3,
  Eye,
  FileText,
  Printer,
} from 'lucide-react';
import { useInstitution } from '../context/InstitutionContext';
import { MAIN_SITE_ORIGIN } from '../config/siteConfig';

function renderInlineFormatting(text: string): React.ReactNode {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\+234\d{10})/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-[#004d2b]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="font-semibold text-[#006B3C] hover:text-[#004d2b] underline underline-offset-2 break-all"
        >
          {part}
        </a>
      );
    }
    if (/^\+234\d{10}$/.test(part)) {
      return (
        <a
          key={idx}
          href={`tel:${part}`}
          className="font-semibold text-[#006B3C] hover:text-[#004d2b] underline underline-offset-2"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const FormattedArticleBody: React.FC<{ body: string[] }> = ({ body }) => {
  return (
    <div className="space-y-4 text-[15px] sm:text-base text-[#2c3c33] leading-[1.8]">
      {body.map((rawPara, i) => {
        const para = rawPara.trim();
        if (!para) return null;
        const lines = para
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);

        // 1. Official institutional letterhead block
        if (
          lines.length >= 2 &&
          /^FEDERAL UNIVERSITY OF AGRICULTURE/i.test(lines[0])
        ) {
          return (
            <div
              key={i}
              className="text-center py-4 px-5 rounded-2xl bg-[#f4f8f5] border border-[#c5d9cd] space-y-1"
            >
              <div className="font-editorial text-lg sm:text-xl font-bold text-[#004d2b]">
                {lines[0]}
              </div>
              {lines.slice(1).map((ln, idx) => (
                <div
                  key={idx}
                  className={
                    /OFFICE OF THE REGISTRAR/i.test(ln)
                      ? 'text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-[#8a6112] pt-1'
                      : 'text-xs sm:text-sm font-medium text-[#47594e]'
                  }
                >
                  {ln}
                </div>
              ))}
            </div>
          );
        }

        // 2. Major section headers (e.g., "A. ACADEMIC STAFF POSITIONS" or "## Heading")
        if (
          lines.length === 1 &&
          (/^[A-Z]\.\s+[A-Z0-9\s\-&/]+$/.test(para) || /^##\s+/.test(para))
        ) {
          const clean = para.replace(/^##\s+/, '');
          return (
            <div
              key={i}
              className="mt-7 mb-2 px-4 py-2.5 rounded-xl bg-[#004d2b] text-white font-editorial text-lg sm:text-xl font-semibold tracking-wide flex items-center gap-2.5 shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#e8b84b] shrink-0" />
              <span>{clean}</span>
            </div>
          );
        }

        // 3. Subheadings (e.g., "Qualifications for ...", "ADVERTISEMENT FOR ...", "### ...")
        if (
          lines.length === 1 &&
          (/^Qualifications for /i.test(para) ||
            /^ADVERTISEMENT FOR /i.test(para) ||
            /^###\s+/.test(para))
        ) {
          const clean = para.replace(/^###\s+/, '');
          return (
            <h3
              key={i}
              className="pt-3 pb-1.5 border-b border-[#d3e0d7] font-editorial text-lg sm:text-xl font-bold text-[#004d2b]"
            >
              {clean}
            </h3>
          );
        }

        // 4. Motto band ("...Eco-innovation and Food Sustainability")
        if (lines.length === 1 && /^\.\.\.Eco-innovation/i.test(para)) {
          return (
            <div
              key={i}
              className="mt-6 py-3 px-4 rounded-xl bg-[#004d2b] text-[#e8b84b] text-center text-xs sm:text-sm font-semibold tracking-wide"
            >
              {para}
            </div>
          );
        }

        // 5. Registrar / Official Sign-Off block
        if (
          lines.length >= 2 &&
          lines.length <= 4 &&
          lines.some((l) => /^Registrar$/i.test(l))
        ) {
          return (
            <div
              key={i}
              className="pt-5 mt-4 border-t border-[#d3e0d7] text-center space-y-0.5"
            >
              <div className="font-editorial text-lg font-bold text-[#004d2b]">{lines[0]}</div>
              {lines.slice(1).map((ln, idx) => (
                <div key={idx} className="text-sm font-semibold text-[#47594e]">
                  {renderInlineFormatting(ln)}
                </div>
              ))}
            </div>
          );
        }

        // 6. Important deadline or added-advantage callout
        if (
          lines.length === 1 &&
          (/not later than six \(6\) weeks/i.test(para) ||
            /^Evidence of global visibility/i.test(para))
        ) {
          return (
            <div
              key={i}
              className="px-4 py-3 rounded-xl bg-[#faf6ea] border border-[#C8962A]/45 text-sm sm:text-[15px] font-semibold text-[#004d2b]"
            >
              {para}
            </div>
          );
        }

        // 7. Markdown blockquote
        if (lines.length === 1 && para.startsWith('> ')) {
          return (
            <blockquote
              key={i}
              className="pl-4 py-2 border-l-4 border-[#C8962A] bg-[#faf6ea]/60 rounded-r-xl italic text-[#004d2b]"
            >
              {renderInlineFormatting(para.slice(2))}
            </blockquote>
          );
        }

        // 8. Role qualification item ("i. Professor (CONUASS 7):\nApplicants should..." or "1. Assistant Registrar (CONTISS 9):\n...")
        if (
          lines.length >= 2 &&
          /^(?:[ivx]+\.|[0-9]+\.)\s+.+:\s*$/i.test(lines[0])
        ) {
          return (
            <div
              key={i}
              className="p-4 rounded-xl bg-[#f8fbf9] border border-[#e0ebe4] border-l-4 border-l-[#006B3C] space-y-1"
            >
              <div className="font-bold text-[#004d2b] text-[15px]">
                {lines[0]}
              </div>
              <p className="text-sm sm:text-[15px] text-[#3a4b41] leading-relaxed">
                {renderInlineFormatting(lines.slice(1).join(' '))}
              </p>
            </div>
          );
        }

        // 9. Multi-line structured position or department lists
        if (
          lines.length >= 3 &&
          lines.every((l) => /^(?:\([ivx]+\)|[0-9]+\.|[-•*])\s+/i.test(l))
        ) {
          const isPositionWithScale = lines.every((l) => /\s-\s/.test(l));
          if (isPositionWithScale) {
            return (
              <div
                key={i}
                className="rounded-xl border border-[#d3e0d7] overflow-hidden divide-y divide-[#e5ece7]"
              >
                {lines.map((ln, idx) => {
                  const match = ln.match(/^((?:\([ivx]+\)|[0-9]+\.))\s+(.+?)\s+-\s+(.+)$/i);
                  if (!match) {
                    return (
                      <div key={idx} className="px-4 py-2.5 text-sm bg-white">
                        {ln}
                      </div>
                    );
                  }
                  const [, num, roleName, scale] = match;
                  return (
                    <div
                      key={idx}
                      className={`px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm ${
                        idx % 2 === 1 ? 'bg-[#f7faf8]' : 'bg-white'
                      }`}
                    >
                      <div className="font-semibold text-[#004d2b]">
                        <span className="text-[#525e57] font-mono text-xs mr-2">{num}</span>
                        <span>{roleName}</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-md bg-[#e8f5ee] text-[#004d2b] text-xs font-bold whitespace-nowrap">
                        {scale}
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          }

          // Numbered grid for departments / lists
          return (
            <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {lines.map((ln, idx) => {
                const m = ln.match(/^([0-9]+\.|[-•*])\s+(.+)$/);
                const marker = m ? m[1] : `${idx + 1}.`;
                const text = m ? m[2] : ln;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#f7faf8] border border-[#dce6df] text-sm font-medium text-[#004d2b]"
                  >
                    <span className="text-xs font-bold text-[#006B3C] tabular-nums shrink-0">
                      {marker}
                    </span>
                    <span>{renderInlineFormatting(text)}</span>
                  </div>
                );
              })}
            </div>
          );
        }

        // 10. Multi-line prose / address / bullet instructions (preserve line breaks cleanly)
        if (lines.length > 1) {
          return (
            <div
              key={i}
              className="p-4 rounded-xl bg-[#f7faf8] border border-[#dce6df] space-y-1.5 text-sm sm:text-[15px]"
            >
              {lines.map((ln, idx) => (
                <div
                  key={idx}
                  className={
                    idx === 0 && ln.endsWith(':')
                      ? 'font-bold text-[#004d2b] pb-0.5'
                      : 'text-[#2c3c33] leading-relaxed'
                  }
                >
                  {renderInlineFormatting(ln)}
                </div>
              ))}
            </div>
          );
        }

        return (
          <p key={i} className="leading-[1.85]">
            {renderInlineFormatting(para)}
          </p>
        );
      })}
    </div>
  );
};

export const NewsDetailPage: React.FC<{ forcedSlug?: string }> = ({ forcedSlug }) => {
  const { slug } = useParams();
  const { articles } = useInstitution();
  const [copied, setCopied] = useState(false);

  const targetSlug = forcedSlug || slug;
  const article = articles.find((a) => a.slug === targetSlug) || articles[0];
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const readMinutes = useMemo(() => {
    const words = article.body.join(' ').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(2, Math.ceil(words / 180));
  }, [article.body]);

  const shareUrl = `${MAIN_SITE_ORIGIN}/news/${encodeURIComponent(article.slug)}`;
  const shareTitle = `${article.title} | FUATech Obio Akpa`;

  const xShareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`;
  const liShareHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  const waShareHref = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareTitle} — ${shareUrl}`)}`;
  const fbShareHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;

  const handleCopy = () => {
    try {
      void navigator.clipboard?.writeText(shareUrl);
    } catch {
      // ignore clipboard permission errors on insecure origins
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const extendedGallery = (article as unknown as { gallery?: string[] }).gallery || [];

  return (
    <div className="min-h-screen bg-[#f5f8f6]">
      {/* Dark Forest-Green Architectural Hero Header Band (Overlapped by White Card) */}
      <section className="no-print relative overflow-hidden bg-gradient-to-br from-[#002816] via-[#003c22] to-[#004d2b] text-white pt-8 pb-28 sm:pt-10 sm:pb-36">
        <div className="absolute inset-0 bg-fua-grid opacity-30 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Top Breadcrumbs + Edit in CMS Button */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-emerald-200/80">
              <Link to="/" className="hover:text-[#e8b84b] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-emerald-300/50" />
              <Link to="/media" className="hover:text-[#e8b84b] transition-colors">
                Media &amp; News
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-emerald-300/50" />
              <span className="text-white font-medium">{article.category}</span>
            </nav>

            <Link
              to="/cms"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-semibold text-emerald-100 transition-colors"
            >
              <Edit3 className="w-3 h-3 text-[#e8b84b]" />
              <span>Edit in CMS</span>
            </Link>
          </div>

          {/* Category Pill & Official Dispatch Kicker */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#006B3C]/65 border border-[#e8b84b]/40 text-[11px] font-bold uppercase tracking-wider text-[#e8b84b]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e8b84b]" />
              {article.category}
            </span>
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-emerald-200/75">
              {article.refNo ? `FUATECH REF: ${article.refNo}` : 'FUATECH OFFICIAL DISPATCH'}
            </span>
          </div>

          {/* Editorial Display Headline */}
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.14] text-white">
            {article.title}
          </h1>

          {/* Translucent Author & Social Share Strip */}
          <div className="liquid-glass-dark rounded-2xl p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Author Metadata */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white p-0.5 border border-[#e8b84b]/70 shrink-0">
                <img
                  src="/fuatech-logo.png"
                  alt="FUATech"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="min-w-0 leading-snug">
                <div className="text-xs sm:text-sm font-bold text-white truncate">
                  By {article.author}
                </div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-emerald-100/80">
                  <span>{article.date}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#e8b84b]" />
                    {readMinutes} min read
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="w-3 h-3 text-[#e8b84b]" />
                    {article.views.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Branded Social Share Buttons (X, LinkedIn, WhatsApp, Facebook, Copy Link) */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-200/75 mr-1">
                Share:
              </span>
              <a
                href={xShareHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="px-2.5 py-1.5 rounded-lg bg-[#0d1117] hover:bg-black text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
              >
                <span>𝕏</span>
                <span>Post</span>
              </a>
              <a
                href={liShareHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                className="px-2.5 py-1.5 rounded-lg bg-[#0A66C2] hover:bg-[#08539d] text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
              >
                <span>in</span>
                <span>LinkedIn</span>
              </a>
              <a
                href={waShareHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="px-2.5 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#1fb858] text-[#062516] text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
              >
                <span>WhatsApp</span>
              </a>
              <a
                href={fbShareHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="px-2.5 py-1.5 rounded-lg bg-[#1877F2] hover:bg-[#1360c7] text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
              >
                <span>f</span>
                <span>Share</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                {copied ? <Check className="w-3 h-3 text-[#e8b84b]" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Floating White Editorial Reading Card */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-28 pb-16 relative z-10 space-y-10">
        <article className="bg-white rounded-3xl shadow-2xl border border-[#d3e0d7] p-5 sm:p-8 lg:p-10 space-y-7 fua-print-sheet">
          {/* Rounded Featured Cover Image */}
          <div className="rounded-2xl overflow-hidden border border-[#d3e0d7] shadow-md bg-[#00361e]">
            <img
              src={article.image}
              alt={article.title}
              className="w-full max-h-[460px] object-cover block"
            />
          </div>

          {/* Left-Bordered Lead Excerpt Callout */}
          <div className="rounded-r-2xl bg-[#f2f8f4] border-l-4 border-[#006B3C] px-5 py-4 text-sm sm:text-base text-[#004d2b] font-medium leading-relaxed">
            {article.excerpt}
          </div>

          {/* Editorial Title Repeat & Body Copy */}
          <div className="space-y-5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#004d2b] leading-snug">
              {article.title}
            </h2>

            <FormattedArticleBody body={article.body} />

            {/vacanc|recruit/i.test(`${article.slug} ${article.title}`) && (
              <div className="no-print mt-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#00361e] to-[#004d2b] text-white border border-[#C8962A]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#e8b84b]">
                    Automated Online Application Portal
                  </div>
                  <div className="font-editorial text-xl font-semibold">
                    Ready to apply for a FUATech Staff Vacancy?
                  </div>
                  <p className="text-xs text-emerald-100/85">
                    Submit your Application Letter, CV, and 3 referees online and receive an instant Reference ID.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Link
                    to="/vacancies"
                    className="min-h-[44px] px-5 rounded-xl bg-[#e8b84b] hover:bg-[#d8a73a] text-[#062516] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Apply Online Now</span>
                  </Link>
                  <Link
                    to="/career"
                    className="min-h-[44px] px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <FileText className="w-4 h-4 text-[#e8b84b]" />
                    <span>Interactive Table</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Optional Photo Gallery */}
          {extendedGallery.length > 0 && (
            <div className="pt-4 border-t border-[#d3e0d7] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#006B3C]">
                Event Photo Gallery
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {extendedGallery.map((imgUrl, idx) => (
                  <div key={`${imgUrl}-${idx}`} className="rounded-xl overflow-hidden border border-[#d3e0d7]">
                    <img src={imgUrl} alt={`${article.title} photo ${idx + 1}`} className="w-full h-44 object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Article Footer Actions */}
          <div className="no-print pt-6 border-t border-[#d3e0d7] flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/media"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#006B3C] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Media &amp; News Hub</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[38px] px-3.5 rounded-xl bg-[#f2f8f4] border border-[#c5d9cd] text-[#004d2b] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#e8f5ee] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Dispatch</span>
              </button>
              <Link
                to="/undergraduate-admission"
                className="min-h-[38px] px-4 rounded-xl bg-[#004d2b] hover:bg-[#006B3C] text-white text-xs font-bold inline-flex items-center"
              >
                2026/2027 Admissions Portal
              </Link>
            </div>
          </div>
        </article>

        {/* Related Dispatches Section */}
        <section className="no-print space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-editorial text-2xl font-bold text-[#004d2b]">Related Dispatches</h3>
            <Link to="/media" className="text-xs font-bold text-[#006B3C] hover:underline">
              View All News →
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/news/${r.slug}`}
                className="group fua-glass-card rounded-2xl overflow-hidden flex flex-col"
              >
                <img src={r.image} alt={r.title} className="w-full h-36 object-cover" />
                <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-[#C8962A]">
                      {r.category} · {r.date}
                    </div>
                    <div className="font-editorial text-base font-bold text-[#004d2b] group-hover:text-[#006B3C] leading-snug line-clamp-2">
                      {r.title}
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-[#006B3C] pt-1">Read Dispatch →</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
