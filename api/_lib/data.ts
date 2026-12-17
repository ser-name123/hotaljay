export interface RoomRecord {
  id: string;
  slug: string;
  name: string;
  category: 'Suite' | 'Villa' | 'Cottage' | 'Royal Residence';
  tagline: string;
  description: string;
  price_per_night: number;
  size_sqft: number;
  max_guests: number;
  bed_type: string;
  view_type: string;
  amenities: string[];
  image_url: string;
  featured: boolean;
  is_available: boolean;
  sort_order: number;
}

export interface TestimonialRecord {
  id: string;
  guest_name: string;
  origin: string;
  rating: number;
  quote: string;
  stay_type: string;
}

export const SEED_ROOMS: RoomRecord[] = [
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

export const SEED_TESTIMONIALS: TestimonialRecord[] = [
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

export function generateBookingReference(): string {
  const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
  const year = new Date().getFullYear().toString().slice(-2);
  return `HJP-${year}-${randomPart}`;
}
