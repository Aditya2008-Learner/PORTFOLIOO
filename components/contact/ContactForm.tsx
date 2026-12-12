'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ContactFormState {
  name: string
  email: string
  subject: string
  message: string
}

interface FormResponse {
  success?: boolean
  message?: string
  error?: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  const MAX_LENGTHS = {
    name: 100,
    email: 254,
    subject: 200,
    message: 2000,
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const validateEmail = (email: string): boolean => {
    return emailRegex.test(email) && email.length <= MAX_LENGTHS.email
  }

  const validateField = (name: keyof ContactFormState, value: string): string => {
    if (!value.trim()) {
      return `${name} is required`
    }
    if (value.length > MAX_LENGTHS[name]) {
      return `${name} must be less than ${MAX_LENGTHS[name]} characters`
    }
    if (name === 'email' && !validateEmail(value)) {
      return 'Please enter a valid email address'
    }
    return ''
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    const trimmed = value.trim()
    setFormData(prev => ({ ...prev, [name]: trimmed }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    for (const key of Object.keys(formData) as (keyof ContactFormState)[]) {
      const err = validateField(key, formData[key])
      if (err) {
        setError(err)
        setStatus('error')
        setTimeout(() => setStatus('idle'), 3000)
        return
      }
    }

    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      })

      const data: FormResponse = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Submission failed')
      }

      setFormData({ name: '', email: '', subject: '', message: '' })
      setStatus('success')
    } catch (error) {
      console.error('Contact form error:', error)
      setError('Network error. Please check your connection and try again.')
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' })
    setError('')
    setStatus('idle')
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
            <div className="lg:col-span-7">
              <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-8">
                Transmission // Establish Contact
              </span>
              <h1 className="text-8xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-[0.85] mb-12">
                Message
              </h1>
              
              <p className="text-xl font-body text-concrete leading-tight mb-12 max-w-2xl">
                Send a transmission to begin the protocol. All fields are validated; 
                the form requires proper email format and maximum length constraints.
              </p>

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className="space-y-6"
                  >
                    <div className="w-16 h-16 bg-signal-orange flex items-center justify-center text-obsidian text-3xl font-bold">
                      ✓
                    </div>
                    <h3 className="text-3xl font-display font-bold uppercase mb-4 text-bone">
                      Transmission Received
                    </h3>
                    <p className="font-mono text-xs text-concrete" aria-live="polite">
                      {error || 'Message queued for delivery'}
                    </p>
                    <button
                      onClick={resetForm}
                      className="mt-8 text-xs font-mono text-signal-orange hover:underline uppercase tracking-widest"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : status === 'error' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className="text-center py-24"
                    role="alert"
                    aria-live="assertive"
                  >
                    <div className="text-6xl font-mono text-red-500 mb-6" aria-hidden="true">!</div>
                    <h2 className="text-3xl font-display mb-6">Transmission Failed</h2>
                    <p className="text-lg text-concrete font-body">
                      {error || 'Please check your connection and try again.'}
                    </p>
                    <button
                      onClick={resetForm}
                      className="mt-8 text-xs font-mono text-signal-orange hover:underline"
                    >
                      Retry transmission
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                    <div className="space-y-4">
                      <label htmlFor="contact-name" className="font-mono text-[10px] text-concrete tracking-widest uppercase">
                        01 // NAME
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        maxLength={MAX_LENGTHS.name}
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors"
                        placeholder="Your identifier"
                        disabled={status === 'submitting'}
                        aria-describedby="name-error"
                      />
                    </div>

                    <div className="space-y-4">
                      <label htmlFor="contact-email" className="font-mono text-[10px] text-concrete tracking-widest uppercase">
                        02 // PROTOCOL
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        maxLength={MAX_LENGTHS.email}
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors"
                        placeholder="your@protocol.domain"
                        disabled={status === 'submitting'}
                        aria-describedby="email-error"
                      />
                    </div>

                    <div className="space-y-4">
                      <label htmlFor="contact-subject" className="font-mono text-[10px] text-concrete tracking-widest uppercase">
                        03 // SUBJECT
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        required
                        maxLength={MAX_LENGTHS.subject}
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors"
                        placeholder="Transmission subject"
                        disabled={status === 'submitting'}
                        aria-describedby="subject-error"
                      />
                    </div>

                    <div className="space-y-4">
                      <label htmlFor="contact-message" className="font-mono text-[10px] text-concrete tracking-widest uppercase">
                        04 // PAYLOAD
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={6}
                        required
                        maxLength={MAX_LENGTHS.message}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-graphite py-4 font-body text-xl text-bone focus:outline-none focus:border-signal-orange placeholder:text-concrete/30 transition-colors resize-none"
                        placeholder="What are we transmitting?"
                        disabled={status === 'submitting'}
                        aria-describedby="message-error"
                      />
                      <span className="font-mono text-xs text-concrete/50">
                        {formData.message.length}/{MAX_LENGTHS.message}
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={
                        status === 'submitting' || 
                        !formData.name || 
                        !formData.email || 
                        !formData.subject || 
                        !formData.message
                      }
                      className="w-full py-6 bg-signal-orange text-obsidian font-display font-bold uppercase tracking-widest text-sm hover:invert transition-all active:scale-98"
                    >
                      {status === 'submitting' ? 'TRANSMITTING...' : 'Initiate Transmission'}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-5">
              <div className="mt-24 pt-12 border-t border-graphite">
                <h2 className="text-2xl font-display uppercase tracking-wider mb-6">TRANSMISSION</h2>
                <div className="space-y-3 text-sm font-mono text-concrete">
                  <div>
                    <span className="text-signal-orange">ENDPOINT:</span> Formspree
                  </div>
                  <div>
                    <span className="text-signal-orange">PROTOCOL:</span> HTTPS API
                  </div>
                  <div>
                    <span className="text-signal-orange">STATUS:</span> {' '}
                    {process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ? 'CONFIGURED' : 'UNAVAILABLE'}
                  </div>
                  <div className="mt-8 pt-8 border-t border-graphite">
                    <span className="text-xs text-signal-orange">NOTES</span>
                    <ul className="mt-2 space-y-2 text-xs text-concrete">
                      <li>Message will be delivered to configured endpoint</li>
                      <li>Set NEXT_PUBLIC_FORMSPREE_ENDPOINT in environment</li>
                      <li>Form will show error if provider unavailable</li>
                    </ul>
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