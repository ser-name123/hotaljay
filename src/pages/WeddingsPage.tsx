import { useState, type FormEvent } from 'react';
import {
  CalendarHeart,
  Car,
  Check,
  CheckCircle2,
  Crown,
  Flower2,
  Home,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { submitInquiry } from '../lib/api';
import { HOTEL_INFO, getWhatsAppUrl } from '../lib/hotelInfo';
import { usePageSeo } from '../lib/seo';
import { PageHero } from '../components/PageHero';
import { WeddingsSection } from '../components/WeddingsSection';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

interface WeddingsPageProps {
  onOpenWeddingInquiry: (venue?: string) => void;
}

const EVENT_TYPES = [
  {
    tag: 'Wedding Ceremonies',
    title: 'Wedding Functions & Receptions',
    image: '/images/hero-palace.jpg',
    desc: 'Host memorable wedding functions and evening receptions with the illuminated facade of Hotel Jay Palace and open green lawns as your backdrop.',
  },
  {
    tag: 'Pre-Wedding Celebrations',
    title: 'Engagement, Haldi & Sangeet',
    image: '/images/experience-safari.jpg',
    desc: 'Sunlit manicured lawns for daytime Haldi & Mehendi and our illuminated rooftop terrace for joyful evening pre-wedding gatherings.',
  },
  {
    tag: 'Milestones',
    title: 'Anniversaries, Birthdays & Family Dinners',
    image: '/images/dining-royal.jpg',
    desc: 'Comfortable air-conditioned indoor dining hall and open lawn seating tailored for close family celebrations and festive get-togethers.',
  },
  {
    tag: 'Evening Terrace',
    title: 'Rooftop Celebrations & Gatherings',
    image: '/images/gallery-terrace.jpg',
    desc: 'Enjoy open-air evening breezes and warm palace lighting on our rooftop terrace for intimate ceremonies and hospitality.',
  },
];

const VENUE_SPACES = [
  {
    venue: 'Open-Air Garden Lawn',
    setting: 'Outdoor Green Lawn',
    ideal: 'Weddings, Receptions, Engagement & Pre-Wedding Functions',
    availability: 'Enquire for Layout & Capacity',
  },
  {
    venue: 'Air-Conditioned Indoor Hall',
    setting: 'Indoor Dining & Event Space',
    ideal: 'Family Banquets, Birthdays, Anniversaries & Ring Ceremonies',
    availability: 'Enquire for Layout & Capacity',
  },
  {
    venue: 'Illuminated Rooftop Terrace',
    setting: 'Open-Air Rooftop Deck',
    ideal: 'Evening Gatherings, Sangeet & Intimate Celebrations',
    availability: 'Enquire for Layout & Capacity',
  },
];

const WEDDING_PACKAGES = [
  {
    badge: 'Request a Quote',
    title: 'Intimate Family Celebration',
    ideal: 'Engagements, Birthdays & Anniversaries',
    inclusions: [
      'Choice of Indoor A.C. Hall or Illuminated Rooftop Terrace',
      'Customisable Catering & Family Dining Menu Options',
      'Lighting, Seating & Event Coordination Support',
      'Complimentary On-Site Guest Parking on N.H.-52',
    ],
  },
  {
    badge: 'Enquire for Details',
    title: 'Garden Lawn Wedding & Reception',
    ideal: 'Wedding Ceremonies & Evening Receptions',
    inclusions: [
      'Open-Air Garden Lawn with Illuminated Palace Backdrop',
      'On-Site A.C. Guest Rooms for Family Stay',
      'Bespoke Food & Catering Arrangements (As Confirmed)',
      'Decor, Stage & Lighting Coordination Assistance',
    ],
  },
  {
    badge: 'Custom Estate Plan',
    title: 'Multi-Function Celebration',
    ideal: 'Complete Family Wedding & Guest Stays',
    inclusions: [
      'Dedicated Lawn, Indoor Hall & Rooftop Access',
      'Multiple A.C. Rooms & Family Suites for Guests',
      'Personalised Meals, Tea & Celebration Hospitality',
      'Direct Coordination with Hotel Management Team',
    ],
  },
];

const WHY_JAY_PALACE = [
  {
    icon: Crown,
    title: 'Illuminated Palace Backdrop',
    desc: 'Warm evening architectural lighting creates an inviting atmosphere for photographs & receptions.',
  },
  {
    icon: Home,
    title: 'On-Site A.C. Guest Rooms',
    desc: 'Convenient family accommodation steps away from the lawn and dining hall.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Flexible Catering Options',
    desc: 'Freshly prepared Rajasthani & North Indian dining menus tailored to your function.',
  },
  {
    icon: Flower2,
    title: 'Decor & Seating Support',
    desc: 'Coordinated stage, lighting, and seating arrangements to suit your event style.',
  },
  {
    icon: Car,
    title: 'Easy N.H.-52 Access & Parking',
    desc: 'Right opposite Bawdi ka Balaji, Reengus with spacious parking for all guests.',
  },
  {
    icon: CalendarHeart,
    title: 'Direct Family Hospitality',
    desc: 'Talk directly to our team on phone or WhatsApp for dates, visits & quotes.',
  },
];

export function WeddingsPage({ onOpenWeddingInquiry }: WeddingsPageProps) {
  usePageSeo({
    title: 'Wedding & Event Venue in Reengus Near Khatu Shyam Ji — Hotel Jay Palace',
    description:
      'Host weddings, engagements, receptions, anniversaries and family celebrations at Hotel Jay Palace on N.H.-52, Opp. Bawdi ka Balaji, Reengus, near Khatu Shyam Ji Temple.',
    path: '/weddings',
  });

  const [eventType, setEventType] = useState('Wedding Ceremony / Reception');
  const [preferredDate, setPreferredDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [venuePref, setVenuePref] = useState('Open-Air Garden Lawn');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleWeddingFormSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await submitInquiry({
        type: 'wedding',
        fullName,
        email: email || 'wedding-enquiry@hoteljaypalace.com',
        phone,
        preferredDate: preferredDate || undefined,
        guestCount: guestCount ? Number(guestCount) : undefined,
        venueOrExperience: `${eventType} — ${venuePref}`,
        message: message || `Wedding / Event enquiry for ${eventType} at ${venuePref}`,
      });
      setSubmitted(true);
      setFullName('');
      setPhone('');
      setEmail('');
      setPreferredDate('');
      setGuestCount('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit enquiry');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* 1. Dedicated Wedding Hero */}
      <PageHero
        eyebrow="Weddings & Events • Reengus, Near Khatu Shyam Ji"
        title="Plan Your Celebration at"
        highlight="Hotel Jay Palace"
        subtitle="An inviting wedding and family event destination on N.H.-52, Opp. Bawdi ka Balaji, Reengus — offering open green lawns, indoor dining hall, rooftop terrace, and on-site A.C. rooms."
        imageUrl="/images/wedding-courtyard.jpg"
        breadcrumb="Weddings & Events"
      />

      {/* 2. Overview & Venues Highlight */}
      <WeddingsSection onOpenWeddingInquiry={onOpenWeddingInquiry} />

      {/* 3. Event Types Hosted */}
      <section className="py-20 sm:py-24 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Celebrations We Host</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Functions &amp;{' '}
              <span className="italic text-[#9A7524] font-normal">Family Gatherings</span>
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EVENT_TYPES.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group h-full bg-white border border-[#042A30]/12 hover:border-[#C9A24B]/70 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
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
                    <a
                      href="#wedding-enquiry-form"
                      onClick={() => setEventType(item.title)}
                      className="mt-5 inline-block text-[11px] uppercase tracking-[0.22em] text-[#042A30] hover:text-[#9A7524] font-semibold transition-colors"
                    >
                      Enquire for This Event →
                    </a>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. Available Event Spaces (Indoor & Outdoor Separately) */}
      <section className="py-20 bg-[#F1E9DC]/75 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Indoor &amp; Outdoor Spaces</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Available <span className="italic text-[#9A7524] font-normal">Event Venues</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VENUE_SPACES.map((space) => (
              <div
                key={space.venue}
                className="p-7 bg-white border border-[#042A30]/12 hover:border-[#C9A24B]/70 rounded-sm shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A7524] font-semibold">
                    {space.setting}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#042A30] mt-1">
                    {space.venue}
                  </h3>
                  <p className="text-sm text-[#5A6668] font-light mt-2 leading-relaxed">
                    {space.ideal}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#042A30]/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#042A30]">{space.availability}</span>
                  <a
                    href="#wedding-enquiry-form"
                    onClick={() => setVenuePref(space.venue)}
                    className="text-[11px] uppercase tracking-[0.18em] text-[#9A7524] hover:text-[#042A30] font-semibold"
                  >
                    Enquire →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Packages ("Request a Quote" / "Enquire for Details") */}
      <section className="py-20 sm:py-24 bg-[#042A30] text-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E2C578] mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Customisable Event Plans</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl">
              Packages Tailored to{' '}
              <span className="italic text-[#E2C578] font-normal">Your Requirements</span>
            </h2>
            <p className="mt-3 text-sm text-[#FAF6EF]/75 font-light">
              Pricing depends on event dates, expected guest count, menu selection, and room
              requirements. Request a personalised quote directly from our team.
            </p>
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
                      <span className="inline-block px-3 py-1 bg-[#C9A24B]/15 border border-[#C9A24B]/40 text-[#E2C578] text-[10px] uppercase tracking-[0.2em] rounded-sm mb-4">
                        {pkg.badge}
                      </span>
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

                    <a
                      href="#wedding-enquiry-form"
                      onClick={() => setEventType(pkg.title)}
                      className={`btn-gold-shimmer mt-8 w-full py-3.5 text-center text-[11px] uppercase tracking-[0.22em] font-semibold rounded-sm transition-all block ${
                        highlighted
                          ? 'bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30]'
                          : 'bg-[#042A30] hover:bg-[#C9A24B] text-[#E2C578] hover:text-[#042A30] border border-[#C9A24B]/40'
                      }`}
                    >
                      Request a Quote
                    </a>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. Facilities & Why Choose Hotel Jay Palace */}
      <section className="py-20 bg-[#F1E9DC]/80 border-b border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Event Facilities at{' '}
              <span className="italic text-[#9A7524] font-normal">Hotel Jay Palace</span>
            </h2>
          </div>
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_JAY_PALACE.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full p-6 bg-[#FAF6EF] border border-[#042A30]/10 hover:border-[#C9A24B]/60 rounded-sm flex items-start gap-4 transition-all shadow-sm">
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

      {/* 7. Embedded Wedding & Event Enquiry Form + Direct Call & WhatsApp */}
      <section id="wedding-enquiry-form" className="py-20 sm:py-28 bg-[#FAF6EF]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal direction="right" className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Wedding &amp; Event Desk</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30] leading-tight">
                Plan Your Event With{' '}
                <span className="italic text-[#9A7524] font-normal">Our Team</span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4F5D5F] font-light leading-relaxed">
                Share your preferred date, approximate guest count, and catering or decor
                requirements. You can also call or WhatsApp us directly to schedule a site visit at{' '}
                <strong>{HOTEL_INFO.shortAddress}</strong>.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="w-full py-3.5 px-5 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center justify-center gap-2.5 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {HOTEL_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    'Hello Hotel Jay Palace (Reengus, Near Khatu Shyam Ji), I would like to enquire about hosting a wedding / family event and scheduling a venue visit.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold-shimmer w-full py-3.5 px-5 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center justify-center gap-2.5 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Wedding Enquiry</span>
                </a>
              </div>
            </Reveal>

            <Reveal
              direction="left"
              delay={0.08}
              className="lg:col-span-7 bg-white border border-[#042A30]/12 rounded-sm shadow-xl p-7 sm:p-10"
            >
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#042A30] text-[#E2C578] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#042A30]">
                    Wedding Enquiry Received
                  </h3>
                  <p className="text-sm text-[#4F5D5F] max-w-md mx-auto">
                    Thank you! Our events team at Hotel Jay Palace will contact you shortly to
                    discuss dates, layout options, and a personalised quote.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-[#042A30] text-[#E2C578] text-xs uppercase tracking-[0.2em] rounded-sm cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWeddingFormSubmit} className="space-y-4">
                  <h3 className="font-serif text-3xl text-[#042A30]">Wedding / Event Enquiry</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                        Event Type *
                      </label>
                      <select
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full px-3.5 py-3 bg-[#FAF6EF] border border-[#042A30]/15 rounded-sm text-base sm:text-sm outline-none"
                      >
                        <option>Wedding Ceremony / Reception</option>
                        <option>Engagement / Ring Ceremony</option>
                        <option>Pre-Wedding (Haldi / Mehendi / Sangeet)</option>
                        <option>Birthday / Anniversary Celebration</option>
                        <option>Family Gathering / Banquet</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                        Preferred Venue
                      </label>
                      <select
                        value={venuePref}
                        onChange={(e) => setVenuePref(e.target.value)}
                        className="w-full px-3.5 py-3 bg-[#FAF6EF] border border-[#042A30]/15 rounded-sm text-base sm:text-sm outline-none"
                      >
                        <option>Open-Air Garden Lawn</option>
                        <option>Air-Conditioned Indoor Hall</option>
                        <option>Illuminated Rooftop Terrace</option>
                        <option>Complete Property / Multiple Venues</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3 py-3 bg-[#FAF6EF] border border-[#042A30]/15 rounded-sm text-base sm:text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                        Approx. Guests
                      </label>
                      <input
                        type="number"
                        min={10}
                        max={2000}
                        placeholder="e.g. 200"
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="w-full px-3 py-3 bg-[#FAF6EF] border border-[#042A30]/15 rounded-sm text-base sm:text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-3.5 py-3 bg-[#FAF6EF] border border-[#042A30]/15 rounded-sm text-base sm:text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-3.5 py-3 bg-[#FAF6EF] border border-[#042A30]/15 rounded-sm text-base sm:text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-3 bg-[#FAF6EF] border border-[#042A30]/15 rounded-sm text-base sm:text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                      Catering, Decor &amp; Room Requirements *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your catering preferences, room requirements, or site-visit timing..."
                      className="w-full px-3.5 py-3 bg-[#FAF6EF] border border-[#042A30]/15 rounded-sm text-base sm:text-sm outline-none resize-none"
                    />
                  </div>

                  {error && <p className="text-xs text-red-600">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold-shimmer w-full py-4 bg-[#042A30] hover:bg-[#0A3E47] disabled:opacity-60 text-[#E2C578] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Submitting Enquiry...' : 'Submit Wedding Enquiry'}</span>
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
