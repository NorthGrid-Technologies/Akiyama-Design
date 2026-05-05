'use client'

import { useEffect } from 'react'

const INTERACTIVE = 'a, button, input, textarea, select, [role="button"]'

export default function CustomCursor() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(hover: none)').matches) return

    // ── Hide system cursor globally ──────────────────────────────────────
    const styleTag = document.createElement('style')
    styleTag.textContent = 'html, body, * { cursor: none !important; }'
    document.head.appendChild(styleTag)

    // ── Dot — direct child of body, top:0 left:0, move via transform only
    const dot = document.createElement('div')
    dot.setAttribute('data-cursor', 'dot')
    Object.assign(dot.style, {
      position:      'fixed',
      top:           '0',
      left:          '0',
      width:         '8px',
      height:        '8px',
      borderRadius:  '50%',
      background:    '#ffffff',
      pointerEvents: 'none',
      zIndex:        '2147483647',   // max z-index
      transform:     'translate(-100px, -100px) translate(-50%, -50%)',
    } as CSSStyleDeclaration)

    // ── Ring — direct child of body, top:0 left:0, move via transform only
    const ring = document.createElement('div')
    ring.setAttribute('data-cursor', 'ring')
    Object.assign(ring.style, {
      position:      'fixed',
      top:           '0',
      left:          '0',
      width:         '30px',
      height:        '30px',
      borderRadius:  '50%',
      border:        '1.5px solid rgba(255,255,255,0.85)',
      background:    'transparent',
      pointerEvents: 'none',
      zIndex:        '2147483647',
      // Transition ONLY the scale portion — position is always instant
      transition:    'scale 180ms ease',
      transform:     'translate(-100px, -100px) translate(-50%, -50%) scale(1)',
    } as CSSStyleDeclaration)

    // Append as direct children of <body> — never inside a transformed ancestor
    document.body.appendChild(dot)
    document.body.appendChild(ring)

    // ── State ─────────────────────────────────────────────────────────────
    let mouseX = -100
    let mouseY = -100
    let isHovering = false

    const applyTransforms = () => {
      const scale = isHovering ? 1.5 : 1
      dot.style.transform  = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`
      ring.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(${scale})`
    }

    // ── Mouse position — only source of truth for ring location ──────────
    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      applyTransforms()
    }

    // ── Hover detection — only flips isHovering, never touches position ──
    const attachHover = (el: Element) => {
      el.addEventListener('mouseenter', () => {
        isHovering = true
        ring.style.borderColor = 'rgba(168, 212, 230, 0.9)'
        applyTransforms()
      })
      el.addEventListener('mouseleave', () => {
        isHovering = false
        ring.style.borderColor = 'rgba(255,255,255,0.85)'
        applyTransforms()
      })
    }

    document.querySelectorAll(INTERACTIVE).forEach(attachHover)

    // Re-attach as new interactive elements mount
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return
          const el = node as Element
          if (el.matches?.(INTERACTIVE)) attachHover(el)
          el.querySelectorAll?.(INTERACTIVE).forEach(attachHover)
        })
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })

    window.addEventListener('mousemove', onMouseMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      mo.disconnect()
      dot.remove()
      ring.remove()
      styleTag.remove()
    }
  }, [])

  return null
}
