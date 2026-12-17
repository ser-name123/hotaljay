import { useState, type FormEvent } from 'react';
import {
  Car,
  CheckCircle2,
  Clock,
  Crown,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Train,
  UtensilsCrossed,
} from 'lucide-react';
import type { InquiryType } from '../types';
import { submitInquiry } from '../lib/api';
import { HOTEL_INFO, getWhatsAppUrl } from '../lib/hotelInfo';
import { usePageSeo } from '../lib/seo';
import { PageHero } from '../components/PageHero';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

const QUICK_DESKS = [
  {
    icon: Phone,
    eyebrow: '24×7 Open',
    title: 'Room Enquiries',
    value: HOTEL_INFO.phoneDisplay,
    sub: 'Direct availability & tariff assistance',
    href: HOTEL_INFO.phoneHref,
  },
  {
    icon: Crown,
    eyebrow: 'Celebrations Desk',
    title: 'Weddings & Events',
    value: HOTEL_INFO.phoneDisplay,
    sub: 'Venue visits, dates & event quotes',
    href: HOTEL_INFO.phoneHref,
  },
  {
    icon: UtensilsCrossed,
    eyebrow: 'Family Restaurant',
    title: 'Dining Enquiries',
    value: 'Indoor & Garden Lawn',
    sub: 'Table enquiries & group family meals',
    href: getWhatsAppUrl(
      'Hello Hotel Jay Palace (Reengus), I would like to enquire about dining and table availability.'
    ),
    external: true,
  },
  {
    icon: MessageCircle,
    eyebrow: 'Fastest Response',
    title: 'WhatsApp Enquiry',
    value: 'Chat Instantly →',
    sub: 'Room, dining, wedding & location pin',
    href: getWhatsAppUrl(
      'Hello Hotel Jay Palace (Reengus, Near Khatu Shyam Ji), I would like assistance.'
    ),
    external: true,
  },
];

const TOPIC_OPTIONS: { label: string; type: InquiryType; topic: string }[] = [
  { label: 'Room Stay', type: 'general', topic: 'Room Availability Enquiry' },
  { label: 'Wedding / Event', type: 'wedding', topic: 'Wedding & Event Enquiry' },
  { label: 'Dining Table', type: 'dining', topic: 'Restaurant & Dining Enquiry' },
  { label: 'Property Visit', type: 'experience', topic: 'Property & Lawn Site Visit' },
];

const REACH_INFO = [
  {
    icon: Car,
    title: 'On N.H.-52 Highway (Reengus)',
    detail:
      'Located directly on N.H.-52, opposite Bawdi ka Balaji in Reengus, with easy highway access and spacious on-site parking.',
  },
  {
    icon: MapPin,
    title: 'Near Khatu Shyam Ji Temple',
    detail:
      'A convenient stay and family dining stop for devotees travelling to and from Khatu Shyam Ji Temple in Sikar district.',
  },
  {
    icon: Train,
    title: 'Via Reengus Railway Junction',
    detail:
      'Reengus Junction connects Sikar, Jaipur, Delhi and major routes across Rajasthan — reach Hotel Jay Palace conveniently via N.H.-52.',
  },
];

export function ContactPage() {
  usePageSeo({
    title: 'Contact & Location — Hotel Jay Palace, N.H.-52, Reengus Near Khatu Shyam Ji',
    description:
      'Contact Hotel Jay Palace at +91 83024 45555. Address: N.H.-52, Opp. Bawdi ka Balaji, Reengus, Near Khatu Shyam Ji, Sikar, Rajasthan. 24x7 Open. Get Google Maps directions.',
    path: '/contact',
  });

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
        email: email || 'guest-enquiry@hoteljaypalace.com',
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
        eyebrow="Contact & Location • Reengus"
        title="Connect With"
        highlight="Hotel Jay Palace"
        subtitle="N.H.-52, Opp. Bawdi ka Balaji, Reengus, Near Khatu Shyam Ji, Sikar, Rajasthan • Call or WhatsApp +91 83024 45555 (24×7 Open)."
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

      {/* 3. Main Enquiry Form + Palace Direct Card */}
      <section className="py-20 sm:py-24 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: Verified Palace Address & Map Button Card */}
            <Reveal direction="right" className="lg:col-span-5 flex flex-col">
              <div className="flex-1 bg-[#042A30] text-[#FAF6EF] rounded-sm border border-[#C9A24B]/35 overflow-hidden shadow-2xl flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src="/images/hero-palace.jpg"
                    alt="Hotel Jay Palace N.H.-52 Reengus Near Khatu Shyam Ji"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#042A30] via-[#042A30]/35 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#E2C578]">
                      Hotel • Resort • Restaurant • Events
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
                          Verified Address
                        </div>
                        <p className="text-[#FAF6EF]/90 mt-0.5 font-light leading-relaxed">
                          {HOTEL_INFO.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Phone className="w-4 h-4 text-[#E2C578] shrink-0 mt-1" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#E2C578] font-semibold">
                          Direct Phone &amp; WhatsApp
                        </div>
                        <a
                          href={HOTEL_INFO.phoneHref}
                          className="text-[#FAF6EF] hover:text-[#E2C578] mt-0.5 font-medium inline-block"
                        >
                          {HOTEL_INFO.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Clock className="w-4 h-4 text-[#E2C578] shrink-0 mt-1" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#E2C578] font-semibold">
                          Availability
                        </div>
                        <p className="text-[#FAF6EF]/85 mt-0.5 font-light">
                          {HOTEL_INFO.availability} (Reception &amp; Guest Assistance)
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={HOTEL_INFO.mapsQueryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold-shimmer w-full py-3.5 px-4 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-[11px] uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-all"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Get Directions on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={getWhatsAppUrl(
                        'Hello Hotel Jay Palace (Reengus, Near Khatu Shyam Ji), please share your exact location pin and details.'
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3 px-4 bg-[#021C20]/80 hover:bg-[#021C20] text-[#E2C578] border border-[#C9A24B]/40 text-[11px] uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Request Pin on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Upgraded Enquiry Form */}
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
                    Thank You for Your Enquiry
                  </h3>
                  <p className="text-sm text-[#4F5D5F] max-w-md mx-auto leading-relaxed">
                    Your <strong>{selectedTopic.label}</strong> enquiry has been received by Hotel
                    Jay Palace. Our team will reach out to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-7 py-3 bg-[#042A30] text-[#E2C578] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.26em] text-[#9A7524] font-semibold">
                      Direct Enquiry
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#042A30] mt-1">
                      Send Us a Message
                    </h3>
                  </div>

                  {/* Topic Selector Pills */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-2">
                      Enquiry Type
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
                        className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-base sm:text-sm outline-none"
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
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-base sm:text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-base sm:text-sm outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3 sm:px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-base sm:text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                        Guests
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={2000}
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        placeholder="e.g. 4"
                        className="w-full px-3 sm:px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-base sm:text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                      Message / Requirements *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your dates, room requirement, dining enquiry, or wedding details..."
                      className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-base sm:text-sm outline-none resize-none"
                    />
                  </div>

                  {error && <p className="text-xs text-red-600">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold-shimmer w-full sm:w-auto px-9 py-4 bg-[#042A30] hover:bg-[#0A3E47] disabled:opacity-60 text-[#E2C578] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Sending...' : 'Submit Enquiry'}</span>
                  </button>
                </form>
              )}
            </Reveal>
          </div>

          {/* 4. Embedded Google Map + How to Reach Us */}
          <div className="space-y-12 pt-10 border-t border-[#042A30]/12">
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-2">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Map &amp; Landmark Directions</span>
                <span className="w-8 h-px bg-[#C9A24B]" />
              </div>
              <h3 className="font-serif text-4xl text-[#042A30]">
                Reaching Hotel Jay Palace,{' '}
                <span className="italic text-[#9A7524] font-normal">Reengus</span>
              </h3>
              <p className="text-sm text-[#5A6668] font-light mt-2">{HOTEL_INFO.address}</p>
            </div>

            <div className="rounded-sm overflow-hidden border border-[#042A30]/15 shadow-xl bg-white h-[360px] sm:h-[420px]">
              <iframe
                title="Hotel Jay Palace Google Map — N.H.-52, Reengus, Near Khatu Shyam Ji"
                src={HOTEL_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REACH_INFO.map((item, idx) => {
                const Icon = item.icon;
                const isTempleCard = idx === 1;
                return (
                  <StaggerItem key={item.title}>
                    <div className="h-full bg-white border border-[#042A30]/10 hover:border-[#C9A24B]/60 rounded-sm overflow-hidden text-center transition-all hover:-translate-y-1 shadow-sm hover:shadow-md flex flex-col">
                      {isTempleCard && (
                        <div className="h-36 overflow-hidden border-b border-[#C9A24B]/25">
                          <img
                            src="/images/khatu-shyam-temple.jpg"
                            alt="Shree Khatu Shyam Ji Temple"
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-7 space-y-3 flex-1 flex flex-col justify-center">
                        <div className="w-12 h-12 rounded-sm bg-[#042A30] text-[#E2C578] flex items-center justify-center mx-auto">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h4 className="font-serif text-2xl text-[#042A30]">{item.title}</h4>
                        <p className="text-sm text-[#5A6668] font-light leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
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
