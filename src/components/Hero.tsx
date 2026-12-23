import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { TokenBooking, Venue } from '../types/tokenx';
import { getTokenPosition } from '../utils/queueLogic';

interface HeroProps {
  featuredBooking: TokenBooking | undefined;
  venues: Venue[];
  onBookClick: () => void;
  onTrackFeatured: (bookingCode: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  featuredBooking,
  venues,
  onBookClick,
  onTrackFeatured,
}) => {
  const venue = venues.find((v) => v.id === featuredBooking?.venueId);
  const service = venue?.services.find((s) => s.id === featuredBooking?.serviceId);
  const position = featuredBooking ? getTokenPosition(featuredBooking, service) : undefined;

  const displayCode = featuredBooking?.code ?? 'TK-007';
  const displayVenue = featuredBooking
    ? `${featuredBooking.venueName} · ${featuredBooking.serviceName}`
    : 'City Care Clinic · Doctor OPD';
  const aheadLabel = !position
    ? '2 Ahead of You'
    : position.status === 'calling'
      ? 'Your Turn Now'
      : position.status === 'served'
        ? 'Completed'
        : position.status === 'cancelled'
          ? 'Cancelled'
          : `${position.aheadCount} Ahead of You`;
  const waitLabel = !position
    ? '~12 min'
    : position.status === 'calling'
      ? 'Go to Desk'
      : position.status === 'served' || position.status === 'cancelled'
        ? '0 min'
        : position.aheadCount === 0
          ? 'Next Up'
          : `~${position.estimatedWaitMinutes} min`;

  const totalCounters = venues.reduce((sum, v) => sum + v.services.length, 0);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#020924] via-[#041447] to-[#020A29] text-white"
    >
      {/* Subtle architectural grid & single ambient brand radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(0,180,255,0.16),transparent_52%)]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left proposition column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/assets/aistudio/app-icon-512x512_e1b5550c.png"
                alt="TokenX logo icon"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-xl shadow-[0_0_24px_rgba(0,212,255,0.28)] shrink-0"
              />
              <span className="text-sm font-medium text-sky-200 tracking-wide">
                Clinics · Hospitals · Labs · Salons &amp; Spas
              </span>
            </div>

            <h1 className="text-[clamp(2.4rem,5vw,3.9rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white max-w-2xl">
              Skip Waiting Lines. Book Tokens Live.
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
              Reserve your spot at nearby clinics, diagnostic labs, hospitals, and salons in
              seconds. Pay a flat ₹20 token fee via UPI and walk in right when your turn arrives.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 px-6 py-3.5 rounded-xl bg-[#0B63F6] hover:bg-[#1E75FF] text-white text-sm sm:text-base font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#041447]"
              >
                Book a Token
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#tracker"
                onClick={() => onTrackFeatured(displayCode)}
                className="inline-flex items-center justify-center whitespace-nowrap shrink-0 px-5 py-3.5 rounded-xl text-sm sm:text-base font-medium text-slate-200 hover:text-white border border-white/15 hover:border-white/30 transition-colors duration-150"
              >
                Track {displayCode}
              </a>
            </div>

            <p className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-300/90 tabular-nums">
              <span className="whitespace-nowrap">₹20 Flat Token Fee</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="whitespace-nowrap">Live Queue Tracker</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="whitespace-nowrap">UPI Instant Pay</span>
            </p>
          </div>

          {/* Right live focal card — faithful evolution of the TokenX TK-007 brand graphic */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-2xl bg-white text-slate-900 p-6 sm:p-8 shadow-[0_24px_64px_-16px_rgba(2,9,36,0.65)]">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0B63F6] whitespace-nowrap">
                  Live Queue Confirmed
                </span>
                <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                  Now Serving {position?.nowServingCode ?? 'TK-004'}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <p
                  data-testid="hero-token-code"
                  className="font-mono text-5xl sm:text-[3.4rem] font-bold tracking-tight text-[#04113B] tabular-nums leading-none"
                >
                  {displayCode}
                </p>
                <span className="font-mono text-sm font-semibold text-slate-600 tabular-nums">
                  ₹20 Paid
                </span>
              </div>

              <p className="mt-3 text-sm sm:text-base font-medium text-slate-600">
                {displayVenue}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
                <span
                  data-testid="hero-ahead-count"
                  className={`text-sm font-semibold ${
                    position?.status === 'calling'
                      ? 'text-emerald-700'
                      : position?.status === 'cancelled'
                        ? 'text-rose-700'
                        : 'text-emerald-700'
                  }`}
                >
                  {aheadLabel}
                </span>
                <span
                  data-testid="hero-wait-time"
                  className="font-mono text-sm font-semibold text-slate-900 tabular-nums"
                >
                  {waitLabel}
                </span>
              </div>

              <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    position?.status === 'calling' ? 'bg-emerald-500' : 'bg-[#0B63F6]'
                  }`}
                  style={{ width: `${position?.progressPercent ?? 62}%` }}
                />
              </div>

              <button
                type="button"
                onClick={() => onTrackFeatured(displayCode)}
                className="mt-6 w-full py-2.5 px-4 rounded-lg bg-[#04113B] hover:bg-[#0B63F6] text-white text-sm font-semibold transition-colors duration-150 cursor-pointer"
              >
                Open Live Queue Tracker
              </button>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip separated by clean hairlines */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
              {venues.length}
            </p>
            <p className="mt-1 text-sm text-slate-300">Active Partner Venues</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
              {totalCounters}
            </p>
            <p className="mt-1 text-sm text-slate-300">Live Booking Counters</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
              ₹20
            </p>
            <p className="mt-1 text-sm text-slate-300">Flat Token Fee via UPI</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
              4
            </p>
            <p className="mt-1 text-sm text-slate-300">Service Categories</p>
          </div>
        </div>
      </div>
    </section>
  );
};
