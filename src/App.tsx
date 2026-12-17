import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { fetchCatalog } from './lib/api';
import type { InquiryType, QuickSearchState, Room, Testimonial } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ScrollToTop } from './components/ScrollToTop';
import { BookingModal } from './components/BookingModal';
import { InquiryModal } from './components/InquiryModal';
import { PalaceLoader } from './components/PalaceLoader';
import { PageTransition, ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { StaysPage } from './pages/StaysPage';
import { DiningPage } from './pages/DiningPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { WeddingsPage } from './pages/WeddingsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

function getDefaultDates() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const checkout = new Date(tomorrow);
  checkout.setDate(checkout.getDate() + 2);
  return {
    checkIn: tomorrow.toISOString().split('T')[0],
    checkOut: checkout.toISOString().split('T')[0],
  };
}

interface AnimatedRoutesProps {
  rooms: Room[];
  testimonials: Testimonial[];
  loading: boolean;
  search: QuickSearchState;
  onChangeSearch: (next: QuickSearchState) => void;
  onReserveFromHero: () => void;
  onSelectRoomToBook: (room: Room) => void;
  onOpenInquiry: (type: InquiryType, topic: string) => void;
}

function AnimatedRoutes({
  rooms,
  testimonials,
  loading,
  search,
  onChangeSearch,
  onReserveFromHero,
  onSelectRoomToBook,
  onOpenInquiry,
}: AnimatedRoutesProps) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage
                rooms={rooms}
                testimonials={testimonials}
                loading={loading}
                search={search}
                onChangeSearch={onChangeSearch}
                onReserveFromHero={onReserveFromHero}
                onSelectRoomToBook={onSelectRoomToBook}
              />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <AboutPage onOpenBooking={onReserveFromHero} />
            </PageTransition>
          }
        />
        <Route
          path="/stays"
          element={
            <PageTransition>
              <StaysPage
                rooms={rooms}
                loading={loading}
                onSelectRoomToBook={onSelectRoomToBook}
              />
            </PageTransition>
          }
        />
        <Route
          path="/dining"
          element={
            <PageTransition>
              <DiningPage
                onOpenDiningInquiry={(venue) => onOpenInquiry('dining', venue)}
              />
            </PageTransition>
          }
        />
        <Route
          path="/experiences"
          element={
            <PageTransition>
              <ExperiencesPage
                onOpenExperienceInquiry={(exp) => onOpenInquiry('experience', exp)}
              />
            </PageTransition>
          }
        />
        <Route
          path="/weddings"
          element={
            <PageTransition>
              <WeddingsPage
                onOpenWeddingInquiry={(venue) =>
                  onOpenInquiry('wedding', venue || 'Destination Wedding')
                }
              />
            </PageTransition>
          }
        />
        <Route
          path="/gallery"
          element={
            <PageTransition>
              <GalleryPage />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <ContactPage />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFoundPage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  const defaultDates = getDefaultDates();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState<QuickSearchState>({
    checkIn: defaultDates.checkIn,
    checkOut: defaultDates.checkOut,
    guests: 2,
    roomSlug: 'jay-palace-royal-suite',
  });

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingModalKey, setBookingModalKey] = useState(0);

  const [inquiryModal, setInquiryModal] = useState<{
    open: boolean;
    type: InquiryType;
    topic: string;
    key: number;
  }>({ open: false, type: 'general', topic: '', key: 0 });

  useEffect(() => {
    fetchCatalog()
      .then((data) => {
        setRooms(data.rooms);
        setTestimonials(data.testimonials || []);
        if (data.rooms[0]) {
          setSearch((prev) => ({ ...prev, roomSlug: prev.roomSlug || data.rooms[0].slug }));
        }
      })
      .catch((err) => {
        console.error('Catalog load error:', err);
      })
      .finally(() => setLoading(false));
  }, []);

  function openBookingForRoom(room?: Room) {
    if (room) {
      setSearch((prev) => ({ ...prev, roomSlug: room.slug }));
    }
    setBookingModalKey((k) => k + 1);
    setBookingModalOpen(true);
  }

  function openInquiry(type: InquiryType, topic: string) {
    setInquiryModal((prev) => ({
      open: true,
      type,
      topic,
      key: prev.key + 1,
    }));
  }

  return (
    <BrowserRouter>
      <PalaceLoader ready={!loading} />
      <ScrollToTop />
      <ScrollProgressBar />
      <div className="min-h-screen flex flex-col bg-[#FAF6EF] text-[#1C2526]">
        <Navbar onOpenBooking={() => openBookingForRoom()} />

        <main className="flex-1">
          <AnimatedRoutes
            rooms={rooms}
            testimonials={testimonials}
            loading={loading}
            search={search}
            onChangeSearch={setSearch}
            onReserveFromHero={() => openBookingForRoom()}
            onSelectRoomToBook={(room) => openBookingForRoom(room)}
            onOpenInquiry={openInquiry}
          />
        </main>

        <Footer onOpenBooking={() => openBookingForRoom()} />

        <MobileBottomNav onOpenBooking={() => openBookingForRoom()} />

        <BookingModal
          key={bookingModalKey}
          isOpen={bookingModalOpen}
          rooms={rooms}
          initialSearch={search}
          onClose={() => setBookingModalOpen(false)}
        />

        <InquiryModal
          key={inquiryModal.key}
          isOpen={inquiryModal.open}
          type={inquiryModal.type}
          presetTopic={inquiryModal.topic}
          onClose={() => setInquiryModal((prev) => ({ ...prev, open: false }))}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
