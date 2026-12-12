import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';
import type { ProposalContentConfig } from '@/src/types/proposal';

interface UniverseSectionProps {
  universeSection: ProposalContentConfig['universeSection'];
}

interface StarSpec {
  id: number;
  xPercent: number;
  yPercent: number;
  sizePx: number;
  delay: number;
  duration: number;
}

const NIGHT_STARS: StarSpec[] = [
  { id: 1, xPercent: 7, yPercent: 14, sizePx: 3, delay: 0, duration: 3.4 },
  { id: 2, xPercent: 15, yPercent: 28, sizePx: 2, delay: 0.9, duration: 4.1 },
  { id: 3, xPercent: 23, yPercent: 11, sizePx: 3.5, delay: 1.4, duration: 3.8 },
  { id: 4, xPercent: 31, yPercent: 78, sizePx: 2.5, delay: 0.4, duration: 4.4 },
  { id: 5, xPercent: 12, yPercent: 64, sizePx: 3, delay: 1.8, duration: 3.6 },
  { id: 6, xPercent: 42, yPercent: 16, sizePx: 2, delay: 0.7, duration: 4.0 },
  { id: 7, xPercent: 56, yPercent: 10, sizePx: 3, delay: 1.1, duration: 3.5 },
  { id: 8, xPercent: 68, yPercent: 20, sizePx: 2.5, delay: 0.3, duration: 4.3 },
  { id: 9, xPercent: 79, yPercent: 13, sizePx: 3.5, delay: 1.6, duration: 3.7 },
  { id: 10, xPercent: 89, yPercent: 27, sizePx: 2, delay: 0.5, duration: 4.2 },
  { id: 11, xPercent: 92, yPercent: 58, sizePx: 3, delay: 1.2, duration: 3.9 },
  { id: 12, xPercent: 83, yPercent: 79, sizePx: 2.5, delay: 0.8, duration: 4.5 },
  { id: 13, xPercent: 66, yPercent: 85, sizePx: 3, delay: 1.9, duration: 3.6 },
  { id: 14, xPercent: 48, yPercent: 88, sizePx: 2, delay: 0.2, duration: 4.1 },
  { id: 15, xPercent: 20, yPercent: 86, sizePx: 3, delay: 1.5, duration: 3.8 },
  { id: 16, xPercent: 6, yPercent: 44, sizePx: 2.5, delay: 0.6, duration: 4.0 },
  { id: 17, xPercent: 94, yPercent: 42, sizePx: 2.5, delay: 1.3, duration: 3.7 },
  { id: 18, xPercent: 37, yPercent: 26, sizePx: 2, delay: 2.0, duration: 4.3 },
];

const FLOATING_DUST = [
  { id: 1, left: '18%', top: '34%', duration: 7, delay: 0 },
  { id: 2, left: '76%', top: '38%', duration: 8.5, delay: 1.2 },
  { id: 3, left: '28%', top: '72%', duration: 7.8, delay: 0.6 },
  { id: 4, left: '72%', top: '68%', duration: 9, delay: 1.8 },
];

// Coordinates forming a balanced heart constellation inside a 240x210 viewBox
const CONSTELLATION_NODES = [
  { id: 'top-dip', x: 120, y: 62, r: 4.2 },
  { id: 'left-upper', x: 84, y: 38, r: 3.6 },
  { id: 'left-outer', x: 46, y: 58, r: 4.5 },
  { id: 'left-mid', x: 52, y: 102, r: 3.4 },
  { id: 'left-lower', x: 82, y: 142, r: 3.8 },
  { id: 'bottom-tip', x: 120, y: 178, r: 5 },
  { id: 'right-lower', x: 158, y: 142, r: 3.8 },
  { id: 'right-mid', x: 188, y: 102, r: 3.4 },
  { id: 'right-outer', x: 194, y: 58, r: 4.5 },
  { id: 'right-upper', x: 156, y: 38, r: 3.6 },
];

const CONSTELLATION_PATH =
  'M 120 62 L 84 38 L 46 58 L 52 102 L 82 142 L 120 178 L 158 142 L 188 102 L 194 58 L 156 38 Z';

export function UniverseSection({ universeSection }: UniverseSectionProps) {
  const prefersReduced = usePreferredMotion();
  const [glowPulse, setGlowPulse] = useState(false);

  const handleConstellationTap = () => {
    setGlowPulse(true);
    window.setTimeout(() => setGlowPulse(false), 1400);
  };

  return (
    <section
      id="universe"
      className="relative z-10 overflow-hidden bg-[radial-gradient(ellipse_at_center,_#35183E_0%,_#1F102B_58%,_#130A1C_100%)] px-4 py-20 text-[#FFF8F9] sm:px-6 sm:py-28"
    >
      {/* Dreamy lavender & rose nebula glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-400/15 blur-3xl sm:h-[26rem] sm:w-[26rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/4 h-56 w-56 rounded-full bg-rose-400/12 blur-3xl"
      />

      {/* Lightweight twinkling starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {NIGHT_STARS.map((star) => (
          <motion.span
            key={star.id}
            style={{
              left: `${star.xPercent}%`,
              top: `${star.yPercent}%`,
              width: star.sizePx,
              height: star.sizePx,
            }}
            animate={
              prefersReduced
                ? { opacity: 0.65 }
                : { opacity: [0.25, 0.95, 0.3], scale: [0.9, 1.25, 0.9] }
            }
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-rose-100 shadow-[0_0_8px_rgba(255,228,230,0.85)]"
          />
        ))}

        {/* Soft floating stardust particles */}
        {!prefersReduced &&
          FLOATING_DUST.map((dust) => (
            <motion.span
              key={dust.id}
              style={{ left: dust.left, top: dust.top }}
              animate={{
                y: [-8, 10, -8],
                x: [-5, 6, -5],
                opacity: [0.2, 0.55, 0.2],
              }}
              transition={{
                duration: dust.duration,
                delay: dust.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute h-1.5 w-1.5 rounded-full bg-purple-200/70 blur-[0.5px]"
            />
          ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReduced ? 0.15 : 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-2xl text-center"
      >
        <div
          aria-hidden="true"
          className="mb-3 flex items-center justify-center gap-2"
        >
          <span className="h-px w-8 bg-rose-300/40" />
          <Sparkles className="h-4 w-4 text-rose-200" />
          <span className="h-px w-8 bg-rose-300/40" />
        </div>

        <h2 className="font-display-bn text-2xl font-bold leading-snug text-[#FFFDFB] sm:text-3xl lg:text-4xl">
          {universeSection.heading}
        </h2>

        {/* Interactive Glowing Heart Constellation */}
        <div className="mt-8 flex flex-col items-center">
          <button
            type="button"
            onClick={handleConstellationTap}
            aria-label={universeSection.constellationHint}
            className="group relative flex items-center justify-center rounded-full p-2 transition-transform duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200"
          >
            <div
              aria-hidden="true"
              className={`absolute inset-6 rounded-full transition-all duration-500 blur-2xl ${
                glowPulse ? 'bg-rose-400/35 scale-110' : 'bg-rose-400/18 group-hover:bg-rose-400/25'
              }`}
            />

            <svg
              viewBox="0 0 240 210"
              className="relative h-52 w-60 sm:h-60 sm:w-72"
              aria-hidden="true"
            >
              <defs>
                <filter id="starGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="2.8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft secondary inner heart glow */}
              <motion.path
                d={CONSTELLATION_PATH}
                fill="#FDA4AF"
                animate={{
                  fillOpacity: glowPulse ? 0.16 : 0.06,
                }}
                transition={{ duration: 0.45 }}
              />

              {/* Constellation connecting lines */}
              <motion.path
                d={CONSTELLATION_PATH}
                fill="none"
                stroke="#FBCFE8"
                strokeWidth={glowPulse ? 1.8 : 1.2}
                strokeDasharray="4 4"
                initial={prefersReduced ? false : { pathLength: 0, opacity: 0.4 }}
                whileInView={{ pathLength: 1, opacity: 0.85 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: prefersReduced ? 0.1 : 1.6, ease: 'easeInOut' }}
              />

              {/* Constellation star nodes */}
              {CONSTELLATION_NODES.map((node, index) => (
                <g key={node.id} filter="url(#starGlow)">
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={glowPulse ? node.r + 1.4 : node.r}
                    fill="#FFF1F2"
                    animate={
                      prefersReduced
                        ? undefined
                        : {
                            opacity: [0.75, 1, 0.75],
                            scale: [1, 1.18, 1],
                          }
                    }
                    transition={{
                      duration: 2.6,
                      delay: index * 0.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </g>
              ))}
            </svg>
          </button>

          <span className="mt-1 text-xs text-rose-200/75">
            {universeSection.constellationHint}
          </span>
        </div>

        <p className="mx-auto mt-7 max-w-xl font-handwritten text-xl leading-relaxed text-rose-100 sm:text-2xl">
          {universeSection.message}
        </p>
      </motion.div>
    </section>
  );
}
