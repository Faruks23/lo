interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export function SectionHeader({ title, subtitle, align = 'center' }: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}>
      <div
        aria-hidden="true"
        className={`mb-3 flex items-center gap-2 ${isCentered ? 'justify-center' : 'justify-start'}`}
      >
        <span className="h-px w-8 bg-rose-300/80" />
        <span className="h-1.5 w-1.5 rotate-45 bg-rose-400" />
        <span className="h-px w-8 bg-rose-300/80" />
      </div>
      <h2 className="font-display-bn text-2xl font-bold leading-snug text-[#2B1920] sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2.5 text-sm leading-relaxed text-[#6E4E58] sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
