import Link from 'next/link'

export const metadata = {
  title: 'Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-obsidian text-off-white flex items-center justify-center">
      <div className="text-center px-4">
        <div className="text-8xl font-bold mb-6 text-signal-orange">404</div>
        <h1 className="text-3xl font-display uppercase mb-4">Lost in the void</h1>
        <p className="text-off-white/60 font-body mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has moved on.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-4 text-sm font-display uppercase border-2 border-signal-orange text-signal-orange hover:bg-signal-orange hover:text-obsidian transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}
