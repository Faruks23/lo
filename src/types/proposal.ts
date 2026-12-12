export interface TimelineEntry {
  id: string;
  title: string;
  message: string;
  date?: string;
  photoUrl?: string;
  photoAlt?: string;
  chapterLabel: string;
}

export interface SpecialCardItem {
  id: string;
  title: string;
  message: string;
  iconName: 'smile' | 'heart' | 'cloud' | 'message' | 'sparkles' | 'star';
}

export interface ReasonSlide {
  id: string;
  title: string;
  subtitle: string;
  illustrationKey: 'smile' | 'voice' | 'care' | 'simplicity' | 'pout' | 'time';
}

export interface GalleryMemory {
  id: string;
  imageUrl: string;
  alt: string;
  caption: string;
  date?: string;
}

export interface LoveCoupon {
  id: string;
  title: string;
  note: string;
}

export interface CountdownConfig {
  enabled: boolean;
  targetDateISO: string;
  eventTitle: string;
  description: string;
}

export interface ProposalContentConfig {
  siteTitle: string;
  partnerName: string;
  creatorName: string;
  welcome: {
    greeting: string;
    headline: string;
    supportingText: string;
    buttonLabel: string;
    openingHint: string;
  };
  introduction: {
    lineOne: string;
    lineTwo: string;
    buttonLabel: string;
  };
  timelineSection: {
    title: string;
    subtitle: string;
    entries: TimelineEntry[];
  };
  loveLetter: {
    sectionTitle: string;
    envelopeLabel: string;
    openPrompt: string;
    closeLabel: string;
    sealText: string;
    paragraphs: string[];
    closingLine: string;
    signature: string;
  };
  specialSection: {
    title: string;
    subtitle: string;
    tapHint: string;
    revealedHint: string;
    cards: SpecialCardItem[];
  };
  reasonsCarouselSection: {
    title: string;
    subtitle: string;
    swipeHint: string;
    slides: ReasonSlide[];
  };
  gallerySection: {
    title: string;
    subtitle: string;
    memories: GalleryMemory[];
  };
  scratchCard: {
    heading: string;
    subtitle: string;
    overlayPrompt: string;
    revealedMessage: string;
    skipButtonLabel: string;
    resetLabel: string;
    completedLabel: string;
  };
  universeSection: {
    heading: string;
    message: string;
    constellationHint: string;
  };
  giftBox: {
    heading: string;
    message: string;
    nextButtonLabel: string;
  };
  countdown: CountdownConfig;
  couponsSection: {
    title: string;
    coupons: LoveCoupon[];
  };
  finalProposal: {
    salutation: string;
    leadIn: string;
    question: string;
    supportingParagraphs: string[];
    yesButtonLabel: string;
    timeButtonLabel: string;
    yesResponseLines: string[];
    timeResponseLines: string[];
    revisitLabel: string;
  };
  music: {
    audioPath: string;
    playLabel: string;
    pauseLabel: string;
  };
  footer: {
    message: string;
    creatorCredit: string;
    dedication: string;
  };
}

export interface ExperienceProgress {
  hasEnteredStory: boolean;
  hasOpenedLetter: boolean;
  revealedCardIds: string[];
  hasScratchedCard?: boolean;
  proposalResponse?: 'yes' | 'time' | null;
}
