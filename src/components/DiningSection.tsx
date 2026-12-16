import { motion } from 'framer-motion';
import { Clock, UtensilsCrossed, Wine } from 'lucide-react';

interface DiningSectionProps {
  onOpenDiningInquiry: (venue: string) => void;
}

const DINING_VENUES = [
  {
    name: 'Jay Palace Fine Dining Hall',
    subtitle: 'Air-Conditioned Family Restaurant • Rajasthani & Multi-Cuisine',
    hours: '7:30 AM – 11:00 PM',
    description:
      'Our spacious indoor dining hall featuring plush royal-teal seating, warm pendant lighting, and freshly prepared Rajasthani thalis, North Indian curries, and continental favourites.',
  },
  {
    name: 'Bageecha Garden Lawn Dining',
    subtitle: 'Open-Air Green Lawn & Evening Family Seating',
    hours: '5:30 PM – 11:00 PM',
    description:
      'Dine under the open sky surrounded by manicured green lawns, ornamental trees, and the glowing white arches of Hotel Jay Palace — ideal for families and group dinners.',
  },
  {
    name: 'Jay Palace Rooftop Terrace',
    subtitle: 'Illuminated Open-Air Evening Chai, Snacks & Starlit Dining',
    hours: '5:00 PM – 11:30 PM',
    description:
      'Enjoy cool evening breezes, artisanal masala chai, tandoori platters, and panoramic twilight views from our iconic illuminated rooftop terrace.',
  },
];

export function DiningSection({ onOpenDiningInquiry }: DiningSectionProps) {
  return (
    <section id="dining" className="py-24 sm:py-32 bg-[#042A30] text-[#FAF6EF] relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-2xl">
              <img
                src="/images/dining-royal.jpg"
                alt="Hotel Jay Palace Fine Dining Restaurant Hall"
                className="w-full h-[460px] sm:h-[560px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#021C20]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#E2C578]">
                    Hotel Jay Palace Restaurant
                  </span>
                  <h3 className="font-serif text-3xl text-[#FAF6EF]">
                    Fresh Royal Flavours for Every Occasion
                  </h3>
                </div>
                <Wine className="w-7 h-7 text-[#E2C578] shrink-0" />
              </div>
            </div>
          </motion.div>

          {/* Venues List */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-8"
          >
            <div>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E2C578] font-medium mb-3">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Restaurant &amp; Gastronomy</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl leading-tight">
                A Feast of{' '}
                <span className="italic text-[#E2C578] font-normal">Authentic Flavours</span>
              </h2>
              <p className="mt-4 text-[#FAF6EF]/75 font-light text-[15px] leading-relaxed">
                From hearty morning breakfasts in our air-conditioned hall to relaxed family
                dinners on the green garden lawn and illuminated rooftop terrace.
              </p>
            </div>

            <div className="space-y-5">
              {DINING_VENUES.map((venue) => (
                <div
                  key={venue.name}
                  className="p-5 sm:p-6 bg-[#021C20]/65 border border-[#C9A24B]/20 hover:border-[#C9A24B]/60 rounded-sm transition-all"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-2xl text-[#E2C578]">{venue.name}</h3>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#FAF6EF]/70 mt-0.5">
                        {venue.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#E2C578]/90 bg-[#042A30] px-2.5 py-1 rounded-sm border border-[#C9A24B]/25">
                      <Clock className="w-3 h-3" />
                      {venue.hours}
                    </span>
                  </div>
                  <p className="text-sm text-[#FAF6EF]/75 font-light leading-relaxed mt-3">
                    {venue.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenDiningInquiry(venue.name)}
                    className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E2C578] hover:text-white transition-colors cursor-pointer"
                  >
                    <UtensilsCrossed className="w-3.5 h-3.5" />
                    <span>Reserve a Table</span>
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
