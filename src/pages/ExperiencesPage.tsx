import {
  ArrowRight,
  Briefcase,
  Coffee,
  Compass,
  Heart,
  MessageCircle,
  Moon,
  Phone,
  Sparkles,
  Sun,
  Sunrise,
  Users,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ExperiencesSection } from '../components/ExperiencesSection';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { HOTEL_INFO, getWhatsAppUrl } from '../lib/hotelInfo';
import { usePageSeo } from '../lib/seo';

interface ExperiencesPageProps {
  onOpenExperienceInquiry: (experience: string) => void;
}

const EDITORIAL_STORIES = [
  {
    eyebrow: 'Twilight & Night Ambience',
    title: 'Illuminated Rooftop Terrace Evenings',
    image: '/images/gallery-night-facade.jpg',
    description:
      'As dusk settles over Hotel Jay Palace, our arched white facade and rooftop terrace come alive in warm golden lights. Gather with loved ones under the open sky for cool evening breezes, hot tandoori platters, and peaceful conversations.',
    highlights: [
      'Open-air illuminated rooftop seating',
      'Fresh evening snacks, chai & dinner service',
      'Ideal for intimate celebrations & group evenings',
    ],
    cta: 'Reserve Rooftop Evening',
  },
  {
    eyebrow: 'Lush Green Lawns',
    title: 'Open-Air Garden Leisure & Family Dining',
    image: '/images/garden-dining.jpg',
    description:
      'Step out onto our manicured green lawns lined with palms and ornamental trees. Whether it is a relaxed morning walk, afternoon tea in the shade, or a cheerful family dinner outdoors, the garden is the heart of Hotel Jay Palace.',
    highlights: [
      'Spacious, safe green lawns for families & kids',
      'Outdoor dining tables with attentive staff service',
      'Picturesque backdrop for family photos & events',
    ],
    cta: 'Book Garden Experience',
  },
];

const DAY_TIMELINE = [
  {
    icon: Sunrise,
    time: '07:30 AM',
    phase: 'Dawn',
    title: 'Morning Walk & Fresh Breakfast',
    desc: 'Begin with a calm stroll across the dewy green lawns followed by hot, freshly prepared breakfast in our air-conditioned dining hall.',
  },
  {
    icon: Coffee,
    time: '12:30 PM',
    phase: 'Midday',
    title: 'Suite Comfort & Local Sightseeing',
    desc: 'Relax in your cool, cove-lit suite with smart entertainment or explore nearby Rajasthan heritage spots arranged by our front desk.',
  },
  {
    icon: Sun,
    time: '05:30 PM',
    phase: 'Golden Hour',
    title: 'Garden Lawn Masala Chai & Hi-Tea',
    desc: 'Unwind outdoors over steaming masala chai and crisp Rajasthani savouries as the palace lights begin to glow.',
  },
  {
    icon: Moon,
    time: '08:00 PM',
    phase: 'Twilight',
    title: 'Illuminated Rooftop & Lawn Dinner',
    desc: 'Savour authentic Rajasthani thalis, North Indian curries, and warm hospitality beneath the open sky.',
  },
];

const GUEST_JOURNEYS = [
  {
    icon: Users,
    badge: 'Families & Groups',
    title: 'Unhurried Family Weekend',
    desc: 'Spacious family suites, safe green lawns for children, and wholesome meals in our air-conditioned restaurant.',
    perks: ['Family Celebration Suites', 'Garden Lawn Evening Chai', 'Ample Free Parking'],
  },
  {
    icon: Heart,
    badge: 'Couples & Milestones',
    title: 'Anniversary & Evening Getaway',
    desc: 'Warm cove-lit Royal Suites paired with a quiet private table setup on our glowing rooftop terrace.',
    perks: ['Jay Palace Royal Suite', 'Custom Table Decor Setup', 'Late Check-Out on Request'],
  },
  {
    icon: Briefcase,
    badge: 'Highway & Corporate',
    title: 'Restful Transit & Work Stay',
    desc: 'Quick check-in, spotless modern marble rain-shower baths, high-speed Wi-Fi, and 24×7 room dining.',
    perks: ['High-Speed Wi-Fi & Smart TV', '24×7 Front Desk Support', 'Well-Lit On-Site Parking'],
  },
];

export function ExperiencesPage({ onOpenExperienceInquiry }: ExperiencesPageProps) {
  usePageSeo({
    title: 'Resort & Facilities Near Khatu Shyam Ji, Reengus — Hotel Jay Palace',
    description:
      'Explore open garden lawns, illuminated rooftop evenings, family dining, and welcoming resort facilities at Hotel Jay Palace on N.H.-52, Reengus, near Khatu Shyam Ji Temple.',
    path: '/experiences',
  });

  return (
    <>
      {/* 1. Sunlit Garden PageHero */}
      <PageHero
        eyebrow="Experiences at Hotel Jay Palace"
        title="Garden Evenings,"
        highlight="Rooftop Views &amp; Warmth"
        subtitle="Thoughtful family hospitality, peaceful green lawns, illuminated rooftop evenings, and local sightseeing curated by Hotel Jay Palace."
        imageUrl="/images/experience-safari.jpg"
        breadcrumb="Experiences"
      />

      {/* 2. Core Palace Experiences Grid */}
      <ExperiencesSection onOpenExperienceInquiry={onOpenExperienceInquiry} />

      {/* 3. Visual Editorial Split Stories */}
      <section className="py-24 bg-[#F1E9DC]/75 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-20">
          {EDITORIAL_STORIES.map((story, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={story.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <Reveal
                  direction={reverse ? 'left' : 'right'}
                  className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}
                >
                  <div className="group rounded-sm overflow-hidden border border-[#C9A24B]/35 shadow-2xl">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-[360px] sm:h-[440px] object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  </div>
                </Reveal>

                <Reveal
                  direction={reverse ? 'right' : 'left'}
                  delay={0.1}
                  className={`lg:col-span-6 space-y-5 ${reverse ? 'lg:order-1' : ''}`}
                >
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold">
                    <span className="w-8 h-px bg-[#C9A24B]" />
                    <span>{story.eyebrow}</span>
                  </div>
                  <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30] leading-tight">
                    {story.title}
                  </h2>
                  <p className="text-[#4F5D5F] text-[15px] leading-relaxed font-light">
                    {story.description}
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {story.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2.5 text-sm text-[#042A30]"
                      >
                        <Sparkles className="w-4 h-4 text-[#C9A24B] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenExperienceInquiry(story.title)}
                      className="btn-gold-shimmer px-7 py-3.5 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm inline-flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <span>{story.cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Enhanced "A Day at Hotel Jay Palace" Timeline */}
      <section className="py-24 bg-[#042A30] text-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E2C578] mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Your Stay Rhythm</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl">
              A Day at <span className="italic text-[#E2C578] font-normal">Hotel Jay Palace</span>
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DAY_TIMELINE.map((slot) => {
              const Icon = slot.icon;
              return (
                <StaggerItem key={slot.time}>
                  <div className="h-full p-7 bg-[#021C20]/75 border border-[#C9A24B]/25 hover:border-[#E2C578]/60 rounded-sm space-y-4 transition-all hover:-translate-y-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-sm bg-[#042A30] border border-[#C9A24B]/35 text-[#E2C578] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#E2C578] font-semibold">
                          {slot.time}
                        </span>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#FAF6EF]/50">
                        {slot.phase}
                      </span>
                      <h3 className="font-serif text-2xl text-[#FAF6EF] mt-1">{slot.title}</h3>
                      <p className="text-sm text-[#FAF6EF]/75 font-light leading-relaxed mt-2">
                        {slot.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. Curated Guest Journeys */}
      <section className="py-24 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Tailored For Every Traveller</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Curated <span className="italic text-[#9A7524] font-normal">Guest Journeys</span>
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {GUEST_JOURNEYS.map((j) => {
              const Icon = j.icon;
              return (
                <StaggerItem key={j.title}>
                  <div className="h-full p-8 bg-white border border-[#042A30]/12 hover:border-[#C9A24B]/70 rounded-sm shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-sm bg-[#042A30] text-[#E2C578] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A7524] font-semibold bg-[#F1E9DC] px-3 py-1 rounded-sm">
                          {j.badge}
                        </span>
                      </div>
                      <h3 className="font-serif text-3xl text-[#042A30]">{j.title}</h3>
                      <p className="text-sm text-[#4F5D5F] font-light leading-relaxed mt-2.5">
                        {j.desc}
                      </p>
                      <ul className="mt-5 pt-4 border-t border-[#042A30]/10 space-y-2 text-xs text-[#042A30]">
                        {j.perks.map((p) => (
                          <li key={p} className="flex items-center gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-[#C9A24B]" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenExperienceInquiry(j.title)}
                      className="mt-7 w-full py-3 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] text-[11px] uppercase tracking-[0.22em] font-semibold rounded-sm transition-all cursor-pointer"
                    >
                      Curate This Stay
                    </button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. Bespoke Concierge CTA Banner */}
      <section className="relative py-20 sm:py-24 bg-[#021C20] text-[#FAF6EF] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-palace.jpg"
            alt="Hotel Jay Palace Concierge"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#021C20] via-[#042A30]/90 to-[#021C20]" />
        </div>

        <Reveal className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E2C578] font-semibold">
              Hotel Jay Palace Concierge
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight">
              Let Us Personalize Your{' '}
              <span className="italic text-[#E2C578] font-normal">Palace Experience</span>
            </h2>
            <p className="text-sm text-[#FAF6EF]/75 font-light">
              From family birthday dinners and rooftop evenings to local Rajasthan sightseeing, our
              desk arranges everything with care.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenExperienceInquiry('Custom Palace Itinerary')}
              className="btn-gold-shimmer px-7 py-4 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm inline-flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Customize My Itinerary</span>
            </button>
            <a
              href={HOTEL_INFO.phoneHref}
              className="px-6 py-4 border border-[#C9A24B]/45 hover:border-[#E2C578] text-[#FAF6EF] hover:text-[#E2C578] text-xs uppercase tracking-[0.2em] rounded-sm inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E2C578]" />
              <span>Call {HOTEL_INFO.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl(
                'Hello Hotel Jay Palace (Reengus, Near Khatu Shyam Ji), I would like to enquire about resort facilities and stay options.'
              )}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-4 bg-[#042A30] border border-[#C9A24B]/45 hover:bg-[#0A3E47] text-[#E2C578] text-xs uppercase tracking-[0.2em] rounded-sm inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
