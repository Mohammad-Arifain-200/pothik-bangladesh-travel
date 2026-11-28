import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Compass, MapPin, ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { GLOBE_ITEMS } from '../data/trekData';

export const AdventureGlobe: React.FC = () => {
  const total = GLOBE_ITEMS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedTile, setSelectedTile] = useState<(typeof GLOBE_ITEMS)[0] | null>(null);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const pointerStartX = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isCompactViewport = viewportWidth < 640;
  const isTabletViewport = viewportWidth >= 640 && viewportWidth < 1024;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !isAutoPlaying || isHovered || selectedTile) return;

    const timer = window.setInterval(() => {
      goNext();
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, selectedTile, goNext]);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 45) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  // Compute shortest circular signed offset in [-total/2, total/2]
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const activeItem = GLOBE_ITEMS[activeIndex];

  return (
    <section
      className="py-16 sm:py-24 bg-white overflow-hidden"
      onKeyDown={handleKeyDown}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-500 mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Adventure Gallery</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Moments That Inspire
              <span className="block text-sky-500">Every Adventure</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
              Swipe through breathtaking landscapes, heritage landmarks, and unforgettable trails
              across all 8 divisions captured by Pothik travelers across Bangladesh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8 shrink-0">
            <div>
              <span className="block font-display text-2xl font-extrabold text-sky-500 tabular-nums">
                10K+
              </span>
              <span className="text-xs text-slate-500">Happy Travelers</span>
            </div>
            <div>
              <span className="block font-display text-2xl font-extrabold text-sky-500 tabular-nums">
                8
              </span>
              <span className="text-xs text-slate-500">BD Divisions</span>
            </div>
            <div>
              <span className="block font-display text-2xl font-extrabold text-sky-500 tabular-nums">
                101
              </span>
              <span className="text-xs text-slate-500">Destinations</span>
            </div>
          </div>
        </div>

        {/* 3D Coverflow Slider Stage */}
        <div
          className="relative mx-auto max-w-6xl select-none"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          {/* Ambient Glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] rounded-full bg-sky-100/60 blur-3xl"
            aria-hidden="true"
          />

          <div
            className="relative h-[340px] sm:h-[395px] lg:h-[430px] flex items-center justify-center touch-pan-y"
            style={{ perspective: '1250px' }}
          >
            {GLOBE_ITEMS.map((item, idx) => {
              const offset = getOffset(idx);
              const absOffset = Math.abs(offset);

              // Render nearby slides cleanly for smooth transitions
              if (absOffset > 3) return null;

              const isCenter = offset === 0;
              const stepX = isCompactViewport ? 112 : isTabletViewport ? 145 : 175;
              const translateX = offset * stepX;
              const translateZ = -absOffset * (isCompactViewport ? 85 : 95);
              const rotateY = offset === 0 ? 0 : offset > 0 ? -34 : 34;
              const scale = isCenter ? 1 : Math.max(0.68, 1 - absOffset * 0.12);
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.88 : absOffset === 2 ? 0.62 : 0.35;
              const zIndex = 40 - absOffset * 10;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (isCenter) {
                      setSelectedTile(item);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  style={{
                    transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                    transformStyle: 'preserve-3d',
                  }}
                  aria-label={isCenter ? `Expand ${item.title}` : `Slide to ${item.title}`}
                  className={`absolute w-[230px] sm:w-[280px] lg:w-[320px] h-[305px] sm:h-[355px] lg:h-[385px] rounded-3xl overflow-hidden transition-all duration-700 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    isCenter
                      ? 'shadow-[0_25px_60px_-15px_rgba(15,23,42,0.45)] ring-2 ring-white border border-slate-200/80'
                      : 'shadow-xl border border-white/70 brightness-90 hover:brightness-100'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={`${item.title}, ${item.location}`}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className={`w-full h-full object-cover ${item.pos}`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-300 ${
                      isCenter
                        ? 'from-slate-950/90 via-slate-950/20 to-transparent opacity-100'
                        : 'from-slate-950/80 via-slate-950/25 to-slate-950/10 opacity-90'
                    }`}
                  />

                  <div className="absolute inset-x-4 bottom-4 text-left text-white">
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-sky-200 mb-1.5">
                      <MapPin className="w-3 h-3 text-sky-300" />
                      <span>{item.location}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-xl font-bold leading-snug line-clamp-1">
                      {item.title}
                    </h3>
                  </div>
                </button>
              );
            })}

            {/* Left / Right Controls */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-1 sm:left-4 z-50 w-11 h-11 rounded-full bg-white/95 hover:bg-sky-500 text-slate-800 hover:text-white shadow-lg border border-slate-200/80 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-1 sm:right-4 z-50 w-11 h-11 rounded-full bg-white/95 hover:bg-sky-500 text-slate-800 hover:text-white shadow-lg border border-slate-200/80 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Controls & Progress Dots */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <span className="tabular-nums text-sky-600 font-bold">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span aria-hidden="true">&middot;</span>
              <span className="text-slate-900 font-bold">{activeItem.title}</span>
              <span className="text-slate-400">({activeItem.location})</span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              {GLOBE_ITEMS.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to ${item.title}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active ? 'w-7 bg-sky-500' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((v) => !v)}
              aria-label={isAutoPlaying ? 'Pause autoplay' : 'Resume autoplay'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-sky-500" />
                  <span>Auto</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-sky-500" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>

          {/* Full Photo Lightbox Modal on Center Click */}
          {selectedTile && (
            <div
              className="fixed inset-0 z-[120] flex items-start sm:items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4 overflow-y-auto"
              onClick={() => setSelectedTile(null)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg rounded-3xl overflow-hidden bg-white shadow-2xl border border-slate-200 my-auto animate-[fadeIn_0.2s_ease-out]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedTile(null)}
                  aria-label="Close photo preview"
                  className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-slate-950/70 text-white hover:bg-slate-950 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="h-80 sm:h-96 w-full overflow-hidden bg-slate-900">
                  <img
                    src={selectedTile.image}
                    alt={selectedTile.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${selectedTile.pos}`}
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {selectedTile.title}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-sky-500" />
                      <span>{selectedTile.location}, Bangladesh</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTile(null)}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
