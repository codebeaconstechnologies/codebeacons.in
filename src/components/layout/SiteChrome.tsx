'use client'

import { usePathname } from 'next/navigation'
import { MotionConfig } from 'framer-motion'
import FloatingContact from '@/components/layout/FloatingContact'

interface SiteChromeProps {
  navbar: React.ReactNode
  footer: React.ReactNode
  children: React.ReactNode
}

// Client-side pathname check keeps the root layout static. Reading request
// headers here forced every page to render dynamically on the Worker.
export default function SiteChrome({ navbar, footer, children }: SiteChromeProps) {
  const pathname = usePathname() ?? ''

  if (pathname.startsWith('/admin')) {
    return <>{children}</>
  }

  return (
    // reducedMotion="user" disables framer-motion transforms for visitors who
    // have "reduce motion" switched on in their OS settings.
    <MotionConfig reducedMotion="user">
      {navbar}
      <main>{children}</main>
      {footer}
      <FloatingContact />
    </MotionConfig>
  )
}
