'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Action, Words } from '@/components/motion/MotionPrimitives'
import { Art } from '@/components/ui/Art'
import { Icon } from '@/components/ui/Icons'
import { eyebrow, wrap } from '@/components/ui/styles'
import { HERO_COPY } from '@/data/site'

const HeroPlaneCanvas = dynamic(() => import('./HeroPlaneCanvas'), { ssr: false })

function hasWebGL(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const [canRender3D, setCanRender3D] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)
  const [inView, setInView] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => {
      setCanRender3D(!reduced.matches && hasWebGL())
    }
    updateMotion()
    reduced.addEventListener('change', updateMotion)

    const onVisibility = () => {
      setTabVisible(document.visibilityState === 'visible')
    }
    document.addEventListener('visibilitychange', onVisibility)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) setInView(entry.isIntersecting)
      },
      { threshold: 0.05 },
    )
    if (heroRef.current) observer.observe(heroRef.current)

    const onScroll = () => {
      if (heroRef.current && !reduced.matches) {
        heroRef.current.style.setProperty('--scroll-depth', `${Math.min(window.scrollY * 0.12, 72)}px`)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      reduced.removeEventListener('change', updateMotion)
      document.removeEventListener('visibilitychange', onVisibility)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  function moveHero(event: MouseEvent<HTMLElement>) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    pointer.current.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    pointer.current.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
  }

  function resetHero() {
    pointer.current.x = 0
    pointer.current.y = 0
  }

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={moveHero}
      onMouseLeave={resetHero}
      className="relative isolate overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_78%_46%,#1c0e06_0%,#080808_62%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-13%] top-[28%] -z-10 aspect-[5/4] w-[105%] opacity-75 md:right-[-6%] md:top-[12%] md:w-[77%] md:opacity-100 lg:right-[-2%] lg:top-[6%] lg:w-[71%] 2xl:right-[1%] motion-safe:translate-y-(--scroll-depth)"
      >
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${canRender3D && sceneReady ? 'opacity-25' : 'opacity-100'
            }`}
        >
          <Art
            name="flight"
            eager
            className="size-full object-contain mix-blend-screen motion-safe:animate-[sculpture_15s_ease-in-out_infinite] [mask-image:radial-gradient(ellipse_at_57%_47%,black_36%,transparent_75%)]"
          />
        </div>

        {canRender3D && (
          <div
            className={`absolute inset-0 transition-opacity duration-700 ${sceneReady ? 'opacity-100' : 'opacity-0'
              }`}
          >
            <HeroPlaneCanvas
              active={inView && tabVisible}
              pointer={pointer}
              onReady={() => setSceneReady(true)}
            />
          </div>
        )}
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
        className={`${wrap} flex min-h-[100svh] flex-col justify-between pb-4 pt-[88px] md:pb-5 md:pt-[96px]`}
      >
        <p className={`${eyebrow} absolute top-[92px] right-19 hidden text-muted xl:block`}>
          {HERO_COPY.tagline}
        </p>

        <div className="my-auto pl-3 md:pl-7 xl:pl-9">
          <div className={`${eyebrow} mb-3 flex items-center gap-3 md:mb-4`}>
            <span className="size-2 bg-brand shadow-[0_0_16px_#ff6a00]" />
            <span>{HERO_COPY.eyebrow}</span>
          </div>

          <h1 className="font-display text-[clamp(2.4rem,8vw,4.8rem)] leading-[.89] font-bold tracking-[-.079em] sm:text-[clamp(3.1rem,7.2vw,6rem)] lg:text-[clamp(3.6rem,5.6vw,6.6rem)]">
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
    </section>
  )
}
