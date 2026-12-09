'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Parallax background animation on scroll
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          y: -120,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // Kinetic typography entrance + scroll letter-spacing expansion
      if (nameRef.current) {
        const letters = Array.from(nameRef.current.querySelectorAll('.hero-letter'))

        gsap.from(letters, {
          y: 48,
          opacity: 0,
          rotateX: -35,
          stagger: 0.05,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })

        gsap.to(nameRef.current, {
          letterSpacing: '0.12em',
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }

      // Ambient blob animations
      gsap.to('.hero-blob-1', {
        y: -25,
        x: 20,
        scale: 1.08,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        duration: 5,
      })

      gsap.to('.hero-blob-2', {
        y: 25,
        x: -20,
        scale: 0.94,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        duration: 6,
        delay: 1,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const name = 'ADITYA'

  return (
    <section
      ref={heroRef}
      id="home"
      data-section="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Parallax Background */}
      <div ref={bgRef} className="absolute inset-0 pointer-events-none will-change-transform">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-obsidian/30 via-obsidian/10 to-transparent" />
        <div className="hero-blob-1 absolute -top-1/3 -right-1/4 w-96 h-96 bg-signal-orange/20 rounded-full filter blur-3xl" />
        <div className="hero-blob-2 absolute -bottom-1/3 -left-1/4 w-96 h-96 bg-signal-orange/10 rounded-full filter blur-3xl" />
      </div>

      {/* Kinetic Typography */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <p className="mb-4 text-grey text-xs md:text-sm font-mono tracking-[0.25em] uppercase">
          HELLO. I AM
        </p>

        <h1
          ref={nameRef}
          className="mb-6 text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-display font-bold text-off-white tracking-tight leading-none select-none"
          aria-label={name}
        >
          {name.split('').map((letter, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="hero-letter inline-block will-change-transform"
            >
              {letter}
            </span>
          ))}
        </h1>

        <p className="text-base sm:text-xl md:text-2xl text-off-white/75 font-mono tracking-wider">
          DEVELOPER • CRAFTSMAN • THINKER
        </p>

        <p className="mt-8 max-w-md mx-auto text-sm md:text-base text-off-white/60 font-body leading-relaxed">
          Building experimental digital experiences where brutalist design meets modern
          performance. This is my craft, documented and evolving.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <Link
            href="#projects"
            className="group px-8 py-4 text-sm font-medium font-display uppercase tracking-wider text-obsidian bg-signal-orange hover:bg-signal-orange/90 transition-all duration-200 inline-flex items-center gap-2"
          >
            EXPLORE WORK
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </Link>

          <Link
            href="#about"
            className="px-6 py-4 text-sm font-mono uppercase tracking-wider text-off-white/70 border border-off-white/20 hover:border-signal-orange hover:text-signal-orange transition-colors duration-200"
          >
            ABOUT ME
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center pointer-events-none"
        aria-hidden="true"
      >
        <span className="text-[10px] text-off-white/40 font-mono mb-2 tracking-widest">SCROLL</span>
        <div className="w-px h-10 bg-signal-orange/50" />
        <span className="mt-2 text-[10px] text-off-white/40 font-mono tracking-widest">DOWN</span>
      </div>
    </section>
  )
}
