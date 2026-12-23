import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, RoutePath } from '../utils/site';
import { BrandMark } from './BrandMark';

interface LayoutProps {
  currentRoute: RoutePath;
  onNavigate: (path: RoutePath) => void;
  children: React.ReactNode;
}

const HEADER_NAV_LINKS: Array<{ path: RoutePath; label: string }> = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/privacy-policy', label: 'Privacy Policy' },
  { path: '/terms', label: 'Terms' },
  { path: '/delete-account', label: 'Delete Account' },
];

const MOBILE_NAV_LINKS: Array<{ path: RoutePath; label: string }> = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
  { path: '/privacy-policy', label: 'Privacy Policy' },
  { path: '/terms', label: 'Terms & Conditions' },
  { path: '/delete-account', label: 'Account & Data Deletion' },
];

const FOOTER_LINKS: Array<{ path: RoutePath; label: string }> = [
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
  { path: '/privacy-policy', label: 'Privacy Policy' },
  { path: '/terms', label: 'Terms' },
  { path: '/delete-account', label: 'Delete Account' },
];

export function Layout({ currentRoute, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: RoutePath
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#001F5C]">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
            aria-label="TokenX Home"
          >
            <BrandMark size="sm" />
            <span className="text-lg font-bold tracking-tight text-[#001F5C]">
              {BUSINESS_INFO.brandName}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {HEADER_NAV_LINKS.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-4 ${
                    isActive
                      ? 'text-[#0052CC]'
                      : 'text-slate-600 hover:text-[#001F5C]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#0052CC]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className={`hidden whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 md:inline-flex ${
                currentRoute === '/contact'
                  ? 'bg-[#001F5C] text-white'
                  : 'bg-[#0052CC] text-white hover:bg-[#003E9E]'
              }`}
            >
              Contact Support
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#001F5C] transition-colors hover:bg-[#F4F6FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-5 pb-5 pt-2 md:hidden"
          >
            <ul className="flex flex-col divide-y divide-slate-100">
              {MOBILE_NAV_LINKS.map((link) => {
                const isActive = currentRoute === link.path;
                return (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => handleLinkClick(e, link.path)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium transition-colors ${
                        isActive ? 'text-[#0052CC]' : 'text-slate-700 hover:text-[#001F5C]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="text-xs font-semibold text-[#0052CC]">
                          Current
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#001F5C] bg-[#001F5C] text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#001F5C]"
              >
                <BrandMark size="md" className="ring-1 ring-white/20" />
                <span className="text-xl font-bold tracking-tight text-white">
                  {BUSINESS_INFO.brandName}
                </span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-200">
                Digital queue and appointment token booking for local service
                businesses in Chhattisgarh, India. Package ID:{' '}
                <span className="font-medium text-white">
                  {BUSINESS_INFO.packageId}
                </span>
                .
              </p>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-sm font-semibold text-white">Quick Links</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => handleLinkClick(e, link.path)}
                      className="text-slate-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-sm font-semibold text-white">Support Contact</h2>
              <div className="mt-4 space-y-2.5 text-sm text-slate-200">
                <p>
                  <a
                    href={`mailto:${BUSINESS_INFO.supportEmail}`}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {BUSINESS_INFO.supportEmail}
                  </a>
                </p>
                <p>
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.supportPhoneDisplay} (Phone / WhatsApp)
                  </a>
                </p>
                <p className="leading-relaxed text-slate-300">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/15 pt-6 text-sm text-slate-200">
            <p>{BUSINESS_INFO.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
