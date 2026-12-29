'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ProjectMeta } from '@/lib/types'

export default function ProjectsPreview({ projects }: { projects: ProjectMeta[] }) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.project-item')
      
      items.forEach((item: any) => {
        const image = item.querySelector('.project-image-container')
        const content = item.querySelector('.project-content')
        const number = item.querySelector('.project-number')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        })

        tl.from(number, { opacity: 0, x: -20, duration: 0.8 })
          .from(image, { clipPath: 'inset(0 100% 0 0)', duration: 1.2, ease: 'expo.inOut' }, '-=0.6')
          .from(content, { opacity: 0, y: 30, duration: 0.8 }, '-=0.8')
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [projects])

  return (
    <section ref={sectionRef} id="projects" className="py-32 px-4 md:px-8 lg:px-16 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header */}
        <div className="flex items-baseline justify-between border-b-2 border-graphite pb-16 mb-24">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter leading-none">
            Selected <span className="text-signal-orange">Work</span>
          </h2>
          <span className="font-mono text-[10px] text-concrete hidden md:block">
            ARCHIVE // 001 — 00{projects.length}
          </span>
        </div>

        {/* Project Previews */}
        <div className="space-y-40">
          {projects.map((project, index) => (
            <div key={project.slug} className="project-item group">
              <Link href={`/projects/${project.slug}`} className="block relative">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Project Number - Left Aligned */}
                  <div className="lg:col-span-1">
                    <span className="project-number block font-display text-4xl text-graphite group-hover:text-signal-orange transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Project Content */}
                  <div className="project-content lg:col-span-4 order-2 lg:order-none flex flex-col justify-between h-full">
                    <div>
                      <div className="flex gap-2 mb-4">
                        {project.tech.slice(0, 2).map(t => (
                          <span 
                            key={t} 
                            className="text-[10px] font-mono text-concrete border border-graphite px-2 py-0.5 uppercase"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold uppercase mb-6 group-hover:text-signal-orange transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-off-white/70 text-sm font-body leading-relaxed mb-8 max-w-sm">
                        {project.description}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-4 text-xs font-mono text-bone group-hover:gap-6 transition-all mt-auto">
                      View Case Study <span className="text-signal-orange">→</span>
                    </div>
                  </div>

                {/* Project Image */}
                <div className="lg:col-span-7 project-image-container relative aspect-[16/10] overflow-hidden border border-graphite bg-graphite/20">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                      sizes="(max-width: 1024px) 100vw, 800px"
                    />
                  ) : (
                    <div className="w-full h-full p-8 flex flex-col justify-between bg-obsidian border-t-4 border-signal-orange">
                      <div className="font-mono text-[10px] text-concrete">0{index + 1} // SPEC</div>
                      <div className="font-display text-2xl font-bold uppercase">{project.title}</div>
                      <div className="flex flex-wrap gap-2 text-[9px] font-mono text-concrete uppercase">{project.tech.slice(0, 3).join(' / ')}</div>
                    </div>
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-transparent transition-colors duration-500" />
                  {/* Hover border */}
                  <div className="absolute inset-0 border border-transparent group-hover:border-signal-orange/30 transition-colors pointer-events-none" />
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* View All Link */}
      <div className="mt-32 pt-16 border-t border-graphite text-center">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-8 text-2xl md:text-4xl font-display font-bold uppercase hover:text-signal-orange transition-colors"
        >
          Explore Full Archive <span className="text-signal-orange group-hover:translate-x-4 transition-transform">→</span>
        </Link>
      </div>
    </div>
  </section>
)
}