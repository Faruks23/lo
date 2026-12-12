import { Heart, RotateCcw } from 'lucide-react';

interface HeaderNavProps {
  partnerName: string;
  onReplayWelcome: () => void;
}

const NAV_LINKS = [
  { href: '#intro', label: 'পরিচিতি' },
  { href: '#story', label: 'গল্প' },
  { href: '#letter', label: 'চিঠি' },
  { href: '#reasons', label: 'কারণগুলো' },
  { href: '#proposal', label: 'শেষ সারপ্রাইজ' },
];

export function HeaderNav({ partnerName, onReplayWelcome }: HeaderNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-rose-200/70 bg-[#FFF8F9]/88 backdrop-blur-md pt-safe">
      <div className="mx-auto flex h-13 max-w-5xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Brand Title */}
        <a
          href="#intro"
          className="inline-flex min-h-[44px] items-center gap-1.5 font-display-bn text-base font-semibold tracking-tight text-rose-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-lg px-1"
        >
          <span>{partnerName}র জন্য</span>
          <Heart className="h-4 w-4 fill-rose-500 text-rose-500" aria-hidden="true" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="অধ্যায় নেভিগেশন"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#6E4E58]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 transition-colors duration-150 hover:text-rose-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary contextual action */}
        <button
          type="button"
          onClick={onReplayWelcome}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-rose-200 bg-white/90 px-3.5 py-2 text-xs font-medium text-rose-900 transition-all duration-150 hover:border-rose-300 hover:bg-rose-50 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
        >
          <RotateCcw className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
          <span>প্রথম থেকে</span>
        </button>
      </div>
    </header>
  );
}
