'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface Project {
  slug: string
  title: string
  description: string
  tech: string[]
  period: string
  status: 'published' | 'draft'
  featured?: boolean
  image?: string
  demo?: string
  github?: string
  date: string
  body?: string
}

interface ProjectAnimationsProps {
  project: Project
}

export default function ProjectAnimations({ project }: ProjectAnimationsProps) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const backToTopRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Scroll progress animation
    const updateScrollProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = document.documentElement.scrollTop
      const progress = scrollHeight > 0 ? scrolled / scrollHeight : 0
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', updateScrollProgress)
    
    // GSAP ScrollTrigger animations
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray('.project-section')
      elements.forEach((section, index) => {
        if (section) {
          gsap.from(section as Element, {
            scrollTrigger: {
              trigger: section as gsap.DOMTarget,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play,inReversing,play,inReversing',
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power2.out',
          })
        }
      })
    }, headerRef)

    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
      ctx.revert()
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.header 
      className="project-section mb-12 pb-12 border-b border-off-white/10"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.1 }}
    >
      <Link 
        href="/projects" 
        className="font-mono text-sm text-off-white/60 hover:text-signal-orange transition-colors inline-block mb-8"
      >
        ← All projects
      </Link>
      
      <motion.h1 
        className="text-5xl md:text-7xl font-display uppercase tracking-tight mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {project.title}
      </motion.h1>
      
      <motion.p 
        className="text-lg text-off-white/70 mb-6 font-body"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {project.description}
      </motion.p>

      <motion.div 
        className="flex flex-wrap gap-2 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {project.tech.map((tech) => (
          <span 
            key={tech} 
            className="text-xs font-mono px-3 py-1 bg-signal-orange/10 text-signal-orange rounded"
          >
            {tech}
          </span>
        ))}
      </motion.div>

      <motion.div 
        className="flex gap-4 mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        {project.demo && (
          <a 
            href={project.demo} 
            className="px-6 py-3 bg-signal-orange text-obsidian font-display uppercase text-sm" 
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
      </motion.div>

      {/* Period display */}
      <p className="font-mono text-xs text-off-white/40 mb-4">{project.period}</p>

      {/* Back to Top Button */}
      <AnimatePresence>
        {scrollProgress > 0.3 && (
          <motion.button
            ref={backToTopRef}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-signal-orange text-obsidian rounded-full flex items-center justify-center font-mono text-sm shadow-lg shadow-signal-orange/20 hover:scale-110 transition-transform duration-300 z-40"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1 }}
            aria-label="Back to top"
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
    </motion.header>
  )
}