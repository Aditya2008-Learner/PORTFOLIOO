'use client'

import Link from 'next/link'

export default function ContactPreview() {
  return (
    <section id="contact" className="py-32 px-4 md:px-8 lg:px-16 border-t border-graphite bg-obsidian relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 font-mono text-[10px] text-concrete/20 pointer-events-none select-none hidden lg:block">
        [ SYSTEM READY // WELCOME ]
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-5">
            <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-8">
              Transmission // Establish Connection
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-[0.9] mb-12">
              Initiate <br /> <span className="text-signal-orange italic">Protocol</span>.
            </h2>
            
            <p className="text-xl font-body text-concrete leading-tight mb-12">
              Ready to collaborate on experimental systems? 
              Initiate a direct transmission.
            </p>

            <div className="space-y-8">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-8 text-2xl md:text-4xl font-display font-bold uppercase hover:text-signal-orange transition-colors"
              >
                Establish Connection →
              </Link>
              
              <div className="border-t border-graphite pt-8">
                <div className="font-mono text-[10px] text-concrete uppercase tracking-widest mb-4">Network</div>
                <a 
                  href="https://github.com/Aditya2008-Learner" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-bone hover:text-signal-orange transition-colors"
                >
                  GitHub: @Aditya2008-Learner
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-graphite/5 border border-graphite p-8 md:p-12">
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-signal-orange flex items-center justify-center text-obsidian text-3xl font-bold mb-8">
                →
              </div>
              <h3 className="text-3xl font-display font-bold uppercase mb-4 text-bone">Protocol Terminal</h3>
              <p className="font-mono text-xs text-concrete uppercase tracking-widest mb-8">Direct navigation to secure communication channel</p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 text-xs font-mono text-bone hover:text-signal-orange transition-colors"
              >
                ACCESS CONTACT INTERFACE <span className="text-signal-orange group-hover:translate-x-2 transition-transform">→</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}