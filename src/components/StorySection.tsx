import { ArchEmblem } from './ArchEmblem';
import { AnimatedCounter, Reveal } from './MotionPrimitives';

const STATS = [
  { target: 24, suffix: '×7', padZero: false, label: 'Dedicated Front Desk' },
  { target: 100, suffix: '%', padZero: false, label: 'Modern Luxury Rooms' },
  { target: 3, suffix: '', padZero: true, label: 'Dining & Lawn Venues' },
  { target: 500, suffix: '+', padZero: false, label: 'Garden Event Capacity' },
];

export function StorySection() {
  return (
    <section className="py-24 sm:py-32 bg-[#FAF6EF] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy */}
          <Reveal direction="right" className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>About Hotel Jay Palace</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30] leading-[1.12] font-medium">
              Grand Architecture &amp;{' '}
              <span className="italic text-[#9A7524] font-normal">Heartfelt Hospitality</span>
            </h2>

            <p className="text-[#4F5D5F] leading-relaxed text-[15px] sm:text-base font-light">
              Standing proudly with its iconic arched facade, palm-lined entrance steps, and
              glowing evening illumination,{' '}
              <strong className="font-medium text-[#042A30]">Hotel Jay Palace</strong> brings
              together regal charm and modern family comfort under one roof.
            </p>

            <p className="text-[#4F5D5F] leading-relaxed text-[15px] sm:text-base font-light">
              Whether you are checking in for a peaceful getaway, savouring fresh Rajasthani and
              multi-cuisine delicacies in our dining hall or open-air garden, or hosting a grand
              family celebration on our manicured lawns, every detail is thoughtfully cared for.
            </p>

            {/* Animated Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#042A30]/12">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-3xl sm:text-4xl text-[#042A30] font-semibold">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      padZero={stat.padZero}
                    />
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#6B7678] mt-1 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Layered Editorial Photography */}
          <Reveal direction="left" delay={0.12} className="lg:col-span-6 relative">
            <div className="group relative rounded-sm overflow-hidden shadow-2xl border border-[#C9A24B]/25">
              <img
                src="/images/palace-day.jpg"
                alt="Hotel Jay Palace Grand Daytime Facade and Royal Steps"
                className="w-full h-[420px] sm:h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#042A30]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-[#FAF6EF]">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#E2C578]">
                    Hotel • Restaurant • Resort
                  </p>
                  <p className="font-serif text-2xl italic mt-0.5">
                    “Atithi Devo Bhava — every guest welcomed like family.”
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
