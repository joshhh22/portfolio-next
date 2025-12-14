'use client'

import { useState } from 'react'
import { motion, Variants } from 'framer-motion'

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, staggerChildren: 0.12 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)

    // reset demo
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section
      id="contact"
      className="relative py-40 overflow-hidden"
    >
      {/* Background Orbs */}
      <div className="absolute -top-40 left-1/3 w-[500px] h-[500px] bg-cyan/10 blur-3xl rounded-full" />
      <div className="absolute top-1/3 -right-40 w-[400px] h-[400px] bg-purple/10 blur-3xl rounded-full" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold leading-tight mb-6"
        >
          Let’s build something <br />
          <span className="text-cyan">amazing</span>{' '}
          <span className="text-purple">together.</span>
        </motion.h2>

        <p className="text-gray-400 max-w-xl mx-auto mb-16">
          Ready to transform your digital presence? I’m currently available for
          new projects and collaborations.
        </p>

        {/* Status Badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <span className="glass px-4 py-2 rounded-full text-sm flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            Available for freelance
          </span>
          <span className="glass px-4 py-2 rounded-full text-sm">
            Response time &lt; 24 hours
          </span>
        </div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="glass p-10 rounded-3xl text-left max-w-2xl mx-auto"
        >
          {/* Name */}
          <motion.div variants={itemVariants} className="mb-6">
            <label className="block text-sm mb-2 text-gray-400">
              Name
            </label>
            <input
              required
              className="w-full px-4 py-3 bg-transparent border border-border rounded-lg focus:outline-none focus:border-cyan focus:shadow-glow transition"
              placeholder="John Doe"
            />
          </motion.div>

          {/* Email */}
          <motion.div variants={itemVariants} className="mb-6">
            <label className="block text-sm mb-2 text-gray-400">
              Email
            </label>
            <input
              type="email"
              required
              className="w-full px-4 py-3 bg-transparent border border-border rounded-lg focus:outline-none focus:border-cyan focus:shadow-glow transition"
              placeholder="john@email.com"
            />
          </motion.div>

          {/* Message */}
          <motion.div variants={itemVariants} className="mb-6">
            <label className="block text-sm mb-2 text-gray-400">
              Message
            </label>
            <textarea
              required
              rows={5}
              className="w-full px-4 py-3 bg-transparent border border-border rounded-lg focus:outline-none focus:border-cyan focus:shadow-glow transition"
              placeholder="Tell me about your project..."
            />
          </motion.div>

          {/* Privacy */}
          <motion.div
            variants={itemVariants}
            className="flex items-start gap-3 mb-6 text-sm text-gray-400"
          >
            <input type="checkbox" required className="mt-1" />
            <span>
              I agree to the <span className="text-cyan">Privacy Policy</span>
            </span>
          </motion.div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full py-4 rounded-full bg-gradient-to-r from-cyan to-blue-500 text-black font-semibold"
          >
            Send Message
          </motion.button>

          {/* Success */}
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-green-400 text-center"
            >
              ✓ Message sent successfully
            </motion.div>
          )}
        </motion.form>
      </div>
    </section>
  )
}
