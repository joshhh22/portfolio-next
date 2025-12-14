'use client'

import { motion, Variants } from 'framer-motion'

type Project = {
  id: number
  title: string
  description: string
  image?: string
  tags: string[]
  date: string
  readTime: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'Full-stack e-commerce solution with payment integration and admin dashboard.',
    tags: ['Next.js', 'Stripe', 'Tailwind'],
    date: 'Nov 23, 2025',
    readTime: '5 min',
  },
  {
    id: 2,
    title: 'SaaS Analytics Dashboard',
    description:
      'Real-time business analytics dashboard with charts and insights.',
    tags: ['React', 'Node.js', 'Charts'],
    date: 'Oct 12, 2025',
    readTime: '4 min',
  },
  {
    id: 3,
    title: 'Mobile Banking App',
    description:
      'Secure mobile banking app with biometric authentication.',
    tags: ['React Native', 'Firebase'],
    date: 'Sep 08, 2025',
    readTime: '6 min',
  },
  {
    id: 4,
    title: 'AI Content Generator',
    description:
      'AI-powered content generation tool for marketers and creators.',
    tags: ['Next.js', 'AI', 'Tailwind'],
    date: 'Aug 18, 2025',
    readTime: '3 min',
  },
  {
    id: 5,
    title: 'Portfolio Website',
    description:
      'Animated portfolio website with Framer Motion and glassmorphism.',
    tags: ['Next.js', 'Framer Motion'],
    date: 'Jul 02, 2025',
    readTime: '2 min',
  },
  {
    id: 6,
    title: 'Social Media Platform',
    description:
      'Scalable social platform with GraphQL and PostgreSQL.',
    tags: ['GraphQL', 'PostgreSQL', 'React'],
    date: 'Jun 10, 2025',
    readTime: '7 min',
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

const hoverVariants: Variants = {
  hover: {
    y: -12,
    scale: 1.05,
    boxShadow: '0 20px 60px rgba(0,217,255,0.35)',
    borderColor: '#00d9ff',
  },
}

export default function Projects() {
  return (
    <section
      id="posts"
      className="relative py-32 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple/10 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-cyan">Projects</span>
          </h2>
          <p className="text-gray-400">
            Featured work, experiments, and case studies.
          </p>
        </div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map(project => (
            <motion.article
              key={project.id}
              variants={cardVariants}
              whileHover="hover"
              className="relative"
            >
              <motion.div
                variants={hoverVariants}
                className="glass rounded-2xl border border-border overflow-hidden transition"
              >
                {/* Image Placeholder */}
                <div className="h-44 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-gray-500">
                  Image
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-cyan transition">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <span>{project.date}</span>
                    <span>•</span>
                    <span>{project.readTime}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-cyan/10 text-cyan"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 text-sm text-cyan">
                    View Project →
                  </div>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
