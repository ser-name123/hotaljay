import { motion } from 'framer-motion';
import { Compass, Flame, Sparkles, Sun } from 'lucide-react';

interface ExperiencesSectionProps {
  onOpenExperienceInquiry: (experience: string) => void;
}

const EXPERIENCES = [
  {
    icon: Sun,
    title: 'Garden Lawn Evening Tea & Leisure',
    duration: '4:30 PM – 7:30 PM',
    description:
      'Relax on our manicured green lawns surrounded by palms and fresh air with hot masala chai, crispy snacks, and peaceful family conversations.',
  },
  {
    icon: Sparkles,
    title: 'Illuminated Rooftop Terrace Evenings',
    duration: '6:00 PM – 11:00 PM',
    description:
      'Experience the cool night breeze from the rooftop terrace of Hotel Jay Palace under warm glowing lights — ideal for intimate dinners and group evenings.',
  },
  {
    icon: Flame,
    title: 'Private Family & Celebration Dinners',
    duration: 'By Prior Arrangement',
    description:
      'Dedicated table decor, curated Rajasthani & North Indian family menus, and warm attentive staff for birthdays, anniversaries, and get-togethers.',
  },
  {
    icon: Compass,
    title: 'Local Heritage & Sightseeing Assistance',
    duration: 'Full-Day / Half-Day',
    description:
      'Our front desk arranges trusted local vehicles and guided day excursions to nearby temples, heritage landmarks, and scenic Rajasthan countryside.',
  },
];

export function ExperiencesSection({ onOpenExperienceInquiry }: ExperiencesSectionProps) {
  return (
    <section id="experiences" className="py-24 sm:py-32 bg-[#FAF6EF]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
            <span className="w-8 h-px bg-[#C9A24B]" />
            <span>Palace Experiences</span>
            <span className="w-8 h-px bg-[#C9A24B]" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
            Moments Designed to{' '}
            <span className="italic text-[#9A7524] font-normal">Linger Forever</span>
          </h2>
          <p className="mt-4 text-[#4F5D5F] font-light text-[15px]">
            From sunlit mornings on our green garden lawns to glowing twilight evenings on the
            rooftop terrace, every stay at Hotel Jay Palace feels effortless and memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Feature Image Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5 relative rounded-sm overflow-hidden min-h-[380px] shadow-xl border border-[#C9A24B]/25"
          >
            <img
              src="/images/gallery-terrace.jpg"
              alt="Hotel Jay Palace Rooftop Terrace and Green Garden Lawns"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#042A30]/85 via-[#042A30]/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-[#FAF6EF]">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#E2C578]">
                Hotel Jay Palace Concierge
              </p>
              <h3 className="font-serif text-3xl mt-1">
                Peaceful Lawns, Rooftop Views &amp; Warm Family Care
              </h3>
              <button
                type="button"
                onClick={() => onOpenExperienceInquiry('Custom Stay Experience')}
                className="btn-gold-shimmer mt-4 px-5 py-2.5 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-[11px] uppercase tracking-[0.2em] font-semibold rounded-sm transition-all cursor-pointer"
              >
                Plan My Visit
              </button>
            </div>
          </motion.div>

          {/* 4 Experience Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {EXPERIENCES.map((exp, idx) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="p-6 bg-white/80 border border-[#042A30]/10 hover:border-[#C9A24B]/70 rounded-sm shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-sm bg-[#042A30] text-[#E2C578] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A7524] font-semibold">
                      {exp.duration}
                    </p>
                    <h3 className="font-serif text-2xl text-[#042A30] mt-1">{exp.title}</h3>
                    <p className="text-sm text-[#4F5D5F] font-light leading-relaxed mt-2.5">
                      {exp.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenExperienceInquiry(exp.title)}
                    className="mt-5 text-left text-[11px] uppercase tracking-[0.2em] text-[#042A30] hover:text-[#9A7524] font-semibold transition-colors cursor-pointer"
                  >
                    Inquire Experience →
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
