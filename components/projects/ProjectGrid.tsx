'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ProjectMeta } from '@/lib/types'

type FilterType = 'all' | 'published' | 'featured'

export default function ProjectGrid({ projects }: { projects: ProjectMeta[] }) {
  const [filter, setFilter] = useState<FilterType>('all')

  const filtered = projects.filter((project) => {
    if (filter === 'published') return project.status === 'published'
    if (filter === 'featured') return project.status === 'published' && Boolean(project.featured)
    return true
  })

  const filterOptions: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'published', label: 'Published' },
    { value: 'featured', label: 'Featured' },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap gap-px bg-graphite mb-24 border border-graphite"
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
            className={`px-8 py-4 text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-200 flex-1 min-w-fit ${
              filter === option.value
                ? 'bg-signal-orange text-obsidian font-bold'
                : 'bg-obsidian text-concrete hover:bg-graphite hover:text-bone'
            }`}
          >
            {option.label}
          </button>
        ))}
      </motion.div>

      {/* Project Grid with AnimatePresence */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-graphite border border-graphite"
        >
          {filtered.map((project, index) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-obsidian group"
            >
              <Link 
                href={`/projects/${project.slug}`} 
                className="block p-8 h-full relative overflow-hidden"
              >
                {/* Project Header */}
                <div className="flex justify-between items-start mb-8">
                  <span className="font-display text-3xl text-graphite group-hover:text-signal-orange transition-colors">
                    0{index + 1}
                  </span>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-mono text-concrete uppercase tracking-widest">
                      {project.period}
                    </span>
                    {project.featured && (
                      <span className="text-[8px] font-mono bg-signal-orange text-obsidian px-1 uppercase font-bold">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                {/* Project Image */}
                <div className="relative aspect-[16/10] mb-8 bg-obsidian border border-graphite group-hover:border-signal-orange transition-colors duration-300 overflow-hidden">
                  {project.image && project.image !== '/og-image.svg' ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                  ) : (
                    <div className="w-full h-full p-5 flex flex-col justify-between bg-obsidian">
                      <div className="flex items-center justify-between border-b border-graphite pb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-concrete">
                        <span>SPEC // {String(index + 1).padStart(2, '0')}</span>
                        <span className="text-signal-orange">{project.status} · {project.period}</span>
                      </div>
                      <div className="font-display text-xl font-bold uppercase tracking-tight text-bone group-hover:text-signal-orange transition-colors line-clamp-2">
                        {project.title}
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-graphite">
                        {project.tech.slice(0, 3).map((t) => (
                          <span key={t} className="text-[8px] font-mono px-1.5 py-0.5 border border-graphite text-concrete uppercase">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Title */}
                <h2 className="text-2xl font-display font-bold uppercase mb-4 group-hover:text-signal-orange transition-colors">
                  {project.title}
                </h2>
                
                {/* Project Description */}
                <p className="text-off-white/70 text-sm font-body line-clamp-3 mb-8">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span 
                      key={tech} 
                      className="text-[9px] font-mono px-2 py-0.5 border border-graphite text-concrete uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Hover State - Industrial decorative line */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-signal-orange transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="py-24 text-center border border-graphite bg-obsidian">
          <p className="font-mono text-concrete uppercase tracking-widest">No entries found in archive</p>
        </div>
      )}
    </div>
  )
}