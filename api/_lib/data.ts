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
    tagline: 'Spacious king suite with designer lounge sofa and warm cove lighting',
    description:
      'Our signature suite featuring a plush king-size bed, patterned lounge sofa, teakwood wardrobe console, smart LED TV, in-room minibar, and a sleek marble & slate rain-shower bathroom.',
    price_per_night: 5500,
    size_sqft: 480,
    max_guests: 3,
    bed_type: 'King Bed + Lounge Sofa',
    view_type: 'Palace Garden & Courtyard',
    amenities: [
      'Designer Lounge Sofa',
      'Smart LED TV & Wi-Fi',
      'In-Room Minibar & Kettle',
      'Marble Rain-Shower Bath',
      'Complimentary Breakfast',
      '24×7 Room Service',
    ],
    image_url: '/images/suite-royal.jpg',
    featured: true,
    is_available: true,
    sort_order: 1,
  },
  {
    id: 'room-executive-heritage-room',
    slug: 'executive-heritage-room',
    name: 'Executive Heritage Room',
    category: 'Cottage',
    tagline: 'Refined warm-lit bedroom with modern teakwood interiors',
    description:
      'Designed for business and leisure travellers alike, featuring recessed ambient ceiling lighting, crisp luxury linens, dressing mirror alcove, high-speed Wi-Fi, and split climate control.',
    price_per_night: 3800,
    size_sqft: 340,
    max_guests: 2,
    bed_type: 'King Bed',
    view_type: 'Palace Lawn View',
    amenities: [
      'Ambient Cove Lighting',
      'Teakwood Wardrobe & Minibar',
      'Complimentary Breakfast',
      'Tea & Coffee Maker',
      'Split Air Conditioning',
      'High-Speed Wi-Fi',
    ],
    image_url: '/images/suite-villa.jpg',
    featured: true,
    is_available: true,
    sort_order: 2,
  },
  {
    id: 'room-garden-deluxe-room',
    slug: 'garden-deluxe-room',
    name: 'Garden View Deluxe Room',
    category: 'Villa',
    tagline: 'Serene contemporary room overlooking manicured green palace lawns',
    description:
      'Wake up to sunlit garden views in a thoughtfully appointed room complete with artisanal bedding, smart entertainment, study & refreshment console, and spotless modern bath fittings.',
    price_per_night: 3200,
    size_sqft: 310,
    max_guests: 2,
    bed_type: 'Queen / King Bed',
    view_type: 'Green Garden Lawns',
    amenities: [
      'Garden Lawn View',
      'Smart TV & Free Wi-Fi',
      'Tea & Coffee Console',
      'Modern Rain Shower',
      'Daily Housekeeping',
      'Free Parking Access',
    ],
    image_url: '/images/gallery-suite-night.jpg',
    featured: true,
    is_available: true,
    sort_order: 3,
  },
  {
    id: 'room-family-celebration-suite',
    slug: 'family-celebration-suite',
    name: 'Family Celebration Suite',
    category: 'Royal Residence',
    tagline: 'Generous family accommodation crafted for wedding & group stays',
    description:
      'Ideal for families visiting for weddings, anniversaries, or weekend getaways — offering extra living space, plush seating, priority dining service, and effortless access to the garden lawns.',
    price_per_night: 7500,
    size_sqft: 680,
    max_guests: 5,
    bed_type: 'King Bed + Sofa Lounge + Extra Bed',
    view_type: 'Palace Front & Terrace View',
    amenities: [
      'Extra Family Living Space',
      'Priority Room & Dining Service',
      'Complimentary Breakfast',
      'In-Room Minibar & Kettle',
      'Marble Bath & Amenities',
      'Dedicated Parking Slot',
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
      'The illuminated front palace at night looks magnificent! Spotless rooms, super polite staff, and delicious food in the dining hall.',
    stay_type: 'Family Weekend Stay',
  },
  {
    id: 't-2',
    guest_name: 'Vikram Singh Rathore',
    origin: 'Udaipur',
    rating: 5,
    quote:
      'We hosted a family dinner and celebration on the green garden lawn at Hotel Jay Palace. Everything from the lighting to the service was top-notch.',
    stay_type: 'Family Celebration & Dining',
  },
  {
    id: 't-3',
    guest_name: 'Pooja & Ankit Agarwal',
    origin: 'Ahmedabad',
    rating: 5,
    quote:
      'Modern rooms with great beds, clean marble bathrooms, ample parking, and the rooftop view in the evening is so peaceful. Highly recommended!',
    stay_type: 'Jay Palace Royal Suite',
  },
];

export function generateBookingReference(): string {
  const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
  const year = new Date().getFullYear().toString().slice(-2);
  return `HJP-${year}-${randomPart}`;
}
