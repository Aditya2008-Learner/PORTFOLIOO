import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { ProjectMeta } from './types'

const projectsDir = path.join(process.cwd(), 'projects')

function listMdx(): string[] {
  if (!fs.existsSync(projectsDir)) return []
  return fs.readdirSync(projectsDir).filter((name) => name.endsWith('.mdx') && !name.startsWith('.'))
}

export function getProjectSlugs(): string[] {
  return listMdx().map((name) => name.replace(/\.mdx$/, ''))
}

export function getProjectBySlug(slug: string): (ProjectMeta & { body: string }) | null {
  const filePath = path.join(projectsDir, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null

  const fileContents = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(fileContents)

  return {
    slug,
    title: data.title || slug,
    description: data.description || '',
    tech: data.tech || [],
    period: data.period || '',
    status: data.status || 'draft',
    featured: Boolean(data.featured),
    image: data.image || '',
    demo: data.demo || '',
    github: data.github || '',
    date: data.date || new Date().toISOString(),
    body: content,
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