'use client'

import { useState } from 'react'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import Link from 'next/link'
import { ProjectMeta } from '@/lib/types'

const gridVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

const itemVariants: Variants = {
  initial: { opacity: 0, y: 30, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.95 },
}

export default function ProjectGrid({ projects }: { projects: ProjectMeta[] }) {
  const [filter, setFilter] = useState<'all' | 'published' | 'featured'>('all')

  const filteredProjects = projects.filter((project) => {
    if (filter === 'published') return project.status === 'published'
    if (filter === 'featured') return Boolean(project.featured)
    return true
  })

  return (
    <>
      <div className="flex flex-wrap gap-4 mb-12" role="tablist" aria-label="Filter projects">
        {(['all', 'published', 'featured'] as const).map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 text-sm font-mono uppercase transition-colors duration-300 ${
              filter === f
                ? 'bg-signal-orange text-obsidian'
                : 'border-2 border-off-white/20 text-off-white/60 hover:border-signal-orange'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {filteredProjects.length === 0 ? (
          <motion.p
            key="no-projects"
            variants={gridVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="font-mono text-off-white/50"
          >
            No projects in this view.
          </motion.p>
        ) : (
          <motion.div
            key={`grid-${filter}`}
            variants={gridVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="group">
                <motion.article
                  className="border-2 border-off-white/10 p-6 h-full hover:border-signal-orange transition-colors"
                  variants={itemVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <div className="aspect-video mb-4 bg-off-white/5 flex items-center justify-center font-mono text-4xl text-signal-orange">
                    {project.title.charAt(0)}
                  </div>
                  <p className="text-xs font-mono text-off-white/40 mb-2">{project.period}</p>
                  <h2 className="text-xl font-display uppercase mb-2 group-hover:text-signal-orange">
                    {project.title}
                  </h2>
                  <p className="text-sm text-off-white/60 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2 py-1 bg-signal-orange/10 text-signal-orange"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}