'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function LaboratoryPage() {
  return (
    <div className="min-h-screen bg-obsidian text-bone antialiased">
      <section className="py-32 px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-8">
            Laboratory // Experiments
          </span>
          <h1 className="text-8xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-none mb-12">
            LABORATORY
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <p className="text-xl font-body text-concrete mb-12 max-w-2xl">
            Interactive browser experiments exploring motion, interaction, and code-driven visuals. 
            All experiments are self-contained and runnable directly in this page.
          </p>
        </motion.div>

        <div className="space-y-32 mt-32">
          <ExperimentOne />
          <ExperimentTwo />
          <ExperimentThree />
        </div>
      </section>
    </div>
  )
}

function ExperimentOne() {
  const [text, setText] = useState('INTERACT')
  const [speed, setSpeed] = useState(2)
  const [weight, setWeight] = useState(400)
  const [isPlaying, setIsPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const textRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (prefersReducedMotion || !isPlaying || !textRef.current) return
    
    let x = 0
    const animate = () => {
      if (!textRef.current || !isPlaying) return
      
      const rect = textRef.current.getBoundingClientRect()
      const width = rect.width
      
      x = (x + speed * 0.5) % (width + 100)
      
      textRef.current.style.transform = `translateX(${x - width / 2}px)`
      
      rafRef.current = requestAnimationFrame(animate)
    }
    
    rafRef.current = requestAnimationFrame(animate)
    
    return () => {
      setIsPlaying(false)
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [text, speed, weight, isPlaying, prefersReducedMotion])

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="bg-obsidian border border-graphite p-12 lg:p-20">
        <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-6">
          EXPERIMENT // Kinetic Typography
        </span>
        <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-8">
          <span className="text-signal-orange">KT-01:</span>{' '}
          <span className={weight < 400 ? 'font-bold' : ''}>Responsive</span>{' '}
          <span className={weight >= 400 ? 'font-light' : ''}>Typography</span>
        </h2>
        
        <p className="text-concrete font-body mb-12 max-w-xl">
          Kinetic text that responds to horizontal animation with user-controlled speed and font weight. 
          Hover to pause, adjust controls to modify behavior.
        </p>

        <div className="space-y-8">
          <div 
            ref={textRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => {
              setHovered(false)
              setIsPlaying(true)
            }}
            onTouchStart={() => setHovered(true)}
            className="relative inline-block cursor-pointer"
            style={{ 
              fontWeight: weight,
              transition: 'transform 0.1s ease-out',
              willChange: 'transform'
            }}
          >
            <motion.span 
              className="text-6xl md:text-8xl font-display uppercase tracking-tight font-black"
              animate={{ 
                scale: hovered ? 1.1 : 1,
                textShadow: hovered 
                  ? '0 0 20px rgba(255, 90, 31, 0.5)' 
                  : 'none'
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
            >
              {text}
            </motion.span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-graphite">
            <div>
              <label className="font-mono text-xs text-concrete block mb-2">
                TEXT CONTENT
              </label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full bg-transparent border border-graphite px-4 py-3 text-lg text-bone font-body focus:outline-none focus:border-signal-orange"
                placeholder="Enter animated text"
                maxLength={30}
              />
            </div>

            <div>
              <label className="font-mono text-xs text-concrete block mb-2">
                ANIMATION SPEED: {speed}x
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="flex-1"
                  style={{
                    background: 'linear-gradient(to right, #FF5A1F 0%, #FF5A1F 50%, #242321 50%, #242321 100%)'
                  }}
                />
                <button
                  onClick={() => setIsPlaying(p => !p)}
                  className="w-10 h-10 flex items-center justify-center bg-signal-orange text-obsidian font-mono text-sm rounded"
                  aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
                >
                  {isPlaying ? '❚❚' : '▶'}
                </button>
              </div>
            </div>

            <div>
              <label className="font-mono text-xs text-concrete block mb-2">
                FONT WEIGHT: {weight}
              </label>
              <input
                type="range"
                min="100"
                max="900"
                step="100"
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function ExperimentTwo() {
  const [density, setDensity] = useState(20)
  const [mode, setMode] = useState<'grid' | 'radial'>('grid')
  const containerRef = useRef<HTMLDivElement>(null)
  const cellsRef = useRef<Array<{ el: HTMLElement; x: number; y: number; vx: number; vy: number }> | null>(null)
  const rafRef = useRef<number | null>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const container = containerRef.current
    
    const initCells = () => {
      const rect = container.getBoundingClientRect()
      const cols = Math.ceil(rect.width / 40)
      const rows = Math.ceil(rect.height / 50)
      const total = cols * rows
      
      const cells: Array<{ el: HTMLElement; x: number; y: number; vx: number; vy: number }> = []
      
      for (let i = 0; i < total; i++) {
        const cell = document.createElement('div')
        cell.className = 'w-6 h-6 bg-signal-orange/20 rounded-sm transition-colors duration-300'
        container.appendChild(cell)
        const x = (i % cols) * 40
        const y = Math.floor(i / cols) * 50
        cells.push({ el: cell, x, y, vx: 0, vy: 0 })
      }
      
      cellsRef.current = cells
    }

    const animate = () => {
      if (!cellsRef.current || !containerRef.current) {
        rafRef.current = requestAnimationFrame(animate)
        return
      }

      const mouse = mouseRef.current
      const containerRect = containerRef.current.getBoundingClientRect()
      
      cellsRef.current.forEach((cell, i) => {
        const dx = mouse.x - cell.x - containerRect.left
        const dy = mouse.y - cell.y - containerRect.top
        const dist = Math.sqrt(dx * dx + dy * dy)
        const maxDist = 150
        
        if (dist < maxDist && dist > 0) {
          const force = (maxDist - dist) / maxDist * 0.5
          cell.vx += (dx / dist) * force
          cell.vy += (dy / dist) * force
        }
        
        if (mode === 'radial') {
          const angle = (i / cellsRef.current!.length) * Math.PI * 2
          cell.vx = Math.cos(angle) * 0.2
          cell.vy = Math.sin(angle) * 0.2
        } else {
          cell.vx *= 0.95
          cell.vy *= 0.95
        }
        
        cell.el.style.transform = `translate(${cell.x + cell.vx}px, ${cell.y + cell.vy}px)`
      })
      
      rafRef.current = requestAnimationFrame(animate)
    }

    initCells()
    rafRef.current = requestAnimationFrame(animate)

    const handleMouseMove = (e: MouseEvent | TouchEvent) => {
      if (e instanceof MouseEvent) {
        mouseRef.current = { x: e.clientX, y: e.clientY }
      } else {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }
    }

    container.addEventListener('mousemove', handleMouseMove)
    container.addEventListener('touchmove', handleMouseMove, { passive: true })
    window.addEventListener('resize', initCells)

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
      container.removeEventListener('mousemove', handleMouseMove)
      container.removeEventListener('touchmove', handleMouseMove)
      window.removeEventListener('resize', initCells)
      cellsRef.current?.forEach(cell => cell.el.remove())
    }
  }, [density, mode, prefersReducedMotion])

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="bg-obsidian border border-graphite p-12 lg:p-20">
        <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-6">
          EXPERIMENT // Responsive Grid Field
        </span>
        <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-8">
          <span className="text-signal-orange">GF-01:</span>{' '}
          Modular Cell Field
        </h2>
        
        <p className="text-concrete font-body mb-12 max-w-xl">
          Interactive grid of responsive elements that react to mouse/touch position. 
          Toggle between grid and radial orbital modes. Adjust density for cell count.
        </p>

        <div className="space-y-8">
          <div 
            ref={containerRef}
            className="relative w-full h-96 bg-obsidian border border-graphite rounded-lg overflow-hidden"
          >
            <div className="absolute inset-4 pointer-events-none" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-graphite">
            <div>
              <label className="font-mono text-xs text-concrete block mb-2">
                DENSITY: {density} cells
              </label>
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={density}
                onChange={(e) => setDensity(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="font-mono text-xs text-concrete block mb-2">
                MODE
              </label>
              <div className="flex gap-4">
                <button
                  onClick={() => setMode('grid')}
                  className={`px-4 py-2 border text-sm font-mono transition-all ${
                    mode === 'grid' 
                      ? 'bg-signal-orange text-obsidian border-signal-orange' 
                      : 'border-graphite text-concrete hover:border-signal-orange/50'
                  }`}
                >
                  GRID
                </button>
                <button
                  onClick={() => setMode('radial')}
                  className={`px-4 py-2 border text-sm font-mono transition-all ${
                    mode === 'radial' 
                      ? 'bg-signal-orange text-obsidian border-signal-orange' 
                      : 'border-graphite text-concrete hover:border-signal-orange/50'
                  }`}
                >
                  RADIAL
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function ExperimentThree() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)
  const linesRef = useRef<Array<{ angle: number; offset: number; speed: number }> | null>(null)
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!canvasRef.current || prefersReducedMotion) return

    const initLines = () => {
      linesRef.current = Array.from({ length: 50 }, () => ({
        angle: Math.random() * Math.PI * 2,
        offset: Math.random() * 2,
        speed: 0.01 + Math.random() * 0.03,
      }))
    }

    const animate = () => {
      if (!canvasRef.current) {
        animationRef.current = requestAnimationFrame(animate)
        return
      }

      const ctx = canvasRef.current.getContext('2d')
      if (!ctx) {
        animationRef.current = requestAnimationFrame(animate)
        return
      }

      const { width, height } = canvasRef.current
      ctx.fillStyle = 'rgba(11, 11, 10, 0.1)'
      ctx.fillRect(0, 0, width, height)
      
      ctx.strokeStyle = '#FF5A1F'
      ctx.lineWidth = 1
      ctx.lineCap = 'round'

      linesRef.current?.forEach((line, i) => {
        const time = Date.now() * line.speed
        
        ctx.beginPath()
        for (let t = -10; t <= 10; t += 0.2) {
          const x = width / 2 + Math.cos(line.angle) * t * 20 + Math.sin(time + i) * 30
          const y = height / 2 + Math.sin(line.angle) * t * 20 + Math.cos(time + i) * 30
          
          if (t === -10) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.stroke()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    const resize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = canvasRef.current.offsetWidth
        canvasRef.current.height = canvasRef.current.offsetHeight
      }
    }

    window.addEventListener('resize', resize)
    resize()
    initLines()
    animationRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [prefersReducedMotion])

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="bg-obsidian border border-graphite p-12 lg:p-20">
        <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-6">
          EXPERIMENT // Responsive Line Field
        </span>
        <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-8">
          <span className="text-signal-orange">LF-01:</span>{' '}
          Orbital Line Field
        </h2>
        
        <p className="text-concrete font-body mb-12 max-w-xl">
          Dynamic canvas rendering of interactive orange lines on obsidian field.
          Pure CSS/Canvas animation, no WebGL. Respects reduced motion preference.
        </p>

        <div className="space-y-8">
          <div className="relative">
            <canvas 
              ref={canvasRef}
              className="w-full h-96 rounded-lg border border-graphite"
              aria-hidden="true"
            />
            <div className="absolute inset-4 pointer-events-none" />
          </div>

          <div className="text-xs font-mono text-concrete">
            <span className="text-signal-orange">ID:</span> LF-01 • 
            <span className="text-signal-orange"> TYPE:</span> Canvas • 
            <span className="text-signal-orange"> COLORS:</span> Orange/Obsidian
          </div>
        </div>
      </div>
    </motion.div>
  )
}