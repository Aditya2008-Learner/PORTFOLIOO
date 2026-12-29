import { notFound } from 'next/navigation'
import Image from 'next/image'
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

  const relatedProjects = getAllProjects()
    .filter((p) => p.slug !== project.slug && p.status === 'published')
    .filter((p) => p.tech.some((t) => project.tech.includes(t)))
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-obsidian text-off-white">
      <article className="max-w-4xl mx-auto px-4 md:px-8 py-28">
        <ProjectAnimations project={project} />

        {project.overview && (
          <section className="case-study-section mb-16">
            <h2 className="text-2xl font-display uppercase mb-4">Overview</h2>
            <p className="text-lg text-off-white/70">{project.overview}</p>
          </section>
        )}

        {project.problem && (
          <section className="case-study-section mb-16">
            <h2 className="text-2xl font-display uppercase mb-4">Problem</h2>
            <p className="text-lg text-off-white/70">{project.problem}</p>
          </section>
        )}

        {project.approach && (
          <section className="case-study-section mb-16">
            <h2 className="text-2xl font-display uppercase mb-4">Approach</h2>
            <p className="text-lg text-off-white/70">{project.approach}</p>
          </section>
        )}

        {project.architecture && (
          <section className="case-study-section mb-16">
            <h2 className="text-2xl font-display uppercase mb-4">Architecture</h2>
            <p className="text-lg text-off-white/70">{project.architecture}</p>
          </section>
        )}

        {project.challenges && project.challenges.length > 0 && (
          <section className="case-study-section mb-16">
            <h2 className="text-2xl font-display uppercase mb-4">Challenges</h2>
            <ul className="list-disc ml-6 space-y-2 text-lg text-off-white/70">
              {project.challenges!.map((challenge: string, i: number) => (
                <li key={i}>{challenge}</li>
              ))}
            </ul>
          </section>
        )}

        {project.screenshots && project.screenshots.length > 0 && (
          <section className="case-study-section mb-16">
            <h2 className="text-2xl font-display uppercase mb-4">Screenshots</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.screenshots!.map((src: string, i: number) => (
                <div key={i} className="relative aspect-video border border-off-white/10 overflow-hidden">
                  <Image 
                    src={src} 
                    alt={`Screenshot ${i + 1}`} 
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {project.results && (
          <section className="case-study-section mb-16">
            <h2 className="text-2xl font-display uppercase mb-4">Results</h2>
            <p className="text-lg text-off-white/70">{project.results}</p>
          </section>
        )}

        {project.lessons && (
          <section className="case-study-section mb-16">
            <h2 className="text-2xl font-display uppercase mb-4">Lessons Learned</h2>
            <p className="text-lg text-off-white/70">{project.lessons}</p>
          </section>
        )}

        <div
          className="prose-content space-y-6 text-off-white/80 leading-relaxed [&_h2]:font-display [&_h2]:uppercase [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-off-white [&_a]:text-signal-orange [&_a]:hover:underline"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        {relatedProjects.length > 0 && (
          <section className="mt-24 pt-12 border-t border-off-white/10">
            <h2 className="text-2xl font-display uppercase mb-8">Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((p) => (
                <a key={p.slug} href={`/projects/${p.slug}`} className="border border-off-white/10 p-4 hover:border-signal-orange transition-colors">
                  <h3 className="font-display uppercase mb-2">{p.title}</h3>
                  <p className="text-sm text-off-white/60 line-clamp-2">{p.description}</p>
                </a>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  )
}