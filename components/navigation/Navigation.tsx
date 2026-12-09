'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'HOME', href: '/' },
  { label: 'PROJECTS', href: '/projects' },
  { label: 'TIMELINE', href: '/timeline' },
  { label: 'LABORATORY', href: '/laboratory' },
  { label: 'ABOUT', href: '/about' },
  { label: 'CONTACT', href: '/contact' },
]

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const path = pathname.toLowerCase()
    if (path.includes('/projects')) setActiveSection('projects')
    else if (path.includes('/timeline')) setActiveSection('timeline')
    else if (path.includes('/laboratory')) setActiveSection('laboratory')
    else if (path.includes('/about')) setActiveSection('about')
    else if (path.includes('/contact')) setActiveSection('contact')
    else setActiveSection('home')

    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll spy functionality on home page
  useEffect(() => {
    if (pathname !== '/') return

    const sections = document.querySelectorAll('section[id], section[data-section]')
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId =
              entry.target.getAttribute('data-section') || entry.target.getAttribute('id')
            if (sectionId) setActiveSection(sectionId)
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [pathname])

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const isActiveItem = (href: string): boolean => {
    if (href === '/') return activeSection === 'home'
    return activeSection === href.slice(1)
  }

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-obsidian/90 backdrop-blur-md border-b border-off-white/10'
          : 'bg-transparent'
      }`}
    >
      {/* Desktop Navigation - Edge Aligned */}
      <nav className="hidden md:block" aria-label="Main navigation">
        <div className="flex justify-between items-center px-4 md:px-8 lg:px-16 h-16">
          <Link
            href="/"
            className="font-display text-xl font-bold tracking-tight text-off-white hover:text-signal-orange transition-colors active:scale-97"
          >
            AFTER//BUILD
          </Link>

          <div className="flex items-center gap-8">
            {navItems.map((item) => {
              const active = isActiveItem(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative text-xs lg:text-sm font-mono uppercase tracking-wider transition-colors duration-200 py-1 active:scale-95 ${
                    active ? 'text-signal-orange' : 'text-off-white/60 hover:text-off-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-px bg-signal-orange"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden" aria-label="Mobile navigation">
        <div className="flex justify-between items-center px-4 h-16">
          <Link href="/" className="font-display text-lg font-bold text-off-white">
            AFTER//BUILD
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="w-10 h-10 flex items-center justify-center text-off-white border border-off-white/20 hover:border-signal-orange focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange active:scale-90 transition-transform"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
          >
            <span className="font-mono text-base" aria-hidden="true">
              {mobileOpen ? '×' : '☰'}
            </span>
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="px-4 pb-4 bg-obsidian/95 border-t border-off-white/10 overflow-hidden"
            >
              {navItems.map((item) => {
                const active = isActiveItem(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`block py-3 text-sm font-mono uppercase border-b border-off-white/10 last:border-b-0 transition-colors duration-200 active:text-signal-orange ${
                      active ? 'text-signal-orange' : 'text-off-white/80 hover:text-signal-orange'
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
