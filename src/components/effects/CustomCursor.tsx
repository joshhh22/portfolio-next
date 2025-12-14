'use client'

import { useEffect, useState } from 'react'

type Point = { x: number; y: number }

export default function CustomCursor() {
  const [pos, setPos] = useState<Point>({ x: 0, y: 0 })
  const [trail, setTrail] = useState<Point[]>([])
  const [label, setLabel] = useState<string | null>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      setTrail(prev => [...prev.slice(-5), { x: e.clientX, y: e.clientY }])
    }

    const handleEnter = (e: Event) => {
      const el = e.currentTarget as HTMLElement
      setActive(true)
      setLabel(el.dataset.cursor || null)
    }

    const handleLeave = () => {
      setActive(false)
      setLabel(null)
    }

    window.addEventListener('mousemove', move)

    document
      .querySelectorAll('[data-cursor]')
      .forEach(el => {
        el.addEventListener('mouseenter', handleEnter)
        el.addEventListener('mouseleave', handleLeave)
      })

    return () => {
      window.removeEventListener('mousemove', move)
    }
  }, [])

  return (
    <>
      {/* MAIN CURSOR */}
      <div
        className="fixed pointer-events-none z-[9999] flex items-center justify-center text-xs font-medium text-cyan transition-all duration-200"
        style={{
          left: pos.x,
          top: pos.y,
          width: active ? 48 : 10,
          height: active ? 48 : 10,
          transform: 'translate(-50%, -50%)',
          borderRadius: '9999px',
          background: active
            ? 'rgba(0,217,255,0.15)'
            : '#00d9ff',
          border: active ? '1px solid #00d9ff' : 'none',
        }}
      >
        {label}
      </div>

      {/* TRAIL */}
      {trail.map((p, i) => (
        <div
          key={i}
          className="fixed w-3 h-3 rounded-full pointer-events-none z-[9998]"
          style={{
            left: p.x,
            top: p.y,
            transform: 'translate(-50%, -50%)',
            opacity: i / trail.length,
            background:
              i % 2 === 0
                ? 'rgba(0,217,255,0.25)'
                : 'rgba(167,139,250,0.25)',
          }}
        />
      ))}
    </>
  )
}
