'use client'

import { useEffect, useRef } from 'react'

const clients = [
  { name: 'VINEWOOD DISTRICT', jp: '夜の街' },
  { name: 'BLOSSOM BREWERIES', jp: '醸造所' },
  { name: 'LUX AUTOMOTIVE', jp: '高級車' },
]

export default function Clients() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.client-reveal').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0)'
            }, i * 100)
          })
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="clients"
      ref={ref}
      className="py-16 section-padding border-y border-border-dim"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-10 sm:gap-0">
          {/* Label */}
          <div
            className="client-reveal shrink-0 sm:w-40 sm:pr-10 sm:border-r sm:border-border-dim"
            style={{ opacity: 0, transform: 'translateY(12px)', transition: 'all 0.5s ease' }}
          >
            <span className="text-[10px] tracking-widest-xl uppercase text-platinum-dim/40">
              Clients
            </span>
          </div>

          {/* Client list */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center flex-1 sm:pl-10 gap-8 sm:gap-0 sm:divide-x sm:divide-border-dim">
            {clients.map((client) => (
              <div
                key={client.name}
                className="client-reveal flex-1 sm:px-10 first:sm:pl-0 last:sm:pr-0 group"
                style={{
                  opacity: 0,
                  transform: 'translateY(12px)',
                  transition: 'all 0.5s ease',
                }}
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-sm font-light tracking-widest text-platinum-dim/60 group-hover:text-platinum transition-colors duration-300">
                    {client.name}
                  </span>
                  <span
                    className="text-xs text-ice/15 group-hover:text-ice/25 transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
                  >
                    {client.jp}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
