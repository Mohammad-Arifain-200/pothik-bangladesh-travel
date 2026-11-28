import React, { useRef } from 'react';
import { Compass, Sparkles, ArrowRight, MapPin } from 'lucide-react';
import { CATEGORIES, TREK_PACKAGES, PageType, TrekPackage } from '../data/trekData';
import { HeroSection } from './HeroSection';
import { TrekCard3D } from './TrekCard3D';
import { AdventureGlobe } from './AdventureGlobe';
import { TestimonialsMarquee } from './TestimonialsMarquee';
import { FaqSection } from './FaqSection';

interface HomeViewProps {
  onNavigate: (page: PageType, categoryTitle?: string) => void;
  onExplorePackage: (pkg: TrekPackage) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onExplorePackage }) => {
  const categoriesRef = useRef<HTMLElement | null>(null);
  const featuredTreks = TREK_PACKAGES.filter((p) => p.featured);

  const scrollToCategories = () => {
    categoriesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* 1. Fullscreen 4-Season Interactive Hero */}
      <HeroSection onScrollToExplore={scrollToCategories} />

      {/* 2. Explore All 8 Divisions ("Find Your Perfect Bangladesh Destination") */}
      <section ref={categoriesRef} className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-500 mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Explore All 8 Divisions</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Discover Every Corner of
              <span className="block text-sky-500">Bangladesh</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Browse curated destinations across all 8 divisions—from Mughal forts and haor wetlands
              to misty hill tracts, mangrove islands, and ancient terracotta temples.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onNavigate('packages', cat.title)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('packages', cat.title);
                  }
                }}
                className="group relative h-[320px] rounded-2xl overflow-hidden bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-slate-200/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${cat.imageClass} transition-transform duration-1000 ease-out group-hover:scale-105`}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${cat.accentGradient}`}
                />

                {/* Oversized Top Poster Typography — safely contained for longer names like MYMENSINGH */}
                <div className="absolute top-3.5 left-2.5 right-2.5 text-center pointer-events-none select-none overflow-hidden">
                  <span className="block font-poster text-[1.65rem] sm:text-[1.85rem] lg:text-[1.65rem] xl:text-[2.05rem] tracking-wider text-white/95 leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] whitespace-nowrap">
                    {cat.posterLine1}
                  </span>
                  <span className="block font-poster text-2xl sm:text-3xl lg:text-2xl xl:text-3xl tracking-[0.14em] text-white/90 leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                    {cat.posterLine2}
                  </span>
                </div>

                {/* Bottom Card Content */}
                <div className="absolute inset-x-4 bottom-4 text-white">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-200 mb-1.5">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span className="tabular-nums">{cat.packageCount} Destinations</span>
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug text-white">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-200 leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-sky-300 transition-colors">
                    <span>Explore Division</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Destinations Across Bangladesh */}
      <section className="py-16 sm:py-24 bg-slate-50/70 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-500 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Destinations</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Iconic Places From
                <span className="block text-sky-500">All 8 Divisions</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
                Signature heritage landmarks, misty peaks, freshwater wetlands, coral islands, and
                emerald tea valleys curated by Pothik explorers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 sm:gap-8 shrink-0">
              <div>
                <span className="block font-display text-2xl font-extrabold text-sky-500 tabular-nums">
                  8
                </span>
                <span className="text-xs text-slate-500">Divisions</span>
              </div>
              <div>
                <span className="block font-display text-2xl font-extrabold text-sky-500 tabular-nums">
                  {TREK_PACKAGES.length}
                </span>
                <span className="text-xs text-slate-500">Destinations</span>
              </div>
              <div>
                <span className="block font-display text-2xl font-extrabold text-sky-500 tabular-nums">
                  100%
                </span>
                <span className="text-xs text-slate-500">Authentic Photos</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTreks.map((pkg) => (
              <TrekCard3D key={pkg.id} pkg={pkg} onExplore={onExplorePackage} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('packages', 'All Destinations')}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
            >
              <span>View All {TREK_PACKAGES.length} Destinations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Interactive 3D Adventure Photo Sphere */}
      <AdventureGlobe />

      {/* 5. Dual-Row Testimonials Marquee */}
      <TestimonialsMarquee />

      {/* 6. Searchable FAQ Accordion + Contact CTA */}
      <FaqSection onContactClick={() => onNavigate('contact')} variant="home" />
    </div>
  );
};
