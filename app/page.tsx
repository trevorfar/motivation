'use client';

import { EB_Garamond } from 'next/font/google';
import quotes from '@/quotes';

const garamond = EB_Garamond({ subsets: ['latin'], weight: ['400', '500'] });

function getDailyQuote() {
  const now = new Date();
  // Before 7am, show the previous day's quote
  const date = now.getHours() < 7 ? new Date(now.getTime() - 86_400_000) : now;
  const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  return quotes[seed % quotes.length];
}

function getDateLabel() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

export default function Home() {
  const quote = getDailyQuote();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-8 py-16 bg-[#FAFAF7] dark:bg-[#111110]">
      <div className="max-w-2xl w-full">
        <div
          aria-hidden="true"
          className="text-[8rem] leading-none text-neutral-200 dark:text-neutral-800 select-none font-serif -mb-6"
        >
          &ldquo;
        </div>

        <blockquote
          className={`${garamond.className} text-3xl md:text-4xl text-neutral-900 dark:text-neutral-100 leading-relaxed tracking-tight`}
        >
          {quote.text}
        </blockquote>

        <div className="mt-8 flex items-center gap-3">
          <div className="h-px w-6 bg-neutral-300 dark:bg-neutral-700" />
          <p className="text-sm text-neutral-500 dark:text-neutral-500 tracking-widest uppercase">
            {quote.author}
          </p>
        </div>
      </div>

      <p className="fixed bottom-8 text-xs text-neutral-300 dark:text-neutral-700 tracking-widest uppercase">
        {getDateLabel()}
      </p>
    </main>
  );
}
