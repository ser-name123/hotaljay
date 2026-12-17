import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '.local-data.json');
const PORT = Number(process.env.API_PORT || 3001);

// Load .env if present (zero external deps)
const envPath = path.resolve(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      const k = trimmed.slice(0, eqIdx).trim();
      const v = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
      if (!process.env[k]) process.env[k] = v;
    }
  }
}

const SEED_ROOMS = [
  {
    id: 'room-jay-palace-royal-suite',
    slug: 'jay-palace-royal-suite',
    name: 'Jay Palace Royal Suite',
    category: 'Suite',
    tagline: 'Spacious A.C. king suite with lounge seating and warm ambient lighting',
    description:
      'Well-appointed air-conditioned suite featuring a comfortable king-size bed, patterned lounge sofa, wardrobe & refreshment console, LED TV, and a clean modern rain-shower bathroom.',
    price_per_night: 0,
    size_sqft: 480,
    max_guests: 3,
    bed_type: 'King Bed + Lounge Seating',
    view_type: 'Palace Courtyard & Garden',
    amenities: [
      'Air Conditioning',
      'Lounge Sofa Seating',
      'LED TV & Wi-Fi',
      'Tea & Coffee Kettle',
      'Modern Attached Bathroom',
      'Room Service Available',
    ],
    image_url: '/images/suite-royal.jpg',
    featured: true,
    is_available: true,
    sort_order: 1,
  },
  {
    id: 'room-executive-heritage-room',
    slug: 'executive-heritage-room',
    name: 'Executive A.C. Room',
    category: 'Cottage',
    tagline: 'Comfortable air-conditioned room with modern wood interiors',
    description:
      'Ideal for devotees visiting Khatu Shyam Ji Temple, families, and highway travellers on N.H.-52 — offering recessed ambient lighting, clean bedding, wardrobe storage, and split A.C.',
    price_per_night: 0,
    size_sqft: 340,
    max_guests: 2,
    bed_type: 'Double / King Bed',
    view_type: 'Palace Lawn View',
    amenities: [
      'Split Air Conditioning',
      'Warm Cove Lighting',
      'Wardrobe & Mirror Console',
      'Tea & Coffee Maker',
      'Attached Modern Bathroom',
      'On-Site Parking Access',
    ],
    image_url: '/images/suite-villa.jpg',
    featured: true,
    is_available: true,
    sort_order: 2,
  },
  {
    id: 'room-garden-deluxe-room',
    slug: 'garden-deluxe-room',
    name: 'Deluxe A.C. Room',
    category: 'Villa',
    tagline: 'Welcoming contemporary room with serene garden & evening comfort',
    description:
      'Thoughtfully furnished room designed for a restful stay near Khatu Shyam Ji, featuring crisp linens, smart TV entertainment, refreshment cabinet, and a spotless modern bathroom.',
    price_per_night: 0,
    size_sqft: 310,
    max_guests: 2,
    bed_type: 'Queen / King Bed',
    view_type: 'Open Garden View',
    amenities: [
      'Air Conditioning',
      'Smart TV & Wi-Fi',
      'Refreshment Console',
      'Modern Rain Shower',
      'Daily Housekeeping',
      'Convenient Highway Access',
    ],
    image_url: '/images/gallery-suite-night.jpg',
    featured: true,
    is_available: true,
    sort_order: 3,
  },
  {
    id: 'room-family-celebration-suite',
    slug: 'family-celebration-suite',
    name: 'Family Room / Group Stay',
    category: 'Royal Residence',
    tagline: 'Generous family accommodation ideal for darshan trips & wedding guests',
    description:
      'Spacious stay option tailored for families travelling together for Khatu Shyam Ji darshan, weekend trips, or family weddings & celebrations at Hotel Jay Palace.',
    price_per_night: 0,
    size_sqft: 620,
    max_guests: 4,
    bed_type: 'King Bed + Extra Seating / Bed Option',
    view_type: 'Palace & Lawn View',
    amenities: [
      'Spacious Family Layout',
      'Air Conditioning',
      'LED TV & Wardrobe',
      'Modern Attached Bathroom',
      'Easy Restaurant & Lawn Access',
      'Free On-Site Parking',
    ],
    image_url: '/images/gallery-suite-glow.jpg',
    featured: false,
    is_available: true,
    sort_order: 4,
  },
];

const SEED_TESTIMONIALS = [
  {
    id: 't-1',
    guest_name: 'Rajesh & Sunita Sharma',
    origin: 'Jaipur',
    rating: 5,
    quote:
      'Very convenient stay on N.H.-52 Reengus while visiting Khatu Shyam Ji Temple. Clean rooms, warm hospitality, and great family dining.',
    stay_type: 'Khatu Shyam Ji Darshan Stay',
  },
  {
    id: 't-2',
    guest_name: 'Vikram Singh Rathore',
    origin: 'Sikar',
    rating: 5,
    quote:
      'We hosted a family gathering and dinner on the green lawn at Hotel Jay Palace. The evening lighting, food, and staff behaviour were wonderful.',
    stay_type: 'Family Celebration & Dining',
  },
  {
    id: 't-3',
    guest_name: 'Pooja & Ankit Agarwal',
    origin: 'Delhi NCR',
    rating: 5,
    quote:
      'Easy to reach right opposite Bawdi ka Balaji on N.H.-52. Spotless modern rooms, spacious parking, and peaceful open garden seating.',
    stay_type: 'Family Room Stay',
  },
];

function getSupabase() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key || url.includes('your-project-ref')) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

function readLocalStore() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    }
  } catch {
    // ignore corrupt store
  }
  return { bookings: [], inquiries: [] };
}

function writeLocalStore(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) reject(new Error('Body too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function generateBookingReference() {
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
  const yr = new Date().getFullYear().toString().slice(-2);
  return `HJP-${yr}-${rand}`;
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, {});
  }

  const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = parsedUrl.pathname;
  const supabase = getSupabase();

  try {
    if (pathname === '/api/health' && req.method === 'GET') {
      return sendJson(res, 200, {
        ok: true,
        service: 'hotel-jay-palace-local-serverless',
        database: supabase ? 'supabase' : 'local-json-store',
        timestamp: new Date().toISOString(),
      });
    }

    if (pathname === '/api/rooms' && req.method === 'GET') {
      const includeAll = parsedUrl.searchParams.get('include') === 'all';
      if (supabase) {
        const { data: rooms, error } = await supabase
          .from('rooms')
          .select('*')
          .eq('is_available', true)
          .order('sort_order', { ascending: true });
        if (!error && rooms && rooms.length > 0) {
          let testimonials = SEED_TESTIMONIALS;
          if (includeAll) {
            const { data: tData } = await supabase
              .from('testimonials')
              .select('*')
              .eq('is_published', true);
            if (tData && tData.length > 0) testimonials = tData;
          }
          return sendJson(res, 200, {
            source: 'supabase',
            rooms,
            ...(includeAll ? { testimonials } : {}),
          });
        }
      }
      return sendJson(res, 200, {
        source: 'local',
        rooms: SEED_ROOMS,
        ...(includeAll ? { testimonials: SEED_TESTIMONIALS } : {}),
      });
    }

    if (pathname === '/api/bookings' && req.method === 'POST') {
      const body = await parseBody(req);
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
        return sendJson(res, 400, { error: 'Please complete all required reservation fields.' });
      }

      const totalNights = Math.round(
        (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
      );
      if (Number.isNaN(totalNights) || totalNights < 1) {
        return sendJson(res, 400, { error: 'Check-out date must be after check-in date.' });
      }

      const room = SEED_ROOMS.find((r) => r.slug === roomSlug) || SEED_ROOMS[0];
      const safeRooms = Math.max(1, Math.min(10, Number(roomsCount) || 1));
      const safeGuests = Math.max(1, Math.min(12, Number(guests) || 2));
      const referenceCode = generateBookingReference();
      const estimatedTotal = room.price_per_night * totalNights * safeRooms;

      if (supabase) {
        const { data: dbRoom } = await supabase
          .from('rooms')
          .select('id, slug, name, price_per_night')
          .eq('slug', roomSlug)
          .maybeSingle();

        const rate = dbRoom?.price_per_night ?? room.price_per_night;
        const { data: inserted, error } = await supabase
          .from('bookings')
          .insert({
            reference_code: referenceCode,
            room_id: dbRoom?.id ?? null,
            room_slug: dbRoom?.slug ?? room.slug,
            room_name: dbRoom?.name ?? room.name,
            guest_name: String(guestName).trim(),
            guest_email: String(guestEmail).trim(),
            guest_phone: String(guestPhone).trim(),
            check_in: checkIn,
            check_out: checkOut,
            guests: safeGuests,
            rooms_count: safeRooms,
            total_nights: totalNights,
            estimated_total: rate * totalNights * safeRooms,
            special_requests: String(specialRequests || '').trim(),
            status: 'pending',
          })
          .select('reference_code, room_name, check_in, check_out, total_nights, estimated_total, status')
          .single();

        if (error) throw error;
        return sendJson(res, 201, { ok: true, storedIn: 'supabase', booking: inserted });
      }

      const record = {
        id: `bk-${Date.now()}`,
        reference_code: referenceCode,
        room_slug: room.slug,
        room_name: room.name,
        guest_name: String(guestName).trim(),
        guest_email: String(guestEmail).trim(),
        guest_phone: String(guestPhone).trim(),
        check_in: checkIn,
        check_out: checkOut,
        guests: safeGuests,
        rooms_count: safeRooms,
        total_nights: totalNights,
        estimated_total: estimatedTotal,
        special_requests: String(specialRequests || '').trim(),
        status: 'pending',
        created_at: new Date().toISOString(),
      };

      const store = readLocalStore();
      store.bookings.unshift(record);
      writeLocalStore(store);

      return sendJson(res, 201, { ok: true, storedIn: 'local-json-store', booking: record });
    }

    if (pathname === '/api/inquiries' && req.method === 'POST') {
      const body = await parseBody(req);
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
        return sendJson(res, 400, { error: 'Please fill in your name, email, phone, and message.' });
      }

      if (supabase) {
        const { data, error } = await supabase
          .from('inquiries')
          .insert({
            type,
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
        return sendJson(res, 201, { ok: true, storedIn: 'supabase', inquiry: data });
      }

      const record = {
        id: `inq-${Date.now()}`,
        type,
        full_name: String(fullName).trim(),
        email: String(email).trim(),
        phone: String(phone).trim(),
        preferred_date: preferredDate || null,
        guest_count: guestCount ? Number(guestCount) : null,
        venue_or_experience: String(venueOrExperience || '').trim(),
        message: String(message).trim(),
        status: 'new',
        created_at: new Date().toISOString(),
      };

      const store = readLocalStore();
      store.inquiries.unshift(record);
      writeLocalStore(store);

      return sendJson(res, 201, { ok: true, storedIn: 'local-json-store', inquiry: record });
    }

    return sendJson(res, 404, { error: 'API route not found' });
  } catch (err) {
    console.error('[local-api] Error:', err);
    return sendJson(res, 500, { error: 'Internal server error' });
  }
});

server.listen(PORT, () => {
  console.log(`[Hotel Jay Palace API] Listening on http://localhost:${PORT} (${getSupabase() ? 'Supabase' : 'Local JSON mode'})`);
});
