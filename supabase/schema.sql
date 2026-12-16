-- ============================================================================
-- Hotel Jay Palace — Supabase Postgres Schema
-- Follows Supabase & Postgres best practices:
-- - Explicit RLS enabled on every public table
-- - Role-targeted policies using `TO anon, authenticated` (no deprecated auth.role())
-- - Proper constraints, foreign keys, and B-tree indexes for query performance
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Rooms & Suites Catalog
create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null check (category in ('Suite', 'Villa', 'Cottage', 'Royal Residence')),
  tagline text not null,
  description text not null,
  price_per_night integer not null check (price_per_night > 0),
  size_sqft integer not null check (size_sqft > 0),
  max_guests integer not null default 2 check (max_guests between 1 and 12),
  bed_type text not null,
  view_type text not null,
  amenities text[] not null default '{}',
  image_url text not null,
  featured boolean not null default false,
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_rooms_available_sort
  on public.rooms (is_available, sort_order);

-- 2. Room Reservations / Bookings
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  room_id uuid references public.rooms(id) on delete set null,
  room_slug text not null,
  room_name text not null,
  guest_name text not null check (char_length(trim(guest_name)) >= 2),
  guest_email text not null check (position('@' in guest_email) > 1),
  guest_phone text not null check (char_length(trim(guest_phone)) >= 7),
  check_in date not null,
  check_out date not null,
  guests integer not null default 2 check (guests between 1 and 12),
  rooms_count integer not null default 1 check (rooms_count between 1 and 10),
  total_nights integer not null check (total_nights >= 1),
  estimated_total integer not null check (estimated_total >= 0),
  special_requests text default '',
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now(),
  constraint chk_booking_dates check (check_out > check_in)
);

create index if not exists idx_bookings_room_dates
  on public.bookings (room_id, check_in, check_out);

create index if not exists idx_bookings_created_at
  on public.bookings (created_at desc);

-- 3. Dining, Wedding, Experience & General Inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('general', 'wedding', 'dining', 'experience')),
  full_name text not null check (char_length(trim(full_name)) >= 2),
  email text not null check (position('@' in email) > 1),
  phone text not null check (char_length(trim(phone)) >= 7),
  preferred_date date,
  guest_count integer check (guest_count is null or guest_count > 0),
  venue_or_experience text default '',
  message text not null check (char_length(trim(message)) >= 3),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_inquiries_type_created
  on public.inquiries (type, created_at desc);

-- 4. Guest Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null,
  origin text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  quote text not null,
  stay_type text not null,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_testimonials_published
  on public.testimonials (is_published, created_at desc);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.rooms enable row level security;
alter table public.bookings enable row level security;
alter table public.inquiries enable row level security;
alter table public.testimonials enable row level security;

-- Public catalog read access
drop policy if exists "Public can view available rooms" on public.rooms;
create policy "Public can view available rooms"
  on public.rooms
  for select
  to anon, authenticated
  using (is_available = true);

drop policy if exists "Public can view published testimonials" on public.testimonials;
create policy "Public can view published testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (is_published = true);

-- Public submission-only access for bookings & inquiries (no public PII reads)
drop policy if exists "Public can submit booking requests" on public.bookings;
create policy "Public can submit booking requests"
  on public.bookings
  for insert
  to anon, authenticated
  with check (status = 'pending');

drop policy if exists "Public can submit inquiries" on public.inquiries;
create policy "Public can submit inquiries"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (status = 'new');

-- ============================================================================
-- Seed Data for Hotel Jay Palace
-- ============================================================================
insert into public.rooms (
  slug, name, category, tagline, description, price_per_night, size_sqft,
  max_guests, bed_type, view_type, amenities, image_url, featured, sort_order
)
values
  (
    'maharaja-pool-suite',
    'Maharaja Plunge Pool Suite',
    'Suite',
    'Sculpted sandstone arches opening onto a private heated plunge pool',
    'Crafted with hand-carved Jaisalmer stone, warm teak canopy woodwork, and sunlit French doors leading to your secluded courtyard pool and daybed pavilion.',
    18500,
    920,
    3,
    'King Canopy Bed',
    'Private Pool & Royal Garden',
    array['Private Plunge Pool', 'Butler Service', 'Complimentary Breakfast', 'Freestanding Soaking Tub', 'Evening Turndown', 'High-Speed Wi-Fi'],
    '/images/suite-royal.jpg',
    true,
    1
  ),
  (
    'aravalli-veranda-villa',
    'Aravalli Veranda & Jacuzzi Villa',
    'Villa',
    'Panoramic hill views with an open-air stone jacuzzi terrace',
    'Inspired by the serene wilderness of Jawai and Udaipur, this standalone sanctuary pairs timber-beamed interiors with a sprawling sunset deck and heated stone jacuzzi.',
    24000,
    1280,
    4,
    'King Bed + Lounge Daybed',
    'Aravalli Hills & Sunset Deck',
    array['Private Heated Jacuzzi', 'Sunset Veranda', 'Curated Minibar', 'Complimentary Hi-Tea', 'Rain Shower & Bath', '24x7 In-Villa Dining'],
    '/images/suite-villa.jpg',
    true,
    2
  ),
  (
    'heritage-courtyard-cottage',
    'Heritage Courtyard Cottage',
    'Cottage',
    'Intimate garden sanctuary framed by bougainvillea and brass lanterns',
    'Designed in soft Rajasthani neutrals with artisanal block-print textiles, carved jharokha alcoves, and a tranquil sit-out overlooking lotus fountains.',
    12500,
    640,
    2,
    'King / Twin Bed',
    'Lotus Courtyard & Gardens',
    array['Private Sit-Out Veranda', 'Artisanal Bath Amenities', 'Complimentary Breakfast', 'Espresso Bar', 'Smart Climate Control', 'High-Speed Wi-Fi'],
    '/images/experience-safari.jpg',
    true,
    3
  ),
  (
    'jay-palace-presidential-residence',
    'Jay Palace Presidential Residence',
    'Royal Residence',
    'Two-bedroom regal estate with private dining salon and infinity deck',
    'Our crown jewel for families and wedding dignitaries — complete with a dedicated royal majordomo, private courtyard lawn, formal dining room, and panoramic twilight terrace.',
    42000,
    2450,
    6,
    '2 King Suites + Living Salon',
    '360° Palace & Hill Panorama',
    array['Private Infinity Pool', 'Dedicated Majordomo', 'Airport Chauffeur Transfer', 'Private Courtyard Dining', 'Spa Credit Included', 'Priority Safari & Experiences'],
    '/images/hero-palace.jpg',
    false,
    4
  )
on conflict (slug) do nothing;

insert into public.testimonials (guest_name, origin, rating, quote, stay_type)
values
  (
    'Aarav & Meera Singhania',
    'Mumbai',
    5,
    'From the warm marigold welcome to our candlelit dinner beneath the sandstone arches, Hotel Jay Palace felt like our own private royal estate.',
    'Destination Anniversary Stay'
  ),
  (
    'Rohan Kulkarni',
    'Bengaluru',
    5,
    'The Aravalli Veranda Villa at sunset is unforgettable. Seamless hospitality, authentic Rajasthani thali, and the most serene infinity pool.',
    'Aravalli Veranda Villa'
  ),
  (
    'Nandini & Vikram Rathore',
    'New Delhi',
    5,
    'We hosted our three-day family wedding here. Every single lawn, courtyard lantern, and banquet detail was orchestrated with effortless grace.',
    'Royal Destination Wedding'
  );
