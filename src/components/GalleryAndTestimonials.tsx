import { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, X } from 'lucide-react';
import type { Testimonial } from '../types';

interface GalleryAndTestimonialsProps {
  testimonials: Testimonial[];
}

const GALLERY_ITEMS = [
  {
    src: '/images/hero-palace.jpg',
    title: 'Twilight Palace & Infinity Pool',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: '/images/suite-royal.jpg',
    title: 'Maharaja Plunge Pool Suite',
    span: '',
  },
  {
    src: '/images/dining-royal.jpg',
    title: 'Lantern-Lit Royal Courtyard Dining',
    span: '',
  },
  {
    src: '/images/suite-villa.jpg',
    title: 'Aravalli Veranda & Sunset Jacuzzi',
    span: '',
  },
  {
    src: '/images/experience-safari.jpg',
    title: 'Golden Hour Sundowner Lounge',
    span: '',
  },
  {
    src: '/images/wedding-courtyard.jpg',
    title: 'Royal Destination Wedding Lawn',
    span: 'md:col-span-2',
  },
];

export function GalleryAndTestimonials({ testimonials }: GalleryAndTestimonialsProps) {
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  return (
    <>
      {/* Visual Gallery */}
      <section id="gallery" className="py-24 sm:py-32 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Visual Glimpses</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Inside <span className="italic text-[#9A7524] font-normal">Hotel Jay Palace</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[220px]">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setLightbox(item)}
                className={`group relative overflow-hidden rounded-sm border border-[#042A30]/10 cursor-pointer text-left ${item.span}`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021C20]/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <span className="absolute bottom-4 left-4 right-4 font-serif text-lg sm:text-xl text-[#FAF6EF]">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Testimonials */}
      <section className="py-20 sm:py-28 bg-[#F1E9DC]/75 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Guest Reflections</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Stories Shared by Our{' '}
              <span className="italic text-[#9A7524] font-normal">Patrons</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-7 bg-[#FAF6EF] border border-[#042A30]/10 rounded-sm shadow-sm flex flex-col justify-between"
              >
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
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#021C20]/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Close gallery preview"
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="w-full max-h-[82vh] object-contain rounded-sm border border-[#C9A24B]/30"
            />
            <p className="text-center font-serif text-2xl text-[#E2C578] mt-4">
              {lightbox.title}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
