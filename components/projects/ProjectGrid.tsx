'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ProjectMeta } from '@/lib/types'

type FilterType = 'all' | 'published' | 'featured'

export default function ProjectGrid({ projects }: { projects: ProjectMeta[] }) {
  const [filter, setFilter] = useState<FilterType>('all')

  const filtered = projects.filter((project) => {
    if (filter === 'published') return project.status === 'published'
    if (filter === 'featured') return Boolean(project.featured)
    return true
  })

  const filterOptions: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'published', label: 'Published' },
    { value: 'featured', label: 'Featured' },
  ]

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap gap-4 mb-16"
        role="tablist"
        aria-label="Filter projects"
      >
        {filterOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={filter === option.value}
            onClick={() => setFilter(option.value)}
            className={`px-6 py-2 text-sm font-mono uppercase tracking-wider transition-colors duration-200 project-filter-btn ${
              filter === option.value
                ? 'bg-signal-orange text-obsidian border-2 border-signal-orange'
                : 'border-2 border-off-white/20 text-off-white/60 hover:border-signal-orange hover:text-signal-orange'
            }`}
          >
            {option.label}
          </button>
        ))}
      </motion.div>

      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="font-mono text-off-white/50"
          >
            No projects in this view.
          </motion.p>
        ) : (
          <div
            key="grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filtered.map((project, index) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link href={`/projects/${project.slug}`} className="group block h-full">
                  <article className="border-2 border-off-white/10 p-6 h-full hover:border-signal-orange transition-colors rounded-none relative overflow-hidden">
                    <span className="absolute -top-4 -right-2 text-7xl font-display font-bold text-off-white/5 select-none pointer-events-none" aria-hidden="true">
                      0{index + 1}
                    </span>

                    <div className="relative aspect-video mb-4 bg-off-white/5 overflow-hidden border border-off-white/5">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-mono text-6xl text-signal-orange">
                          {project.title.charAt(0)}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      {project.status === 'published' && (
                        <span className="text-[10px] font-mono px-2 py-1 border border-signal-orange/30 text-signal-orange uppercase">
                          Published
                        </span>
                      )}
                      {project.featured && (
                        <span className="text-[10px] font-mono px-2 py-1 bg-signal-orange/20 text-signal-orange uppercase">
                          Featured
                        </span>
                      )}
                      {project.status !== 'published' && (
                        <span className="text-[10px] font-mono px-2 py-1 border border-off-white/20 text-off-white/40 uppercase">
                          Draft
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-mono text-off-white/40 mb-2">{project.period}</p>
                    <h2 className="text-xl font-display uppercase mb-2 group-hover:text-signal-orange transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm text-off-white/60 mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="text-xs font-mono px-2 py-1 bg-signal-orange/10 text-signal-orange">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </>
  )
}