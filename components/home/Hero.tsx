'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'expo.out', duration: 1.2 }
      })

      // Staggered text reveal
      tl.from('.hero-meta', {
        opacity: 0,
        y: 10,
        stagger: 0.1,
        delay: 0.2
      })
      .from('.hero-title-line', {
        yPercent: 105,
        stagger: 0.1,
      }, "-=0.8")
      .from(lineRef.current, {
        scaleX: 0,
        transformOrigin: "left",
        duration: 1.5
      }, "-=1")
      .from('.hero-cta', {
        opacity: 0,
        y: 20,
      }, "-=1")

      // Parallax scroll effect
      gsap.to('.hero-title-container', {
        y: -100,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center px-4 md:px-8 lg:px-16 pt-24 overflow-hidden border-b border-graphite"
    >
      {/* Textured background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(11,11,10,0.3),rgba(11,11,10,0)_70%)]" />
      
      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="hero-meta flex items-center gap-3">
            <span className="w-2 h-2 bg-signal-orange" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-concrete uppercase">
              Available for industrial scale projects
            </span>
          </div>
          <div className="hero-meta font-mono text-[10px] tracking-[0.2em] text-concrete uppercase">
            2025 // EDITION.01
          </div>
        </div>

        <div className="relative mb-12 hero-title-container">
          <h1 ref={titleRef} className="font-display font-bold leading-[0.85] tracking-tighter text-[15vw] lg:text-[12vw] uppercase">
            <div className="overflow-hidden block">
              <span className="hero-title-line block">THINGS I BUILD.</span>
            </div>
            <div className="overflow-hidden block text-signal-orange">
              <span className="hero-title-line block">IDEAS I TEST.</span>
            </div>
            <div className="overflow-hidden block">
              <span className="hero-title-line block">WORLDS I CREATE.</span>
            </div>
          </h1>
        </div>

        <div ref={lineRef} className="h-px w-full bg-graphite mb-12" />

        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
          <div className="hero-cta lg:max-w-xl">
            <p className="text-xl md:text-2xl font-body text-bone leading-tight mb-8">
              Independent experimental developer creating brutalist digital interfaces. 
              Bridging the gap between raw hardware and editorial software.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="px-8 py-4 bg-signal-orange text-obsidian font-display font-bold uppercase text-sm hover:invert transition-colors"
              >
                Project Archive
              </Link>
              <Link
                href="#contact"
                className="px-8 py-4 border border-graphite text-bone font-mono uppercase text-sm hover:border-signal-orange transition-colors"
              >
                Inquiry
              </Link>
            </div>
          </div>

          <div className="hero-cta font-mono text-[10px] text-concrete uppercase space-y-2 lg:text-right border-l lg:border-l-0 lg:border-r border-graphite pl-4 lg:pl-0 lg:pr-4">
            <div>Core Focus: Performance // Systems // Motion</div>
            <div>Status: System logic established</div>
            <div>Location: 28.6139° N, 77.2090° E</div>
          </div>
        </div>
      </div>

      {/* Industrial aesthetic element */}
      <div className="absolute bottom-16 right-16 font-mono text-[8rem] text-concrete/5 font-bold pointer-events-none select-none hidden lg:block">
        BUILD
      </div>
    </section>
  )
}