'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ContactFormState {
  name: string
  email: string
  subject: string
  message: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message')
      }

      // Reset form on success
      setFormData({ name: '', email: '', subject: '', message: '' })
      setStatus('success')
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('error')
      // Reset status back to idle after showing error
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <section className="py-32 px-4 md:px-8 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto"
      >
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight mb-12">
          <span className="text-off-white">CONTACT</span>
        </h1>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="text-center py-24"
            >
              <div className="text-6xl font-mono text-signal-orange mb-6" aria-hidden="true">✓</div>
              <h2 className="text-3xl font-display mb-6">Message Sent</h2>
              <p className="text-lg text-off-white/70 font-body">
                Thanks for reaching out. I&apos;ll get back to you shortly.
              </p>
            </motion.div>
          ) : status === 'error' ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="text-center py-24"
            >
              <div className="text-6xl font-mono text-red-500 mb-6" aria-hidden="true">✗</div>
              <h2 className="text-3xl font-display mb-6">Something went wrong</h2>
              <p className="text-lg text-off-white/70 font-body">
                Failed to send your message. Please try again.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-mono text-off-white/60 mb-2 block">NAME</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-obsidian border-2 border-off-white/10 rounded-none focus:border-signal-orange focus:outline-none"
                    placeholder="Your name"
                    disabled={status === 'submitting'}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs font-mono text-off-white/60 mb-2 block">EMAIL</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-obsidian border-2 border-off-white/10 rounded-none focus:border-signal-orange focus:outline-none"
                    placeholder="your@email.com"
                    disabled={status === 'submitting'}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="text-xs font-mono text-off-white/60 mb-2 block">SUBJECT</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-obsidian border-2 border-off-white/10 rounded-none focus:border-signal-orange focus:outline-none"
                  placeholder="Subject"
                  disabled={status === 'submitting'}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs font-mono text-off-white/60 mb-2 block">MESSAGE</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-obsidian border-2 border-off-white/10 rounded-none focus:border-signal-orange focus:outline-none resize-none"
                  placeholder="Your message..."
                  disabled={status === 'submitting'}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting' || !formData.name || !formData.email || !formData.subject || !formData.message}
                className="w-full py-4 text-lg font-medium font-display uppercase tracking-wider text-obsidian bg-signal-orange rounded-none hover:bg-signal-orange/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                {status === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
              </button>
            </form>
          )}
        </AnimatePresence>

        <div className="mt-24 pt-12 border-t border-off-white/10">
          <h2 className="text-2xl font-display uppercase tracking-wider mb-6">CONNECT</h2>
          <div className="space-y-3 text-sm font-mono text-off-white/60">
            <div>
              <span className="text-signal-orange">EMAIL:</span>{' '}
              <a href="mailto:hello@aditya.portfolio" className="text-off-white hover:text-signal-orange">
                hello@aditya.portfolio
              </a>
            </div>
            <div>
              <span className="text-signal-orange">LOCATION:</span>{' '}
              <span className="text-off-white">Remote • ∞</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}