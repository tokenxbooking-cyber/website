import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
  onResetFilters?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookClick, onResetFilters }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#venues', label: 'Venues' },
    { href: '#tracker', label: 'Live Tracker' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#businesses', label: 'For Businesses' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#020924] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark (single-line lockup using uploaded TokenX wordmark) */}
        <a
          href="#top"
          onClick={() => onResetFilters?.()}
          aria-label="TokenX Home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
        >
          <img
            src="/assets/aistudio/ChatGPT_Image_Jul_2__2026__01_27_43_PM_331f5ea6.png"
            alt="TOKENX"
            referrerPolicy="no-referrer"
            className="h-7 w-auto object-contain wordmark-blend select-none"
          />
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 px-4 py-2 rounded-lg bg-[#0B63F6] hover:bg-[#1A73FF] text-white text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020924]"
          >
            Book Token
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#04113B] border-t border-white/10 px-5 py-4 flex flex-col gap-2"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-base font-medium text-slate-200 hover:text-white border-b border-white/5 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="mt-2 w-full py-3 rounded-lg bg-[#0B63F6] hover:bg-[#1A73FF] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Book Token
          </button>
        </nav>
      )}
    </header>
  );
};
