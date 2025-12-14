'use client'

import { useEffect, useState } from 'react'
import { motion, Variants } from 'framer-motion'
import Magnetic from '../components/effects/Magnetic'

type Slide = {
  title: string
  badge: string
  description: string
  techs: string[]
  accent: 'cyan' | 'purple'
}

const slides: Slide[] = [
  {
    badge: 'Digital Experience',
    title: 'FRONTEND',
    description:
      'Crafting immersive digital journeys that captivate and convert.',
    techs: ['React', 'Next.js', 'Vue', 'Tailwind'],
    accent: 'cyan',
  },
  {
    badge: 'System Architecture',
    title: 'BACKEND',
    description:
      'Designing robust, scalable server-side solutions.',
    techs: ['Node.js', 'Laravel', 'PostgreSQL', 'System Design'],
    accent: 'purple',
  },
]

const slideVariants: Variants = {
  center: {
    x: 0,
    scale: 1,
    rotateY: 0,
    opacity: 1,
    zIndex: 2,
  },
  left: {
    x: '-65%',
    scale: 0.85,
    rotateY: 28,
    opacity: 0.35,
    zIndex: 1,
  },
  right: {
    x: '65%',
    scale: 0.85,
    rotateY: -28,
    opacity: 0.35,
    zIndex: 1,
  },
}

export default function Expertise() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  /* AUTOPLAY */
  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <section
      id="expertise"
      className="relative py-40 overflow-hidden perspective-[1200px]"
    >
      {/* BACKGROUND BIG TEXT */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute left-[-10%] top-1/2 text-[30vw] font-black text-white/[0.03] -translate-y-1/2">
            code
        </div>
        <div className="absolute right-[-10%] top-1/2 text-[30vw] font-black text-white/[0.03] -translate-y-1/2">
          CODE
        </div>
      </div>

      

      {/* ROTATING WIREFRAME CIRCLES */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[700px] h-[700px] border border-cyan/10 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[500px] h-[500px] border border-purple/10 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-20">
          Areas of <span className="text-cyan">Expertise</span>
        </h2>

        {/* CAROUSEL */}
        <div
          className="relative h-[540px] flex items-center justify-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {slides.map((slide, i) => {
            let position: 'left' | 'center' | 'right' = 'right'
            if (i === active) position = 'center'
            else if (i === active - 1 || (active === 0 && i === slides.length - 1))
              position = 'left'

            return (
              <motion.div
                key={slide.title}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -120)
                    setActive((active + 1) % slides.length)
                  if (info.offset.x > 120)
                    setActive((active - 1 + slides.length) % slides.length)
                }}
                variants={slideVariants}
                animate={position}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="absolute w-[420px] md:w-[520px] glass rounded-3xl p-10 border border-border cursor-grab active:cursor-grabbing"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <span
                  className={`inline-block mb-4 px-4 py-1 rounded-full text-sm ${
                    slide.accent === 'cyan'
                      ? 'bg-cyan/10 text-cyan'
                      : 'bg-purple/10 text-purple'
                  }`}
                >
                  {slide.badge}
                </span>

                <h3 className="text-6xl font-black mb-6">
                  {slide.title}
                </h3>

                <p className="text-gray-400 mb-8">
                  {slide.description}
                </p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  {slide.techs.map(t => (
                    <div key={t} className="flex items-center gap-2">
                      <span
                        className={
                          slide.accent === 'cyan'
                            ? 'text-cyan'
                            : 'text-purple'
                        }
                      >
                        ●
                      </span>
                      {t}
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center gap-3 mt-12">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-3 h-3 rounded-full transition ${
                active === i ? 'bg-cyan' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
