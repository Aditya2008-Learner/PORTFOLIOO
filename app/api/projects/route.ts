import { NextResponse } from 'next/server'
import { getAllProjects } from '@/lib/mdx'
import type { ProjectMeta } from '@/lib/types'

export interface ProjectsResponse {
  projects: ProjectMeta[]
  total: number
  cursor: string | null
}

function encodeCursor(projects: ProjectMeta[], limit: number): string | null {
  if (projects.length < limit) return null
  const lastProject = projects[projects.length - 1]
  return Buffer.from(JSON.stringify({ slug: lastProject.slug, date: lastProject.date })).toString('base64url')
}

function decodeCursor(cursor: string | null): { slug?: string; date?: string } | null {
  if (!cursor) return null
  try {
    return JSON.parse(Buffer.from(cursor, 'base64url').toString())
  } catch {
    return null
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const limit = Math.min(parseInt(url.searchParams.get('limit') || '10'), 100)
  const cursorParam = url.searchParams.get('cursor')

  // Decode cursor if provided
  const decodedCursor = decodeCursor(cursorParam)

  // Get all projects sorted by date (newest first)
  let projects = getAllProjects()
  const total = projects.length

  // If cursor provided, find starting position
  if (decodedCursor?.slug) {
    const cursorIndex = projects.findIndex((p) => p.slug === decodedCursor.slug)
    if (cursorIndex >= 0) {
      projects = projects.slice(cursorIndex + 1)
    }
  }

  // Apply limit
  const paginatedProjects = projects.slice(0, limit)

  // Encode next cursor
  const nextCursor = encodeCursor(paginatedProjects, limit)

  const response: ProjectsResponse = {
    projects: paginatedProjects,
    total,
    cursor: nextCursor,
  }

  return NextResponse.json(response)
}