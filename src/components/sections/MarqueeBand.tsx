'use client'

import { useState } from 'react'
import { MARQUEE_WORDS } from '@/data/site'

export default function MarqueeBand() {
  const [marqueePaused, setMarqueePaused] = useState(false)

  return (
    <div
      className="relative isolate flex items-center overflow-hidden border-y border-ink/15 bg-brand py-2.5 text-ink"
      aria-label="Strategy, Creativity, Innovation, Digital Growth, Brand Experience"
    >
      <div
        aria-hidden="true"
        className="flex w-max shrink-0 motion-safe:animate-[marquee_33s_linear_infinite]"
        style={{ animationPlayState: marqueePaused ? 'paused' : 'running' }}
      >
        {[0, 1].map((n) => (
          <div key={n} className="flex shrink-0 items-center">
            {MARQUEE_WORDS.map((word, i) => (
              <div key={word} className="flex shrink-0 items-center">
                <span
                  className={`px-6 text-[clamp(1.4rem,2.4vw,2.6rem)] leading-tight font-bold tracking-[-.055em] uppercase md:px-8 ${
                    i % 2 ? 'text-transparent [-webkit-text-stroke:1px_#080808]' : ''
                  }`}
                >
                  {word}
                </span>
                <span className="text-2xl">✳</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <button
        onClick={() => setMarqueePaused(!marqueePaused)}
        aria-label={marqueePaused ? 'Play marquee' : 'Pause marquee'}
        aria-pressed={marqueePaused}
        className="absolute right-3 grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-full bg-ink font-mono text-paper motion-reduce:hidden"
      >
        {marqueePaused ? '▶' : 'Ⅱ'}
      </button>
    </div>
  )
}
