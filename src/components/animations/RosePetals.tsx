import type { CSSProperties } from 'react';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';

interface PetalSpec {
  id: number;
  leftPercent: number;
  widthPx: number;
  durationSec: number;
  delaySec: number;
  swayX: string;
  fill: string;
}

const PETALS: PetalSpec[] = [
  { id: 1, leftPercent: 6, widthPx: 14, durationSec: 18, delaySec: -3, swayX: '24px', fill: '#F9A8B8' },
  { id: 2, leftPercent: 18, widthPx: 12, durationSec: 21, delaySec: -10, swayX: '-22px', fill: '#F4728A' },
  { id: 3, leftPercent: 32, widthPx: 16, durationSec: 17, delaySec: -6, swayX: '28px', fill: '#FBCFE8' },
  { id: 4, leftPercent: 49, widthPx: 13, durationSec: 23, delaySec: -14, swayX: '-25px', fill: '#F9A8B8' },
  { id: 5, leftPercent: 65, widthPx: 15, durationSec: 19, delaySec: -2, swayX: '20px', fill: '#FDA4AF' },
  { id: 6, leftPercent: 81, widthPx: 12, durationSec: 20, delaySec: -8, swayX: '-18px', fill: '#F4728A' },
  { id: 7, leftPercent: 93, widthPx: 14, durationSec: 16, delaySec: -12, swayX: '22px', fill: '#FBCFE8' },
];

export function RosePetals() {
  const prefersReduced = usePreferredMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {PETALS.map((petal) => {
        const style = {
          left: `${petal.leftPercent}%`,
          top: '-8vh',
          '--duration': `${petal.durationSec}s`,
          '--delay': `${petal.delaySec}s`,
          '--sway-x': petal.swayX,
        } as CSSProperties;

        return (
          <div key={petal.id} style={style} className="absolute animate-petal-fall">
            <svg
              width={petal.widthPx}
              height={Math.round(petal.widthPx * 1.25)}
              viewBox="0 0 20 25"
              fill="none"
            >
              <path
                d="M10 1C15.5 4.2 19 10.1 17.6 16.5C16.5 21.3 12.6 24 10 24C7.4 24 3.5 21.3 2.4 16.5C1 10.1 4.5 4.2 10 1Z"
                fill={petal.fill}
                fillOpacity="0.65"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
