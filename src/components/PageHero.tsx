import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { ArchEmblem } from './ArchEmblem';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  imageUrl: string;
  breadcrumb: string;
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  imageUrl,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[44vh] sm:min-h-[56vh] flex items-end overflow-hidden bg-[#021C20] pt-24 sm:pt-28 pb-10 sm:pb-18">
      <div className="absolute inset-0">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#021C20]/75 via-[#042A30]/45 to-[#021C20]/95" />
      </div>

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#FAF6EF]/70 mb-5"
        >
          <Link to="/" className="hover:text-[#E2C578] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#C9A24B]" />
          <span className="text-[#E2C578]">{breadcrumb}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E2C578] mb-3">
            <ArchEmblem className="w-6 h-6 text-[#E2C578]" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF6EF] leading-[1.08] font-medium">
            {title}{' '}
            <span className="italic text-[#E2C578] font-normal">{highlight}</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#FAF6EF]/80 font-light leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
