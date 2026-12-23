import type {
  BookingInput,
  InquiryValidationErrors,
  TokenBooking,
  TokenPositionSnapshot,
  TokenStatus,
  ValidationErrors,
  Venue,
  VenueCategory,
  VenueService,
} from '../types/tokenx';

export const VENUE_CATEGORIES: Array<'All' | VenueCategory> = [
  'All',
  'Clinics',
  'Hospitals',
  'Labs',
  'Salons & Spas',
];

export function formatTokenCode(prefix: string, sequenceNumber: number): string {
  const safeSeq = Math.max(0, Math.floor(sequenceNumber));
  return `${prefix.toUpperCase()}-${String(safeSeq).padStart(3, '0')}`;
}

export function getServiceWaitingCount(service: VenueService): number {
  return Math.max(0, service.lastIssued - service.nowServing);
}

export function getEstimatedWaitMinutes(
  aheadCount: number,
  avgMinutesPerToken: number,
): number {
  if (aheadCount <= 0) return 0;
  return Math.max(1, Math.round(aheadCount * avgMinutesPerToken));
}

export function getTokenPosition(
  booking: TokenBooking,
  service: VenueService | undefined,
): TokenPositionSnapshot {
  if (!service) {
    return {
      aheadCount: 0,
      estimatedWaitMinutes: 0,
      progressPercent: booking.status === 'served' ? 100 : 0,
      status: booking.status,
      nowServingCode: formatTokenCode(booking.code.split('-')[0] || 'TK', booking.sequenceNumber),
      isTurnNow: booking.status === 'calling',
    };
  }

  const nowServingCode = formatTokenCode(service.prefix, service.nowServing);

  if (booking.status === 'cancelled') {
    return {
      aheadCount: 0,
      estimatedWaitMinutes: 0,
      progressPercent: 0,
      status: 'cancelled',
      nowServingCode,
      isTurnNow: false,
    };
  }

  if (booking.status === 'served' || service.nowServing > booking.sequenceNumber) {
    return {
      aheadCount: 0,
      estimatedWaitMinutes: 0,
      progressPercent: 100,
      status: 'served',
      nowServingCode,
      isTurnNow: false,
    };
  }

  if (service.nowServing === booking.sequenceNumber) {
    return {
      aheadCount: 0,
      estimatedWaitMinutes: 0,
      progressPercent: 100,
      status: 'calling',
      nowServingCode,
      isTurnNow: true,
    };
  }

  // Ahead count reflects tokens strictly between nowServing and this user's token
  // e.g. if nowServing is 4 and user is TK-007, tokens 5 and 6 are ahead => 2 ahead of you (~12 min)
  const aheadCount = Math.max(0, booking.sequenceNumber - service.nowServing - 1);
  const totalSpan = Math.max(1, booking.sequenceNumber);
  const progressPercent = Math.min(
    96,
    Math.max(12, Math.round((service.nowServing / totalSpan) * 100)),
  );
  const estimatedWaitMinutes = getEstimatedWaitMinutes(
    aheadCount,
    service.avgMinutesPerToken,
  );

  return {
    aheadCount,
    estimatedWaitMinutes,
    progressPercent,
    status: 'waiting',
    nowServingCode,
    isTurnNow: false,
  };
}

export function validateBookingInput(input: BookingInput): ValidationErrors {
  const errors: ValidationErrors = {};
  const trimmedName = input.customerName.trim();
  const digitsOnly = input.phone.replace(/\D/g, '');

  if (trimmedName.length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters).';
  }

  if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (input.upiMethod === 'UPI ID') {
    const trimmedUpi = (input.upiId || '').trim();
    if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(trimmedUpi)) {
      errors.upiId = 'Enter a valid UPI ID (for example, name@okhdfcbank).';
    }
  }

  return errors;
}

export function validatePartnerInquiry(input: {
  businessName: string;
  city: string;
  contact: string;
}): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  if (input.businessName.trim().length < 2) {
    errors.businessName = 'Enter your business or clinic name.';
  }
  if (input.city.trim().length < 2) {
    errors.city = 'Enter your city.';
  }
  const contact = input.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const isPhone = /^[6-9]\d{9}$/.test(contact.replace(/\D/g, ''));
  if (!isEmail && !isPhone) {
    errors.contact = 'Enter a valid email address or 10-digit mobile number.';
  }
  return errors;
}

export function filterVenues(
  venues: Venue[],
  category: 'All' | VenueCategory,
  query: string,
): Venue[] {
  const normalizedQuery = query.trim().toLowerCase();
  return venues.filter((venue) => {
    const categoryMatch = category === 'All' || venue.category === category;
    if (!categoryMatch) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      venue.name,
      venue.category,
      venue.neighborhood,
      venue.specialist,
      venue.address,
      ...venue.services.map((s) => s.name),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function generateUpiRef(seed: number): string {
  const base = String(Math.abs(Math.floor(seed)) % 1000000000).padStart(9, '0');
  return `UPI4${base}`;
}

export function syncBookingsWithVenues(
  bookings: TokenBooking[],
  venues: Venue[],
): TokenBooking[] {
  return bookings.map((booking) => {
    if (booking.status === 'cancelled') return booking;
    const venue = venues.find((v) => v.id === booking.venueId);
    const service = venue?.services.find((s) => s.id === booking.serviceId);
    if (!service) return booking;

    let nextStatus: TokenStatus = booking.status;
    if (service.nowServing > booking.sequenceNumber) {
      nextStatus = 'served';
    } else if (service.nowServing === booking.sequenceNumber) {
      nextStatus = 'calling';
    } else {
      nextStatus = 'waiting';
    }

    if (nextStatus === booking.status) return booking;
    return { ...booking, status: nextStatus };
  });
}

export function bookTokenOnState(
  venues: Venue[],
  bookings: TokenBooking[],
  input: BookingInput,
  nowIso: string = new Date().toISOString(),
  refSeed: number = Date.now(),
): { venues: Venue[]; bookings: TokenBooking[]; createdBooking: TokenBooking } {
  const venue = venues.find((v) => v.id === input.venueId);
  if (!venue) {
    throw new Error('Selected venue could not be found.');
  }
  const service = venue.services.find((s) => s.id === input.serviceId);
  if (!service) {
    throw new Error('Selected service counter could not be found.');
  }
  if (service.isPaused) {
    throw new Error('This counter is currently paused for new tokens.');
  }

  const nextSequence = service.lastIssued + 1;
  const code = formatTokenCode(service.prefix, nextSequence);
  const createdBooking: TokenBooking = {
    id: `bk-${venue.id}-${service.id}-${nextSequence}-${refSeed}`,
    code,
    venueId: venue.id,
    venueName: venue.name,
    serviceId: service.id,
    serviceName: service.name,
    category: venue.category,
    sequenceNumber: nextSequence,
    customerName: input.customerName.trim(),
    phone: input.phone.replace(/\D/g, ''),
    upiMethod: input.upiMethod,
    upiId: input.upiMethod === 'UPI ID' ? input.upiId?.trim() : undefined,
    upiRef: generateUpiRef(refSeed),
    feePaid: venue.tokenFee,
    status: 'waiting',
    createdAt: nowIso,
  };

  const nextVenues = venues.map((v) =>
    v.id !== venue.id
      ? v
      : {
          ...v,
          services: v.services.map((s) =>
            s.id !== service.id ? s : { ...s, lastIssued: nextSequence },
          ),
        },
  );

  const nextBookings = [createdBooking, ...bookings];
  return { venues: nextVenues, bookings: nextBookings, createdBooking };
}

export function advanceServiceQueue(
  venues: Venue[],
  bookings: TokenBooking[],
  venueId: string,
  serviceId: string,
): { venues: Venue[]; bookings: TokenBooking[] } {
  const nextVenues = venues.map((venue) => {
    if (venue.id !== venueId) return venue;
    return {
      ...venue,
      services: venue.services.map((service) => {
        if (service.id !== serviceId) return service;
        // Allow advancing past lastIssued by 1 so the final token can be marked served
        const nextServing = Math.min(service.lastIssued + 1, service.nowServing + 1);
        return { ...service, nowServing: nextServing };
      }),
    };
  });

  return {
    venues: nextVenues,
    bookings: syncBookingsWithVenues(bookings, nextVenues),
  };
}

export function issueWalkInToken(
  venues: Venue[],
  venueId: string,
  serviceId: string,
): Venue[] {
  return venues.map((venue) => {
    if (venue.id !== venueId) return venue;
    return {
      ...venue,
      services: venue.services.map((service) =>
        service.id !== serviceId
          ? service
          : { ...service, lastIssued: service.lastIssued + 1 },
      ),
    };
  });
}

export function toggleServicePause(
  venues: Venue[],
  venueId: string,
  serviceId: string,
): Venue[] {
  return venues.map((venue) => {
    if (venue.id !== venueId) return venue;
    return {
      ...venue,
      services: venue.services.map((service) =>
        service.id !== serviceId ? service : { ...service, isPaused: !service.isPaused },
      ),
    };
  });
}

export function cancelTokenBooking(
  bookings: TokenBooking[],
  bookingId: string,
): TokenBooking[] {
  return bookings.map((booking) =>
    booking.id === bookingId ? { ...booking, status: 'cancelled' } : booking,
  );
}
