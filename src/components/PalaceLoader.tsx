import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LUXURY_EASE } from './MotionPrimitives';

interface PalaceLoaderProps {
  ready?: boolean;
}

export function PalaceLoader({ ready = true }: PalaceLoaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setProgress(58), 220);
    const t2 = window.setTimeout(() => setProgress(88), 650);
    const t3 = window.setTimeout(() => setProgress(100), 1050);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (progress >= 100 && ready) {
      const doneTimer = window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = '';
      }, 320);
      return () => window.clearTimeout(doneTimer);
    }
  }, [progress, ready]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="palace-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[100] bg-gradient-to-b from-[#021C20] via-[#042A30] to-[#021C20] flex flex-col items-center justify-center px-6 select-none"
        >
          {/* Ambient Golden Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full bg-[#C9A24B]/12 blur-[95px] animate-pulse"
          />

          {/* Subtle Corner Frame Accents */}
          <span className="pointer-events-none absolute top-6 left-6 w-8 h-8 border-t border-l border-[#C9A24B]/45" />
          <span className="pointer-events-none absolute top-6 right-6 w-8 h-8 border-t border-r border-[#C9A24B]/45" />
          <span className="pointer-events-none absolute bottom-6 left-6 w-8 h-8 border-b border-l border-[#C9A24B]/45" />
          <span className="pointer-events-none absolute bottom-6 right-6 w-8 h-8 border-b border-r border-[#C9A24B]/45" />

          {/* Center Logo & Progress */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.img
              src="/images/logo-transparent.png"
              alt="Hotel Jay Palace"
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
              className="h-28 sm:h-36 w-auto object-contain drop-shadow-[0_8px_28px_rgba(201,162,75,0.28)]"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mt-5 text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#E2C578]/85 font-medium"
            >
              Welcome to Royal Hospitality
            </motion.p>

            {/* Brushed-Gold Progress Bar */}
            <div className="mt-6 w-52 sm:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="h-full bg-gradient-to-r from-[#A9802B] via-[#F4DB8E] to-[#C9A24B]"
              />
            </div>

            <span className="mt-2.5 text-[10px] tracking-[0.24em] text-[#FAF6EF]/45 font-light">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
