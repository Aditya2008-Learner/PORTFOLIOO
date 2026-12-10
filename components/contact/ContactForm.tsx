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
    <section className="min-h-screen bg-obsidian text-bone">
      <div className="py-32 px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Form Column */}
            <div className="lg:col-span-7">
              <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-8">
                Transmission // Establish Connection
              </span>
              <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-[0.85] mb-12">
                Get <br />
                <span className="text-signal-orange italic">In Touch</span>.
              </h1>
              
              <p className="text-xl font-body text-concrete leading-tight mb-12 max-w-2xl">
                Interested in collaborating on experimental projects or inquiring about technical systems? 
                Start a transmission below.
              </p>

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className="space-y-8"
                  >
                    <div className="w-16 h-16 bg-signal-orange flex items-center justify-center text-obsidian text-3xl font-bold">
                      ✓
                    </div>
                    <h3 className="text-3xl font-display font-bold uppercase mb-4 text-bone">Transmission Received</h3>
                    <p className="font-mono text-xs text-concrete uppercase tracking-widest">
                      Awaiting system response...
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-8 text-xs font-mono text-signal-orange hover:underline uppercase tracking-widest"
                    >
                      Send another transmission
                    </button>
                  </motion.div>
                ) : status === 'error' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className="text-center py-24"
                  >
                    <div className="text-6xl font-mono text-red-500 mb-6" aria-hidden="true">✗</div>
                    <h2 className="text-3xl font-display mb-6">Transmission Failed</h2>
                    <p className="text-lg text-concrete font-body">
                      Please check your connection and try again.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-12">
                    <div className="space-y-4">
                      <label htmlFor="contact-name" className="font-mono text-[10px] text-concrete tracking-widest uppercase">
                        01 // Identity
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors"
                        placeholder="Your name"
                        disabled={status === 'submitting'}
                      />
                    </div>

                    <div className="space-y-4">
                      <label htmlFor="contact-email" className="font-mono text-[10px] text-concrete tracking-widest uppercase">
                        02 // Protocol Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors"
                        placeholder="your@protocol.domain"
                        disabled={status === 'submitting'}
                      />
                    </div>

                    <div className="space-y-4">
                      <label htmlFor="contact-subject" className="font-mono text-[10px] text-concrete tracking-widest uppercase">
                        03 // Data Payload
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors"
                        placeholder="Transmission subject"
                        disabled={status === 'submitting'}
                      />
                    </div>

                    <div className="space-y-4">
                      <label htmlFor="contact-message" className="font-mono text-[10px] text-concrete tracking-widest uppercase">
                        04 // Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={6}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors resize-none"
                        placeholder="What are we building?"
                        disabled={status === 'submitting'}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting' || !formData.name || !formData.email || !formData.subject || !formData.message}
                      className="w-full py-6 bg-signal-orange text-obsidian font-display font-bold uppercase tracking-widest text-sm hover:invert transition-all active:scale-98"
                    >
                      {status === 'submitting' ? 'TRANSMITTING...' : 'Initiate Transmission'}
                    </button>
                  </form>
                )}{' '}
              </AnimatePresence>
            </div>

            {/* Connect Sidebar */}
            <div className="lg:col-span-5">
              <div className="mt-24 pt-12 border-t border-graphite">
                <h2 className="text-2xl font-display uppercase tracking-wider mb-6">PROTOCOL</h2>
                <div className="space-y-3 text-sm font-mono text-concrete">
                  <div>
                    <span className="text-signal-orange">EMAIL:</span> hello@aditya.portfolio
                  </div>
                  <div>
                    <span className="text-signal-orange">LOCATION:</span> Remote • ∞
                  </div>
                  <div className="mt-8 pt-8 border-t border-graphite">
                    <span className="text-xs text-signal-orange">SYSTEM STATUS</span>
                    <div className="mt-2 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-concrete">Backend</span>
                        <span className="text-xs font-mono px-2 py-0.5 bg-signal-orange/10 text-signal-orange">ONLINE</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-concrete">Database</span>
                        <span className="text-xs font-mono px-2 py-0.5 bg-signal-orange/10 text-signal-orange">SYNCED</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-concrete">CDN</span>
                        <span className="text-xs font-mono px-2 py-0.5 bg-signal-orange/10 text-signal-orange">ACTIVE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}