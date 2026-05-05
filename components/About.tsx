'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const [photoFailed, setPhotoFailed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((child, i) => {
            ;(child as HTMLElement).style.animationDelay = `${i * 0.15}s`
            ;(child as HTMLElement).style.animation = 'fadeInUp 0.8s ease forwards'
            ;(child as HTMLElement).style.opacity = '1'
          })
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} className="py-32 md:py-48 section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Left column — JP decorative */}
          <div className="lg:col-span-4 reveal opacity-0">
            <div className="relative">
              {/* Large JP character */}
              <div
                className="text-[10rem] leading-none font-light select-none pointer-events-none"
                style={{
                  fontFamily: 'var(--font-noto-serif-jp)',
                  color: 'rgba(168, 212, 230, 0.06)',
                  fontWeight: 200,
                }}
              >
                私
              </div>
              {/* Floating label */}
              <div className="absolute top-8 left-4 flex items-center gap-3">
                <span className="deco-line" />
                <span className="text-xs tracking-widest uppercase text-ice/50">
                  Who I Am
                </span>
              </div>
              {/* Portrait */}
              <div
                className="mt-6 aspect-[3/4] max-w-[260px] relative overflow-hidden"
                style={{
                  background:
                    'linear-gradient(135deg, #16161c 0%, #1a1a24 50%, #111116 100%)',
                  border: '1px solid rgba(168,212,230,0.08)',
                }}
              >
                {/* Drop your Yuki photo at /public/yuki/photo.png */}
                {!photoFailed && (
                  <Image
                    src="/yuki/photo.png"
                    alt="Yuki Akiyama"
                    fill
                    sizes="260px"
                    className="object-cover object-top"
                    onError={() => setPhotoFailed(true)}
                    priority={false}
                  />
                )}

                {/* Caption — always visible, overlaid at bottom */}
                <div className="absolute inset-0 flex items-end p-6 z-10">
                  <div
                    className={
                      photoFailed ? '' : 'bg-gradient-to-t from-black/60 to-transparent absolute inset-0'
                    }
                    aria-hidden={!photoFailed}
                  />
                  <div className="relative z-10">
                    <div
                      className={`text-3xl font-light mt-1 ${photoFailed ? 'text-ice/40' : 'text-ice/70'}`}
                      style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
                    >
                      秋山
                    </div>
                    <div className={`text-xs tracking-widest mt-1 ${photoFailed ? 'text-platinum-dim/40' : 'text-platinum-dim/60'}`}>
                      YUKI AKIYAMA
                    </div>
                  </div>
                </div>

                {/* Corner marks */}
                <div className="absolute top-3 left-3 w-4 h-4 border-l border-t border-ice/20 z-20" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-r border-b border-ice/20 z-20" />
              </div>
            </div>
          </div>

          {/* Right column — copy */}
          <div className="lg:col-span-8 space-y-10">
            <div className="reveal opacity-0">
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight text-platinum">
                I&apos;m not here to{' '}
                <span
                  className="text-ice"
                  style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 300 }}
                >
                  impress you.
                </span>
                <br />
                I&apos;m here to make your site{' '}
                <span className="text-gradient">do that.</span>
              </h2>
            </div>

            <div className="reveal opacity-0 space-y-6 text-platinum-dim leading-relaxed">
              <p className="text-lg font-light">
                I&apos;m Yuki Akiyama. Based in Los Santos. Self-taught, self-sufficient,
                and obsessed with the details that most designers skip.
              </p>
              <p>
                I work with businesses across the city — from Vinewood nightclubs
                to Rockford Hills dealerships to craft breweries in the Arts District.
                I don&apos;t use page builders, pre-made themes, or stock
                photography. Every line of code and every pixel is deliberate.
              </p>
              <p>
                If you want cheap and fast, I&apos;m not your person.
                If you want it done right, we should talk.
              </p>
            </div>

            {/* Attributes */}
            <div className="reveal opacity-0 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-border-dim">
              {[
                { jp: '精密', en: 'Precision', desc: 'Every element serves a purpose.' },
                { jp: '速度', en: 'Speed', desc: 'Fast builds. Faster sites.' },
                { jp: '独自', en: 'Original', desc: 'No templates. Ever.' },
              ].map((item) => (
                <div key={item.en} className="space-y-2">
                  <div
                    className="text-2xl font-light text-ice/30"
                    style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
                  >
                    {item.jp}
                  </div>
                  <div className="text-sm font-medium tracking-widest uppercase text-platinum">
                    {item.en}
                  </div>
                  <div className="text-xs text-platinum-dim leading-relaxed">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
