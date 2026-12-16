import {
  CalendarHeart,
  Car,
  Check,
  Crown,
  Flower2,
  HeartHandshake,
  Home,
  MessageCircle,
  Phone,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { WeddingsSection } from '../components/WeddingsSection';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

interface WeddingsPageProps {
  onOpenWeddingInquiry: (venue?: string) => void;
}

const CEREMONIES = [
  {
    tag: 'Morning Rituals',
    title: 'Haldi & Mehendi on the Lawns',
    image: '/images/experience-safari.jpg',
    desc: 'Sunlit manicured green lawns framed by palms — an effortless open-air canvas for vibrant marigold drapes, folk dhol, and joyful daytime traditions.',
  },
  {
    tag: 'Evening Glamour',
    title: 'Rooftop Sangeet & Cocktails',
    image: '/images/gallery-terrace.jpg',
    desc: 'Celebrate beneath open skies on our illuminated rooftop terrace with music, warm ambient lighting, and freshly served starters.',
  },
  {
    tag: 'The Grand Moment',
    title: 'Royal Baraat, Varmala & Reception',
    image: '/images/hero-palace.jpg',
    desc: 'Welcome the Baraat across our glowing palace steps and host a grand 500+ guest reception with Hotel Jay Palace illuminated in warm gold behind your stage.',
  },
  {
    tag: 'Culinary Feasts',
    title: 'Family Banquets & Ring Ceremonies',
    image: '/images/dining-royal.jpg',
    desc: 'Air-conditioned indoor dining hall comfort paired with lavish Rajasthani, North Indian, and live-counter wedding menus crafted by our chefs.',
  },
];

const WEDDING_PACKAGES = [
  {
    badge: 'Intimate Gatherings',
    title: 'Silver Celebration Package',
    guests: 'Up to 120 Guests',
    ideal: 'Ring Ceremonies, Anniversaries & Birthdays',
    inclusions: [
      'Illuminated Rooftop Terrace or AC Dining Hall',
      'Curated Welcome Drinks & Multi-Cuisine Buffet',
      'Signature Lighting & Floral Stage Backdrop',
      'Complimentary Hospitality Room & Valet Parking',
    ],
  },
  {
    badge: 'Most Popular',
    title: 'Royal Lawn Wedding Package',
    guests: 'Up to 350 Guests',
    ideal: 'Weddings, Receptions & Sangeet Nights',
    inclusions: [
      'Jay Palace Grand Garden Lawn + Illuminated Facade',
      'Luxury Guest Rooms Included for Family Stay',
      'Grand Rajasthani & North Indian Live Counters',
      'Dedicated Event Coordinator & Power Backup',
    ],
  },
  {
    badge: 'Exclusive Estate',
    title: 'Complete Palace Buyout',
    guests: 'Up to 500+ Guests',
    ideal: 'Multi-Day Destination Weddings',
    inclusions: [
      'Private Access to All Rooms, Lawns, Hall & Rooftop',
      'Haldi, Mehendi, Sangeet & Reception Venue Setups',
      'Bespoke Family Meals, Hi-Tea & Midnight Snacks',
      'Priority Front Desk, Security & Ample Guest Parking',
    ],
  },
];

const CAPACITY_TABLE = [
  {
    venue: 'Jay Palace Grand Garden Lawn',
    area: '18,000 sq.ft',
    theatre: '450',
    cluster: '300',
    floating: '500+',
    setting: 'Open-Air Green Lawn',
  },
  {
    venue: 'Indoor Fine Dining & Banquet Hall',
    area: '3,600 sq.ft',
    theatre: '140',
    cluster: '100',
    floating: '150',
    setting: 'Air-Conditioned Indoor Hall',
  },
  {
    venue: 'Illuminated Rooftop Terrace',
    area: '3,200 sq.ft',
    theatre: '100',
    cluster: '80',
    floating: '120',
    setting: 'Open-Air Rooftop Deck',
  },
  {
    venue: 'Front Courtyard & Arrival Lawn',
    area: '4,500 sq.ft',
    theatre: '150',
    cluster: '110',
    floating: '180',
    setting: 'Baraat Welcome & Lawn Setup',
  },
];

const WHY_JAY_PALACE = [
  {
    icon: Crown,
    title: 'Illuminated Palace Backdrop',
    desc: 'Our glowing arched white facade creates unforgettable wedding photography day and night.',
  },
  {
    icon: Home,
    title: 'On-Site Luxury Guest Rooms',
    desc: 'Keep close family comfortable steps away from the wedding lawn in modern AC suites.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Authentic Royal Catering',
    desc: 'Hygienic in-house kitchens serving traditional Rajasthani thalis, chaats & global counters.',
  },
  {
    icon: Flower2,
    title: 'Bespoke Decor & Lighting',
    desc: 'Seamless coordination with floral, mandap, sound, and warm palace lighting teams.',
  },
  {
    icon: Car,
    title: 'Spacious Lit Guest Parking',
    desc: 'Generous on-site parking right outside the palace gates for Baraat & guest vehicles.',
  },
  {
    icon: CalendarHeart,
    title: 'Dedicated Wedding Desk',
    desc: 'One-point personal supervision from first lawn recce to final Vidaai.',
  },
];

export function WeddingsPage({ onOpenWeddingInquiry }: WeddingsPageProps) {
  return (
    <>
      {/* 1. Grand Twilight PageHero */}
      <PageHero
        eyebrow="Weddings & Family Celebrations"
        title="Celebrate Together at"
        highlight="Hotel Jay Palace"
        subtitle="From joyous family dinners and birthday celebrations to grand weddings and receptions beneath our illuminated palace facade and green lawns."
        imageUrl="/images/wedding-courtyard.jpg"
        breadcrumb="Weddings"
      />

      {/* 2. Featured Weddings Overview & Key Venues */}
      <WeddingsSection onOpenWeddingInquiry={onOpenWeddingInquiry} />

      {/* 3. Wedding Rituals & Ceremonies Showcase */}
      <section className="py-24 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Every Ritual, Perfected</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Ceremonies Crafted at{' '}
              <span className="italic text-[#9A7524] font-normal">Hotel Jay Palace</span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#5A6668] font-light">
              Each wedding function deserves its own atmosphere — from vibrant sunlit lawns to
              glowing night receptions.
            </p>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CEREMONIES.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group h-full bg-white border border-[#042A30]/12 hover:border-[#C9A24B]/70 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021C20]/75 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-[#042A30]/90 text-[#E2C578] text-[10px] uppercase tracking-[0.22em] rounded-sm border border-[#C9A24B]/40">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#042A30]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4F5D5F] font-light leading-relaxed mt-2.5">
                        {item.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenWeddingInquiry(item.title)}
                      className="mt-5 text-left text-[11px] uppercase tracking-[0.22em] text-[#042A30] hover:text-[#9A7524] font-semibold transition-colors cursor-pointer"
                    >
                      Plan This Ceremony →
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. Curated Wedding & Celebration Packages */}
      <section className="py-24 bg-[#042A30] text-[#FAF6EF] border-y border-[#C9A24B]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E2C578] mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Tailored Celebration Packages</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl">
              Packages Designed for{' '}
              <span className="italic text-[#E2C578] font-normal">Every Scale</span>
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {WEDDING_PACKAGES.map((pkg, idx) => {
              const highlighted = idx === 1;
              return (
                <StaggerItem key={pkg.title}>
                  <div
                    className={`h-full p-8 rounded-sm border flex flex-col justify-between transition-all ${
                      highlighted
                        ? 'bg-gradient-to-b from-[#063840] to-[#021C20] border-[#E2C578] shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
                        : 'bg-[#021C20]/70 border-[#C9A24B]/25 hover:border-[#C9A24B]/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-3 py-1 bg-[#C9A24B]/15 border border-[#C9A24B]/40 text-[#E2C578] text-[10px] uppercase tracking-[0.2em] rounded-sm">
                          {pkg.badge}
                        </span>
                        <span className="text-xs text-[#FAF6EF]/70">{pkg.guests}</span>
                      </div>
                      <h3 className="font-serif text-3xl text-[#FAF6EF]">{pkg.title}</h3>
                      <p className="text-xs text-[#E2C578]/85 uppercase tracking-[0.16em] mt-1.5 pb-4 border-b border-white/10">
                        {pkg.ideal}
                      </p>
                      <ul className="mt-5 space-y-3 text-sm text-[#FAF6EF]/80 font-light">
                        {pkg.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-[#E2C578] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenWeddingInquiry(pkg.title)}
                      className={`btn-gold-shimmer mt-8 w-full py-3.5 text-[11px] uppercase tracking-[0.22em] font-semibold rounded-sm transition-all cursor-pointer ${
                        highlighted
                          ? 'bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30]'
                          : 'bg-[#042A30] hover:bg-[#C9A24B] text-[#E2C578] hover:text-[#042A30] border border-[#C9A24B]/40'
                      }`}
                    >
                      Get Custom Quote
                    </button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. Venue Capacity Chart */}
      <section className="py-24 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Lawn &amp; Hall Specifications</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Event Spaces &amp;{' '}
              <span className="italic text-[#9A7524] font-normal">Capacity Chart</span>
            </h2>
          </div>

          {/* Mobile Native Venue Capacity Cards */}
          <div className="md:hidden space-y-4">
            {CAPACITY_TABLE.map((row) => (
              <div
                key={row.venue}
                className="p-5 bg-white border border-[#042A30]/12 rounded-sm shadow-sm space-y-3"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A7524] font-semibold">
                    {row.setting}
                  </span>
                  <h3 className="font-serif text-2xl text-[#042A30] mt-0.5">{row.venue}</h3>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2.5 border-t border-[#042A30]/10 text-xs">
                  <div>
                    <span className="block text-[#6B7678]">Area</span>
                    <strong className="text-[#042A30]">{row.area}</strong>
                  </div>
                  <div>
                    <span className="block text-[#6B7678]">Floating Capacity</span>
                    <strong className="text-[#042A30]">{row.floating} Guests</strong>
                  </div>
                  <div>
                    <span className="block text-[#6B7678]">Theatre</span>
                    <strong className="text-[#042A30]">{row.theatre}</strong>
                  </div>
                  <div>
                    <span className="block text-[#6B7678]">Cluster</span>
                    <strong className="text-[#042A30]">{row.cluster}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenWeddingInquiry(row.venue)}
                  className="w-full py-2.5 bg-[#042A30] text-[#E2C578] text-[11px] uppercase tracking-[0.2em] font-semibold rounded-sm cursor-pointer"
                >
                  Inquire This Venue
                </button>
              </div>
            ))}
          </div>

          {/* Desktop Full Capacity Table */}
          <Reveal className="hidden md:block overflow-x-auto bg-white border border-[#042A30]/12 rounded-sm shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#042A30] text-[#E2C578] text-[11px] uppercase tracking-[0.2em]">
                  <th className="py-4 px-6 font-semibold">Venue</th>
                  <th className="py-4 px-6 font-semibold">Setting</th>
                  <th className="py-4 px-6 font-semibold">Area</th>
                  <th className="py-4 px-6 font-semibold">Theatre</th>
                  <th className="py-4 px-6 font-semibold">Cluster</th>
                  <th className="py-4 px-6 font-semibold">Floating</th>
                  <th className="py-4 px-6 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#042A30]/10 text-sm">
                {CAPACITY_TABLE.map((row) => (
                  <tr key={row.venue} className="hover:bg-[#FAF6EF]/80 transition-colors">
                    <td className="py-4 px-6 font-serif text-lg text-[#042A30] font-medium">
                      {row.venue}
                    </td>
                    <td className="py-4 px-6 text-[#5A6668]">{row.setting}</td>
                    <td className="py-4 px-6 text-[#042A30] font-medium">{row.area}</td>
                    <td className="py-4 px-6 text-[#042A30]">{row.theatre}</td>
                    <td className="py-4 px-6 text-[#042A30]">{row.cluster}</td>
                    <td className="py-4 px-6 text-[#042A30] font-semibold">{row.floating}</td>
                    <td className="py-4 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenWeddingInquiry(row.venue)}
                        className="px-3.5 py-1.5 bg-[#042A30] hover:bg-[#C9A24B] text-[#E2C578] hover:text-[#042A30] text-[10px] uppercase tracking-[0.18em] font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Inquire
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* 6. Why Host at Hotel Jay Palace (6-Pillar Grid) */}
      <section className="py-20 sm:py-24 bg-[#F1E9DC]/80 border-t border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>The Jay Palace Promise</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Why Families Choose{' '}
              <span className="italic text-[#9A7524] font-normal">Hotel Jay Palace</span>
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_JAY_PALACE.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full p-6 bg-[#FAF6EF] border border-[#042A30]/10 hover:border-[#C9A24B]/60 rounded-sm flex items-start gap-4 transition-all hover:-translate-y-0.5 shadow-sm">
                    <div className="w-11 h-11 rounded-sm bg-[#042A30] text-[#E2C578] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-[#042A30]">{item.title}</h3>
                      <p className="text-sm text-[#5A6668] font-light mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 7. Wedding Specialist Direct Recce & Proposal Banner */}
      <section className="relative py-20 sm:py-24 bg-[#021C20] text-[#FAF6EF] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/gallery-night-facade.jpg"
            alt="Hotel Jay Palace Wedding Desk"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#021C20] via-[#042A30]/90 to-[#021C20]" />
        </div>

        <Reveal className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E2C578] font-semibold">
              Dedicated Weddings &amp; Events Desk
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight">
              Schedule a Private Lawn Tour &amp;{' '}
              <span className="italic text-[#E2C578] font-normal">Custom Proposal</span>
            </h2>
            <p className="text-sm text-[#FAF6EF]/75 font-light">
              Speak directly with our celebrations coordinator to check auspicious dates, room
              blocks, and custom banquet menus.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenWeddingInquiry('Wedding Lawn Recce & Proposal')}
              className="btn-gold-shimmer px-7 py-4 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm inline-flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Request Proposal</span>
            </button>
            <a
              href="tel:+912942456789"
              className="px-6 py-4 border border-[#C9A24B]/45 hover:border-[#E2C578] text-[#FAF6EF] hover:text-[#E2C578] text-xs uppercase tracking-[0.2em] rounded-sm inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E2C578]" />
              <span>Call Desk</span>
            </a>
            <a
              href="https://wa.me/919829012345?text=Hello%20Hotel%20Jay%20Palace%2C%20I%20would%20like%20to%20inquire%20about%20hosting%20a%20wedding%20or%20celebration."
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
