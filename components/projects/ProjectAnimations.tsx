'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ProjectMeta } from '@/lib/types'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ProjectAnimationsProps {
  project: ProjectMeta
}

export default function ProjectAnimations({ project }: ProjectAnimationsProps) {
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !headerRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.case-reveal', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      })

      const heroImage = headerRef.current?.querySelector('.case-study-image')
      if (heroImage) {
        gsap.to(heroImage, {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, headerRef)

    return () => ctx.revert()
  }, [])

  return (
    <header ref={headerRef} className="mb-20 pb-20 border-b border-off-white/10">
      <div className="case-reveal mb-12">
        <Link
          href="/projects"
          className="font-mono text-[10px] tracking-[0.2em] text-off-white/60 hover:text-signal-orange transition-colors uppercase inline-flex items-center gap-2"
        >
          <span>←</span> Back to Archive
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
        <div className="lg:col-span-8">
          <div className="case-reveal flex items-center gap-4 mb-6">
            <span className="font-mono text-[10px] text-signal-orange uppercase font-bold tracking-widest">
              CASE STUDY // {project.period}
            </span>
            <span className="h-px w-8 bg-off-white/20" />
            <span className="font-mono text-[10px] text-off-white/60 uppercase">
              {project.status}
            </span>
          </div>

          <h1 className="case-reveal text-5xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-[0.85] text-off-white mb-8">
            {project.title}
          </h1>

          <p className="case-reveal text-xl md:text-2xl font-body text-off-white/70 leading-tight max-w-2xl">
            {project.description}
          </p>
        </div>

        <div className="lg:col-span-4 border-l border-off-white/10 pl-8 space-y-6 case-reveal">
          <div>
            <span className="font-mono text-[9px] text-off-white/60 uppercase block mb-2">Technologies</span>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="text-[10px] font-mono px-2 py-0.5 border border-off-white/20 text-off-white uppercase">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-3 bg-signal-orange text-obsidian font-display font-bold uppercase text-xs hover:bg-signal-orange/90 transition-colors"
              >
                Live Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-3 border border-off-white/20 text-off-white font-mono uppercase text-xs hover:border-signal-orange hover:text-signal-orange transition-colors"
              >
                Repository
              </a>
            )}
          </div>
        </div>
      </div>

      {project.image && (
        <div className="case-reveal relative aspect-[21/9] w-full overflow-hidden border border-off-white/10 bg-off-white/5">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="case-study-image object-cover grayscale hover:grayscale-0 transition-[filter] duration-500"
            priority
          />
        </div>
      )}
    </header>
  )
}