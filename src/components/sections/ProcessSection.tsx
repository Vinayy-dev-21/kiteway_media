'use client'

import { useState } from 'react'
import { Words } from '@/components/motion/MotionPrimitives'
import { Label } from '@/components/ui/Icons'
import { eyebrow, wrap } from '@/components/ui/styles'
import { STAGES } from '@/data/site'

export default function ProcessSection() {
  const [activeStage, setActiveStage] = useState(0)

  return (
    <section
      id="process"
      className="relative isolate flex min-h-[100svh] scroll-mt-20 items-start overflow-hidden pt-20 pb-8 lg:h-[100svh] lg:pt-20 lg:pb-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_60%,#1c0e06_0%,#080808_68%)]"
      />

      <div className={`${wrap} w-full`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>05 / How we work</Label>
            <h2 className="text-[clamp(2.2rem,4.8vw,5rem)] leading-[.9] font-bold tracking-[-.075em] uppercase">
              <Words text="From first idea" immediate />
              <br />
              <Words text="to" start={3} immediate /> <Words text="real impact." start={4} accent immediate />
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-muted uppercase">
            <span className="text-brand">STAGE 0{activeStage + 1}</span>
            <span className="h-px w-10 bg-white/25" />
            <span>{STAGES[activeStage].title}</span>
          </div>
        </div>

        {/* Interactive stepped flight-deck cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-stretch">
          {STAGES.map((stage, i) => {
            const isActive = activeStage === i
            return (
              <button
                key={stage.title}
                type="button"
                onClick={() => setActiveStage(i)}
                onMouseEnter={() => setActiveStage(i)}
                className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden border p-6 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-brand bg-panel shadow-[0_0_40px_#ff6a0024] lg:-translate-y-2'
                    : 'border-white/15 bg-ink/80 hover:border-white/35'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-2 -bottom-4 font-display text-8xl leading-none font-bold tracking-[-.1em] transition-colors duration-300 ${
                    isActive
                      ? 'text-transparent [-webkit-text-stroke:1.5px_#ff6a00]'
                      : 'text-transparent [-webkit-text-stroke:1px_#ffffff18]'
                  }`}
                >
                  0{i + 1}
                </span>

                <div className="flex items-center justify-between">
                  <span
                    className={`grid size-11 place-items-center rounded-full border font-mono text-sm transition-colors duration-300 ${
                      isActive
                        ? 'border-brand bg-brand text-ink font-semibold'
                        : 'border-white/25 text-brand'
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span className={`${eyebrow} ${isActive ? 'text-brand' : 'text-muted'}`}>
                    {isActive ? 'ACTIVE' : `STEP 0${i + 1}`}
                  </span>
                </div>

                <div className="relative z-10 mt-10">
                  <h3 className="text-3xl leading-none font-bold tracking-[-.06em] uppercase md:text-4xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{stage.copy}</p>
                </div>

                <div className="relative z-10 mt-6 h-0.5 w-full overflow-hidden bg-white/10">
                  <div
                    className={`h-full bg-brand transition-transform duration-500 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
