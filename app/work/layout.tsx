import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: '%s | Akiyama Studio',
    default: 'Work | Akiyama Studio',
  },
}

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
