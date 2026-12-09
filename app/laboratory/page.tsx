'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const experiments = [
  { id: 1, title: 'Kinetic Typography Engine', description: 'Real-time text animation generator that responds to cursor position', tech: ['GSAP', 'WebGL', 'Three.js'], status: 'active' },
  { id: 2, title: 'Brutalist Grid System', description: 'Experimental CSS grid that challenges conventional layout patterns', tech: ['CSS Grid', 'Tailwind', 'Custom Properties'], status: 'completed' },
  { id: 3, title: 'Ambient Motion Generator', description: 'Procedural background animations that evolve over time', tech: ['GSAP', 'Canvas', 'WebGL'], status: 'planned' },
]

export default function LaboratoryPage() {
  const [activeExperiment, setActiveExperiment] = useState<number | null>(null)

  useEffect(() => {
    if (activeExperiment === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveExperiment(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeExperiment])

  const selected = activeExperiment !== null ? experiments[activeExperiment - 1] : null

  return (
    <div className="min-h-screen bg-obsidian text-off-white">
      <section className="py-32 px-4 md:px-8 lg:px-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight mb-12">
            <span className="text-off-white">LABORATORY</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-lg text-off-white/70 font-body mb-12 max-w-2xl">
            A space for experimental work, creative explorations, and technical investigations. These are projects in
            progress—never polished, always evolving.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiments.map((experiment, index) => (
            <motion.div
              key={experiment.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 + 0.15 }}
              className="bg-obsidian border-2 border-off-white/10 rounded-none p-8"
            >
              <div className="flex justify-between items-start mb-4 gap-4">
                <h2 className="text-2xl font-display uppercase">{experiment.title}</h2>
                <span
                  className={`px-3 py-1 text-xs font-mono ${
                    experiment.status === 'active'
                      ? 'bg-signal-orange/20 text-signal-orange'
                      : experiment.status === 'completed'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-blue-500/20 text-blue-400'
                  }`}
                >
                  {experiment.status.toUpperCase()}
                </span>
              </div>

              <p className="text-off-white/70 font-body mb-4">{experiment.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {experiment.tech.map((tech) => (
                  <span key={tech} className="text-xs font-mono px-2 py-1 bg-signal-orange/10 text-signal-orange">
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveExperiment(experiment.id)}
                className="text-sm font-mono text-signal-orange hover:underline"
              >
                VIEW DETAILS →
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setActiveExperiment(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lab-modal-title"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="bg-obsidian border-2 border-signal-orange rounded-none p-8 max-w-2xl w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveExperiment(null)}
                aria-label="Close experiment details"
                className="absolute top-6 right-6 text-2xl font-bold text-off-white hover:text-signal-orange"
              >
                ×
              </button>
              <h2 id="lab-modal-title" className="text-3xl font-display uppercase mb-4">
                {selected.title}
              </h2>
              <p className="text-off-white/70 font-body mb-6">{selected.description}</p>
              <div className="flex flex-wrap gap-2">
                {selected.tech.map((tech) => (
                  <span key={tech} className="text-xs font-mono px-3 py-1 bg-signal-orange/10 text-signal-orange">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
