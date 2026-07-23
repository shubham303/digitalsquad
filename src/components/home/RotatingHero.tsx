'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Rotating hero word — cycles through the provided words with a fade animation.
 * Mirrors the signature "integrated agency for [rotating word]" hero on the original.
 */
export function RotatingHero({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length)
    }, 2400)
    return () => clearInterval(id)
  }, [words.length])

  // Server-render the first word to avoid layout shift; animate once mounted
  return (
    <span className="relative inline-block">
      <span className="editorial-italic text-red">
        {mounted ? words[index] : words[0]}
      </span>
      <span
        className={cn(
          'absolute -bottom-1 left-0 h-0.5 bg-red transition-all duration-700',
          mounted ? 'w-full opacity-100' : 'w-0 opacity-0',
        )}
      />
    </span>
  )
}
