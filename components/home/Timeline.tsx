'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { timelineEvents } from '@/lib/timeline'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Timeline() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.timeline-row')
      
      rows.forEach((row: any) => {
        gsap.from(row, {
          opacity: 0,
          x: -30,
          duration: 0.8,
          ease: 'power4.out',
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'project': return 'text-signal-orange'
      case 'learning': return 'text-bone'
      case 'achievement': return 'text-concrete'
      case 'milestone': return 'text-signal-orange'
      default: return 'text-concrete'
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'project': return 'ENTRY'
      case 'learning': return 'LEARNING'
      case 'achievement': return 'ACHIEVEMENT'
      case 'milestone': return 'MILESTONE'
      default: return 'EVENT'
    }
  }

  const recentEvents = timelineEvents.slice(0, 4)
  const totalEvents = timelineEvents.length

  return (
    <section ref={containerRef} id="timeline" className="py-32 px-4 md:px-8 lg:px-16 border-t border-graphite bg-obsidian">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-graphite pb-8 mb-16 gap-4">
          <div>
            <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-2">
              Log // Iteration History
            </span>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter text-bone">
              Timeline
            </h2>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <Link
              href="/timeline"
              className="font-mono text-xs text-concrete hidden lg:block"
            >
              See Full History ({totalEvents} nodes) →
            </Link>
            <span className="font-mono text-xs text-concrete hidden md:block lg:hidden">
              See Full History →
            </span>
          </div>
        </div>

        <div className="border-l border-graphite ml-4 md:ml-32">
          {recentEvents.map((event, index) => (
            <div key={`${event.year}-${index}`} className="timeline-row relative pl-8 md:pl-16 pb-16 last:pb-0 group">
              <div 
                className={`timeline-node absolute -left-[5px] top-1.5 w-3 h-3 rounded-full border-2 transition-colors ${
                  getTypeColor(event.type).replace('text-', 'bg-').replace('-orange', '/20 text-') + ' border-graphite group-hover:border-'+event.type.split('-')[0]+(event.type.includes('orange')?'-orange':'-concrete')
                }`} 
                style={{
                  backgroundColor: event.type === 'project' || event.type === 'milestone' ? 'rgba(255, 90, 31, 0.2)' : 
                                  event.type === 'learning' ? 'rgba(241, 239, 233, 0.2)' : 
                                  'rgba(119, 116, 111, 0.2)',
                  borderColor: '#242321',
                }}
              />
              
              <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 mb-2">
                <span className="font-mono text-sm text-signal-orange font-bold">
                  [{event.year}]
                </span>
                <h3 className="text-2xl font-display font-bold uppercase text-bone group-hover:text-signal-orange transition-colors">
                  {event.title}
                </h3>
                <span className={`font-mono text-[10px] ${getTypeColor(event.type)} border border-graphite px-2 py-0.5 uppercase`}>
                  {getTypeLabel(event.type)}
                </span>
              </div>

              <p className="text-concrete text-sm font-body max-w-2xl leading-relaxed md:ml-24">
                {event.description}
              </p>
              
              {event.focus && (
                <div className="mt-4 md:ml-24">
                  <div className="font-mono text-[9px] text-concrete mb-2">Focus Areas:</div>
                  <div className="flex flex-wrap gap-2">
                    {event.focus.map((f) => (
                      <span key={f} className="text-[9px] font-mono px-2 py-0.5 bg-graphite/10 text-concrete border border-graphite/20">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}