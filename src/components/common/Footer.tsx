import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';
import type { ProposalContentConfig } from '@/src/types/proposal';

interface FooterProps {
  footer: ProposalContentConfig['footer'];
}

export function Footer({ footer }: FooterProps) {
  const prefersReduced = usePreferredMotion();

  return (
    <footer className="relative z-10 border-t border-rose-200/70 bg-[#FFF3F6]/90 px-4 py-12 text-center pb-safe">
      <div className="mx-auto max-w-xl">
        <motion.div
          animate={prefersReduced ? undefined : { scale: [1, 1.14, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-600"
          aria-hidden="true"
        >
          <Heart className="h-5 w-5 fill-rose-500 text-rose-500" />
        </motion.div>

        <p className="font-display-bn text-base font-medium text-[#2B1920] sm:text-lg">
          {footer.message}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-[#6E4E58]">
          <span>{footer.creatorCredit}</span>
          <span aria-hidden="true">·</span>
          <span>{footer.dedication}</span>
        </div>
      </div>
    </footer>
  );
}
