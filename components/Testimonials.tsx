'use client'

import { useEffect, useRef } from 'react'

const testimonials = [
  {
    quote:
      'She built everything we asked for and didn\'t waste our time. The site runs the whole operation now.',
    client: 'Vinewood District',
    attribution: 'Nyx, Vinewood District',
    jp: '夜',
    accentColor: 'rgba(255, 34, 68, 0.06)',
    borderColor: 'rgba(255, 34, 68, 0.10)',
  },
  {
    quote:
      'She understood the brand immediately. I barely had to explain. The site feels like the brewery.',
    client: 'Blossom Breweries',
    attribution: 'Sakura Akiyama, Founder',
    jp: '花',
    accentColor: 'rgba(232, 180, 184, 0.06)',
    borderColor: 'rgba(232, 180, 184, 0.10)',
  },
  {
    quote:
      'Clean, fast, professional. Every piece of the inventory system works exactly how we needed.',
    client: 'Lux Automotive',
    attribution: 'Rico Rayas, Owner',
    jp: '車',
    accentColor: 'rgba(201, 168, 76, 0.06)',
    borderColor: 'rgba(201, 168, 76, 0.10)',
  },
]

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.testi-reveal').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0)'
            }, i * 150)
          })
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="testimonials" ref={ref} className="py-24 md:py-32 section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="deco-line" />
          <span className="text-xs tracking-widest uppercase text-platinum-dim/40">
            What they said.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.client}
              className="testi-reveal relative flex flex-col p-8 overflow-hidden"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s ease',
                background: `linear-gradient(135deg, #16161c 0%, #111116 100%)`,
                border: `1px solid ${t.borderColor}`,
                boxShadow: `inset 0 0 60px ${t.accentColor}`,
              }}
            >
              {/* JP background character */}
              <div
                className="absolute bottom-4 right-5 text-8xl leading-none select-none pointer-events-none"
                style={{
                  fontFamily: 'var(--font-noto-serif-jp)',
                  color: 'rgba(255,255,255,0.03)',
                  fontWeight: 200,
                }}
              >
                {t.jp}
              </div>

              {/* Opening mark */}
              <div
                className="text-4xl leading-none mb-5 font-light"
                style={{
                  fontFamily: 'var(--font-noto-serif-jp)',
                  color: 'rgba(168,212,230,0.2)',
                }}
              >
                &ldquo;
              </div>

              {/* Quote */}
              <p
                className="flex-1 text-platinum/80 leading-relaxed italic text-[0.9rem] relative z-10"
                style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 300 }}
              >
                {t.quote}
              </p>

              {/* Attribution */}
              <div className="mt-8 pt-6 border-t border-border-dim">
                <div className="text-xs font-medium tracking-widest uppercase text-platinum-dim">
                  {t.client}
                </div>
                <div className="text-[10px] tracking-wide text-platinum-dim/40 mt-1">
                  {t.attribution}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
