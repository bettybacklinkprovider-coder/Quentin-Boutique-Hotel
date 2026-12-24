import { RESTAURANT_INFO, type SeatingOption } from '../data/restaurant';

export interface Reservation {
  id: string;
  code: string;
  date: string; // YYYY-MM-DD
  time: string;
  guests: number;
  seatingId: SeatingOption['id'];
  seatingLabel: string;
  experience: 'a-la-carte' | 'tasting' | 'tasting-pairing';
  name: string;
  email: string;
  phone: string;
  occasion: string;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'ember_and_salt_reservations_v1';

export function loadReservations(): Reservation[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveReservations(reservations: Reservation[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function generateConfirmationCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'ES-';
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Returns true if the YYYY-MM-DD date falls on Wednesday (3) through Sunday (0).
 * Ember & Salt is closed Monday (1) and Tuesday (2).
 */
export function isOpenDay(dateStr: string): boolean {
  if (!dateStr) return false;
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return false;
  const date = new Date(year, month - 1, day);
  const weekday = date.getDay();
  return weekday !== 1 && weekday !== 2;
}

export function getNextOpenDateString(offsetDays = 1): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  while (date.getDay() === 1 || date.getDay() === 2) {
    date.setDate(date.getDate() + 1);
  }
  return formatDateInput(date);
}

export function formatDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function parseTimeToHoursMinutes(timeLabel: string): { hours: number; minutes: number } {
  const match = timeLabel.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return { hours: 19, minutes: 0 };
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours < 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return { hours, minutes };
}

function formatIcsDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}` +
    `T${pad(date.getHours())}${pad(date.getMinutes())}00`
  );
}

export function downloadCalendarInvite(reservation: Reservation): void {
  const [year, month, day] = reservation.date.split('-').map(Number);
  const { hours, minutes } = parseTimeToHoursMinutes(reservation.time);
  const start = new Date(year, month - 1, day, hours, minutes);
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);

  const experienceText =
    reservation.experience === 'tasting-pairing'
      ? 'Seasonal Tasting Menu with Wine Pairing'
      : reservation.experience === 'tasting'
        ? 'Seasonal Tasting Menu'
        : 'À La Carte Seasonal Menu';

  const description = [
    `Confirmation: ${reservation.code}`,
    `Guests: ${reservation.guests}`,
    `Seating: ${reservation.seatingLabel}`,
    `Menu: ${experienceText}`,
    reservation.notes ? `Notes: ${reservation.notes}` : '',
    `Phone: ${RESTAURANT_INFO.phone}`,
  ]
    .filter(Boolean)
    .join('\\n');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ember & Salt//Reservations//EN',
    'BEGIN:VEVENT',
    `UID:${reservation.code}@emberandsalt.example`,
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:Dinner at ${RESTAURANT_INFO.name}`,
    `LOCATION:${RESTAURANT_INFO.addressLine1}, ${RESTAURANT_INFO.addressLine2}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ember-and-salt-${reservation.code.toLowerCase()}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
