'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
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
      const heroImage = headerRef.current?.querySelector('.case-study-image')
      if (heroImage) {
        gsap.to(heroImage, {
          y: -24,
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
    <motion.header
      ref={headerRef}
      className="project-section mb-12 pb-12 border-b border-off-white/10"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
    >
      <Link
        href="/projects"
        className="font-mono text-sm text-off-white/60 hover:text-signal-orange transition-colors inline-block mb-8"
      >
        ?+ All projects
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ staggerChildren: 0.05 }}
      >
        <p className="font-mono text-xs text-grey mb-4">{project.period}</p>

        <motion.h1
          className="text-5xl md:text-7xl font-display uppercase tracking-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
        >
          {project.title}
        </motion.h1>

        <motion.p
          className="text-lg text-off-white/70 mb-6 font-body"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
        >
          {project.description}
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-2 mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
        >
          {project.tech.map((tech) => (
            <motion.span
              key={tech}
              className="text-xs font-mono px-3 py-1 bg-signal-orange/10 text-signal-orange"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      <div className="flex flex-wrap gap-4">
        {project.demo && (
          <a
            href={project.demo}
            className="px-6 py-3 bg-signal-orange text-obsidian font-display uppercase text-sm hover:bg-signal-orange/90 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live demo
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            className="px-6 py-3 border-2 border-off-white/20 font-mono text-sm hover:border-signal-orange transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        )}
      </div>

      {project.image && (
        <div className="relative aspect-video mt-10 overflow-hidden border border-off-white/10">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="case-study-image object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>
      )}
    </motion.header>
  )
}
