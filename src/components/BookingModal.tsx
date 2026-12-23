import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type {
  BookingInput,
  TokenBooking,
  UpiApp,
  ValidationErrors,
  Venue,
} from '../types/tokenx';
import {
  formatTokenCode,
  getEstimatedWaitMinutes,
  getServiceWaitingCount,
  validateBookingInput,
} from '../utils/queueLogic';
import { QrPassMatrix } from './QrPassMatrix';

interface BookingModalProps {
  isOpen: boolean;
  venues: Venue[];
  initialVenueId: string | null;
  initialServiceId: string | null;
  onClose: () => void;
  onConfirmBooking: (input: BookingInput) => TokenBooking | null;
  onTrackCreated: (bookingId: string) => void;
}

const UPI_METHODS: UpiApp[] = ['GPay', 'PhonePe', 'Paytm', 'UPI ID'];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  venues,
  initialVenueId,
  initialServiceId,
  onClose,
  onConfirmBooking,
  onTrackCreated,
}) => {
  const [venueId, setVenueId] = useState<string>('');
  const [serviceId, setServiceId] = useState<string>('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [upiMethod, setUpiMethod] = useState<UpiApp>('GPay');
  const [upiId, setUpiId] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<TokenBooking | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const justOpened = isOpen && !wasOpenRef.current;
    wasOpenRef.current = isOpen;
    if (!justOpened) return;

    const defaultVenue =
      venues.find((v) => v.id === initialVenueId) ??
      venues.find((v) => v.services.some((s) => !s.isPaused)) ??
      venues[0];
    if (defaultVenue) {
      setVenueId(defaultVenue.id);
      const chosenService =
        defaultVenue.services.find((s) => s.id === initialServiceId && !s.isPaused) ??
        defaultVenue.services.find((s) => !s.isPaused) ??
        defaultVenue.services[0];
      setServiceId(chosenService?.id ?? '');
    }
    setErrors({});
    setSubmitError(null);
    setConfirmedBooking(null);
  }, [isOpen, initialVenueId, initialServiceId, venues]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedVenue = venues.find((v) => v.id === venueId) ?? venues[0];
  const selectedService =
    selectedVenue?.services.find((s) => s.id === serviceId) ??
    selectedVenue?.services[0];

  const aheadCount = selectedService ? getServiceWaitingCount(selectedService) : 0;
  const estWait = selectedService
    ? getEstimatedWaitMinutes(aheadCount, selectedService.avgMinutesPerToken)
    : 0;
  const nextCode = selectedService
    ? formatTokenCode(selectedService.prefix, selectedService.lastIssued + 1)
    : 'TK-001';

  const handleVenueChange = (nextVenueId: string) => {
    setVenueId(nextVenueId);
    const v = venues.find((item) => item.id === nextVenueId);
    const s = v?.services.find((srv) => !srv.isPaused) ?? v?.services[0];
    setServiceId(s?.id ?? '');
    setSubmitError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVenue || !selectedService) return;

    const input: BookingInput = {
      venueId: selectedVenue.id,
      serviceId: selectedService.id,
      customerName,
      phone,
      upiMethod,
      upiId,
    };

    const validation = validateBookingInput(input);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    if (selectedService.isPaused) {
      setSubmitError('This counter is currently paused. Please choose another counter.');
      return;
    }

    const created = onConfirmBooking(input);
    if (created) {
      setConfirmedBooking(created);
      setCustomerName('');
      setPhone('');
      setUpiId('');
      setSubmitError(null);
    } else {
      setSubmitError('Could not complete booking. Please try again.');
    }
  };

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
        aria-labelledby="booking-modal-title"
        className="relative w-full max-w-lg rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 my-auto overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/aistudio/app-icon-512x512_e1b5550c.png"
              alt=""
              aria-hidden="true"
              className="w-7 h-7 rounded-md"
            />
            <h2 id="booking-modal-title" className="text-lg font-bold text-slate-900">
              {confirmedBooking ? 'Token Confirmed' : 'Book Live Token'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-6 sm:p-7" data-testid="booking-confirmation">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  Payment Successful · ₹{confirmedBooking.feePaid} Paid
                </div>
                <p
                  data-testid="confirmed-token-code"
                  className="mt-2 font-mono text-4xl font-bold text-[#04113B] tabular-nums"
                >
                  {confirmedBooking.code}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {confirmedBooking.venueName} · {confirmedBooking.serviceName}
                </p>
              </div>
              <QrPassMatrix
                value={`${confirmedBooking.code}:${confirmedBooking.upiRef}`}
                size={84}
              />
            </div>

            <dl className="mt-6 pt-5 border-t border-slate-200 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Visitor</dt>
                <dd className="font-medium text-slate-900">{confirmedBooking.customerName}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Mobile</dt>
                <dd className="font-mono text-slate-900 tabular-nums">
                  +91 {confirmedBooking.phone}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Payment</dt>
                <dd className="text-slate-900">
                  {confirmedBooking.upiMethod}
                  {confirmedBooking.upiId ? ` (${confirmedBooking.upiId})` : ''}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">UPI Reference</dt>
                <dd className="font-mono text-slate-900 tabular-nums">
                  {confirmedBooking.upiRef}
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onTrackCreated(confirmedBooking.id);
                  onClose();
                }}
                className="flex-1 py-3 px-4 rounded-lg bg-[#0B63F6] hover:bg-[#0953CF] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Track {confirmedBooking.code} Live
              </button>
              <button
                type="button"
                onClick={onClose}
                className="py-3 px-4 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
            {/* Venue & Service Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7">
                <label
                  htmlFor="booking-venue"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Venue
                </label>
                <select
                  id="booking-venue"
                  value={venueId}
                  onChange={(e) => handleVenueChange(e.target.value)}
                  className="w-full px-3 py-2.5 pr-8 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                >
                  {venues.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.neighborhood})
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-5">
                <label
                  htmlFor="booking-service"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Counter
                </label>
                <select
                  id="booking-service"
                  value={serviceId}
                  onChange={(e) => {
                    setServiceId(e.target.value);
                    setSubmitError(null);
                  }}
                  className="w-full px-3 py-2.5 pr-8 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                >
                  {selectedVenue?.services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} {s.isPaused ? '(Paused)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live slot summary */}
            <div className="rounded-lg bg-[#F8FAFC] border border-slate-200 px-4 py-3 flex items-center justify-between gap-4 text-sm tabular-nums">
              <div>
                <p className="text-xs text-slate-500">Next token to be issued</p>
                <p className="font-mono text-lg font-bold text-[#04113B]">{nextCode}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">{aheadCount} ahead in line</p>
                <p className="font-mono text-sm font-semibold text-slate-900">
                  ~{estWait} min wait
                </p>
              </div>
            </div>

            {/* Customer Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-customer-name"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  id="booking-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (errors.customerName)
                      setErrors((prev) => ({ ...prev, customerName: undefined }));
                  }}
                  placeholder="e.g. Rohan Verma"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                />
                {errors.customerName && (
                  <p role="alert" className="mt-1 text-xs text-rose-700">
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Mobile Number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="10-digit mobile"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-rose-700">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* UPI Instant Pay Selection */}
            <div>
              <span className="block text-sm font-medium text-slate-700 mb-2">
                UPI Instant Pay
              </span>
              <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="UPI payment method">
                {UPI_METHODS.map((method) => {
                  const active = upiMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setUpiMethod(method);
                        if (method !== 'UPI ID') {
                          setErrors((prev) => ({ ...prev, upiId: undefined }));
                        }
                      }}
                      className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#04113B] border-[#04113B] text-white'
                          : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>

              {upiMethod === 'UPI ID' && (
                <div className="mt-3">
                  <label htmlFor="booking-upi-id" className="sr-only">
                    UPI ID
                  </label>
                  <input
                    id="booking-upi-id"
                    type="text"
                    value={upiId}
                    onChange={(e) => {
                      setUpiId(e.target.value);
                      if (errors.upiId) setErrors((prev) => ({ ...prev, upiId: undefined }));
                    }}
                    placeholder="yourname@okhdfcbank"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                  />
                  {errors.upiId && (
                    <p role="alert" className="mt-1 text-xs text-rose-700">
                      {errors.upiId}
                    </p>
                  )}
                </div>
              )}
            </div>

            {submitError && (
              <p role="alert" className="text-sm text-rose-700 bg-rose-50 px-3 py-2 rounded-lg">
                {submitError}
              </p>
            )}

            {/* Fee Breakdown */}
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-sm tabular-nums">
              <span className="text-slate-600">
                Token Fee ₹{selectedVenue?.tokenFee ?? 20} + Platform Fee ₹0
              </span>
              <span className="font-mono font-bold text-slate-900">
                Total ₹{selectedVenue?.tokenFee ?? 20}
              </span>
            </div>

            <button
              type="submit"
              disabled={selectedService?.isPaused}
              className="w-full py-3 px-4 rounded-lg bg-[#0B63F6] hover:bg-[#0953CF] disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Pay ₹{selectedVenue?.tokenFee ?? 20} &amp; Confirm Token
            </button>

            <p className="text-center text-xs text-slate-500">
              Simulated instant UPI checkout for preview — no real payment is charged.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
