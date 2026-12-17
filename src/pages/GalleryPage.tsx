import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Images,
  LayoutGrid,
  Play,
  Rows3,
  Sparkles,
  X,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { LUXURY_EASE } from '../components/MotionPrimitives';
import { usePageSeo } from '../lib/seo';

type MediaTab = 'all' | 'photos' | 'videos';
type LayoutMode = 'masonry' | 'grid';

const GALLERY_CATEGORIES = [
  'All',
  'Palace Exterior',
  'Suites & Rooms',
  'Dining',
  'Garden & Lawns',
] as const;

interface PhotoItem {
  src: string;
  title: string;
  category: Exclude<(typeof GALLERY_CATEGORIES)[number], 'All'>;
  tall?: boolean;
}

const PHOTOS: PhotoItem[] = [
  {
    src: '/images/hero-palace.jpg',
    title: 'Illuminated Twilight Facade — Hotel Jay Palace',
    category: 'Palace Exterior',
    tall: true,
  },
  {
    src: '/images/palace-day.jpg',
    title: 'Grand Daytime Entrance & Royal Steps',
    category: 'Palace Exterior',
  },
  {
    src: '/images/gallery-night-facade.jpg',
    title: 'Golden Night Lights & Rooftop Terrace',
    category: 'Palace Exterior',
    tall: true,
  },
  {
    src: '/images/wedding-courtyard.jpg',
    title: 'Panoramic Dusk Aerial View of the Palace',
    category: 'Palace Exterior',
  },
  {
    src: '/images/gallery-dusk-wide.jpg',
    title: 'Golden Hour Wide Horizon & Palm Driveway',
    category: 'Palace Exterior',
  },
  {
    src: '/images/gallery-twilight-panorama.jpg',
    title: 'Twilight Illuminated Estate Panorama',
    category: 'Palace Exterior',
  },
  {
    src: '/images/suite-royal.jpg',
    title: 'Maharaja Luxury Suite & Lounge Seating',
    category: 'Suites & Rooms',
    tall: true,
  },
  {
    src: '/images/suite-villa.jpg',
    title: 'Executive Heritage Bedroom with Cove Lighting',
    category: 'Suites & Rooms',
  },
  {
    src: '/images/gallery-suite-glow.jpg',
    title: 'Warm Evening King Suite Ambience',
    category: 'Suites & Rooms',
  },
  {
    src: '/images/gallery-suite-night.jpg',
    title: 'Night-Lit Suite with Smart TV & Artisanal Linens',
    category: 'Suites & Rooms',
    tall: true,
  },
  {
    src: '/images/gallery-console.jpg',
    title: 'In-Suite Minibar, Espresso & Wardrobe Console',
    category: 'Suites & Rooms',
  },
  {
    src: '/images/gallery-suite-mirror.jpg',
    title: 'Designer Dressing Alcove & Teakwood Finishes',
    category: 'Suites & Rooms',
  },
  {
    src: '/images/suite-bath.jpg',
    title: 'Modern Marble & Slate Rain-Shower Bath',
    category: 'Suites & Rooms',
  },
  {
    src: '/images/dining-royal.jpg',
    title: 'Darbar-e-Jay Indoor Fine Dining Hall',
    category: 'Dining',
    tall: true,
  },
  {
    src: '/images/gallery-dining-service.jpg',
    title: 'Evening Royal Hospitality & Table Service',
    category: 'Dining',
  },
  {
    src: '/images/garden-dining.jpg',
    title: 'Bageecha Open-Air Garden Lawn Dining',
    category: 'Garden & Lawns',
    tall: true,
  },
  {
    src: '/images/gallery-terrace.jpg',
    title: 'Sunlit Palace Rooftop & Manicured Lawns',
    category: 'Garden & Lawns',
  },
  {
    src: '/images/experience-safari.jpg',
    title: 'Verdant Courtyard Lawns & Outdoor Seating',
    category: 'Garden & Lawns',
  },
];

const VIDEOS = [
  {
    id: 'twilight-aerial',
    src: '/videos/hero-palace.mp4',
    poster: '/images/hero-palace.jpg',
    title: 'Twilight Aerial Palace Showcase',
    tag: 'Drone Film • Dusk',
    caption: 'Illuminated sandstone arches and rooftop lights glowing against the twilight sky.',
  },
  {
    id: 'daytime-arrival',
    src: '/videos/palace-tour.mp4',
    poster: '/images/palace-day.jpg',
    title: 'Grand Entrance & Courtyard Walkthrough',
    tag: 'Palace Tour • Day',
    caption: 'A sunlit arrival across our manicured lawns, palms, and royal entrance steps.',
  },
  {
    id: 'fine-dining',
    src: '/videos/palace-dining.mp4',
    poster: '/images/dining-royal.jpg',
    title: 'Darbar-e-Jay Fine Dining Hall',
    tag: 'Culinary • Interior',
    caption: 'Inside our sunlit heritage restaurant featuring signature royal teal seating.',
  },
  {
    id: 'evening-ambience',
    src: '/videos/palace-evening.mp4',
    poster: '/images/gallery-night-facade.jpg',
    title: 'Evening Hospitality & Palace Ambience',
    tag: 'Celebrations • Night',
    caption: 'Warm evening moments, dining hospitality, and illuminated courtyard charm.',
  },
];

export function GalleryPage() {
  usePageSeo({
    title: 'Photo & Video Gallery — Hotel Jay Palace, Reengus Near Khatu Shyam Ji',
    description:
      'View genuine exterior, A.C. rooms, family restaurant, garden lawn and evening event photos and videos of Hotel Jay Palace on N.H.-52, Opp. Bawdi ka Balaji, Reengus.',
    path: '/gallery',
  });

  const [mediaTab, setMediaTab] = useState<MediaTab>('all');
  const [activeCategory, setActiveCategory] =
    useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('grid');
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeCategory === 'All') return PHOTOS;
    return PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PHOTOS.length };
    for (const p of PHOTOS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  // Keyboard controls for Lightbox (Escape, Left, Right)
  useEffect(() => {
    if (lightboxIdx === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, visiblePhotos.length]);

  const activeVideo = VIDEOS[activeVideoIdx];

  return (
    <>
      <PageHero
        eyebrow="Visual Chronicle & Palace Films"
        title="Inside"
        highlight="Hotel Jay Palace"
        subtitle="Explore 18 curated photographs and 4 high-definition palace films capturing our illuminated architecture, luxury suites, fine dining hall, and sprawling garden lawns."
        imageUrl="/images/gallery-night-facade.jpg"
        breadcrumb="Gallery"
      />

      {/* Sticky Editorial Media Switcher Bar */}
      <div className="sticky top-[68px] sm:top-[76px] z-30 bg-[#042A30]/95 backdrop-blur-md border-y border-[#C9A24B]/30 shadow-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar flex-nowrap">
            {(
              [
                { id: 'all', label: `All (${PHOTOS.length + VIDEOS.length})`, icon: Sparkles },
                { id: 'photos', label: `Photos (${PHOTOS.length})`, icon: Images },
                { id: 'videos', label: `Films (${VIDEOS.length})`, icon: Film },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = mediaTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMediaTab(tab.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-[11px] uppercase tracking-[0.16em] rounded-full sm:rounded-sm transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#C9A24B] text-[#042A30] font-semibold shadow-sm'
                      : 'text-[#FAF6EF]/80 hover:text-[#E2C578] bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {mediaTab !== 'videos' && (
            <div className="hidden sm:flex items-center gap-1.5 bg-[#021C20]/80 p-1 rounded-sm border border-white/10">
              <button
                type="button"
                onClick={() => setLayoutMode('masonry')}
                aria-label="Masonry layout"
                className={`px-2.5 py-1.5 rounded-sm text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  layoutMode === 'masonry'
                    ? 'bg-[#C9A24B] text-[#042A30] font-semibold'
                    : 'text-[#FAF6EF]/70 hover:text-white'
                }`}
              >
                <Rows3 className="w-3.5 h-3.5" />
                <span>Editorial</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('grid')}
                aria-label="Grid layout"
                className={`px-2.5 py-1.5 rounded-sm text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  layoutMode === 'grid'
                    ? 'bg-[#C9A24B] text-[#042A30] font-semibold'
                    : 'text-[#FAF6EF]/70 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 1. Cinema Video Showcase (Featured Player + Playlist) */}
      {(mediaTab === 'all' || mediaTab === 'videos') && (
        <section className="py-16 sm:py-24 bg-[#021C20] text-[#FAF6EF] border-b border-[#C9A24B]/25">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.28em] text-[#E2C578] mb-2">
                <Film className="w-4 h-4" />
                <span>Palace Cinema</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl">
                Aerial &amp; Courtyard{' '}
                <span className="italic text-[#E2C578] font-normal">Films</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
              {/* Featured Main Video Player */}
              <div className="lg:col-span-8 bg-[#042A30] border border-[#C9A24B]/35 rounded-sm overflow-hidden shadow-2xl flex flex-col">
                <div className="relative bg-black">
                  <video
                    key={activeVideo.id}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={activeVideo.poster}
                    className="w-full aspect-video object-cover"
                  >
                    <source src={activeVideo.src} type="video/mp4" />
                  </video>
                </div>
                <div className="p-6 flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#E2C578]">
                      {activeVideo.tag}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF6EF] mt-0.5">
                      {activeVideo.title}
                    </h3>
                    <p className="text-sm text-[#FAF6EF]/70 font-light mt-1">
                      {activeVideo.caption}
                    </p>
                  </div>
                  <span className="text-xs text-[#E2C578] bg-[#021C20] px-3 py-1.5 rounded-sm border border-[#C9A24B]/30 shrink-0 self-start sm:self-center">
                    Film {activeVideoIdx + 1} / {VIDEOS.length}
                  </span>
                </div>
              </div>

              {/* Interactive Film Playlist + Private Tour Card */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-[#E2C578]/90 font-semibold pb-1">
                    Select a Film ({VIDEOS.length})
                  </div>
                  {VIDEOS.map((vid, idx) => {
                    const isCurrent = idx === activeVideoIdx;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setActiveVideoIdx(idx)}
                        className={`w-full text-left p-3 rounded-sm border transition-all flex items-center gap-3.5 cursor-pointer ${
                          isCurrent
                            ? 'bg-[#042A30] border-[#E2C578] shadow-lg'
                            : 'bg-[#042A30]/45 border-white/10 hover:border-[#C9A24B]/50'
                        }`}
                      >
                        <div className="relative w-24 h-16 rounded-sm overflow-hidden shrink-0 bg-black">
                          <img
                            src={vid.poster}
                            alt={vid.title}
                            className="w-full h-full object-cover opacity-85"
                          />
                          <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                            <span
                              className={`w-7 h-7 rounded-full flex items-center justify-center ${
                                isCurrent
                                  ? 'bg-[#C9A24B] text-[#042A30]'
                                  : 'bg-white/20 text-white backdrop-blur-sm'
                              }`}
                            >
                              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                            </span>
                          </div>
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] uppercase tracking-[0.2em] text-[#E2C578]">
                            {vid.tag}
                          </div>
                          <div className="font-serif text-lg text-[#FAF6EF] leading-snug truncate">
                            {vid.title}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Private Palace Tour & Wedding Recce Card */}
                <div className="p-5 rounded-sm bg-gradient-to-br from-[#06363E]/90 to-[#042A30] border border-[#C9A24B]/35 space-y-2.5">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#E2C578] font-semibold block">
                    Experience It In Person
                  </span>
                  <h4 className="font-serif text-2xl text-[#FAF6EF] leading-snug">
                    Schedule a Private Palace &amp; Lawn Tour
                  </h4>
                  <p className="text-xs text-[#FAF6EF]/70 font-light leading-relaxed">
                    Planning a stay or destination wedding? Visit Hotel Jay Palace for a guided
                    property recce with our concierge.
                  </p>
                  <Link
                    to="/contact"
                    className="btn-gold-shimmer mt-1 w-full py-2.5 px-4 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-[11px] uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Book Property Visit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Curated Photography Showcase */}
      {(mediaTab === 'all' || mediaTab === 'photos') && (
        <section className="py-16 sm:py-24 bg-[#FAF6EF]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9A7524] font-semibold mb-2">
                <span className="w-8 h-px bg-[#C9A24B]" />
                <span>Curated Photography</span>
                <span className="w-8 h-px bg-[#C9A24B]" />
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#042A30]">
                Every Corner of <span className="italic text-[#9A7524] font-normal">the Palace</span>
              </h2>
            </div>

            {/* Category Filter Pills with Live Counts */}
            <div className="flex flex-nowrap sm:flex-wrap sm:justify-center gap-2.5 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 mb-10">
              {GALLERY_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setLightboxIdx(null);
                    }}
                    className={`shrink-0 px-4 py-2.5 sm:py-2 text-[11px] uppercase tracking-[0.18em] rounded-full sm:rounded-sm border transition-all cursor-pointer inline-flex items-center gap-2 ${
                      active
                        ? 'bg-[#042A30] text-[#E2C578] border-[#042A30] shadow-md'
                        : 'bg-white text-[#042A30] border-[#042A30]/15 hover:border-[#C9A24B]'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        active
                          ? 'bg-[#C9A24B]/20 text-[#E2C578]'
                          : 'bg-[#F1E9DC] text-[#5A6668]'
                      }`}
                    >
                      {categoryCounts[cat] || 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Editorial Bento vs Uniform Grid */}
            {layoutMode === 'masonry' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-flow-dense auto-rows-[240px] gap-5">
                {visiblePhotos.map((photo, index) => {
                  const isFeature = index % 6 === 0;
                  const spanClass = isFeature ? 'sm:col-span-2 sm:row-span-2' : '';
                  return (
                    <motion.button
                      key={photo.src}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: (index % 6) * 0.04, ease: LUXURY_EASE }}
                      type="button"
                      onClick={() => setLightboxIdx(index)}
                      className={`group relative overflow-hidden rounded-sm border border-[#042A30]/12 shadow-sm hover:shadow-2xl transition-all text-left cursor-pointer ${spanClass}`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#021C20]/85 via-[#021C20]/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                      <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#042A30]/75 text-[#E2C578] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                        <Expand className="w-3.5 h-3.5" />
                      </span>
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="text-[10px] uppercase tracking-[0.22em] text-[#E2C578]">
                          {photo.category}
                        </span>
                        <p
                          className={`font-serif text-[#FAF6EF] mt-0.5 leading-snug ${
                            isFeature ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                          }`}
                        >
                          {photo.title}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visiblePhotos.map((photo, index) => (
                  <motion.button
                    key={photo.src}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, delay: (index % 6) * 0.04, ease: LUXURY_EASE }}
                    type="button"
                    onClick={() => setLightboxIdx(index)}
                    className="group relative h-72 overflow-hidden rounded-sm border border-[#042A30]/12 shadow-sm hover:shadow-xl transition-shadow text-left cursor-pointer"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021C20]/85 via-transparent to-transparent" />
                    <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#042A30]/75 text-[#E2C578] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#E2C578]">
                        {photo.category}
                      </span>
                      <p className="font-serif text-xl text-[#FAF6EF] mt-0.5 leading-snug">
                        {photo.title}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. Pro Fullscreen Lightbox with Keyboard Nav & Filmstrip */}
      <AnimatePresence>
        {lightboxIdx !== null && visiblePhotos[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#021C20]/96 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6"
            onClick={() => setLightboxIdx(null)}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between text-[#FAF6EF]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-[#042A30] border border-[#C9A24B]/35 rounded-sm text-xs text-[#E2C578]">
                  {lightboxIdx + 1} / {visiblePhotos.length}
                </span>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#E2C578] hidden sm:inline">
                  {visiblePhotos[lightboxIdx].category}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIdx(null)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Image & Arrows */}
            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx(
                    (lightboxIdx - 1 + visiblePhotos.length) % visiblePhotos.length
                  );
                }}
                className="absolute left-1 sm:left-4 z-10 p-3 rounded-full bg-[#042A30]/80 hover:bg-[#C9A24B] text-[#E2C578] hover:text-[#042A30] border border-[#C9A24B]/40 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.div
                key={visiblePhotos[lightboxIdx].src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-w-5xl max-h-full px-2 sm:px-12 flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={visiblePhotos[lightboxIdx].src}
                  alt={visiblePhotos[lightboxIdx].title}
                  className="max-h-[66vh] w-auto object-contain rounded-sm border border-[#C9A24B]/35 shadow-2xl"
                />
                <p className="text-center font-serif text-xl sm:text-2xl text-[#E2C578] mt-3">
                  {visiblePhotos[lightboxIdx].title}
                </p>
              </motion.div>

              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % visiblePhotos.length);
                }}
                className="absolute right-1 sm:right-4 z-10 p-3 rounded-full bg-[#042A30]/80 hover:bg-[#C9A24B] text-[#E2C578] hover:text-[#042A30] border border-[#C9A24B]/40 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Clickable Thumbnail Filmstrip */}
            <div
              className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar py-1"
              onClick={(e) => e.stopPropagation()}
            >
              {visiblePhotos.map((thumb, idx) => (
                <button
                  key={thumb.src}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`w-16 h-11 rounded-sm overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    idx === lightboxIdx
                      ? 'border-[#E2C578] scale-105 opacity-100'
                      : 'border-transparent opacity-45 hover:opacity-80'
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt={thumb.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
