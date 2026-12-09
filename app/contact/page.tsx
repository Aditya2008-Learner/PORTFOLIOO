'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-obsidian text-off-white">
      <section className="py-32 px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight mb-12">
            <span className="text-off-white">CONTACT</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          {submitted ? (
            <div className="text-center py-24">
              <div className="text-8xl mb-8">📬</div>
              <h2 className="text-3xl font-display mb-6">Message Sent</h2>
              <p className="text-lg text-off-white/70 font-body">
                Thanks for reaching out. I'll get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-mono text-off-white/40 mb-2 block">NAME</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-obsidian border-2 border-off-white/10 rounded-none focus:border-signal-orange focus:outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-off-white/40 mb-2 block">EMAIL</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-obsidian border-2 border-off-white/10 rounded-none focus:border-signal-orange focus:outline-none"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-off-white/40 mb-2 block">MESSAGE</label>
                <textarea
                  name="message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 bg-obsidian border-2 border-off-white/10 rounded-none focus:border-signal-orange focus:outline-none resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 text-lg font-medium font-display uppercase tracking-wider text-obsidian bg-signal-orange rounded-none hover:bg-signal-orange/90"
              >
                SEND MESSAGE
              </button>
            </form>
          )}
        </motion.div>

        <div className="mt-24 pt-12 border-t border-off-white/10">
          <h2 className="text-2xl font-display uppercase tracking-wider mb-6">DIRECTIONS</h2>
          <div className="space-y-3 text-sm font-mono text-off-white/60">
            <div>
              <span className="text-signal-orange">EMAIL:</span>{' '}
              <a href="mailto:hello@example.com" className="text-off-white hover:text-signal-orange">
                hello@example.com
              </a>
            </div>
            <div>
              <span className="text-signal-orange">LOCATION:</span>{' '}
              <span className="text-off-white">Everywhere the code flows</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}