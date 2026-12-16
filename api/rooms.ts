import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabaseServerClient } from './_lib/supabase.js';
import { SEED_ROOMS, SEED_TESTIMONIALS } from './_lib/data.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const supabase = getSupabaseServerClient();
  const includeTestimonials = req.query.include === 'all';

  if (!supabase) {
    return res.status(200).json({
      source: 'seed',
      rooms: SEED_ROOMS,
      ...(includeTestimonials ? { testimonials: SEED_TESTIMONIALS } : {}),
    });
  }

  try {
    const { data: rooms, error: roomsError } = await supabase
      .from('rooms')
      .select('*')
      .eq('is_available', true)
      .order('sort_order', { ascending: true });

    if (roomsError) throw roomsError;

    let testimonials = SEED_TESTIMONIALS;
    if (includeTestimonials) {
      const { data: tData, error: tErr } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false });
      if (!tErr && tData && tData.length > 0) {
        testimonials = tData;
      }
    }

    return res.status(200).json({
      source: 'supabase',
      rooms: rooms && rooms.length > 0 ? rooms : SEED_ROOMS,
      ...(includeTestimonials ? { testimonials } : {}),
    });
  } catch (err) {
    console.error('[api/rooms] Supabase error, falling back to seed:', err);
    return res.status(200).json({
      source: 'seed',
      rooms: SEED_ROOMS,
      ...(includeTestimonials ? { testimonials: SEED_TESTIMONIALS } : {}),
    });
  }
}
