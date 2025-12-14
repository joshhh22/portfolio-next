'use client'

import { motion } from 'framer-motion'
import useActiveSection from '../../hooks/useActiveSection'
import useScrollDirection from '../../hooks/useScrollDirection'

const navItems = [
  { label: 'My Story', id: 'my-story' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Posts', id: 'posts' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const activeSection = useActiveSection()
  const scrollDirection = useScrollDirection()

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      animate={{ y: scrollDirection === 'down' ? -100 : 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="fixed top-0 w-full z-50 backdrop-blur bg-background/80 border-b border-border"
    >
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
        <span className="font-bold">
          yourname<span className="text-cyan">.dev</span>
        </span>

        <div className="hidden md:flex gap-8">
          {navItems.map(item => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative text-sm transition ${
                  isActive ? 'text-cyan' : 'text-gray-400'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-cyan" />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}
