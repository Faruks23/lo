import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Flower2, RotateCcw } from 'lucide-react';
import { HeartConfetti } from '@/src/components/animations/HeartConfetti';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';
import type { ProposalContentConfig } from '@/src/types/proposal';

export type ProposalResponseChoice = 'yes' | 'time' | null;

interface FinalProposalProps {
  finalProposal: ProposalContentConfig['finalProposal'];
  selectedResponse: ProposalResponseChoice;
  onSelectResponse: (choice: ProposalResponseChoice) => void;
}

function RoseCornerSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <path
        d="M22 98 C38 72, 62 52, 92 28"
        stroke="#FDA4AF"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M44 74 C32 68, 28 56, 36 50 C46 54, 48 64, 44 74 Z"
        fill="#FDA4AF"
        fillOpacity="0.22"
      />
      <path
        d="M66 54 C76 58, 86 52, 86 42 C76 38, 68 44, 66 54 Z"
        fill="#FDA4AF"
        fillOpacity="0.22"
      />
      <circle cx="88" cy="28" r="14" fill="#FB7185" fillOpacity="0.22" />
      <circle cx="88" cy="28" r="8" fill="#FFE4E6" fillOpacity="0.28" />
    </svg>
  );
}

function GentleFlowerCrest({ prefersReduced }: { prefersReduced: boolean }) {
  return (
    <motion.div
      initial={prefersReduced ? false : { scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-rose-200/35 bg-rose-200/15"
    >
      <motion.div
        animate={prefersReduced ? undefined : { rotate: [0, 6, -6, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Flower2 className="h-10 w-10 text-rose-200" aria-hidden="true" />
      </motion.div>
    </motion.div>
  );
}

export function FinalProposal({
  finalProposal,
  selectedResponse,
  onSelectResponse,
}: FinalProposalProps) {
  const prefersReduced = usePreferredMotion();
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);

  const handleChooseYes = () => {
    setConfettiBurstKey((prev) => prev + 1);
    onSelectResponse('yes');
  };

  const handleChooseTime = () => {
    onSelectResponse('time');
  };

  return (
    <section
      id="proposal"
      className="relative z-10 overflow-hidden bg-[radial-gradient(ellipse_at_top,_#881337_0%,_#4C0519_58%,_#2B0612_100%)] px-4 py-20 text-[#FFF8F9] sm:px-6 sm:py-28"
    >
      {/* Soft cinematic glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-rose-400/20 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-pink-400/10 blur-3xl"
      />

      {/* Confetti celebration when Button 1 is selected */}
      <HeartConfetti key={confettiBurstKey} active={selectedResponse === 'yes'} />

      <div className="relative z-10 mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReduced ? 0.15 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-rose-200/25 bg-[#3A0716]/65 px-6 py-10 text-center shadow-[0_30px_70px_-24px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-12 sm:py-14"
        >
          {/* Decorative vector roses */}
          <RoseCornerSvg className="pointer-events-none absolute top-2 right-2 h-24 w-24 opacity-80 sm:h-28 sm:w-28" />
          <RoseCornerSvg className="pointer-events-none absolute bottom-2 left-2 h-24 w-24 rotate-180 opacity-65 sm:h-28 sm:w-28" />

          <AnimatePresence mode="wait">
            {selectedResponse === null ? (
              <motion.div
                key="proposal-question"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                <p className="font-handwritten text-2xl font-medium text-rose-200 sm:text-3xl">
                  {finalProposal.salutation}
                </p>

                <p className="mt-3 text-sm tracking-wide text-rose-100/85 sm:text-base">
                  {finalProposal.leadIn}
                </p>

                <div className="my-7 flex items-center justify-center gap-3" aria-hidden="true">
                  <span className="h-px w-10 bg-rose-300/35" />
                  <Heart className="h-4 w-4 fill-rose-300 text-rose-300" />
                  <span className="h-px w-10 bg-rose-300/35" />
                </div>

                <h2 className="font-display-bn text-3xl font-bold leading-tight text-[#FFFDFB] sm:text-5xl">
                  {finalProposal.question}
                </h2>

                <div className="mx-auto mt-7 max-w-xl space-y-4 text-sm leading-relaxed tracking-wide text-rose-100/95 sm:text-base sm:leading-loose">
                  {finalProposal.supportingParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Accessible, stationary, respectful CTA buttons */}
                <div className="mt-10 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center sm:gap-4">
                  <button
                    type="button"
                    onClick={handleChooseYes}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFF1F2] to-[#FFE4E6] px-7 py-3.5 font-display-bn text-base font-bold text-[#881337] shadow-[0_14px_30px_-10px_rgba(255,228,230,0.4)] transition-all duration-150 hover:brightness-105 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#4C0519]"
                  >
                    <span>{finalProposal.yesButtonLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleChooseTime}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-rose-200/45 bg-white/10 px-7 py-3.5 font-display-bn text-base font-semibold text-rose-50 transition-all duration-150 hover:border-rose-200/75 hover:bg-white/15 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#4C0519]"
                  >
                    <span>{finalProposal.timeButtonLabel}</span>
                  </button>
                </div>
              </motion.div>
            ) : selectedResponse === 'yes' ? (
              <motion.div
                key="proposal-yes-response"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                aria-live="polite"
                className="relative z-10 py-4"
              >
                <motion.div
                  animate={prefersReduced ? undefined : { scale: [1, 1.14, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-rose-200/40 bg-rose-300/20"
                >
                  <Heart className="h-10 w-10 fill-rose-200 text-rose-200" aria-hidden="true" />
                </motion.div>

                <div className="mx-auto max-w-lg space-y-4">
                  {finalProposal.yesResponseLines.map((line, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? 'font-display-bn text-2xl font-bold leading-snug text-[#FFFDFB] sm:text-3xl'
                          : 'font-handwritten text-xl leading-relaxed text-rose-100 sm:text-2xl'
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => onSelectResponse(null)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-rose-200/30 bg-white/5 px-5 py-2 text-xs font-medium text-rose-100/85 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{finalProposal.revisitLabel}</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="proposal-time-response"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                aria-live="polite"
                className="relative z-10 py-4"
              >
                <GentleFlowerCrest prefersReduced={prefersReduced} />

                <div className="mx-auto max-w-lg space-y-4">
                  {finalProposal.timeResponseLines.map((line, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? 'font-display-bn text-xl font-semibold leading-relaxed text-[#FFFDFB] sm:text-2xl'
                          : 'font-handwritten text-xl leading-relaxed text-rose-100 sm:text-2xl'
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => onSelectResponse(null)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-rose-200/30 bg-white/5 px-5 py-2 text-xs font-medium text-rose-100/85 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{finalProposal.revisitLabel}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
