import React, { useState } from 'react';
import { CheckCircle2, LayoutDashboard } from 'lucide-react';
import type { InquiryValidationErrors, PartnerInquiry, VenueCategory } from '../types/tokenx';
import { validatePartnerInquiry } from '../utils/queueLogic';

interface PartnerSectionProps {
  onOpenCounterDesk: () => void;
  onSubmitInquiry: (inquiry: PartnerInquiry) => void;
}

export const PartnerSection: React.FC<PartnerSectionProps> = ({
  onOpenCounterDesk,
  onSubmitInquiry,
}) => {
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState<VenueCategory>('Clinics');
  const [city, setCity] = useState('');
  const [contact, setContact] = useState('');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitted, setSubmitted] = useState<PartnerInquiry | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validatePartnerInquiry({ businessName, city, contact });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const record: PartnerInquiry = {
      id: `inq-${Date.now()}`,
      businessName: businessName.trim(),
      category,
      city: city.trim(),
      contact: contact.trim(),
      submittedAt: new Date().toISOString(),
    };
    onSubmitInquiry(record);
    setSubmitted(record);
    setBusinessName('');
    setCity('');
    setContact('');
  };

  return (
    <section
      id="businesses"
      className="py-16 sm:py-20 bg-[#04113B] text-white"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left copy + Counter Desk launcher */}
        <div className="lg:col-span-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Run a calmer front desk with TokenX
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 max-w-xl">
            Replace paper slips and crowded reception lobbies with a live digital counter. Call
            next tokens, issue walk-ins, pause queues during breaks, and keep visitors informed
            automatically.
          </p>

          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
            <div>
              <dt className="text-sm font-semibold text-white">Real-time counter control</dt>
              <dd className="mt-1 text-sm text-slate-300">
                One click advances the board for both walk-ins and online token holders.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-white">Zero hardware required</dt>
              <dd className="mt-1 text-sm text-slate-300">
                Operates on any reception tablet, phone, or browser in minutes.
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <button
              type="button"
              onClick={onOpenCounterDesk}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-5 py-3 rounded-xl bg-white hover:bg-sky-50 text-[#04113B] text-sm font-semibold transition-colors cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              Open Counter Desk
            </button>
          </div>
        </div>

        {/* Right validated Partner Onboarding Form */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-white text-slate-900 p-6 sm:p-8">
            {submitted ? (
              <div data-testid="partner-inquiry-success" className="py-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                <h3 className="mt-4 text-2xl font-bold text-slate-900">
                  Inquiry received
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Thanks, <span className="font-semibold text-slate-900">{submitted.businessName}</span>.
                  Our onboarding team will reach out to{' '}
                  <span className="font-medium text-slate-900">{submitted.contact}</span> to activate
                  live token booking for your {submitted.category.toLowerCase()} desk in{' '}
                  {submitted.city}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-6 px-4 py-2 rounded-lg bg-[#04113B] hover:bg-[#0B63F6] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="text-xl font-bold text-slate-900">
                  List your clinic, lab, or salon
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Tell us about your venue and we will get your queue counter live.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="partner-business-name"
                      className="block text-sm font-medium text-slate-700 mb-1"
                    >
                      Business Name
                    </label>
                    <input
                      id="partner-business-name"
                      type="text"
                      value={businessName}
                      onChange={(e) => {
                        setBusinessName(e.target.value);
                        if (errors.businessName) setErrors((p) => ({ ...p, businessName: undefined }));
                      }}
                      placeholder="e.g. HealthFirst Diagnostics"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    />
                    {errors.businessName && (
                      <p role="alert" className="mt-1 text-xs text-rose-700">
                        {errors.businessName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="partner-category"
                        className="block text-sm font-medium text-slate-700 mb-1"
                      >
                        Category
                      </label>
                      <select
                        id="partner-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as VenueCategory)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                      >
                        <option value="Clinics">Clinics</option>
                        <option value="Hospitals">Hospitals</option>
                        <option value="Labs">Labs</option>
                        <option value="Salons & Spas">Salons &amp; Spas</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="partner-city"
                        className="block text-sm font-medium text-slate-700 mb-1"
                      >
                        City
                      </label>
                      <input
                        id="partner-city"
                        type="text"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (errors.city) setErrors((p) => ({ ...p, city: undefined }));
                        }}
                        placeholder="e.g. Bengaluru"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                      />
                      {errors.city && (
                        <p role="alert" className="mt-1 text-xs text-rose-700">
                          {errors.city}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="partner-contact"
                      className="block text-sm font-medium text-slate-700 mb-1"
                    >
                      Work Email or Mobile Number
                    </label>
                    <input
                      id="partner-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact) setErrors((p) => ({ ...p, contact: undefined }));
                      }}
                      placeholder="owner@clinic.in or 9876543210"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    />
                    {errors.contact && (
                      <p role="alert" className="mt-1 text-xs text-rose-700">
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full py-3 rounded-lg bg-[#0B63F6] hover:bg-[#0953CF] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Request Partner Onboarding
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
