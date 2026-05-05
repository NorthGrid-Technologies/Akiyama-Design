'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import ProjectImage from '@/components/ProjectImage'

const projects = [
  {
    number: '01',
    name: 'Vinewood District',
    slug: 'vinewood-district',
    category: 'Nightlife & Entertainment',
    tag: 'Full-Stack Web App',
    description:
      'Complete brand platform for Los Santos\'s most iconic adult entertainment venue.',
    gradient: 'linear-gradient(135deg, #1a0000 0%, #2d0008 50%, #0a0008 100%)',
    accentColor: 'rgba(255, 34, 68, 0.18)',
    borderColor: 'rgba(255, 34, 68, 0.14)',
    borderHover: 'rgba(255, 34, 68, 0.28)',
    jp: '夜',
    liveUrl: 'https://vinewooddistrict.vercel.app/',
    tier: 'E-Commerce + Database',
    price: '$500,000',
  },
  {
    number: '02',
    name: 'Blossom Breweries',
    slug: 'blossom-breweries',
    category: 'F&B / Brand & E-Commerce',
    tag: 'Brand Experience + Ordering System',
    description:
      'Craft brewery brand built around Japanese spirits, storytelling, and a full ordering workflow.',
    gradient: 'linear-gradient(135deg, #1a1a0a 0%, #0d1a0a 50%, #120a0a 100%)',
    accentColor: 'rgba(232, 180, 184, 0.18)',
    borderColor: 'rgba(232, 180, 184, 0.12)',
    borderHover: 'rgba(232, 180, 184, 0.25)',
    jp: '花',
    liveUrl: 'https://blossombreweries.netlify.app/',
    tier: 'Brand Experience',
    price: '$350,000',
  },
  {
    number: '03',
    name: 'Lux Automotive',
    slug: 'lux-automotive',
    category: 'Automotive / E-Commerce',
    tag: 'Full Inventory Platform',
    description:
      'Full-stack luxury car dealership platform serving Los Santos\'s premium vehicle market.',
    gradient: 'linear-gradient(135deg, #0a0a08 0%, #14120a 50%, #0a0a06 100%)',
    accentColor: 'rgba(201, 168, 76, 0.18)',
    borderColor: 'rgba(201, 168, 76, 0.12)',
    borderHover: 'rgba(201, 168, 76, 0.25)',
    jp: '車',
    liveUrl: 'https://luxautomotives.vercel.app/',
    tier: 'E-Commerce + Database',
    price: '$500,000',
  },
]

export default function Portfolio() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.card-reveal').forEach((el, i) => {
              setTimeout(() => {
                ;(el as HTMLElement).style.opacity = '1'
                ;(el as HTMLElement).style.transform = 'translateY(0)'
              }, i * 140)
            })
          }
        })
      },
      { threshold: 0.08 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="work" ref={ref} className="py-32 md:py-48 section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="deco-line" />
              <span className="text-xs tracking-widest uppercase text-ice/60">
                Selected Work
              </span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-light text-platinum leading-tight">
              Projects I&apos;ve{' '}
              <span
                className="text-ice"
                style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 300 }}
              >
                shipped.
              </span>
            </h2>
          </div>
          <p className="text-sm text-platinum-dim max-w-xs leading-relaxed">
            Every project in here was built from scratch, to spec, for a real
            business with real needs.
          </p>
        </div>

        {/* Project grid — 3 equal columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={project.number}
              className="card-reveal group relative flex flex-col overflow-hidden transition-all duration-500"
              style={{
                opacity: 0,
                transform: 'translateY(28px)',
                transition:
                  'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.4s ease',
                border: `1px solid ${project.borderColor}`,
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLDivElement).style.borderColor =
                  project.borderHover
                ;(e.currentTarget as HTMLDivElement).style.boxShadow =
                  `0 0 40px ${project.accentColor}`
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLDivElement).style.borderColor =
                  project.borderColor
                ;(e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
              }}
            >
              {/* Cover image with gradient fallback */}
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* Replace cover.png in /public/projects/[project-name]/ with your screenshot */}
                <ProjectImage
                  src={`/projects/${project.slug}/cover.png`}
                  alt={project.name}
                  gradient={project.gradient}
                  accentColor={project.accentColor}
                  jp={project.jp}
                  className="absolute inset-0"
                />

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                {/* Corner marks */}
                <div className="absolute top-3 left-3 w-4 h-4 border-l border-t border-white/10 group-hover:border-white/25 transition-colors duration-300 z-10" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-r border-b border-white/10 group-hover:border-white/25 transition-colors duration-300 z-10" />

                {/* Live badge */}
                <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400/80 animate-pulse" />
                  <span className="text-[9px] tracking-widest uppercase text-white/50">
                    Live
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="flex-1 p-6 bg-void-surface flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[10px] tracking-widest uppercase text-platinum-dim/40 mb-1">
                      {project.number}
                    </div>
                    <h3 className="text-base font-medium text-platinum group-hover:text-ice transition-colors duration-300 leading-snug">
                      {project.name}
                    </h3>
                  </div>
                  <span className="tag-pill shrink-0 text-[10px]">{project.tag}</span>
                </div>

                <p className="text-xs text-platinum-dim leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tier badge */}
                <div className="text-[10px] tracking-widest uppercase text-platinum-dim/35 pt-3 border-t border-border-dim">
                  {project.tier} — {project.price}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-ice/60 hover:text-ice transition-colors duration-300 link-underline"
                  >
                    Case Study <span className="text-sm">→</span>
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] tracking-widest uppercase text-platinum-dim/40 hover:text-platinum-dim transition-colors duration-300"
                  >
                    ↗ Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
