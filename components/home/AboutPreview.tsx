'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const techStack = [
  { name: 'Next.js', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'GSAP', category: 'Motion' },
  { name: 'Framer Motion', category: 'Motion' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express', category: 'Backend' },
  { name: 'MongoDB', category: 'Backend' },
  { name: 'Vercel', category: 'Tooling' },
  { name: 'Git', category: 'Tooling' },
  { name: 'Jest', category: 'Tooling' },
]

const categories = ['All', 'Frontend', 'Motion', 'Backend', 'Tooling']

export default function AboutPreview() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedTech, setSelectedTech] = useState<string | null>(null)

  const filteredTech =
    activeCategory === 'All'
      ? techStack
      : techStack.filter((tech) => tech.category === activeCategory)

  return (
    <section id="about" data-section="about" className="py-24 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wider mb-4">
            <span className="text-off-white">ABOUT</span>{' '}
            <span className="text-signal-orange">ME</span>
          </h2>
          <div className="mb-12 w-24 h-px bg-signal-orange" />
        </motion.div>

        {/* Interactive Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-14"
        >
          <div
            className="flex flex-wrap gap-2 mb-6"
            role="tablist"
            aria-label="Filter technologies by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-mono uppercase transition-all duration-200 ${
                  activeCategory === category
                    ? 'bg-signal-orange text-obsidian font-bold'
                    : 'border border-off-white/20 text-off-white/60 hover:border-signal-orange hover:text-off-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filteredTech.map((tech) => {
              const isSelected = selectedTech === tech.name
              return (
                <button
                  key={tech.name}
                  type="button"
                  onClick={() => setSelectedTech(isSelected ? null : tech.name)}
                  onMouseEnter={() => setSelectedTech(tech.name)}
                  onMouseLeave={() => setSelectedTech(null)}
                  className={`flex items-center justify-between px-4 py-3 text-left border transition-all duration-200 ${
                    isSelected
                      ? 'bg-signal-orange text-obsidian border-signal-orange'
                      : 'bg-obsidian border-off-white/10 text-off-white hover:border-signal-orange/60'
                  }`}
                >
                  <span className="text-sm font-mono font-medium">{tech.name}</span>
                  <span
                    className={`text-[10px] font-mono uppercase ${
                      isSelected ? 'text-obsidian/80' : 'text-grey'
                    }`}
                  >
                    {tech.category}
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Bio & Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6">
            <p className="text-lg text-off-white/80 font-body leading-relaxed">
              I build digital experiences that blur the line between design and code.
              My work is experimental, intentional, and never generic.
            </p>

            <p className="text-base text-off-white/60 font-body leading-relaxed">
              Currently exploring brutalist interfaces, kinetic typography, and the
              emotional impact of code. Every project is an experiment in craft.
            </p>

            <div className="space-y-3 font-mono text-sm text-off-white/60">
              <div>Location: wherever the code flows</div>
              <div>Focus: Experimental Web Development</div>
              <div>
                Reach:{' '}
                <a href="mailto:contact@afterbuild.com" className="text-signal-orange hover:underline">
                  contact@afterbuild.com
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 text-center">
            {[
              { label: 'Projects', value: '1+' },
              { label: 'Years', value: '1' },
              { label: 'Technologies', value: '7' },
              { label: 'Coffee', value: '∞' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group border border-off-white/10 p-6 hover:border-signal-orange transition-colors"
              >
                <div
                  className={`text-3xl md:text-4xl font-display transition-colors duration-200 ${
                    stat.label === 'Projects'
                      ? 'text-signal-orange'
                      : 'text-off-white group-hover:text-signal-orange'
                  }`}
                >
                  {stat.value}
                </div>
                <div className="mt-2 text-xs uppercase font-mono text-grey tracking-wider group-hover:text-signal-orange">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            href="/about"
            className="inline-block px-8 py-4 text-sm font-medium font-display uppercase tracking-wider text-obsidian bg-signal-orange rounded-none hover:bg-signal-orange/90 transition-all duration-200"
          >
            READ FULL BIO
          </Link>
        </div>
      </div>
    </section>
  )
}
