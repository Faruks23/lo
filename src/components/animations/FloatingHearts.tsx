import type { CSSProperties } from 'react';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';

interface FloatingHeartSpec {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  driftX: string;
  rotEnd: string;
  opacityClass: string;
}

const HEARTS: FloatingHeartSpec[] = [
  { id: 1, leftPercent: 8, sizePx: 14, durationSec: 17, delaySec: -2, driftX: '16px', rotEnd: '12deg', opacityClass: 'text-rose-300/60' },
  { id: 2, leftPercent: 22, sizePx: 18, durationSec: 21, delaySec: -9, driftX: '-20px', rotEnd: '-16deg', opacityClass: 'text-rose-400/45' },
  { id: 3, leftPercent: 39, sizePx: 12, durationSec: 15, delaySec: -5, driftX: '14px', rotEnd: '10deg', opacityClass: 'text-pink-300/65' },
  { id: 4, leftPercent: 58, sizePx: 16, durationSec: 19, delaySec: -12, driftX: '-16px', rotEnd: '-12deg', opacityClass: 'text-rose-300/55' },
  { id: 5, leftPercent: 76, sizePx: 20, durationSec: 22, delaySec: -4, driftX: '22px', rotEnd: '18deg', opacityClass: 'text-rose-400/40' },
  { id: 6, leftPercent: 90, sizePx: 13, durationSec: 16, delaySec: -11, driftX: '-12px', rotEnd: '-10deg', opacityClass: 'text-pink-300/60' },
];

interface FloatingHeartsProps {
  density?: 'subtle' | 'normal';
}

export function FloatingHearts({ density = 'normal' }: FloatingHeartsProps) {
  const prefersReduced = usePreferredMotion();

  if (prefersReduced) {
    return null;
  }

  const visibleHearts = density === 'subtle' ? HEARTS.slice(0, 4) : HEARTS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {visibleHearts.map((heart) => {
        const style = {
          left: `${heart.leftPercent}%`,
          bottom: '-8vh',
          '--duration': `${heart.durationSec}s`,
          '--delay': `${heart.delaySec}s`,
          '--drift-x': heart.driftX,
          '--rot-end': heart.rotEnd,
        } as CSSProperties;

        return (
          <div
            key={heart.id}
            style={style}
            className={`absolute animate-float-up ${heart.opacityClass}`}
          >
            <svg
              width={heart.sizePx}
              height={heart.sizePx}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
