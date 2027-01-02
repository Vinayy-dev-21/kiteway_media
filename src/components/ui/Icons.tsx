import type { ReactNode } from 'react'
import { eyebrow } from './styles'

export function Icon({ kind = 'diagonal', className = '' }: { kind?: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    diagonal: <path d="M5 19 19 5M7 5h12v12" />,
    down: <path d="M12 4v15m-6-6 6 6 6-6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    right: <path d="M4 12h15m-6-6 6 6-6 6" />,
    left: <path d="M20 12H5m6 6-6-6 6-6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    menu: <path d="M4 8h16M4 16h16" />,
    '0': (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 1v4m0 14v4M1 12h4m14 0h4" />
      </>
    ),
    '1': (
      <>
        <path d="M4 4h12v10H9l-5 4V4Z" />
        <path d="M10 17h5l5 4V9h-2" />
      </>
    ),
    '2': (
      <>
        <circle cx="10" cy="10" r="6" />
        <path d="m15 15 6 6M7 11l2-2 2 1 2-3" />
      </>
    ),
    '3': (
      <>
        <path d="m12 2 10 10-10 10L2 12 12 2Z" />
        <path d="M12 2v20M2 12h20" />
      </>
    ),
    '4': (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 8h20m-12 3-3 3 3 3m4-6 3 3-3 3" />
      </>
    ),
    '5': (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="m10 8 6 4-6 4V8Z" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-5 ${className}`}
    >
      {paths[kind]}
    </svg>
  )
}

export function Plane({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={className}>
      <path fill="currentColor" d="M2 23 46 4 34 43 23 30l17-21-24 17z" />
      <path fill="currentColor" opacity=".65" d="m17 28 5 3-3 9z" />
    </svg>
  )
}

export function Logo() {
  return (
    <a href="#home" aria-label="Kiteway Media home" className="inline-flex min-h-11 items-center gap-2.5">
      <Plane className="size-9 text-brand" />
      <span className="grid font-display leading-none">
        <span className="text-[23px] font-bold tracking-[-.075em]">KITEWAY</span>
        <span className="mt-1 font-mono text-xs leading-none tracking-[.5em]">MEDIA</span>
      </span>
    </a>
  )
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <p className={`${eyebrow} mb-5 flex items-center gap-3 text-brand`}>
      <span className="size-2 shrink-0 bg-brand" />
      {children}
    </p>
  )
}
