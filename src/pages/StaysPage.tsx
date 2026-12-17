import { useState } from 'react';
import {
  Car,
  Check,
  ChevronDown,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Wifi,
} from 'lucide-react';
import type { Room } from '../types';
import { formatINR } from '../lib/api';
import { HOTEL_INFO, getWhatsAppUrl } from '../lib/hotelInfo';
import { usePageSeo } from '../lib/seo';
import { PageHero } from '../components/PageHero';
import { SuitesSection } from '../components/SuitesSection';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

interface StaysPageProps {
  rooms: Room[];
  loading: boolean;
  onSelectRoomToBook: (room: Room) => void;
}

const SUITE_DETAILS = [
  {
    src: '/images/suite-royal.jpg',
    label: 'Plush King Bed & Lounge',
    sub: 'Spacious comfort for couples & families',
  },
  {
    src: '/images/gallery-suite-glow.jpg',
    label: 'Warm Cove Ceiling Lighting',
    sub: 'Relaxing evening suite ambience',
  },
  {
    src: '/images/gallery-console.jpg',
    label: 'Minibar, Kettle & Smart TV',
    sub: 'Teakwood wardrobe & refreshment console',
  },
  {
    src: '/images/suite-bath.jpg',
    label: 'Marble & Slate Rain Shower',
    sub: 'Spotless modern bath & hot water 24×7',
  },
];

const DIRECT_PERKS = [
  'Best Direct Rate Guaranteed with Zero Hidden Fees',
  'Complimentary Morning Breakfast & Evening Tea',
  'Flexible Early Check-In & Late Check-Out (Subject to Availability)',
  'Complimentary On-Site Palace Parking & High-Speed Wi-Fi',
];

const FAQS = [
  {
    q: 'What are the standard check-in and check-out timings at Hotel Jay Palace?',
    a: 'Standard check-in is from 2:00 PM and check-out is until 11:00 AM. Early check-in or late check-out can be arranged subject to room availability.',
  },
  {
    q: 'Is complimentary parking available for guests and wedding families?',
    a: 'Yes, Hotel Jay Palace offers spacious, well-lit, complimentary on-site parking right in front of the palace entrance.',
  },
  {
    q: 'Can we request extra beds or book multiple rooms for a family celebration?',
    a: 'Absolutely. Our Family Celebration Suite accommodates up to 5 guests, and our front desk offers special group tariffs for wedding and family room blocks.',
  },
  {
    q: 'Is breakfast and 24×7 room dining available during our stay?',
    a: 'Yes, direct room bookings include complimentary morning breakfast, and our kitchen serves fresh Rajasthani, North Indian, and multi-cuisine meals throughout the day.',
  },
];

export function StaysPage({ rooms, loading, onSelectRoomToBook }: StaysPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  usePageSeo({
    title: 'Rooms & Stay Near Khatu Shyam Ji, Reengus — Hotel Jay Palace',
    description:
      'Compare A.C. room categories and family suites at Hotel Jay Palace on N.H.-52, Opp. Bawdi ka Balaji, Reengus, near Khatu Shyam Ji Temple. Enquire directly for availability and tariff.',
    path: '/stays',
  });

  return (
    <>
      {/* 1. Grand Accommodations PageHero */}
      <PageHero
        eyebrow="Accommodations at Hotel Jay Palace"
        title="Modern Luxury Rooms"
        highlight="&amp; Royal Suites"
        subtitle="Spacious, spotless rooms featuring warm cove lighting, plush king bedding, teakwood consoles, smart TVs, minibars, and sleek marble rain-shower bathrooms."
        imageUrl="/images/suite-royal.jpg"
        breadcrumb="Stays"
      />

      {/* 2. Interactive Rooms & Suites Catalog */}
      <SuitesSection
        rooms={rooms}
        loading={loading}
        onSelectRoomToBook={onSelectRoomToBook}
      />

      {/* 3. Inside Our Suites — Real Interior Details */}
      <section className="py-24 bg-[#042A30] text-[#FAF6EF] border-b border-[#C9A24B]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E2C578] mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>In-Room Craftsmanship</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl">
              Inside <span className="italic text-[#E2C578] font-normal">Every Suite</span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#FAF6EF]/75 font-light">
              A closer look at the modern finishes, lighting, and spotless bathrooms inside Hotel
              Jay Palace.
            </p>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUITE_DETAILS.map((item) => (
              <StaggerItem key={item.label}>
                <div className="group h-full bg-[#021C20] border border-[#C9A24B]/25 hover:border-[#E2C578]/70 rounded-sm overflow-hidden shadow-lg transition-all">
                  <div className="h-56 overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.label}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl text-[#E2C578]">{item.label}</h3>
                    <p className="text-xs text-[#FAF6EF]/70 font-light mt-1">{item.sub}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. Quick Room Comparison Chart */}
      {rooms.length > 0 && (
        <section className="py-24 bg-[#FAF6EF]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Compare At A Glance</span>
                <span className="w-8 h-px bg-[#C9A24B]" />
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
                Suite <span className="italic text-[#9A7524] font-normal">Comparison</span>
              </h2>
            </div>

            {/* Mobile Native Comparison Cards */}
            <div className="md:hidden space-y-4">
              {rooms.map((room) => (
                <div
                  key={room.slug}
                  className="p-5 bg-white border border-[#042A30]/12 rounded-sm shadow-sm space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-xl text-[#042A30] font-medium">
                        {room.name}
                      </h3>
                      <p className="text-xs text-[#5A6668] mt-0.5">{room.view_type}</p>
                    </div>
                    <span className="font-serif text-lg text-[#9A7524] font-semibold shrink-0">
                      {room.price_per_night > 0 ? formatINR(room.price_per_night) : 'Enquire'}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-[#042A30]/10 text-[11px] text-[#042A30]">
                    <div>
                      <span className="block text-[#6B7678]">Size</span>
                      <strong>{room.size_sqft} sq.ft</strong>
                    </div>
                    <div>
                      <span className="block text-[#6B7678]">Guests</span>
                      <strong>Up to {room.max_guests}</strong>
                    </div>
                    <div>
                      <span className="block text-[#6B7678]">Bed</span>
                      <strong className="truncate block">{room.bed_type}</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectRoomToBook(room)}
                    className="w-full py-2.5 bg-[#042A30] text-[#E2C578] text-[11px] uppercase tracking-[0.2em] font-semibold rounded-sm cursor-pointer"
                  >
                    Reserve Now
                  </button>
                </div>
              ))}
            </div>

            {/* Desktop Full Comparison Table */}
            <Reveal className="hidden md:block overflow-x-auto bg-white border border-[#042A30]/12 rounded-sm shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#042A30] text-[#E2C578] text-[11px] uppercase tracking-[0.2em]">
                    <th className="py-4 px-6 font-semibold">Room Category</th>
                    <th className="py-4 px-6 font-semibold">Size</th>
                    <th className="py-4 px-6 font-semibold">Max Guests</th>
                    <th className="py-4 px-6 font-semibold">Bedding</th>
                    <th className="py-4 px-6 font-semibold">View</th>
                    <th className="py-4 px-6 font-semibold">Nightly Rate</th>
                    <th className="py-4 px-6 font-semibold text-right">Book</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#042A30]/10 text-sm">
                  {rooms.map((room) => (
                    <tr key={room.slug} className="hover:bg-[#FAF6EF]/80 transition-colors">
                      <td className="py-4 px-6 font-serif text-lg text-[#042A30] font-medium">
                        {room.name}
                      </td>
                      <td className="py-4 px-6 text-[#5A6668]">{room.size_sqft} sq.ft</td>
                      <td className="py-4 px-6 text-[#042A30]">Up to {room.max_guests}</td>
                      <td className="py-4 px-6 text-[#5A6668]">{room.bed_type}</td>
                      <td className="py-4 px-6 text-[#5A6668]">{room.view_type}</td>
                      <td className="py-4 px-6 font-serif text-lg text-[#9A7524] font-semibold">
                        {room.price_per_night > 0 ? formatINR(room.price_per_night) : 'Enquire for Tariff'}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectRoomToBook(room)}
                          className="px-3.5 py-1.5 bg-[#042A30] hover:bg-[#C9A24B] text-[#E2C578] hover:text-[#042A30] text-[10px] uppercase tracking-[0.18em] font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Reserve
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>
      )}

      {/* 5. Direct Booking Perks & Palace Policies */}
      <section className="py-20 bg-[#F1E9DC]/75 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal
            direction="right"
            className="lg:col-span-6 p-8 sm:p-10 bg-[#042A30] text-[#FAF6EF] rounded-sm border border-[#C9A24B]/30"
          >
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#E2C578] mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Book Direct Privileges</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl">
              Exclusive Benefits When You Reserve Directly
            </h2>
            <ul className="mt-6 space-y-3.5">
              {DIRECT_PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm text-[#FAF6EF]/85">
                  <Check className="w-4 h-4 text-[#E2C578] shrink-0 mt-0.5" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            direction="left"
            delay={0.08}
            className="lg:col-span-6 p-8 sm:p-10 bg-white border border-[#042A30]/12 rounded-sm space-y-6"
          >
            <h3 className="font-serif text-3xl text-[#042A30]">Palace Stay Policies</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-[#4F5D5F]">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C9A24B] shrink-0 mt-1" />
                <div>
                  <strong className="text-[#042A30] block">Check-In &amp; Check-Out</strong>
                  <span>Check-in 2:00 PM • Check-out 11:00 AM</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#C9A24B] shrink-0 mt-1" />
                <div>
                  <strong className="text-[#042A30] block">Flexible Cancellation</strong>
                  <span>Free modification up to 72 hours prior to arrival.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Car className="w-4 h-4 text-[#C9A24B] shrink-0 mt-1" />
                <div>
                  <strong className="text-[#042A30] block">Free Palace Parking</strong>
                  <span>Spacious well-lit on-site parking for all guests.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Wifi className="w-4 h-4 text-[#C9A24B] shrink-0 mt-1" />
                <div>
                  <strong className="text-[#042A30] block">High-Speed Wi-Fi</strong>
                  <span>Complimentary connectivity in every room &amp; lounge.</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Interactive Stay FAQs & Group Booking Banner */}
      <section className="py-24 bg-[#FAF6EF]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Guest Information</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Frequently Asked <span className="italic text-[#9A7524] font-normal">Questions</span>
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white border border-[#042A30]/12 rounded-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-serif text-xl text-[#042A30] font-medium">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C9A24B] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#5A6668] font-light leading-relaxed border-t border-[#042A30]/8 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Direct Reservations Strip */}
          <div className="mt-14 p-7 sm:p-9 bg-[#042A30] text-[#FAF6EF] rounded-sm border border-[#C9A24B]/35 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#E2C578] font-semibold">
                Group &amp; Family Room Blocks
              </span>
              <h3 className="font-serif text-3xl mt-1">Need Multiple Rooms or Custom Dates?</h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={HOTEL_INFO.phoneHref}
                className="px-5 py-3 border border-[#C9A24B]/45 hover:border-[#E2C578] text-[#FAF6EF] text-xs uppercase tracking-[0.2em] rounded-sm inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#E2C578]" />
                <span>Call {HOTEL_INFO.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppUrl(
                  'Hello Hotel Jay Palace (Reengus, Near Khatu Shyam Ji), I would like to enquire about group or family room bookings.'
                )}
                target="_blank"
                rel="noreferrer"
                className="btn-gold-shimmer px-5 py-3 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
