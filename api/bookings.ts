import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabaseServerClient } from './_lib/supabase.js';
import { SEED_ROOMS, generateBookingReference } from './_lib/data.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  const {
    roomSlug,
    guestName,
    guestEmail,
    guestPhone,
    checkIn,
    checkOut,
    guests = 2,
    roomsCount = 1,
    specialRequests = '',
  } = body;

  if (!guestName || !guestEmail || !guestPhone || !checkIn || !checkOut || !roomSlug) {
    return res.status(400).json({ error: 'Please complete all required reservation fields.' });
  }

  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffMs = end.getTime() - start.getTime();
  const totalNights = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (Number.isNaN(totalNights) || totalNights < 1) {
    return res.status(400).json({ error: 'Check-out date must be after check-in date.' });
  }

  const fallbackRoom = SEED_ROOMS.find((r) => r.slug === roomSlug) || SEED_ROOMS[0];
  const referenceCode = generateBookingReference();
  const safeRoomsCount = Math.max(1, Math.min(10, Number(roomsCount) || 1));
  const safeGuests = Math.max(1, Math.min(12, Number(guests) || 2));

  const supabase = getSupabaseServerClient();

  if (supabase) {
    try {
      const { data: dbRoom } = await supabase
        .from('rooms')
        .select('id, slug, name, price_per_night')
        .eq('slug', roomSlug)
        .maybeSingle();

      const nightlyRate = dbRoom?.price_per_night ?? fallbackRoom.price_per_night;
      const estimatedTotal = nightlyRate * totalNights * safeRoomsCount;

      const { data: inserted, error } = await supabase
        .from('bookings')
        .insert({
          reference_code: referenceCode,
          room_id: dbRoom?.id ?? null,
          room_slug: dbRoom?.slug ?? fallbackRoom.slug,
          room_name: dbRoom?.name ?? fallbackRoom.name,
          guest_name: String(guestName).trim(),
          guest_email: String(guestEmail).trim(),
          guest_phone: String(guestPhone).trim(),
          check_in: checkIn,
          check_out: checkOut,
          guests: safeGuests,
          rooms_count: safeRoomsCount,
          total_nights: totalNights,
          estimated_total: estimatedTotal,
          special_requests: String(specialRequests || '').trim(),
          status: 'pending',
        })
        .select('reference_code, room_name, check_in, check_out, total_nights, estimated_total, status')
        .single();

      if (error) throw error;

      return res.status(201).json({
        ok: true,
        storedIn: 'supabase',
        booking: inserted,
      });
    } catch (err) {
      console.error('[api/bookings] Supabase insert failed:', err);
      return res.status(500).json({ error: 'Unable to save booking right now. Please try again.' });
    }
  }

  const estimatedTotal = fallbackRoom.price_per_night * totalNights * safeRoomsCount;
  return res.status(201).json({
    ok: true,
    storedIn: 'demo',
    booking: {
      reference_code: referenceCode,
      room_name: fallbackRoom.name,
      check_in: checkIn,
      check_out: checkOut,
      total_nights: totalNights,
      estimated_total: estimatedTotal,
      status: 'pending',
    },
  });
}
