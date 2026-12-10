export interface TimelineEvent {
  year: string
  title: string
  description: string
  type: 'project' | 'learning' | 'achievement' | 'milestone'
  focus?: string[]
}

export const timelineEvents: TimelineEvent[] = [
  { year: '2023', title: 'Started Web Development Journey', description: 'Began learning HTML, CSS, and JavaScript fundamentals.', type: 'milestone' },
  { year: '2023', title: 'First Portfolio Website', description: 'Built and deployed first static portfolio using vanilla HTML/CSS.', type: 'project' },
  { year: '2024', title: 'Mastered React Ecosystem', description: 'Deep dive into React patterns, hooks, and state management.', type: 'learning', focus: ['React Patterns', 'Custom Hooks', 'Context API'] },
  { year: '2024', title: 'Experimented with GSAP', description: 'Integrated advanced animations and scroll triggers in multiple projects.', type: 'achievement', focus: ['GSAP', 'ScrollTrigger', 'Animation Theory'] },
  { year: '2025', title: 'Building AFTER//BUILD', description: 'Creating an experimental brutalist portfolio from scratch.', type: 'project', focus: ['Next.js 15', 'Turbopack', 'MDX CMS'] },
]

export interface LearningFocus {
  title: string
  description: string
  skills: string[]
  status: 'active' | 'exploring' | 'mastering'
}

export const learningFocus: LearningFocus[] = [
  {
    title: 'Kinetic Typography',
    description: 'Real-time text animation systems that respond to user interaction.',
    skills: ['GSAP', 'Canvas API', 'WebGL', 'Three.js'],
    status: 'active'
  },
  {
    title: 'Ambient Motion',
    description: 'Procedural background animations that evolve organically over time.',
    skills: ['GSAP', 'Noise Functions', 'Shader Theory', 'Generative Design'],
    status: 'active'
  },
  {
    title: 'Industrial Aesthetics',
    description: 'Brutalist design systems with raw materials and honest interfaces.',
    skills: ['CSS Grid', 'Tailwind', 'Custom Properties', 'Design Systems'],
    status: 'mastering'
  },
  {
    title: 'Performance Optimization',
    description: 'Building experiences that load instantly and run smoothly.',
    skills: ['Next.js', 'Turbopack', 'Image Optimization', 'Bundle Analysis'],
    status: 'exploring'
  },
]

export const creativeProcess = {
  philosophy: 'Every pixel is a decision, not an accident.',
  approach: [
    'Start with the problem, not the solution',
    'Let the medium dictate the message',
    'Build systems, not features',
    'Document everything, polish nothing',
  ],
  inspiration: [
    'Industrial architecture and raw materials',
    'Analog circuit boards and electronic components',
    'Print typography and editorial design',
    'Open source collaboration and transparency',
  ],
}
