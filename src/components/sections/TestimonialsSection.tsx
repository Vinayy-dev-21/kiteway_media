'use client'

import { useState } from 'react'
import { Reveal, Words } from '@/components/motion/MotionPrimitives'
import { Label, Icon } from '@/components/ui/Icons'
import { round, section, wrap } from '@/components/ui/styles'
import { QUOTES } from '@/data/site'

export default function TestimonialsSection() {
  const [quote, setQuote] = useState(0)

  return (
    <section className={`${section} border-y border-white/10 bg-panel`} aria-label="Testimonials">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}>
        <Reveal>
          <Label>06 / Testimonials</Label>
          <h2 className="text-[clamp(2.35rem,4.8vw,5.1rem)] leading-[.91] font-bold tracking-[-.075em] uppercase">
            <Words text="Good words." />
            <br />
            <Words text="Great partnerships." start={2} accent />
          </h2>
        </Reveal>

        <Reveal className="border border-white/20 bg-ink p-6 md:p-9">
          <div className="flex items-center justify-between">
            <span aria-hidden="true" className="font-display text-7xl leading-[.8] text-brand">
              “
            </span>
            <span className="font-mono text-xs tracking-widest text-muted uppercase">
              Testimonial placeholder
            </span>
          </div>
          <div aria-live="polite">
            <div key={quote} className="motion-safe:animate-[headline_.45s_both]">
              <blockquote className="mt-5 text-2xl leading-snug font-semibold tracking-[-.04em] md:text-3xl">
                {QUOTES[quote].quote}
              </blockquote>
              <p className="mt-6 font-medium text-paper">{QUOTES[quote].author}</p>
              <p className="mt-1 text-sm text-muted">{QUOTES[quote].company}</p>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="font-mono text-sm text-brand">
              0{quote + 1} / 0{QUOTES.length}
            </span>
            <div className="flex gap-2">
              <button
                aria-label="Previous testimonial"
                className={round}
                onClick={() => setQuote((quote + QUOTES.length - 1) % QUOTES.length)}
              >
                <Icon kind="left" />
              </button>
              <button
                aria-label="Next testimonial"
                className={round}
                onClick={() => setQuote((quote + 1) % QUOTES.length)}
              >
                <Icon kind="right" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
