import React, { useMemo, useState } from 'react';
import {
  HelpCircle,
  Search,
  ChevronDown,
  Send,
  Compass,
  ShieldCheck,
  CalendarCheck,
  Backpack,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';
import { FAQS, FaqItem } from '../data/trekData';

interface FaqSectionProps {
  onContactClick: () => void;
  variant?: 'home' | 'contact';
}

type FaqFilter = 'All' | FaqItem['category'];

export const FaqSection: React.FC<FaqSectionProps> = ({
  onContactClick,
  variant = 'home',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FaqFilter>('All');
  const [openId, setOpenId] = useState<string>('');

  const filteredFaqs = useMemo(() => {
    const base = FAQS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
    return variant === 'home' && !searchQuery.trim() && activeCategory === 'All'
      ? base.slice(0, 10)
      : base;
  }, [activeCategory, searchQuery, variant]);

  const categoryIcon = (cat: FaqItem['category']) => {
    switch (cat) {
      case 'General':
        return { icon: Compass, cls: 'bg-sky-100 text-sky-600' };
      case 'Booking':
        return { icon: CalendarCheck, cls: 'bg-indigo-100 text-indigo-600' };
      case 'Safety':
        return { icon: ShieldCheck, cls: 'bg-emerald-100 text-emerald-600' };
      case 'Gear':
        return { icon: Backpack, cls: 'bg-amber-100 text-amber-700' };
      case 'Cancellation':
        return { icon: RefreshCw, cls: 'bg-rose-100 text-rose-600' };
    }
  };

  if (variant === 'contact') {
    return (
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-600 text-xs font-semibold mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">
              Have Questions Before Reaching Out?
            </h2>
          </div>

          <div className="relative max-w-xl mx-auto mb-6">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search FAQ topics (e.g. booking, refund, gear)..."
              aria-label="Search frequently asked questions"
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-500 shadow-xs"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {(['All', 'General', 'Booking', 'Safety', 'Gear', 'Cancellation'] as FaqFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    activeCategory === cat
                      ? 'bg-sky-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              const { icon: Icon, cls } = categoryIcon(faq.category);
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${cls}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm font-semibold text-slate-900">{faq.question}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-sky-500' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pl-15 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* FAQ Sky-Blue Rounded Showcase Card (Matching Screenshot 3) */}
        <div className="relative rounded-3xl overflow-hidden border border-sky-100 bg-gradient-to-br from-sky-50/90 via-white to-sky-100/70 px-5 sm:px-10 py-10 sm:py-14 shadow-xs">
          {/* Top-left subtle airplane graphic */}
          <svg
            className="pointer-events-none hidden lg:block absolute top-14 left-40 w-36 h-16 text-sky-300"
            viewBox="0 0 150 64"
            fill="none"
            aria-hidden="true"
          >
            <path d="M5 56 C48 48, 84 28, 120 16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d="M136 9 L121 15 L127 18 L128 24 L136 9 Z" fill="#0EA5E9" />
          </svg>

          {/* Bottom-right river hill silhouette */}
          <svg
            className="pointer-events-none hidden md:block absolute bottom-0 right-0 w-72 h-36 text-sky-200/55"
            viewBox="0 0 320 150"
            fill="none"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M30,150 Q110,80 185,120 T320,75 L320,150 Z"
            />
          </svg>

          {/* Centered Heading */}
          <div className="relative z-10 text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100 text-sky-600 text-xs font-semibold mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Got Questions? <span className="text-sky-500">We&apos;ve Got Answers</span>
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Find answers to common questions about our trekking adventures, travel itineraries,
              booking process, safety guidelines, and gear recommendations.
            </p>
          </div>

          {/* Left Polaroid Visual + Right 2-Column Pill Accordions */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Tilted Polaroid Photo Card */}
            <div className="lg:col-span-3 flex items-center justify-center">
              <div className="relative -rotate-3 hover:rotate-0 transition-transform duration-500 w-52 sm:w-56 bg-white p-3 pb-4 rounded-xl shadow-xl border border-slate-100">
                <div className="h-44 rounded-lg overflow-hidden bg-slate-100">
                  <img
                    src="/assets/places/sajek-valley.jpg"
                    alt="Scenic hills of Sajek Valley, Bangladesh"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <p className="mt-3 text-center font-script text-xl font-bold text-slate-800">
                  Ask. Explore. Travel.
                </p>

                {/* Blue Question Speech Badge */}
                <div
                  className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-sky-500 text-white shadow-lg flex items-center justify-center font-display font-extrabold text-lg"
                  aria-hidden="true"
                >
                  ?
                </div>
              </div>
            </div>

            {/* 2-Column Clean White Accordion Rows */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                const { icon: Icon, cls } = categoryIcon(faq.category);
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl bg-white/95 border transition-all duration-300 shadow-xs ${
                      isOpen ? 'border-sky-300 shadow-sm' : 'border-slate-200/80 hover:border-sky-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3 flex items-center justify-between gap-2.5 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${cls}`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs sm:text-[13px] font-semibold text-slate-800 leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-sky-500' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-3.5 pt-0 pl-12 text-xs text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Scenic Banner ("Still Have Questions?") */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/60 min-h-[250px] flex items-center justify-center text-center px-6 py-14 bg-slate-950">
          <img
            src="/assets/aistudio/Misty_Mountain_Valley_Hiker_5ce0739e.png"
            alt="Pothik hiker overlooking mountain horizon"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[center_42%] opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/55 to-sky-950/75" />

          {/* Right Dashed Plane Arc */}
          <svg
            className="pointer-events-none hidden md:block absolute top-7 right-14 w-48 h-24 text-white/70"
            viewBox="0 0 200 90"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 72 C65 76, 118 46, 165 24"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path d="M185 15 L167 22 L175 26 L177 34 L185 15 Z" fill="#38BDF8" />
          </svg>

          <div className="relative z-10 max-w-xl mx-auto text-white">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-300 mb-2.5">
              <Send className="w-3.5 h-3.5" />
              <span>24/7 Traveler Support</span>
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight drop-shadow-sm">
              Still Have Questions?
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-md mx-auto">
              Our adventure experts are available 24/7 to assist you with custom itineraries, group
              discounts, or booking details.
            </p>
            <button
              type="button"
              onClick={onContactClick}
              className="mt-6 px-7 py-3 rounded-xl bg-white hover:bg-sky-50 text-slate-900 text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4 text-sky-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
