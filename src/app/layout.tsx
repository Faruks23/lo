import type { Metadata, Viewport } from 'next';
import '../index.css';

export const metadata: Metadata = {
  title: 'শুধু তোমার জন্য, সেফা ❤️',
  description: 'ফারুকের পক্ষ থেকে সেফার জন্য একটি ব্যক্তিগত ও আবেগঘন ভালোবাসার সারপ্রাইজ ওয়েবসাইট।',
  openGraph: {
    title: 'শুধু তোমার জন্য, সেফা ❤️',
    description: 'ফারুকের পক্ষ থেকে সেফার জন্য একটি ব্যক্তিগত ও আবেগঘন ভালোবাসার সারপ্রাইজ ওয়েবসাইট।',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#FFF5F7',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Atma:wght@400;500;600;700&family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-blush-50 text-ink-primary antialiased selection:bg-rose-200 selection:text-rose-950 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}