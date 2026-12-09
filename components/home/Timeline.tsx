'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

const timelineEvents = [
  {
    year: '2023',
    title: 'Started Web Development Journey',
    description: 'Began learning HTML, CSS, and JavaScript fundamentals.',
    type: 'milestone',
  },
  {
    year: '2023',
    title: 'First Portfolio Website',
    description: 'Built and deployed first static portfolio using vanilla HTML/CSS.',
    type: 'project',
  },
  {
    year: '2024',
    title: 'Mastered React Ecosystem',
    description: 'Deep dive into React patterns, hooks, and state management.',
    type: 'learning',
  },
  {
    year: '2024',
    title: 'Experimented with GSAP',
    description: 'Integrated advanced animations and scroll triggers in multiple projects.',
    type: 'achievement',
  },
  {
    year: '2025',
    title: 'Building AFTER//BUILD',
    description: 'Creating an experimental brutalist portfolio from scratch.',
    type: 'project',
  },
]

export default function Timeline() {
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = carouselRef.current
    if (!el) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    let isDown = false
    let startX = 0
    let scrollLeft = 0
    let velocity = 0
    let lastX = 0

    const onPointerDown = (e: PointerEvent) => {
      isDown = true
      startX = e.pageX - el.offsetLeft
      lastX = e.pageX
      scrollLeft = el.scrollLeft
      velocity = 0
      gsap.killTweensOf(el)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - el.offsetLeft
      const walk = (x - startX) * 1.2
      velocity = e.pageX - lastX
      lastX = e.pageX
      el.scrollLeft = scrollLeft - walk
    }

    const onPointerUp = () => {
      if (!isDown) return
      isDown = false
      // GSAP inertia momentum after drag release
      if (Math.abs(velocity) > 1) {
        gsap.to(el, {
          scrollLeft: el.scrollLeft - velocity * 10,
          duration: 0.7,
          ease: 'power3.out',
        })
      }
    }

    el.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)

    return () => {
      el.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      gsap.killTweensOf(el)
    }
  }, [])

  const stepCarousel = (direction: -1 | 1) => {
    const el = carouselRef.current
    if (!el) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const target = el.scrollLeft + direction * 340

    if (prefersReducedMotion) {
      el.scrollLeft = target
      return
    }

    gsap.to(el, {
      scrollLeft: target,
      duration: 0.65,
      ease: 'power3.out',
    })
  }

  return (
    <section id="timeline" data-section="timeline" className="py-24 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wider mb-4">
              <span className="text-off-white">DEVELOPMENT</span>{' '}
              <span className="text-signal-orange">TIMELINE</span>
            </h2>
            <div className="w-24 h-px bg-signal-orange" />
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepCarousel(-1)}
              className="w-10 h-10 border border-off-white/20 text-off-white font-mono hover:border-signal-orange hover:text-signal-orange transition-colors"
              aria-label="Scroll timeline left"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => stepCarousel(1)}
              className="w-10 h-10 border border-off-white/20 text-off-white font-mono hover:border-signal-orange hover:text-signal-orange transition-colors"
              aria-label="Scroll timeline right"
            >
              →
            </button>
          </div>
        </div>

        {/* Desktop Horizontal Scroll Carousel */}
        <div
          ref={carouselRef}
          className="hidden lg:block relative overflow-x-auto pb-8 hide-scrollbar select-none touch-scroll cursor-grab active:cursor-grabbing"
          tabIndex={0}
          role="region"
          aria-label="Development timeline carousel"
        >
          <div className="relative flex items-start space-x-12 min-w-max pr-12 pt-4">
            <div className="absolute left-8 right-8 top-12 h-px bg-signal-orange/25" aria-hidden="true" />
            {timelineEvents.map((event, index) => (
              <motion.article
                key={`${event.year}-${event.title}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative flex-shrink-0 w-72 border border-off-white/10 bg-obsidian p-6 hover:border-signal-orange transition-colors"
              >
                <div className="relative z-10 w-16 h-16 bg-signal-orange text-obsidian rounded-full flex items-center justify-center font-mono text-sm font-bold mb-6">
                  {event.year}
                </div>

                <h3 className="text-xl font-display uppercase mb-2">{event.title}</h3>
                <p className="text-sm text-off-white/70 font-body leading-relaxed">
                  {event.description}
                </p>
                <div className="mt-4 text-xs font-mono uppercase text-signal-orange">
                  {event.type}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-signal-orange/20" aria-hidden="true" />
          <div className="space-y-8">
            {timelineEvents.map((event, index) => (
              <motion.article
                key={`${event.year}-${event.title}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative flex items-start gap-6"
              >
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-12 h-12 bg-signal-orange text-obsidian rounded-full flex items-center justify-center font-mono text-xs font-bold">
                    {event.year}
                  </div>
                </div>

                <div className="flex-1 border border-off-white/10 p-4">
                  <h3 className="text-lg font-display uppercase mb-2">{event.title}</h3>
                  <p className="text-sm text-off-white/70 font-body leading-relaxed">
                    {event.description}
                  </p>
                  <div className="mt-2 text-xs font-mono uppercase text-signal-orange">
                    {event.type}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
