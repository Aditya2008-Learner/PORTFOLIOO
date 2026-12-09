'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ProjectMeta } from '@/lib/types'

export default function ProjectGrid({ projects }: { projects: ProjectMeta[] }) {
  const [filter, setFilter] = useState<'all' | 'published' | 'featured'>('all')

  const filtered = projects.filter((project) => {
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

      {filtered.length === 0 ? (
        <p className="font-mono text-off-white/50">No projects in this view.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, index) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="group">
              <motion.article
                className="border-2 border-off-white/10 p-6 h-full hover:border-signal-orange transition-colors"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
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
                    <span key={tech} className="text-xs font-mono px-2 py-1 bg-signal-orange/10 text-signal-orange">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}