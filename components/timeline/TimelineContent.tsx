'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { timelineEvents } from '@/lib/timeline'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function TimelineContent() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.timeline-row', {
        opacity: 0,
        y: 20,
        stagger: 0.08,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'project':
        return 'text-signal-orange'
      case 'learning':
        return 'text-bone'
      case 'achievement':
        return 'text-concrete'
      case 'milestone':
        return 'text-signal-orange'
      default:
        return 'text-concrete'
    }
  }

  return (
    <div className="min-h-screen bg-obsidian text-bone" ref={containerRef}>
      <div className="py-32 px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-graphite pb-8 mb-16 gap-4">
            <div>
              <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-2">
                Log // Iteration history
              </span>
              <h2 className="text-8xl md:text-9xl font-display font-bold uppercase tracking-tighter text-bone">
                Timeline
              </h2>
            </div>
            <span className="font-mono text-xs text-concrete">
              TOTAL NODES: {timelineEvents.length}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <div className="border-l border-graphite ml-4 md:ml-32">
            {timelineEvents.map((event, index) => (
              <motion.article
                key={`${event.year}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="timeline-row relative pl-8 md:pl-16 pb-16 last:pb-0 group"
              >
                {/* Node indicator */}
                <div className="absolute -left-1 top-1.5 w-3 h-3 bg-obsidian border-2 border-concrete group-hover:border-signal-orange group-hover:bg-signal-orange transition-colors" />
                
                <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 mb-2">
                  <span className="font-mono text-sm text-signal-orange font-bold">
                    [{event.year}]
                  </span>
                  <h3 className="text-2xl font-display font-bold uppercase text-bone group-hover:text-signal-orange transition-colors">
                    {event.title}
                  </h3>
                  <span className={`font-mono text-[10px] ${getTypeColor(event.type)} border border-graphite px-2 py-0.5 uppercase w-fit`}>
                    {event.type}
                  </span>
                </div>

                <p className="text-concrete text-sm font-body max-w-2xl leading-relaxed md:ml-24">
                  {event.description}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}