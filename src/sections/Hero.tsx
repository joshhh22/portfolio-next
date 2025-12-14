'use client'

import { motion, Variants } from 'framer-motion'
import Magnetic from '../components/effects/Magnetic'


const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background Orbs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan/20 rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-40 w-[400px] h-[400px] bg-purple/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          {/* LEFT CONTENT */}
          <div>
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold leading-tight"
            >
              Crafting efficient,
              <br />
              scalable solutions
              <br />
              in <span className="text-cyan">software & web.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 text-gray-400 max-w-xl"
            >
              I&apos;m a full-stack engineer turning complex problems into elegant,
              user-centric digital experiences.
            </motion.p>

            {/* CTA BUTTONS */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex gap-4"
            >
              <Magnetic>
              <button className="px-6 py-3 rounded-full bg-cyan text-black font-medium hover:scale-105 transition">
                Start a Project
              </button>
              </Magnetic>

              <button className="px-6 py-3 rounded-full border border-border text-white hover:border-cyan transition">
                How I Work
              </button>
            </motion.div>

            {/* STATS */}
            <motion.div
              variants={itemVariants}
              className="mt-16 grid grid-cols-3 gap-8 max-w-xl"
            >
              <Stat value="15+" label="Years Experience" />
              <Stat value="63+" label="Projects Completed" />
              <Stat value="100%" label="Client Satisfaction" />
            </motion.div>
          </div>

          {/* RIGHT CONTENT */}
          <motion.div
            variants={itemVariants}
            className="hidden md:flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-64 h-64 rounded-3xl border border-cyan/30 shadow-glow flex items-center justify-center"
            >
              <span className="text-cyan text-6xl font-bold">⧉</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-sm text-gray-400 mt-1">{label}</div>
    </div>
  )
}
