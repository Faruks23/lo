import { useCallback } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import { PROPOSAL_CONTENT } from '@/src/data/proposal-content';
import { useLocalStorage } from '@/src/hooks/useLocalStorage';
import { FloatingHearts } from '@/src/components/animations/FloatingHearts';
import { RosePetals } from '@/src/components/animations/RosePetals';
import { HeaderNav } from '@/src/components/common/HeaderNav';
import { Footer } from '@/src/components/common/Footer';
import { WelcomeScreen } from '@/src/components/sections/WelcomeScreen';
import { RomanticIntroduction } from '@/src/components/sections/RomanticIntroduction';
import { StoryTimeline } from '@/src/components/sections/StoryTimeline';
import { LoveLetter } from '@/src/components/sections/LoveLetter';
import { ReasonsCards } from '@/src/components/sections/ReasonsCards';
import { ScratchCard } from '@/src/components/sections/ScratchCard';
import { UniverseSection } from '@/src/components/sections/UniverseSection';
import { FinalProposal, type ProposalResponseChoice } from '@/src/components/sections/FinalProposal';
import type { ExperienceProgress } from '@/src/types/proposal';

const INITIAL_PROGRESS: ExperienceProgress = {
  hasEnteredStory: false,
  hasOpenedLetter: false,
  revealedCardIds: [],
  hasScratchedCard: false,
  proposalResponse: null,
};

export default function App() {
  const [progress, setProgress] = useLocalStorage<ExperienceProgress>(
    'sefa-proposal-progress-v1',
    INITIAL_PROGRESS,
  );

  const handleEnterStory = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasEnteredStory: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setProgress]);

  const handleReplayWelcome = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasEnteredStory: false }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setProgress]);

  const handleContinueToStory = useCallback(() => {
    const storyEl = document.getElementById('story');
    if (storyEl) {
      storyEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleLetter = useCallback(
    (open: boolean) => {
      setProgress((prev) => ({ ...prev, hasOpenedLetter: open }));
    },
    [setProgress],
  );

  const handleRevealCard = useCallback(
    (cardId: string) => {
      setProgress((prev) => {
        if (prev.revealedCardIds.includes(cardId)) {
          return prev;
        }
        return {
          ...prev,
          revealedCardIds: [...prev.revealedCardIds, cardId],
        };
      });
    },
    [setProgress],
  );

  const handleScratchReveal = useCallback(
    (revealed: boolean) => {
      setProgress((prev) => ({ ...prev, hasScratchedCard: revealed }));
    },
    [setProgress],
  );

  const handleProposalResponse = useCallback(
    (choice: ProposalResponseChoice) => {
      setProgress((prev) => ({ ...prev, proposalResponse: choice }));
    },
    [setProgress],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[radial-gradient(ellipse_at_top,_#FFEFF3_0%,_#FFF8F9_48%,_#FFFDFB_100%)] text-[#2B1920] overflow-x-hidden">
        <AnimatePresence mode="wait">
          {!progress.hasEnteredStory ? (
            <motion.div
              key="welcome-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <WelcomeScreen
                welcome={PROPOSAL_CONTENT.welcome}
                partnerName={PROPOSAL_CONTENT.partnerName}
                creatorName={PROPOSAL_CONTENT.creatorName}
                onEnter={handleEnterStory}
              />
            </motion.div>
          ) : (
            <motion.div
              key="story-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="relative"
            >
              <FloatingHearts density="subtle" />
              <RosePetals />

              <HeaderNav
                partnerName={PROPOSAL_CONTENT.partnerName}
                onReplayWelcome={handleReplayWelcome}
              />

              <main>
                <RomanticIntroduction
                  introduction={PROPOSAL_CONTENT.introduction}
                  onContinue={handleContinueToStory}
                />

                <StoryTimeline timelineSection={PROPOSAL_CONTENT.timelineSection} />

                <LoveLetter
                  loveLetter={PROPOSAL_CONTENT.loveLetter}
                  isOpen={progress.hasOpenedLetter}
                  onToggleOpen={handleToggleLetter}
                />

                <ReasonsCards
                  specialSection={PROPOSAL_CONTENT.specialSection}
                  reasonsCarouselSection={PROPOSAL_CONTENT.reasonsCarouselSection}
                  revealedCardIds={progress.revealedCardIds}
                  onRevealCard={handleRevealCard}
                />

                <ScratchCard
                  scratchCard={PROPOSAL_CONTENT.scratchCard}
                  isRevealed={Boolean(progress.hasScratchedCard)}
                  onRevealChange={handleScratchReveal}
                />

                <UniverseSection universeSection={PROPOSAL_CONTENT.universeSection} />

                <FinalProposal
                  finalProposal={PROPOSAL_CONTENT.finalProposal}
                  selectedResponse={progress.proposalResponse ?? null}
                  onSelectResponse={handleProposalResponse}
                />
              </main>

              <Footer footer={PROPOSAL_CONTENT.footer} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
