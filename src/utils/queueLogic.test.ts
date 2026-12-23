import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_BOOKINGS, SEED_VENUES } from '../data/seedVenues';
import {
  advanceServiceQueue,
  bookTokenOnState,
  cancelTokenBooking,
  filterVenues,
  formatTokenCode,
  getTokenPosition,
  issueWalkInToken,
  toggleServicePause,
  validateBookingInput,
  validatePartnerInquiry,
} from './queueLogic';

test('formatTokenCode pads sequence numbers to three digits', () => {
  assert.equal(formatTokenCode('tk', 7), 'TK-007');
  assert.equal(formatTokenCode('LB', 24), 'LB-024');
  assert.equal(formatTokenCode('CR', 128), 'CR-128');
});

test('flagship seed booking TK-007 matches 2 ahead and ~12 min wait', () => {
  const venue = SEED_VENUES.find((v) => v.id === 'city-care-clinic')!;
  const service = venue.services.find((s) => s.id === 'doctor-opd')!;
  const position = getTokenPosition(SEED_BOOKINGS[0], service);
  assert.equal(position.aheadCount, 2);
  assert.equal(position.estimatedWaitMinutes, 12);
  assert.equal(position.nowServingCode, 'TK-004');
  assert.equal(position.status, 'waiting');
});

test('advancing queue transitions TK-007 from waiting to calling to served', () => {
  let venues = SEED_VENUES;
  let bookings = SEED_BOOKINGS;

  // 4 -> 5 (1 ahead)
  ({ venues, bookings } = advanceServiceQueue(
    venues,
    bookings,
    'city-care-clinic',
    'doctor-opd',
  ));
  let service = venues[0].services[0];
  assert.equal(getTokenPosition(bookings[0], service).aheadCount, 1);

  // 5 -> 6 (0 ahead, next up)
  ({ venues, bookings } = advanceServiceQueue(
    venues,
    bookings,
    'city-care-clinic',
    'doctor-opd',
  ));
  service = venues[0].services[0];
  assert.equal(getTokenPosition(bookings[0], service).aheadCount, 0);
  assert.equal(bookings[0].status, 'waiting');

  // 6 -> 7 (calling now)
  ({ venues, bookings } = advanceServiceQueue(
    venues,
    bookings,
    'city-care-clinic',
    'doctor-opd',
  ));
  service = venues[0].services[0];
  assert.equal(getTokenPosition(bookings[0], service).isTurnNow, true);
  assert.equal(bookings[0].status, 'calling');

  // 7 -> 8 (served)
  ({ venues, bookings } = advanceServiceQueue(
    venues,
    bookings,
    'city-care-clinic',
    'doctor-opd',
  ));
  assert.equal(bookings[0].status, 'served');
});

test('bookTokenOnState increments lastIssued and generates sequential token code', () => {
  const result = bookTokenOnState(
    SEED_VENUES,
    SEED_BOOKINGS,
    {
      venueId: 'city-care-clinic',
      serviceId: 'doctor-opd',
      customerName: 'Meera Iyer',
      phone: '9845012345',
      upiMethod: 'UPI ID',
      upiId: 'meera@okicici',
    },
    '2026-12-23T10:00:00.000Z',
    123456789,
  );

  assert.equal(result.createdBooking.code, 'TK-009');
  assert.equal(result.createdBooking.feePaid, 20);
  assert.equal(result.createdBooking.upiRef, 'UPI4123456789');
  assert.equal(result.bookings.length, SEED_BOOKINGS.length + 1);
  assert.equal(result.venues[0].services[0].lastIssued, 9);
});

test('bookTokenOnState rejects paused counter', () => {
  const pausedVenues = toggleServicePause(
    SEED_VENUES,
    'city-care-clinic',
    'doctor-opd',
  );
  assert.throws(() => {
    bookTokenOnState(pausedVenues, SEED_BOOKINGS, {
      venueId: 'city-care-clinic',
      serviceId: 'doctor-opd',
      customerName: 'Test User',
      phone: '9876543210',
      upiMethod: 'GPay',
    });
  }, /paused/i);
});

test('validateBookingInput enforces name, mobile number, and UPI ID format', () => {
  const badErrors = validateBookingInput({
    venueId: 'city-care-clinic',
    serviceId: 'doctor-opd',
    customerName: 'A',
    phone: '12345',
    upiMethod: 'UPI ID',
    upiId: 'invalid-upi',
  });
  assert.ok(badErrors.customerName);
  assert.ok(badErrors.phone);
  assert.ok(badErrors.upiId);

  const okErrors = validateBookingInput({
    venueId: 'city-care-clinic',
    serviceId: 'doctor-opd',
    customerName: 'Riya Kapoor',
    phone: '9876543210',
    upiMethod: 'UPI ID',
    upiId: 'riya@okaxis',
  });
  assert.deepEqual(okErrors, {});
});

test('validatePartnerInquiry rejects empty/bad fields and accepts valid email or phone', () => {
  assert.ok(
    validatePartnerInquiry({ businessName: '', city: '', contact: 'bad' }).contact,
  );
  assert.deepEqual(
    validatePartnerInquiry({
      businessName: 'Nova Clinic',
      city: 'Bengaluru',
      contact: 'owner@novaclinic.in',
    }),
    {},
  );
});

test('filterVenues filters by category and search query', () => {
  const labsOnly = filterVenues(SEED_VENUES, 'Labs', '');
  assert.equal(labsOnly.length, 2);
  assert.ok(labsOnly.every((v) => v.category === 'Labs'));

  const byNeighborhood = filterVenues(SEED_VENUES, 'All', 'indiranagar');
  assert.equal(byNeighborhood.length, 1);
  assert.equal(byNeighborhood[0].id, 'city-care-clinic');
});

test('issueWalkInToken and cancelTokenBooking update state immutably', () => {
  const updatedVenues = issueWalkInToken(
    SEED_VENUES,
    'city-care-clinic',
    'doctor-opd',
  );
  assert.equal(updatedVenues[0].services[0].lastIssued, 9);
  assert.equal(SEED_VENUES[0].services[0].lastIssued, 8);

  const cancelled = cancelTokenBooking(SEED_BOOKINGS, SEED_BOOKINGS[0].id);
  assert.equal(cancelled[0].status, 'cancelled');
  assert.equal(SEED_BOOKINGS[0].status, 'waiting');
});
