import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabaseServerClient } from './_lib/supabase.js';

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  const supabase = getSupabaseServerClient();
  res.status(200).json({
    ok: true,
    service: 'hotel-jay-palace-serverless-api',
    database: supabase ? 'supabase' : 'fallback-seed',
    timestamp: new Date().toISOString(),
  });
}
