import React from 'react';
import {
  Compass,
  ArrowRight,
  Users,
  MapPin,
  Award,
  ShieldCheck,
  Leaf,
  HeartHandshake,
  Star,
} from 'lucide-react';
import { IMAGES, PageType } from '../data/trekData';

interface AboutViewProps {
  onNavigate: (page: PageType, categoryTitle?: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const stats = [
    { value: '10,000+', label: 'Happy Travelers', icon: <Users className="w-4 h-4 text-sky-500" /> },
    { value: '101', label: 'BD Destinations', icon: <MapPin className="w-4 h-4 text-sky-500" /> },
    { value: '8', label: 'Divisions Covered', icon: <Award className="w-4 h-4 text-sky-500" /> },
    { value: '99.8%', label: 'Safety Record', icon: <ShieldCheck className="w-4 h-4 text-sky-500" /> },
  ];

  const principles = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-sky-500" />,
      title: 'Uncompromised Safety',
      desc: 'Every trek and guided tour is equipped with full safety gear, medical kits, GPS tracking, and certified wilderness first responders.',
    },
    {
      icon: <Leaf className="w-5 h-5 text-emerald-500" />,
      title: 'Leave No Trace',
      desc: 'We strictly practice zero-waste travel. We carry back all non-biodegradable waste and actively support local environmental conservation.',
    },
    {
      icon: <Users className="w-5 h-5 text-sky-500" />,
      title: 'Curated Group Experiences',
      desc: 'We optimize group sizes so every traveler receives personalized guide attention, camaraderie, authentic local moments, and comfort.',
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-amber-500" />,
      title: 'Local Community Support',
      desc: 'We partner with local guides, home-stays, porters, and drivers at fair wages with insurance, equipment allowance, and mutual respect.',
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Scenic Mountain Hero */}
      <section className="relative bg-slate-950 text-white py-20 sm:py-28 overflow-hidden">
        <img
          src={IMAGES.winter}
          alt="Pothik Bangladesh mountain valley"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-900/50 to-slate-950/85" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Discover Our Story</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight [text-wrap:balance]">
            We Live For <span className="text-sky-400">Exploring Bangladesh</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Pothik is built for passionate travelers and explorers across Bangladesh. From
            Bandarban summits, Sajek clouds, and Sylhet haors to Barishal floating markets,
            Rajshahi heritage, and the Sundarbans, we curate safe journeys across all 8 divisions.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('packages', 'All Destinations')}
              className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Explore All 101 Destinations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* Floating 4-Stat Strip */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-12 relative z-20">
        <div className="rounded-2xl bg-slate-100 shadow-xl border border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-5 sm:p-6 text-center">
              <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center mx-auto mb-2">
                {s.icon}
              </div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                {s.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Crafting Safe & Soulful Travel Experiences */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-sky-50 text-sky-600 text-[11px] font-bold uppercase tracking-wider">
              About Pothik
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Crafting Safe &amp; Soulful Travel{' '}
              <span className="text-sky-500">Experiences</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Founded by travel and outdoors enthusiasts, Pothik began with a simple belief: every
              corner of Bangladesh holds timeless beauty for those who travel with respect and
              curiosity. We build experiences where safety, local community dignity, and
              eco-sustainability come first.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether you are visiting Lalbagh Fort in Dhaka, cruising Tanguar Haor in Sylhet,
              exploring Mahasthangarh in Bogura, or sailing Kuakata in Barishal, our operations team
              and local trail guides prepare every detail with care.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-slate-200 p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    100% Certified Guides
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Trained tour leaders and expedition guides
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Eco-Friendly Travel
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Strict Leave No Trace environmental policy
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Staggered Dual Photo Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4 items-start">
              <div className="rounded-2xl overflow-hidden shadow-lg h-72 sm:h-80 mt-6">
                <img
                  src={IMAGES.spring}
                  alt="Alpine valley trek trail"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg h-72 sm:h-80">
                <img
                  src={IMAGES.winter}
                  alt="High altitude snowy mountain peaks"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:left-1/2 sm:-translate-x-1/2 rounded-xl bg-slate-900/95 text-white px-4 py-2.5 shadow-xl border border-slate-700 inline-flex items-center justify-center gap-2 text-xs font-semibold sm:whitespace-nowrap max-w-full text-center">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
              <span>4.9/5 Rating Across 2,000+ Verified Travelers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              Our Core Principles
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              The values that guide every destination we pick, every leader we hire, and every
              itinerary we curate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {principles.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs"
              >
                <div className="w-11 h-11 rounded-xl bg-sky-50 flex items-center justify-center mb-4">
                  {p.icon}
                </div>
                <h3 className="font-display text-base font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blue CTA Banner */}
      <section className="py-14 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#1D9BF0] to-[#0EA5E9] p-8 sm:p-14 text-center text-white shadow-xl">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ready To Explore Your Next Destination?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-sky-50 max-w-xl mx-auto">
            Join Pothik on our upcoming departures across all 8 divisions of Bangladesh. Safe,
            curated, and memories for a lifetime.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('packages', 'All Destinations')}
              className="px-6 py-3 rounded-xl bg-white text-sky-600 hover:bg-sky-50 text-sm font-bold transition-colors cursor-pointer"
            >
              Browse All 101 Destinations
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl bg-slate-950 hover:bg-slate-900 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
