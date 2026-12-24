/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  HOTEL_IMAGES,
  HOTEL_INFO,
  HOTEL_AMENITIES,
  ROOM_TYPES,
  NEIGHBORHOOD_SPOTS,
} from './data/hotel';
import { EditorialImage } from './components/EditorialImage';
import { RoomDrawer } from './components/RoomDrawer';
import { BookingDrawer } from './components/BookingDrawer';
import { loadBookings, saveBookings, type HotelBooking } from './utils/hotelBookings';

type SectionId = 'home' | 'rooms' | 'amenities' | 'neighborhood' | 'reserve';

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'rooms', label: 'Rooms & Suites' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'neighborhood', label: 'Neighborhood' },
  { id: 'reserve', label: 'Reserve' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [roomDrawerOpen, setRoomDrawerOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);
  const [presetRoomId, setPresetRoomId] = useState<string | undefined>(undefined);
  const [bookings, setBookings] = useState<HotelBooking[]>(() => loadBookings());

  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openBooking = (roomId?: string) => {
    setRoomDrawerOpen(false);
    setPresetRoomId(roomId);
    setBookingDrawerOpen(true);
  };

  const openRoomDetails = (roomId: string) => {
    setSelectedRoomId(roomId);
    setRoomDrawerOpen(true);
  };

  const handleCreateBooking = (booking: HotelBooking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Navigation */}
      <header className="w-full sticky top-0 z-40 bg-surface/95 backdrop-blur-xs border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-gutter-lg flex items-center justify-between gap-6">
          <a
            href="#home"
            onClick={() => setActiveSection('home')}
            className="font-headline text-headline-md text-primary whitespace-nowrap shrink-0"
          >
            {HOTEL_INFO.name}
          </a>

          <nav aria-label="Main menu" className="hidden md:block">
            <ul className="flex items-center gap-gutter-lg xl:gap-gutter-xl">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setActiveSection(item.id)}
                      className={`pb-gutter-xs border-b font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 ease-out ${
                        isActive
                          ? 'border-primary text-primary'
                          : 'border-transparent text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center justify-center border border-primary bg-primary text-on-primary px-5 py-2.5 rounded-none uppercase font-label text-label-lg hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Stay
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="w-full border-b border-outline-variant scroll-mt-20">
          <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
            <div className="md:col-span-5 flex flex-col items-start gap-gutter-lg">
              <span className="font-mono text-mono-sm text-outline uppercase tracking-widest">
                Amsterdam Canal District
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
                Urban
                <br />
                Sanctuary
              </h1>

              <div className="w-12 h-px bg-outline-variant" aria-hidden="true" />

              <p className="font-body text-body-md text-on-surface-variant max-w-xs text-pretty">
                {HOTEL_INFO.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex items-center justify-center border border-primary bg-transparent text-primary px-gutter-xl py-gutter-md rounded-none uppercase font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Check Availability
                </button>
                <a
                  href="#rooms"
                  className="border-b border-outline-variant hover:border-primary pb-0.5 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
                >
                  Explore rooms
                </a>
              </div>
            </div>

            <div className="md:col-span-7">
              <EditorialImage
                src={HOTEL_IMAGES.heroSuite}
                alt="Luxurious canal suite interior with king bed and arched window overlooking Amsterdam canal"
                aspectClass="aspect-[16/9]"
              />
            </div>
          </div>
        </section>

        {/* Rooms & Suites Section */}
        <section id="rooms" className="w-full border-b border-outline-variant scroll-mt-20">
          <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                  Rooms &amp; Suites
                </h2>
                <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
                  Each room is individually styled with bespoke joinery, custom textiles, and tranquil views of the canals or secluded garden courtyard.
                </p>
              </div>
              <span className="font-mono text-mono-sm text-outline tabular-nums">
                Starting from €185 / night
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ROOM_TYPES.map((room) => (
                <div
                  key={room.id}
                  className="bg-surface-container-low border border-outline-variant flex flex-col justify-between overflow-hidden group"
                >
                  <div className="flex flex-col">
                    <div className="overflow-hidden">
                      <img
                        src={room.image}
                        alt={room.name}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-headline text-headline-md text-primary">
                          {room.name}
                        </h3>
                        <span className="font-mono text-primary font-semibold tabular-nums shrink-0 pt-0.5">
                          €{room.pricePerNight}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {room.subtitle}
                      </p>
                      <p className="font-body text-body-sm text-outline">
                        {room.bedType} · {room.sizeSqM} m² · Up to {room.maxGuests} guests
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 flex items-center justify-between gap-4 border-t border-outline-variant mt-4">
                    <button
                      type="button"
                      onClick={() => openRoomDetails(room.id)}
                      className="font-label text-label-md text-primary hover:text-primary-container transition-colors cursor-pointer pt-4"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => openBooking(room.id)}
                      className="border border-primary px-4 py-2 font-label text-label-md text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer whitespace-nowrap shrink-0 mt-4"
                    >
                      Book Room
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Amenities Section */}
        <section id="amenities" className="w-full border-b border-outline-variant scroll-mt-20">
          <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-12">
            <div className="flex flex-col gap-3 max-w-xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                Hotel Amenities
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Thoughtfully curated spaces designed to offer tranquility, comfort, and authentic local hospitality during your stay in Amsterdam.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {HOTEL_AMENITIES.map((amenity) => (
                <div
                  key={amenity.id}
                  className="bg-surface-container-low border border-outline-variant flex flex-col overflow-hidden"
                >
                  <EditorialImage
                    src={amenity.image}
                    alt={amenity.title}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="p-6 flex flex-col gap-3">
                    <h3 className="font-headline text-headline-md text-primary">
                      {amenity.title}
                    </h3>
                    <p className="font-body text-body-sm text-outline">
                      {amenity.subtitle}
                    </p>
                    <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Neighborhood Section */}
        <section id="neighborhood" className="w-full border-b border-outline-variant scroll-mt-20">
          <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
            <div className="md:col-span-6 flex flex-col gap-6">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                The Neighborhood
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                Located on the historic Leidsekade, Quentin Boutique Hotel places you moments away from Amsterdam’s renowned Museumplein, picturesque canal rings, and vibrant neighborhood cafes.
              </p>
              <ul className="divide-y divide-outline-variant border-y border-outline-variant">
                {NEIGHBORHOOD_SPOTS.map((spot) => (
                  <li key={spot.name} className="py-4 flex items-center justify-between gap-4">
                    <span className="font-title text-title-lg text-primary">
                      {spot.name}
                    </span>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-body text-body-sm text-outline">{spot.type}</span>
                      <span className="font-mono text-mono-sm text-primary tabular-nums">{spot.distance}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-6">
              <EditorialImage
                src={HOTEL_IMAGES.lounge}
                alt="Quentin Boutique Hotel lounge interior"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </section>

        {/* Reserve CTA Section */}
        <section id="reserve" className="w-full border-b border-outline-variant scroll-mt-20">
          <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
            <div className="md:col-span-7">
              <EditorialImage
                src={HOTEL_IMAGES.heroSuite}
                alt="Quentin Boutique Hotel suite view"
                aspectClass="aspect-[16/9]"
              />
            </div>

            <div className="md:col-span-5 flex flex-col items-start gap-gutter-lg md:pl-gutter-lg">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                Plan Your Stay
              </h2>

              <p className="font-body text-body-md text-on-surface-variant max-w-xs text-pretty">
                Experience Amsterdam from our historic canal-side boutique hotel. Book directly for the best available rates and complimentary breakfast.
              </p>

              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex items-center justify-center border border-primary bg-transparent text-primary px-gutter-xl py-gutter-md rounded-none uppercase font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Your Stay
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-center">
          <div>
            <span className="font-headline text-headline-md text-primary">
              {HOTEL_INFO.name}
            </span>
          </div>

          <div className="md:border-l md:border-outline-variant md:pl-gutter-xl flex flex-col gap-gutter-xs">
            <span className="font-body text-body-sm text-on-surface-variant">
              {HOTEL_INFO.addressLine1}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              {HOTEL_INFO.addressLine2}
            </span>
          </div>

          <div className="md:border-l md:border-outline-variant md:pl-gutter-xl flex flex-col gap-gutter-xs">
            <span className="font-title text-body-sm text-primary">Contact &amp; Front Desk</span>
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              {HOTEL_INFO.phone} · {HOTEL_INFO.email}
            </span>
          </div>
        </div>
      </footer>

      {/* Drawers */}
      <RoomDrawer
        open={roomDrawerOpen}
        onClose={() => setRoomDrawerOpen(false)}
        initialRoomId={selectedRoomId}
        onBookClick={(roomId) => openBooking(roomId)}
      />

      <BookingDrawer
        open={bookingDrawerOpen}
        onClose={() => setBookingDrawerOpen(false)}
        bookings={bookings}
        onCreateBooking={handleCreateBooking}
        onCancelBooking={handleCancelBooking}
        presetRoomId={presetRoomId}
      />
    </div>
  );
}
