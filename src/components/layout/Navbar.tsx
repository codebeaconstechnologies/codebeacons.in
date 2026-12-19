'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, LayoutGrid } from 'lucide-react'
import { services } from '@/data/services'
import { toneClasses, toneCycle } from '@/components/ui/SectionTag'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services', hasMenu: true },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

const servicePaths = ['/services', '/website-development-pune', '/digital-marketing-pune']

function isLinkActive(href: string, pathname: string): boolean {
  if (href === '/') return pathname === '/'
  if (href === '/services') return servicePaths.some((p) => pathname.startsWith(p))
  return pathname.startsWith(href)
}

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const servicesRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
    setMobileServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    if (!servicesOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesOpen(false)
    }
    const onPointerDown = (e: PointerEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [servicesOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white shadow-sm shadow-slate-200/60 border-b border-slate-100'
          : 'bg-white border-b border-slate-100/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Main" className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-16 lg:h-20'}`}>
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="Code Beacons Technologies"
              width={160}
              height={48}
              className={`w-auto object-contain transition-all duration-300 ${scrolled ? 'h-12' : 'h-12 lg:h-16'}`}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = isLinkActive(link.href, pathname)
              const linkClass = `relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                isActive ? 'text-primary' : 'text-slate-600 hover:text-slate-900'
              }`

              if (!link.hasMenu) {
                return (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass} aria-current={isActive ? 'page' : undefined}>
                      {link.label}
                      {isActive && (
                        <motion.span layoutId="nav-underline" className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-primary" />
                      )}
                    </Link>
                  </li>
                )
              }

              return (
                <li
                  key={link.href}
                  ref={servicesRef}
                  className="relative flex items-center"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link href={link.href} className={`${linkClass} pr-1`} aria-current={isActive ? 'page' : undefined}>
                    {link.label}
                    {isActive && (
                      <motion.span layoutId="nav-underline" className="absolute left-3.5 right-1 -bottom-0.5 h-0.5 rounded-full bg-primary" />
                    )}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    aria-label="Show services menu"
                    className="p-1.5 rounded-md text-slate-500 hover:text-slate-900"
                  >
                    <ChevronDown size={15} className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        id="services-menu"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[40rem]"
                      >
                        <div className="rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/70 p-2 grid grid-cols-2 gap-x-1">
                          {services.map((item, i) => {
                            const Icon = item.icon
                            const tone = toneClasses[toneCycle[i % toneCycle.length]]
                            return (
                              <Link
                                key={item.id}
                                href={item.href}
                                className="group flex items-start gap-3 rounded-xl p-3 hover:bg-slate-50 focus-visible:bg-slate-50 transition-colors"
                              >
                                <span className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${tone.icon} ${tone.iconHover}`}>
                                  <Icon size={18} aria-hidden="true" />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-slate-900">{item.title}</span>
                                  <span className="block text-xs text-slate-500">{item.menuDescription}</span>
                                </span>
                              </Link>
                            )
                          })}
                          <Link
                            href="/services"
                            className="col-span-2 mt-1 flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 bg-dark-3 text-sm font-semibold text-slate-700 hover:text-primary transition-colors"
                          >
                            <LayoutGrid size={15} aria-hidden="true" /> View all services
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-slate-900 font-semibold text-sm hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all duration-200"
            >
              Get in Touch
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-y-auto max-h-[calc(100vh-4rem)]"
          >
            <div className="px-4 py-5 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = isLinkActive(link.href, pathname)
                const linkClass = `px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive ? 'text-primary bg-primary/10' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`

                if (!link.hasMenu) {
                  return (
                    <Link key={link.href} href={link.href} className={linkClass} aria-current={isActive ? 'page' : undefined}>
                      {link.label}
                    </Link>
                  )
                }

                return (
                  <div key={link.href}>
                    <div className="flex items-center gap-1">
                      <Link href={link.href} className={`${linkClass} flex-1`} aria-current={isActive ? 'page' : undefined}>
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        aria-expanded={mobileServicesOpen}
                        aria-controls="mobile-services-menu"
                        aria-label="Show services"
                        className="p-3 rounded-lg text-slate-500 hover:bg-slate-50"
                      >
                        <ChevronDown size={18} className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <ul id="mobile-services-menu" className="ml-4 mt-1 mb-2 border-l-2 border-primary/20 pl-2">
                        {services.map((item) => {
                          const Icon = item.icon
                          return (
                            <li key={item.id}>
                              <Link href={item.href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                                <Icon size={16} className="text-primary" aria-hidden="true" />
                                {item.title}
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                )
              })}
              <Link
                href="/contact"
                className="mt-3 w-full text-center px-5 py-3 rounded-full bg-primary text-slate-900 font-semibold hover:bg-primary-dark transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
