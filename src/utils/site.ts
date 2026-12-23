export type RoutePath =
  | '/'
  | '/about'
  | '/contact'
  | '/privacy-policy'
  | '/terms'
  | '/delete-account';

export interface RouteMeta {
  path: RoutePath;
  navLabel: string;
  title: string;
  description: string;
}

export const BRAND_LOGO_URL = '/src/assets/images/tokenx_logo_mark_1798013972559.jpg';

export const BUSINESS_INFO = {
  brandName: 'TokenX',
  packageId: 'com.tokenx.app',
  legalEntity: 'Siddharth Gupta',
  businessType: 'Registered Micro Enterprise (India)',
  enterpriseCategory: 'Micro Enterprise',
  address:
    'Ward No. 16, TV Tower Road, Manendragarh, Manendragarh-Chirmiri-Bharatpur, Chhattisgarh 497442, India',
  shortRegion: 'Manendragarh-Chirmiri-Bharatpur, Chhattisgarh, India',
  serviceRegion: 'Chhattisgarh, India (expanding to more cities)',
  supportEmail: 'tokenxbooking@gmail.com',
  supportPhoneDisplay: '+91 62616 66547',
  supportPhoneDigits: '916261666547',
  whatsappUrl: 'https://wa.me/916261666547',
  supportHours: 'Mon–Sat, 10:00 AM – 6:00 PM IST',
  lastUpdated: 'December 2026',
  tokenFeeInr: 20,
  providerPlanInr: 99,
  paymentProcessor: 'Razorpay',
  paymentDescriptor: 'Token-X',
  postponeWindowDays: 30,
  deletionWindowBusinessDays: 7,
  copyright:
    '© 2026 TokenX — Operated by Siddharth Gupta (Micro Enterprise). All rights reserved.',
} as const;

export const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/': {
    path: '/',
    navLabel: 'Home',
    title: 'TokenX – Skip the Wait. Book Your Token Online.',
    description:
      'Digital queue and appointment token booking utility for local service businesses in Chhattisgarh, India. Operated by Siddharth Gupta.',
  },
  '/about': {
    path: '/about',
    navLabel: 'About',
    title: 'About TokenX – Operated by Siddharth Gupta',
    description:
      'Learn about TokenX, an independent digital queue and appointment booking platform operated as a registered Micro Enterprise in Chhattisgarh, India.',
  },
  '/contact': {
    path: '/contact',
    navLabel: 'Contact',
    title: 'Contact TokenX Support – Email, WhatsApp & Office',
    description:
      'Reach TokenX support via email at tokenxbooking@gmail.com, WhatsApp +91 62616 66547, or our Manendragarh, Chhattisgarh office.',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy – TokenX (com.tokenx.app)',
    description:
      'TokenX Privacy Policy covering account authentication, optional location, Razorpay payments, on-device provider ID check, and grievance contact.',
  },
  '/terms': {
    path: '/terms',
    navLabel: 'Terms',
    title: 'Terms & Conditions – TokenX',
    description:
      'Terms of service, ₹20 customer token fee, ₹99/year provider activation plan, 30-day token auto-postpone policy, and Chhattisgarh jurisdiction.',
  },
  '/delete-account': {
    path: '/delete-account',
    navLabel: 'Delete Account',
    title: 'Account & Data Deletion – TokenX',
    description:
      'Instructions to permanently delete your TokenX user account, provider listing, and associated data in-app or by email within 7 business days.',
  },
};

export const ROUTE_LIST: RouteMeta[] = [
  ROUTE_META['/'],
  ROUTE_META['/about'],
  ROUTE_META['/contact'],
  ROUTE_META['/privacy-policy'],
  ROUTE_META['/terms'],
  ROUTE_META['/delete-account'],
];

const ROUTE_ALIASES: Record<string, RoutePath> = {
  '/': '/',
  '/home': '/',
  '/about': '/about',
  '/contact': '/contact',
  '/privacy': '/privacy-policy',
  '/privacy-policy': '/privacy-policy',
  '/terms': '/terms',
  '/terms-and-conditions': '/terms',
  '/refund-policy': '/terms',
  '/delete-account': '/delete-account',
  '/account-deletion': '/delete-account',
};

export function normalizeRoute(rawPath: string): RoutePath {
  const withoutQuery = rawPath.split('?')[0]?.split('#')[0] ?? '/';
  const trimmed = withoutQuery.replace(/\/+$/, '').toLowerCase() || '/';
  return ROUTE_ALIASES[trimmed] ?? '/';
}

export interface ContactFormInput {
  name: string;
  contact: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const name = input.name.trim();
  const contact = input.contact.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = contact.replace(/[^\d]/g, '');
  const looksLikePhone = phoneDigits.length >= 10 && phoneDigits.length <= 13;

  if (!emailPattern.test(contact) && !looksLikePhone) {
    errors.contact = 'Enter a valid email address or 10-digit phone number.';
  }

  if (message.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildContactMailto(input: ContactFormInput): string {
  const topic = input.topic.trim() || 'General Support';
  const subject = `TokenX Support: ${topic} — ${input.name.trim()}`;
  const bodyLines = [
    `Name: ${input.name.trim()}`,
    `Reply Email / Phone: ${input.contact.trim()}`,
    `Topic: ${topic}`,
    '',
    'Message:',
    input.message.trim(),
    '',
    '---',
    'Sent via TokenX Official Website',
  ];

  return `mailto:${BUSINESS_INFO.supportEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

export function buildDeletionMailto(registeredContact?: string): string {
  const subject = 'TokenX Account Deletion Request';
  const detailLine = registeredContact?.trim()
    ? `Registered Email / Phone: ${registeredContact.trim()}`
    : 'Registered Email / Phone: [Enter your registered phone number or email]';

  const bodyLines = [
    'Hello TokenX Support,',
    '',
    'I request the permanent deletion of my TokenX account and associated data (profile, provider listing if any, active subscription status, and cached data).',
    '',
    detailLine,
    'Account Type: [Customer / Service Provider]',
    'Reason (optional): ',
    '',
    'I understand this request will be processed within 7 business days.',
  ];

  return `mailto:${BUSINESS_INFO.supportEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

export function applyDocumentMeta(route: RoutePath): void {
  const meta = ROUTE_META[route];
  document.title = meta.title;

  const setMeta = (selector: string, attribute: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attribute, value);
    }
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);

  const canonicalUrl = `${window.location.origin}${route}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  let ogUrl = document.querySelector('meta[property="og:url"]');
  if (!ogUrl) {
    ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrl);
  }
  ogUrl.setAttribute('content', canonicalUrl);
}
