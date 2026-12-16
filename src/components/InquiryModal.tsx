import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import type { InquiryType } from '../types';
import { submitInquiry } from '../lib/api';

interface InquiryModalProps {
  isOpen: boolean;
  type: InquiryType;
  presetTopic: string;
  onClose: () => void;
}

const TITLES: Record<InquiryType, string> = {
  wedding: 'Plan Your Royal Wedding',
  dining: 'Reserve a Fine Dining Table',
  experience: 'Curate Your Resort Experience',
  general: 'Concierge Inquiry',
};

export function InquiryModal({ isOpen, type, presetTopic, onClose }: InquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [guestCount, setGuestCount] = useState(type === 'wedding' ? 150 : 2);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await submitInquiry({
        type,
        fullName,
        email,
        phone,
        preferredDate: preferredDate || undefined,
        guestCount,
        venueOrExperience: presetTopic,
        message: message || `Interested in ${presetTopic}`,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit request');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 bg-[#021C20]/85 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="w-full max-w-lg bg-[#FAF6EF] border-t sm:border border-[#C9A24B]/40 rounded-t-3xl sm:rounded-sm shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden bg-[#042A30] pt-2.5 flex justify-center">
          <span className="w-10 h-1 rounded-full bg-[#C9A24B]/50" />
        </div>
        <div className="bg-[#042A30] px-6 py-5 flex items-center justify-between border-b border-[#C9A24B]/30">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#E2C578]">
              {presetTopic || 'Hotel Jay Palace'}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF6EF]">{TITLES[type]}</h3>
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

        <div className="p-5 sm:p-7 pb-[calc(1.5rem+env(safe-area-inset-bottom))] overflow-y-auto">
          {done ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#042A30] mx-auto" />
              <h4 className="font-serif text-3xl text-[#042A30]">Request Received</h4>
              <p className="text-sm text-[#4F5D5F]">
                Our specialist for <strong>{presetTopic || type}</strong> will contact you shortly
                with bespoke details.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-7 py-2.5 bg-[#042A30] text-[#E2C578] text-xs uppercase tracking-[0.2em] rounded-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                    Estimated Guests
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={1500}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A6668] mb-1">
                  Details / Preferences *
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your celebration, preferred timing, or special requests..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#042A30]/15 rounded-sm text-sm outline-none resize-none"
                />
              </div>

              {error && <p className="text-xs text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-[#042A30] hover:bg-[#0A3E47] text-[#E2C578] text-xs uppercase tracking-[0.22em] font-semibold rounded-sm transition-all cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Submit Inquiry'}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
