'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Aditya2008-Learner', handle: '@Aditya2008-Learner' },
  { name: 'LinkedIn', url: 'https://linkedin.com', handle: 'aditya' },
  { name: 'X / Twitter', url: 'https://twitter.com', handle: '@aditya_dev' },
]

export default function ContactPreview() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-32 px-4 md:px-8 lg:px-16 border-t border-graphite bg-obsidian relative overflow-hidden">
      {/* Industrial background element */}
      <div className="absolute top-0 right-0 p-8 font-mono text-[10px] text-concrete/20 pointer-events-none select-none hidden lg:block">
        [ SYSTEM READY // WAITING FOR INPUT ]
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-5">
            <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-8">
              Transmission // Establish Connection
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-[0.9] mb-12">
              Get <br /> In <span className="text-signal-orange italic">Touch</span>.
            </h2>
            
            <p className="text-xl font-body text-concrete leading-tight mb-12">
              Interested in collaborating on experimental projects or inquiring about technical systems? 
              Start a transmission below.
            </p>

            <div className="space-y-8">
              {socialLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex justify-between items-center border-b border-graphite pb-4 hover:border-signal-orange transition-colors"
                >
                  <span className="font-mono text-[10px] text-concrete group-hover:text-signal-orange transition-colors uppercase tracking-widest">{link.name}</span>
                  <span className="font-mono text-sm text-bone group-hover:text-signal-orange transition-colors">{link.handle}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-graphite/5 border border-graphite p-8 md:p-12">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-16 h-16 bg-signal-orange flex items-center justify-center text-obsidian text-3xl font-bold mb-8">
                  ✓
                </div>
                <h3 className="text-3xl font-display font-bold uppercase mb-4 text-bone">Transmission Received</h3>
                <p className="font-mono text-xs text-concrete uppercase tracking-widest">Awaiting system response...</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-12 text-xs font-mono text-signal-orange hover:underline uppercase tracking-widest"
                >
                  Send another transmission
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="space-y-4">
                  <label htmlFor="name" className="font-mono text-[10px] text-concrete tracking-widest uppercase">01 // Identity</label>
                  <input 
                    id="name"
                    required
                    type="text" 
                    placeholder="Enter your name"
                    className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors"
                  />
                </div>

                <div className="space-y-4">
                  <label htmlFor="email" className="font-mono text-[10px] text-concrete tracking-widest uppercase">02 // Protocol Address</label>
                  <input 
                    id="email"
                    required
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors"
                  />
                </div>

                <div className="space-y-4">
                  <label htmlFor="message" className="font-mono text-[10px] text-concrete tracking-widest uppercase">03 // Data Payload</label>
                  <textarea 
                    id="message"
                    required
                    rows={4}
                    placeholder="What are we building?"
                    className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-6 bg-signal-orange text-obsidian font-display font-bold uppercase tracking-widest text-sm hover:invert transition-all active:scale-98"
                >
                  Initiate Transmission
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}