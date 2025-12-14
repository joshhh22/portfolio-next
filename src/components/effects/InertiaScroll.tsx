'use client'

import { useEffect } from 'react'

export default function InertiaScroll() {
  useEffect(() => {
    let current = window.scrollY
    let target = current
    let raf: number

    const onScroll = () => {
      target = window.scrollY
    }

    const animate = () => {
      current += (target - current) * 1
      window.scrollTo(0, current)
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('scroll', onScroll)
    animate()

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
