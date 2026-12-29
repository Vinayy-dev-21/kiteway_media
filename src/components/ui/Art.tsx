'use client'

import { useState } from 'react'
import { Plane } from './Icons'

export function Art({
  name,
  className = '',
  eager = false,
}: {
  name: string
  className?: string
  eager?: boolean
}) {
  const [failed, setFailed] = useState(false)

  return failed ? (
    <div aria-hidden="true" className={`grid place-items-center bg-[#18100a] ${className}`}>
      <Plane className="size-[48%] text-brand" />
    </div>
  ) : (
    <img
      src={`/images/${name}.webp`}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
