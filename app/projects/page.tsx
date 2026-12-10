import ProjectGrid from '@/components/projects/ProjectGrid'
import { getAllProjects } from '@/lib/mdx'

export const metadata = {
  title: 'Archive',
  description: 'Complete project archive',
}

export default function ProjectsPage() {
  const projects = getAllProjects()

  return (
    <div className="min-h-screen bg-obsidian text-bone pt-32">
      <section className="px-4 md:px-8 lg:px-16 pb-32">
        <div className="max-w-7xl mx-auto mb-24">
          <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-8">
            Database // Project Archive
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-none mb-12">
            Complete <span className="text-signal-orange italic">Archive</span>
          </h1>
          <div className="h-px bg-graphite w-full" />
        </div>
        <ProjectGrid projects={projects} />
      </section>
    </div>
  )
}
