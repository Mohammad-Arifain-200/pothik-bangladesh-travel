import React, { useEffect, useRef, useState } from 'react';
import { Snowflake, CloudRain, Flower2, Sun, Mouse } from 'lucide-react';
import { SeasonType } from '../data/trekData';

interface HeroSectionProps {
  onScrollToExplore: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  vRot: number;
  color: string;
  length?: number;
}

const PETAL_COLORS = ['#F472B6', '#FB7185', '#FBBF24', '#F9A8D4', '#FDE047', '#C084FC'];

const HERO_IMAGE = '/assets/aistudio/Misty_Mountain_Valley_Hiker_5ce0739e.png';

const SEASON_STYLE: Record<
  SeasonType,
  {
    overlay: string;
    imgFilter: string;
  }
> = {
  monsoon: {
    overlay: 'from-slate-950/60 via-slate-900/20 to-slate-950/75',
    imgFilter: 'brightness-100 saturate-105',
  },
  winter: {
    overlay: 'from-sky-950/60 via-slate-900/20 to-slate-950/75',
    imgFilter: 'brightness-95 saturate-90 contrast-105',
  },
  blossom: {
    overlay: 'from-slate-950/55 via-rose-950/15 to-slate-950/70',
    imgFilter: 'brightness-105 saturate-115',
  },
  summer: {
    overlay: 'from-slate-950/55 via-amber-950/15 to-slate-950/70',
    imgFilter: 'brightness-105 saturate-115 sepia-[0.08]',
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToExplore }) => {
  const [season, setSeason] = useState<SeasonType>('monsoon');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const createParticles = (): Particle[] => {
      if (season === 'winter') {
        return Array.from({ length: 75 }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: 0.45 + Math.random() * 0.75,
          size: 1.5 + Math.random() * 2.5,
          alpha: 0.3 + Math.random() * 0.45,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.01,
          color: '#FFFFFF',
        }));
      }
      if (season === 'monsoon') {
        return Array.from({ length: 70 }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: -0.9 - Math.random() * 0.6,
          vy: 4.4 + Math.random() * 2.4,
          size: 0.8 + Math.random() * 0.7,
          length: 10 + Math.random() * 10,
          alpha: 0.14 + Math.random() * 0.2,
          rotation: 0,
          vRot: 0,
          color: '#E2E8F0',
        }));
      }
      if (season === 'blossom') {
        return Array.from({ length: 38 }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0.3 + Math.random() * 0.6,
          vy: 0.55 + Math.random() * 0.75,
          size: 4.5 + Math.random() * 4.5,
          alpha: 0.6 + Math.random() * 0.3,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.025,
          color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        }));
      }
      return Array.from({ length: 34 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.15 - Math.random() * 0.25,
        size: 1.8 + Math.random() * 3,
        alpha: 0.2 + Math.random() * 0.38,
        rotation: 0,
        vRot: 0,
        color: '#FDE68A',
      }));
    };

    const particles = createParticles();

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      if (season === 'summer') {
        const grad = ctx.createRadialGradient(
          width * 0.78,
          height * 0.14,
          10,
          width * 0.78,
          height * 0.14,
          width * 0.55
        );
        grad.addColorStop(0, 'rgba(253, 224, 71, 0.2)');
        grad.addColorStop(0.5, 'rgba(251, 191, 36, 0.06)');
        grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (season === 'winter') {
          p.x += Math.sin(p.y * 0.012) * 0.22;
        } else if (season === 'blossom') {
          p.x += Math.sin(p.y * 0.015 + p.rotation) * 0.32;
        }

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.y < -25 && season === 'summer') {
          p.y = height + 15;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.globalAlpha = p.alpha;

        if (season === 'monsoon') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.4, p.y + (p.length || 14));
          ctx.stroke();
        } else if (season === 'blossom') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [season]);

  const seasonButtons: { id: SeasonType; label: string; icon: React.ReactNode; activeClasses: string }[] = [
    {
      id: 'winter',
      label: 'Winter Mist',
      icon: <Snowflake className="w-4 h-4" />,
      activeClasses: 'bg-sky-500 text-white shadow-md shadow-sky-500/40',
    },
    {
      id: 'monsoon',
      label: 'Monsoon Breeze',
      icon: <CloudRain className="w-4 h-4" />,
      activeClasses: 'bg-emerald-500 text-white shadow-md shadow-emerald-500/40',
    },
    {
      id: 'blossom',
      label: 'Spring Blossom',
      icon: <Flower2 className="w-4 h-4" />,
      activeClasses: 'bg-pink-500 text-white shadow-md shadow-pink-500/40',
    },
    {
      id: 'summer',
      label: 'Golden Sun',
      icon: <Sun className="w-4 h-4" />,
      activeClasses: 'bg-amber-500 text-white shadow-md shadow-amber-500/40',
    },
  ];

  const activeStyle = SEASON_STYLE[season];

  return (
    <section
      className="relative w-full h-[calc(100svh-64px)] md:h-[calc(100svh-72px)] min-h-[520px] sm:min-h-[580px] max-h-[900px] overflow-hidden bg-slate-950 select-none"
      aria-label="Pothik Hero"
    >
      {/* Uploaded Bangladesh Misty Valley Hiker Image */}
      <img
        src={HERO_IMAGE}
        alt="Pothik explorer overlooking misty Bangladesh mountain valley and river"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover object-[31%_center] lg:object-center transition-all duration-1000 ease-out ${activeStyle.imgFilter}`}
      />

      {/* Contrast Scrim */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${activeStyle.overlay} transition-colors duration-1000`}
      />

      {/* Calm Weather Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* Hero Center Headline */}
      <div className="relative z-20 h-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-start pt-12 sm:pt-24 text-center">
        <h1 className="font-display font-extrabold tracking-tight leading-[1.08] text-[clamp(2rem,7.8vw,3.75rem)] text-white drop-shadow-[0_4px_26px_rgba(2,6,23,0.65)] [text-wrap:balance]">
          Explore the Untouched
          <span className="block font-script font-bold text-[clamp(2.5rem,9.8vw,4.65rem)] leading-[1.06] bg-gradient-to-r from-sky-200 via-white to-emerald-200 bg-clip-text text-transparent mt-1 drop-shadow-[0_4px_20px_rgba(2,6,23,0.6)]">
            Beauty of Bengal
          </span>
        </h1>
        <div
          className="mt-4 w-20 sm:w-24 h-0.5 rounded-full bg-gradient-to-r from-transparent via-sky-300/85 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Bottom Left: Scroll To Explore */}
      <button
        type="button"
        onClick={onScrollToExplore}
        aria-label="Scroll to explore destinations"
        className="absolute left-3.5 sm:left-8 bottom-5 sm:bottom-6 z-30 inline-flex items-center gap-2.5 text-white/90 hover:text-white transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg p-1 sm:px-2 sm:py-1.5"
      >
        <span className="w-9 h-9 sm:w-7 sm:h-7 rounded-full border border-white/40 bg-black/35 backdrop-blur-sm flex items-center justify-center group-hover:border-sky-400 transition-colors">
          <Mouse className="w-4 h-4 sm:w-3.5 sm:h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
        </span>
        <span className="hidden md:inline text-[11px] font-semibold uppercase tracking-[0.18em] drop-shadow">
          SCROLL TO EXPLORE
        </span>
      </button>

      {/* Bottom Center: 4-Season Interactive Dock */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/15 shadow-2xl"
        role="group"
        aria-label="Hero season weather switcher"
      >
        {seasonButtons.map((btn) => {
          const isActive = season === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => setSeason(btn.id)}
              title={btn.label}
              aria-label={btn.label}
              aria-pressed={isActive}
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                isActive
                  ? btn.activeClasses
                  : 'text-white/75 hover:text-white hover:bg-white/15'
              }`}
            >
              {btn.icon}
            </button>
          );
        })}
      </div>
    </section>
  );
};
