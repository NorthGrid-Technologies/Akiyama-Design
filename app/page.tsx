'use client'

import { useState, useRef, useCallback } from 'react'
import CustomCursor from '@/components/CustomCursor'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Portfolio from '@/components/Portfolio'
import Clients from '@/components/Clients'
import Testimonials from '@/components/Testimonials'
import Services from '@/components/Services'
import PricingCalculator from '@/components/PricingCalculator'
import Process from '@/components/Process'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  const [prefillData, setPrefillData] = useState<{ tier: string; total: string } | null>(null)
  const prefillActiveRef = useRef(false)

  const handleCalcUpdate = useCallback((tier: string, total: string) => {
    if (prefillActiveRef.current) {
      setPrefillData({ tier, total })
    }
  }, [])

  const handleCalcCTA = useCallback((tier: string, total: string) => {
    prefillActiveRef.current = true
    setPrefillData({ tier, total })
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }, [])

  return (
    <>
      <CustomCursor />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Clients />
        <Testimonials />
        <Services />
        <PricingCalculator onUpdate={handleCalcUpdate} onCTAClick={handleCalcCTA} />
        <Process />
        <Contact prefill={prefillData} />
      </main>
      <Footer />
    </>
  )
}
