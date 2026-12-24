import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CalendarPlus, Check, Trash2 } from 'lucide-react';
import { HOTEL_INFO, ROOM_TYPES, type RoomType } from '../data/hotel';
import {
  downloadHotelCalendarInvite,
  formatReadableDate,
  generateBookingCode,
  getCheckoutDateString,
  getTomorrowDateString,
  type HotelBooking,
} from '../utils/hotelBookings';
import { OverlayShell } from './OverlayShell';

interface BookingDrawerProps {
  open: boolean;
  onClose: () => void;
  bookings: HotelBooking[];
  onCreateBooking: (booking: HotelBooking) => void;
  onCancelBooking: (id: string) => void;
  presetRoomId?: string;
}

interface FormErrors {
  checkIn?: string;
  checkOut?: string;
  name?: string;
  email?: string;
  phone?: string;
}

export function BookingDrawer({
  open,
  onClose,
  bookings,
  onCreateBooking,
  onCancelBooking,
  presetRoomId,
}: BookingDrawerProps) {
  const [activeTab, setActiveTab] = useState<'book' | 'saved'>('book');
  const [confirmed, setConfirmed] = useState<HotelBooking | null>(null);

  const [roomId, setRoomId] = useState<string>(presetRoomId || ROOM_TYPES[1].id);
  const [checkIn, setCheckIn] = useState<string>(() => getTomorrowDateString(1));
  const [nights, setNights] = useState<number>(2);
  const [guests, setGuests] = useState<number>(2);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});

  const minCheckIn = useMemo(() => getTomorrowDateString(0), []);

  const selectedRoom: RoomType = useMemo(() => {
    return ROOM_TYPES.find((r) => r.id === roomId) ?? ROOM_TYPES[0];
  }, [roomId]);

  const checkOut = useMemo(() => {
    return getCheckoutDateString(checkIn, nights);
  }, [checkIn, nights]);

  const totalPrice = useMemo(() => {
    return selectedRoom.pricePerNight * nights;
  }, [selectedRoom, nights]);

  useEffect(() => {
    if (open) {
      setConfirmed(null);
      setErrors({});
      setActiveTab('book');
      if (presetRoomId) {
        setRoomId(presetRoomId);
      }
    }
  }, [open, presetRoomId]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!checkIn) {
      nextErrors.checkIn = 'Please select a check-in date.';
    }

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const newBooking: HotelBooking = {
      id: `${Date.now()}`,
      code: generateBookingCode(),
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      checkIn,
      checkOut,
      nights,
      guests,
      totalPrice,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      specialRequests: specialRequests.trim(),
      createdAt: new Date().toISOString(),
    };

    onCreateBooking(newBooking);
    setConfirmed(newBooking);
    setErrors({});
  };

  const handleResetForm = () => {
    setConfirmed(null);
    setSpecialRequests('');
    setActiveTab('book');
  };

  return (
    <OverlayShell
      open={open}
      onClose={onClose}
      title="Reserve Your Stay"
      subtitle={`${HOTEL_INFO.name} · ${HOTEL_INFO.addressLine1}, Amsterdam`}
      widthClass="max-w-2xl"
    >
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-8 border-b border-outline-variant">
          <button
            type="button"
            onClick={() => setActiveTab('book')}
            className={`pb-3 font-label text-label-md border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'book'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-primary'
            }`}
          >
            New Booking
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={`pb-3 font-label text-label-md border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'saved'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-primary'
            }`}
          >
            My Stays ({bookings.length})
          </button>
        </div>

        {activeTab === 'saved' ? (
          <div className="flex flex-col gap-6">
            {bookings.length === 0 ? (
              <div className="py-12 border-y border-outline-variant text-center flex flex-col items-center gap-4">
                <p className="font-body text-body-md text-on-surface-variant max-w-sm">
                  You have no upcoming stays saved in this browser.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('book')}
                  className="border border-primary px-6 py-3 uppercase font-label text-label-lg text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                >
                  Book a Room
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-outline-variant border-y border-outline-variant">
                {bookings.map((b) => (
                  <li key={b.id} className="py-6 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-headline text-headline-md text-primary">
                          {b.roomName}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                          {formatReadableDate(b.checkIn)} – {formatReadableDate(b.checkOut)} ({b.nights} {b.nights === 1 ? 'Night' : 'Nights'})
                        </span>
                      </div>
                      <span className="font-mono text-mono-sm text-primary shrink-0">
                        {b.code}
                      </span>
                    </div>

                    <div className="text-body-sm font-body text-on-surface-variant flex flex-col gap-1">
                      <span>Reserved for {b.name} ({b.guests} {b.guests === 1 ? 'Guest' : 'Guests'})</span>
                      <span className="font-mono text-primary font-semibold tabular-nums">
                        Total: €{b.totalPrice}
                      </span>
                      {b.specialRequests && (
                        <span className="text-outline">Requests: {b.specialRequests}</span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() => downloadHotelCalendarInvite(b)}
                        className="inline-flex items-center gap-2 border border-outline-variant px-4 py-2 font-body text-body-sm text-primary hover:border-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <CalendarPlus className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Add to Calendar
                      </button>
                      <button
                        type="button"
                        onClick={() => onCancelBooking(b.id)}
                        className="inline-flex items-center gap-2 border border-outline-variant px-4 py-2 font-body text-body-sm text-on-surface-variant hover:border-error hover:text-error transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Cancel Booking
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : confirmed ? (
          <div className="flex flex-col gap-8">
            <div className="bg-surface-container-low border border-outline-variant p-6 md:p-8 flex flex-col gap-5">
              <div className="flex items-center gap-3 text-success">
                <Check className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-title text-title-lg font-medium">
                  Reservation Confirmed
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-body text-body-sm text-on-surface-variant">
                  Confirmation Reference
                </span>
                <span className="font-mono text-2xl tracking-wider text-primary">
                  {confirmed.code}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-5 border-t border-outline-variant text-body-sm">
                <div>
                  <dt className="text-outline">Room</dt>
                  <dd className="text-primary mt-0.5">{confirmed.roomName}</dd>
                </div>
                <div>
                  <dt className="text-outline">Check-In</dt>
                  <dd className="text-primary mt-0.5">{formatReadableDate(confirmed.checkIn)} (3:00 PM)</dd>
                </div>
                <div>
                  <dt className="text-outline">Check-Out</dt>
                  <dd className="text-primary mt-0.5">{formatReadableDate(confirmed.checkOut)} (11:00 AM)</dd>
                </div>
                <div>
                  <dt className="text-outline">Duration</dt>
                  <dd className="text-primary mt-0.5 tabular-nums">
                    {confirmed.nights} {confirmed.nights === 1 ? 'Night' : 'Nights'}
                  </dd>
                </div>
                <div>
                  <dt className="text-outline">Guest</dt>
                  <dd className="text-primary mt-0.5">{confirmed.name}</dd>
                </div>
                <div>
                  <dt className="text-outline">Total Price</dt>
                  <dd className="text-primary font-mono text-base font-semibold mt-0.5 tabular-nums">
                    €{confirmed.totalPrice}
                  </dd>
                </div>
              </dl>

              <p className="font-body text-body-sm text-on-surface-variant pt-4 border-t border-outline-variant">
                We look forward to welcoming you at {HOTEL_INFO.addressLine1}. This stay is saved under My Stays.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => downloadHotelCalendarInvite(confirmed)}
                className="inline-flex items-center justify-center gap-2 border border-primary bg-primary text-on-primary px-6 py-3 uppercase font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <CalendarPlus className="w-4 h-4" strokeWidth={1.5} />
                Download Invite (.ics)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('saved')}
                className="inline-flex items-center justify-center border border-outline-variant text-primary px-6 py-3 uppercase font-label text-label-lg hover:border-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                View My Stays
              </button>
              <button
                type="button"
                onClick={handleResetForm}
                className="border-b border-outline-variant hover:border-primary pb-0.5 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer ml-auto"
              >
                Book another room
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-7" noValidate>
            {/* Room selection */}
            <fieldset className="flex flex-col gap-3">
              <legend className="font-title text-body-sm font-semibold text-primary">
                Select Accommodation
              </legend>
              <div className="grid grid-cols-1 gap-2">
                {ROOM_TYPES.map((room) => {
                  const active = roomId === room.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setRoomId(room.id)}
                      className={`w-full text-left p-4 border transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                        active
                          ? 'border-primary bg-surface-container-high'
                          : 'border-outline-variant hover:border-outline'
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-title text-title-lg text-primary">
                          {room.name}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {room.subtitle}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-0.5 shrink-0">
                        <span className="font-mono text-primary font-semibold tabular-nums">
                          €{room.pricePerNight}
                        </span>
                        <span className="font-body text-body-sm text-outline">/ night</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Dates & Nights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="check-in" className="font-title text-body-sm font-semibold text-primary">
                  Check-In Date
                </label>
                <input
                  id="check-in"
                  type="date"
                  min={minCheckIn}
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    setErrors((prev) => ({ ...prev, checkIn: undefined }));
                  }}
                  className="w-full h-12 px-4 bg-surface-container-low border border-outline-variant text-primary font-body text-body-md focus:outline-none focus:border-primary tabular-nums"
                />
                {errors.checkIn && (
                  <p className="font-body text-body-sm text-error" role="alert">
                    {errors.checkIn}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="nights-count" className="font-title text-body-sm font-semibold text-primary">
                  Duration (Nights)
                </label>
                <select
                  id="nights-count"
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="w-full h-12 px-4 bg-surface-container-low border border-outline-variant text-primary font-body text-body-md focus:outline-none focus:border-primary tabular-nums"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((n) => (
                    <option key={n} value={n} className="bg-surface text-primary">
                      {n} {n === 1 ? 'Night' : 'Nights'} (Check-out {formatReadableDate(getCheckoutDateString(checkIn, n))})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Guests */}
            <fieldset className="flex flex-col gap-3">
              <legend className="font-title text-body-sm font-semibold text-primary">
                Number of Guests
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((count) => (
                  <button
                    key={count}
                    type="button"
                    disabled={count > selectedRoom.maxGuests}
                    onClick={() => setGuests(count)}
                    className={`h-11 border font-mono text-mono-sm tabular-nums transition-colors cursor-pointer ${
                      count > selectedRoom.maxGuests
                        ? 'border-outline-variant/30 text-outline opacity-40 cursor-not-allowed'
                        : guests === count
                          ? 'border-primary bg-primary text-on-primary'
                          : 'border-outline-variant text-on-surface hover:border-primary'
                    }`}
                  >
                    {count} {count === 1 ? 'Guest' : 'Guests'}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Guest Details */}
            <div className="pt-6 border-t border-outline-variant flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-headline-md text-primary">
                  Guest Details
                </h3>
                <span className="font-mono text-primary font-semibold text-lg tabular-nums">
                  Total: €{totalPrice}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="guest-name" className="font-title text-body-sm font-semibold text-primary">
                  Full Name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Sophie van der Meer"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  className="w-full h-12 px-4 bg-surface-container-low border border-outline-variant text-primary placeholder:text-outline font-body text-body-md focus:outline-none focus:border-primary"
                />
                {errors.name && (
                  <p className="font-body text-body-sm text-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="guest-email" className="font-title text-body-sm font-semibold text-primary">
                    Email
                  </label>
                  <input
                    id="guest-email"
                    type="email"
                    autoComplete="email"
                    placeholder="sophie@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    className="w-full h-12 px-4 bg-surface-container-low border border-outline-variant text-primary placeholder:text-outline font-body text-body-md focus:outline-none focus:border-primary"
                  />
                  {errors.email && (
                    <p className="font-body text-body-sm text-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="guest-phone" className="font-title text-body-sm font-semibold text-primary">
                    Phone
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+31 20 555 0192"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    className="w-full h-12 px-4 bg-surface-container-low border border-outline-variant text-primary placeholder:text-outline font-body text-body-md focus:outline-none focus:border-primary"
                  />
                  {errors.phone && (
                    <p className="font-body text-body-sm text-error" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="guest-requests" className="font-title text-body-sm font-semibold text-primary">
                  Special Requests &amp; Arrival Time
                </label>
                <textarea
                  id="guest-requests"
                  rows={3}
                  placeholder="Estimated arrival time, high floor preference, dietary notes..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant text-primary placeholder:text-outline font-body text-body-md focus:outline-none focus:border-primary resize-none"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <button
                type="submit"
                className="w-full h-13 border border-primary bg-primary text-on-primary uppercase font-label text-label-lg hover:bg-primary-container focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
              >
                Confirm Stay (€{totalPrice})
              </button>
              <p className="font-body text-body-sm text-outline text-center">
                Free cancellation up to 48 hours before check-in. No prepayment required.
              </p>
            </div>
          </form>
        )}
      </div>
    </OverlayShell>
  );
}
