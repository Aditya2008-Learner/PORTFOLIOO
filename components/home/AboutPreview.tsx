'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const techStack = [
  { name: 'Next.js', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'GSAP', category: 'Motion' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express', category: 'Backend' },
  { name: 'Vercel', category: 'Tooling' },
  { name: 'Git', category: 'Tooling' },
]

const categories = ['All', 'Frontend', 'Motion', 'Backend', 'Tooling']

export default function AboutPreview() {
  const [activeCategory, setActiveCategory] = useState('All')
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const filteredTech =
    activeCategory === 'All'
      ? techStack
      : techStack.filter((tech) => tech.category === activeCategory)

  return (
    <section ref={sectionRef} id="about" className="py-32 px-4 md:px-8 lg:px-16 border-t border-graphite bg-obsidian">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-7">
            <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-8">
              Profile // Independent Developer
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-[0.9] mb-12">
              Building <span className="text-signal-orange italic">Experimental</span> Digital Experiences.
            </h2>
            
            <div className="space-y-6 text-xl md:text-2xl font-body text-concrete leading-tight">
              <p>
                I am Aditya, a developer focused on the intersection of raw performance and editorial aesthetics. 
                My work challenges conventional UI patterns through industrial design principles.
              </p>
              <p className="text-bone">
                Every project is a study in craft, documented through an evolving digital archive.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-graphite pt-8">
              {[
                { label: 'STATUS', value: 'ACTIVE' },
                { label: 'REGION', value: 'GLOBAL' },
                { label: 'FOCUS', value: 'WEB//UI' },
                { label: 'EDITION', value: '2025.01' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-[10px] font-mono text-concrete mb-1">{stat.label}</div>
                  <div className="text-sm font-mono text-bone font-bold tracking-widest">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 border-l border-graphite pl-8 lg:pl-16 h-full">
            <div className="flex flex-col h-full">
              <div className="flex flex-wrap gap-2 mb-12">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-1 text-[10px] font-mono uppercase tracking-widest transition-all ${
                      activeCategory === cat 
                        ? 'bg-signal-orange text-obsidian font-bold' 
                        : 'border border-graphite text-concrete hover:text-bone hover:border-concrete'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex-1 space-y-px bg-graphite border border-graphite">
                {filteredTech.map((tech) => (
                  <div
                    key={tech.name}
                    className="bg-obsidian px-6 py-4 flex justify-between items-center group hover:bg-graphite/10 transition-colors"
                  >
                    <span className="font-mono text-sm text-bone group-hover:text-signal-orange transition-colors">
                      {tech.name}
                    </span>
                    <span className="font-mono text-[9px] text-concrete uppercase tracking-widest">
                      {tech.category}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-4 text-xs font-mono text-bone hover:text-signal-orange transition-colors"
                >
                  VIEW FULL PROFILE <span className="text-signal-orange group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}