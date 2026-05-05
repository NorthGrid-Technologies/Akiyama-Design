'use client'

import { useEffect, useRef } from 'react'

const tiers = [
  {
    number: '01',
    name: 'Portfolio Site',
    price: '$200,000',
    description: 'Single-page showcase. Clean, fast, memorable.',
    features: [
      'Single-page layout',
      'Mobile responsive',
      'Contact form integration',
      'Performance optimized',
    ],
    recommended: false,
    jp: '一',
  },
  {
    number: '02',
    name: 'Business Presence',
    price: '$280,000',
    description: 'Multi-page site. About, services, contact.',
    features: [
      'Up to 5 pages',
      'Custom navigation',
      'SEO foundation',
      'Analytics setup',
      'Social links',
    ],
    recommended: false,
    jp: '二',
  },
  {
    number: '03',
    name: 'Brand Experience',
    price: '$350,000',
    description: 'Full brand-aligned site with animations and custom UI.',
    features: [
      'Everything in Tier 02',
      'Framer Motion animations',
      'Custom UI components',
      'Brand identity integration',
      'Extended page count',
    ],
    recommended: true,
    jp: '三',
  },
  {
    number: '04',
    name: 'Web Application',
    price: '$420,000',
    description: 'Interactive app with auth, user accounts, dashboards.',
    features: [
      'Full authentication flow',
      'User account system',
      'Data dashboard',
      'Database integration',
      'API endpoints',
    ],
    recommended: false,
    jp: '四',
  },
  {
    number: '05',
    name: 'E-Commerce + Database',
    price: '$500,000',
    description: 'Full store with product DB, cart, checkout, admin panel.',
    features: [
      'Product database',
      'Cart & checkout flow',
      'Admin panel',
      'Inventory management',
      'Payment integration',
    ],
    recommended: false,
    jp: '五',
  },
]

export default function Services() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.tier-reveal').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0)'
            }, i * 100)
          })
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={ref} className="py-32 md:py-48 section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <span className="deco-line" />
            <span className="text-xs tracking-widest uppercase text-ice/60">
              Services & Pricing
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-light text-platinum leading-tight">
              What it{' '}
              <span
                className="text-ice"
                style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 300 }}
              >
                costs.
              </span>
            </h2>
            <p className="text-sm text-platinum-dim max-w-sm leading-relaxed">
              Fixed pricing. No surprises. Scope changes are discussed upfront —
              not billed retroactively.
            </p>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
          {tiers.map((tier) => (
            <div
              key={tier.number}
              className={`tier-reveal relative flex flex-col p-7 transition-all duration-500 ${
                tier.recommended
                  ? 'bg-void-surface pricing-recommended'
                  : 'bg-void-surface card-hover border border-border-dim'
              }`}
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease, border-color 0.4s ease, box-shadow 0.4s ease',
              }}
            >
              {/* Recommended badge */}
              {tier.recommended && (
                <div className="absolute -top-px left-1/2 -translate-x-1/2 bg-ice text-void text-[10px] tracking-widest uppercase font-medium px-4 py-1">
                  Recommended
                </div>
              )}

              {/* Top */}
              <div className="flex items-start justify-between mb-6">
                <span
                  className="text-3xl font-light text-ice/15"
                  style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
                >
                  {tier.jp}
                </span>
                <span className="text-[10px] tracking-widest text-platinum-dim/50">
                  {tier.number}
                </span>
              </div>

              {/* Name & price */}
              <div className="mb-4">
                <h3
                  className={`text-sm font-medium tracking-wide mb-3 ${
                    tier.recommended ? 'text-ice' : 'text-platinum'
                  }`}
                >
                  {tier.name}
                </h3>
                <div className="text-2xl font-light text-platinum tracking-tight">
                  {tier.price}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-platinum-dim leading-relaxed mb-6 pb-6 border-b border-border-dim">
                {tier.description}
              </p>

              {/* Features */}
              <ul className="space-y-2.5 flex-1">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span
                      className={`text-xs mt-0.5 shrink-0 ${
                        tier.recommended ? 'text-ice' : 'text-ice/40'
                      }`}
                    >
                      ✦
                    </span>
                    <span className="text-xs text-platinum-dim leading-relaxed">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                className={`mt-8 block text-center text-xs tracking-widest uppercase py-3 transition-all duration-300 ${
                  tier.recommended
                    ? 'bg-ice text-void hover:bg-ice-glow'
                    : 'border border-border-subtle text-platinum-dim hover:border-ice/30 hover:text-ice'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <p className="text-xs text-platinum-dim/40 text-center mt-10 tracking-wide">
          All prices are in San Andreas dollars. Rush fees may apply for expedited
          turnarounds. Maintenance retainers available separately.
        </p>
      </div>
    </section>
  )
}
