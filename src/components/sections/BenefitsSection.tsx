'use client'

import { useState } from 'react'
import { Reveal, Words } from '@/components/motion/MotionPrimitives'
import { Icon, Label, Plane } from '@/components/ui/Icons'
import { heading, section, wrap } from '@/components/ui/styles'
import { BENEFITS } from '@/data/site'

export default function BenefitsSection() {
  const [benefit, setBenefit] = useState<number | null>(0)

  return (
    <section className={`${section} border-y border-white/10 bg-panel`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
        <Reveal className="relative">
          <Label>04 / The Kiteway difference</Label>
          <h2 className={heading}>
            <Words text="Why brands" />
            <br />
            <Words text="move" start={2} /> <Words text="with us." start={3} accent />
          </h2>
          <Plane className="mt-7 hidden size-24 -rotate-12 text-brand lg:block motion-safe:animate-[flight_8s_ease-in-out_infinite]" />
        </Reveal>

        <Reveal>
          {BENEFITS.map((item, i) => (
            <div key={item.title} className="border-b border-white/20 first:border-t">
              <button
                aria-expanded={benefit === i}
                aria-controls={`benefit-${i}`}
                onClick={() => setBenefit(benefit === i ? null : i)}
                className={`grid min-h-[70px] w-full cursor-pointer grid-cols-[2.3rem_1fr_auto] items-center gap-2 text-left hover:text-brand ${
                  benefit === i ? 'text-brand' : ''
                }`}
              >
                <span className="font-mono text-sm">0{i + 1}</span>
                <span className="text-[clamp(1.25rem,2.3vw,2.15rem)] font-bold tracking-[-.045em]">
                  {item.title}
                </span>
                <Icon kind={benefit === i ? 'close' : 'plus'} />
              </button>
              <div
                id={`benefit-${i}`}
                hidden={benefit !== i}
                className="pb-5 pl-[2.8rem] text-base leading-relaxed text-muted"
              >
                {item.copy}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
