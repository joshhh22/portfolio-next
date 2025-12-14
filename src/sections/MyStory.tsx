'use client'

import { motion, Variants, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/* ================= LEFT SIDE (SCROLL LINKED) ================= */

const textVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

/* ================= TIMELINE CARD ================= */

const timelineItem: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
}

export default function MyStory() {
  const sectionRef = useRef<HTMLDivElement>(null)

  /* Scroll progress for LEFT parallax */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const yText = useTransform(scrollYProgress, [0, 1], [80, -80])
  const opacityText = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  return (
    <section
      id="my-story"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20">
        {/* ================= LEFT ================= */}
        <motion.div
          style={{ y: yText, opacity: opacityText }}
          className="space-y-8"
        >
          <motion.h2
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold leading-tight"
          >
            Every great <span className="text-cyan">developer</span>
            <br />
            begins with an even
            <br />
            better <span className="text-purple">story.</span>
          </motion.h2>

          <p className="text-gray-400">
            Embarking on the rollercoaster ride of my freelance software
            development odyssey about 15 years ago, I’ve been the virtuoso of
            remote work for esteemed agencies.
          </p>

          <p className="text-gray-400">
            Beneath my seemingly calm exterior lies a quiet confidence, stirred
            with a natural curiosity that propels me into perpetual learning.
          </p>

          <p className="text-gray-400">
            Think of me as a silent wizard, weaving code spells and conjuring
            solutions — and maybe the architect of your next digital masterpiece.
          </p>

          {/* CODE MOCKUP */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass rounded-2xl p-6 mt-10 text-sm text-cyan"
          >
            <pre className="opacity-80">
{`const developer = {
  role: "Fullstack Engineer",
  stack: ["Next.js", "Tailwind", "Node"],
  passion: "Infinite learning"
}`}
            </pre>
          </motion.div>
        </motion.div>

        {/* ================= RIGHT (TIMELINE) ================= */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 w-[2px] h-full bg-cyan/40" />

          <div className="space-y-10 pl-16">
            {timelineData.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                variants={timelineItem}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="relative"
              >
                {/* Dot */}
                <span className="absolute -left-[46px] top-6 w-3 h-3 bg-cyan rounded-full shadow-glow" />

                <div className="glass p-6 rounded-2xl border border-border hover:border-cyan transition">
                  <span className="inline-block mb-2 text-xs px-3 py-1 rounded-full bg-cyan/10 text-cyan">
                    {item.badge}
                  </span>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-sm text-cyan mt-1">{item.company}</p>
                  <p className="text-gray-400 mt-3">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= DATA ================= */

const timelineData = [
  {
    badge: 'Present',
    title: 'Fullstack Software Developer',
    company: 'Freelance',
    desc: 'Orchestrating digital symphonies for agencies and startups worldwide.',
  },
  {
    badge: 'Previous',
    title: 'Software Engineer',
    company: 'Domotz',
    desc: 'Building scalable network monitoring solutions.',
  },
  {
    badge: 'Previous',
    title: 'Android & Web Developer',
    company: 'Meedori Agency',
    desc: 'Crafting mobile and web experiences.',
  },
  {
    badge: 'Early Days',
    title: 'Growing Startups',
    company: 'TIM WCAP',
    desc: 'Accelerating innovation in the tech ecosystem.',
  },
  {
    badge: 'Education',
    title: 'University Studies',
    company: 'Catania, Sicily',
    desc: 'Laying the foundation for a career in technology.',
  },
]
