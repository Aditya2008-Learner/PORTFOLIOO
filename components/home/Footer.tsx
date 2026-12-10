'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Aditya2008-Learner', handle: '@Aditya2008-Learner' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/aditya2008', handle: 'aditya2008' },
  { name: 'Twitter', url: 'https://twitter.com/aditya2008', handle: '@aditya2008' },
]

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const currentYear = new Date().getFullYear()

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
    <footer className="py-12 px-4 md:px-8 lg:px-16 border-t-2 border-off-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <motion.div
          className="text-sm font-mono text-off-white/60 text-center md:text-left"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span>•</span>
            <span>ADITYA // AFTER//BUILD</span>
            <span>•</span>
          </div>
          <div className="mt-1 text-grey">
            © {currentYear} ALL RIGHTS RESERVED
          </div>
        </motion.div>

        <nav className="flex items-center gap-6" aria-label="Footer navigation">
          <Link
            href="/projects"
            className="text-sm font-mono text-off-white/50 hover:text-signal-orange transition-colors duration-200"
          >
            PROJECTS
          </Link>
          <Link
            href="/about"
            className="text-sm font-mono text-off-white/50 hover:text-signal-orange transition-colors duration-200"
          >
            ABOUT
          </Link>
          <Link
            href="/contact"
            className="text-sm font-mono text-off-white/50 hover:text-signal-orange transition-colors duration-200"
          >
            CONTACT
          </Link>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto mt-6 pt-6 border-t border-off-white/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-off-white/50">
          <div className="flex items-center gap-2">
            <span>EMAIL:</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="text-signal-orange hover:underline"
            >
              contact@afterbuild.com
            </button>
            {copied && <span className="text-off-white">(Copied)</span>}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                className="text-off-white/50 hover:text-signal-orange transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name} • {link.handle}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
