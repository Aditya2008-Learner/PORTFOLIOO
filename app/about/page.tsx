import { Suspense } from 'react'

export const metadata = {
  title: 'About',
  description: 'Learn more about Aditya',
}

function AboutContent() {
  return (
    <section className="py-32 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight mb-12">
          <span className="text-off-white">ABOUT</span>
        </h1>

        <div className="max-w-3xl mb-24">
          <p className="text-lg text-off-white/80 font-body leading-relaxed mb-8">
            I build digital experiences that blur the line between design and code. My work is
            experimental, intentional, and never generic.
          </p>

          <p className="text-base text-off-white/70 font-body leading-relaxed mb-8">
            I specialize in creating brutalist interfaces that challenge conventional design
            patterns. Every pixel is placed with purpose, every interaction is crafted to feel
            responsive and alive. I work with modern web technologies to build performant,
            accessible experiences that push boundaries.
          </p>

          <p className="text-base text-off-white/70 font-body leading-relaxed">
            Currently, I'm exploring the intersection of kinetic typography, ambient motion,
            and brutalist aesthetics. The goal is to create digital spaces that feel both
            experimental and intentional—never accidental or generic.
          </p>
        </div>

        <div className="border-t border-off-white/10 pt-12">
          <h2 className="text-3xl font-display uppercase tracking-wider mb-8">
            Technology
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'React', 'Node.js'].map((tech) => (
              <div key={tech} className="text-sm font-mono text-signal-orange">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return <Suspense>{<AboutContent />}</Suspense>
}