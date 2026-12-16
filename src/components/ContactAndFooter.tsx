import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { submitInquiry } from '../lib/api';

interface ContactAndFooterProps {
  onOpenBooking: () => void;
}

export function ContactAndFooter({ onOpenBooking }: ContactAndFooterProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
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
        type: 'general',
        fullName,
        email,
        phone,
        message,
      });
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Contact & Concierge Section */}
      <section id="contact" className="py-24 sm:py-32 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Concierge Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Reservations &amp; Concierge</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30] leading-tight">
                Begin Your{' '}
                <span className="italic text-[#9A7524] font-normal">Royal Sojourn</span>
              </h2>
              <p className="text-[#4F5D5F] font-light text-[15px] leading-relaxed">
                Our dedicated palace concierge is available around the clock to assist with
                chauffeur transfers, bespoke dining requests, safari bookings, and wedding tours.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-sm bg-[#042A30] text-[#E2C578] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-[#9A7524] font-semibold">
                      Address
                    </div>
                    <p className="text-sm text-[#042A30] mt-0.5">
                      Hotel Jay Palace, Heritage Hills Road, Rajasthan, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-sm bg-[#042A30] text-[#E2C578] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-[#9A7524] font-semibold">
                      Direct Reservations
                    </div>
                    <p className="text-sm text-[#042A30] mt-0.5">+91 98290 12345 / +91 294 245 6789</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-sm bg-[#042A30] text-[#E2C578] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-[#9A7524] font-semibold">
                      Concierge Desk
                    </div>
                    <p className="text-sm text-[#042A30] mt-0.5">
                      reservations@hoteljaypalace.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7 bg-white border border-[#042A30]/12 rounded-sm shadow-lg p-7 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#042A30] mx-auto" />
                  <h3 className="font-serif text-3xl text-[#042A30]">
                    Thank You for Reaching Out
                  </h3>
                  <p className="text-sm text-[#4F5D5F] max-w-md mx-auto">
                    Your message has been logged with our palace concierge. We will respond within
                    2 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-6 py-2.5 bg-[#042A30] text-[#E2C578] text-xs uppercase tracking-[0.2em] rounded-sm cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-serif text-3xl text-[#042A30]">Write to Our Concierge</h3>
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
                        placeholder="e.g. Aarav Mehta"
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
                  <div>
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
                      How May We Assist You? *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your preferred travel dates, dining request, or event details..."
                      className="w-full px-4 py-3 bg-[#FAF6EF] border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-sm outline-none resize-none"
                    />
                  </div>
                  {error && <p className="text-xs text-red-600">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-8 py-3.5 bg-[#042A30] hover:bg-[#0A3E47] disabled:opacity-60 text-[#E2C578] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Sending...' : 'Send Concierge Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Deep Teal Footer */}
      <footer className="bg-[#042A30] text-[#FAF6EF] border-t border-[#C9A24B]/30">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <div className="inline-block rounded-md border border-[#C9A24B]/40 bg-[#042A30] p-2">
                <img
                  src="/images/logo.jpg"
                  alt="Hotel Jay Palace"
                  className="h-20 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-[#FAF6EF]/70 font-light max-w-sm leading-relaxed">
                A royal heritage sanctuary for luxury stays, fine Rajasthani &amp; global dining,
                wilderness retreats, and grand destination weddings.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#E2C578] font-semibold">
                Explore
              </h4>
              <ul className="space-y-2.5 text-sm text-[#FAF6EF]/75">
                <li><a href="#stays" className="hover:text-[#E2C578] transition-colors">Suites &amp; Villas</a></li>
                <li><a href="#dining" className="hover:text-[#E2C578] transition-colors">Fine Dining</a></li>
                <li><a href="#experiences" className="hover:text-[#E2C578] transition-colors">Curated Experiences</a></li>
                <li><a href="#weddings" className="hover:text-[#E2C578] transition-colors">Destination Weddings</a></li>
                <li><a href="#gallery" className="hover:text-[#E2C578] transition-colors">Photo Gallery</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#E2C578] font-semibold">
                Direct Booking Benefits
              </h4>
              <p className="text-sm text-[#FAF6EF]/70 font-light">
                Enjoy best-rate guarantee, complimentary royal breakfast, early check-in subject to
                availability, and priority dining reservations.
              </p>
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-[11px] uppercase tracking-[0.22em] font-semibold rounded-sm transition-all cursor-pointer"
              >
                Reserve Your Stay
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6EF]/55">
            <p>© {new Date().getFullYear()} Hotel Jay Palace. All rights reserved.</p>
            <p>Hotel • Restaurant • Resort — Powered by Vercel Serverless &amp; Supabase</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Pill */}
      <a
        href="https://wa.me/919829012345?text=Hello%20Hotel%20Jay%20Palace%20Concierge%2C%20I%20would%20like%20to%20inquire%20about%20a%20stay."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] border border-[#C9A24B]/50 rounded-full shadow-2xl transition-all hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] font-semibold">
          WhatsApp Concierge
        </span>
      </a>
    </>
  );
}
