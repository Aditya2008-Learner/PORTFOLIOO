'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Aditya2008-Learner', handle: '@Aditya2008-Learner' },
  { name: 'LinkedIn', url: 'https://linkedin.com', handle: 'aditya' },
  { name: 'Twitter', url: 'https://twitter.com', handle: '@aditya_dev' },
]

export default function ContactPreview() {
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('contact@afterbuild.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" data-section="contact" className="py-24 px-4 md:px-8 lg:px-16 bg-obsidian/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wider mb-4">
            <span className="text-off-white">GET IN</span>{' '}
            <span className="text-signal-orange">TOUCH</span>
          </h2>
          <div className="mb-12 w-24 h-px bg-signal-orange" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl mx-auto"
        >
          {submitted ? (
            <div className="text-center py-16 border-2 border-signal-orange/40 p-8" role="status" aria-live="polite">
              <div className="text-5xl font-mono text-signal-orange mb-6" aria-hidden="true">✓</div>
              <h3 className="text-3xl font-display uppercase mb-4 text-off-white">
                Message Sent
              </h3>
              <p className="text-base text-off-white/70 font-body mb-8">
                Thanks for reaching out. I&apos;ll get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 text-xs font-mono uppercase border border-signal-orange text-signal-orange hover:bg-signal-orange hover:text-obsidian transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="contact-name" className="text-xs font-mono text-off-white/60 mb-2 block">
                  NAME
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-obsidian border-2 border-off-white/10 rounded-none focus:border-signal-orange focus:outline-none transition-colors duration-200 font-body"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="text-xs font-mono text-off-white/60 mb-2 block">
                  EMAIL
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-obsidian border-2 border-off-white/10 rounded-none focus:border-signal-orange focus:outline-none transition-colors duration-200 font-body"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs font-mono text-off-white/60 mb-2 block">
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 bg-obsidian border-2 border-off-white/10 rounded-none focus:border-signal-orange focus:outline-none transition-colors duration-200 font-body resize-none"
                  placeholder="What would you like to discuss?"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 text-base font-medium font-display uppercase tracking-wider text-obsidian bg-signal-orange rounded-none hover:bg-signal-orange/90 transition-colors duration-200"
              >
                SEND MESSAGE
              </button>
            </form>
          )}
        </motion.div>

        {/* Social Links & Direct Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 pt-12 border-t border-off-white/10"
        >
          <h3 className="text-2xl font-display uppercase tracking-wider mb-8 text-center">CONNECT</h3>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm font-mono text-off-white/60">
            <div className="text-center md:text-left">
              <div className="text-xs font-mono text-grey mb-1">EMAIL (CLICK TO COPY)</div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-lg font-display text-off-white hover:text-signal-orange transition-colors"
                >
                  contact@afterbuild.com
                </button>
                <span aria-live="polite" className="min-w-[60px] text-left">
                  <AnimatePresence>
                    {copied && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-xs font-mono text-signal-orange"
                      >
                        Copied!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </div>
            </div>

            <div className="hidden md:block w-px h-8 bg-off-white/10" />

            <div className="flex flex-wrap items-center justify-center gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  className="text-off-white/60 hover:text-signal-orange transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name} • {link.handle}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8 text-center sm:text-left text-sm font-mono text-off-white/40">
            <div>
              <div className="text-xs text-grey mb-1">LOCATION</div>
              <div className="text-off-white/70 font-body">Everywhere the code flows</div>
            </div>
            <div className="hidden sm:block w-px h-8 bg-off-white/10" />
            <div>
              <div className="text-xs text-grey mb-1">RESPONSE TIME</div>
              <div className="text-off-white/70 font-body">Within 24-48 hours</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
