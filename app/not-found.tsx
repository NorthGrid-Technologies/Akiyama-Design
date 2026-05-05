import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 — Not Found | Akiyama Studio',
  description: 'This page does not exist.',
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center section-padding text-center">
      {/* JP character */}
      <div
        className="text-[12rem] leading-none font-light select-none animate-in"
        style={{
          fontFamily: 'var(--font-noto-serif-jp)',
          color: 'rgba(168,212,230,0.06)',
          fontWeight: 200,
          animationDuration: '0.8s',
          animationDelay: '0s',
        }}
        aria-hidden
      >
        迷
      </div>

      <div className="flex items-center gap-4 mb-6 -mt-4 animate-in" style={{ animationDelay: '0.1s' }}>
        <span className="deco-line" />
        <span className="text-xs tracking-widest uppercase text-ice/50">404</span>
        <span className="deco-line" />
      </div>

      <h1
        className="text-[clamp(2.5rem,7vw,5rem)] font-light text-platinum leading-tight mb-6 animate-in"
        style={{ animationDelay: '0.2s' }}
      >
        Wrong turn.
      </h1>

      <p
        className="text-platinum-dim text-lg font-light max-w-sm mb-12 animate-in"
        style={{ animationDelay: '0.3s' }}
      >
        This page doesn&apos;t exist. Or it did, and I deleted it.
      </p>

      <div className="animate-in" style={{ animationDelay: '0.45s' }}>
        <Link
          href="/"
          className="group flex items-center gap-3 bg-ice text-void text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-ice-glow transition-all duration-300"
        >
          Take Me Home{' '}
          <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
        </Link>
      </div>
    </div>
  )
}
