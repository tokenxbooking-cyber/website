import React from 'react';

interface FooterProps {
  onOpenCounterDesk: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCounterDesk }) => {
  return (
    <footer className="bg-[#020924] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <img
            src="/assets/aistudio/ChatGPT_Image_Jul_2__2026__01_27_43_PM_331f5ea6.png"
            alt="TOKENX"
            referrerPolicy="no-referrer"
            className="h-6 w-auto object-contain wordmark-blend"
          />
          <p className="mt-3 text-sm text-slate-400">
            Skip Waiting Lines. Book Tokens Live.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Clinics · Hospitals · Labs · Salons &amp; Spas
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
        >
          <a href="#venues" className="hover:text-white transition-colors">
            Venues
          </a>
          <a href="#tracker" className="hover:text-white transition-colors">
            Live Tracker
          </a>
          <a href="#how-it-works" className="hover:text-white transition-colors">
            How It Works
          </a>
          <button
            type="button"
            onClick={onOpenCounterDesk}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Counter Desk
          </button>
          <a
            href="mailto:tokenxbooking@gmail.com"
            className="hover:text-white transition-colors"
          >
            tokenxbooking@gmail.com
          </a>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} TokenX. All rights reserved.</p>
          <p>Demo queue data runs locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
};
