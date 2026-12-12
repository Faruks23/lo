import { motion, AnimatePresence } from 'motion/react';
import { Heart, ChevronUp, Mail } from 'lucide-react';
import { SectionHeader } from '@/src/components/common/SectionHeader';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';
import type { ProposalContentConfig } from '@/src/types/proposal';

interface LoveLetterProps {
  loveLetter: ProposalContentConfig['loveLetter'];
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
}

export function LoveLetter({ loveLetter, isOpen, onToggleOpen }: LoveLetterProps) {
  const prefersReduced = usePreferredMotion();

  return (
    <section
      id="letter"
      className="relative z-10 bg-gradient-to-b from-transparent via-rose-50/60 to-transparent px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-2xl">
        <SectionHeader title={loveLetter.sectionTitle} />

        <div className="mt-10 sm:mt-12">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-w-md"
              >
                <button
                  type="button"
                  onClick={() => onToggleOpen(true)}
                  aria-expanded={false}
                  className="group relative w-full rounded-3xl border border-rose-200/90 bg-gradient-to-br from-[#FFF4F6] to-[#FFE7ED] p-6 text-center shadow-[0_18px_40px_-24px_rgba(159,18,57,0.3)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99] sm:p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  {/* Envelope flap lines */}
                  <svg
                    viewBox="0 0 320 190"
                    className="mx-auto w-full max-w-[280px] drop-shadow-xs"
                    aria-hidden="true"
                  >
                    <rect
                      x="10"
                      y="24"
                      width="300"
                      height="156"
                      rx="16"
                      fill="#FFFDF9"
                      stroke="#F4728A"
                      strokeWidth="2"
                    />
                    <path
                      d="M14 30 L160 120 L306 30"
                      fill="#FFE8EE"
                      fillOpacity="0.65"
                      stroke="#F4728A"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M16 174 L118 96 M304 174 L202 96"
                      stroke="#FBCFE8"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    {/* Crimson wax seal */}
                    <g className="transition-transform duration-200 group-hover:scale-105 origin-center">
                      <circle cx="160" cy="116" r="24" fill="#9F1239" />
                      <circle
                        cx="160"
                        cy="116"
                        r="19"
                        fill="none"
                        stroke="#FDA4AF"
                        strokeOpacity="0.45"
                        strokeWidth="1.2"
                      />
                    </g>
                  </svg>

                  <div className="mt-4 flex flex-col items-center">
                    <span className="font-handwritten text-xl font-semibold text-rose-950">
                      {loveLetter.envelopeLabel}
                    </span>
                    <span className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-rose-600 px-5 py-2 font-display-bn text-sm font-medium text-white shadow-sm transition-colors group-hover:bg-rose-700">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{loveLetter.openPrompt}</span>
                    </span>
                  </div>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: prefersReduced ? 0.15 : 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="letter-paper relative mx-auto rounded-3xl border border-rose-200/90 px-6 py-8 shadow-[0_24px_56px_-28px_rgba(159,18,57,0.28)] sm:px-10 sm:py-11"
              >
                <div className="mb-6 flex items-center justify-between border-b border-rose-200/70 pb-4">
                  <div className="flex items-center gap-2 text-rose-800">
                    <Heart className="h-4 w-4 fill-rose-500 text-rose-500" aria-hidden="true" />
                    <span className="font-display-bn text-sm font-semibold">
                      {loveLetter.envelopeLabel}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleOpen(false)}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 text-xs font-medium text-[#6E4E58] transition-colors hover:bg-rose-100/70 hover:text-rose-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                  >
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    <span>{loveLetter.closeLabel}</span>
                  </button>
                </div>

                <div className="space-y-4 font-handwritten text-lg leading-[2.15rem] text-[#2B1920] sm:text-xl sm:leading-[2.25rem]">
                  {loveLetter.paragraphs.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: prefersReduced ? 0 : 0.08 * idx,
                      }}
                      className={idx === 0 ? 'font-semibold text-rose-900' : ''}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-8 border-t border-rose-200/70 pt-5 text-right font-handwritten text-xl text-rose-900 sm:text-2xl">
                  <p>{loveLetter.closingLine}</p>
                  <p className="mt-1 font-semibold">{loveLetter.signature}</p>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
