import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MailOpen } from 'lucide-react';
import { FloatingHearts } from '@/src/components/animations/FloatingHearts';
import { RosePetals } from '@/src/components/animations/RosePetals';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';
import type { ProposalContentConfig } from '@/src/types/proposal';

interface WelcomeScreenProps {
  welcome: ProposalContentConfig['welcome'];
  partnerName: string;
  creatorName: string;
  onEnter: () => void;
}

export function WelcomeScreen({
  welcome,
  partnerName,
  creatorName,
  onEnter,
}: WelcomeScreenProps) {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReduced = usePreferredMotion();

  const handleOpenSurprise = () => {
    if (isOpening) return;
    setIsOpening(true);
    const delay = prefersReduced ? 180 : 1050;
    window.setTimeout(() => {
      onEnter();
    }, delay);
  };

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,_#FFE6ED_0%,_#FFF8F9_52%,_#F6F1FF_100%)] px-4 py-10 pt-safe pb-safe">
      <FloatingHearts density="normal" />
      <RosePetals />

      {/* Soft ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-200/40 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />

      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0.15 : 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-lg text-center"
      >
        <AnimatePresence mode="wait">
          {!isOpening ? (
            <motion.div
              key="welcome-card"
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-rose-200/80 bg-white/80 px-6 py-10 shadow-[0_20px_50px_-24px_rgba(159,18,57,0.22)] backdrop-blur-md sm:px-10 sm:py-12"
            >
              {/* Envelope Emblem */}
              <div className="mx-auto mb-6 flex h-20 w-24 items-center justify-center">
                <svg viewBox="0 0 120 92" className="h-full w-full drop-shadow-sm" aria-hidden="true">
                  <rect
                    x="8"
                    y="16"
                    width="104"
                    height="68"
                    rx="12"
                    fill="#FFF5F7"
                    stroke="#F4728A"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M12 22 L60 56 L108 22"
                    fill="none"
                    stroke="#F4728A"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="60" cy="52" r="13" fill="#BE123C" />
                  <path
                    d="M60 57.5 C58.6 56.4 53.5 52.8 53.5 49.4 C53.5 47.4 55 46 56.9 46 C58 46 59.1 46.6 60 47.6 C60.9 46.6 62 46 63.1 46 C65 46 66.5 47.4 66.5 49.4 C66.5 52.8 61.4 56.4 60 57.5 Z"
                    fill="#FFF1F2"
                  />
                </svg>
              </div>

              <p className="text-xs font-medium tracking-wide text-rose-700/90 sm:text-sm">
                {creatorName} এর পক্ষ থেকে · {partnerName}র জন্য
              </p>

              <h1 className="mt-3 font-display-bn text-3xl font-bold leading-tight text-[#2B1920] sm:text-4xl">
                {welcome.greeting}
              </h1>

              <p className="mt-4 font-display-bn text-lg font-medium leading-relaxed text-rose-900 sm:text-xl">
                {welcome.headline}
              </p>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#6E4E58] sm:text-base">
                {welcome.supportingText}
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleOpenSurprise}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#BE123C] to-[#E04F6D] px-6 py-3.5 font-display-bn text-base font-semibold text-white shadow-[0_12px_28px_-10px_rgba(190,18,60,0.55)] transition-all duration-150 hover:brightness-105 active:scale-[0.98] sm:w-auto sm:px-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
                >
                  <span>{welcome.buttonLabel}</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="envelope-opening"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto flex flex-col items-center justify-center py-12"
            >
              <div className="relative flex h-44 w-56 items-center justify-center">
                {/* Rising glowing note */}
                <motion.div
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: -26, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute z-10 flex h-28 w-40 flex-col items-center justify-center rounded-2xl border border-rose-200 bg-[#FFFDF9] px-4 shadow-md"
                >
                  <Heart className="h-6 w-6 fill-rose-500 text-rose-500" aria-hidden="true" />
                  <span className="mt-2 font-handwritten text-base font-medium text-rose-900">
                    তোমার জন্য, {partnerName}
                  </span>
                </motion.div>

                {/* Open envelope body */}
                <div className="relative z-20 mt-12 flex h-28 w-48 items-center justify-center rounded-2xl border border-rose-300 bg-rose-50/95 shadow-lg">
                  <MailOpen className="h-8 w-8 text-rose-500" aria-hidden="true" />
                </div>
              </div>

              <p className="mt-5 font-display-bn text-base font-medium text-rose-900">
                {welcome.openingHint}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.main>
    </div>
  );
}
