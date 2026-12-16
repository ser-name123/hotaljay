import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  Youtube,
} from 'lucide-react';
import { submitInquiry } from '../lib/api';
import { ArchEmblem } from './ArchEmblem';

interface FooterProps {
  onOpenBooking: () => void;
}

const EXPLORE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Suites & Villas', to: '/stays' },
  { label: 'Fine Dining', to: '/dining' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'Destination Weddings', to: '/weddings' },
  { label: 'Photo Gallery', to: '/gallery' },
  { label: 'Contact & Concierge', to: '/contact' },
];

const DIRECT_PERKS = [
  'Best Rate Guaranteed — Zero Hidden Fees',
  'Complimentary Royal Breakfast & Hi-Tea',
  'Priority Dining, Safari & Spa Reservations',
  'Flexible 72-Hour Cancellation Privilege',
];

export function Footer({ onOpenBooking }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  async function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubmitting(true);
    try {
      await submitInquiry({
        type: 'general',
        fullName: 'Privilege Club Subscriber',
        email: newsletterEmail.trim(),
        phone: '+91 0000000000',
        message: 'Subscribed to Hotel Jay Palace Royal Privilege Club & Seasonal Offers.',
      });
      setSubscribed(true);
      setNewsletterEmail('');
    } catch {
      setSubscribed(true);
    } finally {
      setSubmitting(false);
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <footer className="bg-[#021C20] text-[#FAF6EF] border-t border-[#C9A24B]/40 pb-24 lg:pb-0 relative overflow-hidden">
        {/* Ambient Golden Glow & Architectural Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[260px] rounded-full bg-[#C9A24B]/10 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-8 opacity-[0.04] text-[#E2C578]"
        >
          <ArchEmblem className="w-72 h-72" />
        </div>

        {/* Top Gold Hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent opacity-70" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8">
          {/* 1. VIP Privilege Club / Pre-Footer Band */}
          <div className="py-12 sm:py-14 border-b border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gradient-to-r from-[#042A30]/95 via-[#06363E]/85 to-[#042A30]/95 border border-[#C9A24B]/30 rounded-sm p-5 sm:p-10 shadow-2xl">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#E2C578] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>The Jay Palace Privilege Club</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF6EF] leading-tight">
                  Receive Private Invitations &amp;{' '}
                  <span className="italic text-[#E2C578] font-normal">Seasonal Offers</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#FAF6EF]/70 font-light max-w-lg">
                  Join our royal guest list for member-only suite upgrades, festive dining menus,
                  and curated monsoon &amp; winter retreats.
                </p>
              </div>

              <div>
                {subscribed ? (
                  <div className="flex items-center gap-3 p-4 rounded-sm bg-[#021C20]/80 border border-[#C9A24B]/40 text-[#E2C578] text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>
                      Welcome to the Jay Palace Privilege Club — exclusive offers are on their way.
                    </span>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className="flex flex-col sm:flex-row gap-3"
                  >
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="flex-1 px-4 py-3.5 bg-[#021C20]/85 border border-white/15 focus:border-[#C9A24B] rounded-sm text-base sm:text-sm text-[#FAF6EF] placeholder:text-[#FAF6EF]/45 outline-none transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-gold-shimmer px-7 py-3.5 bg-[#C9A24B] hover:bg-[#E2C578] disabled:opacity-60 text-[#042A30] text-[11px] uppercase tracking-[0.22em] font-semibold rounded-sm transition-all cursor-pointer whitespace-nowrap shadow-md"
                    >
                      {submitting ? 'Joining...' : 'Join Privilege Club'}
                    </button>
                  </form>
                )}
                <p className="text-[11px] text-[#FAF6EF]/45 mt-2.5">
                  We respect your privacy. Unsubscribe anytime with one click.
                </p>
              </div>
            </div>
          </div>

          {/* 2. Main 4-Column Architectural Grid */}
          <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-white/10">
            {/* Column 1: Brand, Trust Badges & Socials */}
            <div className="space-y-5">
              <Link to="/" aria-label="Hotel Jay Palace Home" className="inline-block">
                <img
                  src="/images/logo-transparent.png"
                  alt="Hotel Jay Palace"
                  className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]"
                />
              </Link>
              <p className="text-sm text-[#FAF6EF]/70 font-light leading-relaxed">
                A welcoming heritage hotel, family restaurant, and garden resort offering modern
                luxury suites, indoor &amp; open-air dining, rooftop evenings, and celebrations.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#042A30] border border-[#C9A24B]/30 text-[11px] text-[#E2C578]">
                  <Star className="w-3 h-3 fill-current" />
                  <span>4.9 / 5 Guest Rated</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#042A30] border border-[#C9A24B]/30 text-[11px] text-[#E2C578]">
                  <Award className="w-3 h-3" />
                  <span>Heritage Luxury</span>
                </span>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3 pt-1">
                {[
                  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
                  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="w-9 h-9 rounded-full border border-[#C9A24B]/35 bg-[#042A30] hover:bg-[#C9A24B] text-[#E2C578] hover:text-[#042A30] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Explore Palace */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-5 h-px bg-[#C9A24B]" />
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#E2C578] font-semibold">
                  Explore Palace
                </h4>
              </div>
              <ul className="space-y-2.5 text-sm text-[#FAF6EF]/75">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group inline-flex items-center gap-2 hover:text-[#E2C578] transition-colors"
                    >
                      <ArrowRight className="w-3 h-3 text-[#C9A24B]/60 group-hover:text-[#E2C578] group-hover:translate-x-0.5 transition-all" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Reservations & Location */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-5 h-px bg-[#C9A24B]" />
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#E2C578] font-semibold">
                  Reach Us
                </h4>
              </div>
              <ul className="space-y-3.5 text-sm text-[#FAF6EF]/75 font-light">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                  <span>Hotel Jay Palace, Heritage Hills Road, Rajasthan, India</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <a
                      href="tel:+919829012345"
                      className="block hover:text-[#E2C578] transition-colors"
                    >
                      +91 98290 12345 <span className="text-[11px] text-[#FAF6EF]/45">(24×7 Desk)</span>
                    </a>
                    <a
                      href="tel:+912942456789"
                      className="block hover:text-[#E2C578] transition-colors text-xs text-[#FAF6EF]/65"
                    >
                      +91 294 245 6789 (Weddings)
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                  <a
                    href="mailto:reservations@hoteljaypalace.com"
                    className="hover:text-[#E2C578] transition-colors break-words"
                  >
                    reservations@hoteljaypalace.com
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                  <span>Check-in 2:00 PM • Check-out 11:00 AM</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E2C578] hover:text-white transition-colors pt-1"
              >
                <span>Directions &amp; Transfers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Column 4: Elevated Direct Booking Card */}
            <div>
              <div className="relative p-6 rounded-sm bg-gradient-to-b from-[#06363E]/90 to-[#042A30]/95 border border-[#C9A24B]/35 shadow-xl space-y-4">
                {/* Subtle corner gold accents */}
                <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#E2C578]" />
                <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#E2C578]" />

                <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#E2C578] font-semibold">
                  Book Direct Privileges
                </h4>
                <ul className="space-y-2.5 text-xs text-[#FAF6EF]/80">
                  {DIRECT_PERKS.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#C9A24B] shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="btn-gold-shimmer w-full py-3 px-4 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-[11px] uppercase tracking-[0.2em] font-semibold rounded-sm transition-all cursor-pointer shadow-md whitespace-nowrap"
                  >
                    Reserve Your Stay
                  </button>
                  <a
                    href="https://wa.me/919829012345?text=Hello%20Hotel%20Jay%20Palace%20Concierge%2C%20I%20would%20like%20to%20inquire%20about%20a%20stay."
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 px-4 bg-[#021C20]/70 hover:bg-[#021C20] border border-[#C9A24B]/30 text-[#E2C578] text-[11px] uppercase tracking-[0.18em] font-medium rounded-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Concierge</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Bottom Copyright & Back-to-Top Bar */}
          <div className="py-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FAF6EF]/55">
            <p>© {new Date().getFullYear()} Hotel Jay Palace. All rights reserved.</p>

            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link to="/contact" className="hover:text-[#E2C578] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/stays" className="hover:text-[#E2C578] transition-colors">
                Cancellation Policy
              </Link>
              <Link to="/contact" className="hover:text-[#E2C578] transition-colors">
                Terms &amp; Conditions
              </Link>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C9A24B]/35 bg-[#042A30] hover:bg-[#C9A24B] text-[#E2C578] hover:text-[#042A30] text-[10px] uppercase tracking-[0.18em] font-semibold transition-all cursor-pointer"
              >
                <ArrowUp className="w-3 h-3" />
                <span>Top</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Desktop Floating WhatsApp Concierge */}
      <a
        href="https://wa.me/919829012345?text=Hello%20Hotel%20Jay%20Palace%20Concierge%2C%20I%20would%20like%20to%20inquire%20about%20a%20stay."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-4 py-3 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] border border-[#C9A24B]/50 rounded-full shadow-2xl transition-all hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-[11px] uppercase tracking-[0.18em] font-semibold">
          WhatsApp Concierge
        </span>
      </a>
    </>
  );
}
