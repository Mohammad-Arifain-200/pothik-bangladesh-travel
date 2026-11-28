import React, { useState } from 'react';
import { BadgeCheck, ChevronLeft, ChevronRight, MessageSquareQuote, Star, Users } from 'lucide-react';
import { TESTIMONIALS } from '../data/trekData';

const AVATAR_TONES = [
  'bg-sky-100 text-sky-700',
  'bg-rose-100 text-rose-700',
  'bg-emerald-100 text-emerald-700',
  'bg-amber-100 text-amber-800',
  'bg-indigo-100 text-indigo-700',
];

export const TestimonialsMarquee: React.FC = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const perPage = 4;
  const totalPages = Math.ceil(TESTIMONIALS.length / perPage);

  const visibleTestimonials = TESTIMONIALS.slice(
    pageIndex * perPage,
    pageIndex * perPage + perPage
  );

  const goPrev = () => setPageIndex((p) => (p - 1 + totalPages) % totalPages);
  const goNext = () => setPageIndex((p) => (p + 1) % totalPages);

  return (
    <section className="relative py-16 sm:py-24 overflow-hidden bg-gradient-to-b from-sky-50/85 via-sky-50/35 to-white border-t border-sky-100/70">
      {/* Subtle Mountain Silhouette Backdrop */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-56 text-sky-100/65"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,180 L160,115 L310,165 L520,75 L730,150 L940,85 L1170,155 L1330,95 L1440,140 L1440,220 L0,220 Z"
        />
      </svg>

      {/* Dashed Airplane Path Graphic Top-Right */}
      <svg
        className="pointer-events-none hidden md:block absolute top-10 right-12 w-56 h-24 text-sky-300/80"
        viewBox="0 0 220 96"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 82 C 62 78, 108 42, 168 24"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <path
          d="M196 15 L176 22 L185 26 L186 35 L196 15 Z"
          fill="#0EA5E9"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Screenshot 3 */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100/90 text-sky-600 text-xs font-semibold mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Testimonials</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Adventurers <span className="text-sky-500">Say</span>
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            Discover why thousands of travelers trust Pothik for unforgettable tours, treks, and
            heritage journeys across Bangladesh.
          </p>

          {/* Centered Stats Strip */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            <div className="flex items-center gap-2.5 text-left">
              <div className="w-9 h-9 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-display text-lg sm:text-xl font-extrabold text-sky-600 leading-none tabular-nums">
                  10K+
                </span>
                <span className="text-[11px] text-slate-500">Happy Travelers</span>
              </div>
            </div>

            <div className="hidden sm:block h-7 w-px bg-slate-200" aria-hidden="true" />

            <div className="flex items-center gap-2.5 text-left">
              <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center shrink-0">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1 font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-none tabular-nums">
                  4.8
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                </span>
                <span className="block text-[11px] text-slate-500">
                  Average Rating ({TESTIMONIALS.length} Reviews)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Slider Row with Prev / Next Buttons */}
        <div className="relative flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonials"
            className="hidden sm:flex w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm text-sky-600 hover:bg-sky-500 hover:text-white items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleTestimonials.map((item, idx) => {
              const initials = item.name
                .split(' ')
                .map((w) => w.charAt(0))
                .slice(0, 2)
                .join('');
              const tone = AVATAR_TONES[(pageIndex * perPage + idx) % AVATAR_TONES.length];

              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between min-h-[230px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span
                        className="text-2xl font-serif font-bold text-sky-200 leading-none select-none"
                        aria-hidden="true"
                      >
                        &rdquo;
                      </span>
                    </div>

                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed line-clamp-4">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-full ${tone} font-bold text-xs flex items-center justify-center shrink-0`}
                    >
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 flex items-center gap-1 truncate">
                        <span className="truncate">{item.name}</span>
                        <BadgeCheck className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">{item.trek}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonials"
            className="hidden sm:flex w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm text-sky-600 hover:bg-sky-500 hover:text-white items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Prev/Next + Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous page"
            className="sm:hidden w-8 h-8 rounded-full bg-white border border-slate-200 text-sky-600 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const active = idx === pageIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPageIndex(idx)}
                  aria-label={`Show testimonial group ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-5 bg-sky-500' : 'w-2 bg-sky-200 hover:bg-sky-300'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next page"
            className="sm:hidden w-8 h-8 rounded-full bg-white border border-slate-200 text-sky-600 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
