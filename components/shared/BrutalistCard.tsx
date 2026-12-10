'use client'

import { ReactNode } from 'react'
import Link from 'next/link'

interface BrutalistCardProps {
  title?: string
  children?: ReactNode
  number?: string | number
  href?: string
  className?: string
  borderless?: boolean
  hover?: boolean
}

export default function BrutalistCard({ 
  title, 
  children, 
  number, 
  href,
  className = '',
  borderless = false,
  hover = true
}: BrutalistCardProps) {
  const content = (
    <div className={`bg-obsidian border-2 ${borderless ? 'border-0' : 'border-graphite'} rounded-none p-6 ${hover ? 'hover:shadow-lg transition-shadow duration-300' : ''} ${className}`}>
      {number && (
        <div className="font-mono text-[10px] text-concrete mb-4">
          {String(number).padStart(2, '0')}.
        </div>
      )}
      {title && (
        <h3 className="font-display text-xl md:text-2xl font-bold uppercase mb-4">
          {title}
        </h3>
      )}
      {children}
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block group">
        {content}
        {hover && (
          <div className="absolute inset-0 border-2 border-signal-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-none pointer-events-none" />
        )}
      </Link>
    )
  }

  return content
}