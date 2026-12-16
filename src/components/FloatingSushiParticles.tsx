import React from 'react';

function NigiriIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Rice base */}
      <rect x="10" y="30" width="44" height="18" rx="9" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" />
      {/* Salmon topping */}
      <path d="M8 31C8 22 18 16 32 16C46 16 56 22 56 31C56 35 51 36 32 36C13 36 8 35 8 31Z" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeOpacity="0.7" strokeWidth="2" />
      {/* Salmon marbling */}
      <path d="M18 22C22 25 24 29 23 34" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M31 19C35 23 36 28 35 34" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M44 21C47 24 48 28 47 33" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
      {/* Nori belt */}
      <rect x="27" y="16" width="10" height="32" rx="2" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
    </svg>
  );
}

function MakiRollIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Outer nori */}
      <circle cx="32" cy="32" r="22" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeOpacity="0.6" strokeWidth="2.2" />
      {/* Rice ring */}
      <circle cx="32" cy="32" r="16" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
      {/* Salmon & avocado core */}
      <circle cx="32" cy="32" r="8" fill="currentColor" fillOpacity="0.45" />
      <circle cx="29" cy="29" r="3" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );
}

function ChopsticksIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M12 52L46 10" stroke="currentColor" strokeOpacity="0.65" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M22 54L54 14" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

function SakuraIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 10C35 18 40 20 48 18C44 25 46 30 53 34C45 36 42 41 44 49C37 45 32 47 28 54C26 46 21 43 13 45C17 38 15 33 8 29C16 27 19 22 17 14C24 18 29 16 32 10Z"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="4" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}

function TemakiIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Cone nori */}
      <path
        d="M16 20L32 54L48 20C42 15 22 15 16 20Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Top filling */}
      <ellipse cx="32" cy="20" rx="14" ry="6" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
      <circle cx="28" cy="19" r="3" fill="currentColor" fillOpacity="0.55" />
      <circle cx="36" cy="20" r="2.5" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}

interface FloatingElement {
  id: string;
  leftClass: string;
  animClass: string;
  sizeClass: string;
  colorClass: string;
  kind: 'nigiri' | 'maki' | 'chopsticks' | 'sakura' | 'temaki' | 'emoji' | 'kanji' | 'orb';
  content?: string;
}

const FLOATING_ELEMENTS: FloatingElement[] = [
  { id: 'p-1', leftClass: 'left-[4%]', animClass: 'animate-sushi-rise-1', sizeClass: 'w-10 h-10 sm:w-12 sm:h-12', colorClass: 'text-rose-400/25', kind: 'nigiri' },
  { id: 'p-2', leftClass: 'left-[10%]', animClass: 'animate-sushi-rise-4', sizeClass: 'text-xl sm:text-2xl', colorClass: 'opacity-20', kind: 'emoji', content: '🍣' },
  { id: 'p-3', leftClass: 'left-[16%]', animClass: 'animate-sushi-rise-2', sizeClass: 'w-8 h-8 sm:w-10 sm:h-10', colorClass: 'text-pink-400/25', kind: 'sakura' },
  { id: 'p-4', leftClass: 'left-[22%]', animClass: 'animate-sushi-rise-5', sizeClass: 'text-2xl sm:text-3xl', colorClass: 'text-amber-400/10 font-[\'Yuji_Boku\',serif]', kind: 'kanji', content: '寿' },
  { id: 'p-5', leftClass: 'left-[29%]', animClass: 'animate-sushi-rise-3', sizeClass: 'w-9 h-9 sm:w-11 sm:h-11', colorClass: 'text-amber-400/25', kind: 'maki' },
  { id: 'p-6', leftClass: 'left-[35%]', animClass: 'animate-sushi-rise-6', sizeClass: 'text-lg sm:text-xl', colorClass: 'opacity-20', kind: 'emoji', content: '🥢' },
  { id: 'p-7', leftClass: 'left-[42%]', animClass: 'animate-sushi-rise-1', sizeClass: 'w-8 h-8 sm:w-10 sm:h-10', colorClass: 'text-emerald-400/20', kind: 'temaki' },
  { id: 'p-8', leftClass: 'left-[48%]', animClass: 'animate-sushi-rise-4', sizeClass: 'text-xl sm:text-2xl', colorClass: 'opacity-20', kind: 'emoji', content: '🍙' },
  { id: 'p-9', leftClass: 'left-[55%]', animClass: 'animate-sushi-rise-2', sizeClass: 'w-9 h-9 sm:w-11 sm:h-11', colorClass: 'text-rose-300/20', kind: 'chopsticks' },
  { id: 'p-10', leftClass: 'left-[61%]', animClass: 'animate-sushi-rise-5', sizeClass: 'text-2xl sm:text-3xl', colorClass: 'text-rose-400/10 font-[\'Yuji_Boku\',serif]', kind: 'kanji', content: '司' },
  { id: 'p-11', leftClass: 'left-[67%]', animClass: 'animate-sushi-rise-3', sizeClass: 'text-xl sm:text-2xl', colorClass: 'opacity-20', kind: 'emoji', content: '🍤' },
  { id: 'p-12', leftClass: 'left-[73%]', animClass: 'animate-sushi-rise-6', sizeClass: 'w-10 h-10 sm:w-12 sm:h-12', colorClass: 'text-amber-300/20', kind: 'nigiri' },
  { id: 'p-13', leftClass: 'left-[79%]', animClass: 'animate-sushi-rise-2', sizeClass: 'w-8 h-8 sm:w-9 sm:h-9', colorClass: 'text-pink-400/25', kind: 'sakura' },
  { id: 'p-14', leftClass: 'left-[84%]', animClass: 'animate-sushi-rise-4', sizeClass: 'text-xl sm:text-2xl', colorClass: 'opacity-20', kind: 'emoji', content: '🍵' },
  { id: 'p-15', leftClass: 'left-[90%]', animClass: 'animate-sushi-rise-1', sizeClass: 'w-9 h-9 sm:w-11 sm:h-11', colorClass: 'text-rose-400/20', kind: 'maki' },
  { id: 'p-16', leftClass: 'left-[95%]', animClass: 'animate-sushi-rise-5', sizeClass: 'text-lg sm:text-xl', colorClass: 'opacity-20', kind: 'emoji', content: '🌸' },
  // Second staggered wave for rich depth
  { id: 'p-17', leftClass: 'left-[13%]', animClass: 'animate-sushi-rise-3', sizeClass: 'text-lg sm:text-xl', colorClass: 'opacity-15', kind: 'emoji', content: '🥟' },
  { id: 'p-18', leftClass: 'left-[38%]', animClass: 'animate-sushi-rise-2', sizeClass: 'text-2xl sm:text-3xl', colorClass: 'text-amber-300/10 font-[\'Yuji_Boku\',serif]', kind: 'kanji', content: '味' },
  { id: 'p-19', leftClass: 'left-[58%]', animClass: 'animate-sushi-rise-6', sizeClass: 'w-8 h-8 sm:w-10 sm:h-10', colorClass: 'text-rose-400/20', kind: 'temaki' },
  { id: 'p-20', leftClass: 'left-[82%]', animClass: 'animate-sushi-rise-3', sizeClass: 'text-2xl sm:text-3xl', colorClass: 'text-emerald-300/10 font-[\'Yuji_Boku\',serif]', kind: 'kanji', content: '鮮' },
  // Soft ambient glowing embers
  { id: 'p-21', leftClass: 'left-[8%]', animClass: 'animate-sushi-rise-5', sizeClass: 'w-2 h-2 rounded-full bg-rose-500/35 blur-[1px]', colorClass: '', kind: 'orb' },
  { id: 'p-22', leftClass: 'left-[27%]', animClass: 'animate-sushi-rise-1', sizeClass: 'w-2.5 h-2.5 rounded-full bg-amber-400/30 blur-[1px]', colorClass: '', kind: 'orb' },
  { id: 'p-23', leftClass: 'left-[51%]', animClass: 'animate-sushi-rise-4', sizeClass: 'w-2 h-2 rounded-full bg-rose-400/30 blur-[1px]', colorClass: '', kind: 'orb' },
  { id: 'p-24', leftClass: 'left-[76%]', animClass: 'animate-sushi-rise-2', sizeClass: 'w-2.5 h-2.5 rounded-full bg-amber-500/25 blur-[1px]', colorClass: '', kind: 'orb' },
  { id: 'p-25', leftClass: 'left-[92%]', animClass: 'animate-sushi-rise-6', sizeClass: 'w-2 h-2 rounded-full bg-pink-400/30 blur-[1px]', colorClass: '', kind: 'orb' },
];

export function FloatingSushiParticles() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {FLOATING_ELEMENTS.map((item) => (
        <div
          key={item.id}
          className={`absolute top-0 ${item.leftClass} ${item.animClass} will-change-transform`}
        >
          {item.kind === 'nigiri' && <NigiriIcon className={`${item.sizeClass} ${item.colorClass}`} />}
          {item.kind === 'maki' && <MakiRollIcon className={`${item.sizeClass} ${item.colorClass}`} />}
          {item.kind === 'chopsticks' && <ChopsticksIcon className={`${item.sizeClass} ${item.colorClass}`} />}
          {item.kind === 'sakura' && <SakuraIcon className={`${item.sizeClass} ${item.colorClass}`} />}
          {item.kind === 'temaki' && <TemakiIcon className={`${item.sizeClass} ${item.colorClass}`} />}
          {item.kind === 'emoji' && (
            <span className={`block leading-none drop-shadow-[0_0_8px_rgba(244,63,94,0.2)] ${item.sizeClass} ${item.colorClass}`}>
              {item.content}
            </span>
          )}
          {item.kind === 'kanji' && (
            <span className={`block leading-none font-bold ${item.sizeClass} ${item.colorClass}`}>
              {item.content}
            </span>
          )}
          {item.kind === 'orb' && <span className={`block ${item.sizeClass}`} />}
        </div>
      ))}
    </div>
  );
}
