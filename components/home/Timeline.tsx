'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const timelineEvents = [
  { year: '2023', title: 'Started Web Development Journey', description: 'Began learning HTML, CSS, and JavaScript fundamentals.', type: 'milestone' },
  { year: '2023', title: 'First Portfolio Website', description: 'Built and deployed first static portfolio using vanilla HTML/CSS.', type: 'project' },
  { year: '2024', title: 'Mastered React Ecosystem', description: 'Deep dive into React patterns, hooks, and state management.', type: 'learning' },
  { year: '2024', title: 'Experimented with GSAP', description: 'Integrated advanced animations and scroll triggers in multiple projects.', type: 'achievement' },
  { year: '2025', title: 'Building AFTER//BUILD', description: 'Creating an experimental brutalist portfolio from scratch.', type: 'project' },
]

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  if (typeof window !== 'undefined' && containerRef.current) {
    gsap.context(() => {
      // Horizontal scroll carousel with inertia
      gsap.to(containerRef.current as Element, {
        x: -100,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: true,
          end: 'self center',
        },
        ease: 'none',
      } as gsap.TweenVars)
    }, containerRef)
  }

  return (
    <section id="timeline" data-section="timeline" className="py-24 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wider">
            <span className="text-off-white">DEVELOPMENT</span>{' '}
            <span className="text-signal-orange">TIMELINE</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          {/* Horizontal Scroll Carousel */}
          <div
            ref={containerRef}
            className="relative overflow-x-auto pb-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="hidden lg:block">
              {/* Vertical timeline for larger screens with horizontal movement */}
              <div ref={lineRef} className="absolute left-8 top-0 bottom-0 w-px bg-signal-orange/20" />

              <div className="flex space-x-24">
                {timelineEvents.map((event, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative flex-shrink-0 w-64"
                  >
                    <div className="relative z-10 flex-shrink-0">
                      <div className="w-16 h-16 bg-signal-orange rounded-full flex items-center justify-center font-mono text-sm font-medium">
                        {event.year}
                      </div>
                    </div>

                    <div className="mt-8">
                      <h3 className="text-xl font-display uppercase mb-2">{event.title}</h3>
                      <p className="text-sm text-off-white/70 font-body leading-relaxed">
                        {event.description}
                      </p>
                      <div className="mt-2 text-xs font-mono text-signal-orange">
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Vertical timeline for mobile */}
            <div className="lg:hidden">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-signal-orange/20" />
              <div className="space-y-8">
                {timelineEvents.map((event, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative flex items-start gap-6"
                  >
                    <div className="relative z-10 flex-shrink-0">
                      <div className="w-12 h-12 bg-signal-orange rounded-full flex items-center justify-center font-mono text-sm font-medium">
                        {event.year}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-display uppercase mb-2">{event.title}</h3>
                      <p className="text-sm text-off-white/60 font-body leading-relaxed">
                        {event.description}
                      </p>
                      <div className="mt-2 text-xs font-mono text-signal-orange">
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}