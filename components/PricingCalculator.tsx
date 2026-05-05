'use client'

import { useEffect, useRef, useState } from 'react'

const baseTiers = [
  { id: 'portfolio', label: 'Portfolio Site', price: 200000 },
  { id: 'business', label: 'Business Presence', price: 280000 },
  { id: 'brand', label: 'Brand Experience', price: 350000 },
  { id: 'webapp', label: 'Web Application', price: 420000 },
  { id: 'ecommerce', label: 'E-Commerce + Database', price: 500000 },
]

const addons = [
  { id: 'motion', label: 'Custom animations & motion design', price: 30000 },
  { id: 'cms', label: 'Admin panel / CMS', price: 40000 },
  { id: 'db', label: 'Database integration', price: 50000 },
  { id: 'discord', label: 'Discord bot integration', price: 25000 },
  { id: 'i18n', label: 'Multi-language support', price: 20000 },
  { id: 'rush', label: 'Priority turnaround (48hr)', price: 35000 },
]

function fmt(n: number) {
  return '$' + n.toLocaleString('en-US')
}

interface Props {
  onUpdate?: (tier: string, total: string) => void
  onCTAClick?: (tier: string, total: string) => void
}

export default function PricingCalculator({ onUpdate, onCTAClick }: Props) {
  const ref = useRef<HTMLElement>(null)
  const isFirstRender = useRef(true)
  const [selectedTier, setSelectedTier] = useState('brand')
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])

  const basePrice =
    baseTiers.find((t) => t.id === selectedTier)?.price ?? 350000
  const addonTotal = selectedAddons.reduce((sum, id) => {
    const addon = addons.find((a) => a.id === id)
    return sum + (addon?.price ?? 0)
  }, 0)
  const total = basePrice + addonTotal

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    )
  }

  // Notify parent on selection change (skip first render)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    onUpdate?.(selectedTier, fmt(total))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTier, selectedAddons])

  // Scroll-reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.calc-reveal').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0)'
            }, i * 80)
          })
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleCTA = (e: React.MouseEvent) => {
    e.preventDefault()
    if (onCTAClick) {
      onCTAClick(selectedTier, fmt(total))
    } else {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('calculatorTotal', fmt(total))
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section ref={ref} className="py-24 section-padding border-t border-border-dim">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className="calc-reveal mb-16"
          style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease' }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="deco-line" />
            <span className="text-xs tracking-widest uppercase text-ice/60">
              Build Your Quote
            </span>
          </div>
          <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-light text-platinum leading-tight mb-3">
            Tell me what you need.{' '}
            <span
              className="text-ice"
              style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 300 }}
            >
              I&apos;ll tell you what it costs.
            </span>
          </h2>
          <p className="text-sm text-platinum-dim/60">
            Select a base tier, add what you need. Price updates instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left — options */}
          <div className="lg:col-span-7 space-y-8">
            {/* Base tier */}
            <div
              className="calc-reveal"
              style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease' }}
            >
              <div className="text-xs tracking-widest uppercase text-platinum-dim/50 mb-4">
                01 — Base Tier
              </div>
              <div className="space-y-2">
                {baseTiers.map((tier) => (
                  <label
                    key={tier.id}
                    className={`flex items-center justify-between p-4 border transition-all duration-200 group cursor-pointer ${
                      selectedTier === tier.id
                        ? 'border-ice/30 bg-ice/5'
                        : 'border-border-dim bg-void-surface hover:border-border-subtle'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all duration-200 ${
                          selectedTier === tier.id
                            ? 'border-ice bg-ice/20'
                            : 'border-platinum-dim/30'
                        }`}
                      >
                        {selectedTier === tier.id && (
                          <div className="w-1.5 h-1.5 rounded-full bg-ice" />
                        )}
                      </div>
                      <input
                        type="radio"
                        name="tier"
                        value={tier.id}
                        checked={selectedTier === tier.id}
                        onChange={() => setSelectedTier(tier.id)}
                        className="sr-only"
                      />
                      <span
                        className={`text-sm transition-colors duration-200 ${
                          selectedTier === tier.id
                            ? 'text-platinum'
                            : 'text-platinum-dim'
                        }`}
                      >
                        {tier.label}
                      </span>
                    </div>
                    <span
                      className={`text-sm font-light tabular-nums transition-colors duration-200 ${
                        selectedTier === tier.id ? 'text-ice' : 'text-platinum-dim/50'
                      }`}
                    >
                      {fmt(tier.price)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div
              className="calc-reveal"
              style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease' }}
            >
              <div className="text-xs tracking-widest uppercase text-platinum-dim/50 mb-4">
                02 — Add-Ons
              </div>
              <div className="space-y-2">
                {addons.map((addon) => {
                  const active = selectedAddons.includes(addon.id)
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-center justify-between p-4 border transition-all duration-200 cursor-pointer ${
                        active
                          ? 'border-ice/30 bg-ice/5'
                          : 'border-border-dim bg-void-surface hover:border-border-subtle'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 border flex items-center justify-center transition-all duration-200 ${
                            active
                              ? 'border-ice bg-ice/20'
                              : 'border-platinum-dim/30'
                          }`}
                        >
                          {active && (
                            <span className="text-ice text-xs leading-none">✓</span>
                          )}
                        </div>
                        <input
                          type="checkbox"
                          checked={active}
                          onChange={() => toggleAddon(addon.id)}
                          className="sr-only"
                        />
                        <span
                          className={`text-sm transition-colors duration-200 ${
                            active ? 'text-platinum' : 'text-platinum-dim'
                          }`}
                        >
                          {addon.label}
                        </span>
                      </div>
                      <span
                        className={`text-sm font-light tabular-nums transition-colors duration-200 ${
                          active ? 'text-ice' : 'text-platinum-dim/50'
                        }`}
                      >
                        +{fmt(addon.price)}
                      </span>
                    </label>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right — total display */}
          <div className="lg:col-span-5">
            <div
              className="calc-reveal sticky top-28"
              style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease' }}
            >
              <div className="border border-border-subtle bg-void-surface p-8">
                <div
                  className="text-6xl font-light text-ice/6 mb-6 select-none"
                  style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 200 }}
                >
                  見積
                </div>

                <div className="text-xs tracking-widest uppercase text-platinum-dim/40 mb-2">
                  Your Estimated Project
                </div>

                <div
                  className="text-[clamp(2rem,5vw,3.5rem)] font-light text-platinum tracking-tight leading-none mb-8 tabular-nums transition-all duration-300"
                  key={total}
                >
                  {fmt(total)}
                </div>

                {/* Breakdown */}
                <div className="space-y-3 pb-6 border-b border-border-dim mb-6">
                  <div className="flex justify-between text-xs">
                    <span className="text-platinum-dim/60">
                      {baseTiers.find((t) => t.id === selectedTier)?.label}
                    </span>
                    <span className="text-platinum-dim tabular-nums">
                      {fmt(basePrice)}
                    </span>
                  </div>
                  {selectedAddons.map((id) => {
                    const addon = addons.find((a) => a.id === id)
                    if (!addon) return null
                    return (
                      <div key={id} className="flex justify-between text-xs">
                        <span className="text-platinum-dim/60">{addon.label}</span>
                        <span className="text-ice/70 tabular-nums">
                          +{fmt(addon.price)}
                        </span>
                      </div>
                    )
                  })}
                </div>

                <p className="text-xs text-platinum-dim/40 leading-relaxed mb-8">
                  Fixed quote. No hidden fees. Scope changes discussed before
                  they&apos;re billed.
                </p>

                <button
                  onClick={handleCTA}
                  className="group flex items-center justify-center gap-3 w-full bg-ice text-void text-xs font-medium tracking-widest uppercase py-4 hover:bg-ice-glow transition-all duration-300"
                >
                  <span>Ready? Let&apos;s Talk.</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
