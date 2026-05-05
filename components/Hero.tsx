'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const bgLayerRef = useRef<HTMLDivElement>(null)

  // Fade-in on mount
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const timer = setTimeout(() => el.classList.add('opacity-100'), 80)
    return () => clearTimeout(timer)
  }, [])

  // Parallax on bg layer — rAF loop
  useEffect(() => {
    let rafId: number
    const bg = bgLayerRef.current
    if (!bg) return

    const tick = () => {
      const scrollY = window.scrollY
      bg.style.transform = `translateY(${scrollY * 0.3}px)`
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden opacity-0 transition-opacity duration-1000"
    >
      {/* Parallax background layer (moves at 0.3x scroll speed) */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
        style={{ top: '-20%', height: '140%' }}
      >
        <div
          className="hero-orb absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168,212,230,0.07) 0%, transparent 70%)',
          }}
        />
        <div
          className="hero-orb-2 absolute bottom-1/3 left-1/3 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168,212,230,0.04) 0%, transparent 70%)',
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(168,212,230,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(168,212,230,0.4) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      {/* Static decorative lines — not parallaxed */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ice/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ice/10 to-transparent" />
      <div className="absolute top-20 bottom-20 left-1/2 w-px bg-gradient-to-b from-transparent via-ice/5 to-transparent hidden xl:block" />

      {/* Text content — scrolls at normal speed */}
      <div className="section-padding w-full pt-32 pb-20 relative z-10">
        <div className="max-w-5xl">
          {/* Eyebrow */}
          <div
            className="flex items-center gap-4 mb-12"
            style={{ animation: 'fadeInUp 0.8s ease 0.1s both' }}
          >
            <span className="deco-line" />
            <span
              className="text-xs tracking-widest-xl uppercase text-ice/60"
              style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
            >
              ウェブデザイン · ロスサントス
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="text-[clamp(3rem,8vw,7rem)] font-light leading-[0.95] tracking-tight text-platinum mb-6"
            style={{ animation: 'fadeInUp 0.8s ease 0.25s both' }}
          >
            <span className="block">YUKI</span>
            <span
              className="block text-gradient"
              style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 200 }}
            >
              AKIYAMA.
            </span>
          </h1>

          {/* Tagline */}
          <p
            className="text-[clamp(1rem,2.5vw,1.5rem)] font-light text-platinum-dim max-w-xl leading-relaxed mb-4"
            style={{ animation: 'fadeInUp 0.8s ease 0.4s both' }}
          >
            I build sites that make your competition{' '}
            <span className="text-ice">irrelevant.</span>
          </p>
          <p
            className="text-sm text-platinum-dim/60 tracking-wide max-w-md mb-14"
            style={{ animation: 'fadeInUp 0.8s ease 0.5s both' }}
          >
            Web design &amp; development studio. Los Santos, San Andreas.
            <br />
            No templates. No hand-holding. Just results.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row flex-wrap gap-4"
            style={{ animation: 'fadeInUp 0.8s ease 0.6s both' }}
          >
            <a
              href="/#work"
              className="group flex items-center justify-center gap-3 bg-ice text-void text-xs font-medium tracking-widest uppercase px-7 py-4 hover:bg-ice-glow transition-all duration-300 w-full sm:w-auto"
            >
              <span>See My Work</span>
              <span className="text-base group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </a>
            <a
              href="/#contact"
              className="flex items-center justify-center gap-3 border border-ice/30 text-ice text-xs tracking-widest uppercase px-7 py-4 hover:bg-ice/8 hover:border-ice/50 transition-all duration-300 w-full sm:w-auto"
            >
              Get a Quote
            </a>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap gap-10 mt-20 pt-10 border-t border-border-dim"
            style={{ animation: 'fadeInUp 0.8s ease 0.75s both' }}
          >
            {[
              { value: '3', label: 'Projects Shipped' },
              { value: '$1.35M+', label: 'In Client Revenue' },
              { value: '100%', label: 'Satisfaction Rate' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-light text-platinum tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-platinum-dim tracking-widest uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Corner JP text */}
        <div
          className="absolute bottom-12 right-8 md:right-16 text-right hidden md:block"
          style={{ animation: 'fadeInUp 0.8s ease 1s both' }}
        >
          <span
            className="text-xs text-ice/20 tracking-widest"
            style={{
              fontFamily: 'var(--font-noto-serif-jp)',
              writingMode: 'vertical-rl',
            }}
          >
            東京 → ロスサントス
          </span>
        </div>
      </div>
    </section>
  )
}
