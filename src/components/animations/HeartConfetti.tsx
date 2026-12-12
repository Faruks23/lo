import { motion, AnimatePresence } from 'motion/react';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';

interface HeartConfettiProps {
  active: boolean;
}

interface ConfettiPiece {
  id: number;
  leftPercent: number;
  delay: number;
  duration: number;
  driftX: number;
  rotateEnd: number;
  size: number;
  kind: 'heart' | 'petal';
  color: string;
}

const PIECES: ConfettiPiece[] = [
  { id: 1, leftPercent: 8, delay: 0, duration: 2.8, driftX: 28, rotateEnd: 160, size: 16, kind: 'heart', color: '#FDA4AF' },
  { id: 2, leftPercent: 16, delay: 0.15, duration: 3.1, driftX: -24, rotateEnd: -190, size: 14, kind: 'petal', color: '#FBCFE8' },
  { id: 3, leftPercent: 24, delay: 0.08, duration: 2.6, driftX: 20, rotateEnd: 140, size: 18, kind: 'heart', color: '#FB7185' },
  { id: 4, leftPercent: 33, delay: 0.25, duration: 3.2, driftX: -30, rotateEnd: 210, size: 15, kind: 'petal', color: '#FFE4E6' },
  { id: 5, leftPercent: 42, delay: 0.04, duration: 2.9, driftX: 16, rotateEnd: -120, size: 20, kind: 'heart', color: '#F43F5E' },
  { id: 6, leftPercent: 51, delay: 0.18, duration: 3.0, driftX: -18, rotateEnd: 170, size: 15, kind: 'petal', color: '#FDA4AF' },
  { id: 7, leftPercent: 60, delay: 0.1, duration: 2.7, driftX: 26, rotateEnd: -150, size: 18, kind: 'heart', color: '#FBCFE8' },
  { id: 8, leftPercent: 69, delay: 0.28, duration: 3.3, driftX: -22, rotateEnd: 200, size: 14, kind: 'petal', color: '#FB7185' },
  { id: 9, leftPercent: 78, delay: 0.06, duration: 2.8, driftX: 24, rotateEnd: -180, size: 17, kind: 'heart', color: '#FFE4E6' },
  { id: 10, leftPercent: 86, delay: 0.2, duration: 3.1, driftX: -28, rotateEnd: 150, size: 15, kind: 'petal', color: '#FDA4AF' },
  { id: 11, leftPercent: 93, delay: 0.12, duration: 2.9, driftX: -14, rotateEnd: -140, size: 16, kind: 'heart', color: '#FB7185' },
  { id: 12, leftPercent: 48, delay: 0.34, duration: 3.2, driftX: 32, rotateEnd: 195, size: 16, kind: 'heart', color: '#FFF1F2' },
];

export function HeartConfetti({ active }: HeartConfettiProps) {
  const prefersReduced = usePreferredMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <AnimatePresence>
      {active ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-20"
        >
          {PIECES.map((piece) => (
            <motion.div
              key={piece.id}
              initial={{
                y: -24,
                x: 0,
                opacity: 0,
                scale: 0.6,
                rotate: 0,
              }}
              animate={{
                y: '110%',
                x: piece.driftX,
                opacity: [0, 1, 0.95, 0],
                scale: [0.6, 1.1, 1, 0.85],
                rotate: piece.rotateEnd,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: piece.duration,
                delay: piece.delay,
                ease: 'easeOut',
              }}
              style={{
                left: `${piece.leftPercent}%`,
                top: 0,
                color: piece.color,
              }}
              className="absolute"
            >
              {piece.kind === 'heart' ? (
                <svg width={piece.size} height={piece.size} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ) : (
                <svg
                  width={piece.size}
                  height={Math.round(piece.size * 1.25)}
                  viewBox="0 0 20 25"
                  fill="currentColor"
                >
                  <path d="M10 1C15.5 4.2 19 10.1 17.6 16.5C16.5 21.3 12.6 24 10 24C7.4 24 3.5 21.3 2.4 16.5C1 10.1 4.5 4.2 10 1Z" />
                </svg>
              )}
            </motion.div>
          ))}
        </div>
      ) : null}
    </AnimatePresence>
  );
}
