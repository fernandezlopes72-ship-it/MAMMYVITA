import React, { useEffect, useState } from 'react';
import { BackgroundThemeId } from '../config/themes';

interface AnimatedBackgroundProps {
  theme: BackgroundThemeId;
}

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ theme }) => {
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const handlePointerMove = (event: MouseEvent) => {
      const nx = (event.clientX / window.innerWidth - 0.5) * 18;
      const ny = (event.clientY / window.innerHeight - 0.5) * 18;
      setPointerOffset({ x: nx, y: ny });
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <div
        className="absolute inset-0 transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(${pointerOffset.x * 0.6}px, ${pointerOffset.y * 0.6}px, 0)`,
        }}
      >
        {theme === 'frutinhas' && <MotionFruitsLayer />}
        {theme === 'hortinha' && <MotionBotanicalLayer />}
        {theme === 'nuvens' && <MotionConstellationLayer />}
        {theme === 'aquarela' && <MotionWavesAndOrbsLayer />}
      </div>
    </div>
  );
};

/* TEMA A: Frutinhas & Medalhões em Órbita Motion */
const MotionFruitsLayer: React.FC = () => (
  <>
    {/* Orbital kinetic rings top-right */}
    <div className="mv-spin-slow absolute -top-28 -right-24 h-[380px] w-[380px] rounded-full border-2 border-dashed border-[var(--mv-accent)]/35" />
    <div className="mv-spin-reverse absolute -top-16 -right-12 h-[280px] w-[280px] rounded-full border border-[var(--mv-cta)]/25" />

    {/* Orbital kinetic rings bottom-left */}
    <div className="mv-spin-reverse absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full border-2 border-dashed border-[var(--mv-sage-deep)]/25" />
    <div className="mv-ring-pulse absolute -bottom-16 -left-10 h-[260px] w-[260px] rounded-full bg-[var(--mv-tint)]/55 blur-2xl" />

    {/* Floating motion medallions with food illustrations */}
    <div className="mv-glide-1 absolute top-[12%] left-[4%] flex h-20 w-20 items-center justify-center rounded-3xl border border-[var(--mv-accent)]/40 bg-[var(--mv-card)]/70 shadow-sm backdrop-blur-xs sm:left-[7%]">
      <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
        <path
          d="M32 14C32 10 35 7 38 6"
          stroke="var(--mv-sage-deep)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M32 14C28 11 23 11 21 13C24 16 28 16 32 14Z"
          fill="var(--mv-sage)"
        />
        <path
          d="M32 16C26 16 24 23 22 30C19 37 18 46 24 52C28 56 36 56 40 52C46 46 45 37 42 30C40 23 38 16 32 16Z"
          fill="var(--mv-tint)"
          stroke="var(--mv-cta)"
          strokeWidth="2.2"
        />
      </svg>
    </div>

    <div
      className="mv-glide-2 absolute top-[18%] right-[5%] flex h-22 w-22 items-center justify-center rounded-full border border-[var(--mv-sage-deep)]/30 bg-[var(--mv-card)]/70 shadow-sm backdrop-blur-xs sm:right-[9%]"
      style={{ animationDelay: '-3s' }}
    >
      <svg width="50" height="50" viewBox="0 0 64 64" fill="none">
        <path
          d="M32 10C24 10 18 24 18 36C18 47 24 54 32 54C40 54 46 47 46 36C46 24 40 10 32 10Z"
          fill="var(--mv-sage)"
          fillOpacity="0.6"
          stroke="var(--mv-sage-deep)"
          strokeWidth="2.2"
        />
        <circle
          cx="32"
          cy="39"
          r="8.5"
          fill="var(--mv-accent)"
          stroke="var(--mv-cta)"
          strokeWidth="2"
        />
      </svg>
    </div>

    <div
      className="mv-glide-2 absolute top-[52%] left-[3%] hidden h-16 w-16 items-center justify-center rounded-2xl border border-[var(--mv-cta)]/30 bg-[var(--mv-card)]/65 shadow-sm md:flex lg:left-[6%]"
      style={{ animationDelay: '-6s' }}
    >
      <svg width="38" height="38" viewBox="0 0 64 64" fill="none">
        <ellipse
          cx="22"
          cy="22"
          rx="9"
          ry="12"
          transform="rotate(-42 22 22)"
          fill="var(--mv-tint)"
          stroke="var(--mv-cta)"
          strokeWidth="2.4"
        />
        <path d="M29 29L50 50" stroke="var(--mv-cta)" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    </div>

    <div
      className="mv-glide-1 absolute right-[6%] bottom-[16%] flex h-20 w-20 items-center justify-center rounded-3xl border border-[var(--mv-cta)]/35 bg-[var(--mv-card)]/70 shadow-sm backdrop-blur-xs sm:right-[10%]"
      style={{ animationDelay: '-4.5s' }}
    >
      <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
        <path
          d="M32 18C26 14 15 18 15 31C15 43 23 52 29 52C31 52 32 50 32 50C32 50 33 52 35 52C41 52 49 43 49 31C49 18 38 14 32 18Z"
          fill="var(--mv-tint)"
          stroke="var(--mv-cta)"
          strokeWidth="2.2"
        />
        <path
          d="M32 18C32 13 35 9 39 8"
          stroke="var(--mv-sage-deep)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>

    <div
      className="mv-glide-2 absolute bottom-[10%] left-[12%] flex h-14 w-14 items-center justify-center rounded-full border border-[var(--mv-accent)]/40 bg-[var(--mv-tint)]/65 shadow-xs"
      style={{ animationDelay: '-8s' }}
    >
      <svg width="32" height="32" viewBox="0 0 64 64" fill="none">
        <path
          d="M14 34H50C50 45 42 52 32 52C22 52 14 45 14 34Z"
          fill="var(--mv-card)"
          stroke="var(--mv-cta)"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  </>
);

/* TEMA B: Botânica Cinética (Linhas fluídas + folhas dinâmicas) */
const MotionBotanicalLayer: React.FC = () => (
  <>
    {/* Kinetic SVG organic contour ribbons across viewport */}
    <svg
      className="absolute inset-0 h-full w-full opacity-55"
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 220C220 80 480 340 780 210C1080 80 1280 260 1540 160"
        stroke="var(--mv-accent)"
        strokeWidth="2.2"
        className="mv-stroke-flow"
      />
      <path
        d="M-100 680C240 540 520 790 840 650C1140 520 1320 700 1560 580"
        stroke="var(--mv-sage-deep)"
        strokeOpacity="0.45"
        strokeWidth="2.2"
        className="mv-stroke-flow"
        style={{ animationDuration: '8s', animationDirection: 'reverse' }}
      />
      <path
        d="M160 -40C280 240 60 520 240 940"
        stroke="var(--mv-cta)"
        strokeOpacity="0.28"
        strokeWidth="1.8"
        className="mv-stroke-flow"
        style={{ animationDuration: '9s' }}
      />
    </svg>

    {/* Layered floating leaves */}
    <div className="mv-glide-1 absolute top-[10%] left-[4%] opacity-75 sm:left-[7%]">
      <svg width="96" height="96" viewBox="0 0 90 90" fill="none">
        <path
          d="M18 72C22 46 38 28 70 18C62 50 44 68 18 72Z"
          fill="var(--mv-sage)"
          fillOpacity="0.55"
          stroke="var(--mv-sage-deep)"
          strokeWidth="2"
        />
        <path
          d="M16 74C32 58 48 40 68 20"
          stroke="var(--mv-sage-deep)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>

    <div
      className="mv-glide-2 absolute top-[20%] right-[5%] opacity-75 sm:right-[9%]"
      style={{ animationDelay: '-4s' }}
    >
      <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
        <path d="M45 78V16" stroke="var(--mv-sage-deep)" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M45 58C31 58 22 49 20 38C31 38 41 46 45 58Z"
          fill="var(--mv-tint)"
          stroke="var(--mv-cta)"
          strokeWidth="1.8"
        />
        <path
          d="M45 42C59 42 68 33 70 22C59 22 49 30 45 42Z"
          fill="var(--mv-sage)"
          fillOpacity="0.65"
          stroke="var(--mv-sage-deep)"
          strokeWidth="1.8"
        />
      </svg>
    </div>

    <div
      className="mv-glide-1 absolute right-[8%] bottom-[14%] opacity-75"
      style={{ animationDelay: '-7s' }}
    >
      <svg width="96" height="96" viewBox="0 0 90 90" fill="none">
        <path
          d="M72 72C68 46 52 28 20 18C28 50 46 68 72 72Z"
          fill="var(--mv-tint)"
          fillOpacity="0.7"
          stroke="var(--mv-cta)"
          strokeWidth="2"
        />
        <path
          d="M74 74C58 58 42 40 22 20"
          stroke="var(--mv-cta)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>

    <div className="mv-spin-slow absolute top-[45%] -left-16 h-48 w-48 rounded-full border border-dashed border-[var(--mv-sage-deep)]/35" />
  </>
);

/* TEMA C: Constelação & Nuvens Cinéticas */
const MotionConstellationLayer: React.FC = () => (
  <>
    {/* Glowing radial halos */}
    <div className="mv-ring-pulse absolute top-[8%] left-[18%] h-72 w-72 rounded-full bg-[var(--mv-tint)]/60 blur-3xl" />
    <div
      className="mv-ring-pulse absolute right-[12%] bottom-[12%] h-80 w-80 rounded-full bg-[var(--mv-sage)]/45 blur-3xl"
      style={{ animationDelay: '-3s' }}
    />

    {/* Shooting star streaks */}
    <div className="mv-star-streak absolute top-[18%] left-[12%] h-[2px] w-28 rounded-full bg-gradient-to-r from-transparent via-[var(--mv-cta)] to-white/90" />
    <div
      className="mv-star-streak absolute top-[55%] right-[18%] h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent via-[var(--mv-accent)] to-white/90"
      style={{ animationDelay: '-3.5s' }}
    />

    {/* Kinetic clouds */}
    <div className="mv-glide-1 absolute top-[14%] left-[4%] opacity-85 sm:left-[7%]">
      <svg width="144" height="74" viewBox="0 0 132 68" fill="none">
        <path
          d="M26 56H104C116 56 124 48 124 38C124 29 117 21 107 20C103 10 93 4 81 4C67 4 56 12 52 24C49 22 44 21 40 21C27 21 16 30 16 42C16 50 20 56 26 56Z"
          fill="var(--mv-card)"
          fillOpacity="0.88"
          stroke="var(--mv-accent)"
          strokeOpacity="0.55"
          strokeWidth="1.8"
        />
      </svg>
    </div>

    <div
      className="mv-glide-2 absolute top-[26%] right-[4%] opacity-80 sm:right-[7%]"
      style={{ animationDelay: '-5s' }}
    >
      <svg width="128" height="66" viewBox="0 0 132 68" fill="none">
        <path
          d="M26 56H104C116 56 124 48 124 38C124 29 117 21 107 20C103 10 93 4 81 4C67 4 56 12 52 24C49 22 44 21 40 21C27 21 16 30 16 42C16 50 20 56 26 56Z"
          fill="var(--mv-tint)"
          fillOpacity="0.82"
          stroke="var(--mv-cta)"
          strokeOpacity="0.4"
          strokeWidth="1.8"
        />
      </svg>
    </div>

    <div
      className="mv-glide-1 absolute bottom-[12%] left-[8%] hidden opacity-80 md:block"
      style={{ animationDelay: '-8s' }}
    >
      <svg width="136" height="70" viewBox="0 0 132 68" fill="none">
        <path
          d="M26 56H104C116 56 124 48 124 38C124 29 117 21 107 20C103 10 93 4 81 4C67 4 56 12 52 24C49 22 44 21 40 21C27 21 16 30 16 42C16 50 20 56 26 56Z"
          fill="var(--mv-card)"
          fillOpacity="0.85"
          stroke="var(--mv-sage-deep)"
          strokeOpacity="0.4"
          strokeWidth="1.8"
        />
      </svg>
    </div>

    {/* Pulsing stars */}
    <div className="mv-ring-pulse absolute top-[14%] left-[44%]">
      <StarIcon size={26} />
    </div>
    <div
      className="mv-ring-pulse absolute top-[48%] right-[9%]"
      style={{ animationDelay: '-2s' }}
    >
      <StarIcon size={30} />
    </div>
    <div
      className="mv-ring-pulse absolute bottom-[18%] right-[18%]"
      style={{ animationDelay: '-4s' }}
    >
      <StarIcon size={24} />
    </div>
  </>
);

const StarIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
      fill="var(--mv-cta)"
      fillOpacity="0.55"
    />
  </svg>
);

/* TEMA D: Motion Ondas & Esferas (Visual Motion Design moderno e fluido) */
const MotionWavesAndOrbsLayer: React.FC = () => (
  <>
    {/* Large morphing ambient gradient spheres */}
    <div
      className="mv-blob-motion absolute -top-20 -left-20 h-[440px] w-[440px] rounded-full opacity-75 blur-3xl"
      style={{
        background: 'radial-gradient(circle, var(--mv-tint) 0%, transparent 68%)',
      }}
    />
    <div
      className="mv-blob-motion absolute top-[18%] -right-24 h-[480px] w-[480px] rounded-full opacity-65 blur-3xl"
      style={{
        background: 'radial-gradient(circle, var(--mv-sage) 0%, transparent 68%)',
        animationDelay: '-5s',
      }}
    />
    <div
      className="mv-blob-motion absolute -bottom-28 left-[28%] h-[420px] w-[420px] rounded-full opacity-65 blur-3xl"
      style={{
        background: 'radial-gradient(circle, var(--mv-accent) 0%, transparent 72%)',
        animationDelay: '-9s',
      }}
    />

    {/* Floating geometric motion rings & spheres */}
    <div className="mv-spin-slow absolute top-[12%] right-[10%] h-40 w-40 rounded-full border-2 border-dashed border-[var(--mv-cta)]/28" />
    <div className="mv-glide-1 absolute top-[20%] left-[6%] h-14 w-14 rounded-full border border-white/60 bg-gradient-to-br from-[var(--mv-card)]/80 to-[var(--mv-tint)]/70 shadow-sm backdrop-blur-xs" />
    <div
      className="mv-glide-2 absolute top-[58%] right-[6%] h-20 w-20 rounded-full border border-white/60 bg-gradient-to-br from-[var(--mv-card)]/75 to-[var(--mv-sage)]/60 shadow-sm backdrop-blur-xs"
      style={{ animationDelay: '-4s' }}
    />
    <div
      className="mv-glide-1 absolute bottom-[22%] left-[10%] h-10 w-10 rounded-full bg-[var(--mv-accent)]/45 shadow-xs"
      style={{ animationDelay: '-7s' }}
    />

    {/* Layered animated bottom waves */}
    <svg
      className="mv-wave-1 absolute -bottom-4 left-0 w-[115%] max-w-none opacity-65"
      viewBox="0 0 1440 240"
      fill="none"
      preserveAspectRatio="none"
    >
      <path
        d="M0 120C240 40 480 190 720 115C960 40 1200 175 1440 100V240H0V120Z"
        fill="var(--mv-tint)"
      />
    </svg>
    <svg
      className="mv-wave-2 absolute -bottom-6 left-0 w-[115%] max-w-none opacity-55"
      viewBox="0 0 1440 240"
      fill="none"
      preserveAspectRatio="none"
    >
      <path
        d="M0 165C300 105 600 215 920 145C1180 90 1320 160 1440 135V240H0V165Z"
        fill="var(--mv-sage)"
        fillOpacity="0.65"
      />
    </svg>
  </>
);
