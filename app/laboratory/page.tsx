'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const experiments = [
  { 
    id: 1, 
    title: 'Kinetic Typography Engine', 
    description: 'Real-time text animation generator that responds to cursor position',
    tech: ['GSAP', 'WebGL', 'Three.js'], 
    status: 'active',
    period: '2024-2025',
    demo: 'https://kinetic-typography.vercel.app',
    github: 'https://github.com/Aditya2008-Learner/kinetic-typography-engine',
    progress: 75,
    details: 'A live text animation system that generates kinetic typography in real-time based on cursor movement. Built with WebGL for GPU-accelerated rendering and GSAP for precise animation control.'
  },
  { 
    id: 2, 
    title: 'Brutalist Grid System', 
    description: 'Experimental CSS grid that challenges conventional layout patterns',
    tech: ['CSS Grid', 'Tailwind', 'Custom Properties'], 
    status: 'completed',
    period: '2023',
    demo: 'https://brutalist-grid.vercel.app',
    github: 'https://github.com/Aditya2008-Learner/brutalist-grid',
    progress: 100,
    details: 'A comprehensive CSS grid system that embraces raw, industrial aesthetics. Features custom properties-driven breakpoints and intentionally broken layout patterns that challenge user expectations.'
  },
  { 
    id: 3, 
    title: 'Ambient Motion Generator', 
    description: 'Procedural background animations that evolve over time',
    tech: ['GSAP', 'Canvas', 'WebGL'], 
    status: 'planned',
    period: '2025',
    progress: 0,
    details: 'A system for generating endless procedural background animations using noise functions and shader-like canvas effects. Will feature user-controllable parameters for mood and style.',
    plannedFeatures: ['Noise function library', 'Export to GIF/WebP', 'Interactive parameter controls']
  },
]

export default function LaboratoryPage() {
  const [activeExperiment, setActiveExperiment] = useState<number | null>(null)
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.lab-section', {
        opacity: 0,
        y: 24,
        stagger: 0.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const selected = activeExperiment !== null ? experiments[activeExperiment - 1] : null

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-signal-orange/20 text-signal-orange border-signal-orange/30'
      case 'completed':
        return 'bg-bone/10 text-bone border-bone/30'
      default:
        return 'bg-concrete/10 text-concrete border-concrete/30'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'ACTIVE DEVELOPMENT'
      case 'completed':
        return 'COMPLETED'
      default:
        return 'PLANNED'
    }
  }

  const getStatusDescription = (status: string) => {
    switch (status) {
      case 'active':
        return 'Currently in development - preview coming soon'
      case 'completed':
        return 'Project complete - available to explore'
      default:
        return 'Concept phase - roadmap being defined'
    }
  }

  return (
    <div className="min-h-screen bg-obsidian text-bone">
      <section className="py-32 px-4 md:px-8 lg:px-16" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-8">
            Laboratory // Experiments
          </span>
          <h1 className="text-8xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-none mb-12">
            LABORATORY
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <p className="text-xl font-body text-concrete mb-12 max-w-2xl">
            A space for experimental work, creative explorations, and technical investigations. These are projects in
            progress — never polished, always evolving.
          </p>
        </motion.div>

        <div className="space-y-8 mt-16">
          {experiments.map((experiment, index) => (
            <motion.div
              key={experiment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-obsidian border border-graphite p-8 lab-section"
            >
              <div className="flex justify-between items-start mb-4 gap-4">
                <h2 className="text-2xl font-display uppercase">{experiment.title}</h2>
                <div className="flex flex-col items-end gap-2">
                  <span
                    className={"px-3 py-1 text-xs font-mono border " + getStatusColor(experiment.status)}
                  >
                    {getStatusLabel(experiment.status)}
                  </span>
                  <span className="text-[10px] font-mono text-concrete">
                    Status: {getStatusDescription(experiment.status)}
                  </span>
                </div>
              </div>

              <p className="text-bone/80 font-body mb-4">{experiment.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {experiment.tech.map((tech) => (
                  <span key={tech} className="text-xs font-mono px-2 py-1 bg-signal-orange/10 text-signal-orange">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="text-xs font-mono text-concrete mb-4">
                Period: {experiment.period}
              </div>

              {experiment.status === 'active' && (
                <div className="text-xs font-mono text-concrete mb-4">
                  Progress: {experiment.progress}%
                </div>
              )}

              {experiment.status === 'completed' && (experiment.demo || experiment.github) && (
                <div className="flex gap-4 text-xs font-mono mb-4">
                  {experiment.demo && (
                    <a 
                      href={experiment.demo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-signal-orange hover:underline"
                    >
                      VIEW DEMO
                    </a>
                  )}
                  {experiment.github && (
                    <a 
                      href={experiment.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-signal-orange hover:underline"
                    >
                      VIEW CODE
                    </a>
                  )}
                </div>
              )}

              {experiment.status === 'active' && !experiment.demo && (
                <div className="text-xs font-mono text-concrete/60 mb-4">
                  Preview: Coming soon
                </div>
              )}

              {experiment.status === 'planned' && experiment.plannedFeatures && (
                <div className="text-xs font-mono text-concrete mb-4">
                  Planned Features:
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    {experiment.plannedFeatures.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="button"
                onClick={() => setActiveExperiment(experiment.id)}
                className="text-sm font-mono text-signal-orange hover:underline"
              >
                VIEW DETAILS +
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
              className="bg-obsidian border border-graphite p-8 max-w-2xl w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveExperiment(null)}
                aria-label="Close experiment details"
                className="absolute top-6 right-6 text-2xl font-bold text-bone hover:text-signal-orange"
              >
                ×
              </button>
              <h2 id="lab-modal-title" className="text-3xl font-display uppercase mb-4">
                {selected.title}
              </h2>
              <p className="text-bone/70 font-body mb-6">{selected.details}</p>
              
              <div className="flex flex-col gap-3 mb-6">
                <div>
                  <span className="text-xs font-mono text-concrete mb-2">TECH STACK</span>
                  <div className="flex flex-wrap gap-2">
                    {selected.tech.map((tech) => (
                      <span key={tech} className="text-xs font-mono px-3 py-1 bg-signal-orange/10 text-signal-orange">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                {selected.demo && (
                  <div>
                    <a 
                      href={selected.demo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-signal-orange hover:underline"
                    >
                      VIEW LIVE DEMO →
                    </a>
                  </div>
                )}
              </div>
              
              <div className="text-xs font-mono text-concrete mb-8">
                Period: {selected.period}
              </div>
              
              <div className="h-px bg-graphite" />
              <button
                type="button"
                onClick={() => setActiveExperiment(null)}
                className="mt-8 text-xs font-mono text-signal-orange hover:underline"
              >
                CLOSE TRANSMISSION
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}