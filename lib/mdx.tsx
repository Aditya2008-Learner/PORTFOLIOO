import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { ProjectMeta } from './types'

const projectsDir = path.join(process.cwd(), 'projects')

function isPublishedProject(name: string): boolean {
  // Only include .mdx files that:
  // 1. Do not start with . or TEMPLATE (template file)
  // 2. Don't start with uppercase (draft/preview files)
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

export function getProjectBySlug(slug: string): (ProjectMeta & { body: string }) | null {
  try {
    const filePath = path.join(projectsDir, `${slug}.mdx`)
    if (!fs.existsSync(filePath)) return null

    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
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
      body: content || '',
    }
  } catch (error) {
    return null
  }
}

export function getAllProjects(): ProjectMeta[] {
  return getProjectSlugs()
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is ProjectMeta & { body: string } => project !== null)
    .map(({ body: _body, ...meta }) => meta)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPublishedProjects(): ProjectMeta[] {
  return getAllProjects().filter((project) => project.status === 'published')
}

export function getFeaturedProjects(): ProjectMeta[] {
  return getPublishedProjects().filter((project) => project.featured)
}