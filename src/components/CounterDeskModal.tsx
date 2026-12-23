import React, { useEffect, useState } from 'react';
import { FastForward, Pause, Play, Plus, X } from 'lucide-react';
import type { Venue } from '../types/tokenx';
import { formatTokenCode, getServiceWaitingCount } from '../utils/queueLogic';

interface CounterDeskModalProps {
  isOpen: boolean;
  venues: Venue[];
  onClose: () => void;
  onCallNext: (venueId: string, serviceId: string) => void;
  onAddWalkIn: (venueId: string, serviceId: string) => void;
  onTogglePause: (venueId: string, serviceId: string) => void;
}

export const CounterDeskModal: React.FC<CounterDeskModalProps> = ({
  isOpen,
  venues,
  onClose,
  onCallNext,
  onAddWalkIn,
  onTogglePause,
}) => {
  const [selectedVenueId, setSelectedVenueId] = useState(venues[0]?.id ?? '');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const venue = venues.find((v) => v.id === selectedVenueId) ?? venues[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020924]/75 backdrop-blur-sm overflow-y-auto"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="counter-desk-title"
        className="relative w-full max-w-2xl rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 my-auto overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#04113B] text-white">
          <div>
            <h2 id="counter-desk-title" className="text-lg font-bold">
              Partner Counter Desk
            </h2>
            <p className="text-xs text-slate-300">
              Changes update the customer Live Queue Tracker immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close counter desk"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <label
              htmlFor="desk-venue-select"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Active Venue
            </label>
            <select
              id="desk-venue-select"
              value={venue?.id ?? ''}
              onChange={(e) => setSelectedVenueId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
            >
              {venues.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} — {v.category} ({v.neighborhood})
                </option>
              ))}
            </select>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {venue?.services.map((service) => {
              const waiting = getServiceWaitingCount(service);
              const atEnd = service.nowServing > service.lastIssued;
              return (
                <div key={service.id} className="p-5 bg-[#F8FAFC]">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-base font-bold text-slate-900">{service.name}</p>
                      <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                        {service.isPaused ? 'Paused for new bookings' : 'Accepting tokens'} · Avg{' '}
                        {service.avgMinutesPerToken} min per token
                      </p>
                    </div>

                    <div className="flex items-center gap-6 tabular-nums">
                      <div>
                        <p className="text-xs text-slate-500">Now Serving</p>
                        <p
                          data-testid={`desk-serving-${service.id}`}
                          className="font-mono text-xl font-bold text-[#04113B]"
                        >
                          {formatTokenCode(service.prefix, service.nowServing)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Last Issued</p>
                        <p className="font-mono text-xl font-bold text-slate-700">
                          {formatTokenCode(service.prefix, service.lastIssued)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Waiting</p>
                        <p className="font-mono text-xl font-bold text-[#0B63F6]">{waiting}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={atEnd}
                      onClick={() => onCallNext(venue.id, service.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B63F6] hover:bg-[#0953CF] disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <FastForward className="w-4 h-4" />
                      Call Next Token
                    </button>

                    <button
                      type="button"
                      onClick={() => onAddWalkIn(venue.id, service.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Issue Walk-in
                    </button>

                    <button
                      type="button"
                      onClick={() => onTogglePause(venue.id, service.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors cursor-pointer"
                    >
                      {service.isPaused ? (
                        <>
                          <Play className="w-4 h-4 text-emerald-600" />
                          Resume Queue
                        </>
                      ) : (
                        <>
                          <Pause className="w-4 h-4 text-amber-600" />
                          Pause Queue
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
