import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabaseServerClient } from './_lib/supabase.js';

const ALLOWED_TYPES = new Set(['general', 'wedding', 'dining', 'experience']);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  const {
    type = 'general',
    fullName,
    email,
    phone,
    preferredDate = null,
    guestCount = null,
    venueOrExperience = '',
    message,
  } = body;

  if (!fullName || !email || !phone || !message) {
    return res.status(400).json({ error: 'Please fill in your name, email, phone, and message.' });
  }

  const normalizedType = ALLOWED_TYPES.has(type) ? type : 'general';
  const supabase = getSupabaseServerClient();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('inquiries')
        .insert({
          type: normalizedType,
          full_name: String(fullName).trim(),
          email: String(email).trim(),
          phone: String(phone).trim(),
          preferred_date: preferredDate || null,
          guest_count: guestCount ? Number(guestCount) : null,
          venue_or_experience: String(venueOrExperience || '').trim(),
          message: String(message).trim(),
          status: 'new',
        })
        .select('id, type, status, created_at')
        .single();

      if (error) throw error;

      return res.status(201).json({
        ok: true,
        storedIn: 'supabase',
        inquiry: data,
      });
    } catch (err) {
      console.error('[api/inquiries] Supabase insert failed:', err);
      return res.status(500).json({ error: 'Unable to submit your inquiry right now.' });
    }
  }

  return res.status(201).json({
    ok: true,
    storedIn: 'demo',
    inquiry: {
      id: `inq-${Date.now()}`,
      type: normalizedType,
      status: 'new',
      created_at: new Date().toISOString(),
    },
  });
}
