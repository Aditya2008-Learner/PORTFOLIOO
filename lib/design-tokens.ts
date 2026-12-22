// Design Tokens for AFTER//BUILD Portfolio
// Industrial Editorial × Digital Brutalism
// Colors are centralized in lib/colors.ts for single source of truth

import { COLORS } from './colors'

// Re-export colors for backwards compatibility
export { COLORS }

export const TYPOGRAPHY = {
  display: {
    family: 'Space Grotesk',
    weights: [400, 500, 700],
    options: 'variable --font-space-grotesk',
  },
  body: {
    family: 'Inter',
    weights: [400, 500, 600],
    options: "variable --font-inter",
  },
  mono: {
    family: 'JetBrains Mono',
    weights: [400, 500, 700],
    options: "variable --font-jetbrains-mono",
  },
  scales: {
    // Display/Hero typography
    hero: {
      h1: 'text-[15vw] md:text-[12vw] lg:text-[10vw] leading-[0.85]',
      h2: 'text-[12vw] md:text-[10vw] lg:text-[8vw] leading-[0.9]',
      h3: 'text-[8vw] md:text-[6vw] lg:text-[5vw] leading-[0.95]',
    },
    // Section headings
    section: {
      h1: 'text-6xl md:text-8xl lg:text-9xl leading-tight tracking-tight',
      h2: 'text-5xl md:text-7xl leading-tight tracking-tighter',
      h3: 'text-4xl md:text-5xl leading-tight tracking-tighter',
      h4: 'text-3xl md:text-4xl leading-tight tracking-tighter',
    },
    // Body text
    body: {
      xl: 'text-xl md:text-2xl',
      lg: 'text-lg md:text-xl',
      base: 'text-base',
      sm: 'text-sm',
      xs: 'text-[10px]',
      '2xs': 'text-[8px]',
    },
  },
  spacing: {
    tighter: '-tracking-tight',
    tight: '-tracking-normal',
    normal: 'tracking-normal',
    wide: 'tracking-wide',
    wider: 'tracking-widest',
    technical: 'tracking-[0.2em]',
    ultra: 'tracking-[0.3em]',
  },
}

export const LAYOUT = {
  containers: {
    max: 'max-w-[1800px]',
    standard: 'max-w-7xl',
  },
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '2rem',
    lg: '3rem',
    xl: '4rem',
    '2xl': '6rem',
    '3xl': '8rem',
    '4xl': '12rem',
    '5xl': '16rem',
  },
  columns: {
    grid: 'grid-cols-1 lg:grid-cols-12',
    sidebar: 'lg:col-span-3',
    content: 'lg:col-span-9',
    asymmetric: 'lg:col-span-7',
  },
}

export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
}

export const SPACING = {
  // Brutalist spacing scale
  brutal: {
    1: '0.25rem',
    2: '0.5rem',
    3: '1rem',
    4: '1.5rem',
    5: '2rem',
    6: '3rem',
    8: '4rem',
    10: '6rem',
    12: '8rem',
    16: '12rem',
  },
}

export const ANIMATION = {
  durations: {
    instant: '0.01s',
    fast: '0.15s',
    normal: '0.3s',
    medium: '0.5s',
    slow: '0.8s',
    verySlow: '1.2s',
  },
  easings: {
    // Expo-based easings for cinematic motion
    in: 'cubic-bezier(0.95, 0.05, 0.795, 0.3)',
    out: 'cubic-bezier(0.165, 0.84, 0.44, 1)',
    inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    // Precise for technical feel
    precise: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeOut: 'ease-out',
    easeIn: 'ease-in',
    easeInOut: 'ease-in-out',
  },
  // GSAP defaults
  gsap: {
    defaults: {
      ease: 'expo.out',
      duration: 1.2,
    },
    scrollTriggerOpts: {
      toggleActions: 'play none none reverse',
      markers: false,
    },
  },
  // Framer Motion presets
  framer: {
    spring: {
      type: 'spring' as const,
      damping: 28,
      stiffness: 320,
      mass: 0.4,
    },
    variants: {
      fadeIn: {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
      },
      fadeUp: {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
      },
      fadeLeft: {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
      },
      scaleIn: {
        initial: { opacity: 0, scale: 0.94 },
        animate: { opacity: 1, scale: 1 },
      },
    },
  },
}

export const INTERACTIONS = {
  hover: {
    scale: 1.05,
    duration: 0.2,
  },
  tap: {
    scale: 0.94,
  },
  focus: {
    ring: '2px solid #FF5A1F',
    offset: '-2px',
  },
}

export const GEOMETRY = {
  corners: {
    sharp: '0',
    subtle: '2px',
  },
  weights: {
    thin: '1px',
    normal: '2px',
    bold: '4px',
  },
  ratio: {
    screen: 'aspect-video',
    wide: 'aspect-[16/9]',
    square: 'aspect-square',
    panoramic: 'aspect-[21/9]',
  },
}

// Utility helpers
export const formatTechnicalLabel = (label: string): string => {
  return label.toUpperCase()
}

export const padNumber = (num: number, size: number = 2): string => {
  return String(num).padStart(size, '0')
}