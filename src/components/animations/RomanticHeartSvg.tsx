import { motion } from 'motion/react';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';

export function RomanticHeartSvg() {
  const prefersReduced = usePreferredMotion();

  return (
    <div className="relative mx-auto flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
      <div
        aria-hidden="true"
        className="absolute inset-3 rounded-full bg-rose-200/45 blur-2xl"
      />
      <motion.svg
        viewBox="0 0 160 160"
        className="relative h-full w-full drop-shadow-[0_12px_24px_rgba(190,18,60,0.16)]"
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1, 1.05, 1, 1.03, 1],
              }
        }
        transition={{
          duration: 3.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <defs>
          <linearGradient id="romanticHeartGrad" x1="20%" y1="15%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="55%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#9F1239" />
          </linearGradient>
        </defs>

        {/* Subtle botanical ring */}
        <circle
          cx="80"
          cy="80"
          r="66"
          fill="none"
          stroke="#FBCFE8"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />

        {/* Delicate left & right leaves */}
        <path
          d="M28 96 C20 84, 24 70, 36 68 C40 78, 36 90, 28 96 Z"
          fill="#FDA4AF"
          fillOpacity="0.45"
        />
        <path
          d="M132 96 C140 84, 136 70, 124 68 C120 78, 124 90, 132 96 Z"
          fill="#FDA4AF"
          fillOpacity="0.45"
        />

        {/* Main romantic heart */}
        <path
          d="M80 124 C77 121.6 34 92 34 61.5 C34 45.8 46.5 34 61.8 34 C70.5 34 76.8 38.4 80 43.8 C83.2 38.4 89.5 34 98.2 34 C113.5 34 126 45.8 126 61.5 C126 92 83 121.6 80 124 Z"
          fill="url(#romanticHeartGrad)"
        />

        {/* Soft inner highlight */}
        <path
          d="M52 54 C54 46.5 61.5 43.5 67 45"
          stroke="#FFF1F2"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.55"
          fill="none"
        />
      </motion.svg>
    </div>
  );
}
