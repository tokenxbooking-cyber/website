import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUSINESS_INFO,
  ROUTE_LIST,
  ROUTE_META,
  buildContactMailto,
  buildDeletionMailto,
  normalizeRoute,
  validateContactForm,
} from './site';

test('normalizeRoute maps valid routes and aliases accurately', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/about/'), '/about');
  assert.equal(normalizeRoute('/privacy-policy'), '/privacy-policy');
  assert.equal(normalizeRoute('/privacy'), '/privacy-policy');
  assert.equal(normalizeRoute('/terms-and-conditions'), '/terms');
  assert.equal(normalizeRoute('/refund-policy'), '/terms');
  assert.equal(normalizeRoute('/delete-account?src=play'), '/delete-account');
  assert.equal(normalizeRoute('/contact#form'), '/contact');
  assert.equal(normalizeRoute('/unknown-path'), '/');
});

test('all required routes define branded SEO title and description', () => {
  assert.equal(ROUTE_LIST.length, 6);
  for (const route of ROUTE_LIST) {
    assert.ok(route.title.includes('TokenX'), `Title missing brand for ${route.path}`);
    assert.ok(route.description.length >= 70, `Description too short for ${route.path}`);
    assert.ok(ROUTE_META[route.path]);
  }
});

test('validateContactForm rejects empty or invalid inputs and accepts valid email or phone', () => {
  const emptyResult = validateContactForm({
    name: '',
    contact: '',
    topic: 'General',
    message: 'Hi',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.contact);
  assert.ok(emptyResult.errors.message);

  const validEmail = validateContactForm({
    name: 'Aarav Verma',
    contact: 'aarav@example.com',
    topic: 'Provider Onboarding',
    message: 'I would like help listing my salon timings on TokenX.',
  });
  assert.equal(validEmail.valid, true);
  assert.deepEqual(validEmail.errors, {});

  const validPhone = validateContactForm({
    name: 'Priya Singh',
    contact: '+91 98765 43210',
    topic: 'Token Inquiry',
    message: 'Please share details about how split-shift queues work.',
  });
  assert.equal(validPhone.valid, true);
});

test('buildContactMailto encodes support email, subject, and body properly', () => {
  const uri = buildContactMailto({
    name: 'Rohan Patel',
    contact: '9876543210',
    topic: 'Billing',
    message: 'Need receipt confirmation for my token booking.',
  });
  assert.ok(uri.startsWith(`mailto:${BUSINESS_INFO.supportEmail}?subject=`));
  assert.ok(uri.includes(encodeURIComponent('TokenX Support: Billing — Rohan Patel')));
  assert.ok(uri.includes(encodeURIComponent('Need receipt confirmation for my token booking.')));
});

test('buildDeletionMailto uses exact Google Play subject and optional registered contact', () => {
  const defaultUri = buildDeletionMailto();
  assert.ok(
    defaultUri.startsWith(
      `mailto:${BUSINESS_INFO.supportEmail}?subject=${encodeURIComponent('TokenX Account Deletion Request')}`
    )
  );
  assert.ok(defaultUri.includes(encodeURIComponent('7 business days')));

  const filledUri = buildDeletionMailto('user@example.com');
  assert.ok(filledUri.includes(encodeURIComponent('Registered Email / Phone: user@example.com')));
});

test('BUSINESS_INFO omits prohibited confidential identifiers', () => {
  const serialized = JSON.stringify(BUSINESS_INFO).toLowerCase();
  assert.ok(!serialized.includes('d-u-n-s'));
  assert.ok(!serialized.includes('aadhaar'));
  assert.ok(!serialized.includes('pan number'));
  assert.ok(!serialized.includes('gstin'));
  assert.equal(BUSINESS_INFO.tokenFeeInr, 20);
  assert.equal(BUSINESS_INFO.providerPlanInr, 99);
});
