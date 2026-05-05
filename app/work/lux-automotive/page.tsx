import Link from 'next/link'
import type { Metadata } from 'next'
import CaseStudyHeroImage from '@/components/CaseStudyHeroImage'

export const metadata: Metadata = {
  title: 'Lux Automotive — Case Study | Akiyama Studio',
  description:
    'Full-stack luxury car dealership platform serving Los Santos\'s premium vehicle market. Built by Yuki Akiyama.',
}

const tech = ['Next.js 14', 'Supabase', 'Tailwind CSS', 'Vercel']

const scope = [
  'Live vehicle inventory browsing filtered by class (Super, Sports, Muscle, SUV, Motorcycle)',
  'Real-time database-driven listings — every entry updates instantly',
  'Sell request submission system',
  'Careers page',
  'Partners page',
  'Contact page with form submission',
  'Full admin panel with authentication',
  'Clean premium aesthetic aligned to Rockford Hills clientele',
]

export default function LuxAutomotivePage() {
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
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #0a0a08 0%, #14120a 50%, #0c0c08 100%)',
          }}
        />
        {/* Replace cover.png in /public/projects/lux-automotive/ with your screenshot */}
        <CaseStudyHeroImage
          src="/projects/lux-automotive/cover.png"
          alt="Lux Automotive website screenshot"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 30% 50%, rgba(201,168,76,0.12) 0%, transparent 60%)',
          }}
        />
        <div
          className="absolute bottom-0 right-8 text-[22rem] leading-none select-none pointer-events-none"
          style={{
            fontFamily: 'var(--font-noto-serif-jp)',
            color: 'rgba(201,168,76,0.05)',
            fontWeight: 200,
          }}
        >
          車
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-4 mb-6">
            <span className="block w-12 h-px" style={{ background: 'rgba(201,168,76,0.5)' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(201,168,76,0.6)' }}>
              Automotive / E-Commerce
            </span>
          </div>
          <h1 className="text-[clamp(2.5rem,7vw,6rem)] font-light leading-[0.95] tracking-tight text-platinum mb-4">
            Lux
            <br />
            <span style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 200, color: '#c9a84c' }}>
              Automotive.
            </span>
          </h1>
          <p className="text-lg font-light text-platinum-dim max-w-xl mt-6 leading-relaxed">
            Full-stack luxury car dealership platform serving Los Santos&apos;s premium vehicle market.
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="https://luxautomotives.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-void text-xs font-medium tracking-widest uppercase px-7 py-4 transition-all duration-300 hover:brightness-110"
              style={{ background: '#c9a84c' }}
            >
              View Live Site <span className="group-hover:translate-x-1 transition-transform duration-300">↗</span>
            </a>
            <span className="inline-flex items-center border border-white/10 text-platinum-dim/50 text-xs tracking-widest uppercase px-5 py-4">
              Full Inventory Platform
            </span>
          </div>
        </div>
      </section>

      {/* Body */}
      <main className="section-padding py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-7 space-y-16">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="block w-8 h-px bg-ice/40" />
                <span className="text-xs tracking-widest uppercase text-ice/50">Overview</span>
              </div>
              <p className="text-platinum-dim leading-relaxed text-lg font-light">
                Lux Automotive is Rockford Hills&apos; premier luxury dealership. I built a complete
                platform with live vehicle inventory browsing filtered by class (Super, Sports, Muscle,
                SUV, Motorcycle), a sell request submission system, careers page, partners page, contact
                page, and a full admin panel with authentication. The inventory is database-driven —
                every listing updates in real time. Clean, premium aesthetic that matches the clientele.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="block w-8 h-px bg-ice/40" />
                <span className="text-xs tracking-widest uppercase text-ice/50">Scope</span>
              </div>
              <ul className="space-y-3">
                {scope.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 text-xs shrink-0" style={{ color: 'rgba(201,168,76,0.6)' }}>✦</span>
                    <span className="text-platinum-dim leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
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

            <div className="p-7" style={{ border: '1px solid rgba(201,168,76,0.15)', background: 'rgba(201,168,76,0.04)' }}>
              <div className="text-xs tracking-widest uppercase text-platinum-dim/40 mb-3">
                Pricing Tier
              </div>
              <div className="text-lg font-light text-platinum">E-Commerce + Database</div>
              <div className="text-2xl font-light mt-1 tabular-nums" style={{ color: '#c9a84c' }}>
                $500,000
              </div>
            </div>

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

      <div className="section-padding py-10 border-t border-border-dim">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/work/blossom-breweries"
            className="text-xs tracking-widest uppercase text-platinum-dim/40 hover:text-ice transition-colors duration-300"
          >
            ← Blossom Breweries
          </Link>
          <Link
            href="/#work"
            className="text-xs tracking-widest uppercase text-platinum-dim/40 hover:text-ice transition-colors duration-300"
          >
            Back to Work ↑
          </Link>
        </div>
      </div>
    </div>
  )
}
