import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CalendarPlus, Check, Trash2 } from 'lucide-react';
import {
  OCCASIONS,
  RESTAURANT_INFO,
  SEATING_OPTIONS,
  TIME_SLOTS,
  type SeatingOption,
} from '../data/restaurant';
import {
  downloadCalendarInvite,
  formatReadableDate,
  generateConfirmationCode,
  getNextOpenDateString,
  isOpenDay,
  type Reservation,
} from '../utils/reservations';
import { OverlayShell } from './OverlayShell';

interface ReservationDrawerProps {
  open: boolean;
  onClose: () => void;
  reservations: Reservation[];
  onCreateReservation: (reservation: Reservation) => void;
  onCancelReservation: (id: string) => void;
  presetSeating?: SeatingOption['id'];
  presetExperience?: Reservation['experience'];
}

interface FormErrors {
  date?: string;
  time?: string;
  name?: string;
  email?: string;
  phone?: string;
}

const EXPERIENCE_OPTIONS: {
  key: Reservation['experience'];
  label: string;
  detail: string;
}[] = [
  {
    key: 'a-la-carte',
    label: 'À La Carte',
    detail: 'Choose freely from the evening menu.',
  },
  {
    key: 'tasting',
    label: 'Harvest Tasting',
    detail: `Five courses · $${RESTAURANT_INFO.tastingPrice} per guest.`,
  },
  {
    key: 'tasting-pairing',
    label: 'Tasting & Pairing',
    detail: `Five courses with cellar wines · $${RESTAURANT_INFO.tastingPrice + RESTAURANT_INFO.pairingPrice} per guest.`,
  },
];

export function ReservationDrawer({
  open,
  onClose,
  reservations,
  onCreateReservation,
  onCancelReservation,
  presetSeating,
  presetExperience,
}: ReservationDrawerProps) {
  const [activeTab, setActiveTab] = useState<'book' | 'saved'>('book');
  const [confirmed, setConfirmed] = useState<Reservation | null>(null);

  const [date, setDate] = useState<string>(() => getNextOpenDateString(1));
  const [guests, setGuests] = useState<number>(2);
  const [seatingId, setSeatingId] = useState<SeatingOption['id']>('dining-room');
  const [time, setTime] = useState<string>('7:00 PM');
  const [experience, setExperience] = useState<Reservation['experience']>('a-la-carte');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [occasion, setOccasion] = useState<string>('None');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});

  const minDate = useMemo(() => getNextOpenDateString(0), []);

  useEffect(() => {
    if (open) {
      setConfirmed(null);
      setErrors({});
      setActiveTab('book');
      if (presetSeating) {
        setSeatingId(presetSeating);
        const target = SEATING_OPTIONS.find((s) => s.id === presetSeating);
        if (target && guests > target.maxParty) {
          setGuests(target.maxParty);
        }
      }
      if (presetExperience) {
        setExperience(presetExperience);
      }
    }
    // Only reset presets when drawer opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, presetSeating, presetExperience]);

  const handleGuestsChange = (nextGuests: number) => {
    setGuests(nextGuests);
    const currentSeating = SEATING_OPTIONS.find((s) => s.id === seatingId);
    if (currentSeating && nextGuests > currentSeating.maxParty) {
      setSeatingId('dining-room');
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!date) {
      nextErrors.date = 'Please choose a dining date.';
    } else if (!isOpenDay(date)) {
      nextErrors.date = 'Ember & Salt is closed on Mondays and Tuesdays. Please select Wednesday through Sunday.';
    }

    if (!time) {
      nextErrors.time = 'Please choose a seating time.';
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
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const seating =
      SEATING_OPTIONS.find((option) => option.id === seatingId) ?? SEATING_OPTIONS[0];

    const newReservation: Reservation = {
      id: `${Date.now()}`,
      code: generateConfirmationCode(),
      date,
      time,
      guests,
      seatingId: seating.id,
      seatingLabel: seating.label,
      experience,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      occasion,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    onCreateReservation(newReservation);
    setConfirmed(newReservation);
    setErrors({});
  };

  const handleResetForm = () => {
    setConfirmed(null);
    setNotes('');
    setOccasion('None');
    setActiveTab('book');
  };

  return (
    <OverlayShell
      open={open}
      onClose={onClose}
      title="Reserve a Table"
      subtitle={`${RESTAURANT_INFO.hoursLabel} · ${RESTAURANT_INFO.closedDaysLabel}`}
      widthClass="max-w-2xl"
    >
      <div className="flex flex-col gap-8">
        {/* Drawer Tabs */}
        <div className="flex items-center gap-8 border-b border-outline-variant">
          <button
            type="button"
            onClick={() => {
              setActiveTab('book');
            }}
            className={`pb-3 font-label text-label-md border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'book'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-primary'
            }`}
          >
            New Reservation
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
            My Reservations ({reservations.length})
          </button>
        </div>

        {activeTab === 'saved' ? (
          <div className="flex flex-col gap-6">
            {reservations.length === 0 ? (
              <div className="py-12 border-y border-outline-variant text-center flex flex-col items-center gap-4">
                <p className="font-body text-body-md text-on-surface-variant max-w-sm">
                  You have no upcoming reservations saved in this browser.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('book')}
                  className="border border-primary px-6 py-3 uppercase font-label text-label-lg text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                >
                  Book a Table
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-outline-variant border-y border-outline-variant">
                {reservations.map((res) => (
                  <li key={res.id} className="py-6 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-headline text-headline-md text-primary">
                          {formatReadableDate(res.date)}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                          {res.time} · {res.guests} {res.guests === 1 ? 'Guest' : 'Guests'} ·{' '}
                          {res.seatingLabel}
                        </span>
                      </div>
                      <span className="font-mono text-mono-sm text-primary shrink-0">
                        {res.code}
                      </span>
                    </div>

                    <div className="text-body-sm font-body text-on-surface-variant flex flex-col gap-1">
                      <span>Reserved for {res.name}</span>
                      <span>
                        {EXPERIENCE_OPTIONS.find((e) => e.key === res.experience)?.label}
                        {res.occasion !== 'None' ? ` · ${res.occasion}` : ''}
                      </span>
                      {res.notes && (
                        <span className="text-outline">Notes: {res.notes}</span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() => downloadCalendarInvite(res)}
                        className="inline-flex items-center gap-2 border border-outline-variant px-4 py-2 font-body text-body-sm text-primary hover:border-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <CalendarPlus className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Add to Calendar
                      </button>
                      <button
                        type="button"
                        onClick={() => onCancelReservation(res.id)}
                        className="inline-flex items-center gap-2 border border-outline-variant px-4 py-2 font-body text-body-sm text-on-surface-variant hover:border-error hover:text-error transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Cancel Reservation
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
                  <dt className="text-outline">Date</dt>
                  <dd className="text-primary mt-0.5">{formatReadableDate(confirmed.date)}</dd>
                </div>
                <div>
                  <dt className="text-outline">Time</dt>
                  <dd className="text-primary mt-0.5 tabular-nums">{confirmed.time}</dd>
                </div>
                <div>
                  <dt className="text-outline">Party Size</dt>
                  <dd className="text-primary mt-0.5 tabular-nums">
                    {confirmed.guests} {confirmed.guests === 1 ? 'Guest' : 'Guests'}
                  </dd>
                </div>
                <div>
                  <dt className="text-outline">Seating</dt>
                  <dd className="text-primary mt-0.5">{confirmed.seatingLabel}</dd>
                </div>
                <div>
                  <dt className="text-outline">Guest</dt>
                  <dd className="text-primary mt-0.5">{confirmed.name}</dd>
                </div>
                <div>
                  <dt className="text-outline">Experience</dt>
                  <dd className="text-primary mt-0.5">
                    {EXPERIENCE_OPTIONS.find((e) => e.key === confirmed.experience)?.label}
                  </dd>
                </div>
              </dl>

              <p className="font-body text-body-sm text-on-surface-variant pt-4 border-t border-outline-variant">
                We look forward to welcoming you at {RESTAURANT_INFO.addressLine1},{' '}
                {RESTAURANT_INFO.addressLine2}. This reservation is saved under My Reservations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => downloadCalendarInvite(confirmed)}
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
                View My Reservations
              </button>
              <button
                type="button"
                onClick={handleResetForm}
                className="border-b border-outline-variant hover:border-primary pb-0.5 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer ml-auto"
              >
                Book another table
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-7" noValidate>
            {/* Guests */}
            <fieldset className="flex flex-col gap-3">
              <legend className="font-title text-body-sm font-semibold text-primary">
                Party Size
              </legend>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => handleGuestsChange(count)}
                    className={`h-11 border font-mono text-mono-sm tabular-nums transition-colors cursor-pointer ${
                      guests === count
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-variant text-on-surface hover:border-primary'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
              <p className="font-body text-body-sm text-outline">
                For parties of 9 or more, call {RESTAURANT_INFO.phone} to inquire about the private cellar room.
              </p>
            </fieldset>

            {/* Date */}
            <div className="flex flex-col gap-2">
              <label htmlFor="reserve-date" className="font-title text-body-sm font-semibold text-primary">
                Date
              </label>
              <input
                id="reserve-date"
                type="date"
                min={minDate}
                value={date}
                onChange={(e) => {
                  const val = e.target.value;
                  setDate(val);
                  if (val && !isOpenDay(val)) {
                    setErrors((prev) => ({
                      ...prev,
                      date: 'Closed Monday & Tuesday. Please choose Wednesday through Sunday.',
                    }));
                  } else {
                    setErrors((prev) => ({ ...prev, date: undefined }));
                  }
                }}
                className="w-full h-12 px-4 bg-surface-container-low border border-outline-variant text-primary font-body text-body-md focus:outline-none focus:border-primary tabular-nums"
              />
              {errors.date && (
                <p className="font-body text-body-sm text-error" role="alert">
                  {errors.date}
                </p>
              )}
            </div>

            {/* Time Slots */}
            <fieldset className="flex flex-col gap-3">
              <legend className="font-title text-body-sm font-semibold text-primary">
                Preferred Time
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setTime(slot);
                      setErrors((prev) => ({ ...prev, time: undefined }));
                    }}
                    className={`h-11 border font-mono text-mono-sm tabular-nums transition-colors cursor-pointer ${
                      time === slot
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-variant text-on-surface hover:border-primary'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {errors.time && (
                <p className="font-body text-body-sm text-error" role="alert">
                  {errors.time}
                </p>
              )}
            </fieldset>

            {/* Seating Area */}
            <fieldset className="flex flex-col gap-3">
              <legend className="font-title text-body-sm font-semibold text-primary">
                Seating Area
              </legend>
              <div className="grid grid-cols-1 gap-2">
                {SEATING_OPTIONS.map((option) => {
                  const disabled = guests > option.maxParty;
                  const active = seatingId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => setSeatingId(option.id)}
                      className={`w-full text-left p-4 border transition-colors flex flex-col gap-1 ${
                        disabled
                          ? 'border-outline-variant/50 text-outline opacity-50 cursor-not-allowed'
                          : active
                            ? 'border-primary bg-surface-container-high cursor-pointer'
                            : 'border-outline-variant hover:border-outline cursor-pointer'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-title text-title-lg text-primary">
                          {option.label}
                        </span>
                        <span className="font-body text-body-sm text-outline tabular-nums">
                          Up to {option.maxParty} guests
                        </span>
                      </div>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Dining Experience */}
            <fieldset className="flex flex-col gap-3">
              <legend className="font-title text-body-sm font-semibold text-primary">
                Menu Selection
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {EXPERIENCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setExperience(opt.key)}
                    className={`text-left p-3.5 border transition-colors flex flex-col gap-1 cursor-pointer ${
                      experience === opt.key
                        ? 'border-primary bg-surface-container-high'
                        : 'border-outline-variant hover:border-outline'
                    }`}
                  >
                    <span className="font-title text-body-sm font-semibold text-primary">
                      {opt.label}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant leading-snug">
                      {opt.detail}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Guest Details */}
            <div className="pt-6 border-t border-outline-variant flex flex-col gap-5">
              <h3 className="font-headline text-headline-md text-primary">
                Guest Details
              </h3>

              <div className="flex flex-col gap-2">
                <label htmlFor="guest-name" className="font-title text-body-sm font-semibold text-primary">
                  Full Name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Clara Bennett"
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
                    placeholder="clara@example.com"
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
                    placeholder="(707) 555-0123"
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
                <label htmlFor="guest-occasion" className="font-title text-body-sm font-semibold text-primary">
                  Occasion
                </label>
                <select
                  id="guest-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full h-12 px-4 bg-surface-container-low border border-outline-variant text-primary font-body text-body-md focus:outline-none focus:border-primary"
                >
                  {OCCASIONS.map((item) => (
                    <option key={item} value={item} className="bg-surface text-primary">
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="guest-notes" className="font-title text-body-sm font-semibold text-primary">
                  Dietary Notes &amp; Requests
                </label>
                <textarea
                  id="guest-notes"
                  rows={3}
                  placeholder="Allergies, seating preferences, or special requests..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant text-primary placeholder:text-outline font-body text-body-md focus:outline-none focus:border-primary resize-none"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <button
                type="submit"
                className="w-full h-13 border border-primary bg-primary text-on-primary uppercase font-label text-label-lg hover:bg-primary-container focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
              >
                Confirm Reservation
              </button>
              <p className="font-body text-body-sm text-outline text-center">
                Reservations are held for 15 minutes past the reserved time. No cancellation fee.
              </p>
            </div>
          </form>
        )}
      </div>
    </OverlayShell>
  );
}
