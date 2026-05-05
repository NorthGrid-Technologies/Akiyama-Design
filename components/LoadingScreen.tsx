'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAME = 'YUKI AKIYAMA'

export default function LoadingScreen() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!sessionStorage.getItem('akiyama-loaded')) {
      setShow(true)
      sessionStorage.setItem('akiyama-loaded', '1')
      const timer = setTimeout(() => setShow(false), 2300)
      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeIn' }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-void"
          aria-hidden="true"
        >
          {/* Letter-by-letter name */}
          <div className="flex">
            {NAME.split('').map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.3, ease: 'easeOut' }}
                className={`text-[clamp(1.8rem,5vw,3.2rem)] font-light tracking-[0.25em] text-platinum${char === ' ' ? ' w-5' : ''}`}
              >
                {char === ' ' ? ' ' : char}
              </motion.span>
            ))}
          </div>

          {/* Studio subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.4 }}
            className="text-[10px] tracking-[0.55em] uppercase text-ice/40 mt-3"
            style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
          >
            AKIYAMA STUDIO
          </motion.div>

          {/* Line draw */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.3, duration: 0.5, ease: 'easeOut' }}
            className="mt-6 h-px bg-ice/25 origin-left"
            style={{ width: 72 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
