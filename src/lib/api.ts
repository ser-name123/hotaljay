import type {
  BookingConfirmation,
  BookingPayload,
  InquiryPayload,
  Room,
  Testimonial,
} from '../types';

export async function fetchCatalog(): Promise<{
  rooms: Room[];
  testimonials: Testimonial[];
  source: string;
}> {
  const res = await fetch('/api/rooms?include=all');
  if (!res.ok) {
    throw new Error('Failed to load accommodations');
  }
  return res.json();
}

export async function submitBooking(
  payload: BookingPayload
): Promise<{ ok: boolean; storedIn: string; booking: BookingConfirmation }> {
  const res = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Unable to complete booking');
  }
  return data;
}

export async function submitInquiry(
  payload: InquiryPayload
): Promise<{ ok: boolean; storedIn: string }> {
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Unable to send inquiry');
  }
  return data;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
