import Link from 'next/link'

export const metadata = {
  title: 'Profile',
  description: 'About Aditya',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-obsidian text-bone pt-32">
      <section className="py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-8">
            Profile // Independent Developer
          </span>
          <h1 className="text-8xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-none mb-16">
            A<div className="inline-block w-1 h-8 bg-signal-orange align-middle mx-1" />
            <span className="text-signal-orange">ditya</span>
          </h1>
          
          <div className="h-px bg-graphite w-full mb-16" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32">
            <div className="lg:col-span-8 space-y-8">
              <p className="text-3xl md:text-4xl font-display text-bone leading-tight">
                Independent developer building experimental interfaces in New Delhi.
              </p>
              
              <p className="text-lg text-concrete font-body leading-relaxed">
                Work focuses on motion, interaction design, and performance-constrained visual systems. 
                Projects are self-initiated explorations rather than client work.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-display uppercase tracking-wider mb-3 text-signal-orange">
                    Current Learning
                  </h3>
                  <p className="text-concrete font-body">
                    Exploring performant animation techniques, CSS architecture, and the boundary between 
                    static and dynamic interfaces.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-display uppercase tracking-wider mb-3 text-signal-orange">
                    Development Focus
                  </h3>
                  <ul className="space-y-2 text-concrete font-body">
                    <li>• Real-time visual systems without external dependencies</li>
                    <li>• Accessible motion that respects user preferences</li>
                    <li>• Code-as-design philosophy</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 border-l border-graphite pl-8 space-y-8">
              <div>
                <span className="font-mono text-[10px] text-concrete uppercase block mb-2">Location</span>
                <span className="text-bone font-mono text-sm">New Delhi, INDIA</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-concrete uppercase block mb-2">Primary Stack</span>
                <span className="text-bone font-mono text-sm">NEXT.JS / REACT / TS</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-concrete uppercase block mb-2">Focus Areas</span>
                <span className="text-bone font-mono text-sm">PERFORMANCE & MOTION</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-concrete uppercase block mb-2">Code</span>
                <a 
                  href="https://github.com/Aditya2008-Learner" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-bone font-mono text-sm hover:text-signal-orange transition-colors"
                >
                  github.com/Aditya2008-Learner
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-graphite pt-24">
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-16">
              Selected Work
            </h2>
            
            <div className="space-y-12">
              <div className="border border-graphite p-8">
                <div className="font-mono text-[10px] text-signal-orange uppercase tracking-widest mb-4">
                  PROJECT // PORTFOLIOO
                </div>
                <h3 className="text-2xl font-display uppercase tracking-tight mb-4">
                  Personal portfolio system
                </h3>
                <p className="text-concrete font-body mb-4 max-w-2xl">
                  Experimental portfolio built as a laboratory for interactive exploration. 
                  Features self-contained browser experiments and editorial documentation.
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-2 py-1 bg-signal-orange/10 text-signal-orange">NEXT.JS</span>
                  <span className="px-2 py-1 bg-signal-orange/10 text-signal-orange">TAILWIND</span>
                  <span className="px-2 py-1 bg-signal-orange/10 text-signal-orange">FRAMER-MOTION</span>
                </div>
              </div>
            </div>

            <div className="mt-24 text-center">
              <Link
                href="/contact"
                className="inline-block px-12 py-6 bg-signal-orange text-obsidian font-display font-bold uppercase tracking-widest hover:invert transition-all"
              >
                Establish Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}