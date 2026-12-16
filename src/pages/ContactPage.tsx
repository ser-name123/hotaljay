import { useState, type FormEvent } from 'react';
import {
  Car,
  CheckCircle2,
  Clock,
  Crown,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Send,
  Train,
  UtensilsCrossed,
} from 'lucide-react';
import type { InquiryType } from '../types';
import { submitInquiry } from '../lib/api';
import { PageHero } from '../components/PageHero';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

const QUICK_DESKS = [
  {
    icon: Phone,
    eyebrow: '24×7 Front Desk',
    title: 'Room Reservations',
    value: '+91 98290 12345',
    sub: 'Direct rates & instant confirmations',
    href: 'tel:+919829012345',
  },
  {
    icon: Crown,
    eyebrow: 'Celebrations Desk',
    title: 'Weddings & Events',
    value: '+91 294 245 6789',
    sub: 'Lawn recce, dates & banquet quotes',
    href: 'tel:+912942456789',
  },
  {
    icon: UtensilsCrossed,
    eyebrow: 'Restaurant & Lawns',
    title: 'Dining Reservations',
    value: '7:30 AM – 11:30 PM',
    sub: 'AC hall, garden lawn & rooftop tables',
    href: 'tel:+919829012345',
  },
  {
    icon: MessageCircle,
    eyebrow: 'Fastest Response',
    title: 'WhatsApp Concierge',
    value: 'Chat Instantly →',
    sub: 'Quick quotes, photos & location pin',
    href: 'https://wa.me/919829012345?text=Hello%20Hotel%20Jay%20Palace%20Concierge%2C%20I%20would%20like%20assistance.',
    external: true,
  },
];

const TOPIC_OPTIONS: { label: string; type: InquiryType; topic: string }[] = [
  { label: 'Room Stay', type: 'general', topic: 'Room Reservation Inquiry' },
  { label: 'Wedding / Event', type: 'wedding', topic: 'Wedding & Celebration Inquiry' },
  { label: 'Dining Table', type: 'dining', topic: 'Dining & Lawn Table Inquiry' },
  { label: 'Property Tour', type: 'experience', topic: 'Private Palace & Lawn Tour' },
];

const REACH_INFO = [
  {
    icon: Car,
    title: 'By Road & Highway',
    detail:
      'Smooth highway access with generous, well-lit complimentary on-site parking right in front of Hotel Jay Palace.',
  },
  {
    icon: Train,
    title: 'By Rail',
    detail:
      'Conveniently connected to the nearest railway junction — our front desk can arrange reliable station pickup on request.',
  },
  {
    icon: Plane,
    title: 'By Air',
    detail:
      'Comfortable chauffeur-driven airport transfers available on prior reservation for families and wedding guests.',
  },
];

export function ContactPage() {
  const [selectedTopic, setSelectedTopic] = useState(TOPIC_OPTIONS[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await submitInquiry({
        type: selectedTopic.type,
        fullName,
        email,
        phone,
        preferredDate: preferredDate || undefined,
        guestCount: guestCount ? Number(guestCount) : undefined,
        venueOrExperience: selectedTopic.topic,
        message,
      });
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setPreferredDate('');
      setGuestCount('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* 1. Grand Daytime Entrance PageHero */}
      <PageHero
        eyebrow="Concierge & Location"
        title="Connect With"
        highlight="Hotel Jay Palace"
        subtitle="Our 24×7 front desk, dining, and celebration specialists are at your service for room bookings, family dinners, and private palace tours."
        imageUrl="/images/palace-day.jpg"
        breadcrumb="Contact"
      />

      {/* 2. Four Quick-Contact Department Cards */}
      <section className="py-12 bg-[#042A30] border-b border-[#C9A24B]/30">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {QUICK_DESKS.map((desk) => {
              const Icon = desk.icon;
              return (
                <StaggerItem key={desk.title}>
                  <a
                    href={desk.href}
                    target={desk.external ? '_blank' : undefined}
                    rel={desk.external ? 'noreferrer' : undefined}
                    className="group h-full p-6 bg-[#021C20]/80 hover:bg-[#06363E] border border-[#C9A24B]/25 hover:border-[#E2C578] rounded-sm transition-all flex flex-col justify-between shadow-md"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#E2C578]">
                        {desk.eyebrow}
                      </span>
                      <div className="w-9 h-9 rounded-sm bg-[#042A30] border border-[#C9A24B]/35 text-[#E2C578] flex items-center justify-center group-hover:bg-[#C9A24B] group-hover:text-[#042A30] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-[#FAF6EF]">{desk.title}</h3>
                      <p className="text-sm font-semibold text-[#E2C578] mt-1">{desk.value}</p>
                      <p className="text-xs text-[#FAF6EF]/60 font-light mt-1">{desk.sub}</p>
                    </div>
                  </a>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. Main Concierge Form + Palace Direct Card */}
      <section className="py-20 sm:py-28 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: Elevated Palace Info Card */}
            <Reveal direction="right" className="lg:col-span-5 flex flex-col">
              <div className="flex-1 bg-[#042A30] text-[#FAF6EF] rounded-sm border border-[#C9A24B]/35 overflow-hidden shadow-2xl flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src="/images/hero-palace.jpg"
                    alt="Hotel Jay Palace Illuminated Exterior"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#042A30] via-[#042A30]/35 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#E2C578]">
                      Hotel • Restaurant • Resort
                    </span>
                    <h2 className="font-serif text-3xl text-[#FAF6EF]">Hotel Jay Palace</h2>
                  </div>
                </div>

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-5 text-sm">
                    <div className="flex items-start gap-3.5">
                      <MapPin className="w-4 h-4 text-[#E2C578] shrink-0 mt-1" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#E2C578] font-semibold">
                          Palace Address
                        </div>
                        <p className="text-[#FAF6EF]/85 mt-0.5 font-light">
                          Hotel Jay Palace, Heritage Hills Road, Rajasthan, India
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Phone className="w-4 h-4 text-[#E2C578] shrink-0 mt-1" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#E2C578] font-semibold">
                          Direct Phone Lines
                        </div>
                        <p className="text-[#FAF6EF]/85 mt-0.5 font-light">
                          +91 98290 12345 • +91 294 245 6789
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Mail className="w-4 h-4 text-[#E2C578] shrink-0 mt-1" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#E2C578] font-semibold">
                          Email Concierge
                        </div>
                        <p className="text-[#FAF6EF]/85 mt-0.5 font-light break-all">
                          reservations@hoteljaypalace.com
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Clock className="w-4 h-4 text-[#E2C578] shrink-0 mt-1" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#E2C578] font-semibold">
                          Timings
                        </div>
                        <p className="text-[#FAF6EF]/85 mt-0.5 font-light">
                          Front Desk: 24×7 • Restaurant: 7:30 AM – 11:30 PM
                        </p>
                      </div>
                    </div>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Hotel+Jay+Palace+Rajasthan"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 px-4 bg-[#021C20]/80 hover:bg-[#C9A24B] text-[#E2C578] hover:text-[#042A30] border border-[#C9A24B]/40 text-[11px] uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Open Location in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Right: Upgraded Inquiry Form */}
            <Reveal
              direction="left"
              delay={0.08}
              className="lg:col-span-7 bg-white border border-[#042A30]/12 rounded-sm shadow-xl p-7 sm:p-10"
            >
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#042A30] text-[#E2C578] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#042A30]">
                    Thank You for Reaching Out
                  </h3>
                  <p className="text-sm text-[#4F5D5F] max-w-md mx-auto leading-relaxed">
                    Your <strong>{selectedTopic.label}</strong> inquiry has been logged with our
                    front desk. Our specialist will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-7 py-3 bg-[#042A30] text-[#E2C578] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.26em] text-[#9A7524] font-semibold">
                      Direct Message
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#042A30] mt-1">
                      Write to Our Concierge
                    </h3>
                  </div>

                  {/* Topic Selector Pills */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-2">
                      Inquiry Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TOPIC_OPTIONS.map((opt) => {
                        const active = selectedTopic.label === opt.label;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => setSelectedTopic(opt)}
                            className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] rounded-sm border transition-all cursor-pointer ${
                              active
                                ? 'bg-[#042A30] text-[#E2C578] border-[#042A30] font-semibold'
                                : 'bg-[#FAF6EF] text-[#042A30] border-[#042A30]/15 hover:border-[#C9A24B]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                        Guests
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={1000}
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        placeholder="e.g. 4"
                        className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                      How May We Assist You? *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your travel dates, room preference, dining table time, or celebration details..."
                      className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-sm outline-none resize-none"
                    />
                  </div>

                  {error && <p className="text-xs text-red-600">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold-shimmer w-full sm:w-auto px-9 py-4 bg-[#042A30] hover:bg-[#0A3E47] disabled:opacity-60 text-[#E2C578] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Sending...' : 'Send Concierge Inquiry'}</span>
                  </button>
                </form>
              )}
            </Reveal>
          </div>

          {/* 4. How to Reach Hotel Jay Palace */}
          <div className="pt-14 border-t border-[#042A30]/12">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-2">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Arrivals &amp; Connectivity</span>
                <span className="w-8 h-px bg-[#C9A24B]" />
              </div>
              <h3 className="font-serif text-4xl text-[#042A30]">
                How to Reach{' '}
                <span className="italic text-[#9A7524] font-normal">Hotel Jay Palace</span>
              </h3>
            </div>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REACH_INFO.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.title}>
                    <div className="h-full p-7 bg-white border border-[#042A30]/10 hover:border-[#C9A24B]/60 rounded-sm text-center space-y-3 transition-all hover:-translate-y-1 shadow-sm hover:shadow-md">
                      <div className="w-12 h-12 rounded-sm bg-[#042A30] text-[#E2C578] flex items-center justify-center mx-auto">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-serif text-2xl text-[#042A30]">{item.title}</h4>
                      <p className="text-sm text-[#5A6668] font-light leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>
    </>
  );
}
