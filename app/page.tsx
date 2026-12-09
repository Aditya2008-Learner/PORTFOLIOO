import Hero from '@/components/home/Hero'
import ProjectsPreview from '@/components/home/ProjectsPreview'
import Timeline from '@/components/home/Timeline'
import AboutPreview from '@/components/home/AboutPreview'
import ContactPreview from '@/components/home/ContactPreview'
import Footer from '@/components/home/Footer'
import { getPublishedProjects } from '@/lib/mdx'

export default function HomePage() {
  const projects = getPublishedProjects().slice(0, 3)

  return (
    <>
      <Hero />
      <ProjectsPreview projects={projects} />
      <Timeline />
      <AboutPreview />
      <ContactPreview />
      <Footer />
    </>
  )
}
