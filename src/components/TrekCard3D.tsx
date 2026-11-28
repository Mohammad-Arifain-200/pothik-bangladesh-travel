import React, { useState } from 'react';
import { RotateCw, Calendar, MapPin, TrendingUp, Compass, ArrowRight } from 'lucide-react';
import { TrekPackage } from '../data/trekData';

interface TrekCard3DProps {
  pkg: TrekPackage;
  onExplore: (pkg: TrekPackage) => void;
}

export const TrekCard3D: React.FC<TrekCard3DProps> = ({ pkg, onExplore }) => {
  const [flipped, setFlipped] = useState(false);

  const divisionShort = pkg.category.replace(' Division', '');

  return (
    <div
      className="group perspective-1000 h-[370px] w-full"
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 ease-out preserve-3d ${
          flipped ? 'rotate-y-180' : 'group-hover:rotate-y-180'
        }`}
      >
        {/* FRONT FACE */}
        <div
          onClick={() => setFlipped(true)}
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-slate-900 shadow-sm border border-slate-200/80 cursor-pointer"
        >
          <img
            src={pkg.image}
            alt={`${pkg.title} in ${pkg.district}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className={`w-full h-full ${pkg.imageClass} transition-transform duration-1000 ease-out group-hover:scale-105`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-slate-950/30" />

          {/* Top Bar */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <span className="px-2.5 py-1 rounded-full bg-white text-sky-600 text-[11px] font-bold shadow-xs inline-flex items-center gap-1 min-w-0 max-w-full">
                <MapPin className="w-3 h-3 shrink-0" />
                <span className="truncate">{pkg.district}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFlipped(true);
              }}
              aria-label={`View quick specs for ${pkg.title}`}
              className="w-8 h-8 rounded-full bg-white/25 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white/40 transition-colors cursor-pointer shrink-0"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Content */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h3 className="font-display text-lg font-bold leading-snug mb-0.5 line-clamp-1">
              {pkg.title}
            </h3>
            <p className="text-xs text-slate-300 line-clamp-1 mb-3">{pkg.tagline}</p>

            <div className="flex items-end justify-between gap-2 pt-2 border-t border-white/15">
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-slate-300 font-medium">
                  Starting From
                </span>
                <span className="text-xl font-extrabold text-white tabular-nums">
                  ৳{pkg.price.toLocaleString('en-BD')}
                </span>
              </div>
              <div className="text-right bg-white/10 backdrop-blur-sm border border-white/15 rounded-lg px-2.5 py-1">
                <span className="block text-[10px] text-slate-300">Division</span>
                <span className="block text-xs font-semibold text-sky-300 whitespace-nowrap">
                  {divisionShort}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          onClick={() => setFlipped(false)}
          className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl overflow-hidden bg-[#0A1120] text-white p-5 flex flex-col justify-between shadow-xl border border-slate-800 cursor-pointer"
        >
          <div>
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-display text-base font-bold text-white leading-snug line-clamp-1">
                {pkg.title}
              </h3>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFlipped(false);
                }}
                aria-label={`Flip ${pkg.title} back`}
                className="w-7 h-7 rounded-full bg-slate-800/80 text-slate-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">
              {pkg.description}
            </p>

            {/* 2x2 Spec Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-0.5">
                  <MapPin className="w-3 h-3 text-sky-400" />
                  <span>District</span>
                </div>
                <p className="text-xs font-bold text-white truncate">{pkg.district}</p>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-0.5">
                  <Compass className="w-3 h-3 text-sky-400" />
                  <span>Division</span>
                </div>
                <p className="text-xs font-bold text-sky-400 truncate">{divisionShort}</p>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-0.5">
                  <Calendar className="w-3 h-3 text-sky-400" />
                  <span>Duration</span>
                </div>
                <p className="text-xs font-bold text-white tabular-nums">{pkg.duration}</p>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-0.5">
                  <TrendingUp className="w-3 h-3 text-sky-400" />
                  <span>Level</span>
                </div>
                <p className="text-xs font-bold text-white">{pkg.difficulty}</p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/90">
            <div className="flex items-baseline justify-between mb-3">
              <div>
                <span className="block text-[10px] text-slate-400">Starting From</span>
                <span className="text-lg font-extrabold text-sky-400 tabular-nums">
                  ৳{pkg.price.toLocaleString('en-BD')}
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Per Person</span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExplore(pkg);
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-sky-500/20"
            >
              <span>Explore Destination</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
