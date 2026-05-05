import Link from 'next/link'
import type { Metadata } from 'next'
import CaseStudyHeroImage from '@/components/CaseStudyHeroImage'

export const metadata: Metadata = {
  title: 'Blossom Breweries — Case Study | Akiyama Studio',
  description:
    'Craft brewery brand built around Japanese spirits, storytelling, and a full ordering workflow. Built by Yuki Akiyama.',
}

const tech = ['HTML/CSS/JS', 'Discord.js bot integration', 'Netlify']

const scope = [
  'Animated hero section with brand identity treatment',
  'Product showcase: sake, whisky, gin, beer — grouped by Japanese category with kanji labels',
  'Founder story section',
  'Taproom photo gallery',
  'Brewing process walkthrough section',
  'Custom drink creator interactive page',
  'Full menu page',
  'Affiliates page',
  'Discord-integrated live order system',
]

export default function BlossomBreweriesPage() {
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
              'linear-gradient(135deg, #1a1a0a 0%, #0d1a0a 50%, #120a10 100%)',
          }}
        />
        {/* Replace cover.png in /public/projects/blossom-breweries/ with your screenshot */}
        <CaseStudyHeroImage
          src="/projects/blossom-breweries/cover.png"
          alt="Blossom Breweries website screenshot"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 30% 50%, rgba(232,180,184,0.12) 0%, transparent 60%)',
          }}
        />
        <div
          className="absolute bottom-0 right-8 text-[22rem] leading-none select-none pointer-events-none"
          style={{
            fontFamily: 'var(--font-noto-serif-jp)',
            color: 'rgba(232,180,184,0.04)',
            fontWeight: 200,
          }}
        >
          花
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-4 mb-6">
            <span className="block w-12 h-px" style={{ background: 'rgba(232,180,184,0.5)' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(232,180,184,0.6)' }}>
              F&B / Brand & E-Commerce
            </span>
          </div>
          <h1 className="text-[clamp(2.5rem,7vw,6rem)] font-light leading-[0.95] tracking-tight text-platinum mb-4">
            Blossom
            <br />
            <span style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 200, color: '#e8b4b8' }}>
              Breweries.
            </span>
          </h1>
          <p className="text-lg font-light text-platinum-dim max-w-xl mt-6 leading-relaxed">
            Craft brewery brand built around Japanese spirits, storytelling, and a full ordering workflow.
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="https://blossombreweries.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-void text-xs font-medium tracking-widest uppercase px-7 py-4 transition-all duration-300 hover:brightness-110"
              style={{ background: '#e8b4b8' }}
            >
              View Live Site <span className="group-hover:translate-x-1 transition-transform duration-300">↗</span>
            </a>
            <span className="inline-flex items-center border border-white/10 text-platinum-dim/50 text-xs tracking-widest uppercase px-5 py-4">
              Brand Experience + Ordering System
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
                Blossom Breweries is a Japanese craft brewery in Los Santos. I built a full brand site
                with animated hero, product showcase (sake, whisky, gin, beer — grouped by Japanese
                category with kanji labels), founder story, taproom photo gallery, brewing process
                section, a custom drink creator page, a full menu page, an affiliates page, and a
                Discord-integrated order system. The site reflects the brand&apos;s identity — patient,
                artisanal, deeply Japanese.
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
                    <span className="mt-1 text-xs shrink-0" style={{ color: 'rgba(232,180,184,0.6)' }}>✦</span>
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

            <div className="p-7" style={{ border: '1px solid rgba(232,180,184,0.15)', background: 'rgba(232,180,184,0.04)' }}>
              <div className="text-xs tracking-widest uppercase text-platinum-dim/40 mb-3">
                Pricing Tier
              </div>
              <div className="text-lg font-light text-platinum">Brand Experience</div>
              <div className="text-2xl font-light mt-1 tabular-nums" style={{ color: '#e8b4b8' }}>
                $350,000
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
            href="/work/vinewood-district"
            className="text-xs tracking-widest uppercase text-platinum-dim/40 hover:text-ice transition-colors duration-300"
          >
            ← Vinewood District
          </Link>
          <Link
            href="/work/lux-automotive"
            className="text-xs tracking-widest uppercase text-platinum-dim/40 hover:text-ice transition-colors duration-300"
          >
            Next: Lux Automotive →
          </Link>
        </div>
      </div>
    </div>
  )
}
