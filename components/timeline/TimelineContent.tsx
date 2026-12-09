'use client'

import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { useRef, useEffect } from 'react'
import { timelineEvents } from '@/lib/timeline'

export default function TimelineContent() {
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

  return (
    <div className="min-h-screen bg-obsidian text-off-white">
      <section className="py-32 px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight mb-12">
                <span className="text-off-white">DEVELOPMENT</span>{' '}
                <span className="text-signal-orange">TIMELINE</span>
              </h1>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-signal-orange/20" aria-hidden="true" />

            <div className="space-y-24">
              {timelineEvents.map((event, index) => (
                <motion.article
                  key={`${event.year}-${event.title}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="relative flex items-start gap-8"
                >
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-signal-orange text-obsidian rounded-full flex items-center justify-center font-mono text-sm font-bold">
                      {event.year}
                    </div>
                  </div>

                  <div className="flex-1 max-w-2xl">
                    <h2 className="text-2xl font-display uppercase mb-2">{event.title}</h2>
                    <p className="text-base text-off-white/70 font-body leading-relaxed">{event.description}</p>
                    <div className="mt-4 text-xs font-mono text-signal-orange">{event.type.charAt(0).toUpperCase() + event.type.slice(1)}</div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}