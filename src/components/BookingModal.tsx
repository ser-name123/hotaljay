import { useMemo, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, MessageCircle, Sparkles, X } from 'lucide-react';
import type { BookingConfirmation, QuickSearchState, Room } from '../types';
import { formatINR, submitBooking } from '../lib/api';
import { getWhatsAppUrl } from '../lib/hotelInfo';

interface BookingModalProps {
  isOpen: boolean;
  rooms: Room[];
  initialSearch: QuickSearchState;
  onClose: () => void;
}

export function BookingModal({ isOpen, rooms, initialSearch, onClose }: BookingModalProps) {
  const [roomSlug, setRoomSlug] = useState(initialSearch.roomSlug || rooms[0]?.slug || '');
  const [checkIn, setCheckIn] = useState(initialSearch.checkIn);
  const [checkOut, setCheckOut] = useState(initialSearch.checkOut);
  const [guests, setGuests] = useState(initialSearch.guests);
  const [roomsCount, setRoomsCount] = useState(1);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const selectedRoom = useMemo(
    () => rooms.find((r) => r.slug === roomSlug) || rooms[0],
    [rooms, roomSlug]
  );

  const totalNights = useMemo(() => {
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    const nights = Math.round(diff / (1000 * 60 * 60 * 24));
    return Number.isNaN(nights) || nights < 1 ? 1 : nights;
  }, [checkIn, checkOut]);

  const estimatedTotal = (selectedRoom?.price_per_night || 0) * totalNights * roomsCount;

  if (!isOpen) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await submitBooking({
        roomSlug: selectedRoom.slug,
        guestName,
        guestEmail,
        guestPhone,
        checkIn,
        checkOut,
        guests,
        roomsCount,
        specialRequests,
      });
      setConfirmation(res.booking);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process reservation');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 bg-[#021C20]/85 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="relative w-full max-w-2xl bg-[#FAF6EF] border-t sm:border border-[#C9A24B]/40 rounded-t-3xl sm:rounded-sm shadow-2xl overflow-hidden sm:my-8 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Bottom Sheet Drag Handle */}
        <div className="sm:hidden bg-[#042A30] pt-2.5 flex justify-center">
          <span className="w-10 h-1 rounded-full bg-[#C9A24B]/50" />
        </div>
        {/* Header */}
        <div className="bg-[#042A30] px-6 py-5 flex items-center justify-between border-b border-[#C9A24B]/30">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#E2C578]">
              Hotel Jay Palace • Direct Reservation
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF6EF]">
              {confirmation ? 'Reservation Received' : 'Reserve Your Royal Stay'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-[#FAF6EF]/80 hover:text-[#E2C578] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-8 pb-[calc(1.5rem+env(safe-area-inset-bottom))] overflow-y-auto flex-1">
          {confirmation ? (
            <div className="text-center space-y-5 py-4">
              <div className="w-14 h-14 rounded-full bg-[#042A30] text-[#E2C578] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7524] font-semibold">
                  Booking Reference
                </p>
                <p className="font-serif text-3xl sm:text-4xl text-[#042A30] font-semibold mt-1">
                  {confirmation.reference_code}
                </p>
              </div>
              <div className="bg-white border border-[#042A30]/10 rounded-sm p-5 text-left space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#5A6668]">Sanctuary</span>
                  <span className="font-medium text-[#042A30]">{confirmation.room_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5A6668]">Stay Dates</span>
                  <span className="font-medium text-[#042A30]">
                    {confirmation.check_in} → {confirmation.check_out} ({confirmation.total_nights}{' '}
                    {confirmation.total_nights === 1 ? 'Night' : 'Nights'})
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#042A30]/10">
                  <span className="text-[#5A6668]">Tariff</span>
                  <span className="font-serif text-lg font-semibold text-[#042A30]">
                    {confirmation.estimated_total > 0
                      ? formatINR(confirmation.estimated_total)
                      : 'Confirmed by Front Desk'}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#5A6668] max-w-md mx-auto">
                Our reservations desk has received your request and will reach out shortly with
                final confirmation &amp; airport transfer preferences.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-8 py-3 bg-[#042A30] text-[#E2C578] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm cursor-pointer"
              >
                Return to Palace
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Suite Picker */}
              <div>
                <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C9A24B]" /> Select Suite / Villa
                </label>
                <select
                  value={selectedRoom?.slug || ''}
                  onChange={(e) => setRoomSlug(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-base sm:text-sm outline-none"
                >
                  {rooms.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name}
                      {r.price_per_night > 0 ? ` — ${formatINR(r.price_per_night)} / night` : ' — Enquire for Tariff'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dates & Counts */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C9A24B]" /> Check-In *
                  </label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C9A24B]" /> Check-Out *
                  </label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-[#042A30]/15 focus:border-[#C9A24B] rounded-sm text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                    Guests
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                    Suites / Rooms
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={roomsCount}
                    onChange={(e) => setRoomsCount(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none"
                  />
                </div>
              </div>

              {/* Guest Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                    Guest Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-4 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none"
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
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="guest@example.com"
                  className="w-full px-4 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1.5">
                  Special Requests (Optional)
                </label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Airport pickup, anniversary setup, dietary notes..."
                  className="w-full px-4 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none resize-none"
                />
              </div>

              {/* Summary Strip */}
              <div className="p-4 bg-[#042A30] text-[#FAF6EF] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="text-xs text-[#FAF6EF]/80">
                  {totalNights} {totalNights === 1 ? 'Night' : 'Nights'} × {roomsCount}{' '}
                  {roomsCount === 1 ? 'Room' : 'Rooms'} • {guests}{' '}
                  {guests === 1 ? 'Guest' : 'Guests'}
                </div>
                <div className="font-serif text-lg sm:text-xl text-[#E2C578] font-semibold">
                  {estimatedTotal > 0 ? formatINR(estimatedTotal) : 'Best Direct Tariff on Confirmation'}
                </div>
              </div>

              {error && <p className="text-xs text-red-600">{error}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold-shimmer w-full py-3.5 bg-[#C9A24B] hover:bg-[#E2C578] disabled:opacity-60 text-[#042A30] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-all cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Check Availability'}
                </button>
                <a
                  href={getWhatsAppUrl(
                    `Hello Hotel Jay Palace (Reengus, Near Khatu Shyam Ji), I would like to check room availability for ${selectedRoom?.name || 'a room'} from ${checkIn} to ${checkOut} for ${guests} guest(s).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-all inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
