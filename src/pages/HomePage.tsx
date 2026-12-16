import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Car,
  Compass,
  Crown,
  Flower2,
  Gift,
  Quote,
  Sparkles,
  Star,
  UtensilsCrossed,
  Waves,
  Wifi,
} from 'lucide-react';
import type { QuickSearchState, Room, Testimonial } from '../types';
import { formatINR } from '../lib/api';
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
      'Enjoy authentic Rajasthani thalis, North Indian & multi-cuisine favourites in our air-conditioned dining hall or beneath the stars on our garden lawn.',
    image: '/images/dining-royal.jpg',
    cta: 'Explore Dining',
  },
  {
    to: '/experiences',
    icon: Compass,
    eyebrow: 'Palace Evenings & Leisure',
    title: 'Rooftop & Garden Evenings',
    description:
      'Unwind with evening tea on our manicured lawns, illuminated rooftop terrace gatherings, and peaceful family moments away from city noise.',
    image: '/images/experience-safari.jpg',
    cta: 'Explore Experiences',
  },
  {
    to: '/weddings',
    icon: Crown,
    eyebrow: 'Celebrations & Events',
    title: 'Weddings & Family Gatherings',
    description:
      'Host unforgettable weddings, ring ceremonies, birthday parties, and family banquets across our illuminated palace lawns and indoor hall.',
    image: '/images/wedding-courtyard.jpg',
    cta: 'Explore Weddings',
  },
];

const PACKAGES = [
  {
    badge: 'Most Popular',
    title: 'Weekend Palace Stay',
    duration: '2 Nights • Executive Heritage Room',
    price: 6800,
    perks: [
      'Complimentary Morning Breakfast & Evening Tea',
      '15% Privilege on Fine Dining Hall & Garden Orders',
      'Free Spacious Parking & High-Speed Wi-Fi',
    ],
  },
  {
    badge: 'Family Favourite',
    title: 'Royal Suite Getaway',
    duration: '2 Nights • Jay Palace Royal Suite',
    price: 9900,
    perks: [
      'Spacious King Suite with Designer Lounge Sofa',
      'One Complimentary Family Rajasthani Dinner',
      'Flexible Early Check-In (Subject to Availability)',
    ],
  },
  {
    badge: 'Celebration Special',
    title: 'Family Celebration Stay',
    duration: '2 Nights • Family Celebration Suite',
    price: 13500,
    perks: [
      'Spacious Family Suite for up to 5 Guests',
      'Private Garden Table Setup for Family Dinner',
      'Dedicated Front Desk & Event Coordination',
    ],
  },
];

const AMENITIES = [
  {
    icon: Sparkles,
    title: 'Illuminated Rooftop Terrace',
    desc: 'Open-air rooftop lounge with glowing evening lights and tranquil views.',
  },
  {
    icon: UtensilsCrossed,
    title: 'AC Fine Dining Hall',
    desc: 'Spacious family restaurant with signature teal seating and fresh cuisine.',
  },
  {
    icon: Flower2,
    title: 'Manicured Garden Lawns',
    desc: 'Lush green outdoor seating ideal for evening chai, dinners & events.',
  },
  {
    icon: Crown,
    title: 'Modern Marble Bathrooms',
    desc: 'Spotless slate & marble rain-shower baths with premium toiletries.',
  },
  {
    icon: Car,
    title: 'Spacious Free Parking',
    desc: 'Safe, well-lit on-site parking right in front of the palace entrance.',
  },
  {
    icon: Wifi,
    title: 'Smart TVs & High-Speed Wi-Fi',
    desc: 'Modern in-room smart entertainment, minibars & seamless connectivity.',
  },
];

const GALLERY_PREVIEW = [
  { src: '/images/hero-palace.jpg', label: 'Illuminated Palace Facade', span: 'md:col-span-2 md:row-span-2' },
  { src: '/images/palace-day.jpg', label: 'Grand Daytime Entrance', span: '' },
  { src: '/images/gallery-night-facade.jpg', label: 'Golden Night Lights', span: '' },
  { src: '/images/suite-royal.jpg', label: 'Luxury Royal Suite', span: '' },
  { src: '/images/dining-royal.jpg', label: 'Fine Dining Restaurant', span: '' },
  { src: '/images/gallery-terrace.jpg', label: 'Rooftop & Garden Lawns', span: 'md:col-span-2' },
  { src: '/images/gallery-suite-night.jpg', label: 'Evening Suite Ambience', span: '' },
  { src: '/images/garden-dining.jpg', label: 'Open-Air Garden Dining', span: '' },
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
  const featuredRooms = rooms.slice(0, 3);

  return (
    <>
      {/* 1. Cinematic Hero + Quick Booking Bar */}
      <HeroSection
        rooms={rooms}
        search={search}
        onChangeSearch={onChangeSearch}
        onReserveFromHero={onReserveFromHero}
      />

      {/* 2. Heritage Story & Animated Counters */}
      <StorySection />

      {/* 3. Featured Sanctuaries Preview */}
      <section className="py-24 bg-[#F1E9DC]/75 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Private Sanctuaries</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
                Featured <span className="italic text-[#9A7524] font-normal">Suites &amp; Villas</span>
              </h2>
            </div>
            <Link
              to="/stays"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#042A30] hover:text-[#9A7524] font-semibold transition-colors"
            >
              <span>View All Accommodations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-[430px] bg-white/60 rounded-sm animate-pulse" />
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
                      alt={room.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021C20]/75 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#042A30]/90 text-[#E2C578] text-[10px] uppercase tracking-[0.2em] rounded-sm">
                      {room.category}
                    </span>
                    <div className="absolute bottom-3 right-4 text-right">
                      <span className="font-serif text-2xl text-[#E2C578] font-semibold">
                        {formatINR(room.price_per_night)}
                      </span>
                      <span className="text-[11px] text-[#FAF6EF]/80"> / night</span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl text-[#042A30]">{room.name}</h3>
                      <p className="text-sm text-[#4F5D5F] font-light mt-2 line-clamp-2">
                        {room.tagline}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#042A30]/10 flex items-center justify-between">
                      <span className="text-xs text-[#6B7678]">{room.size_sqft} sq.ft</span>
                      <button
                        type="button"
                        onClick={() => onSelectRoomToBook(room)}
                        className="text-[11px] uppercase tracking-[0.2em] text-[#042A30] hover:text-[#9A7524] font-semibold cursor-pointer"
                      >
                        Reserve →
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Explore Palace Worlds (Dining, Experiences, Weddings) */}
      <section className="py-24 bg-[#042A30] text-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E2C578] mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>The Palace World</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl">
              Crafted Beyond <span className="italic text-[#E2C578] font-normal">Expectations</span>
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

      {/* 5. Signature Offers & Royal Packages */}
      <section className="py-24 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Curated Offers</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Exclusive <span className="italic text-[#9A7524] font-normal">Palace Escapes</span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#5A6668] font-light">
              Thoughtfully tailored multi-night stays combining suites, fine dining, spa rituals,
              and private Aravalli experiences.
            </p>
          </div>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {PACKAGES.map((pkg) => (
              <StaggerItem key={pkg.title}>
                <div className="h-full p-7 sm:p-8 bg-white border border-[#042A30]/12 hover:border-[#C9A24B]/70 rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#042A30] text-[#E2C578] text-[10px] uppercase tracking-[0.2em] rounded-sm">
                        <Gift className="w-3 h-3" />
                        {pkg.badge}
                      </span>
                      <span className="text-xs text-[#6B7678]">{pkg.duration}</span>
                    </div>
                    <h3 className="font-serif text-3xl text-[#042A30]">{pkg.title}</h3>
                    <div className="mt-3 pb-4 border-b border-[#042A30]/10">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#6B7678]">
                        Starting From{' '}
                      </span>
                      <span className="font-serif text-3xl text-[#9A7524] font-semibold ml-1">
                        {formatINR(pkg.price)}
                      </span>
                    </div>
                    <ul className="mt-5 space-y-2.5 text-sm text-[#4F5D5F] font-light">
                      {pkg.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-[#C9A24B] shrink-0 mt-1" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={onReserveFromHero}
                    className="btn-gold-shimmer mt-7 w-full py-3.5 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] text-[11px] uppercase tracking-[0.22em] font-semibold rounded-sm transition-all cursor-pointer"
                  >
                    Reserve This Package
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. Resort Amenities & Royal Facilities */}
      <section className="py-20 sm:py-24 bg-[#F1E9DC]/80 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Palace Amenities</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Crafted for <span className="italic text-[#9A7524] font-normal">Effortless Comfort</span>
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

      {/* 7. Visual Glimpses Editorial Mosaic */}
      <section className="py-24 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Visual Chronicle</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
                Inside <span className="italic text-[#9A7524] font-normal">Hotel Jay Palace</span>
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#042A30] hover:text-[#9A7524] font-semibold transition-colors"
            >
              <span>View Full Gallery</span>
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

      {/* 8. Guest Testimonials */}
      <section className="py-24 bg-[#F1E9DC]/75 border-t border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Guest Reflections</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Stories Shared by Our <span className="italic text-[#9A7524] font-normal">Patrons</span>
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

      {/* 9. Full-Bleed Royal Invitation CTA Banner */}
      <section className="relative py-24 sm:py-32 bg-[#021C20] text-[#FAF6EF] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/wedding-courtyard.jpg"
            alt="Hotel Jay Palace Twilight Invitation"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#042A30]/85 via-[#021C20]/80 to-[#021C20]" />
        </div>

        <Reveal className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="inline-flex flex-col items-center">
            <ArchEmblem className="w-10 h-10 text-[#E2C578] mb-2 animate-float-slow" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#E2C578]">
              Begin Your Royal Sojourn
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl leading-[1.08]">
            Your Private Sanctuary{' '}
            <span className="italic text-[#E2C578] font-normal">Awaits</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EF]/80 font-light max-w-2xl mx-auto leading-relaxed">
            Whether it is an unhurried weekend escape, an intimate fine-dining celebration, or a
            grand three-day royal wedding, our concierge crafts every moment to perfection.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onReserveFromHero}
              className="btn-gold-shimmer px-8 py-4 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm transition-all shadow-lg cursor-pointer"
            >
              Reserve Your Stay
            </button>
            <Link
              to="/weddings"
              className="px-8 py-4 border border-[#FAF6EF]/40 hover:border-[#E2C578] text-[#FAF6EF] hover:text-[#E2C578] text-xs uppercase tracking-[0.22em] font-medium rounded-sm backdrop-blur-sm transition-all"
            >
              Plan a Royal Wedding
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
