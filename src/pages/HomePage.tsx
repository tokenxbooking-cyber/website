import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Building2,
  CalendarClock,
  Layers,
  MapPin,
  ReceiptIndianRupee,
  Smartphone,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, RoutePath } from '../utils/site';
import { BrandMark } from '../components/BrandMark';
import {
  MapDiscoveryScreen,
  ProviderShiftScreen,
  SingleTokenScreen,
} from '../components/AppShowcaseFrames';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const CUSTOMER_STEPS = [
  {
    number: '01',
    title: 'Find Nearby Provider',
    description:
      'Browse local salons, clinics’ appointment queues, electricians, plumbers, and service desks by city or optional live location.',
  },
  {
    number: '02',
    title: 'Book One Token for All Services',
    description:
      'Select every service you need in a single visit and reserve one digital token with a transparent ₹20 platform fee.',
  },
  {
    number: '03',
    title: 'Track Your Turn',
    description:
      'Check live queue progress from home and receive timely alerts before arriving at the counter.',
  },
];

const PROVIDER_STEPS = [
  {
    number: '01',
    title: 'Create Account',
    description:
      'Sign up for free with Google Sign-In or mobile OTP and complete simple on-device onboarding.',
  },
  {
    number: '02',
    title: 'List Services & Split-Shift Hours',
    description:
      'Add your services, set morning and evening split-shift timings, and activate your storefront for ₹99/year when ready.',
  },
  {
    number: '03',
    title: 'Manage Live Queue',
    description:
      'Call the next token, handle walk-ins alongside online bookings, and keep waiting rooms calm and organized.',
  },
];

const FEATURE_NOTES = [
  {
    icon: MapPin,
    title: 'Live Map Discovery',
    description:
      'Locate open service providers near your area using city selection or optional live GPS.',
  },
  {
    icon: Layers,
    title: 'Single Token for Multiple Services',
    description:
      'Combine multiple services under one booking token instead of paying separate queue fees.',
  },
  {
    icon: CalendarClock,
    title: 'Split-Shift Timings',
    description:
      'Built for Indian local businesses that operate separate morning and evening service shifts.',
  },
  {
    icon: Bell,
    title: 'Instant Notifications',
    description:
      'Booking confirmations and live turn updates help you arrive right when your token is called.',
  },
  {
    icon: ReceiptIndianRupee,
    title: 'Transparent ₹20 Token Fee & ₹99/yr Plan',
    description:
      'Customers pay ₹20 per platform token; provider accounts are free with an optional ₹99/year storefront listing plan. Service charges are paid directly to the provider.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (downloadModalOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [downloadModalOpen]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-6xl items-stretch gap-12 px-5 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <BrandMark size="lg" />
              <div className="text-sm font-medium text-slate-600">
                <span className="font-semibold text-[#001F5C]">
                  {BUSINESS_INFO.brandName}
                </span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span>{BUSINESS_INFO.packageId}</span>
              </div>
            </div>

            <h1 className="mt-6 text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-[#001F5C]">
              Skip the Wait. Book Your Token Online.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              TokenX is a digital queue and appointment token booking utility
              built for everyday local service businesses — including salons,
              clinics’ appointment queues, electricians, plumbers, and local
              service desks across {BUSINESS_INFO.serviceRegion}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => setDownloadModalOpen(true)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0052CC] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#003E9E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
              >
                <Smartphone className="h-4 w-4 shrink-0" />
                <span>Download App — Coming Soon on Google Play</span>
              </button>

              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#001F5C] transition-colors duration-150 hover:border-[#001F5C] hover:bg-[#F4F6FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
              >
                <span>Contact Support</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center rounded-2xl bg-[#F4F6FA] p-6 sm:p-8 lg:col-span-5">
            <SingleTokenScreen />
          </div>
        </div>
      </section>

      {/* Transparent Platform Facts Strip */}
      <section aria-label="Platform highlights" className="border-b border-slate-200/80 bg-[#F4F6FA]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <p className="text-2xl font-bold text-[#001F5C] tabular-nums">
              ₹{BUSINESS_INFO.tokenFeeInr}
            </p>
            <p className="mt-1 text-sm text-slate-600">Platform token fee</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#001F5C] tabular-nums">
              ₹{BUSINESS_INFO.providerPlanInr}/yr
            </p>
            <p className="mt-1 text-sm text-slate-600">Optional provider listing</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#001F5C] tabular-nums">
              {BUSINESS_INFO.postponeWindowDays} Days
            </p>
            <p className="mt-1 text-sm text-slate-600">Auto-postpone window</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#001F5C]">Chhattisgarh</p>
            <p className="mt-1 text-sm text-slate-600">Active launch region</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#001F5C]">
              How TokenX Works
            </h2>
            <p className="mt-3 text-base text-slate-600">
              A straightforward three-step workflow for customers booking a
              turn and local service businesses managing daily queues.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Customers */}
            <div className="rounded-2xl border border-slate-200 bg-[#F4F6FA] p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-[#001F5C]">
                For Customers
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Reserve your spot before leaving home.
              </p>

              <ol className="mt-6 space-y-6 divide-y divide-slate-200/80">
                {CUSTOMER_STEPS.map((step, idx) => (
                  <li key={step.number} className={idx > 0 ? 'pt-6' : ''}>
                    <div className="flex gap-4">
                      <span className="mt-0.5 text-sm font-bold text-[#0052CC] tabular-nums">
                        {step.number}
                      </span>
                      <div>
                        <h4 className="text-base font-semibold text-[#001F5C]">
                          {step.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Providers */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-[#001F5C]">
                For Providers
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Replace crowded waiting lines with a live digital queue.
              </p>

              <ol className="mt-6 space-y-6 divide-y divide-slate-100">
                {PROVIDER_STEPS.map((step, idx) => (
                  <li key={step.number} className={idx > 0 ? 'pt-6' : ''}>
                    <div className="flex gap-4">
                      <span className="mt-0.5 text-sm font-bold text-[#059669] tabular-nums">
                        {step.number}
                      </span>
                      <div>
                        <h4 className="text-base font-semibold text-[#001F5C]">
                          {step.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* App Features */}
      <section
        id="features"
        className="border-y border-slate-200/80 bg-[#F4F6FA] py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#001F5C]">
              App Features Built for Local Queues
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Preview key TokenX Android screens showing discovery, single-token
              multi-service booking, and split-shift queue control.
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <figure className="flex flex-col items-center">
              <MapDiscoveryScreen />
              <figcaption className="mt-5 max-w-[272px] text-center">
                <h3 className="text-base font-semibold text-[#001F5C]">
                  Live Map Discovery
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Find nearby providers and live wait times across your city.
                </p>
              </figcaption>
            </figure>

            <figure className="flex flex-col items-center">
              <SingleTokenScreen />
              <figcaption className="mt-5 max-w-[272px] text-center">
                <h3 className="text-base font-semibold text-[#001F5C]">
                  Single Token for Multiple Services
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Add multiple services under one token with a flat ₹20 fee.
                </p>
              </figcaption>
            </figure>

            <figure className="flex flex-col items-center">
              <ProviderShiftScreen />
              <figcaption className="mt-5 max-w-[272px] text-center">
                <h3 className="text-base font-semibold text-[#001F5C]">
                  Split-Shift Timings
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Configure separate morning and evening queue schedules.
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-6 border-t border-slate-200 pt-10 md:grid-cols-2 lg:grid-cols-3">
            {FEATURE_NOTES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0052CC] border border-slate-200">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#001F5C]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About the Operator Trust Card */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F6FA] p-7 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0052CC]">
                  <Building2 className="h-4 w-4" />
                  <span>About the Operator</span>
                </div>
                <h2 className="mt-3 text-xl font-semibold leading-snug text-[#001F5C] sm:text-2xl">
                  TokenX is owned and operated by Siddharth Gupta, a registered
                  Micro Enterprise based in Chhattisgarh, India.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {BUSINESS_INFO.address} · Support:{' '}
                  <a
                    href={`mailto:${BUSINESS_INFO.supportEmail}`}
                    className="font-medium text-[#0052CC] hover:underline"
                  >
                    {BUSINESS_INFO.supportEmail}
                  </a>
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg bg-[#001F5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0052CC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
                >
                  Business Details
                </a>
                <a
                  href="/privacy-policy"
                  onClick={(e) => handleLink(e, '/privacy-policy')}
                  className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#001F5C] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
                >
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Play Coming Soon Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setDownloadModalOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setDownloadModalOpen(false);
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-0 text-[#001F5C] shadow-xl backdrop:bg-[#001F5C]/40"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandMark size="md" />
              <div>
                <h2 className="text-lg font-bold text-[#001F5C]">
                  Coming Soon on Google Play
                </h2>
                <p className="text-xs text-slate-600">{BUSINESS_INFO.packageId}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDownloadModalOpen(false)}
              aria-label="Close download notice"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-[#F4F6FA] hover:text-[#001F5C]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            The TokenX Android application is currently completing Google Play
            release preparation. Reach out to our support team on email or
            WhatsApp if you are a local service provider looking to onboard early
            in Chhattisgarh.
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <a
              href="/contact"
              onClick={(e) => {
                setDownloadModalOpen(false);
                handleLink(e, '/contact');
              }}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-[#0052CC] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#003E9E]"
            >
              Contact Support
            </a>
            <button
              type="button"
              onClick={() => setDownloadModalOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#001F5C] transition-colors hover:bg-[#F4F6FA]"
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
