'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'ARCHIVE', href: '/projects' },
  { label: 'LAB', href: '/laboratory' },
  { label: 'HISTORY', href: '/timeline' },
  { label: 'PROFILE', href: '/about' },
  { label: 'CONTACT', href: '/contact' },
]

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const navRef = useRef<HTMLElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)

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
      setScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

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

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false)
        toggleButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [mobileOpen])

  const handleCloseMobile = () => {
    setMobileOpen(false)
    toggleButtonRef.current?.focus()
  }

  const isActiveItem = (href: string): boolean => {
    if (href === '/') return activeSection === 'home'
    return activeSection === href.slice(1) || pathname.startsWith(href)
  }

  const shouldReduceMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const mobileVariants = shouldReduceMotion 
    ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 1, y: 0 } }
    : { initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 } }

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled || mobileOpen
          ? 'bg-obsidian border-graphite py-4'
          : 'bg-transparent border-transparent py-8'
      }`}
    >
      <div className="max-w-[1800px] mx-auto flex justify-between items-center px-4 md:px-8 lg:px-16">
        <Link
          href="/"
          className="group flex items-center gap-4 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <div className="w-8 h-8 bg-signal-orange flex items-center justify-center font-display font-bold text-obsidian text-lg group-hover:invert transition-all duration-300">
            A
          </div>
          <span className="font-display text-xl font-bold tracking-tighter text-bone uppercase hidden sm:block">
            After<span className="text-signal-orange">//</span>Build
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-px bg-graphite/20 border border-graphite/20" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = isActiveItem(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-6 py-2 text-[10px] font-mono uppercase tracking-[0.2em] transition-all duration-200 border-r last:border-r-0 border-graphite/20 ${
                  active 
                    ? 'bg-signal-orange text-obsidian font-bold' 
                    : 'text-concrete hover:bg-graphite/10 hover:text-bone'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <button
          type="button"
          ref={toggleButtonRef}
          onClick={() => {
            setMobileOpen((prev) => !prev)
            if (!mobileOpen) {
              document.body.style.overflow = 'hidden'
            } else {
              document.body.style.overflow = ''
            }
          }}
          className="md:hidden w-12 h-12 flex items-center justify-center text-bone border border-graphite hover:border-signal-orange focus:outline-none focus:ring-2 focus:ring-signal-orange focus:ring-offset-2 transition-colors"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-0.5 w-full bg-current transition-transform ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`h-0.5 w-full bg-current transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-full bg-current transition-transform ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={mobileMenuRef}
            id="mobile-menu"
            initial={mobileVariants.initial}
            animate={mobileVariants.animate}
            exit={mobileVariants.exit}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-obsidian border-b border-graphite md:hidden overflow-hidden"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <nav className="flex flex-col">
              {navItems.map((item) => {
                const active = isActiveItem(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-8 py-6 text-xs font-mono uppercase tracking-[0.2em] border-b border-graphite last:border-b-0 ${
                      active ? 'bg-signal-orange text-obsidian font-bold' : 'text-concrete'
                    }`}
                    onClick={handleCloseMobile}
                    tabIndex={mobileOpen ? 0 : -1}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <Link
                href="/"
                className="px-8 py-6 text-xs font-mono uppercase tracking-[0.2em] text-concrete border-b border-graphite"
                onClick={handleCloseMobile}
                tabIndex={mobileOpen ? 0 : -1}
              >
                HOME
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}