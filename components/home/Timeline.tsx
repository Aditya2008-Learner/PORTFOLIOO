'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { timelineEvents } from '@/lib/timeline'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Timeline() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.timeline-row')
      
      rows.forEach((row: any) => {
        gsap.from(row, {
          opacity: 0,
          x: -30,
          duration: 0.8,
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} id="timeline" className="py-32 px-4 md:px-8 lg:px-16 border-t border-graphite bg-obsidian">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-graphite pb-8 mb-16 gap-4">
          <div>
            <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-2">
              Log // Iteration history
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter">
              Timeline
            </h2>
          </div>
          <span className="font-mono text-xs text-concrete">
            TOTAL NODES: {timelineEvents.length}
          </span>
        </div>

        <div className="border-l border-graphite ml-4 md:ml-32">
          {timelineEvents.map((event, index) => (
            <div key={`${event.year}-${index}`} className="timeline-row relative pl-8 md:pl-16 pb-16 last:pb-0 group">
              {/* Node indicator */}
              <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 bg-obsidian border border-concrete group-hover:border-signal-orange group-hover:bg-signal-orange transition-colors" />
              
              <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 mb-2">
                <span className="font-mono text-sm text-signal-orange font-bold">
                  [{event.year}]
                </span>
                <h3 className="text-2xl font-display font-bold uppercase text-bone group-hover:text-signal-orange transition-colors">
                  {event.title}
                </h3>
                <span className="font-mono text-[10px] text-concrete border border-graphite px-2 py-0.5 uppercase w-fit">
                  {event.type}
                </span>
              </div>

              <p className="text-concrete text-sm font-body max-w-2xl leading-relaxed md:ml-24">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
