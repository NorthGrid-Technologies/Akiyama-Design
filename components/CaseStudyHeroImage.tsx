'use client'

import Image from 'next/image'
import { useState } from 'react'

interface CaseStudyHeroImageProps {
  src: string
  alt: string
}

/**
 * Loads the project screenshot as a full hero background.
 * Silently hides itself if the file is missing — the page's own
 * gradient background shows through as the fallback.
 *
 * Replace cover.png in /public/projects/[project-name]/ with your screenshot.
 */
export default function CaseStudyHeroImage({ src, alt }: CaseStudyHeroImageProps) {
  const [failed, setFailed] = useState(false)
  if (failed) return null

  return (
    /* Padding wrapper — image is contained and centred, never clipped */
    <div className="absolute inset-0 flex items-center justify-center p-16 md:p-24">
      <div className="relative w-full h-full">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className="object-contain object-center opacity-30"
          onError={() => setFailed(true)}
          priority
        />
      </div>
    </div>
  )
}
