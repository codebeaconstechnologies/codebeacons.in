'use client'

import { usePathname } from 'next/navigation'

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
    <>
      {navbar}
      <main>{children}</main>
      {footer}
    </>
  )
}
