import { useRef, useEffect, useState, useCallback, type PointerEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, RotateCcw, Eye } from 'lucide-react';
import { SectionHeader } from '@/src/components/common/SectionHeader';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';
import type { ProposalContentConfig } from '@/src/types/proposal';

interface ScratchCardProps {
  scratchCard: ProposalContentConfig['scratchCard'];
  isRevealed: boolean;
  onRevealChange: (revealed: boolean) => void;
}

interface Point {
  x: number;
  y: number;
}

const CELEBRATION_HEARTS = [
  { id: 1, x: -72, y: -44, delay: 0 },
  { id: 2, x: -34, y: -68, delay: 0.06 },
  { id: 3, x: 0, y: -76, delay: 0.1 },
  { id: 4, x: 38, y: -64, delay: 0.05 },
  { id: 5, x: 74, y: -40, delay: 0.12 },
];

export function ScratchCard({
  scratchCard,
  isRevealed,
  onRevealChange,
}: ScratchCardProps) {
  const prefersReduced = usePreferredMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<Point | null>(null);
  const moveCounterRef = useRef(0);

  const [justCompleted, setJustCompleted] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

  const paintOverlay = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Rose-blush metallic foil gradient
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#FBCFE8');
    grad.addColorStop(0.5, '#F4728A');
    grad.addColorStop(1, '#E11D48');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle diagonal shimmer lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 10;
    for (let i = -rect.height; i < rect.width + rect.height; i += 34) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + rect.height * 0.65, rect.height);
      ctx.stroke();
    }
    ctx.restore();

    // Soft dashed inner frame
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.strokeRect(12, 12, Math.max(0, rect.width - 24), Math.max(0, rect.height - 24));
    ctx.restore();

    // Prompt text centered on scratch foil
    ctx.save();
    ctx.fillStyle = '#FFFDF9';
    ctx.font = '600 20px "Hind Siliguri", "Noto Sans Bengali", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(136, 19, 55, 0.35)';
    ctx.shadowBlur = 8;
    ctx.fillText(scratchCard.overlayPrompt, rect.width / 2, rect.height / 2);
    ctx.restore();
  }, [scratchCard.overlayPrompt]);

  useEffect(() => {
    if (isRevealed) return;
    paintOverlay();

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      paintOverlay();
    });
    observer.observe(container);

    return () => observer.disconnect();
  }, [isRevealed, paintOverlay]);

  const triggerReveal = useCallback(() => {
    if (isRevealed) return;
    setScratchPercent(100);
    setJustCompleted(true);
    onRevealChange(true);
    window.setTimeout(() => setJustCompleted(false), 1200);
  }, [isRevealed, onRevealChange]);

  const measureClearedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imageData = ctx.getImageData(0, 0, width, height).data;
    // Sample every 16th byte (every 4th pixel) for instant mobile performance
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < imageData.length; i += 16) {
      total += 1;
      if (imageData[i] < 40) {
        cleared += 1;
      }
    }

    if (total === 0) return;
    const ratio = Math.round((cleared / total) * 100);
    setScratchPercent(ratio);

    if (ratio >= 42) {
      triggerReveal();
    }
  }, [triggerReveal]);

  const getLocalPoint = (event: PointerEvent<HTMLCanvasElement>): Point | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const scratchLine = (from: Point, to: Point) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  };

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed) return;
    const point = getLocalPoint(event);
    if (!point) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = point;
    moveCounterRef.current = 0;
    scratchLine(point, { x: point.x + 0.1, y: point.y + 0.1 });
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isRevealed) return;
    const point = getLocalPoint(event);
    if (!point || !lastPointRef.current) return;

    scratchLine(lastPointRef.current, point);
    lastPointRef.current = point;
    moveCounterRef.current += 1;

    if (moveCounterRef.current % 8 === 0) {
      measureClearedRatio();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    measureClearedRatio();
  };

  const handleReset = () => {
    setScratchPercent(0);
    setJustCompleted(false);
    onRevealChange(false);
  };

  return (
    <section
      id="scratch"
      className="relative z-10 bg-gradient-to-b from-transparent via-rose-50/55 to-transparent px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-xl">
        <SectionHeader
          title={scratchCard.heading}
          subtitle={scratchCard.subtitle}
        />

        <div className="mt-10">
          <div
            ref={containerRef}
            className="relative min-h-[210px] w-full overflow-hidden rounded-3xl border border-rose-200/90 bg-[#FFFDF9] p-6 shadow-[0_20px_50px_-24px_rgba(159,18,57,0.28)] sm:min-h-[235px] sm:p-8"
          >
            {/* Revealed romantic message layer */}
            <div
              aria-live="polite"
              className="flex min-h-[162px] flex-col items-center justify-center text-center sm:min-h-[172px]"
            >
              <motion.div
                animate={
                  isRevealed && !prefersReduced
                    ? { scale: [1, 1.12, 1] }
                    : undefined
                }
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-rose-600"
              >
                <Heart className="h-5 w-5 fill-rose-500 text-rose-500" aria-hidden="true" />
              </motion.div>

              <p className="font-handwritten text-2xl leading-relaxed font-semibold text-[#9F1239] sm:text-3xl">
                {scratchCard.revealedMessage}
              </p>

              {isRevealed ? (
                <span className="mt-3 text-xs font-medium text-[#7E5A65]">
                  {scratchCard.completedLabel}
                </span>
              ) : null}
            </div>

            {/* Celebration floating hearts when newly revealed */}
            <AnimatePresence>
              {justCompleted && !prefersReduced ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
                >
                  {CELEBRATION_HEARTS.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.5, x: 0, y: 12 }}
                      animate={{
                        opacity: [0, 1, 0],
                        scale: [0.6, 1.2, 0.9],
                        x: item.x,
                        y: item.y,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.95, delay: item.delay, ease: 'easeOut' }}
                      className="absolute text-rose-500"
                    >
                      <Heart className="h-5 w-5 fill-rose-500" />
                    </motion.div>
                  ))}
                </div>
              ) : null}
            </AnimatePresence>

            {/* Interactive Canvas Scratch Overlay */}
            <AnimatePresence>
              {!isRevealed ? (
                <motion.canvas
                  ref={canvasRef}
                  key="scratch-canvas"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReduced ? 0.15 : 0.45 }}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  aria-label={scratchCard.overlayPrompt}
                  className="absolute inset-0 h-full w-full cursor-grab touch-none active:cursor-grabbing select-none"
                />
              ) : null}
            </AnimatePresence>
          </div>

          {/* Fallback Reveal / Replay Control */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1">
            {!isRevealed ? (
              <>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#6E4E58] tabular-nums">
                  <Sparkles className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
                  <span>{scratchPercent > 0 ? `${scratchPercent}% ঘষা হয়েছে` : 'কার্ডের উপর ঘষে দেখো'}</span>
                </span>

                <button
                  type="button"
                  onClick={triggerReveal}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rose-300 bg-white px-5 py-2 font-display-bn text-sm font-medium text-rose-900 shadow-xs transition-all duration-150 hover:border-rose-400 hover:bg-rose-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  <Eye className="h-4 w-4 text-rose-600" aria-hidden="true" />
                  <span>{scratchCard.skipButtonLabel}</span>
                </button>
              </>
            ) : (
              <div className="flex w-full justify-center">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rose-200 bg-white/90 px-5 py-2 font-display-bn text-xs font-medium text-[#6E4E58] transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-900 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
                  <span>{scratchCard.resetLabel}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
