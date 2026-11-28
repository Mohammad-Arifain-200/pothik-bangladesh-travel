import React from 'react';

interface BrandLogoProps {
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ onClick, size = 'md' }) => {
  const iconSize = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg"
      aria-label="Pothik Home"
    >
      <div
        className={`${iconSize} rounded-xl border border-slate-200 bg-white shadow-xs flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-105`}
      >
        <img
          src="/assets/aistudio/Gemini_Generated_Image_x1d10hx1d10hx1d1_25baf343.jpg"
          alt="Pothik logo"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="leading-none whitespace-nowrap shrink-0">
        <div className="flex items-baseline gap-1">
          <span className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Pothik
          </span>
        </div>
        <p className="text-[10px] font-semibold text-emerald-700 tracking-wide mt-0.5">
          Explore Bangladesh
        </p>
      </div>
    </button>
  );
};
