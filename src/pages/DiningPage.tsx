import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChefHat,
  Flame,
  Leaf,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { DiningSection } from '../components/DiningSection';
import { LUXURY_EASE, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { HOTEL_INFO, getWhatsAppUrl } from '../lib/hotelInfo';
import { usePageSeo } from '../lib/seo';

interface DiningPageProps {
  onOpenDiningInquiry: (venue: string) => void;
}

const MENU_TABS = [
  'All',
  'Rajasthani Heritage',
  'Tandoor & Starters',
  'Main Course',
  'Desserts & Beverages',
] as const;

interface Dish {
  name: string;
  category: Exclude<(typeof MENU_TABS)[number], 'All'>;
  price: number;
  note: string;
  badge?: string;
}

const MENU_ITEMS: Dish[] = [
  {
    name: 'Jay Palace Maharaja Thali',
    category: 'Rajasthani Heritage',
    price: 650,
    badge: 'Chef’s Signature',
    note: 'Dal Baati Churma, Ker Sangri, Gatte ki Sabzi, Bajra & Missi Roti, Chaas & artisanal chutneys.',
  },
  {
    name: 'Traditional Dal Baati Churma',
    category: 'Rajasthani Heritage',
    price: 420,
    note: 'Baked wheat baatis dipped in pure desi ghee, panchmel dal, and cardamom-nut churma.',
  },
  {
    name: 'Jodhpuri Gatte ki Sabzi & Ker Sangri',
    category: 'Rajasthani Heritage',
    price: 380,
    note: 'Slow-simmered gram-flour dumplings in spiced yogurt gravy paired with desert berries.',
  },
  {
    name: 'Zafrani Paneer Tikka Platter',
    category: 'Tandoor & Starters',
    price: 360,
    badge: 'Most Ordered',
    note: 'Charcoal-grilled cottage cheese marinated in saffron yogurt, bell peppers & mint chutney.',
  },
  {
    name: 'Hara Bhara & Royal Seekh Platter',
    category: 'Tandoor & Starters',
    price: 340,
    note: 'Crisp spinach-pea medallions and spiced vegetable tandoori skewers served sizzling hot.',
  },
  {
    name: 'Crispy Corn & Chilli Mushroom',
    category: 'Tandoor & Starters',
    price: 310,
    note: 'Wok-tossed golden corn kernels and button mushrooms with cracked pepper & spring onion.',
  },
  {
    name: 'Paneer Lababdar & Garlic Naan',
    category: 'Main Course',
    price: 390,
    badge: 'Family Favourite',
    note: 'Velvety tomato-cashew gravy finished with roasted kasuri methi and butter-brushed naan.',
  },
  {
    name: 'Slow-Simmered Dal Jay Palace',
    category: 'Main Course',
    price: 320,
    note: 'Overnight-cooked black lentils enriched with fresh cream, ginger juliennes & mild spices.',
  },
  {
    name: 'Subz Dum Handi Biryani',
    category: 'Main Course',
    price: 370,
    note: 'Fragrant saffron basmati rice sealed in clay handi with seasonal vegetables & burani raita.',
  },
  {
    name: 'Kesar Malai Ghewar & Rabri',
    category: 'Desserts & Beverages',
    price: 260,
    badge: 'Royal Sweet',
    note: 'Crisp honeycomb pastry soaked in saffron syrup and topped with slow-reduced rabri & pistachios.',
  },
  {
    name: 'Hot Gulab Jamun with Vanilla Scoop',
    category: 'Desserts & Beverages',
    price: 210,
    note: 'Warm khoya dumplings in cardamom syrup served alongside creamy vanilla ice cream.',
  },
  {
    name: 'Kulhad Masala Chai & Kesar Lassi',
    category: 'Desserts & Beverages',
    price: 160,
    note: 'Freshly brewed ginger-cardamom tea in earthen cups or chilled saffron-pistachio lassi.',
  },
];

const ATMOSPHERES = [
  {
    title: 'Air-Conditioned Dining Hall',
    venueKey: 'Jay Palace Fine Dining Hall',
    image: '/images/gallery-dining-service.jpg',
    caption: 'Plush royal-teal seating, warm lighting & attentive table service for families.',
  },
  {
    title: 'Open-Air Garden Lawn Dining',
    venueKey: 'Bageecha Garden Lawn Dining',
    image: '/images/garden-dining.jpg',
    caption: 'Manicured green lawns with evening breeze & relaxed outdoor family tables.',
  },
  {
    title: 'Illuminated Rooftop Terrace',
    venueKey: 'Jay Palace Rooftop Terrace',
    image: '/images/gallery-terrace.jpg',
    caption: 'Starlit rooftop evenings with warm snacks, chai & scenic twilight views.',
  },
];

const KITCHEN_PILLARS = [
  {
    icon: Leaf,
    title: 'Pure Veg & Fresh Produce',
    desc: 'Locally sourced farm vegetables, pure desi ghee & authentic Rajasthani spices.',
  },
  {
    icon: ShieldCheck,
    title: 'Spotless Modern Kitchen',
    desc: 'Strict hygiene standards with every order freshly prepared to your spice preference.',
  },
  {
    icon: ChefHat,
    title: 'Experienced Heritage Chefs',
    desc: 'Specialists in traditional Mewari, Marwari, North Indian & popular continental dishes.',
  },
  {
    icon: Flame,
    title: 'Family & Event Catering',
    desc: 'Custom group menus, live tandoor counters & festive buffets for celebrations.',
  },
];

export function DiningPage({ onOpenDiningInquiry }: DiningPageProps) {
  const [activeTab, setActiveTab] = useState<(typeof MENU_TABS)[number]>('All');

  usePageSeo({
    title: 'Restaurant in Reengus Near Khatu Shyam Ji — Hotel Jay Palace',
    description:
      'Dine at Hotel Jay Palace Family Restaurant on N.H.-52, Opp. Bawdi ka Balaji, Reengus, near Khatu Shyam Ji Temple. Air-conditioned hall, open-air garden seating & rooftop dining.',
    path: '/dining',
  });

  const visibleDishes = useMemo(() => {
    if (activeTab === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((d) => d.category === activeTab);
  }, [activeTab]);

  return (
    <>
      {/* 1. Grand Culinary PageHero */}
      <PageHero
        eyebrow="Hotel Jay Palace Restaurant"
        title="Fine Indoor, Garden"
        highlight="&amp; Rooftop Dining"
        subtitle="Three welcoming dining spaces at Hotel Jay Palace — from our air-conditioned teal-accented dining hall to our manicured green lawns and illuminated rooftop terrace."
        imageUrl="/images/dining-royal.jpg"
        breadcrumb="Dining"
      />

      {/* 2. Signature Dining Venues */}
      <DiningSection onOpenDiningInquiry={onOpenDiningInquiry} />

      {/* 3. Interactive Tabbed Royal Menu Showcase */}
      <section className="py-24 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Chef’s Curated Menu</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Signature <span className="italic text-[#9A7524] font-normal">Specialties</span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#5A6668] font-light">
              Explore guest-favourite Rajasthani heirlooms, sizzling tandoor platters, comforting
              mains, and traditional sweets.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div className="flex flex-nowrap sm:flex-wrap sm:justify-center gap-2.5 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 mb-12">
            {MENU_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 px-4 py-2.5 sm:py-2 text-[11px] uppercase tracking-[0.18em] rounded-full sm:rounded-sm border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#042A30] text-[#E2C578] border-[#042A30] shadow-md'
                      : 'bg-white text-[#042A30] border-[#042A30]/15 hover:border-[#C9A24B]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Dishes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleDishes.map((dish, idx) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (idx % 6) * 0.04, ease: LUXURY_EASE }}
                className="p-6 bg-white border border-[#042A30]/12 hover:border-[#C9A24B]/70 rounded-sm shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A7524] font-semibold">
                        {dish.category}
                      </span>
                      <h3 className="font-serif text-2xl text-[#042A30] leading-snug mt-0.5">
                        {dish.name}
                      </h3>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#9A7524] bg-[#FAF6EF] border border-[#C9A24B]/30 px-2.5 py-1 rounded-sm font-semibold shrink-0">
                      Freshly Made
                    </span>
                  </div>
                  <p className="text-sm text-[#5A6668] font-light leading-relaxed mt-2.5">
                    {dish.note}
                  </p>
                </div>

                {dish.badge && (
                  <div className="mt-4 pt-3 border-t border-[#042A30]/8">
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#042A30] bg-[#F1E9DC] px-2.5 py-1 rounded-sm font-semibold">
                      <Sparkles className="w-3 h-3 text-[#C9A24B]" />
                      {dish.badge}
                    </span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Three Dining Atmospheres Visual Showcase */}
      <section className="py-24 bg-[#F1E9DC]/80 border-y border-[#042A30]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-3">
              <span className="w-8 h-px bg-[#C9A24B]" />
              <span>Choose Your Setting</span>
              <span className="w-8 h-px bg-[#C9A24B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#042A30]">
              Three Distinct{' '}
              <span className="italic text-[#9A7524] font-normal">Dining Atmospheres</span>
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {ATMOSPHERES.map((spot) => (
              <StaggerItem key={spot.title}>
                <div className="group h-full bg-[#FAF6EF] border border-[#042A30]/12 hover:border-[#C9A24B]/70 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
                  <div className="h-64 overflow-hidden relative">
                    <img
                      src={spot.image}
                      alt={spot.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021C20]/70 via-transparent to-transparent" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl text-[#042A30]">{spot.title}</h3>
                      <p className="text-sm text-[#5A6668] font-light mt-2 leading-relaxed">
                        {spot.caption}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenDiningInquiry(spot.venueKey)}
                      className="mt-5 text-left text-[11px] uppercase tracking-[0.22em] text-[#042A30] hover:text-[#9A7524] font-semibold transition-colors cursor-pointer"
                    >
                      Book This Setting →
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. Kitchen Standards & Culinary Promise */}
      <section className="py-20 bg-[#FAF6EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {KITCHEN_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full p-6 bg-white border border-[#042A30]/10 rounded-sm text-center space-y-3 shadow-sm">
                    <div className="w-11 h-11 rounded-sm bg-[#042A30] text-[#E2C578] flex items-center justify-center mx-auto">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#042A30]">{item.title}</h3>
                    <p className="text-sm text-[#5A6668] font-light leading-relaxed">{item.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. Private Family Dinner & Celebration CTA Banner */}
      <section className="relative py-20 sm:py-24 bg-[#021C20] text-[#FAF6EF] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/dining-royal.jpg"
            alt="Hotel Jay Palace Private Dining"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#021C20] via-[#042A30]/90 to-[#021C20]" />
        </div>

        <Reveal className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E2C578] font-semibold">
              Table &amp; Group Dining Reservations
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight">
              Planning a Family Dinner or{' '}
              <span className="italic text-[#E2C578] font-normal">Birthday Celebration?</span>
            </h2>
            <p className="text-sm text-[#FAF6EF]/75 font-light">
              Reserve your favourite table in our AC dining hall, open-air garden lawn, or rooftop
              terrace — custom group menus available on request.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDiningInquiry('Private Family Dinner & Celebration')}
              className="btn-gold-shimmer px-7 py-4 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm inline-flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Reserve a Table</span>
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
                'Hello Hotel Jay Palace (Reengus, Near Khatu Shyam Ji), I would like to reserve a dining table or enquire about restaurant menu.'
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
