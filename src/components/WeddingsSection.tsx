import { motion } from 'framer-motion';
import { Crown, HeartHandshake, Users } from 'lucide-react';

interface WeddingsSectionProps {
  onOpenWeddingInquiry: (venue?: string) => void;
}

const VENUES = [
  {
    name: 'Open-Air Garden Lawn',
    capacity: 'Enquire for Capacity',
    idealFor: 'Wedding Functions, Receptions, Engagement & Sangeet',
  },
  {
    name: 'Air-Conditioned Indoor Hall',
    capacity: 'Enquire for Capacity',
    idealFor: 'Family Dinners, Birthdays, Anniversaries & Gatherings',
  },
  {
    name: 'Illuminated Rooftop Terrace',
    capacity: 'Enquire for Capacity',
    idealFor: 'Evening Celebrations, Pre-Wedding & Intimate Parties',
  },
];

export function WeddingsSection({ onOpenWeddingInquiry }: WeddingsSectionProps) {
  return (
    <section id="weddings" className="relative py-24 sm:py-32 bg-[#021C20] text-[#FAF6EF] overflow-hidden">
      {/* Subtle Background Image */}
      <div className="absolute inset-0 opacity-25">
        <img
          src="/images/wedding-courtyard.jpg"
          alt="Hotel Jay Palace Illuminated Celebration Grounds"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#021C20] via-[#021C20]/85 to-[#042A30]/80" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E2C578]">
              <Crown className="w-4 h-4" />
              <span>Celebrations &amp; Gatherings</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
              Weddings &amp;{' '}
              <span className="italic text-[#E2C578] font-normal">Grand Celebrations</span>
            </h2>

            <p className="text-[#FAF6EF]/80 font-light leading-relaxed text-[15px] sm:text-base">
              With our glowing arched palace facade as your backdrop, lush manicured garden lawns,
              comfortable guest rooms on-site, and freshly prepared banquet catering, Hotel Jay
              Palace is the ideal venue for weddings, receptions, and joyful family milestones.
            </p>

            {/* Venue Capacity Cards */}
            <div className="space-y-3 pt-2">
              {VENUES.map((venue) => (
                <div
                  key={venue.name}
                  className="p-4 bg-[#042A30]/80 border border-[#C9A24B]/25 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <h3 className="font-serif text-xl text-[#E2C578]">{venue.name}</h3>
                    <p className="text-xs text-[#FAF6EF]/70">{venue.idealFor}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#FAF6EF] bg-[#021C20]/80 px-3 py-1.5 rounded-sm border border-white/10 shrink-0">
                    <Users className="w-3.5 h-3.5 text-[#C9A24B]" />
                    {venue.capacity}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => onOpenWeddingInquiry('Jay Palace Grand Garden Lawn')}
                className="btn-gold-shimmer px-8 py-4 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm transition-all inline-flex items-center gap-2.5 shadow-lg cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Request Event Proposal</span>
              </button>
            </div>
          </motion.div>

          {/* Featured Palace Evening Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="rounded-sm overflow-hidden border border-[#C9A24B]/40 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <img
                src="/images/gallery-night-facade.jpg"
                alt="Hotel Jay Palace Illuminated Facade for Weddings & Celebrations"
                className="w-full h-[400px] sm:h-[490px] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
