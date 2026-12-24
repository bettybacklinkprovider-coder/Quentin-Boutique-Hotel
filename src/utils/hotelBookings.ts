import { HOTEL_INFO, type RoomType } from '../data/hotel';

export interface HotelBooking {
  id: string;
  code: string;
  roomId: string;
  roomName: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  nights: number;
  guests: number;
  totalPrice: number;
  name: string;
  email: string;
  phone: string;
  specialRequests: string;
  createdAt: string;
}

const STORAGE_KEY = 'quentin_hotel_bookings_v1';

export function loadBookings(): HotelBooking[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookings(bookings: HotelBooking[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors
  }
}

export function generateBookingCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'QH-';
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function getTomorrowDateString(offsetDays = 1): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return formatDateInput(date);
}

export function getCheckoutDateString(checkInStr: string, nights = 2): string {
  const [year, month, day] = checkInStr.split('-').map(Number);
  if (!year || !month || !day) return checkInStr;
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + nights);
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
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatIcsDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}` +
    `T${pad(date.getHours())}${pad(date.getMinutes())}00`
  );
}

export function downloadHotelCalendarInvite(booking: HotelBooking): void {
  const [year, month, day] = booking.checkIn.split('-').map(Number);
  const start = new Date(year, month - 1, day, 15, 0); // 3 PM check-in

  const [outYear, outMonth, outDay] = booking.checkOut.split('-').map(Number);
  const end = new Date(outYear, outMonth - 1, outDay, 11, 0); // 11 AM check-out

  const description = [
    `Confirmation: ${booking.code}`,
    `Room: ${booking.roomName}`,
    `Guests: ${booking.guests}`,
    `Nights: ${booking.nights}`,
    booking.specialRequests ? `Requests: ${booking.specialRequests}` : '',
    `Phone: ${HOTEL_INFO.phone}`,
  ]
    .filter(Boolean)
    .join('\\n');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Quentin Boutique Hotel//Reservations//EN',
    'BEGIN:VEVENT',
    `UID:${booking.code}@quentinbotiquehotel.example`,
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:Stay at ${HOTEL_INFO.name} (${booking.roomName})`,
    `LOCATION:${HOTEL_INFO.addressLine1}, ${HOTEL_INFO.addressLine2}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `quentin-hotel-${booking.code.toLowerCase()}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
