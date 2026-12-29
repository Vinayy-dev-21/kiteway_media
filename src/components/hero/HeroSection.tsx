'use client'

import { useEffect, useRef, type MouseEvent } from 'react'
import { Action, Words } from '@/components/motion/MotionPrimitives'
import { Art } from '@/components/ui/Art'
import { Icon } from '@/components/ui/Icons'
import MarqueeBand from '@/components/sections/MarqueeBand'
import { eyebrow, wrap } from '@/components/ui/styles'
import { HERO_COPY } from '@/data/site'

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    const onScroll = () => {
      if (heroRef.current && !reduced.matches) {
        heroRef.current.style.setProperty('--scroll-depth', `${Math.min(window.scrollY * 0.12, 72)}px`)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  function moveHero(event: MouseEvent<HTMLElement>) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    heroRef.current?.style.setProperty('--orbit-x', `${((event.clientX - rect.left) / rect.width - 0.5) * 34}px`)
    heroRef.current?.style.setProperty('--orbit-y', `${((event.clientY - rect.top) / rect.height - 0.5) * 26}px`)
  }

  function resetHero() {
    heroRef.current?.style.removeProperty('--orbit-x')
    heroRef.current?.style.removeProperty('--orbit-y')
  }

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={moveHero}
      onMouseLeave={resetHero}
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden lg:h-[100svh]"
    >
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_78%_46%,#1c0e06_0%,#080808_62%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-13%] top-[28%] -z-10 aspect-[5/4] w-[105%] opacity-75 md:right-[-6%] md:top-[12%] md:w-[77%] md:opacity-100 lg:right-[-2%] lg:top-[6%] lg:w-[71%] 2xl:right-[1%] motion-safe:translate-y-(--scroll-depth)"
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out [perspective:1150px] motion-safe:[transform:translate3d(var(--orbit-x,0px),var(--orbit-y,0px),0)]">
          <Art
            name="flight"
            eager
            className="size-full object-contain mix-blend-screen motion-safe:animate-[sculpture_15s_ease-in-out_infinite] [mask-image:radial-gradient(ellipse_at_57%_47%,black_36%,transparent_75%)]"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[106px] right-6 left-6 -z-10 border-x border-white/[.09] md:right-12 md:left-12 xl:right-16 xl:left-16"
      >
        <span className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 font-mono text-muted">+</span>
        <span className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 font-mono text-muted">+</span>
        <span className="absolute right-0 bottom-0 translate-x-1/2 translate-y-1/2 font-mono text-muted">+</span>
      </div>

      <div
        className={`${wrap} flex flex-1 flex-col justify-between pb-3 pt-[84px] md:pb-4 md:pt-[92px]`}
      >
        <p className={`${eyebrow} absolute top-[92px] right-19 hidden text-muted xl:block`}>
          {HERO_COPY.tagline}
        </p>

        <div className="my-auto pl-3 md:pl-7 xl:pl-9">
          <div className={`${eyebrow} mb-3 flex items-center gap-3 md:mb-4`}>
            <span className="size-2 bg-brand shadow-[0_0_16px_#ff6a00]" />
            <span>{HERO_COPY.eyebrow}</span>
          </div>

          <h1 className="font-display text-[clamp(2.3rem,7.5vw,4.5rem)] leading-[.89] font-bold tracking-[-.079em] sm:text-[clamp(2.9rem,6.6vw,5.4rem)] lg:text-[clamp(3.2rem,4.9vw,5.8rem)]">
            {HERO_COPY.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[.05em]">
                <Words text={line} start={index * 2} accent={index === 3} immediate />
              </span>
            ))}
          </h1>

          <div className="mt-4 max-w-[400px] md:mt-5">
            <p className="max-w-[360px] text-sm leading-relaxed text-paper md:text-base">
              {HERO_COPY.description}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 max-sm:flex-col max-sm:items-start md:mt-6">
            <Action href="#contact">{HERO_COPY.primaryCta}</Action>
            <Action href="#work" primary={false}>
              {HERO_COPY.secondaryCta}
            </Action>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/14 px-3 pt-2.5 md:px-7 xl:px-9">
          <a
            href="#about"
            className="group inline-flex min-h-11 items-center gap-3 font-mono text-[14px] uppercase tracking-wide text-muted hover:text-paper"
          >
            <span className="grid size-10 place-items-center rounded-full border border-white/25 text-brand">
              <Icon kind="down" className="size-4 motion-safe:animate-[nudge_2s_ease-in-out_infinite]" />
            </span>{' '}
            {HERO_COPY.scrollLabel}
          </a>
          <div className="hidden items-center gap-3 font-mono text-[14px] tracking-[.16em] text-muted sm:flex">
            <span className="text-brand">{HERO_COPY.modeIndex}</span>
            <span className="h-px w-12 bg-white/25" /> {HERO_COPY.modeLabel}
          </div>
        </div>
      </div>

      <MarqueeBand />
    </section>
  )
}
