'use client'

import { useEffect, useRef, useState } from 'react'
import { useMagnetic } from '@/components/motion/MotionPrimitives'
import { Icon, Logo } from '@/components/ui/Icons'
import { motionArrow, motionButton, orangeButton, round, wrap } from '@/components/ui/styles'
import { NAV_ITEMS } from '@/data/site'

const DESKTOP_MOTION = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export default function SiteChrome() {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const progress = useRef<HTMLDivElement>(null)
  const cursor = useRef<HTMLDivElement>(null)
  const trail = useRef<HTMLDivElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const { onMouseMove, onMouseLeave } = useMagnetic()

  useEffect(() => {
    const motion = window.matchMedia(DESKTOP_MOTION)
    let scrollFrame = 0

    const onScroll = () => {
      scrollFrame = 0
      const y = window.scrollY
      setScrolled(y > 28)
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (progress.current) {
        progress.current.style.transform = `scaleX(${total > 0 ? y / total : 0})`
      }
      const current = [...NAV_ITEMS]
        .reverse()
        .find(
          ({ id }) =>
            (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <=
            window.innerHeight * 0.37,
        )
      setActive(current?.id ?? 'home')
    }

    const scheduleScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(onScroll)
    }

    let cursorFrame = 0
    let visible = false
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      px = 0,
      py = 0

    const paintCursor = () => {
      cursorFrame = 0
      x += (tx - x) * 0.48
      y += (ty - y) * 0.48
      px += (tx - px) * 0.19
      py += (ty - py) * 0.19
      if (cursor.current) cursor.current.style.transform = `translate3d(${x}px,${y}px,0)`
      if (trail.current) trail.current.style.transform = `translate3d(${px}px,${py}px,0)`
      if (visible && Math.abs(tx - px) + Math.abs(ty - py) > 0.25) {
        cursorFrame = requestAnimationFrame(paintCursor)
      }
    }

    const hideCursor = () => {
      visible = false
      if (cursor.current) cursor.current.style.opacity = '0'
      if (trail.current) trail.current.style.opacity = '0'
      cancelAnimationFrame(cursorFrame)
      cursorFrame = 0
    }

    const onPointer = (event: PointerEvent) => {
      if (
        !cursor.current ||
        event.pointerType !== 'mouse' ||
        !motion.matches ||
        !(event.target instanceof Element)
      ) {
        hideCursor()
        return
      }
      tx = event.clientX
      ty = event.clientY
      if (!visible) {
        x = px = tx
        y = py = ty
        visible = true
        paintCursor()
      }
      const interactive = !!event.target.closest('button, a, input, textarea, select, label')
      cursor.current.dataset.interactive = String(interactive)
      cursor.current.style.opacity = '1'
      if (trail.current) trail.current.style.opacity = interactive ? '.17' : '.42'
      if (!cursorFrame) cursorFrame = requestAnimationFrame(paintCursor)
    }

    onScroll()
    window.addEventListener('scroll', scheduleScroll, { passive: true })
    window.addEventListener('resize', scheduleScroll)
    motion.addEventListener('change', hideCursor)
    window.addEventListener('blur', hideCursor)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', hideCursor)

    return () => {
      cancelAnimationFrame(scrollFrame)
      cancelAnimationFrame(cursorFrame)
      window.removeEventListener('scroll', scheduleScroll)
      window.removeEventListener('resize', scheduleScroll)
      motion.removeEventListener('change', hideCursor)
      window.removeEventListener('blur', hideCursor)
      window.removeEventListener('pointermove', onPointer)
      document.documentElement.removeEventListener('pointerleave', hideCursor)
    }
  }, [])

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[90] -translate-y-[180%] bg-paper px-5 py-3 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <div
        ref={progress}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left scale-x-0 bg-brand motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out"
      />
      <div
        ref={trail}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[69] hidden opacity-0 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:block"
      >
        <div className="size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand" />
      </div>
      <div
        ref={cursor}
        aria-hidden="true"
        className="group/cursor pointer-events-none fixed top-0 left-0 z-[70] hidden opacity-0 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:block"
      >
        <div className="size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-1 ring-ink transition-transform duration-300 group-data-[interactive=true]/cursor:scale-[2.15] group-data-[interactive=true]/cursor:bg-brand/45" />
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || menu
            ? 'border-white/10 bg-ink/95 backdrop-blur-md'
            : 'border-transparent bg-transparent backdrop-blur-none'
        }`}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && menu) {
            setMenu(false)
            menuButton.current?.focus()
          }
        }}
      >
        <div className={`${wrap} flex min-h-[78px] items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]`}>
          <div className="flex items-center gap-3 lg:justify-self-start">
            <button
              ref={menuButton}
              className={`${round} lg:hidden`}
              aria-label={menu ? 'Close navigation' : 'Open navigation'}
              aria-controls="mobile-nav"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              <Icon kind={menu ? 'close' : 'menu'} />
            </button>
            <Logo />
          </div>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {NAV_ITEMS.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`group relative flex min-h-11 items-center font-mono text-[14px] uppercase transition hover:text-paper ${
                  active === id ? 'text-paper' : 'text-muted'
                }`}
              >
                {label}
                <span
                  className={`absolute inset-x-0 bottom-1.5 h-px origin-left bg-brand transition-transform group-hover:scale-x-100 ${
                    active === id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            className={`${orangeButton} ${motionButton} inline-flex shrink-0 whitespace-nowrap max-lg:!min-h-8 max-lg:!gap-1.5 max-lg:!px-3 max-lg:!py-1 max-lg:!text-[11px] lg:min-h-11 lg:justify-self-end lg:gap-3 lg:px-5 lg:text-[14px]`}
          >
            LET’S TALK <Icon className={`size-4 ${motionArrow}`} />
          </a>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          inert={!menu}
          aria-hidden={!menu}
          className={`grid transition-[grid-template-rows,opacity] duration-[380ms] ease-[cubic-bezier(.2,.75,.24,1)] lg:hidden ${
            menu ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className={`${wrap} pb-6`}>
              {NAV_ITEMS.map(({ label, id }, i) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => {
                    setMenu(false)
                    menuButton.current?.focus({ preventScroll: true })
                  }}
                  aria-current={active === id ? 'location' : undefined}
                  style={{ animationDelay: `${i * 38}ms` }}
                  className={`flex min-h-12 items-center justify-between border-t border-white/15 text-lg uppercase transition-colors hover:text-brand ${
                    active === id ? 'text-brand' : ''
                  } ${menu ? 'motion-safe:animate-[detail-rise_.44s_ease-out_both]' : ''}`}
                >
                  {label}
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </nav>
      </header>
    </>
  )
}
