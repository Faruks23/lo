import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { RomanticHeartSvg } from '@/src/components/animations/RomanticHeartSvg';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';
import type { ProposalContentConfig } from '@/src/types/proposal';

interface RomanticIntroductionProps {
  introduction: ProposalContentConfig['introduction'];
  onContinue: () => void;
}

export function RomanticIntroduction({
  introduction,
  onContinue,
}: RomanticIntroductionProps) {
  const prefersReduced = usePreferredMotion();

  return (
    <section
      id="intro"
      className="relative z-10 flex min-h-[84dvh] items-center justify-center px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: prefersReduced ? 0.15 : 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-2xl text-center"
      >
        <RomanticHeartSvg />

        <h1 className="mt-8 font-display-bn text-2xl font-semibold leading-relaxed text-[#2B1920] sm:text-3xl lg:text-4xl">
          {introduction.lineOne}
        </h1>

        <p className="mt-5 font-handwritten text-xl font-medium leading-relaxed text-[#9F1239] sm:text-2xl">
          {introduction.lineTwo}
        </p>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-rose-300/90 bg-white/90 px-7 py-3 font-display-bn text-base font-semibold text-rose-900 shadow-sm transition-all duration-150 hover:border-rose-400 hover:bg-rose-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <span>{introduction.buttonLabel}</span>
            <ArrowDown className="h-4 w-4 text-rose-600" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
