import React, { useState } from 'react';
import { MapPin, Phone, Mail, X } from 'lucide-react';
import { PageType } from '../data/trekData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageType, categoryTitle?: string) => void;
  onSelectTrekSlug: (slug: string) => void;
}

type PolicyKey = 'terms' | 'cancellation' | 'privacy' | null;

const POLICY_CONTENT: Record<Exclude<PolicyKey, null>, { title: string; body: string[] }> = {
  terms: {
    title: 'Terms & Conditions',
    body: [
      'Participants must carry a valid NID or passport and follow Pothik coordinator guidelines throughout the trip.',
      'Pothik reserves the right to adjust routes or timings based on weather advisories and forest/local permits.',
    ],
  },
  cancellation: {
    title: 'Cancellation & Refund Policy',
    body: [
      'Cancel 7+ days before departure for a 75% refund or 100% future trip credit; 3–6 days prior for 50% credit.',
      'Within 48 hours of departure, seat transfers to another traveler remain open with 24h notice.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Pothik uses contact and emergency details solely for trip transport, permits, and booking updates.',
      'We never share traveler details with third-party marketers. Reach us at support@pothik.bd.',
    ],
  },
};

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectTrekSlug }) => {
  const [activePolicy, setActivePolicy] = useState<PolicyKey>(null);

  const quickLinks: { label: string; page: PageType }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Packages', page: 'packages' },
    { label: 'Blogs', page: 'blogs' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  const topPlaces = [
    { label: 'Lalbagh Fort', slug: 'lalbagh-fort' },
    { label: 'Sajek Valley', slug: 'sajek-valley' },
    { label: 'Tanguar Haor', slug: 'tanguar-haor' },
    { label: 'Sundarbans', slug: 'sundarbans' },
    { label: 'Kuakata Beach', slug: 'kuakata-sea-beach' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-sky-50/35 via-white to-white mt-14">
      {/* Crisp Sky-Blue Trail Horizon Line */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-sky-200/70 via-[#0EA5E9] to-sky-200/70"
        aria-hidden="true"
      />

      {/* Animated Walking Hiker Along the Horizon Line */}
      <div
        className="pointer-events-none absolute -top-12 left-0 right-0 h-12 overflow-hidden z-20"
        aria-hidden="true"
      >
        <div className="animate-hiker-track h-full flex items-end">
          <div className="animate-hiker-bob">
            <svg width="38" height="48" viewBox="0 0 46 58" fill="none" className="block">
              {/* Front Trekking Pole (far hand) */}
              <g className="animate-hiker-pole" style={{ transformOrigin: '34px 24px' }}>
                <line x1="35" y1="23" x2="32.5" y2="53.5" stroke="#3F3F46" strokeWidth="1.25" strokeLinecap="round" />
                <rect x="34.2" y="22.2" width="1.8" height="3.2" rx="0.7" fill="#18181B" />
              </g>

              {/* Far / Front Arm (extended forward) */}
              <path
                d="M25.5 18.5 L30.5 22.8 L34.5 24"
                stroke="#84CC16"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="35.2" cy="24" r="1.6" fill="#F4B284" />

              {/* Back Leg + Boot */}
              <g className="animate-hiker-leg-back" style={{ transformOrigin: '22px 32px' }}>
                <path
                  d="M22 32 L17.5 54"
                  stroke="#3B2C22"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                {/* Back Boot */}
                <path
                  d="M14.8 54 C14.8 52.8 18.5 52.5 20.8 54.4 L21.2 57.2 L14.5 56.2 Z"
                  fill="#44352E"
                />
                <path d="M14.5 56.2 L21.2 57.2" stroke="#78716C" strokeWidth="1.1" strokeLinecap="round" />
              </g>

              {/* Front Leg + Boot */}
              <g className="animate-hiker-leg-front" style={{ transformOrigin: '24.5px 32px' }}>
                <path
                  d="M24.5 32 L24.8 54.2"
                  stroke="#4B382C"
                  strokeWidth="5.4"
                  strokeLinecap="round"
                />
                {/* Front Boot */}
                <path
                  d="M22.2 54 C22.2 52.8 25.8 52.8 28.6 55.2 L28.6 57.5 L22 57.5 Z"
                  fill="#3A2D26"
                />
                <path d="M22 57.5 L28.6 57.5" stroke="#78716C" strokeWidth="1.1" strokeLinecap="round" />
              </g>

              {/* Tall Brown Expedition Backpack */}
              <path
                d="M18.5 12.5 C15 12.5 13 16 12.2 22.5 L10.8 30.5 C10.6 32.5 12.5 34.5 15.8 34.5 L19.2 31 Z"
                fill="#4E3B2E"
              />
              {/* Rolled Grey Top Sleeping Pack */}
              <ellipse cx="19.5" cy="12" rx="3.4" ry="3.2" fill="#8C7E70" />
              {/* Backpack Side Pocket & Straps */}
              <rect x="13" y="22.5" width="3.8" height="6.8" rx="1.2" fill="#78716C" opacity="0.7" />
              <line x1="12.5" y1="34.2" x2="17" y2="35.2" stroke="#A8A29E" strokeWidth="1.2" strokeLinecap="round" />

              {/* Lime-Green Fleece Jacket & High Collar */}
              <path
                d="M19.5 12.5 L24 12.5 L26.5 18 L25.5 32.5 C23 33.4 19 33.2 16.8 31.8 L17.5 19 Z"
                fill="#9BE02C"
              />
              <path
                d="M22.5 13 L25.8 18.5 L24.2 32.5"
                stroke="#7EC418"
                strokeWidth="1.4"
                strokeLinecap="round"
              />

              {/* Backpack Shoulder & Waist Straps */}
              <path d="M20.5 14 L24.5 19.5" stroke="#291E17" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M18 28.5 L22.5 23.5" stroke="#291E17" strokeWidth="1.4" strokeLinecap="round" />

              {/* Near Arm Holding Rear Trekking Pole */}
              <path
                d="M21 17.5 L22.5 23.5 L26.8 25.8"
                stroke="#8CD222"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="27.5" cy="25.8" r="1.65" fill="#FDBA74" />

              {/* Rear Trekking Pole (held by near hand) */}
              <g className="animate-hiker-pole-back" style={{ transformOrigin: '27.5px 26px' }}>
                <line x1="27.5" y1="25" x2="18" y2="55.5" stroke="#52525B" strokeWidth="1.25" strokeLinecap="round" />
                <rect x="26.8" y="24.2" width="1.8" height="3" rx="0.7" fill="#18181B" />
              </g>

              {/* Head, Hair, Sunglasses & Beard (Profile Facing Right) */}
              <circle cx="24.5" cy="8.8" r="3.6" fill="#F4B284" />
              {/* Hair */}
              <path
                d="M21 8.5 C20.8 5.2 24.5 4.2 27.6 6.2 C26.4 6.5 24.5 6.8 23.2 8.2 Z"
                fill="#4A3425"
              />
              {/* Beard & Jawline */}
              <path
                d="M23 10 C24 12.8 27.2 12.8 28 10.2 L26.5 10.6 L24.6 10.2 Z"
                fill="#4A3425"
              />
              {/* Sunglasses */}
              <rect x="25.2" y="7.4" width="3" height="1.35" rx="0.5" fill="#1E293B" />
              <line x1="23.2" y1="7.8" x2="25.4" y2="7.9" stroke="#1E293B" strokeWidth="0.9" />
            </svg>
          </div>
        </div>
      </div>

      {/* Compact Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-3">
            <BrandLogo onClick={() => onNavigate('home')} size="sm" />
            <p className="text-xs text-slate-600 leading-relaxed max-w-xs">
              Curated tours and trails across all 8 divisions of Bangladesh.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:text-sky-600 hover:border-sky-300 flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:text-sky-600 hover:border-sky-300 flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:text-sky-600 hover:border-sky-300 flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold text-slate-900 mb-3">Explore</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.page)}
                    className="text-xs text-slate-600 hover:text-sky-600 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold text-slate-900 mb-3">Top Destinations</h3>
            <ul className="space-y-2">
              {topPlaces.map((trek) => (
                <li key={trek.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectTrekSlug(trek.slug)}
                    className="text-xs text-slate-600 hover:text-sky-600 transition-colors cursor-pointer text-left"
                  >
                    {trek.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold text-slate-900 mb-3">Contact</h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                <span>Banani, Dhaka 1213</span>
              </li>
              <li>
                <a
                  href="tel:+8801711004529"
                  className="flex items-center gap-2 hover:text-sky-600 transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>+880 1711-004529</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@pothik.bd"
                  className="flex items-center gap-2 hover:text-sky-600 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>support@pothik.bd</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Compact Legal Strip */}
      <div className="border-t border-slate-100 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; 2026 Pothik. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setActivePolicy('terms')}
              className="hover:text-slate-800 transition-colors cursor-pointer"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('cancellation')}
              className="hover:text-slate-800 transition-colors cursor-pointer"
            >
              Refund Policy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('privacy')}
              className="hover:text-slate-800 transition-colors cursor-pointer"
            >
              Privacy
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivePolicy(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200"
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
              <h4 className="font-display text-base font-bold text-slate-900">
                {POLICY_CONTENT[activePolicy].title}
              </h4>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-3 space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {POLICY_CONTENT[activePolicy].body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
