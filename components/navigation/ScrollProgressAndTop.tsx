'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ScrollProgressAndTop() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    let rafId: number | null = null

    const updateScrollProgress = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        const scrollHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight
        const scrolled = window.scrollY || document.documentElement.scrollTop
        const progress = scrollHeight > 0 ? Math.min(1, Math.max(0, scrolled / scrollHeight)) : 0
        setScrollProgress(progress)
        rafId = null
      })
    }

    updateScrollProgress()
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    window.addEventListener('resize', updateScrollProgress, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
      window.removeEventListener('resize', updateScrollProgress)
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [])

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <>
      {/* Global Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 w-full h-1 bg-signal-orange/15 z-[60] pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="scroll-progress-bar h-full bg-signal-orange origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {scrollProgress > 0.2 && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-12 h-12 bg-signal-orange text-obsidian border-2 border-obsidian font-mono text-base font-bold shadow-lg shadow-signal-orange/20 hover:bg-off-white transition-colors duration-200 z-40 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Back to top"
            title="Back to top"
          >
            ⏎+
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}