'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ProjectMeta } from '@/lib/types'

export default function ProjectsPreview({ projects }: { projects: ProjectMeta[] }) {
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !galleryRef.current) return

    const cards = Array.from(galleryRef.current.querySelectorAll<HTMLElement>('.project-card'))
    const cleanups: Array<() => void> = []

    cards.forEach((card) => {
      const thumb = card.querySelector<HTMLElement>('.project-thumb')
      const arrow = card.querySelector<HTMLElement>('.project-arrow')

      const onEnter = () => {
        gsap.to(card, { y: -6, duration: 0.25, ease: 'power2.out' })
        if (thumb) gsap.to(thumb, { scale: 1.04, duration: 0.35, ease: 'power2.out' })
        if (arrow) gsap.to(arrow, { x: 6, duration: 0.25, ease: 'power2.out' })
      }

      const onLeave = () => {
        gsap.to(card, { y: 0, duration: 0.25, ease: 'power2.out' })
        if (thumb) gsap.to(thumb, { scale: 1, duration: 0.35, ease: 'power2.out' })
        if (arrow) gsap.to(arrow, { x: 0, duration: 0.25, ease: 'power2.out' })
      }

      card.addEventListener('mouseenter', onEnter)
      card.addEventListener('mouseleave', onLeave)
      cleanups.push(() => {
        card.removeEventListener('mouseenter', onEnter)
        card.removeEventListener('mouseleave', onLeave)
      })
    })

    return () => {
      cleanups.forEach((fn) => fn())
    }
  }, [projects])

  const scrollGallery = (direction: -1 | 1) => {
    if (!galleryRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const target = galleryRef.current.scrollLeft + direction * 380

    if (prefersReducedMotion) {
      galleryRef.current.scrollLeft = target
      return
    }

    gsap.to(galleryRef.current, {
      scrollLeft: target,
      duration: 0.6,
      ease: 'power3.out',
    })
  }

  return (
    <section id="projects" data-section="projects" className="py-24 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wider mb-4">
              Selected <span className="text-signal-orange">projects</span>
            </h2>
            <div className="w-24 h-px bg-signal-orange" />
          </div>

          {projects.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollGallery(-1)}
                className="scroll-btn w-10 h-10 border border-off-white/20 text-off-white font-mono hover:border-signal-orange hover:text-signal-orange"
                aria-label="Scroll projects left"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollGallery(1)}
                className="scroll-btn w-10 h-10 border border-off-white/20 text-off-white font-mono hover:border-signal-orange hover:text-signal-orange"
                aria-label="Scroll projects right"
              >
                →
              </button>
            </div>
          )}
        </div>

        {projects.length === 0 ? (
          <p className="font-mono text-off-white/50">Published projects will appear here.</p>
        ) : (
          <div
            ref={galleryRef}
            className="flex gap-6 overflow-x-auto pb-6 hide-scrollbar scroll-snap-container touch-scroll"
            tabIndex={0}
            role="region"
            aria-label="Selected projects gallery"
          >
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex-shrink-0 w-[85vw] sm:w-80 md:w-96 scroll-snap-item"
              >
                <article className="project-card relative border-2 border-off-white/10 bg-obsidian p-6 h-full hover:border-signal-orange transition-colors rounded-none">
                  {/* Project Image or Placeholder */}
                  <div className="relative aspect-video mb-4 overflow-hidden bg-off-white/5">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="project-thumb object-cover"
                        sizes="(max-width: 768px) 85vw, 384px"
                      />
                    ) : (
                      <div className="project-thumb w-full h-full flex items-center justify-center font-mono text-4xl text-signal-orange">
                        {project.title.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-xs font-mono text-grey">{project.period}</p>
                    <span className="project-arrow font-mono text-sm text-signal-orange" aria-hidden="true">
                      →
                    </span>
                  </div>

                  <h3 className="text-xl font-display uppercase mb-2 group-hover:text-signal-orange transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-off-white/60 mb-4 font-body line-clamp-2">
                    {project.description}
                  </p>

                  {project.tech.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2 py-1 bg-signal-orange/10 text-signal-orange"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Link
            href="/projects"
            className="inline-block px-8 py-4 text-sm font-display uppercase border-2 border-signal-orange text-signal-orange hover:bg-signal-orange hover:text-obsidian transition-colors"
          >
            View all projects
          </Link>
        </div>
      </div>
    </section>
  )
}