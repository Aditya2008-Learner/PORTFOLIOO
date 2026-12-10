'use client'

import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-24 px-4 md:px-8 lg:px-16 border-t border-graphite bg-obsidian">
      <div className="max-w-7xl mx-auto flex flex-col justify-between h-full">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div>
            <div className="font-display font-bold text-2xl text-bone uppercase mb-4">
              After<span className="text-signal-orange">//</span>Build
            </div>
            <p className="font-mono text-xs text-concrete leading-relaxed">
              Industrial Editorial × Digital Brutalism. 
              The private engineering archive of Aditya.
            </p>
          </div>

          <div>
            <div className="font-mono text-[10px] text-concrete uppercase tracking-widest mb-4">Index</div>
            <div className="flex flex-col space-y-2">
              <Link href="/projects" className="font-mono text-xs text-bone hover:text-signal-orange transition-colors">Archive</Link>
              <Link href="/laboratory" className="font-mono text-xs text-bone hover:text-signal-orange transition-colors">Laboratory</Link>
              <Link href="/timeline" className="font-mono text-xs text-bone hover:text-signal-orange transition-colors">Timeline</Link>
              <Link href="/about" className="font-mono text-xs text-bone hover:text-signal-orange transition-colors">Profile</Link>
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] text-concrete uppercase tracking-widest mb-4">Network</div>
            <div className="flex flex-col space-y-2">
              <a href="https://github.com/Aditya2008-Learner" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-bone hover:text-signal-orange transition-colors">GitHub</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-bone hover:text-signal-orange transition-colors">LinkedIn</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-bone hover:text-signal-orange transition-colors">X / Twitter</a>
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] text-concrete uppercase tracking-widest mb-4">System Spec</div>
            <div className="font-mono text-[10px] text-concrete space-y-1">
              <div>HOST: VERCEL EDGE</div>
              <div>FRAMEWORK: NEXT.JS 16</div>
              <div>LOC: NEW DELHI, IN</div>
            </div>
          </div>
        </div>

        <div className="border-t border-graphite pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-mono text-[10px] text-concrete uppercase">
            © {currentYear} ADITYA. ALL SYSTEM RIGHTS RESERVED.
          </div>
          <div className="font-mono text-[10px] text-signal-orange uppercase tracking-widest">
            STABLE DEPLOYMENT
          </div>
        </div>

      </div>
    </footer>
  )
}
