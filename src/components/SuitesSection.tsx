import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BedDouble, Check, Eye, Maximize2, Users } from 'lucide-react';
import type { Room } from '../types';
import { formatINR } from '../lib/api';

interface SuitesSectionProps {
  rooms: Room[];
  loading: boolean;
  onSelectRoomToBook: (room: Room) => void;
}

const CATEGORIES = ['All', 'Suite', 'Villa', 'Cottage', 'Royal Residence'] as const;

export function SuitesSection({ rooms, loading, onSelectRoomToBook }: SuitesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filteredRooms = useMemo(() => {
    if (activeCategory === 'All') return rooms;
    return rooms.filter((room) => room.category === activeCategory);
  }, [rooms, activeCategory]);

  return (
    <section id="stays" className="py-24 sm:py-32 bg-[#F1E9DC]/70 border-y border-[#042A30]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Private Sanctuaries</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30] leading-tight">
              Suites, Cottages &amp;{' '}
              <span className="italic text-[#9A7524] font-normal">Royal Pool Villas</span>
            </h2>
            <p className="mt-4 text-[#4F5D5F] font-light text-[15px]">
              Hand-finished interiors in warm teak, carved sandstone, and quiet linen — each opening
              onto private plunge pools, sunset jacuzzis, or fragrant lotus courtyards.
            </p>
          </div>

          {/* Filter Pills — Horizontal App Swipe on Mobile */}
          <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-1">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 px-4 py-2.5 sm:py-2 text-[11px] uppercase tracking-[0.2em] rounded-full sm:rounded-sm border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#042A30] text-[#E2C578] border-[#042A30] shadow-md'
                      : 'bg-white/75 text-[#042A30] border-[#042A30]/15 hover:border-[#C9A24B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-[520px] bg-white/60 rounded-sm animate-pulse border border-[#042A30]/10"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-9">
            {filteredRooms.map((room, index) => (
              <motion.article
                key={room.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="group bg-[#FAF6EF] border border-[#042A30]/12 hover:border-[#C9A24B]/70 rounded-sm overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-72 sm:h-80 overflow-hidden bg-[#042A30]">
                  <img
                    src={room.image_url}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021C20]/75 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#042A30]/90 backdrop-blur-sm text-[#E2C578] text-[10px] uppercase tracking-[0.22em] border border-[#C9A24B]/40 rounded-sm">
                      {room.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 text-right">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#FAF6EF]/80">
                      Starting From
                    </p>
                    <p className="font-serif text-2xl sm:text-3xl text-[#E2C578] font-semibold">
                      {formatINR(room.price_per_night)}
                      <span className="text-xs font-sans font-light text-[#FAF6EF]/80">
                        {' '}
                        / night
                      </span>
                    </p>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#042A30] font-medium">
                      {room.name}
                    </h3>
                    <p className="text-sm italic text-[#9A7524] mt-1">{room.tagline}</p>
                    <p className="text-sm text-[#4F5D5F] font-light leading-relaxed mt-3">
                      {room.description}
                    </p>

                    {/* Specs Strip */}
                    <div className="flex flex-wrap sm:grid sm:grid-cols-3 gap-x-4 gap-y-2 my-5 py-3.5 border-y border-[#042A30]/10 text-xs text-[#042A30]">
                      <div className="flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-[#C9A24B]" />
                        <span>{room.size_sqft} sq.ft</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#C9A24B]" />
                        <span>Up to {room.max_guests}</span>
                      </div>
                      <div className="flex items-center gap-1.5 truncate">
                        <BedDouble className="w-3.5 h-3.5 text-[#C9A24B] shrink-0" />
                        <span className="truncate">{room.bed_type}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-[#5A6668] mb-4">
                      <Eye className="w-3.5 h-3.5 text-[#C9A24B]" />
                      <span>View: {room.view_type}</span>
                    </div>

                    {/* Amenities */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {room.amenities.slice(0, 4).map((amenity) => (
                        <span
                          key={amenity}
                          className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 bg-[#F1E9DC] text-[#042A30] rounded-sm"
                        >
                          <Check className="w-3 h-3 text-[#9A7524]" />
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    type="button"
                    onClick={() => onSelectRoomToBook(room)}
                    className="w-full py-3.5 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Reserve This Sanctuary</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
