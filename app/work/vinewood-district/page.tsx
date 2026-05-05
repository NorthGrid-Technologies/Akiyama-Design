import Link from 'next/link'
import type { Metadata } from 'next'
import CaseStudyHeroImage from '@/components/CaseStudyHeroImage'

export const metadata: Metadata = {
  title: 'Vinewood District — Case Study | Akiyama Studio',
  description:
    'Complete brand platform for Los Santos\'s most iconic adult entertainment venue. Built by Yuki Akiyama.',
}

const tech = ['Next.js 14', 'Supabase', 'Tailwind CSS', 'Framer Motion']

const scope = [
  'Dancer profiles with individual detail pages',
  'Gallery system (event photos, venue)',
  'Event listings & upcoming shows',
  'News / blog with editorial layout',
  'Merchandise marketplace with cart',
  'Private show booking system with form submissions',
  'Staff application portal',
  'Admin login panel with authentication',
  'Dark, neon-lit aesthetic matched to Vinewood Boulevard identity',
]

export default function VinewoodDistrictPage() {
  return (
    <div className="min-h-screen bg-void text-platinum" style={{ fontFamily: 'var(--font-inter)' }}>
      {/* Back link */}
      <div className="section-padding pt-20 md:pt-24 pb-0">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-platinum-dim/50 hover:text-ice transition-colors duration-300"
        >
          ← Back to Work
        </Link>
      </div>

      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden section-padding pb-16 pt-24">
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #1a0000 0%, #2d0008 50%, #0a0008 100%)',
          }}
        />
        {/* Replace cover.png in /public/projects/vinewood-district/ with your screenshot */}
        <CaseStudyHeroImage
          src="/projects/vinewood-district/cover.png"
          alt="Vinewood District website screenshot"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 30% 50%, rgba(255,34,68,0.15) 0%, transparent 60%)',
          }}
        />
        {/* JP watermark */}
        <div
          className="absolute bottom-0 right-8 text-[22rem] leading-none select-none pointer-events-none"
          style={{
            fontFamily: 'var(--font-noto-serif-jp)',
            color: 'rgba(255,34,68,0.04)',
            fontWeight: 200,
          }}
        >
          夜
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-4 mb-6">
            <span className="block w-12 h-px bg-red-500/50" />
            <span className="text-xs tracking-widest uppercase text-red-400/60">
              Nightlife & Entertainment
            </span>
          </div>
          <h1 className="text-[clamp(2.5rem,7vw,6rem)] font-light leading-[0.95] tracking-tight text-platinum mb-4">
            Vinewood
            <br />
            <span style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 200, color: '#ff4466' }}>
              District.
            </span>
          </h1>
          <p className="text-lg font-light text-platinum-dim max-w-xl mt-6 leading-relaxed">
            Complete brand platform for Los Santos&apos;s most iconic adult entertainment venue.
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="https://vinewooddistrict.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-red-500/90 text-white text-xs font-medium tracking-widest uppercase px-7 py-4 hover:bg-red-400 transition-all duration-300"
            >
              View Live Site <span className="group-hover:translate-x-1 transition-transform duration-300">↗</span>
            </a>
            <span className="inline-flex items-center border border-white/10 text-platinum-dim/50 text-xs tracking-widest uppercase px-5 py-4">
              Full-Stack Web App
            </span>
          </div>
        </div>
      </section>

      {/* Body */}
      <main className="section-padding py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Main content */}
          <div className="lg:col-span-7 space-y-16">
            {/* Overview */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="block w-8 h-px bg-ice/40" />
                <span className="text-xs tracking-widest uppercase text-ice/50">Overview</span>
              </div>
              <p className="text-platinum-dim leading-relaxed text-lg font-light">
                Vinewood District needed more than a website — they needed a full digital operation.
                I built a multi-page platform covering dancer profiles with individual pages, a gallery
                system, event listings, a news/blog, a merch marketplace with cart, a private show
                booking system with form submissions, a staff application portal, and an admin login
                panel. Dark, neon-lit aesthetic built to match the venue&apos;s identity on Vinewood
                Boulevard.
              </p>
            </div>

            {/* Scope */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="block w-8 h-px bg-ice/40" />
                <span className="text-xs tracking-widest uppercase text-ice/50">Scope</span>
              </div>
              <ul className="space-y-3">
                {scope.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-red-500/60 mt-1 text-xs shrink-0">✦</span>
                    <span className="text-platinum-dim leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            {/* Tech stack */}
            <div className="border border-border-dim bg-void-surface p-7">
              <div className="text-xs tracking-widest uppercase text-platinum-dim/40 mb-5">
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs tracking-wide border border-border-subtle text-platinum-dim/70 px-3 py-1.5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Tier */}
            <div className="border border-red-900/30 bg-red-950/10 p-7">
              <div className="text-xs tracking-widest uppercase text-platinum-dim/40 mb-3">
                Pricing Tier
              </div>
              <div className="text-lg font-light text-platinum">
                E-Commerce + Database
              </div>
              <div className="text-2xl font-light text-red-400 mt-1 tabular-nums">
                $500,000
              </div>
            </div>

            {/* Back / CTA */}
            <div className="border border-border-dim bg-void-surface p-7 space-y-4">
              <p className="text-sm text-platinum-dim leading-relaxed">
                Need something like this built for your business?
              </p>
              <Link
                href="/#contact"
                className="group flex items-center gap-3 bg-ice text-void text-xs font-medium tracking-widest uppercase px-6 py-3.5 hover:bg-ice-glow transition-all duration-300 w-fit"
              >
                Get a Quote <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer strip */}
      <div className="section-padding py-10 border-t border-border-dim">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/#work"
            className="text-xs tracking-widest uppercase text-platinum-dim/40 hover:text-ice transition-colors duration-300"
          >
            ← Back to Work
          </Link>
          <Link
            href="/work/blossom-breweries"
            className="text-xs tracking-widest uppercase text-platinum-dim/40 hover:text-ice transition-colors duration-300"
          >
            Next: Blossom Breweries →
          </Link>
        </div>
      </div>
    </div>
  )
}
