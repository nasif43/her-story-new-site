import React, { useState, useEffect } from 'react';
import { Search, Menu, X, Sparkles, Ticket } from 'lucide-react';
import { NavTab } from '../types';
import { LADYLAND_CONFIG } from '../config/ladylandConfig';

interface HeaderProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenSearch: () => void;
  ladylandLang?: 'EN' | 'BN';
  onToggleLadylandLang?: (lang: 'EN' | 'BN') => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  ladylandLang,
  onToggleLadylandLang
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems: { id: NavTab; label: string; isHighlight?: boolean; isRainbow?: boolean }[] = [
    { id: 'dreams', label: 'Dreams' },
    { id: 'books', label: 'Books' },
    { id: 'reflections', label: 'Reflections' },
    { id: 'sister-library', label: 'Sister Library', isRainbow: true },
    { id: 'ladyland', label: 'Project Ladyland 2026', isHighlight: true }
  ];

  const ladylandSectionLinks: { href: string; labelEn: string; labelBn: string }[] = [
    { href: '#section-video', labelEn: 'Preview', labelBn: 'প্রিভিউ' },
    { href: '#section-vote', labelEn: 'The Vote', labelBn: 'ভোট' },
    { href: '#section-imagining', labelEn: 'Imagining', labelBn: 'স্বপ্নের লেডিল্যান্ড' },
    { href: '#section-gallery', labelEn: 'Gallery', labelBn: 'গ্যালারি' },
    { href: '#section-synopsis', labelEn: 'Reimagining', labelBn: 'নতুন ভাবনা' },
    { href: '#section-cast', labelEn: 'Dreamers', labelBn: 'অভিনয়শিল্পী' },
    { href: '#section-dreamer-kit', labelEn: 'Dreamer Kit', labelBn: 'ড্রিমার কিট' }
  ];

  const handleNavClick = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTicketsClick = () => {
    setMobileMenuOpen(false);
    if (activeTab === 'ladyland') {
      document.getElementById('section-story')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActiveTab('ladyland');
      setTimeout(() => {
        document.getElementById('section-story')?.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    }
  };

  return (
    <header className="backdrop-blur-xl bg-[#0c0d10]/85 w-full h-20 z-50 sticky top-0 border-b border-white/10 shadow-md transition-colors text-white">
      <div className="w-full max-w-7xl mx-auto h-full flex justify-between items-center px-4 md:px-12">
        {/* Logo / Brand Home Link */}
        <button
          onClick={() => handleNavClick('home')}
          className="min-h-[48px] h-16 md:h-20 py-1 flex items-center text-left focus:outline-none group cursor-pointer"
          aria-label="HerStory Foundation Home"
        >
          <img
            alt="HerStory Foundation & Publications"
            className="h-14 md:h-16 lg:h-18 w-auto object-contain transition-transform group-hover:scale-[1.03]"
            src="/images/herstory-logo-white.png"
          />
        </button>

        {/* Desktop Navigation */}
        {activeTab === 'ladyland' ? (
          <nav className="hidden lg:flex gap-6 lg:gap-8 items-center font-space text-sm lg:text-base font-medium tracking-wide">
            {ladylandSectionLinks.map((sec) => (
              <a
                key={sec.href}
                href={sec.href}
                className="text-[#c4c5da] hover:text-[#b9c3ff] transition-colors cursor-pointer"
              >
                {ladylandLang === 'EN' ? sec.labelEn : sec.labelBn}
              </a>
            ))}
          </nav>
        ) : (
          <nav className="hidden lg:flex gap-7 items-center font-sans-ui">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              if (item.isHighlight) {
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`min-h-[44px] text-base md:text-lg font-bold flex items-center gap-2 px-4 py-2 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#141414] shadow-sm scale-105'
                        : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full animate-pulse-dot ${isActive ? 'bg-[#141414]' : 'bg-[#38bdf8]'}`} />
                    {item.label}
                  </button>
                );
              }

              if (item.isRainbow) {
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`min-h-[44px] text-base md:text-lg font-bold tracking-wide transition-all duration-200 cursor-pointer flex items-center gap-1.5 px-3.5 py-1.5 rounded-full hover:bg-white/10 ${
                      isActive
                        ? 'bg-white/20 font-bold border border-[#ff69b4]/70 shadow-xs text-white'
                        : 'text-white hover:text-white'
                    }`}
                    title="Sister Library (Dhaka) Archive"
                  >
                    <Sparkles className="w-4 h-4 text-[#ff69b4] animate-sparkle shrink-0" />
                    <span className="rainbow-text-gradient font-bold tracking-wide">
                      {item.label}
                    </span>
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`min-h-[44px] text-base md:text-lg font-bold tracking-wide transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white border-b-2 border-white pb-0.5'
                      : 'text-white hover:text-white/80'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Action Controls: Tickets (when upcoming), Language, Search & Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          {LADYLAND_CONFIG.SHOW_UPCOMING_PERFORMANCES && (
            <button
              onClick={handleTicketsClick}
              className="hidden sm:inline-flex min-h-[40px] px-4 py-1.5 rounded-full bg-[#D64E0E] hover:bg-[#b53e08] text-white font-sans-ui text-xs sm:text-sm font-bold uppercase tracking-wider items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(214,78,14,0.35)] hover:shadow-[0_0_20px_rgba(214,78,14,0.55)] cursor-pointer shrink-0"
            >
              <Ticket className="w-4 h-4 shrink-0" />
              <span>{activeTab === 'ladyland' && ladylandLang === 'BN' ? 'টিকিট' : 'Tickets'}</span>
            </button>
          )}

          {/* Language Switcher for Ladyland */}
          {activeTab === 'ladyland' && onToggleLadylandLang && ladylandLang && (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 font-space text-xs sm:text-sm shadow-inner">
              <button
                onClick={() => onToggleLadylandLang('EN')}
                className={`min-h-[40px] px-2 flex items-center justify-center font-bold transition-colors cursor-pointer ${
                  ladylandLang === 'EN'
                    ? 'text-[#b9c3ff] drop-shadow-[0_0_8px_rgba(185,195,255,0.8)]'
                    : 'text-white/60 hover:text-white'
                }`}
                aria-label="Switch to English"
              >
                EN
              </button>
              <span className="opacity-30">/</span>
              <button
                onClick={() => onToggleLadylandLang('BN')}
                className={`min-h-[40px] px-2 flex items-center justify-center font-bold transition-colors cursor-pointer ${
                  ladylandLang === 'BN'
                    ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]'
                    : 'text-white/60 hover:text-white'
                }`}
                aria-label="Switch to Bangla"
              >
                বাংলা
              </button>
            </div>
          )}

          <button
            onClick={onOpenSearch}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            aria-label="Search HerStory Foundation"
            title="Search HerStory Foundation (Cmd+K)"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden absolute top-20 left-0 w-full bg-[#0c0d10]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl p-6 flex flex-col gap-3 font-sans-ui z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain"
        >
          {LADYLAND_CONFIG.SHOW_UPCOMING_PERFORMANCES && (
            <button
              onClick={handleTicketsClick}
              className="w-full min-h-[44px] bg-[#D64E0E] hover:bg-[#b53e08] text-white py-2.5 px-4 rounded-full font-sans-ui text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(214,78,14,0.35)]"
            >
              <Ticket className="w-4 h-4 shrink-0" />
              <span>{activeTab === 'ladyland' && ladylandLang === 'BN' ? 'টিকিট ও নিবন্ধন' : 'Get Tickets'}</span>
            </button>
          )}
          {activeTab === 'ladyland' ? (
            <>
              <button
                onClick={() => handleNavClick('home')}
                className="text-left min-h-[44px] flex items-center px-3 py-2 text-base font-medium rounded-xs hover:bg-white/10 text-white/80 transition-colors"
              >
                ← Return to HerStory Home
              </button>
              <div className="text-xs uppercase font-space tracking-wider text-[#b9c3ff] px-3 pt-2 font-bold">
                Project Ladyland Sections
              </div>
              {ladylandSectionLinks.map((sec) => (
                <a
                  key={sec.href}
                  href={sec.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-left min-h-[44px] flex items-center px-3 py-2 text-base font-medium rounded-xs hover:bg-white/10 text-white/90 hover:text-white transition-colors"
                >
                  {ladylandLang === 'EN' ? sec.labelEn : sec.labelBn}
                </a>
              ))}
            </>
          ) : (
            <>
              <button
                onClick={() => handleNavClick('home')}
                aria-current={activeTab === 'home' ? 'page' : undefined}
                className={`text-left min-h-[44px] flex items-center px-3 py-2 text-base font-medium rounded-xs hover:bg-white/10 transition-colors ${
                  activeTab === 'home' ? 'text-white font-bold bg-white/10' : 'text-white/80'
                }`}
              >
                Home Overview
              </button>
              {navItems.map((item) => {
                if (item.isRainbow) {
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      aria-current={activeTab === item.id ? 'page' : undefined}
                      className={`text-left min-h-[44px] px-3 py-2 text-base font-medium flex items-center gap-2 rounded-xs hover:bg-white/10 transition-colors ${
                        activeTab === item.id ? 'font-bold text-white bg-white/10 border border-[#ff69b4]/50' : 'text-white/90'
                      }`}
                    >
                      <Sparkles className="w-4 h-4 text-[#ff69b4] animate-sparkle shrink-0" />
                      <span className="rainbow-text-gradient font-bold tracking-wide">
                        {item.label}
                      </span>
                    </button>
                  );
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={activeTab === item.id ? 'page' : undefined}
                    className={`text-left min-h-[44px] px-3 py-2 text-base font-medium flex items-center justify-between rounded-xs hover:bg-white/10 transition-colors ${
                      activeTab === item.id ? 'text-white font-bold bg-white/10' : 'text-white/80'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.isHighlight && (
                      <span className="w-2 h-2 bg-[#38bdf8] rounded-full animate-pulse-dot" />
                    )}
                  </button>
                );
              })}
            </>
          )}

          {/* Mobile Drawer Language Switcher for Ladyland */}
          {activeTab === 'ladyland' && onToggleLadylandLang && ladylandLang && (
            <div className="pt-2 mt-1 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs uppercase font-space tracking-wider text-white/60">Language / ভাষা</span>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 font-space text-xs">
                <button
                  onClick={() => onToggleLadylandLang('EN')}
                  className={`min-h-[40px] px-2 font-bold transition-colors ${
                    ladylandLang === 'EN' ? 'text-[#b9c3ff]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  EN
                </button>
                <span className="opacity-30">/</span>
                <button
                  onClick={() => onToggleLadylandLang('BN')}
                  className={`min-h-[40px] px-2 font-bold transition-colors ${
                    ladylandLang === 'BN' ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  বাংলা
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

