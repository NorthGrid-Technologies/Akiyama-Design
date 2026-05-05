'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const navLinks = [
  { label: 'Work', href: '/#work', section: 'work' },
  { label: 'Clients', href: '/#clients', section: 'clients' },
  { label: 'Services', href: '/#services', section: 'services' },
  { label: 'Process', href: '/#process', section: 'process' },
  { label: 'Contact', href: '/#contact', section: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Active section tracking
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.section)
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-void/90 backdrop-blur-md border-b border-border-dim'
            : 'bg-transparent'
        }`}
      >
        <nav className="section-padding flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <span
              className="text-xs tracking-widest uppercase text-platinum-dim group-hover:text-platinum transition-colors duration-300"
              style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
            >
              秋山
            </span>
            <span className="text-sm font-medium tracking-widest uppercase text-platinum">
              AKIYAMA STUDIO
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-xs tracking-widest uppercase transition-colors duration-300 link-underline ${
                  activeSection === link.section
                    ? 'text-ice'
                    : 'text-platinum-dim hover:text-ice'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#contact"
              className="text-xs tracking-widest uppercase border border-ice/30 text-ice px-5 py-2 hover:bg-ice/10 transition-all duration-300"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 z-[51] relative"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-5 h-px transition-all duration-300 ${
                menuOpen ? 'bg-ice rotate-45 translate-y-2' : 'bg-platinum'
              }`}
            />
            <span
              className={`block w-5 h-px transition-all duration-300 ${
                menuOpen ? 'opacity-0' : 'bg-platinum'
              }`}
            />
            <span
              className={`block w-5 h-px transition-all duration-300 ${
                menuOpen ? 'bg-ice -rotate-45 -translate-y-2' : 'bg-platinum'
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-0 z-40 bg-void/98 backdrop-blur-xl flex flex-col items-center justify-center gap-9"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.3, ease: 'easeOut' }}
                onClick={() => setMenuOpen(false)}
                className={`text-2xl font-light tracking-[0.15em] uppercase transition-colors duration-300 ${
                  activeSection === link.section
                    ? 'text-ice'
                    : 'text-platinum-dim'
                }`}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="/#contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.07 + 0.05, duration: 0.3, ease: 'easeOut' }}
              onClick={() => setMenuOpen(false)}
              className="mt-2 text-xs tracking-widest uppercase border border-ice/30 text-ice px-10 py-3.5 hover:bg-ice/10 transition-all duration-300"
            >
              Hire Me
            </motion.a>

            {/* JP accent */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute bottom-12 text-[8rem] leading-none select-none pointer-events-none"
              style={{
                fontFamily: 'var(--font-noto-serif-jp)',
                color: 'rgba(168,212,230,0.04)',
                fontWeight: 200,
              }}
              aria-hidden
            >
              道
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
