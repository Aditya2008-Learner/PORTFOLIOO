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
    <div className="min-h-screen bg-obsidian text-bone">
      <article className="max-w-5xl mx-auto px-4 md:px-8 py-20">
        <ProjectAnimations project={project} />

        <div 
          className="space-y-8 text-bone/80 leading-relaxed font-body 
          [&_h2]:font-display [&_h2]:uppercase [&_h2]:text-3xl [&_h2]:mt-16 [&_h2]:mb-6 [&_h2]:text-bone [&_h2]:font-bold
          [&_a]:text-signal-orange [&_a]:hover:underline
          [&_p]:max-w-3xl [&_p]:text-lg
          [&_strong]:text-bone [&_strong]:font-bold
          [&_code]:font-mono [&_code]:text-sm [&_code]:bg-graphite/30 [&_code]:px-1
          [&_pre]:bg-graphite/20 [&_pre]:p-6 [&_pre]:rounded-none [&_pre]:overflow-x-auto [&_pre]:my-8"
          dangerouslySetInnerHTML={{ __html: content }} 
        />
      </article>
    </div>
  )
}
