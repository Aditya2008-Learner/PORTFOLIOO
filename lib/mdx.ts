import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Project, ProjectMeta } from './types'

const projectsDir = path.join(process.cwd(), 'projects')

// Module-level cache to avoid re-reading MDX files from disk on every call
const projectCache = new Map<string, { project: Project | null; timestamp: number }>()
const CACHE_TTL_MS = 60_000 // Cache for 60 seconds

function getCachedProjectBySlug(slug: string): Project | null {
  const cached = projectCache.get(slug)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.project
  }

  const filePath = path.join(projectsDir, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) {
    projectCache.set(slug, { project: null, timestamp: Date.now() })
    return null
  }

  try {
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(fileContents)

    if (data.status !== 'published') {
      projectCache.set(slug, { project: null, timestamp: Date.now() })
      return null
    }

    const project: Project = {
      slug,
      title: data.title || slug,
      description: data.description || '',
      tech: Array.isArray(data.tech) ? data.tech : [],
      period: data.period || '',
      status: data.status || 'draft',
      featured: Boolean(data.featured),
      image: data.image || '',
      demo: data.demo || '',
      github: data.github || '',
      date: data.date || new Date().toISOString(),
      overview: data.overview || '',
      problem: data.problem || '',
      approach: data.approach || '',
      architecture: data.architecture || '',
      challenges: Array.isArray(data.challenges) ? data.challenges : [],
      results: data.results || '',
      lessons: data.lessons || '',
      screenshots: Array.isArray(data.screenshots) ? data.screenshots : [],
      category: data.category || undefined,
      body: content || '',
    }

    projectCache.set(slug, { project, timestamp: Date.now() })
    return project
  } catch (error) {
    return null
  }
}

function isPublishedProject(name: string): boolean {
  const basename = name.replace(/\.mdx$/i, '')
  return !name.startsWith('.') && !basename.startsWith('TEMPLATE') && !basename.includes('_')
}

export function getProjectSlugs(): string[] {
  try {
    const files = fs.readdirSync(projectsDir)
    return files
      .filter((name) => name.endsWith('.mdx') && isPublishedProject(name))
      .map((name) => name.replace(/\.mdx$/i, ''))
  } catch (error) {
    return []
  }
}

export function getProjectBySlug(slug: string): Project | null {
  return getCachedProjectBySlug(slug)
}

export function getAllProjects(): ProjectMeta[] {
  return getProjectSlugs()
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is Project => project !== null)
    .map(({ body: _body, ...meta }) => meta as ProjectMeta)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPublishedProjects(): ProjectMeta[] {
  return getAllProjects().filter((project) => project.status === 'published')
}

export function getFeaturedProjects(): ProjectMeta[] {
  return getPublishedProjects().filter((project) => project.featured)
}

export function getProjectsByCategory(category: string): ProjectMeta[] {
  return getPublishedProjects().filter((project) => project.category === category)
}

export function getAvailableCategories(): string[] {
  const categories = new Set<string>()
  getPublishedProjects().forEach((project) => {
    if (project.category) categories.add(project.category)
  })
  return Array.from(categories).sort()
}

export function getPrevProject(currentSlug: string): ProjectMeta | null {
  const projects = getPublishedProjects()
  const currentIndex = projects.findIndex((p) => p.slug === currentSlug)
  if (currentIndex < 0 || currentIndex === projects.length - 1) return null
  return projects[currentIndex + 1]
}

export function getNextProject(currentSlug: string): ProjectMeta | null {
  const projects = getPublishedProjects()
  const currentIndex = projects.findIndex((p) => p.slug === currentSlug)
  if (currentIndex <= 0) return null
  return projects[currentIndex - 1]
}