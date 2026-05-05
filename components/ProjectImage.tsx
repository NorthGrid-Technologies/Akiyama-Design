'use client'

import Image from 'next/image'
import { useState } from 'react'

interface ProjectImageProps {
  src: string
  alt: string
  gradient: string
  accentColor: string
  jp: string
  className?: string
}

/**
 * Attempts to load the project cover image.
 * Falls back to the gradient placeholder if the file is missing or fails.
 *
 * Replace cover.png in /public/projects/[project-name]/ with your screenshot.
 */
export default function ProjectImage({
  src,
  alt,
  gradient,
  accentColor,
  jp,
  className = '',
}: ProjectImageProps) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* Gradient base — always rendered so it shows instantly and acts as fallback */}
      <div
        className="absolute inset-0"
        style={{ background: gradient }}
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 35% 45%, ${accentColor} 0%, transparent 65%)`,
        }}
        aria-hidden
      />

      {/* JP watermark — shown only when falling back */}
      {failed && (
        <div
          className="absolute bottom-3 right-4 text-5xl leading-none select-none pointer-events-none"
          style={{
            fontFamily: 'var(--font-noto-serif-jp)',
            color: 'rgba(255,255,255,0.06)',
            fontWeight: 200,
          }}
          aria-hidden
        >
          {jp}
        </div>
      )}

      {/* Replace cover.png in /public/projects/[project-name]/ with your screenshot */}
      {!failed && (
        /* Padding wrapper so the image never touches the edges */
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="relative w-full h-full">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-contain object-center"
              onError={() => setFailed(true)}
              priority={false}
            />
          </div>
        </div>
      )}
    </div>
  )
}
