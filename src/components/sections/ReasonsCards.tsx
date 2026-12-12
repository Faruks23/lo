import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smile,
  Heart,
  CloudSun,
  MessageCircleHeart,
  Sparkles,
  Star,
  ChevronLeft,
  ChevronRight,
  Clock,
  Feather,
} from 'lucide-react';
import { SectionHeader } from '@/src/components/common/SectionHeader';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';
import type { ProposalContentConfig, SpecialCardItem, ReasonSlide } from '@/src/types/proposal';

interface ReasonsCardsProps {
  specialSection: ProposalContentConfig['specialSection'];
  reasonsCarouselSection: ProposalContentConfig['reasonsCarouselSection'];
  revealedCardIds: string[];
  onRevealCard: (id: string) => void;
}

function SpecialIcon({ name }: { name: SpecialCardItem['iconName'] }) {
  const cls = 'h-5 w-5 text-rose-600';
  switch (name) {
    case 'smile':
      return <Smile className={cls} aria-hidden="true" />;
    case 'heart':
      return <Heart className={cls} aria-hidden="true" />;
    case 'cloud':
      return <CloudSun className={cls} aria-hidden="true" />;
    case 'message':
      return <MessageCircleHeart className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'star':
      return <Star className={cls} aria-hidden="true" />;
  }
}

function SlideIllustration({ kind }: { kind: ReasonSlide['illustrationKey'] }) {
  const iconCls = 'h-8 w-8 text-rose-600';
  switch (kind) {
    case 'smile':
      return <Smile className={iconCls} aria-hidden="true" />;
    case 'voice':
      return <MessageCircleHeart className={iconCls} aria-hidden="true" />;
    case 'care':
      return <Heart className={iconCls} aria-hidden="true" />;
    case 'simplicity':
      return <Feather className={iconCls} aria-hidden="true" />;
    case 'pout':
      return <CloudSun className={iconCls} aria-hidden="true" />;
    case 'time':
      return <Clock className={iconCls} aria-hidden="true" />;
  }
}

export function ReasonsCards({
  specialSection,
  reasonsCarouselSection,
  revealedCardIds,
  onRevealCard,
}: ReasonsCardsProps) {
  const prefersReduced = usePreferredMotion();
  const [burstId, setBurstId] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const slides = reasonsCarouselSection.slides;

  const handleCardTap = (id: string) => {
    onRevealCard(id);
    setBurstId(id);
    window.setTimeout(() => {
      setBurstId((current) => (current === id ? null : current));
    }, 650);
  };

  const goToSlide = (nextIdx: number) => {
    const wrapped = (nextIdx + slides.length) % slides.length;
    setDirection(nextIdx > activeSlide ? 1 : -1);
    setActiveSlide(wrapped);
  };

  const currentSlide = slides[activeSlide];

  return (
    <div className="relative z-10">
      {/* Section 9: Why You Are Special — 6 interactive cards */}
      <section id="special" className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            title={specialSection.title}
            subtitle={specialSection.subtitle}
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
            {specialSection.cards.map((card) => {
              const isRevealed = revealedCardIds.includes(card.id);
              const showBurst = burstId === card.id && !prefersReduced;

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => handleCardTap(card.id)}
                  aria-pressed={isRevealed}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  className={`relative flex min-h-[168px] w-full flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                    isRevealed
                      ? 'border-rose-300 bg-white shadow-[0_14px_32px_-20px_rgba(190,18,60,0.28)]'
                      : 'border-rose-200/80 bg-[#FFF3F6]/90 hover:border-rose-300 hover:bg-white'
                  }`}
                >
                  {/* Small heart burst animation on tap */}
                  <AnimatePresence>
                    {showBurst ? (
                      <motion.span
                        initial={{ opacity: 0.95, scale: 0.6, y: 0 }}
                        animate={{ opacity: 0, scale: 1.5, y: -24 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        aria-hidden="true"
                        className="pointer-events-none absolute top-4 right-4 text-rose-500"
                      >
                        <Heart className="h-5 w-5 fill-rose-500" />
                      </motion.span>
                    ) : null}
                  </AnimatePresence>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100/80">
                      <SpecialIcon name={card.iconName} />
                    </div>
                    <span className="text-xs font-medium text-rose-700/80">
                      {isRevealed ? specialSection.revealedHint : specialSection.tapHint}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display-bn text-lg font-bold text-[#2B1920]">
                      {card.title}
                    </h3>

                    <AnimatePresence mode="wait">
                      {isRevealed ? (
                        <motion.p
                          key="revealed"
                          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28 }}
                          className="mt-2 text-sm leading-relaxed text-[#4E353E] sm:text-base"
                        >
                          {card.message}
                        </motion.p>
                      ) : (
                        <motion.p
                          key="hidden"
                          initial={{ opacity: 0.7 }}
                          animate={{ opacity: 0.7 }}
                          className="mt-2 text-sm text-[#7E5A65]"
                        >
                          ট্যাপ করলে মনের কথাটা দেখা যাবে...
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 11: Swipeable Reasons Carousel */}
      <section
        id="reasons"
        className="bg-gradient-to-b from-transparent via-[#F6F1FF]/55 to-transparent px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-3xl">
          <SectionHeader
            title={reasonsCarouselSection.title}
            subtitle={reasonsCarouselSection.subtitle}
          />

          <div className="mt-10">
            <div className="relative overflow-hidden rounded-3xl border border-rose-200/80 bg-white/95 p-6 shadow-[0_20px_48px_-28px_rgba(159,18,57,0.24)] sm:p-10">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentSlide.id}
                  custom={direction}
                  drag={prefersReduced ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={(_event, info) => {
                    if (info.offset.x < -45) {
                      goToSlide(activeSlide + 1);
                    } else if (info.offset.x > 45) {
                      goToSlide(activeSlide - 1);
                    }
                  }}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction > 0 ? 36 : -36 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction > 0 ? -36 : 36 }
                  }
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-h-[210px] cursor-grab flex-col items-center justify-center text-center active:cursor-grabbing select-none"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 border border-rose-200/70">
                    <SlideIllustration kind={currentSlide.illustrationKey} />
                  </div>

                  <h3 className="mt-5 font-display-bn text-2xl font-bold text-[#2B1920] sm:text-3xl">
                    {currentSlide.title}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C3E48] sm:text-base">
                    {currentSlide.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Controls Row */}
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-rose-100 pt-5">
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide - 1)}
                  aria-label="আগের কারণ"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-rose-200 bg-white text-rose-900 transition-colors hover:bg-rose-50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="flex flex-col items-center gap-2">
                  <div className="flex items-center gap-2" role="tablist" aria-label="কারণসমূহ">
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeSlide}
                        aria-label={`${idx + 1} নম্বর কারণ: ${slide.title}`}
                        onClick={() => goToSlide(idx)}
                        className="flex min-h-[44px] min-w-[20px] items-center justify-center focus-visible:outline-none"
                      >
                        <span
                          className={`block h-2 rounded-full transition-all duration-200 ${
                            idx === activeSlide
                              ? 'w-6 bg-rose-600'
                              : 'w-2 bg-rose-200 hover:bg-rose-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-[#7E5A65]">
                    {reasonsCarouselSection.swipeHint}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide + 1)}
                  aria-label="পরবর্তী কারণ"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-rose-200 bg-white text-rose-900 transition-colors hover:bg-rose-50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
