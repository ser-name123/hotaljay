import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { ArchEmblem } from './ArchEmblem';
import { Reveal } from './MotionPrimitives';

const HIGHLIGHTS = [
  { label: 'Location', value: 'Near Khatu Shyam Ji' },
  { label: 'Highway', value: 'N.H.-52, Reengus' },
  { label: 'Experience', value: 'Hotel • Resort • Dining' },
  { label: 'Availability', value: '24×7 Open' },
];

export function StorySection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF6EF] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy */}
          <Reveal direction="right" className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>About Hotel Jay Palace</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30] leading-[1.12] font-medium">
              Your Welcoming Destination Near{' '}
              <span className="italic text-[#9A7524] font-normal">Khatu Shyam Ji Temple</span>
            </h2>

            <p className="text-[#4F5D5F] leading-relaxed text-[15px] sm:text-base font-light">
              Conveniently located on{' '}
              <strong className="font-medium text-[#042A30]">
                N.H.-52, opposite Bawdi ka Balaji in Reengus, Sikar
              </strong>
              , <strong className="font-medium text-[#042A30]">Hotel Jay Palace</strong> brings
              together the experience of a hotel, resort and family restaurant in one place.
            </p>

            <p className="text-[#4F5D5F] leading-relaxed text-[15px] sm:text-base font-light">
              Whether you are visiting the area for Khatu Shyam Ji darshan, travelling with family,
              or planning a joyful celebration, our team focuses on warm hospitality, clean modern
              rooms, and a comfortable environment for every guest.
            </p>

            {/* Key Facts Row (Verified Only) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-[#042A30]/12">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#9A7524] font-semibold">
                    {item.label}
                  </div>
                  <div className="font-serif text-lg sm:text-xl text-[#042A30] font-semibold mt-0.5 leading-snug">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#042A30] hover:text-[#9A7524] font-semibold transition-colors"
              >
                <span>Read More About Hotel Jay Palace</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Layered Editorial Photography */}
          <Reveal direction="left" delay={0.12} className="lg:col-span-6 relative">
            <div className="group relative rounded-sm overflow-hidden shadow-2xl border border-[#C9A24B]/25">
              <img
                src="/images/palace-day.jpg"
                alt="Hotel Jay Palace Exterior on N.H.-52 Reengus Near Khatu Shyam Ji"
                className="w-full h-[380px] sm:h-[480px] object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#042A30]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-[#FAF6EF]">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#E2C578]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Opp. Bawdi ka Balaji, N.H.-52, Reengus</span>
                  </p>
                  <p className="font-serif text-2xl italic mt-1">
                    “Hotel • Resort • Restaurant • Weddings &amp; Events”
                  </p>
                </div>
                <ArchEmblem className="w-10 h-10 text-[#E2C578] shrink-0 hidden sm:block animate-float-slow" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
