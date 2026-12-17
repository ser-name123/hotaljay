import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BedDouble,
  CalendarCheck2,
  Compass,
  Crown,
  Grid2x2,
  Home,
  Images,
  Info,
  MessageCircle,
  Phone,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { HOTEL_INFO, getWhatsAppUrl } from '../lib/hotelInfo';

interface MobileBottomNavProps {
  onOpenBooking: () => void;
}

const MORE_ITEMS = [
  { label: 'About Us', sub: 'Our Story & Location', to: '/about', icon: Info },
  { label: 'Resort', sub: 'Open Lawns & Facilities', to: '/experiences', icon: Compass },
  { label: 'Weddings', sub: 'Events & Celebrations', to: '/weddings', icon: Crown },
  { label: 'Gallery', sub: 'Photos & Palace Films', to: '/gallery', icon: Images },
  { label: 'Contact', sub: 'Map, Call & Enquiry', to: '/contact', icon: Phone },
];

export function MobileBottomNav({ onOpenBooking }: MobileBottomNavProps) {
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <>
      {/* Native App-Style Bottom Sheet for "More" */}
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-50 bg-[#021C20]/75 backdrop-blur-sm flex items-end"
            onClick={() => setMoreOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-[#042A30] text-[#FAF6EF] rounded-t-3xl border-t border-[#C9A24B]/40 px-5 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-2xl"
            >
              {/* Drag Handle */}
              <div className="w-10 h-1 bg-[#C9A24B]/50 rounded-full mx-auto mb-4" />

              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#E2C578]">
                    Hotel Jay Palace
                  </p>
                  <h3 className="font-serif text-2xl text-[#FAF6EF]">Explore More</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#FAF6EF]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {MORE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMoreOpen(false)}
                      className="p-4 rounded-xl bg-[#021C20]/80 border border-[#C9A24B]/20 active:scale-[0.98] transition-transform flex flex-col gap-2"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#042A30] border border-[#C9A24B]/30 text-[#E2C578] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-serif text-lg text-[#FAF6EF] leading-tight">
                          {item.label}
                        </div>
                        <div className="text-[11px] text-[#FAF6EF]/60">{item.sub}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Quick Concierge Actions */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="py-3 rounded-xl bg-white/8 border border-white/10 text-xs uppercase tracking-[0.16em] text-[#FAF6EF] flex items-center justify-center gap-2 font-medium"
                >
                  <Phone className="w-4 h-4 text-[#E2C578]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    'Hello Hotel Jay Palace (Reengus, Near Khatu Shyam Ji), I would like to enquire about rooms or dining.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 rounded-xl bg-[#C9A24B] text-[#042A30] text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Native Bottom Tab Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#042A30]/96 backdrop-blur-xl border-t border-[#C9A24B]/30 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_35px_rgba(2,28,32,0.45)]"
      >
        <div className="grid grid-cols-5 items-center h-[68px] px-1.5">
          {/* Home */}
          <NavLink
            to="/"
            end
            onClick={() => setMoreOpen(false)}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 h-full transition-colors ${
                isActive ? 'text-[#E2C578]' : 'text-[#FAF6EF]/70'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    className="absolute top-0 w-8 h-[2.5px] rounded-full bg-[#E2C578]"
                  />
                )}
                <Home className={`w-5 h-5 ${isActive ? 'scale-105' : ''}`} />
                <span className="text-[10px] tracking-wide font-medium">Home</span>
              </>
            )}
          </NavLink>

          {/* Stays */}
          <NavLink
            to="/stays"
            onClick={() => setMoreOpen(false)}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 h-full transition-colors ${
                isActive ? 'text-[#E2C578]' : 'text-[#FAF6EF]/70'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    className="absolute top-0 w-8 h-[2.5px] rounded-full bg-[#E2C578]"
                  />
                )}
                <BedDouble className={`w-5 h-5 ${isActive ? 'scale-105' : ''}`} />
                <span className="text-[10px] tracking-wide font-medium">Stays</span>
              </>
            )}
          </NavLink>

          {/* Center Elevated Book Button */}
          <div className="flex flex-col items-center justify-center -mt-5">
            <button
              type="button"
              onClick={() => {
                setMoreOpen(false);
                onOpenBooking();
              }}
              className="btn-gold-shimmer w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E2C578] via-[#C9A24B] to-[#A9802B] text-[#042A30] shadow-[0_8px_24px_rgba(201,162,75,0.45)] border-2 border-[#042A30] flex flex-col items-center justify-center active:scale-95 transition-transform cursor-pointer"
              aria-label="Reserve Stay"
            >
              <CalendarCheck2 className="w-5 h-5" />
              <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5">Book</span>
            </button>
          </div>

          {/* Dining */}
          <NavLink
            to="/dining"
            onClick={() => setMoreOpen(false)}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 h-full transition-colors ${
                isActive ? 'text-[#E2C578]' : 'text-[#FAF6EF]/70'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    className="absolute top-0 w-8 h-[2.5px] rounded-full bg-[#E2C578]"
                  />
                )}
                <UtensilsCrossed className={`w-5 h-5 ${isActive ? 'scale-105' : ''}`} />
                <span className="text-[10px] tracking-wide font-medium">Dining</span>
              </>
            )}
          </NavLink>

          {/* More Sheet Trigger */}
          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            className={`relative flex flex-col items-center justify-center gap-1 h-full transition-colors cursor-pointer ${
              moreOpen ? 'text-[#E2C578]' : 'text-[#FAF6EF]/70'
            }`}
          >
            <Grid2x2 className="w-5 h-5" />
            <span className="text-[10px] tracking-wide font-medium">More</span>
          </button>
        </div>
      </nav>
    </>
  );
}
