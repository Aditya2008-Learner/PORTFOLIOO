import { Suspense } from 'react'
import TimelineContent from '@/components/timeline/TimelineContent'

export const metadata = {
  title: 'Timeline',
  description: 'Development journey and milestones',
}

export default function TimelinePage() {
  return (
    <Suspense fallback={null}>
      <TimelineContent />
    </Suspense>
  )
}