import { BUSINESS_INFO, RoutePath } from '../utils/site';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

const BUSINESS_ROWS = [
  { label: 'Brand Name', value: BUSINESS_INFO.brandName },
  { label: 'Operated By', value: BUSINESS_INFO.legalEntity },
  { label: 'Enterprise Category', value: BUSINESS_INFO.enterpriseCategory },
  { label: 'Region', value: BUSINESS_INFO.shortRegion },
  {
    label: 'Official Contact',
    value: BUSINESS_INFO.supportEmail,
    href: `mailto:${BUSINESS_INFO.supportEmail}`,
  },
  {
    label: 'Support Phone / WhatsApp',
    value: BUSINESS_INFO.supportPhoneDisplay,
    href: BUSINESS_INFO.whatsappUrl,
  },
  { label: 'Android Package ID', value: BUSINESS_INFO.packageId },
  { label: 'Business Address', value: BUSINESS_INFO.address },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200/80 bg-[#F4F6FA] py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#0052CC]">About TokenX</p>
          <h1 className="mt-2 text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-[#001F5C]">
            Eliminating Waiting Lines for Everyday Local Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            TokenX connects local residents with neighborhood service desks,
            salons, electricians, plumbers, and clinics’ appointment queues
            through simple digital tokens.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl space-y-12 px-5 sm:px-6 lg:px-8">
          <div>
            <h2 className="text-xl font-bold text-[#001F5C]">Our Mission</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Standing in physical queues wastes hours for customers and creates
              crowded counters for independent service owners. TokenX was built
              to give small and micro service businesses in Chhattisgarh — and
              soon more Indian cities — an affordable, mobile-first queue and
              appointment token utility.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Customers reserve a single digital token across multiple services
              and arrive when their turn approaches. Service providers keep
              complete control over their morning and evening split-shift hours,
              service lists, and direct payments.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#001F5C]">
              Business Details
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Public organization details for TokenX ({BUSINESS_INFO.businessType}).
            </p>

            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[460px] border-collapse text-left text-sm">
                <tbody className="divide-y divide-slate-200">
                  {BUSINESS_ROWS.map((row) => (
                    <tr key={row.label} className="bg-white">
                      <th
                        scope="row"
                        className="w-52 bg-[#F4F6FA] px-5 py-3.5 align-top font-semibold text-[#001F5C]"
                      >
                        {row.label}
                      </th>
                      <td className="px-5 py-3.5 text-slate-700 tabular-nums">
                        {row.href ? (
                          <a
                            href={row.href}
                            target={row.href.startsWith('http') ? '_blank' : undefined}
                            rel={
                              row.href.startsWith('http')
                                ? 'noopener noreferrer'
                                : undefined
                            }
                            className="font-medium text-[#0052CC] hover:underline"
                          >
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F4F6FA] p-6">
            <h2 className="text-lg font-bold text-[#001F5C]">
              Platform Disclaimer
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              TokenX is an independent booking and queue-management software
              platform. TokenX does not provide medical advice, clinical
              diagnostics, hospital care, banking, lending, insurance, or
              government/UIDAI services. All underlying services are delivered
              by independent third-party service providers, and service fees are
              paid directly to the chosen provider.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="/terms"
                onClick={(e) => handleLink(e, '/terms')}
                className="text-sm font-semibold text-[#0052CC] hover:underline"
              >
                Read Terms &amp; Conditions
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href="/privacy-policy"
                onClick={(e) => handleLink(e, '/privacy-policy')}
                className="text-sm font-semibold text-[#0052CC] hover:underline"
              >
                Read Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
