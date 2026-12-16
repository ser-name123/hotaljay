export interface Room {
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

export interface Testimonial {
  id: string;
  guest_name: string;
  origin: string;
  rating: number;
  quote: string;
  stay_type: string;
}

export interface BookingPayload {
  roomSlug: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomsCount: number;
  specialRequests?: string;
}

export interface BookingConfirmation {
  reference_code: string;
  room_name: string;
  check_in: string;
  check_out: string;
  total_nights: number;
  estimated_total: number;
  status: string;
}

export type InquiryType = 'general' | 'wedding' | 'dining' | 'experience';

export interface InquiryPayload {
  type: InquiryType;
  fullName: string;
  email: string;
  phone: string;
  preferredDate?: string;
  guestCount?: number;
  venueOrExperience?: string;
  message: string;
}

export interface QuickSearchState {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomSlug: string;
}
