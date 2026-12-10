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
  overview?: string
  problem?: string
  approach?: string
  architecture?: string
  challenges?: string[]
  results?: string
  lessons?: string
  screenshots?: string[]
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
  overview?: string
  problem?: string
  approach?: string
  architecture?: string
  challenges?: string[]
  results?: string
  lessons?: string
  screenshots?: string[]
}