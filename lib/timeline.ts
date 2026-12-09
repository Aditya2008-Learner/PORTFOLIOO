export interface TimelineEvent {
  year: string
  title: string
  description: string
  type: 'project' | 'learning' | 'achievement' | 'milestone'
}

export const timelineEvents: TimelineEvent[] = [
  { year: '2023', title: 'Started Web Development Journey', description: 'Began learning HTML, CSS, and JavaScript fundamentals.', type: 'milestone' },
  { year: '2023', title: 'First Portfolio Website', description: 'Built and deployed first static portfolio using vanilla HTML/CSS.', type: 'project' },
  { year: '2024', title: 'Mastered React Ecosystem', description: 'Deep dive into React patterns, hooks, and state management.', type: 'learning' },
  { year: '2024', title: 'Experimented with GSAP', description: 'Integrated advanced animations and scroll triggers in multiple projects.', type: 'achievement' },
  { year: '2025', title: 'Building AFTER//BUILD', description: 'Creating an experimental brutalist portfolio from scratch.', type: 'project' },
]