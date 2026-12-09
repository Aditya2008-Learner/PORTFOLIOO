import { notFound } from 'next/navigation'
import { renderMarkdown } from '@/lib/renderMarkdown'
import { getAllProjects, getProjectBySlug } from '@/lib/mdx'
import ProjectAnimations from '@/components/projects/ProjectAnimations'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: 'Project not found' }
  return { title: project.title, description: project.description }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project || project.status !== 'published') {
    notFound()
  }

  const content = renderMarkdown(project.body || '')

  return (
    <div className="min-h-screen bg-obsidian text-off-white">
      <article className="max-w-3xl mx-auto px-4 md:px-8 py-28">
        <ProjectAnimations project={project} />

        <div 
          className="space-y-6 text-off-white/80 leading-relaxed [&_h2]:font-display [&_h2]:uppercase [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-off-white [&_a]:text-signal-orange [&_a]:hover:underline"
          dangerouslySetInnerHTML={{ __html: content }} 
        />
      </article>
    </div>
  )
}