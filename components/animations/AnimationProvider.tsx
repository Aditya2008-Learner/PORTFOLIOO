'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function AnimationProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    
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
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [pathname])

  return <>{children}</>
}
