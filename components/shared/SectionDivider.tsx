'use client'

interface SectionDividerProps {
  number?: string | number
  label?: string
  className?: string
  orientation?: 'horizontal' | 'vertical'
}

export default function SectionDivider({ 
  number, 
  label, 
  className = '',
  orientation = 'horizontal' 
}: SectionDividerProps) {
  if (orientation === 'vertical') {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        {number && (
          <span className="font-display text-4xl md:text-6xl text-signal-orange leading-none">
            {String(number).padStart(2, '0')}
          </span>
        )}
        {label && (
          <span className="font-mono text-[10px] text-concrete mt-2 uppercase tracking-widest">
            {label}
          </span>
        )}
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-8 ${className}`}>
      {number && (
        <span className="font-display text-signal-orange text-4xl md:text-5xl leading-none">
          {String(number).padStart(2, '0')}
        </span>
      )}
      {label && (
        <span className="font-mono text-[10px] text-concrete uppercase tracking-widest">
          {label}
        </span>
      )}
      <div className="h-px w-full bg-graphite" />
    </div>
  )
}