import React, { useMemo, useState } from 'react';
import {
  Compass,
  Search,
  SlidersHorizontal,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Mountain,
  Clock,
  ArrowUpDown,
} from 'lucide-react';
import { CATEGORIES, IMAGES, TREK_PACKAGES, TrekPackage, PageType } from '../data/trekData';
import { TrekCard3D } from './TrekCard3D';

interface PackagesViewProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onExplorePackage: (pkg: TrekPackage) => void;
  onNavigate: (page: PageType) => void;
}

const ITEMS_PER_PAGE = 16;

export const PackagesView: React.FC<PackagesViewProps> = ({
  selectedCategory,
  onCategoryChange,
  onExplorePackage,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [budgetFilter, setBudgetFilter] = useState('all');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [durationFilter, setDurationFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const categoryTabs = useMemo(
    () => ['All Destinations', ...CATEGORIES.map((c) => c.title)],
    []
  );

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.title.toLowerCase() === selectedCategory.toLowerCase()),
    [selectedCategory]
  );

  const availableDistricts = useMemo(() => {
    const isAll =
      selectedCategory === 'All Destinations' || selectedCategory === 'All Packages';
    const base = isAll
      ? TREK_PACKAGES
      : TREK_PACKAGES.filter(
          (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
        );
    return Array.from(new Set(base.map((p) => p.district))).sort((a, b) =>
      a.localeCompare(b)
    );
  }, [selectedCategory]);

  const handleCategorySelect = (cat: string) => {
    onCategoryChange(cat);
    setDistrictFilter('all');
    setCurrentPage(1);
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setDistrictFilter('all');
    setBudgetFilter('all');
    setDifficultyFilter('all');
    setDurationFilter('all');
    setTypeFilter('all');
    setSortBy('popular');
    setMinPrice('');
    setMaxPrice('');
    onCategoryChange('All Destinations');
    setCurrentPage(1);
  };

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const min = minPrice ? Number(minPrice) : 0;
    const max = maxPrice ? Number(maxPrice) : Infinity;
    const isAll =
      selectedCategory === 'All Destinations' || selectedCategory === 'All Packages';

    const list = TREK_PACKAGES.filter((pkg) => {
      if (!isAll && pkg.category.toLowerCase() !== selectedCategory.toLowerCase()) {
        return false;
      }
      if (districtFilter !== 'all' && pkg.district !== districtFilter) {
        return false;
      }
      if (q) {
        const hay = `${pkg.title} ${pkg.district} ${pkg.tagline} ${pkg.description} ${pkg.category} ${pkg.departureCities.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (budgetFilter === 'under-2500' && pkg.price >= 2500) return false;
      if (budgetFilter === '2500-4500' && (pkg.price < 2500 || pkg.price > 4500)) return false;
      if (budgetFilter === 'above-4500' && pkg.price <= 4500) return false;

      if (difficultyFilter !== 'all' && pkg.difficulty !== difficultyFilter) return false;
      if (durationFilter !== 'all' && pkg.shortDuration !== durationFilter) return false;
      if (typeFilter !== 'all' && pkg.adventureType !== typeFilter) return false;

      if (pkg.price < min || pkg.price > max) return false;

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'name-asc') sorted.sort((a, b) => a.title.localeCompare(b.title));
    else sorted.sort((a, b) => a.popularRank - b.popularRank);

    return sorted;
  }, [
    selectedCategory,
    districtFilter,
    searchQuery,
    budgetFilter,
    difficultyFilter,
    durationFilter,
    typeFilter,
    sortBy,
    minPrice,
    maxPrice,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredPackages.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPackages = filteredPackages.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const heroTitle = activeCategoryMeta?.heroHeading || 'Explore All 8 Divisions of Bangladesh';
  const heroSubtitle =
    activeCategoryMeta?.heroSubheading ||
    `Browse all ${TREK_PACKAGES.length} iconic landmarks, beaches, hill tracts, haors, and heritage sites across Bangladesh.`;
  const bannerImage = activeCategoryMeta?.image || IMAGES.monsoon;
  const isShowingAll =
    selectedCategory === 'All Destinations' || selectedCategory === 'All Packages';

  return (
    <div className="bg-slate-50/40 min-h-screen">
      {/* Scenic Division Banner */}
      <section className="relative h-72 sm:h-80 bg-slate-950 overflow-hidden">
        <img
          src={bannerImage}
          alt={heroTitle}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-950/50 to-slate-950/85" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center pb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Pothik Destination Directory</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
            {heroTitle}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            {heroSubtitle}
          </p>
        </div>
      </section>

      {/* Floating Search & Filter Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="rounded-2xl bg-white shadow-xl border border-slate-200/80 p-4 sm:p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-2 md:col-span-3 lg:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search places, districts, divisions (e.g. Sajek, Sundarbans, Lalbagh)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                value={districtFilter}
                onChange={(e) => {
                  setDistrictFilter(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Filter by district"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:border-sky-500 cursor-pointer"
              >
                <option value="all">All Districts ({availableDistricts.length})</option>
                {availableDistricts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={budgetFilter}
                onChange={(e) => {
                  setBudgetFilter(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Filter by budget"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:border-sky-500 cursor-pointer"
              >
                <option value="all">All Budgets</option>
                <option value="under-2500">Under ৳2,500</option>
                <option value="2500-4500">৳2,500 – ৳4,500</option>
                <option value="above-4500">Above ৳4,500</option>
              </select>
            </div>

            <div className="sm:col-span-2 md:col-span-1 lg:col-span-2">
              <button
                type="button"
                onClick={() => setShowMoreFilters((v) => !v)}
                className="w-full py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>More Filters</span>
              </button>
            </div>
          </div>

          {/* Expandable Advanced Filter Bar */}
          {showMoreFilters && (
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    <Mountain className="w-3.5 h-3.5 text-sky-500" />
                    <span>Difficulty Level</span>
                  </label>
                  <select
                    value={difficultyFilter}
                    onChange={(e) => {
                      setDifficultyFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-sky-500"
                  >
                    <option value="all">All Difficulty Levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Difficult">Difficult</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    <Clock className="w-3.5 h-3.5 text-sky-500" />
                    <span>Trip Duration</span>
                  </label>
                  <select
                    value={durationFilter}
                    onChange={(e) => {
                      setDurationFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-sky-500"
                  >
                    <option value="all">Any Duration</option>
                    <option value="1D">1 Day</option>
                    <option value="2D">2 Days</option>
                    <option value="3D">3 Days</option>
                    <option value="4D">4 Days</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    <Compass className="w-3.5 h-3.5 text-sky-500" />
                    <span>Travel Style</span>
                  </label>
                  <select
                    value={typeFilter}
                    onChange={(e) => {
                      setTypeFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-sky-500"
                  >
                    <option value="all">All Types (Trek &amp; Tour)</option>
                    <option value="Trek">Treks &amp; Trails</option>
                    <option value="Tour">Heritage &amp; Scenic Tours</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    <ArrowUpDown className="w-3.5 h-3.5 text-sky-500" />
                    <span>Sort Results By</span>
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-sky-500"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Custom Budget Range:
                  </span>
                  <input
                    type="number"
                    min="0"
                    placeholder="Min ৳"
                    value={minPrice}
                    onChange={(e) => {
                      setMinPrice(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-24 px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-sky-500 tabular-nums"
                  />
                  <span className="text-slate-400">-</span>
                  <input
                    type="number"
                    min="0"
                    placeholder="Max ৳"
                    value={maxPrice}
                    onChange={(e) => {
                      setMaxPrice(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-24 px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-sky-500 tabular-nums"
                  />
                </div>

                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Division Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-2 pb-1">
          {categoryTabs.map((tab) => {
            const isActive =
              tab === 'All Destinations'
                ? isShowingAll
                : selectedCategory.toLowerCase() === tab.toLowerCase();
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleCategorySelect(tab)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/30'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header & Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          {!isShowingAll ? (
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                <span className="text-sky-500">{selectedCategory}</span>{' '}
                <span className="text-slate-400 font-normal">&ndash;</span>{' '}
                <span className="tabular-nums">{filteredPackages.length} Destinations Found</span>
              </h2>
              {activeCategoryMeta && (
                <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-4xl">
                  {activeCategoryMeta.description}
                </p>
              )}
            </div>
          ) : (
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
              {filteredPackages.length} Destinations Found
            </h2>
          )}
        </div>

        {paginatedPackages.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 px-6 text-center shadow-xs">
            <h3 className="font-display text-xl font-bold text-slate-900">No Destinations Found</h3>
            <p className="mt-1.5 text-sm text-slate-500">
              Try clearing your filters or request a custom itinerary for{' '}
              <span className="font-semibold text-slate-700">{selectedCategory}</span>.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Show All {TREK_PACKAGES.length} Destinations
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold cursor-pointer"
              >
                Request Custom Itinerary
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paginatedPackages.map((pkg) => (
                <TrekCard3D key={pkg.id} pkg={pkg} onExplore={onExplorePackage} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 240, behavior: 'smooth' });
                  }}
                  aria-label="Previous page"
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const page = idx + 1;
                  const active = page === safePage;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 240, behavior: 'smooth' });
                      }}
                      className={`w-9 h-9 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'bg-sky-500 text-white shadow-sm'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 240, behavior: 'smooth' });
                  }}
                  aria-label="Next page"
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
