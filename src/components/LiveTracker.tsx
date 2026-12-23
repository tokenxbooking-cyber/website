import React, { useState } from 'react';
import { Check, Copy, FastForward, Search, Trash2 } from 'lucide-react';
import type { TokenBooking, Venue } from '../types/tokenx';
import { getTokenPosition } from '../utils/queueLogic';
import { QrPassMatrix } from './QrPassMatrix';

interface LiveTrackerProps {
  bookings: TokenBooking[];
  venues: Venue[];
  activeBookingId: string;
  onSelectBookingId: (id: string) => void;
  onAdvanceQueue: (venueId: string, serviceId: string) => void;
  onCancelBooking: (bookingId: string) => void;
  onBookNew: () => void;
}

export const LiveTracker: React.FC<LiveTrackerProps> = ({
  bookings,
  venues,
  activeBookingId,
  onSelectBookingId,
  onAdvanceQueue,
  onCancelBooking,
  onBookNew,
}) => {
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeBooking =
    bookings.find((b) => b.id === activeBookingId) ?? bookings[0];

  const venue = venues.find((v) => v.id === activeBooking?.venueId);
  const service = venue?.services.find((s) => s.id === activeBooking?.serviceId);
  const position = activeBooking ? getTokenPosition(activeBooking, service) : undefined;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupInput.trim().toUpperCase();
    if (!cleaned) {
      setLookupError('Enter a token code such as TK-007.');
      return;
    }
    const found = bookings.find(
      (b) => b.code.toUpperCase() === cleaned || b.upiRef.toUpperCase() === cleaned,
    );
    if (!found) {
      setLookupError(`No active booking found for "${cleaned}". Try TK-007.`);
      return;
    }
    setLookupError(null);
    onSelectBookingId(found.id);
    setLookupInput('');
  };

  const handleCopySummary = (booking: TokenBooking) => {
    const text = `TokenX Pass ${booking.code} — ${booking.venueName} (${booking.serviceName}) · UPI Ref: ${booking.upiRef}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(booking.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const statusMeta = !position
    ? { label: 'Waiting', textClass: 'text-slate-700' }
    : position.status === 'calling'
      ? { label: 'Your Turn Now', textClass: 'text-emerald-700' }
      : position.status === 'served'
        ? { label: 'Served', textClass: 'text-slate-600' }
        : position.status === 'cancelled'
          ? { label: 'Cancelled', textClass: 'text-rose-700' }
          : { label: 'Waiting in Queue', textClass: 'text-[#0B63F6]' };

  return (
    <section id="tracker" className="py-16 sm:py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Live Queue Tracker
            </h2>
            <p className="mt-2 text-base text-slate-600 max-w-xl">
              Follow your live token position, estimated wait time, and counter calls from anywhere.
            </p>
          </div>

          <form onSubmit={handleLookup} className="w-full lg:w-96" noValidate>
            <label htmlFor="token-lookup-input" className="sr-only">
              Enter token number or UPI reference
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="token-lookup-input"
                  type="text"
                  value={lookupInput}
                  onChange={(e) => {
                    setLookupInput(e.target.value);
                    if (lookupError) setLookupError(null);
                  }}
                  placeholder="Enter token code (e.g. TK-007)"
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-[#0B63F6] focus:border-[#0B63F6]"
                />
              </div>
              <button
                type="submit"
                className="whitespace-nowrap shrink-0 px-4 py-2.5 rounded-lg bg-[#04113B] hover:bg-[#0B63F6] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Track
              </button>
            </div>
            {lookupError && (
              <p role="alert" className="mt-1.5 text-xs text-rose-700">
                {lookupError}
              </p>
            )}
          </form>
        </div>

        {/* Active Token Quick Switcher */}
        {bookings.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 mr-1">Your tokens:</span>
            {bookings.map((booking) => {
              const selected = booking.id === activeBooking?.id;
              return (
                <button
                  key={booking.id}
                  type="button"
                  onClick={() => {
                    setConfirmCancelId(null);
                    onSelectBookingId(booking.id);
                  }}
                  className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#04113B] border-[#04113B] text-white'
                      : 'bg-[#F8FAFC] border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {booking.code}
                  <span className="ml-1.5 font-sans font-normal opacity-80">
                    {booking.status === 'cancelled'
                      ? 'Cancelled'
                      : booking.status === 'served'
                        ? 'Served'
                        : booking.status === 'calling'
                          ? 'Calling'
                          : 'Active'}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {!activeBooking || !position ? (
          <div className="mt-8 rounded-xl bg-[#F8FAFC] border border-slate-200 p-12 text-center">
            <h3 className="text-lg font-semibold text-slate-900">No tokens booked yet</h3>
            <p className="mt-2 text-sm text-slate-600">
              Reserve your spot at any clinic, hospital, lab, or salon to track it here.
            </p>
            <button
              type="button"
              onClick={onBookNew}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#0B63F6] hover:bg-[#0953CF] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Book Your First Token
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Main Token Pass Card */}
            <div className="lg:col-span-8 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200">
                  <div>
                    <p
                      data-testid="tracker-status"
                      className={`text-sm font-semibold ${statusMeta.textClass}`}
                    >
                      {statusMeta.label}
                      {activeBooking.isDemo && (
                        <span className="ml-2 font-normal text-slate-500">
                          · Sample Live Ticket
                        </span>
                      )}
                    </p>
                    <h3
                      data-testid="tracker-code"
                      className="mt-1 font-mono text-4xl sm:text-5xl font-bold text-[#04113B] tracking-tight tabular-nums"
                    >
                      {activeBooking.code}
                    </h3>
                    <p className="mt-2 text-base font-medium text-slate-700">
                      {activeBooking.venueName}{' '}
                      <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>{' '}
                      {activeBooking.serviceName}
                    </p>
                  </div>

                  <QrPassMatrix value={`${activeBooking.code}:${activeBooking.upiRef}`} size={92} />
                </div>

                {/* Live tabular queue metrics */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
                  <div>
                    <p className="text-xs text-slate-500">Now Serving</p>
                    <p
                      data-testid="tracker-now-serving"
                      className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums"
                    >
                      {position.nowServingCode}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Ahead of You</p>
                    <p
                      data-testid="tracker-ahead-count"
                      className="mt-1 font-mono text-2xl font-bold text-[#0B63F6] tabular-nums"
                    >
                      {position.status === 'cancelled' || position.status === 'served'
                        ? '0'
                        : position.aheadCount}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Est. Wait</p>
                    <p
                      data-testid="tracker-wait-time"
                      className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums"
                    >
                      {position.status === 'calling'
                        ? 'Now'
                        : position.status === 'served' || position.status === 'cancelled'
                          ? '—'
                          : position.aheadCount === 0
                            ? 'Next Up'
                            : `~${position.estimatedWaitMinutes} min`}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Token Fee Paid</p>
                    <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                      ₹{activeBooking.feePaid}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-7">
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-2 tabular-nums">
                    <span>Counter progress</span>
                    <span className="font-mono font-semibold">{position.progressPercent}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        position.status === 'calling'
                          ? 'bg-emerald-500'
                          : position.status === 'cancelled'
                            ? 'bg-rose-400'
                            : 'bg-[#0B63F6]'
                      }`}
                      style={{ width: `${position.progressPercent}%` }}
                    />
                  </div>
                  <p className="mt-3 text-sm text-slate-600">
                    {position.status === 'calling'
                      ? `Please proceed directly to the ${activeBooking.serviceName} counter.`
                      : position.status === 'served'
                        ? 'This token has been completed. Thank you for booking with TokenX.'
                        : position.status === 'cancelled'
                          ? 'This token was cancelled and removed from the live queue.'
                          : position.aheadCount === 0
                            ? `You are next in line at ${activeBooking.venueName}. Please stay near the counter.`
                            : `Head toward ${activeBooking.venueName} in about ${Math.max(
                                1,
                                position.estimatedWaitMinutes - 4,
                              )} minutes so you arrive right on time.`}
                  </p>
                </div>
              </div>

              {/* Action Bar */}
              <div className="mt-7 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {activeBooking.status !== 'served' &&
                    activeBooking.status !== 'cancelled' && (
                      <button
                        type="button"
                        onClick={() =>
                          onAdvanceQueue(activeBooking.venueId, activeBooking.serviceId)
                        }
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-4 py-2.5 rounded-lg bg-[#04113B] hover:bg-[#0B63F6] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <FastForward className="w-4 h-4" />
                        Advance Queue (+1)
                      </button>
                    )}

                  <button
                    type="button"
                    onClick={() => handleCopySummary(activeBooking)}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-4 py-2.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors cursor-pointer"
                  >
                    {copiedId === activeBooking.id ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        Copied Pass
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Summary
                      </>
                    )}
                  </button>
                </div>

                {activeBooking.status !== 'served' &&
                  activeBooking.status !== 'cancelled' &&
                  (confirmCancelId === activeBooking.id ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-600">Cancel this token?</span>
                      <button
                        type="button"
                        onClick={() => {
                          onCancelBooking(activeBooking.id);
                          setConfirmCancelId(null);
                        }}
                        className="px-3 py-1.5 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmCancelId(null)}
                        className="px-3 py-1.5 rounded-md bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold cursor-pointer"
                      >
                        Keep
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmCancelId(activeBooking.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      Cancel Token
                    </button>
                  ))}
              </div>
            </div>

            {/* Pass Details Panel */}
            <aside className="lg:col-span-4 rounded-2xl bg-[#04113B] text-white p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Booking Receipt</h3>
                <p className="mt-1 text-sm text-slate-300">
                  Show this token code at the reception desk when called.
                </p>

                <dl className="mt-6 space-y-3.5 text-sm border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Visitor</dt>
                    <dd className="font-medium text-white text-right">
                      {activeBooking.customerName}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Mobile</dt>
                    <dd className="font-mono text-white tabular-nums">
                      +91 {activeBooking.phone}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Category</dt>
                    <dd className="text-white">{activeBooking.category}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Payment Method</dt>
                    <dd className="text-white">
                      {activeBooking.upiMethod}
                      {activeBooking.upiId ? ` (${activeBooking.upiId})` : ''}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">UPI Reference</dt>
                    <dd className="font-mono text-sky-200 tabular-nums">
                      {activeBooking.upiRef}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 pt-3 border-t border-white/10">
                    <dt className="text-slate-300 font-medium">Total Paid</dt>
                    <dd className="font-mono text-lg font-bold text-emerald-400 tabular-nums">
                      ₹{activeBooking.feePaid}.00
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={onBookNew}
                className="mt-8 w-full py-2.5 px-4 rounded-lg bg-[#0B63F6] hover:bg-[#1E75FF] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Book Another Token
              </button>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
};
