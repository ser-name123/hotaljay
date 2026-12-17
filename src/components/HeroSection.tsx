import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, ChevronDown, MessageCircle, Phone, Sparkles, Users } from 'lucide-react';
import type { QuickSearchState, Room } from '../types';
import { HOTEL_INFO, getWhatsAppUrl } from '../lib/hotelInfo';
import { ArchEmblem } from './ArchEmblem';
import { LUXURY_EASE } from './MotionPrimitives';

interface HeroSectionProps {
  rooms: Room[];
  search: QuickSearchState;
  onChangeSearch: (next: QuickSearchState) => void;
  onReserveFromHero: () => void;
}

export function HeroSection({
  rooms,
  search,
  onChangeSearch,
  onReserveFromHero,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#021C20]"
    >
      {/* Parallax Background Video (Real Hotel Jay Palace Twilight Drone Film) */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-palace.jpg"
          className="w-full h-full object-cover opacity-90"
        >
          <source src="/videos/hero-palace.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#021C20]/70 via-[#042A30]/35 to-[#021C20]/90" />
      </motion.div>

      {/* Top Spacer */}
      <div className="h-20 sm:h-24" />

      {/* Center Editorial Headline */}
      <motion.div
        style={{ y: headlineY, opacity: headlineOpacity }}
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 text-center py-8 sm:py-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="inline-flex flex-col items-center mb-6"
        >
          <div className="animate-float-slow">
            <ArchEmblem className="w-11 h-11 text-[#E2C578] mb-3" />
          </div>
          <div className="flex items-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#E2C578]">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="w-8 h-px bg-[#C9A24B]/70 origin-right"
            />
            <span>Hotel • Resort • Restaurant • Weddings &amp; Events</span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="w-8 h-px bg-[#C9A24B]/70 origin-left"
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease: LUXURY_EASE }}
          className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-medium text-[#FAF6EF] leading-[1.08] tracking-tight"
        >
          Stay Near Khatu Shyam Ji
          <span className="block italic text-[#E2C578] font-normal mt-1">
            Hotel, Resort &amp; Family Restaurant
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: LUXURY_EASE }}
          className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-[#FAF6EF]/85 font-light leading-relaxed"
        >
          Conveniently located on N.H.-52, Opp. Bawdi ka Balaji, Reengus, Sikar — welcoming
          devotees, families, and travellers with comfortable A.C. rooms, dining, open lawns &amp;
          celebrations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45, ease: LUXURY_EASE }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href={HOTEL_INFO.phoneHref}
            className="btn-gold-shimmer px-6 py-3.5 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-all shadow-lg hover:-translate-y-0.5 inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            <span>Call {HOTEL_INFO.phoneDisplay}</span>
          </a>
          <a
            href={getWhatsAppUrl(
              'Hello Hotel Jay Palace (Reengus, Near Khatu Shyam Ji), I would like to enquire about room availability.'
            )}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3.5 bg-[#042A30]/85 hover:bg-[#0A3E47] border border-[#C9A24B]/55 text-[#E2C578] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Enquiry</span>
          </a>
          <Link
            to="/weddings"
            className="px-6 py-3.5 border border-[#FAF6EF]/40 hover:border-[#E2C578] text-[#FAF6EF] hover:text-[#E2C578] text-xs uppercase tracking-[0.2em] font-medium rounded-sm backdrop-blur-sm transition-all hover:-translate-y-0.5"
          >
            Weddings &amp; Events
          </Link>
        </motion.div>
      </motion.div>

      {/* Floating Quick Booking Bar */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.55, ease: LUXURY_EASE }}
        className="relative z-20 max-w-[1320px] w-full mx-auto px-4 sm:px-6 pb-8 sm:pb-12"
      >
        <div className="bg-[#042A30]/92 backdrop-blur-xl border border-[#C9A24B]/35 rounded-sm shadow-[0_24px_60px_rgba(0,0,0,0.45)] p-4 sm:p-5">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-end">
            <div>
              <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#E2C578] mb-1.5 sm:mb-2">
                <Calendar className="w-3.5 h-3.5" /> Check-In
              </label>
              <input
                type="date"
                value={search.checkIn}
                onChange={(e) => onChangeSearch({ ...search, checkIn: e.target.value })}
                className="w-full bg-[#021C20]/80 border border-white/15 focus:border-[#C9A24B] text-[#FAF6EF] text-base sm:text-sm px-2.5 sm:px-3.5 py-2.5 rounded-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#E2C578] mb-1.5 sm:mb-2">
                <Calendar className="w-3.5 h-3.5" /> Check-Out
              </label>
              <input
                type="date"
                value={search.checkOut}
                onChange={(e) => onChangeSearch({ ...search, checkOut: e.target.value })}
                className="w-full bg-[#021C20]/80 border border-white/15 focus:border-[#C9A24B] text-[#FAF6EF] text-base sm:text-sm px-2.5 sm:px-3.5 py-2.5 rounded-sm outline-none transition-colors"
              />
            </div>

            <div className="col-span-2 sm:col-span-1">
              <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#E2C578] mb-1.5 sm:mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Sanctuary
              </label>
              <div className="relative">
                <select
                  value={search.roomSlug}
                  onChange={(e) => onChangeSearch({ ...search, roomSlug: e.target.value })}
                  className="w-full appearance-none bg-[#021C20]/80 border border-white/15 focus:border-[#C9A24B] text-[#FAF6EF] text-base sm:text-sm px-3.5 py-2.5 pr-8 rounded-sm outline-none transition-colors"
                >
                  {rooms.map((room) => (
                    <option key={room.slug} value={room.slug} className="bg-[#042A30]">
                      {room.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#E2C578] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#E2C578] mb-1.5 sm:mb-2">
                <Users className="w-3.5 h-3.5" /> Guests
              </label>
              <div className="relative">
                <select
                  value={search.guests}
                  onChange={(e) =>
                    onChangeSearch({ ...search, guests: Number(e.target.value) })
                  }
                  className="w-full appearance-none bg-[#021C20]/80 border border-white/15 focus:border-[#C9A24B] text-[#FAF6EF] text-base sm:text-sm px-3.5 py-2.5 pr-8 rounded-sm outline-none transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n} className="bg-[#042A30]">
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#E2C578] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <button
              type="button"
              onClick={onReserveFromHero}
              className="btn-gold-shimmer col-span-2 lg:col-span-1 w-full py-3.5 sm:py-3 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-[11px] uppercase tracking-[0.22em] font-semibold rounded-sm transition-all cursor-pointer shadow-md hover:-translate-y-0.5"
            >
              Book Direct
            </button>
          </div>
          <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#FAF6EF]/70">
            <span>N.H.-52, Opp. Bawdi ka Balaji, Reengus • Near Khatu Shyam Ji Temple</span>
            <span className="text-[#E2C578]">24×7 Open • Direct Room &amp; Event Enquiries</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
