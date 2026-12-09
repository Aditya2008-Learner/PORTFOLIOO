import { ReactNode } from 'react'

export interface Project {
  slug: string
  title: string
  description: string
  tech: string[]
  period: string
  status: 'published' | 'draft'
  featured?: boolean
  image?: string
  demo?: string
  github?: string
  date: string
  body?: string
  content?: ReactNode
}

export interface ProjectMeta {
  slug: string
  title: string
  description: string
  tech: string[]
  period: string
  status: 'published' | 'draft'
  featured?: boolean
  image?: string
  demo?: string
  github?: string
  date: string
}

export interface TimelineEvent {
  date: string
  title: string
  description: string
  type: 'project' | 'learning' | 'achievement' | 'milestone'
  duration?: string
}

export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface NavigationItem {
  label: string
  href: string
}