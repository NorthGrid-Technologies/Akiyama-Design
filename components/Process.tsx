'use client'

import { useEffect, useRef } from 'react'

const steps = [
  {
    number: '01',
    jp: '発見',
    title: 'Discovery',
    description:
      "You tell me what you need. I ask the questions most clients haven't thought of yet. We align on scope, timeline, and exactly what success looks like. No ambiguity.",
  },
  {
    number: '02',
    jp: 'デザイン',
    title: 'Design',
    description:
      "I work fast. You'll see a concept within the first week — not a mood board, an actual direction. One round of feedback. Two maximum. Then we move.",
  },
  {
    number: '03',
    jp: '構築',
    title: 'Build',
    description:
      "I write the code. Real code — Next.js, Tailwind, whatever the project calls for. You get progress updates. Not daily. When there's something worth seeing.",
  },
  {
    number: '04',
    jp: '起動',
    title: 'Launch',
    description:
      "We test it. I deploy it. You get the keys and a handoff document that actually tells you how to use your own site. Then I'm done — unless you want to keep me on retainer.",
  },
]

export default function Process() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.step-reveal').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0)'
            }, i * 150)
          })
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="process" ref={ref} className="py-32 md:py-48 section-padding">
      {/* Full-width container with left accent */}
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <span className="deco-line" />
            <span className="text-xs tracking-widest uppercase text-ice/60">
              How It Works
            </span>
          </div>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-light text-platinum leading-tight">
            The{' '}
            <span
              className="text-ice"
              style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 300 }}
            >
              process.
            </span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-[2.5rem] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-ice/10 to-transparent hidden md:block" />

          <div className="space-y-1">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="step-reveal grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start group"
                style={{
                  opacity: 0,
                  transform: 'translateY(20px)',
                  transition: 'opacity 0.6s ease, transform 0.6s ease',
                  paddingBottom: i < steps.length - 1 ? '4rem' : 0,
                }}
              >
                {/* Step number column */}
                <div className="md:col-span-2 flex items-center gap-4 md:flex-col md:items-start">
                  <div className="relative w-12 h-12 shrink-0 flex items-center justify-center border border-border-subtle bg-void-surface group-hover:border-ice/20 transition-colors duration-300">
                    <span className="text-xs font-medium text-platinum-dim group-hover:text-ice transition-colors duration-300">
                      {step.number}
                    </span>
                  </div>
                  <span
                    className="text-sm text-ice/20 hidden md:block"
                    style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
                  >
                    {step.jp}
                  </span>
                </div>

                {/* Content column */}
                <div className="md:col-span-10 pb-4 border-b border-border-dim group-hover:border-border-subtle transition-colors duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-xl font-light text-platinum group-hover:text-ice transition-colors duration-300">
                      {step.title}
                    </h3>
                    <span
                      className="text-sm text-ice/20 md:hidden"
                      style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
                    >
                      {step.jp}
                    </span>
                  </div>
                  <p className="text-platinum-dim leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom callout */}
        <div className="mt-20 p-8 border border-border-subtle bg-void-surface/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-platinum font-light text-lg mb-1">
              Typical turnaround: 2–4 weeks.
            </p>
            <p className="text-sm text-platinum-dim">
              Depends on scope and how fast you are with feedback.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 text-xs tracking-widest uppercase border border-ice/30 text-ice px-7 py-3.5 hover:bg-ice/10 transition-all duration-300"
          >
            Start a Project
          </a>
        </div>
      </div>
    </section>
  )
}
