import React from 'react';
import { Clock, MapPin, Search } from 'lucide-react';
import type { Venue, VenueCategory } from '../types/tokenx';
import {
  formatTokenCode,
  getEstimatedWaitMinutes,
  getServiceWaitingCount,
  VENUE_CATEGORIES,
} from '../utils/queueLogic';

interface VenueDirectoryProps {
  venues: Venue[];
  selectedCategory: 'All' | VenueCategory;
  searchQuery: string;
  onCategoryChange: (category: 'All' | VenueCategory) => void;
  onSearchChange: (query: string) => void;
  onSelectVenueToBook: (venue: Venue, serviceId?: string) => void;
  onResetFilters: () => void;
}

export const VenueDirectory: React.FC<VenueDirectoryProps> = ({
  venues,
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onSelectVenueToBook,
  onResetFilters,
}) => {
  return (
    <section id="venues" className="py-16 sm:py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Live Queues Near You
            </h2>
            <p className="mt-2 text-base text-slate-600 max-w-xl">
              Check current serving numbers and estimated wait times before leaving home.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="venue-search" className="sr-only">
              Search clinics, hospitals, labs, or salons
            </label>
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id="venue-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search venue, area, or service..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] focus:border-[#0B63F6]"
            />
          </div>
        </div>

        {/* Interactive segmented category filter bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter venues by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-xl"
          >
            {VENUE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`whitespace-nowrap shrink-0 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#04113B] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-slate-500 tabular-nums">
            Showing {venues.length} {venues.length === 1 ? 'venue' : 'venues'}
          </p>
        </div>

        {/* Venue grid */}
        {venues.length === 0 ? (
          <div className="mt-10 rounded-xl bg-white border border-slate-200 p-12 text-center">
            <h3 className="text-lg font-semibold text-slate-900">
              No matching venues found
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing your search term or switching to another service category.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 px-4 py-2 rounded-lg bg-[#04113B] hover:bg-[#0B63F6] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Show All Venues
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {venues.map((venue) => {
              const primaryService = venue.services[0];
              const totalWaiting = venue.services.reduce(
                (sum, s) => sum + getServiceWaitingCount(s),
                0,
              );
              const primaryWait = getEstimatedWaitMinutes(
                getServiceWaitingCount(primaryService),
                primaryService.avgMinutesPerToken,
              );
              const isAllPaused = venue.services.every((s) => s.isPaused);

              return (
                <article
                  key={venue.id}
                  data-testid={`venue-card-${venue.id}`}
                  className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300"
                >
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span>
                        {venue.category} <span aria-hidden="true" className="mx-1.5">·</span>{' '}
                        {venue.neighborhood}
                      </span>
                      <span
                        className={`font-semibold ${
                          isAllPaused ? 'text-amber-700' : 'text-emerald-700'
                        }`}
                      >
                        {isAllPaused ? 'Queue Paused' : 'Accepting Tokens'}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold text-slate-900 tracking-tight">
                      {venue.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-600">{venue.specialist}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {venue.address}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {venue.hours}
                      </span>
                    </div>

                    {/* Clean tabular counter rows separated by hairlines */}
                    <div className="mt-5 pt-4 border-t border-slate-100 divide-y divide-slate-100">
                      {venue.services.map((service) => {
                        const waiting = getServiceWaitingCount(service);
                        const estWait = getEstimatedWaitMinutes(
                          waiting,
                          service.avgMinutesPerToken,
                        );
                        return (
                          <div
                            key={service.id}
                            className="py-2.5 flex items-center justify-between gap-4 text-sm"
                          >
                            <div className="min-w-0">
                              <p className="font-medium text-slate-900 truncate">
                                {service.name}
                              </p>
                              <p className="text-xs text-slate-500 tabular-nums">
                                Serving{' '}
                                <span className="font-mono text-slate-700">
                                  {formatTokenCode(service.prefix, service.nowServing)}
                                </span>{' '}
                                <span aria-hidden="true" className="mx-1">·</span>{' '}
                                Next{' '}
                                <span className="font-mono text-slate-700">
                                  {formatTokenCode(service.prefix, service.lastIssued + 1)}
                                </span>
                              </p>
                            </div>
                            <div className="text-right shrink-0 tabular-nums">
                              <p className="font-mono text-sm font-semibold text-slate-900">
                                ~{estWait} min
                              </p>
                              <p className="text-xs text-slate-500">
                                {service.isPaused ? 'Paused' : `${waiting} waiting`}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                    <div className="tabular-nums">
                      <p className="text-xs text-slate-500">Token fee</p>
                      <p className="font-mono text-lg font-bold text-[#04113B]">
                        ₹{venue.tokenFee}
                        <span className="ml-2 font-sans text-xs font-normal text-slate-500">
                          {totalWaiting} in line · ~{primaryWait} min avg
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={isAllPaused}
                      onClick={() => onSelectVenueToBook(venue, primaryService.id)}
                      className="whitespace-nowrap shrink-0 px-4 py-2.5 rounded-lg bg-[#0B63F6] hover:bg-[#0953CF] disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63F6] focus-visible:ring-offset-2"
                    >
                      Book Token
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
