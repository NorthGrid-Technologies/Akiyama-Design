'use client'

import { useState, useEffect, useRef } from 'react'

const FORMSPREE_URL = 'https://formspree.io/f/PLACEHOLDER_ID'

const projectTypes = [
  'Portfolio Site — $200,000',
  'Business Presence — $280,000',
  'Brand Experience — $350,000',
  'Web Application — $420,000',
  'E-Commerce + Database — $500,000',
  "Not sure yet — let's talk",
]

const tierToProjectType: Record<string, string> = {
  portfolio: 'Portfolio Site — $200,000',
  business: 'Business Presence — $280,000',
  brand: 'Brand Experience — $350,000',
  webapp: 'Web Application — $420,000',
  ecommerce: 'E-Commerce + Database — $500,000',
}

type Status = 'idle' | 'submitting' | 'success' | 'error'

interface ContactProps {
  prefill?: { tier: string; total: string } | null
}

export default function Contact({ prefill }: ContactProps) {
  const ref = useRef<HTMLElement>(null)
  const prevPrefillRef = useRef<{ tier: string; total: string } | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [prefillPulse, setPrefillPulse] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    projectType: '',
    budget: '',
    message: '',
  })

  // Apply prefill when it changes
  useEffect(() => {
    if (!prefill) return
    if (
      prevPrefillRef.current?.tier === prefill.tier &&
      prevPrefillRef.current?.total === prefill.total
    )
      return
    prevPrefillRef.current = prefill

    setFormData((prev) => ({
      ...prev,
      budget: prefill.total,
      projectType: tierToProjectType[prefill.tier] ?? prev.projectType,
    }))

    setPrefillPulse(true)
    const t = setTimeout(() => setPrefillPulse(false), 1000)
    return () => clearTimeout(t)
  }, [prefill])

  // Scroll-reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.contact-reveal').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0)'
            }, i * 120)
          })
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const prefillClass = prefillPulse ? 'form-input--prefilled' : ''

  return (
    <section id="contact" ref={ref} className="py-32 md:py-48 section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Left — info */}
          <div className="lg:col-span-5 space-y-10">
            <div
              className="contact-reveal"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="deco-line" />
                <span className="text-xs tracking-widest uppercase text-ice/60">
                  Get In Touch
                </span>
              </div>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-light text-platinum leading-tight mb-6">
                Got a project?
                <br />
                <span
                  className="text-ice"
                  style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 300 }}
                >
                  Tell me about it.
                </span>
              </h2>
              <p className="text-platinum-dim leading-relaxed">
                I read every message personally. If your project is a good fit,
                I&apos;ll reply within 24 hours with a brief take and next steps.
                If it&apos;s not — I&apos;ll tell you that too.
              </p>
            </div>

            <div
              className="contact-reveal space-y-6 pt-10 border-t border-border-dim"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              <div>
                <div className="text-xs tracking-widest uppercase text-platinum-dim/50 mb-1">
                  Based In
                </div>
                <div className="text-platinum font-light">Los Santos, San Andreas</div>
              </div>
              <div>
                <div className="text-xs tracking-widest uppercase text-platinum-dim/50 mb-1">
                  Availability
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400/70 animate-pulse-slow" />
                  <span className="text-platinum font-light">Taking new projects</span>
                </div>
              </div>
              <div>
                <div className="text-xs tracking-widest uppercase text-platinum-dim/50 mb-2">
                  Response Time
                </div>
                <div className="text-platinum font-light">Within 24 hours</div>
              </div>
            </div>

            <div
              className="contact-reveal"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              <div
                className="text-7xl font-light select-none"
                style={{
                  fontFamily: 'var(--font-noto-serif-jp)',
                  color: 'rgba(168, 212, 230, 0.06)',
                  fontWeight: 200,
                }}
              >
                連絡
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-7">
            <div
              className="contact-reveal border border-border-dim bg-void-surface p-8 md:p-10"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                  <div
                    className="text-5xl mb-6 text-ice/30"
                    style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
                  >
                    送信
                  </div>
                  <h3 className="text-xl font-light text-platinum mb-3">
                    Got it. I&apos;ll be in touch.
                  </h3>
                  <p className="text-sm text-platinum-dim max-w-xs">
                    Usually within 24 hours. Don&apos;t follow up before then —
                    I don&apos;t miss emails.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs tracking-widest uppercase text-platinum-dim/60">
                        Your Name <span className="text-ice/60">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="First Last"
                        className="form-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs tracking-widest uppercase text-platinum-dim/60">
                        Business Name
                      </label>
                      <input
                        type="text"
                        name="business"
                        value={formData.business}
                        onChange={handleChange}
                        placeholder="Your Company"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs tracking-widest uppercase text-platinum-dim/60">
                        Project Type <span className="text-ice/60">*</span>
                      </label>
                      <select
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className={`form-input appearance-none cursor-pointer transition-all duration-500 ${prefillClass}`}
                      >
                        <option value="" disabled>
                          Select a tier
                        </option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs tracking-widest uppercase text-platinum-dim/60">
                        Budget Range
                      </label>
                      <input
                        type="text"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        placeholder="e.g. $350,000"
                        className={`form-input transition-all duration-500 ${prefillClass}`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs tracking-widest uppercase text-platinum-dim/60">
                      Tell Me About Your Project <span className="text-ice/60">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="What are you building? What's the goal? What's the timeline?"
                      className="form-input resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-xs text-red-400/70 border border-red-900/30 bg-red-950/20 px-4 py-3">
                      Something went wrong. Try again or reach out directly.
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-platinum-dim/40">
                      No agencies. No junior devs. Just me.
                    </p>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="group flex items-center gap-3 bg-ice text-void text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-ice-glow transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto justify-center"
                    >
                      <span>
                        {status === 'submitting' ? 'Sending…' : 'Send Message'}
                      </span>
                      {status !== 'submitting' && (
                        <span className="group-hover:translate-x-1 transition-transform duration-300">
                          →
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
