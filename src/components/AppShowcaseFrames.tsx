import { Bell, CalendarClock, Check, Clock, MapPin, Navigation, Scissors, Wrench, Zap } from 'lucide-react';
import { BUSINESS_INFO } from '../utils/site';

interface PhoneFrameProps {
  children: React.ReactNode;
  label: string;
}

function PhoneFrame({ children, label }: PhoneFrameProps) {
  return (
    <div
      className="mx-auto w-full max-w-[272px] rounded-[2rem] border border-slate-300 bg-[#001F5C] p-2.5 shadow-[0_18px_40px_-20px_rgba(0,31,92,0.35)]"
      role="img"
      aria-label={label}
    >
      <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-white/25" aria-hidden="true" />
      <div className="overflow-hidden rounded-[1.4rem] bg-[#F4F6FA] text-left">
        {children}
      </div>
    </div>
  );
}

export function MapDiscoveryScreen() {
  return (
    <PhoneFrame label="TokenX Live Map Discovery screen showing nearby local service providers in Manendragarh">
      <div className="bg-[#001F5C] px-3.5 py-2.5 text-white">
        <div className="flex items-center justify-between text-[11px] font-medium">
          <span>TokenX</span>
          <span className="text-slate-200">Manendragarh</span>
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 text-[11px] text-slate-600">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0052CC]" />
          <span className="truncate">Find salon, clinic queue, repair...</span>
        </div>
      </div>

      {/* Stylized clean vector street map */}
      <div className="relative h-36 bg-[#E8EEF6]">
        <svg
          viewBox="0 0 260 150"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect width="260" height="150" fill="#E9EFF7" />
          <rect x="18" y="20" width="58" height="36" rx="6" fill="#DCE9E3" />
          <rect x="184" y="88" width="60" height="44" rx="6" fill="#DCE9E3" />
          <path d="M0 44H260" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M0 98H260" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M88 0V150" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M168 0V150" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M88 98L168 44" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="132" cy="70" r="18" fill="#0052CC" fillOpacity="0.14" />
          <circle cx="132" cy="70" r="5" fill="#0052CC" stroke="#FFFFFF" strokeWidth="2" />
        </svg>

        <div className="absolute left-[46px] top-[28px] flex h-7 w-7 items-center justify-center rounded-full bg-[#0052CC] text-white shadow-sm">
          <Scissors className="h-3.5 w-3.5" />
        </div>
        <div className="absolute left-[162px] top-[34px] flex h-7 w-7 items-center justify-center rounded-full bg-[#001F5C] text-white shadow-sm">
          <Zap className="h-3.5 w-3.5" />
        </div>
        <div className="absolute left-[118px] top-[98px] flex h-7 w-7 items-center justify-center rounded-full bg-[#059669] text-white shadow-sm">
          <Wrench className="h-3.5 w-3.5" />
        </div>
        <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[10px] font-medium text-[#001F5C] shadow-sm">
          <Navigation className="h-2.5 w-2.5 text-[#0052CC]" />
          <span>Optional GPS</span>
        </div>
      </div>

      {/* Bottom sheet */}
      <div className="space-y-2.5 bg-white p-3.5">
        <div className="mx-auto h-1 w-8 rounded-full bg-slate-200" aria-hidden="true" />
        <div className="rounded-xl border border-slate-200 p-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#001F5C]">Classic Hair Studio</p>
              <p className="mt-0.5 text-[10px] text-slate-600 tabular-nums">
                0.8 km · Wait ~15 min
              </p>
            </div>
            <span className="text-[10px] font-semibold text-[#059669]">Open</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 p-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#001F5C]">City Electrical Desk</p>
              <p className="mt-0.5 text-[10px] text-slate-600 tabular-nums">
                1.4 km · Token #09 live
              </p>
            </div>
            <span className="text-[10px] font-semibold text-[#059669]">Open</span>
          </div>
        </div>
        <p className="pt-0.5 text-center text-[10px] text-slate-500">
          Sample app preview
        </p>
      </div>
    </PhoneFrame>
  );
}

export function SingleTokenScreen() {
  return (
    <PhoneFrame label="TokenX Single Token booking screen showing multiple services booked under token T-14 with a ₹20 platform fee">
      <div className="bg-[#001F5C] px-3.5 py-3 text-white">
        <p className="text-[10px] text-slate-200">Active Booking</p>
        <p className="text-xs font-semibold">Classic Hair Studio</p>
      </div>

      <div className="space-y-3 p-3.5">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-3">
            <div>
              <p className="text-[10px] font-medium text-slate-500">Your Token</p>
              <p className="text-2xl font-bold tracking-tight text-[#001F5C] tabular-nums">
                T-14
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-medium text-slate-500">Now Serving</p>
              <p className="text-lg font-semibold text-[#0052CC] tabular-nums">T-11</p>
            </div>
          </div>

          <div className="mt-3 space-y-2 text-[11px]">
            <p className="font-semibold text-[#001F5C]">Services in this token</p>
            <div className="flex items-center justify-between text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3 w-3 text-[#059669]" />
                Haircut
              </span>
              <span className="text-slate-500 tabular-nums">Pay at shop</span>
            </div>
            <div className="flex items-center justify-between text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3 w-3 text-[#059669]" />
                Beard Trim
              </span>
              <span className="text-slate-500 tabular-nums">Pay at shop</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-2 font-medium text-[#001F5C]">
              <span>Platform token fee</span>
              <span className="tabular-nums">₹{BUSINESS_INFO.tokenFeeInr}</span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5 text-[10px] leading-snug text-emerald-900">
          <Bell className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
          <span>We notify you before your turn arrives.</span>
        </div>

        <div className="rounded-lg bg-slate-200/70 px-3 py-2 text-center text-[10px] font-medium text-[#001F5C]">
          Valid up to {BUSINESS_INFO.postponeWindowDays} days (auto-postpones if unused)
        </div>
      </div>
    </PhoneFrame>
  );
}

export function ProviderShiftScreen() {
  return (
    <PhoneFrame label="TokenX Provider dashboard showing split-shift hours and live queue controls">
      <div className="bg-[#0052CC] px-3.5 py-3 text-white">
        <p className="text-[10px] text-blue-100">Provider Queue Desk</p>
        <p className="text-xs font-semibold">Morning &amp; Evening Shifts</p>
      </div>

      <div className="space-y-3 p-3.5">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#001F5C]">
            <CalendarClock className="h-3.5 w-3.5 text-[#0052CC]" />
            <span>Split-Shift Hours</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-[10px]">
            <div className="rounded-lg bg-[#F4F6FA] p-2">
              <p className="font-semibold text-[#001F5C]">Morning</p>
              <p className="mt-0.5 text-slate-600 tabular-nums">9:30 – 1:30</p>
            </div>
            <div className="rounded-lg bg-[#F4F6FA] p-2">
              <p className="font-semibold text-[#001F5C]">Evening</p>
              <p className="mt-0.5 text-slate-600 tabular-nums">4:30 – 8:30</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#001F5C]">Live Queue</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-600 tabular-nums">
              <Clock className="h-3 w-3 text-[#0052CC]" />3 waiting
            </span>
          </div>

          <div className="mt-2.5 divide-y divide-slate-100 text-[11px]">
            <div className="flex items-center justify-between py-1.5">
              <span className="font-semibold text-[#001F5C] tabular-nums">T-12</span>
              <span className="text-[10px] font-semibold text-[#059669]">Serving</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="font-semibold text-[#001F5C] tabular-nums">T-13</span>
              <span className="text-[10px] text-slate-600">Next in line</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="font-semibold text-[#001F5C] tabular-nums">T-14</span>
              <span className="text-[10px] text-slate-600">Waiting</span>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-[#059669] py-2 text-center text-[11px] font-semibold text-white">
            Call Next Token
          </div>
        </div>

        <p className="text-center text-[10px] text-slate-500">
          Listing plan: ₹{BUSINESS_INFO.providerPlanInr}/year (optional)
        </p>
      </div>
    </PhoneFrame>
  );
}
