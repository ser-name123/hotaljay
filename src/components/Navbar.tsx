import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { HOTEL_INFO } from '../lib/hotelInfo';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Rooms', to: '/stays' },
  { label: 'Resort', to: '/experiences' },
  { label: 'Restaurant', to: '/dining' },
  { label: 'Weddings', to: '/weddings' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#042A30]/95 backdrop-blur-md shadow-[0_10px_40px_rgba(2,28,32,0.35)] py-2.5 border-b border-[#C9A24B]/20'
          : 'bg-gradient-to-b from-[#021C20]/85 via-[#021C20]/45 to-transparent py-4'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo — Exact Original Transparent PNG */}
        <Link
          to="/"
          aria-label="Hotel Jay Palace Home"
          className="flex items-center group shrink-0 transition-transform duration-300 hover:scale-[1.03]"
        >
          <img
            src="/images/logo-transparent.png"
            alt="Hotel Jay Palace"
            className={`w-auto object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] transition-all duration-300 ${
              scrolled ? 'h-12 sm:h-14' : 'h-14 sm:h-[72px]'
            }`}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[11px] uppercase tracking-[0.2em] transition-colors font-medium ${
                  isActive
                    ? 'text-[#E2C578] after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[1.5px] after:bg-[#C9A24B]'
                    : 'text-[#FAF6EF]/90 hover:text-[#E2C578]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4 xl:gap-5">
          <a
            href={HOTEL_INFO.phoneHref}
            className="hidden xl:flex items-center gap-2 text-xs tracking-wider text-[#E2C578]/95 hover:text-[#E2C578] transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{HOTEL_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn-gold-shimmer px-5 xl:px-6 py-2.5 bg-[#C9A24B] hover:bg-[#DFC075] text-[#042A30] text-[11px] uppercase tracking-[0.2em] font-semibold rounded-sm transition-all duration-300 shadow-md hover:shadow-[#C9A24B]/30 cursor-pointer whitespace-nowrap"
          >
            Enquire Now
          </button>
        </div>

        {/* Mobile Quick Call + Menu */}
        <div className="lg:hidden flex items-center gap-2">
          <a
            href={HOTEL_INFO.phoneHref}
            aria-label="Call Hotel Jay Palace"
            className="w-10 h-10 rounded-full bg-[#021C20]/70 border border-[#C9A24B]/40 text-[#E2C578] flex items-center justify-center active:scale-95 transition-transform"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="w-10 h-10 rounded-full bg-[#021C20]/70 border border-white/15 text-[#FAF6EF] flex items-center justify-center active:scale-95 transition-transform"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#042A30] border-t border-[#C9A24B]/20 px-6 py-6 space-y-5 shadow-2xl">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.24em] py-1.5 border-b border-white/5 ${
                    isActive
                      ? 'text-[#E2C578] font-semibold'
                      : 'text-[#FAF6EF]/90 hover:text-[#E2C578]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-3">
            <a
              href={HOTEL_INFO.phoneHref}
              className="flex items-center justify-center gap-2 text-xs text-[#E2C578] py-2.5 border border-[#C9A24B]/30 rounded-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{HOTEL_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 bg-[#C9A24B] text-[#042A30] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm"
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
