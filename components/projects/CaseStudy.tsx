'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ProjectMeta } from '@/lib/types'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface CaseStudyProps {
  project: ProjectMeta
  children?: React.ReactNode
}

export default function CaseStudy({ project, children }: CaseStudyProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const sectionRefs = {
    overview: useRef<HTMLElement>(null),
    problem: useRef<HTMLElement>(null),
    approach: useRef<HTMLElement>(null),
    architecture: useRef<HTMLElement>(null),
    challenges: useRef<HTMLElement>(null),
    results: useRef<HTMLElement>(null),
    lessons: useRef<HTMLElement>(null),
    screenshots: useRef<HTMLElement>(null),
  }

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Kinetic Typography Reveal
      gsap.from('.kinetic-title', {
        y: '100%',
        stagger: 0.1,
        duration: 1.2,
        ease: 'expo.out',
      })

      // Section Reveals with staggered delay
      const sections = gsap.utils.toArray('.editorial-section')
      sections.forEach((section: any) => {
        const isHeader = section.querySelector('.editorial-header')
        gsap.from(section, {
          opacity: 0,
          y: 60,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: isHeader 
            ? {
                trigger: section,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              }
            : {
                trigger: section,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              }
        })
      })

      // Image Parallax
      const heroImage = containerRef.current?.querySelector('.hero-parallax')
      if (heroImage) {
        gsap.to(heroImage, {
          y: -50,
          ease: 'none',
          scrollTrigger: {
            trigger: heroImage,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const hasCaseStudyFields = !!(project.problem || project.approach || project.architecture)

  return (
    <div ref={containerRef} className="bg-obsidian text-off-white min-h-screen selection:bg-signal-orange selection:text-obsidian">
      {/* Back Navigation - Minimal Monospace */}
      <nav className="fixed top-32 left-4 md:left-8 z-40 mix-blend-difference">
        <Link
          href="/projects"
          className="font-mono text-[10px] tracking-[0.3em] text-concrete hover:text-signal-orange transition-colors uppercase vertical-text flex flex-col items-center gap-4"
        >
          <span className="w-px h-12 bg-graphite mb-2" />
          ← BACK TO ARCHIVE
        </Link>
      </nav>

      {/* Hero Section - Dramatic Typography */}
      <header className="relative pt-40 pb-20 px-4 md:px-8 lg:px-16 overflow-hidden">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20 border-b border-graphite pb-12">
            <div className="flex-1">
              <div className="overflow-hidden mb-4">
                <span className="kinetic-title block font-mono text-[10px] text-signal-orange uppercase tracking-[0.5em]">
                  CASE_STUDY // {project.slug.replace('-', '_').toUpperCase()}
                </span>
              </div>
              <div className="overflow-hidden">
                <h1 className="kinetic-title text-7xl md:text-[10rem] lg:text-[14rem] font-display font-bold uppercase tracking-tighter leading-none">
                  {project.title}
                </h1>
              </div>
            </div>
            
            <div className="lg:w-1/3 flex flex-col gap-8 lg:border-l lg:border-graphite lg:pl-12">
              <p className="text-xl font-body text-concrete leading-tight">
                {project.description}
              </p>
              
              <div className="flex gap-4">
                {project.demo && (
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-signal-orange text-obsidian text-center py-4 font-display font-bold uppercase text-xs tracking-widest hover:invert transition-all"
                  >
                    LIVE_DEMO
                  </a>
                )}
                {project.github && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 border border-graphite text-center py-4 font-mono text-[10px] uppercase tracking-widest hover:border-signal-orange hover:text-signal-orange transition-all"
                  >
                    REPO_001
                  </a>
                )}
              </div>
            </div>
          </div>

          {project.image && (
            <div className="relative aspect-[21/9] w-full overflow-hidden bg-graphite/20">
              <div className="hero-parallax absolute inset-0 scale-110">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover grayscale"
                  priority
                />
              </div>
              <div className="absolute inset-0 bg-obsidian/20 mix-blend-overlay" />
            </div>
          )}
        </div>
      </header>

      {/* Main Content - Asymmetric Grid */}
      <main className="max-w-[1800px] mx-auto px-4 md:px-8 lg:px-16 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Metadata Sidebar - Technical Annotations */}
          <aside className="lg:col-span-3 space-y-16">
            <div className="editorial-section">
              <span className="font-mono text-[9px] text-concrete uppercase tracking-[0.3em] block mb-6">TECH_STACK</span>
              <div className="flex flex-col gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs font-mono text-off-white uppercase border-b border-graphite/30 pb-2 flex justify-between group cursor-default">
                    {t} <span className="text-signal-orange opacity-0 group-hover:opacity-100">[+]</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="editorial-section">
              <span className="font-mono text-[9px] text-concrete uppercase tracking-[0.3em] block mb-4">TIMELINE</span>
              <span className="text-2xl font-display font-bold uppercase">{project.period}</span>
            </div>

            <div className="editorial-section">
              <span className="font-mono text-[9px] text-concrete uppercase tracking-[0.3em] block mb-4">STATUS</span>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 ${project.status === 'published' ? 'bg-signal-orange' : 'bg-concrete'}`} />
                <span className="font-mono text-xs uppercase">{project.status}</span>
              </div>
            </div>
          </aside>

          {/* Editorial Sections */}
          <div className="lg:col-span-8 lg:col-start-5 space-y-40">
            {project.overview && (
              <section ref={sectionRefs.overview as any} className="editorial-section">
                <div className="flex gap-8 mb-12">
                  <span className="font-display text-6xl text-graphite font-bold italic leading-none">01</span>
                  <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter">Overview</h2>
                </div>
                <p className="text-2xl font-body leading-[1.3] text-off-white/90 max-w-2xl">
                  {project.overview}
                </p>
              </section>
            )}

            {project.problem && (
              <section ref={sectionRefs.problem as any} className="editorial-section">
                <div className="flex gap-8 mb-12">
                  <span className="font-display text-6xl text-graphite font-bold italic leading-none">02</span>
                  <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter">The Conflict</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-graphite pt-12">
                  <p className="text-lg font-body leading-relaxed text-concrete">
                    {project.problem}
                  </p>
                  <div className="bg-graphite/10 p-8 border border-graphite/20">
                    <span className="font-mono text-[10px] text-signal-orange uppercase block mb-4">// CORE CHALLENGE</span>
                    <p className="text-sm font-mono text-off-white/80 uppercase leading-relaxed">
                      Transforming static data into dynamic editorial experiences.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {project.approach && (
              <section ref={sectionRefs.approach as any} className="editorial-section">
                <div className="flex gap-8 mb-12">
                  <span className="font-display text-6xl text-graphite font-bold italic leading-none">03</span>
                  <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter">Strategy</h2>
                </div>
                <p className="text-4xl md:text-5xl font-display uppercase tracking-tight text-off-white leading-[0.9]">
                  {project.approach}
                </p>
              </section>
            )}

            {project.architecture && (
              <section ref={sectionRefs.architecture as any} className="editorial-section">
                <div className="flex gap-8 mb-12">
                  <span className="font-display text-6xl text-graphite font-bold italic leading-none">04</span>
                  <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter">System</h2>
                </div>
                <div className="font-body text-xl leading-relaxed text-concrete space-y-6 max-w-3xl">
                  {project.architecture}
                </div>
              </section>
            )}

            {project.screenshots && project.screenshots.length > 0 && (
              <section ref={sectionRefs.screenshots as any} className="editorial-section pt-20">
                <span className="font-mono text-[9px] text-concrete uppercase tracking-[0.5em] block mb-12 text-center">GALLERY // ARCHIVE</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-graphite border border-graphite">
                  {project.screenshots.map((s, i) => (
                    <div key={i} className="bg-obsidian aspect-video relative group overflow-hidden">
                      <Image
                        src={s}
                        alt={`${project.title} screen ${i + 1}`}
                        fill
                        className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>

      {/* Result Section - Full Width Dramatic */}
      {project.results && (
        <section className="bg-graphite py-40 px-4 md:px-8 lg:px-16 overflow-hidden">
          <div className="max-w-[1800px] mx-auto text-center">
            <span className="font-mono text-[10px] text-signal-orange uppercase tracking-[1em] mb-12 block">OUTCOME</span>
            <h2 className="text-[15vw] font-display font-bold uppercase tracking-tighter leading-none mb-12 text-obsidian">
              SUCCESS
            </h2>
            <p className="text-3xl md:text-5xl font-display uppercase max-w-4xl mx-auto leading-tight text-off-white">
              {project.results}
            </p>
          </div>
        </section>
      )}

      {/* Footer - Archive metadata */}
      <footer className="py-20 px-4 md:px-8 lg:px-16 border-t border-graphite">
        <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-mono text-[9px] text-concrete uppercase space-y-1">
            <p>LAST MODIFIED // {new Date(project.date).toLocaleDateString()}</p>
            <p>ENTRY TYPE // CASE STUDY</p>
            <p>SYSTEM // AFTER_BUILD</p>
          </div>
          <Link
            href="/projects"
            className="group flex items-center gap-4 text-xs font-mono uppercase tracking-[0.3em] hover:text-signal-orange transition-colors"
          >
            NEXT_PROJECT <span className="group-hover:translate-x-2 transition-transform">→</span>
          </Link>
        </div>
      </footer>

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
      `}</style>
    </div>
  )
}