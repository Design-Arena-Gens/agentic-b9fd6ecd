"use client";

import { useState } from "react";

const greetings = [
  {
    headline: "You made it!",
    message:
      "Here is a happy little corner that always remembers to say hii first.",
    footnote: "Refresh your day with a gentle hello whenever you land here.",
  },
  {
    headline: "You are welcome here",
    message: "Take a deep breath, relax your shoulders, and enjoy the calm glow.",
    footnote: "Tiny reminder: you deserve kindness—including your own.",
  },
  {
    headline: "Let the smile linger",
    message:
      "Maybe send a quick hi to someone you care about. Warmth spreads fast.",
    footnote: "A cheerful ping can brighten more timelines than you think.",
  },
];

function shuffle<T>(items: readonly T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const randomArray = new Uint32Array(1);
    crypto.getRandomValues(randomArray);
    const j = randomArray[0] % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function GreetingCard() {
  const [randomizedGreetings] = useState(() => shuffle(greetings));
  const [index, setIndex] = useState(0);

  const current = randomizedGreetings[index];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % randomizedGreetings.length);
  };

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-10 text-center shadow-[0_35px_120px_-50px_rgba(255,255,255,0.5)] backdrop-blur-xl sm:p-12">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute -left-10 top-6 h-32 w-32 rounded-full bg-pink-400/40 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-40 w-40 rounded-full bg-cyan-400/30 blur-3xl" />
      </div>
      <div className="relative z-10 flex flex-col items-center gap-4">
        <span className="rounded-full border border-white/40 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
          friendly mode
        </span>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          {current.headline}
        </h2>
        <p className="text-lg leading-relaxed text-white/80 sm:text-xl">
          {current.message}
        </p>
        <p className="text-sm text-white/60">{current.footnote}</p>
        <button
          type="button"
          onClick={handleNext}
          className="mt-6 rounded-full bg-white/90 px-6 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-purple-900 transition hover:bg-white"
        >
          send another hii
        </button>
      </div>
    </section>
  );
}
