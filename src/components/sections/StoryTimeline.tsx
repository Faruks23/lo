import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ImageIcon } from 'lucide-react';
import { SectionHeader } from '@/src/components/common/SectionHeader';
import { usePreferredMotion } from '@/src/hooks/usePreferredMotion';
import type { ProposalContentConfig, TimelineEntry } from '@/src/types/proposal';

interface StoryTimelineProps {
  timelineSection: ProposalContentConfig['timelineSection'];
}

function TimelinePhoto({ photoUrl, title }: { photoUrl: string; title: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="mt-4 flex h-44 w-full flex-col items-center justify-center rounded-xl border border-rose-200/70 bg-rose-50/70 px-4 text-center">
        <ImageIcon className="h-6 w-6 text-rose-400" aria-hidden="true" />
        <p className="mt-2 text-xs text-[#6E4E58]">{title}</p>
      </div>
    );
  }

  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-rose-200/70 bg-rose-50">
      <img
        src={photoUrl}
        alt={title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-48 w-full object-cover"
      />
    </div>
  );
}

function TimelineCard({
  entry,
  index,
  prefersReduced,
}: {
  entry: TimelineEntry;
  index: number;
  prefersReduced: boolean;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: prefersReduced ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: prefersReduced ? 0.15 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-10 md:grid md:grid-cols-2 md:gap-12 md:pl-0"
    >
      {/* Milestone heart node */}
      <div
        aria-hidden="true"
        className="absolute top-5 left-0 flex h-7 w-7 items-center justify-center rounded-full border border-rose-300 bg-[#FFF8F9] shadow-xs md:left-1/2 md:-translate-x-1/2"
      >
        <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
      </div>

      {/* Card column placement: alternates left/right on desktop */}
      <div className={isEven ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4'}>
        <div className="rounded-2xl border border-rose-200/80 bg-white/90 p-5 shadow-[0_12px_30px_-20px_rgba(159,18,57,0.22)] sm:p-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-rose-700/85">
            <span>{entry.chapterLabel}</span>
            {entry.date ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#6E4E58]">{entry.date}</span>
              </>
            ) : null}
          </div>

          <h3 className="mt-2 font-display-bn text-lg font-bold text-[#2B1920] sm:text-xl">
            {entry.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#4E353E] sm:text-base">
            {entry.message}
          </p>

          {entry.photoUrl ? (
            <TimelinePhoto photoUrl={entry.photoUrl} title={entry.photoAlt || entry.title} />
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export function StoryTimeline({ timelineSection }: StoryTimelineProps) {
  const prefersReduced = usePreferredMotion();

  return (
    <section id="story" className="relative z-10 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          title={timelineSection.title}
          subtitle={timelineSection.subtitle}
        />

        <div className="relative mt-12 sm:mt-16">
          {/* Vertical timeline stem */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 w-px bg-gradient-to-b from-rose-200 via-rose-300 to-rose-200 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8 sm:space-y-10">
            {timelineSection.entries.map((entry, index) => (
              <TimelineCard
                key={entry.id}
                entry={entry}
                index={index}
                prefersReduced={prefersReduced}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
