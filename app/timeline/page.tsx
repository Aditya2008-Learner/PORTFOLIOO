export const metadata = {
  title: 'Timeline',
  description: 'Development journey and milestones',
}

const timelineEvents = [
  { year: '2023', title: 'Started Web Development Journey', description: 'Began learning HTML, CSS, and JavaScript fundamentals.', type: 'milestone' },
  { year: '2023', title: 'First Portfolio Website', description: 'Built and deployed first static portfolio using vanilla HTML/CSS.', type: 'project' },
  { year: '2024', title: 'Mastered React Ecosystem', description: 'Deep dive into React patterns, hooks, and state management.', type: 'learning' },
  { year: '2024', title: 'Experimented with GSAP', description: 'Integrated advanced animations and scroll triggers in multiple projects.', type: 'achievement' },
  { year: '2025', title: 'Building AFTER//BUILD', description: 'Creating an experimental brutalist portfolio from scratch.', type: 'project' },
]

export default function TimelinePage() {
  return (
    <div className="min-h-screen bg-obsidian text-off-white">
      <section className="py-32 px-4 md:px-8 lg:px-16">
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight mb-12">
          <span className="text-off-white">TIMELINE</span>
        </h1>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-signal-orange/20" aria-hidden="true" />

            <div className="space-y-24">
              {timelineEvents.map((event, index) => (
                <div key={index} className="relative flex items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-signal-orange text-obsidian rounded-full flex items-center justify-center font-mono text-sm font-bold">
                      {event.year}
                    </div>
                  </div>

                  <div className="flex-1 max-w-2xl">
                    <h2 className="text-2xl font-display uppercase mb-2">{event.title}</h2>
                    <p className="text-base text-off-white/70 font-body leading-relaxed">{event.description}</p>
                    <div className="mt-4 text-xs font-mono text-signal-orange">{event.type.charAt(0).toUpperCase() + event.type.slice(1)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
