'use client';

import { useCallback, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import { PROPOSAL_CONTENT } from '@/data/proposal-content';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { FloatingHearts } from '@/components/animations/FloatingHearts';
import { RosePetals } from '@/components/animations/RosePetals';
import { HeaderNav } from '@/components/common/HeaderNav';
import { Footer } from '@/components/common/Footer';
import { WelcomeScreen } from '@/components/sections/WelcomeScreen';
import { RomanticIntroduction } from '@/components/sections/RomanticIntroduction';
import { StoryTimeline } from '@/components/sections/StoryTimeline';
import { LoveLetter } from '@/components/sections/LoveLetter';
import { ReasonsCards } from '@/components/sections/ReasonsCards';
import { ScratchCard } from '@/components/sections/ScratchCard';
import { UniverseSection } from '@/components/sections/UniverseSection';
import { FinalProposal, type ProposalResponseChoice } from '@/components/sections/FinalProposal';
import { LocationShareForm } from '@/components/sections/LocationShareForm';
import type { ExperienceProgress } from '@/types/proposal';

const INITIAL_PROGRESS: ExperienceProgress = {
  hasEnteredStory: false,
  hasOpenedLetter: false,
  revealedCardIds: [],
  hasScratchedCard: false,
  proposalResponse: null,
};

export default function App() {
  const [locationGateComplete, setLocationGateComplete] = useState(false);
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
      if (choice) {
        void fetch('/api/proposal-responses', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            partnerName: PROPOSAL_CONTENT.partnerName,
            choice,
          }),
        }).then((response) => {
          if (!response.ok) {
            console.error('Could not save proposal response.');
          }
        }).catch((error: unknown) => {
          console.error('Could not save proposal response.', error);
        });
      }
    },
    [setProgress],
  );

  const locationSharingEnabled =
    process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_ENABLE_LOCATION_TESTING === 'true';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-[radial-gradient(ellipse_at_top,#FFEFF3_0%,#FFF8F9_48%,#FFFDFB_100%)] text-ink-primary overflow-x-hidden">
        {locationSharingEnabled && !locationGateComplete ? (
          <LocationShareForm onContinue={() => setLocationGateComplete(true)} />
        ) : (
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
        )}
      </div>
    </MotionConfig>
  );
}
