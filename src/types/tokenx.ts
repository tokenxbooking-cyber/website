export type VenueCategory = 'Clinics' | 'Hospitals' | 'Labs' | 'Salons & Spas';

export type UpiApp = 'GPay' | 'PhonePe' | 'Paytm' | 'UPI ID';

export type TokenStatus = 'waiting' | 'calling' | 'served' | 'cancelled';

export interface VenueService {
  id: string;
  name: string;
  prefix: string;
  avgMinutesPerToken: number;
  nowServing: number;
  lastIssued: number;
  isPaused: boolean;
}

export interface Venue {
  id: string;
  name: string;
  category: VenueCategory;
  neighborhood: string;
  address: string;
  hours: string;
  specialist: string;
  tokenFee: number;
  services: VenueService[];
}

export interface TokenBooking {
  id: string;
  code: string;
  venueId: string;
  venueName: string;
  serviceId: string;
  serviceName: string;
  category: VenueCategory;
  sequenceNumber: number;
  customerName: string;
  phone: string;
  upiMethod: UpiApp;
  upiId?: string;
  upiRef: string;
  feePaid: number;
  status: TokenStatus;
  createdAt: string;
  isDemo?: boolean;
}

export interface PartnerInquiry {
  id: string;
  businessName: string;
  category: VenueCategory;
  city: string;
  contact: string;
  submittedAt: string;
}

export interface BookingInput {
  venueId: string;
  serviceId: string;
  customerName: string;
  phone: string;
  upiMethod: UpiApp;
  upiId?: string;
}

export interface ValidationErrors {
  customerName?: string;
  phone?: string;
  upiId?: string;
}

export interface InquiryValidationErrors {
  businessName?: string;
  city?: string;
  contact?: string;
}

export interface TokenPositionSnapshot {
  aheadCount: number;
  estimatedWaitMinutes: number;
  progressPercent: number;
  status: TokenStatus;
  nowServingCode: string;
  isTurnNow: boolean;
}
