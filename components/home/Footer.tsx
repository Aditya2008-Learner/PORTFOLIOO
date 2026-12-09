'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com', handle: '@aditya' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in', handle: 'aditya' },
  { name: 'Twitter', url: 'https://twitter.com', handle: '@aditya_dev' },
]

export default function Footer() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = document.documentElement.scrollTop
      const progress = scrollHeight > 0 ? scrolled / scrollHeight : 0
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', updateScrollProgress)
    return () => window.removeEventListener('scroll', updateScrollProgress)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@example.com')
    } catch (err) {
      console.error('Failed to copy email')
    }
  }

  return (
    <footer className="py-12 px-4 md:px-8 lg:px-16 border-t-2 border-off-white/10">
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-signal-orange/20 z-50">
        <motion.div
          className="h-full bg-signal-orange"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {scrollProgress > 0.3 && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-signal-orange text-obsidian rounded-full flex items-center justify-center font-mono text-sm shadow-lg shadow-signal-orange/20 hover:scale-110 transition-transform duration-300 z-40"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1 }}
            aria-label="Back to top"
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Copyright */}
        <motion.div
          className="text-sm font-mono text-off-white/60"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2">
            <span>•</span>
            <span>ADITYA</span>
            <span>•</span>
          </div>
          <div className="mt-1">
            © {currentYear} ALL RIGHTS Reserved
          </div>
        </motion.div>

        {/* Footer Navigation */}
        <motion.div
          className="flex items-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <a
            href="https://github.com"
            className="text-sm font-mono text-off-white/40 hover:text-signal-orange transition-colors duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
          <a
            href="/about"
            className="text-sm font-mono text-off-white/40 hover:text-signal-orange transition-colors duration-300"
          >
            ABOUT
          </a>
          <a
            href="/contact"
            className="text-sm font-mono text-off-white/40 hover:text-signal-orange transition-colors duration-300"
          >
            CONTACT
          </a>
        </motion.div>
      </div>

      {/* Social Links Section */}
      <motion.div
        className="mt-4 pt-4 border-t border-off-white/10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm font-mono text-off-white/40">
          <div className="flex items-center gap-2">
            <span>•</span>
            <span>EMAIL:</span>
            <button
              onClick={handleCopyEmail}
              className="text-signal-orange hover:underline"
            >
              hello@example.com
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                className="text-off-white/40 hover:text-signal-orange transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name} • {link.handle}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </footer>
  )
}