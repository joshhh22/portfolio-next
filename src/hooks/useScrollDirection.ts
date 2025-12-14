'use client'

import { useEffect, useState } from 'react'

export default function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up')

  useEffect(() => {
    let lastScrollY = window.scrollY

    const updateScrollDirection = () => {
      const scrollY = window.scrollY
      if (scrollY > lastScrollY + 10) {
        setScrollDirection('down')
      } else if (scrollY < lastScrollY - 10) {
        setScrollDirection('up')
      }
      lastScrollY = scrollY
    }

    window.addEventListener('scroll', updateScrollDirection, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollDirection)
  }, [])

  return scrollDirection
}
