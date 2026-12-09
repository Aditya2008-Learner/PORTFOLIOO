import ProjectGrid from '@/components/projects/ProjectGrid'
import { getAllProjects } from '@/lib/mdx'

export const metadata = {
  title: 'Projects',
  description: 'All projects by Aditya',
}

export default function ProjectsPage() {
  const projects = getAllProjects()

  return (
    <main className="min-h-screen bg-obsidian text-off-white">
      <section className="py-32 px-4 md:px-8 lg:px-16">
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight mb-12">
          Projects
        </h1>
        <ProjectGrid projects={projects} />
      </section>
    </main>
  )
}