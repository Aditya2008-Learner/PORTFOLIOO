'use client'

import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollTriggerProviderProps {
  children: React.ReactNode
}

export default function ScrollTriggerProvider({ children }: ScrollTriggerProviderProps) {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Mark ScrollTrigger as ready
    setIsReady(true)

    // Global ScrollTrigger settings
    gsap.globalTimeline.vars = {
      scrollTrigger: {
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play,inReversing,play,inReversing',
      }
    } as any

    return () => {
      // Cleanup on unmount
      if (gsap) {
        gsap.globalTimeline.kill()
      }
    }
  }, [])

  if (!isReady) {
    return null
  }

  return <>{children}</>
}