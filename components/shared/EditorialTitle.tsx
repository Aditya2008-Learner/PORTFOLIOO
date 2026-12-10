'use client'

import { ReactNode } from 'react'

interface EditorialTitleProps {
  children: ReactNode
  number?: string | number
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

export default function EditorialTitle({ 
  children, 
  number, 
  className = '',
  as = 'h2' 
}: EditorialTitleProps) {
  const Tag = as
  const sizeClasses = {
    h1: 'text-6xl md:text-8xl lg:text-9xl',
    h2: 'text-5xl md:text-7xl',
    h3: 'text-4xl md:text-5xl',
    h4: 'text-3xl md:text-4xl',
    h5: 'text-2xl md:text-3xl',
    h6: 'text-xl md:text-2xl',
  }

  return (
    <Tag 
      className={`font-display font-bold uppercase tracking-tight leading-[0.85] ${sizeClasses[as]} ${className}`}
    >
      {number && (
        <span className="text-signal-orange">
          {String(number).padStart(2, '0')}.{' '}
        </span>
      )}
      {children}
    </Tag>
  )
}