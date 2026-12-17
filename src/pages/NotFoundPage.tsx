import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../lib/hotelInfo';
import { usePageSeo } from '../lib/seo';
import { ArchEmblem } from '../components/ArchEmblem';

export function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found — Hotel Jay Palace, Reengus',
    description: 'The page you are looking for could not be found. Return to Hotel Jay Palace.',
    path: '/404',
  });

  return (
    <section className="min-h-[82vh] bg-[#042A30] text-[#FAF6EF] flex items-center justify-center px-5 pt-28 pb-20">
      <div className="max-w-xl text-center space-y-6">
        <div className="inline-flex flex-col items-center">
          <ArchEmblem className="w-12 h-12 text-[#E2C578] mb-2" />
          <span className="text-[11px] uppercase tracking-[0.32em] text-[#E2C578]">
            Error 404
          </span>
        </div>
        <h1 className="font-serif text-5xl sm:text-6xl text-[#FAF6EF]">
          Page Not <span className="italic text-[#E2C578] font-normal">Found</span>
        </h1>
        <p className="text-sm sm:text-base text-[#FAF6EF]/75 font-light leading-relaxed">
          The page you requested is unavailable or has moved. Return to Hotel Jay Palace home or
          call our 24×7 front desk for assistance.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/"
            className="btn-gold-shimmer px-7 py-3.5 bg-[#C9A24B] hover:bg-[#E2C578] text-[#042A30] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm inline-flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <a
            href={HOTEL_INFO.phoneHref}
            className="px-6 py-3.5 border border-[#C9A24B]/45 hover:border-[#E2C578] text-[#FAF6EF] hover:text-[#E2C578] text-xs uppercase tracking-[0.2em] rounded-sm inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-[#E2C578]" />
            <span>{HOTEL_INFO.phoneDisplay}</span>
          </a>
        </div>
        <div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-xs text-[#E2C578]/85 hover:text-[#E2C578]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Or visit our Contact &amp; Location page</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
