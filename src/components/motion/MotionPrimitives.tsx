'use client'

import { motion, useReducedMotion } from 'motion/react'
import { useRef, type MouseEvent, type ReactNode } from 'react'
import { Icon } from '@/components/ui/Icons'
import { button, orangeButton } from '@/components/ui/styles'

const EASE = [0.2, 0.75, 0.24, 1] as const
const DESKTOP_MOTION = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export function Words({
  text,
  start = 0,
  accent = false,
  immediate = false,
}: {
  text: string
  start?: number
  accent?: boolean
  immediate?: boolean
}) {
  const reduced = useReducedMotion()

  return (
    <span className={accent ? 'text-brand' : undefined}>
      {text.split(' ').map((word, i) => (
        <span key={`${word}-${i}`}>
          {i > 0 && ' '}
          <span className="inline-block [clip-path:inset(-.14em_-.12em_-.1em)]">
            <motion.span
              initial={reduced ? false : { opacity: 0, y: '105%' }}
              animate={immediate ? { opacity: 1, y: '0%' } : undefined}
              whileInView={immediate ? undefined : { opacity: 1, y: '0%' }}
              viewport={immediate ? undefined : { once: true, amount: 0.1 }}
              transition={{
                duration: 0.86,
                delay: reduced ? 0 : (start + i) * 0.063,
                ease: EASE,
              }}
              className="inline-block"
            >
              {accent ? (
                <span className="motion-safe:animate-[glint_8s_linear_infinite] motion-safe:bg-[linear-gradient(105deg,#ff6a00_25%,#ff9b53_48%,#ff6a00_68%)] motion-safe:bg-[length:235%_100%] motion-safe:bg-clip-text motion-safe:text-transparent">
                  {word}
                </span>
              ) : (
                word
              )}
            </motion.span>
          </span>
        </span>
      ))}
    </span>
  )
}

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0.35, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: reduced ? 0 : delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function useMagnetic() {
  const ref = useRef<HTMLElement | null>(null)

  function onMouseMove(event: MouseEvent<HTMLElement>) {
    if (typeof window === 'undefined' || !window.matchMedia(DESKTOP_MOTION).matches) return
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    target.style.translate = `${(event.clientX - rect.left - rect.width / 2) * 0.09}px ${(event.clientY - rect.top - rect.height / 2) * 0.16}px`
  }

  function onMouseLeave(event: MouseEvent<HTMLElement>) {
    event.currentTarget.style.translate = ''
  }

  return { ref, onMouseMove, onMouseLeave }
}

export function Action({
  href,
  children,
  primary = true,
}: {
  href: string
  children: ReactNode
  primary?: boolean
}) {
  const { onMouseMove, onMouseLeave } = useMagnetic()

  return (
    <a
      href={href}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={
        primary
          ? orangeButton
          : `${button} border border-paper/35 hover:border-brand hover:text-brand`
      }
    >
      {children}
      <Icon />
    </a>
  )
}
