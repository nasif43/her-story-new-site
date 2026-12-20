import React from "react";
import { SisterSubPage } from "./SisterLibraryHub";
import { Search, ArrowLeft } from "lucide-react";

interface SisterLibrarySubNavProps {
  currentPage: SisterSubPage;
  onNavigate: (page: SisterSubPage) => void;
  onGoHome?: () => void;
  onOpenSearch?: () => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  isDark?: boolean;
}

interface NavLink {
  key: SisterSubPage;
  label: string;
  badge?: string;
  badgeColor?: string;
}

const NAV_LINKS: NavLink[] = [
  { key: "hub", label: "Overview" },
  { key: "ai-theatre", label: "AI Theatre", badge: "Live", badgeColor: "#ff1493" },
  { key: "zine-mela", label: "Dhaka Zine Mela & Scene" },
  { key: "women-online", label: "Women Online", badge: "Dot BD", badgeColor: "#2563eb" },
  { key: "reading-community", label: "PINK SHELF", badge: "Archive", badgeColor: "#ff1493" },
];

export const SisterLibrarySubNav: React.FC<SisterLibrarySubNavProps> = ({
  currentPage,
  onNavigate,
  onGoHome,
  searchQuery = "",
  onSearchChange,
  isDark = false,
}) => {
  return (
    <header
      className={`w-full sticky top-0 z-40 transition-colors duration-300 shadow-sm ${
        isDark
          ? "bg-[#0f1117]/95 backdrop-blur-md border-b border-[#232738] text-white"
          : "bg-[#fdf9ef]/95 backdrop-blur-md border-b-2 border-on-surface/20 text-on-surface"
      }`}
    >
      {/* ─────────────────────────────────────────────────────────────
          1. BRANDING, SEARCH & CTA
          ───────────────────────────────────────────────────────────── */}
      <div className="max-w-max-content-width mx-auto px-4 md:px-gutter-desktop py-2.5 sm:py-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-4">
        {/* Brand & Origin Mark */}
        <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-3 w-full sm:w-auto min-w-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {/* Back to HerStory Main Site */}
            {onGoHome && (
              <button
                onClick={onGoHome}
                className={`inline-flex items-center gap-1 min-h-[44px] min-w-[44px] px-2.5 py-1 text-xs font-label-code font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer border shrink-0 ${
                  isDark
                    ? "bg-[#181b24] border-white/20 text-[#c8cde0] hover:text-white hover:border-[#ff1493]"
                    : "bg-white border-on-surface/20 text-on-surface hover:text-[#ff1493] hover:border-[#ff1493]"
                }`}
                title="Return to HerStory Foundation Main Site"
                aria-label="Back to HerStory Main Site"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#ff1493]" />
                <span className="hidden sm:inline">HerStory</span>
              </button>
            )}

            {/* HerStory & Goethe-Institut Double Logo + Sister Library Pink Logo + (Dhaka) */}
            <button
              onClick={() => {
                onNavigate("hub");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2.5 sm:gap-3 text-left cursor-pointer group min-h-[44px] shrink-0"
              aria-label="Sister Library (Dhaka) — HerStory Foundation & Goethe-Institut"
            >
              <span
                className={`inline-flex items-center shrink-0 transition-transform group-hover:scale-[1.02] ${
                  isDark
                    ? "bg-[#fdf9ef] px-2 py-1 rounded-xs border border-white/15"
                    : ""
                }`}
              >
                <img
                  src="/images/sister-library/hsf-gi-logo.png"
                  alt="HerStory Foundation & Goethe-Institut"
                  className="h-8 sm:h-9 md:h-10 w-auto object-contain block"
                />
              </span>

              <span className="flex items-baseline gap-1.5 sm:gap-2">
                <img
                  src="/images/sister-library/sister-library-pink-logo.png"
                  alt="Sister Library"
                  className="h-7 sm:h-8 md:h-9 w-auto object-contain block translate-y-0.5 transition-transform group-hover:scale-[1.02]"
                />
                <span
                  className={`font-display-hero text-lg sm:text-xl md:text-2xl font-bold tracking-tight leading-none transition-colors ${
                    isDark
                      ? "text-white group-hover:text-[#ff69b4]"
                      : "text-on-surface group-hover:text-[#ff1493]"
                  }`}
                >
                  (Dhaka)
                </span>
              </span>
            </button>
          </div>

          {/* Taped Archive Stamp */}
          <div
            className={`hidden lg:inline-flex items-center px-2 py-0.5 font-label-stamp text-[10px] uppercase stamp-rotate-left border shrink-0 ${
              isDark
                ? "bg-[#191d28] border-white/20 text-white/90"
                : "bg-[#f1eee4] border-on-surface/20 text-on-surface"
            }`}
          >
            <span>EST. 2019 • ARCHIVE</span>
          </div>
        </div>

        {/* Search Input & Primary CTA Button */}
        <div className="flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto min-w-0 justify-between sm:justify-end">
          {onSearchChange && (
            <div className="relative min-w-0 flex-1 sm:flex-initial">
              <input
                type="text"
                placeholder="Search the Library Archive"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className={`w-full sm:w-44 md:w-56 lg:w-64 max-w-full min-h-[44px] px-3 py-1.5 pl-8 border rounded-xs text-base sm:text-xs font-label-code focus:outline-none focus:border-[#ff1493] transition-colors ${
                  isDark
                    ? "bg-[#14161d] border-white/40 text-white placeholder:text-white/70"
                    : "bg-[#ffffff] border-on-surface/30 text-on-surface placeholder:text-outline"
                }`}
              />
              <Search
                className={`w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 ${
                  isDark ? "text-white/70" : "text-outline"
                }`}
              />
            </div>
          )}

          <button
            onClick={() => {
              onNavigate("reading-community");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="min-h-[44px] px-3.5 sm:px-4 py-2 bg-[#ff1493] text-[#1c1c16] font-label-code text-xs font-black uppercase tracking-wider border-2 border-on-surface block-shadow-sm hover:translate-x-0.5 hover:translate-y-0.5 active:translate-x-1 active:translate-y-1 transition-all cursor-pointer whitespace-nowrap flex items-center justify-center shrink-0"
          >
            <span className="hidden sm:inline">Pink Shelf Visit</span>
            <span className="sm:hidden">Pink Shelf</span>
          </button>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. ALL MENU ITEMS (Clean Horizontal Tab Row)
          ───────────────────────────────────────────────────────────── */}
      <div
        className={`w-full border-t transition-colors overflow-hidden ${
          isDark
            ? "border-[#232738] bg-[#0c0e14]"
            : "border-on-surface/10 bg-[#f7f3e8]"
        }`}
      >
        <div className="max-w-max-content-width mx-auto px-4 md:px-gutter-desktop">
          <nav className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto no-scrollbar py-2 touch-pan-x">
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.key;
              return (
                <button
                  key={link.key}
                  onClick={() => {
                    onNavigate(link.key);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`relative min-h-[44px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-body-md transition-all cursor-pointer whitespace-nowrap rounded-xs flex items-center gap-2 ${
                    isActive
                      ? isDark
                        ? "font-bold text-white bg-[#191d28] border-2 border-[#ff1493] shadow-[2px_2px_0px_#ff1493]"
                        : "font-bold text-on-surface bg-[#ffffff] border-2 border-on-surface shadow-[2px_2px_0px_#ff1493]"
                      : isDark
                      ? "font-medium text-[#c8cde0] hover:text-white hover:bg-white/10"
                      : "font-medium text-on-surface-variant hover:text-on-surface hover:bg-[#eae5d8]"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span
                      className={`font-label-code text-[9px] px-1.5 py-0.5 rounded-xs font-bold uppercase tracking-wider ${
                        isActive
                          ? "bg-[#ff1493] text-white"
                          : isDark
                          ? "bg-white/15 text-white"
                          : "bg-on-surface/10 text-on-surface"
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
