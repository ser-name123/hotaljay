import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { HOTEL_INFO, getWhatsAppUrl } from '../lib/hotelInfo';
import { usePageSeo } from '../lib/seo';
import { PageHero } from '../components/PageHero';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

interface AboutPageProps {
  onOpenBooking: () => void;
}

const WHY_CHOOSE = [
  'Convenient location near Khatu Shyam Ji Temple.',
  'Hotel, resort and restaurant experience at one destination.',
  'Comfortable A.C. room options for devotees, families and travellers.',
  'Easy highway access from N.H.-52, Opp. Bawdi ka Balaji, Reengus.',
  'Direct phone and WhatsApp enquiry for prompt assistance.',
];

const PROPERTY_GLIMPSES = [
  {
    src: '/images/palace-day.jpg',
    title: 'Grand Daytime Entrance on N.H.-52',
    sub: 'Welcoming arched facade with ample on-site parking',
  },
  {
    src: '/images/hero-palace.jpg',
    title: 'Illuminated Evening Palace Facade',
    sub: 'Warm architectural lighting welcoming evening arrivals',
  },
  {
    src: '/images/dining-royal.jpg',
    title: 'Family Fine Dining Restaurant',
    sub: 'Air-conditioned indoor hall & open-air garden seating',
  },
  {
    src: '/images/suite-royal.jpg',
    title: 'Clean & Modern A.C. Suites',
    sub: 'Restful comfort for darshan visitors & family stays',
  },
];

export function AboutPage({ onOpenBooking }: AboutPageProps) {
  usePageSeo({
    title: 'About Hotel Jay Palace — Hotel, Resort & Restaurant Near Khatu Shyam Ji, Reengus',
    description:
      'Learn about Hotel Jay Palace on N.H.-52, Opp. Bawdi ka Balaji, Reengus, Sikar, Rajasthan — your welcoming hotel, resort, and family restaurant near Khatu Shyam Ji Temple.',
    path: '/about',
  });

  return (
    <>
      <PageHero
        eyebrow="About Hotel Jay Palace"
        title="Your Welcoming Stay Near"
        highlight="Khatu Shyam Ji Temple"
        subtitle="Conveniently located on N.H.-52, Opp. Bawdi ka Balaji, Reengus, Sikar — bringing together a hotel, resort, and family restaurant at one destination."
        imageUrl="/images/palace-day.jpg"
        breadcrumb="About Us"
      />

      {/* Brand Story Section (Client Brief Approved Copy) */}
      <section className="py-20 sm:py-28 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal direction="right" className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Hotel • Resort • Restaurant</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl text-[#042A30] leading-[1.12] font-medium">
                Welcome to{' '}
                <span className="italic text-[#9A7524] font-normal">Hotel Jay Palace</span>
              </h1>

              <p className="text-[#4F5D5F] leading-relaxed text-[15px] sm:text-base font-light">
                Welcome to <strong className="font-medium text-[#042A30]">Hotel Jay Palace</strong>,
                your welcoming destination for a comfortable stay and enjoyable dining experience
                near <strong className="font-medium text-[#042A30]">Khatu Shyam Ji Temple</strong>.
                Conveniently located on{' '}
                <strong className="font-medium text-[#042A30]">
                  N.H.-52, opposite Bawdi ka Balaji in Reengus
                </strong>
                , Jay Palace brings together the experience of a hotel, resort and restaurant in one
                place. Whether you are visiting the area for darshan, travelling with family or
                looking for a place to relax and dine, our aim is to make your visit pleasant and
                comfortable.
              </p>

              <p className="text-[#4F5D5F] leading-relaxed text-[15px] sm:text-base font-light">
                At Jay Palace, guests can explore our accommodation options, restaurant and the
                facilities available at the property. We focus on warm hospitality, a convenient
                location and a welcoming environment for families and travellers. For room
                availability, dining enquiries or wedding-related information, our team is available
                to assist.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="btn-gold-shimmer px-6 py-3.5 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {HOTEL_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    'Hello Hotel Jay Palace (Reengus, Near Khatu Shyam Ji), I would like to know more about rooms and facilities.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </Reveal>

            {/* Why Choose Hotel Jay Palace Card */}
            <Reveal direction="left" delay={0.1} className="lg:col-span-6">
              <div className="p-8 sm:p-10 bg-[#042A30] text-[#FAF6EF] rounded-sm border border-[#C9A24B]/35 shadow-2xl space-y-6">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#E2C578] font-semibold">
                  <Sparkles className="w-4 h-4" />
                  <span>Why Choose Hotel Jay Palace?</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl leading-snug">
                  Hospitality, Comfort &amp;{' '}
                  <span className="italic text-[#E2C578] font-normal">Highway Convenience</span>
                </h2>
                <ul className="space-y-4">
                  {WHY_CHOOSE.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#FAF6EF]/90 font-light"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#E2C578] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-2.5 text-xs text-[#FAF6EF]/75">
                    <MapPin className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                    <span>{HOTEL_INFO.address}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="btn-gold-shimmer px-5 py-2.5 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-[11px] uppercase tracking-[0.2em] font-semibold rounded-sm shrink-0 cursor-pointer"
                  >
                    Room Enquiry
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Sacred Proximity Banner — Shree Khatu Shyam Ji */}
      <section className="py-16 bg-[#042A30] text-[#FAF6EF] border-t border-[#C9A24B]/30">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="right" className="lg:col-span-5">
            <div className="rounded-sm overflow-hidden border border-[#C9A24B]/40 shadow-2xl">
              <img
                src="/images/khatu-shyam-temple.jpg"
                alt="Shree Khatu Shyam Ji Temple Near Hotel Jay Palace Reengus"
                loading="lazy"
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="left" delay={0.1} className="lg:col-span-7 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E2C578] font-semibold">
              Jai Shree Shyam • Devotional Convenience
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl leading-tight">
              A Restful Stop for{' '}
              <span className="italic text-[#E2C578] font-normal">Khatu Shyam Ji Visitors</span>
            </h2>
            <p className="text-sm sm:text-base text-[#FAF6EF]/80 font-light leading-relaxed">
              Situated on N.H.-52 opposite Bawdi ka Balaji in Reengus, Hotel Jay Palace is
              thoughtfully positioned for families and devotees travelling for Shree Khatu Shyam Ji
              darshan — combining clean modern rooms, comforting meals, and easy highway parking.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Genuine Property Photographs */}
      <section className="py-20 bg-[#F1E9DC]/75 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold">
                Genuine Property Glimpses
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30] mt-2">
                Explore <span className="italic text-[#9A7524] font-normal">Jay Palace</span>
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#042A30] hover:text-[#9A7524] font-semibold"
            >
              <span>View Full Gallery &amp; Films</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROPERTY_GLIMPSES.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group h-full bg-[#FAF6EF] border border-[#042A30]/12 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all">
                  <div className="h-56 overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl text-[#042A30]">{item.title}</h3>
                    <p className="text-xs text-[#5A6668] font-light mt-1">{item.sub}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
