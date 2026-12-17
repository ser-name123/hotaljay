import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BedDouble,
  Car,
  Compass,
  Crown,
  ExternalLink,
  Flower2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Quote,
  Sparkles,
  Star,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react';
import type { QuickSearchState, Room, Testimonial } from '../types';
import { formatINR } from '../lib/api';
import { HOTEL_INFO, getWhatsAppUrl } from '../lib/hotelInfo';
import { usePageSeo } from '../lib/seo';
import { HeroSection } from '../components/HeroSection';
import { StorySection } from '../components/StorySection';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { ArchEmblem } from '../components/ArchEmblem';

interface HomePageProps {
  rooms: Room[];
  testimonials: Testimonial[];
  loading: boolean;
  search: QuickSearchState;
  onChangeSearch: (next: QuickSearchState) => void;
  onReserveFromHero: () => void;
  onSelectRoomToBook: (room: Room) => void;
}

const HIGHLIGHTS = [
  {
    to: '/dining',
    icon: UtensilsCrossed,
    eyebrow: 'Restaurant & Garden Dining',
    title: 'Indoor & Open-Air Dining',
    description:
      'Enjoy fresh Rajasthani thalis, North Indian & multi-cuisine family meals in our air-conditioned dining hall or open-air garden seating.',
    image: '/images/dining-royal.jpg',
    cta: 'Explore Restaurant',
  },
  {
    to: '/experiences',
    icon: Compass,
    eyebrow: 'Resort & Open Areas',
    title: 'Lawns & Rooftop Evenings',
    description:
      'Relax on our manicured green lawns, enjoy evening tea on the illuminated rooftop terrace, and unwind in a peaceful environment on N.H.-52.',
    image: '/images/experience-safari.jpg',
    cta: 'Explore Resort',
  },
  {
    to: '/weddings',
    icon: Crown,
    eyebrow: 'Weddings & Events',
    title: 'Weddings & Family Gatherings',
    description:
      'Host wedding functions, engagements, receptions, anniversaries, and birthday celebrations with indoor & outdoor spaces at Hotel Jay Palace.',
    image: '/images/wedding-courtyard.jpg',
    cta: 'Plan Your Event',
  },
];

const AMENITIES = [
  {
    icon: Sparkles,
    title: 'Illuminated Rooftop Terrace',
    desc: 'Open-air evening terrace with glowing architectural lights.',
  },
  {
    icon: UtensilsCrossed,
    title: 'A.C. Family Restaurant',
    desc: 'Comfortable indoor dining hall serving freshly prepared meals.',
  },
  {
    icon: Flower2,
    title: 'Open Garden Lawns',
    desc: 'Green manicured lawns for evening leisure, dining & celebrations.',
  },
  {
    icon: Crown,
    title: 'Modern Attached Baths',
    desc: 'Clean, well-maintained marble & slate rain-shower bathrooms.',
  },
  {
    icon: Car,
    title: 'Spacious On-Site Parking',
    desc: 'Convenient, well-lit parking right off N.H.-52 in front of the hotel.',
  },
  {
    icon: Wifi,
    title: 'A.C. Rooms, TV & Wi-Fi',
    desc: 'Comfortable air-conditioned rooms with LED TVs & Wi-Fi.',
  },
];

const GALLERY_PREVIEW = [
  { src: '/images/hero-palace.jpg', label: 'Illuminated Palace Facade', span: 'md:col-span-2 md:row-span-2' },
  { src: '/images/palace-day.jpg', label: 'Daytime Entrance on N.H.-52', span: '' },
  { src: '/images/gallery-night-facade.jpg', label: 'Evening Rooftop Lights', span: '' },
  { src: '/images/suite-royal.jpg', label: 'Jay Palace Royal Suite', span: '' },
  { src: '/images/dining-royal.jpg', label: 'Family Dining Hall', span: '' },
  { src: '/images/gallery-terrace.jpg', label: 'Open Garden & Lawns', span: 'md:col-span-2' },
  { src: '/images/gallery-suite-night.jpg', label: 'Modern A.C. Room', span: '' },
  { src: '/images/garden-dining.jpg', label: 'Outdoor Lawn Seating', span: '' },
];

export function HomePage({
  rooms,
  testimonials,
  loading,
  search,
  onChangeSearch,
  onReserveFromHero,
  onSelectRoomToBook,
}: HomePageProps) {
  usePageSeo({
    title: 'Hotel Jay Palace — Hotel, Resort & Restaurant Near Khatu Shyam Ji, Reengus',
    description:
      'Stay near Khatu Shyam Ji Temple at Hotel Jay Palace on N.H.-52, Opp. Bawdi ka Balaji, Reengus, Sikar, Rajasthan. A.C. rooms, family restaurant, open lawns & wedding venue.',
    path: '/',
  });

  const featuredRooms = rooms.slice(0, 3);

  return (
    <>
      {/* 1. Hero Banner + Quick Booking Enquiry Bar */}
      <HeroSection
        rooms={rooms}
        search={search}
        onChangeSearch={onChangeSearch}
        onReserveFromHero={onReserveFromHero}
      />

      {/* 2. Quick Actions Strip (Call Now | Room Enquiry | Wedding Enquiry | Get Directions) */}
      <section className="bg-[#042A30] border-y border-[#C9A24B]/30 py-4">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <a
              href={HOTEL_INFO.phoneHref}
              className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-sm bg-[#021C20]/80 hover:bg-[#06363E] border border-[#C9A24B]/30 text-[#FAF6EF] text-xs uppercase tracking-[0.18em] font-medium transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E2C578] shrink-0" />
              <span>Call Now</span>
            </a>
            <button
              type="button"
              onClick={onReserveFromHero}
              className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-sm bg-[#021C20]/80 hover:bg-[#06363E] border border-[#C9A24B]/30 text-[#FAF6EF] text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
            >
              <BedDouble className="w-4 h-4 text-[#E2C578] shrink-0" />
              <span>Room Enquiry</span>
            </button>
            <Link
              to="/weddings"
              className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-sm bg-[#021C20]/80 hover:bg-[#06363E] border border-[#C9A24B]/30 text-[#FAF6EF] text-xs uppercase tracking-[0.18em] font-medium transition-colors"
            >
              <Crown className="w-4 h-4 text-[#E2C578] shrink-0" />
              <span>Wedding Enquiry</span>
            </Link>
            <a
              href={HOTEL_INFO.mapsQueryUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-sm bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              <Navigation className="w-4 h-4 shrink-0" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. Brand Introduction & Location USP */}
      <StorySection />

      {/* 4. Room Categories Preview */}
      <section className="py-20 sm:py-24 bg-[#F1E9DC]/75 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Rooms &amp; Stay</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
                Comfortable Rooms Near{' '}
                <span className="italic text-[#9A7524] font-normal">Khatu Shyam Ji</span>
              </h2>
            </div>
            <Link
              to="/stays"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#042A30] hover:text-[#9A7524] font-semibold transition-colors"
            >
              <span>View All Room Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-[420px] bg-white/60 rounded-sm animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {featuredRooms.map((room, idx) => (
                <motion.article
                  key={room.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="group bg-[#FAF6EF] border border-[#042A30]/12 hover:border-[#C9A24B]/70 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={room.image_url}
                      alt={`${room.name} at Hotel Jay Palace Reengus`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021C20]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 right-4 text-right">
                      <span className="font-serif text-xl text-[#E2C578] font-semibold">
                        {room.price_per_night > 0
                          ? `${formatINR(room.price_per_night)} / night`
                          : 'Enquire for Tariff'}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl text-[#042A30]">{room.name}</h3>
                      <p className="text-sm text-[#4F5D5F] font-light mt-2 line-clamp-2">
                        {room.tagline}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#042A30]/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectRoomToBook(room)}
                        className="text-[11px] uppercase tracking-[0.18em] text-[#042A30] hover:text-[#9A7524] font-semibold cursor-pointer"
                      >
                        Check Availability →
                      </button>
                      <a
                        href={getWhatsAppUrl(
                          `Hello Hotel Jay Palace (Reengus), I would like to enquire about ${room.name}.`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#9A7524] hover:text-[#042A30] font-semibold"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Restaurant, Resort & Weddings Preview */}
      <section className="py-20 sm:py-24 bg-[#042A30] text-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E2C578] mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Hotel • Resort • Restaurant • Events</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl">
              Everything Under <span className="italic text-[#E2C578] font-normal">One Roof</span>
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.to}>
                  <Link
                    to={item.to}
                    className="group relative rounded-sm overflow-hidden border border-[#C9A24B]/25 hover:border-[#E2C578] bg-[#021C20] flex flex-col h-full transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                  >
                    <div className="h-64 overflow-hidden relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#021C20] via-transparent to-transparent" />
                    </div>
                    <div className="p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#E2C578] mb-2">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{item.eyebrow}</span>
                        </div>
                        <h3 className="font-serif text-3xl text-[#FAF6EF]">{item.title}</h3>
                        <p className="text-sm text-[#FAF6EF]/75 font-light leading-relaxed mt-3">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E2C578] font-semibold">
                        <span>{item.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. Resort Facilities & Amenities */}
      <section className="py-20 bg-[#F1E9DC]/80 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Property Facilities</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Designed for{' '}
              <span className="italic text-[#9A7524] font-normal">Comfortable Stays</span>
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AMENITIES.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full p-6 bg-[#FAF6EF] border border-[#042A30]/10 hover:border-[#C9A24B]/60 rounded-sm flex items-start gap-4 transition-all hover:-translate-y-0.5 shadow-sm">
                    <div className="w-11 h-11 rounded-sm bg-[#042A30] text-[#E2C578] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-[#042A30]">{item.title}</h3>
                      <p className="text-sm text-[#5A6668] font-light mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 7. Property & Event Photo Gallery Strip */}
      <section className="py-20 sm:py-24 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Property Gallery</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
                Inside <span className="italic text-[#9A7524] font-normal">Hotel Jay Palace</span>
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#042A30] hover:text-[#9A7524] font-semibold transition-colors"
            >
              <span>View Full Gallery &amp; Videos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[210px]">
            {GALLERY_PREVIEW.map((item) => (
              <Link
                key={item.label}
                to="/gallery"
                className={`group relative overflow-hidden rounded-sm border border-[#042A30]/10 ${item.span}`}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021C20]/75 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 right-4 font-serif text-lg sm:text-xl text-[#FAF6EF]">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7.5 Sacred Darshan Highlight — Near Shree Khatu Shyam Ji */}
      <section className="py-20 bg-[#042A30] text-[#FAF6EF] border-y border-[#C9A24B]/35 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[220px] rounded-full bg-[#C9A24B]/12 blur-[95px]"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal direction="right" className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.28em] text-[#E2C578] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Jai Shree Shyam • Darshan &amp; Stay</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl leading-tight">
                Peaceful Hospitality Near{' '}
                <span className="italic text-[#E2C578] font-normal">Shree Khatu Shyam Ji</span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#FAF6EF]/80 font-light leading-relaxed">
                Visiting <strong className="text-[#FAF6EF] font-medium">Khatu Shyam Ji Temple</strong>{' '}
                with family or loved ones? Rest comfortably at Hotel Jay Palace on N.H.-52, Opp.
                Bawdi ka Balaji, Reengus — offering clean A.C. rooms, wholesome family dining, and
                warm devotional hospitality.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={onReserveFromHero}
                  className="btn-gold-shimmer px-6 py-3.5 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-all cursor-pointer"
                >
                  Book Darshan Stay
                </button>
                <a
                  href={getWhatsAppUrl(
                    'Jai Shree Shyam! Hello Hotel Jay Palace (Reengus), I am visiting Khatu Shyam Ji Temple and would like to enquire about room availability.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 border border-[#C9A24B]/50 hover:border-[#E2C578] text-[#E2C578] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.1} className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="group rounded-sm overflow-hidden border border-[#C9A24B]/40 bg-[#021C20] shadow-2xl">
                  <div className="h-64 sm:h-72 overflow-hidden">
                    <img
                      src="/images/khatu-shyam-temple.jpg"
                      alt="Shree Khatu Shyam Ji Temple Architecture Near Reengus"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#E2C578]">
                      Sacred Pilgrimage
                    </span>
                    <p className="font-serif text-xl text-[#FAF6EF] mt-0.5">
                      Shree Khatu Shyam Ji Temple
                    </p>
                  </div>
                </div>

                <div className="group rounded-sm overflow-hidden border border-[#C9A24B]/40 bg-[#021C20] shadow-2xl">
                  <div className="h-64 sm:h-72 overflow-hidden">
                    <img
                      src="/images/khatu-shyam-darshan.jpg"
                      alt="Shree Khatu Shyam Ji Floral Shringar Darshan"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#E2C578]">
                      Divine Blessings
                    </span>
                    <p className="font-serif text-xl text-[#FAF6EF] mt-0.5">
                      Baba Shyam Floral Shringar
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Location Advantage & Embedded Google Map */}
      <section className="py-20 sm:py-24 bg-[#F1E9DC]/75 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal direction="right" className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Prime Highway Location</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30] leading-tight">
                Conveniently Near{' '}
                <span className="italic text-[#9A7524] font-normal">Khatu Shyam Ji Temple</span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4F5D5F] font-light leading-relaxed">
                Located right on <strong>N.H.-52, opposite Bawdi ka Balaji in Reengus</strong>,
                Hotel Jay Palace is a peaceful, easy-to-reach stay and dining destination for
                families visiting Khatu Shyam Ji Temple or travelling through Sikar district.
              </p>

              <div className="p-5 bg-white border border-[#042A30]/12 rounded-sm space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C9A24B] shrink-0 mt-1" />
                  <span className="text-[#042A30] font-medium">{HOTEL_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C9A24B] shrink-0" />
                  <a
                    href={HOTEL_INFO.phoneHref}
                    className="text-[#042A30] hover:text-[#9A7524] font-semibold"
                  >
                    {HOTEL_INFO.phoneDisplay} ({HOTEL_INFO.availability})
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={HOTEL_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold-shimmer px-6 py-3.5 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center gap-2"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/contact"
                  className="px-6 py-3.5 border border-[#042A30]/25 hover:border-[#C9A24B] text-[#042A30] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center gap-2"
                >
                  <span>Contact Desk</span>
                </Link>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.1} className="lg:col-span-7">
              <div className="rounded-sm overflow-hidden border border-[#042A30]/15 shadow-xl bg-white h-[360px] sm:h-[420px]">
                <iframe
                  title="Hotel Jay Palace Reengus Location Map"
                  src={HOTEL_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. Guest Testimonials */}
      <section className="py-20 sm:py-24 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Guest Experiences</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              What Our Guests <span className="italic text-[#9A7524] font-normal">Say</span>
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {testimonials.map((t) => (
              <StaggerItem key={t.id}>
                <blockquote className="h-full p-7 bg-white border border-[#042A30]/10 hover:border-[#C9A24B]/50 rounded-sm shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1 text-[#C9A24B]">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <Quote className="w-5 h-5 text-[#C9A24B]/50" />
                    </div>
                    <p className="font-serif text-xl italic text-[#042A30] leading-relaxed">
                      “{t.quote}”
                    </p>
                  </div>
                  <footer className="mt-6 pt-4 border-t border-[#042A30]/10">
                    <div className="font-medium text-sm text-[#042A30]">{t.guest_name}</div>
                    <div className="text-xs text-[#6B7678] mt-0.5">
                      {t.origin} • {t.stay_type}
                    </div>
                  </footer>
                </blockquote>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 10. Full-Bleed Wedding & Stay Invitation CTA */}
      <section className="relative py-20 sm:py-28 bg-[#021C20] text-[#FAF6EF] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/wedding-courtyard.jpg"
            alt="Hotel Jay Palace Illuminated Evening View"
            loading="lazy"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#042A30]/85 via-[#021C20]/80 to-[#021C20]" />
        </div>

        <Reveal className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="inline-flex flex-col items-center">
            <ArchEmblem className="w-10 h-10 text-[#E2C578] mb-2 animate-float-slow" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#E2C578]">
              Hotel Jay Palace • Reengus
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl leading-[1.08]">
            Plan Your Stay or{' '}
            <span className="italic text-[#E2C578] font-normal">Celebration Today</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EF]/80 font-light max-w-2xl mx-auto leading-relaxed">
            Whether visiting Khatu Shyam Ji Temple for darshan, enjoying a meal on N.H.-52, or
            hosting a family wedding, our team is ready to welcome you 24×7.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onReserveFromHero}
              className="btn-gold-shimmer px-8 py-4 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm transition-all shadow-lg cursor-pointer"
            >
              Room Enquiry
            </button>
            <Link
              to="/weddings"
              className="px-8 py-4 border border-[#FAF6EF]/40 hover:border-[#E2C578] text-[#FAF6EF] hover:text-[#E2C578] text-xs uppercase tracking-[0.22em] font-medium rounded-sm backdrop-blur-sm transition-all"
            >
              Plan Your Event
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
