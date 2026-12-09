'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollTriggerProviderProps {
  children: React.ReactNode
}

export default function ScrollTriggerProvider({ children }: ScrollTriggerProviderProps) {
  const pathname = usePathname()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    ScrollTrigger.defaults({
      markers: false,
    })

    if (prefersReducedMotion) {
      gsap.globalTimeline.timeScale(100)
    } else {
      gsap.globalTimeline.timeScale(1)
    }

    const timer = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      cancelAnimationFrame(timer)
    }
  }, [pathname])

  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return <>{children}</>
}
