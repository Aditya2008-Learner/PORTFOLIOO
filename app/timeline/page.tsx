import { Suspense } from 'react'
import Link from 'next/link'
import TimelineContent from '@/components/timeline/TimelineContent'
import { timelineEvents } from '@/lib/timeline'

export const metadata = {
  title: 'Timeline',
  description: 'Development journey and milestones',
}

export default function TimelinePage() {
  const eventCount = timelineEvents.length

  return (
    <Suspense fallback={null}>
      <section className="min-h-screen py-32 px-4 md:px-8 lg:px-16 bg-obsidian">
        <div className="max-w-7xl mx-auto">
          {/* Editorial Header */}
          <div className="flex items-baseline justify-between border-b-2 border-graphite pb-16 mb-24">
            <div>
              <span className="font-mono text-[10px] text-signal-orange tracking-widest uppercase block mb-4">
                Archive // Chronological Records
              </span>
              <h1 className="text-8xl md:text-10xl font-display font-bold uppercase tracking-tight leading-[0.85]">
                Timeline
              </h1>
            </div>
            <div className="hidden lg:block text-right">
              <div className="font-mono text-4xl text-concrete mb-2">
                {String(eventCount).padStart(2, '0')}.{String(eventCount).padStart(2, '0')}
              </div>
              <span className="text-[10px] font-mono text-concrete uppercase tracking-widest">
                Events Recorded
              </span>
            </div>
          </div>

          {/* Timeline Content */}
          <TimelineContent />

          {/* Back to Home */}
          <div className="mt-32 pt-16 border-t-2 border-graphite text-center">
            <Link
              href="/"
              className="group inline-flex items-center gap-8 text-2xl md:text-4xl font-display font-bold uppercase text-signal-orange hover:text-bone transition-colors"
            >
              ← Back to Studio
            </Link>
          </div>
        </div>
      </section>
    </Suspense>
  )
}