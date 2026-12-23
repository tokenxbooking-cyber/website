import React, { useEffect, useMemo, useState } from 'react';
import { SEED_BOOKINGS, SEED_VENUES } from './data/seedVenues';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { VenueDirectory } from './components/VenueDirectory';
import { LiveTracker } from './components/LiveTracker';
import { HowItWorks } from './components/HowItWorks';
import { PartnerSection } from './components/PartnerSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { CounterDeskModal } from './components/CounterDeskModal';
import type {
  BookingInput,
  PartnerInquiry,
  TokenBooking,
  Venue,
  VenueCategory,
} from './types/tokenx';
import {
  advanceServiceQueue,
  bookTokenOnState,
  cancelTokenBooking,
  filterVenues,
  issueWalkInToken,
  syncBookingsWithVenues,
  toggleServicePause,
} from './utils/queueLogic';

const STORAGE_KEY = 'tokenx_state_v1';

interface PersistedState {
  venues: Venue[];
  bookings: TokenBooking[];
  inquiries: PartnerInquiry[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(parsed.venues) && parsed.venues.length > 0 && Array.isArray(parsed.bookings)) {
        return {
          venues: parsed.venues,
          bookings: syncBookingsWithVenues(parsed.bookings, parsed.venues),
          inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        };
      }
    }
  } catch {
    // Ignore storage read errors and fall back to seed data
  }
  return {
    venues: SEED_VENUES,
    bookings: SEED_BOOKINGS,
    inquiries: [],
  };
}

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);

  const [venues, setVenues] = useState<Venue[]>(initial.venues);
  const [bookings, setBookings] = useState<TokenBooking[]>(initial.bookings);
  const [inquiries, setInquiries] = useState<PartnerInquiry[]>(initial.inquiries);

  const [selectedCategory, setSelectedCategory] = useState<'All' | VenueCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBookingId, setActiveBookingId] = useState<string>(
    initial.bookings[0]?.id ?? '',
  );

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingVenueId, setBookingVenueId] = useState<string | null>(null);
  const [bookingServiceId, setBookingServiceId] = useState<string | null>(null);
  const [counterDeskOpen, setCounterDeskOpen] = useState(false);

  useEffect(() => {
    try {
      const payload: PersistedState = { venues, bookings, inquiries };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }, [venues, bookings, inquiries]);

  const filteredVenues = useMemo(
    () => filterVenues(venues, selectedCategory, searchQuery),
    [venues, selectedCategory, searchQuery],
  );

  const featuredBooking = useMemo(
    () => bookings.find((b) => b.code === 'TK-007') ?? bookings[0],
    [bookings],
  );

  const openBookingModal = (venue?: Venue, serviceId?: string) => {
    setBookingVenueId(venue?.id ?? null);
    setBookingServiceId(serviceId ?? null);
    setBookingModalOpen(true);
  };

  const handleConfirmBooking = (input: BookingInput): TokenBooking | null => {
    try {
      const result = bookTokenOnState(venues, bookings, input);
      setVenues(result.venues);
      setBookings(result.bookings);
      setActiveBookingId(result.createdBooking.id);
      return result.createdBooking;
    } catch {
      return null;
    }
  };

  const handleAdvanceQueue = (venueId: string, serviceId: string) => {
    const result = advanceServiceQueue(venues, bookings, venueId, serviceId);
    setVenues(result.venues);
    setBookings(result.bookings);
  };

  const handleAddWalkIn = (venueId: string, serviceId: string) => {
    setVenues((prev) => issueWalkInToken(prev, venueId, serviceId));
  };

  const handleTogglePause = (venueId: string, serviceId: string) => {
    setVenues((prev) => toggleServicePause(prev, venueId, serviceId));
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => cancelTokenBooking(prev, bookingId));
  };

  const handleTrackCodeOrId = (codeOrId: string) => {
    const match = bookings.find(
      (b) => b.id === codeOrId || b.code.toUpperCase() === codeOrId.toUpperCase(),
    );
    if (match) setActiveBookingId(match.id);
    const el = document.getElementById('tracker');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  const handleSubmitInquiry = (inquiry: PartnerInquiry) => {
    setInquiries((prev) => [inquiry, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Header
        onBookClick={() => openBookingModal()}
        onResetFilters={handleResetFilters}
      />

      <main className="flex-1">
        <Hero
          featuredBooking={featuredBooking}
          venues={venues}
          onBookClick={() => openBookingModal()}
          onTrackFeatured={handleTrackCodeOrId}
        />

        <VenueDirectory
          venues={filteredVenues}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onCategoryChange={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onSelectVenueToBook={openBookingModal}
          onResetFilters={handleResetFilters}
        />

        <LiveTracker
          bookings={bookings}
          venues={venues}
          activeBookingId={activeBookingId}
          onSelectBookingId={setActiveBookingId}
          onAdvanceQueue={handleAdvanceQueue}
          onCancelBooking={handleCancelBooking}
          onBookNew={() => openBookingModal()}
        />

        <HowItWorks />

        <PartnerSection
          onOpenCounterDesk={() => setCounterDeskOpen(true)}
          onSubmitInquiry={handleSubmitInquiry}
        />
      </main>

      <Footer onOpenCounterDesk={() => setCounterDeskOpen(true)} />

      <BookingModal
        isOpen={bookingModalOpen}
        venues={venues}
        initialVenueId={bookingVenueId}
        initialServiceId={bookingServiceId}
        onClose={() => setBookingModalOpen(false)}
        onConfirmBooking={handleConfirmBooking}
        onTrackCreated={handleTrackCodeOrId}
      />

      <CounterDeskModal
        isOpen={counterDeskOpen}
        venues={venues}
        onClose={() => setCounterDeskOpen(false)}
        onCallNext={handleAdvanceQueue}
        onAddWalkIn={handleAddWalkIn}
        onTogglePause={handleTogglePause}
      />
    </div>
  );
}
