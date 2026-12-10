'use client'

import { Suspense } from 'react'
import { motion } from 'framer-motion'
import { timelineEvents, learningFocus, creativeProcess } from '@/lib/timeline'

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'text-signal-orange border-signal-orange/30'
    case 'mastering':
      return 'text-bone border-bone/30'
    case 'exploring':
      return 'text-concrete border-concrete/30'
    default:
      return 'text-concrete border-concrete/30'
  }
}

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'active':
      return 'ACTIVE'
    case 'mastering':
      return 'MASTERING'
    case 'exploring':
      return 'EXPLORING'
    default:
      return status.toUpperCase()
  }
}

function AboutContent() {
  return (
    <section className="min-h-screen pt-32 pb-24 px-4 md:px-8 lg:px-16 bg-obsidian text-bone">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-8">
                Profile // Independent Developer
              </span>
              <h1 className="text-8xl md:text-10xl font-display font-bold uppercase tracking-tighter leading-[0.85] mb-12">
                Digital <br />
                <span className="text-signal-orange italic">Craftsman</span>
              </h1>
              
              <div className="space-y-8 text-xl md:text-2xl font-body text-concrete leading-tight">
                <p>
                  I am Aditya. I build digital experiences that are experimental, intentional, and never generic.
                </p>
                <p className="text-bone">
                  My work explores the intersection of brutalist design, kinetic motion, and industrial aesthetics.
                  Every experience is a study in craft, documented through an evolving digital archive.
                </p>
                <p>
                  Currently focused on pushing the boundaries of what web can do with kinetic typography,
                  ambient motion systems, and brutalist interfaces that feel alive.
                </p>
              </div>

              {/* Development Journey Section */}
              <div className="mt-16 border-t-2 border-graphite pt-8">
                <h2 className="text-2xl font-display uppercase tracking-wider mb-8">DEVELOPMENT JOURNEY</h2>
                <div className="space-y-6">
                  {timelineEvents.map((event, index) => (
                    <motion.div
                      key={event.year + index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="border-l-2 border-graphite pl-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="font-mono text-sm text-signal-orange font-bold mt-1">
                          [{event.year}]
                        </span>
                        <div>
                          <h3 className="text-xl font-display uppercase text-bone mb-2">{event.title}</h3>
                          <p className="text-concrete font-body mb-2">{event.description}</p>
                          {event.focus && (
                            <div className="flex flex-wrap gap-2">
                              {event.focus.map((skill) => (
                                <span key={skill} className="text-[10px] font-mono px-2 py-0.5 bg-signal-orange/10 text-signal-orange">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Learning Focus Section */}
              <div className="mt-16 border-t-2 border-graphite pt-8">
                <h2 className="text-2xl font-display uppercase tracking-wider mb-8">LEARNING FOCUS</h2>
                <div className="space-y-3">
                  {learningFocus.map((focus, index) => (
                    <motion.div
                      key={focus.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                      className="border border-graphite/30 p-3"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-sm font-display font-bold text-bone">{focus.title}</h3>
                        <span className={getStatusColor(focus.status)}>
                          <span className="text-[10px] font-mono">{getStatusLabel(focus.status)}</span>
                        </span>
                      </div>
                      <p className="text-xs text-concrete font-body mb-2">{focus.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {focus.skills.map((skill) => (
                          <span key={skill} className="text-[8px] font-mono px-1 py-0.5 bg-graphite/20 text-concrete">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Technology Section */}
              <div className="mt-16 border-t-2 border-graphite pt-8">
                <h2 className="text-2xl font-display uppercase tracking-wider mb-8">TECHNOLOGY</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'React', 'Node.js'].map((tech) => (
                    <div key={tech} className="text-sm font-mono text-signal-orange">
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              {/* Creative Process */}
              <div className="mt-16 border-t-2 border-graphite pt-8">
                <h2 className="text-2xl font-display uppercase tracking-wider mb-8">CREATIVE PROCESS</h2>
                <div className="space-y-4 text-sm font-body text-concrete">
                  <div>
                    <div className="font-mono text-[10px] text-signal-orange mb-2">Philosophy:</div>
                    <p className="text-sm">{creativeProcess.philosophy}</p>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-signal-orange mb-2">Approach:</div>
                    <ul className="space-y-1">
                      {creativeProcess.approach.map((step, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-signal-orange mr-2">→</span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-signal-orange mb-2">Inspiration:</div>
                    <ul className="space-y-1">
                      {creativeProcess.inspiration.map((item, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-concrete mr-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* System Spec Column */}
          <div className="lg:col-span-5 border-l-2 border-graphite pl-8 lg:pl-16">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-12">
                <h2 className="text-xs font-mono text-signal-orange tracking-widest uppercase mb-4">
                  System // Status
                </h2>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-[10px] font-mono text-concrete mb-1">STATUS</div>
                    <div className="text-sm font-mono text-bone font-bold tracking-widest">ACTIVE</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-concrete mb-1">REGION</div>
                    <div className="text-sm font-mono text-bone font-bold tracking-widest">GLOBAL</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-concrete mb-1">FOCUS</div>
                    <div className="text-sm font-mono text-bone font-bold tracking-widest">WEB(UI)</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-concrete mb-1">EDITION</div>
                    <div className="text-sm font-mono text-bone font-bold tracking-widest">2025.01</div>
                  </div>
                </div>
              </div>

              {/* Stack Section */}
              <div>
                <h2 className="text-xs font-mono text-signal-orange tracking-widest uppercase mb-4">
                  Stack
                </h2>
                <div className="space-y-px bg-graphite border-2 border-graphite">
                  <div className="bg-obsidian px-6 py-3 flex justify-between items-center group hover:bg-graphite/10 transition-colors">
                    <span className="font-mono text-sm text-bone group-hover:text-signal-orange transition-colors">Next.js</span>
                    <span className="font-mono text-[9px] text-concrete">Frontend</span>
                  </div>
                  <div className="bg-obsidian px-6 py-3 flex justify-between items-center group hover:bg-graphite/10 transition-colors">
                    <span className="font-mono text-sm text-bone group-hover:text-signal-orange transition-colors">React</span>
                    <span className="font-mono text-[9px] text-concrete">Frontend</span>
                  </div>
                  <div className="bg-obsidian px-6 py-3 flex justify-between items-center group hover:bg-graphite/10 transition-colors">
                    <span className="font-mono text-sm text-bone group-hover:text-signal-orange transition-colors">TypeScript</span>
                    <span className="font-mono text-[9px] text-concrete">Frontend</span>
                  </div>
                  <div className="bg-obsidian px-6 py-3 flex justify-between items-center group hover:bg-graphite/10 transition-colors">
                    <span className="font-mono text-sm text-bone group-hover:text-signal-orange transition-colors">Tailwind CSS</span>
                    <span className="font-mono text-[9px] text-concrete">Frontend</span>
                  </div>
                  <div className="bg-obsidian px-6 py-3 flex justify-between items-center group hover:bg-graphite/10 transition-colors">
                    <span className="font-mono text-sm text-bone group-hover:text-signal-orange transition-colors">GSAP</span>
                    <span className="font-mono text-[9px] text-concrete">Motion</span>
                  </div>
                  <div className="bg-obsidian px-6 py-3 flex justify-between items-center group hover:bg-graphite/10 transition-colors">
                    <span className="font-mono text-sm text-bone group-hover:text-signal-orange transition-colors">Framer Motion</span>
                    <span className="font-mono text-[9px] text-concrete">Motion</span>
                  </div>
                  <div className="bg-obsidian px-6 py-3 flex justify-between items-center group hover:bg-graphite/10 transition-colors">
                    <span className="font-mono text-sm text-bone group-hover:text-signal-orange transition-colors">Node.js</span>
                    <span className="font-mono text-[9px] text-concrete">Backend</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <Suspense fallback={null}>
      <AboutContent />
    </Suspense>
  )
}