'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react'

const stats = [
  { value: '10+', label: 'Years of engineering experience' },
  { value: '1', label: 'Accountable lead per project' },
  { value: '30 min', label: 'Free consultation call' },
]

const statBorders = ['border-primary', 'border-violet', 'border-coral']

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animFrameRef = useRef<number>(0)

  const { scrollY } = useScroll()
  const contentY = useTransform(scrollY, [0, 500], [0, 50])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  useEffect(() => {
    // Skip canvas on mobile — decorative only, not worth the CPU cost
    if (window.innerWidth < 768) return

    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const GRID = 60
    let paused = false

    interface GridTraveler {
      fromCol: number; fromRow: number
      toCol: number;   toRow: number
      progress: number; speed: number
      opacity: number;  size: number
    }

    let travelers: GridTraveler[] = []

    const maxCol = () => Math.floor(canvas.width / GRID)
    const maxRow = () => Math.floor(canvas.height / GRID)

    const nextCell = (fromCol: number, fromRow: number, toCol: number, toRow: number) => {
      const dCol = toCol - fromCol
      const dRow = toRow - fromRow
      const mc = maxCol(); const mr = maxRow()
      const opts: Array<[number, number]> = []
      const nc = toCol + dCol; const nr = toRow + dRow
      if (nc >= 0 && nc <= mc && nr >= 0 && nr <= mr) {
        opts.push([dCol, dRow], [dCol, dRow], [dCol, dRow])
      }
      if (dCol !== 0) {
        if (toRow > 0)  opts.push([0, -1])
        if (toRow < mr) opts.push([0,  1])
      } else {
        if (toCol > 0)  opts.push([-1, 0])
        if (toCol < mc) opts.push([ 1, 0])
      }
      if (opts.length === 0) return { col: fromCol, row: fromRow }
      const [dc, dr] = opts[Math.floor(Math.random() * opts.length)]
      return { col: toCol + dc, row: toRow + dr }
    }

    const initAll = () => {
      canvas.width  = section.offsetWidth
      canvas.height = section.offsetHeight
      const mc = maxCol(); const mr = maxRow()
      travelers = Array.from({ length: 14 }, () => {
        const fromCol = Math.floor(Math.random() * mc)
        const fromRow = Math.floor(Math.random() * mr)
        const horiz   = Math.random() > 0.5
        const toCol   = horiz ? Math.min(mc, Math.max(0, fromCol + (Math.random() > 0.5 ? 1 : -1))) : fromCol
        const toRow   = horiz ? fromRow : Math.min(mr, Math.max(0, fromRow + (Math.random() > 0.5 ? 1 : -1)))
        return {
          fromCol, fromRow, toCol, toRow,
          progress: Math.random(),
          speed:    Math.random() * 0.010 + 0.004,
          opacity:  Math.random() * 0.55 + 0.35,
          size:     Math.random() * 1.6  + 1.4,
        }
      })
    }

    initAll()
    window.addEventListener('resize', initAll)

    const onVisibilityChange = () => { paused = document.hidden }
    document.addEventListener('visibilitychange', onVisibilityChange)

    const draw = () => {
      animFrameRef.current = requestAnimationFrame(draw)
      if (paused) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      travelers.forEach((t) => {
        t.progress += t.speed
        if (t.progress >= 1) {
          const n = nextCell(t.fromCol, t.fromRow, t.toCol, t.toRow)
          t.fromCol = t.toCol; t.fromRow = t.toRow
          t.toCol   = n.col;   t.toRow   = n.row
          t.progress = 0
          t.speed = Math.random() * 0.010 + 0.004
        }

        const x1 = t.fromCol * GRID; const y1 = t.fromRow * GRID
        const x2 = t.toCol   * GRID; const y2 = t.toRow   * GRID
        const px = x1 + (x2 - x1) * t.progress
        const py = y1 + (y2 - y1) * t.progress

        const grd = ctx.createRadialGradient(px, py, 0, px, py, t.size * 5)
        grd.addColorStop(0, `rgba(10, 186, 181, ${t.opacity * 0.45})`)
        grd.addColorStop(1, 'rgba(10, 186, 181, 0)')
        ctx.beginPath()
        ctx.arc(px, py, t.size * 5, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.fill()

        ctx.beginPath()
        ctx.arc(px, py, t.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(10, 186, 181, ${t.opacity})`
        ctx.fill()
      })
    }
    draw()
    return () => {
      window.removeEventListener('resize', initAll)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative flex items-center overflow-hidden bg-white lg:min-h-[86vh]">
      {/* Light gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-primary/10" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(10,186,181,1) 1px, transparent 1px), linear-gradient(90deg, rgba(10,186,181,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Soft glow orbs */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute -bottom-20 right-0 w-[420px] h-[420px] bg-violet/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-1/3 w-64 h-64 bg-coral/10 rounded-full blur-3xl pointer-events-none" />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />

      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-32 lg:pb-20 w-full"
      >
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">

          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-widest mb-6 shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Software · Web · Digital Marketing
            </motion.div>

            {/* No entrance animation: the heading must be visible in the server HTML for LCP. */}
            <h1
              className="font-heading font-bold text-slate-900 leading-[1.08] tracking-tight mb-5"
              style={{ fontSize: 'clamp(2.3rem, 4.6vw, 3.75rem)' }}
            >
              We don&apos;t just build it&nbsp;—{' '}
              <span className="gradient-text">we take ownership of it.</span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-slate-600 text-lg leading-relaxed mb-8 max-w-xl"
            >
              Assessed engineers with real production experience, led by one accountable
              technical lead — from first call to production. Every time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="flex flex-wrap gap-3"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-slate-900 font-bold hover:bg-primary-dark hover:-translate-y-0.5 transition-all shadow-lg shadow-primary/25"
              >
                Let&apos;s talk about your project
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-200 bg-white/70 text-slate-700 font-semibold hover:border-primary/40 hover:text-primary transition-colors"
              >
                Explore services
              </Link>
            </motion.div>

            {/* Proof points */}
            <motion.dl
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } } }}
              className="mt-10 grid grid-cols-3 gap-4 max-w-lg"
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                  className={`border-l-2 pl-3 ${statBorders[i % statBorders.length]}`}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-heading font-bold text-slate-900 text-2xl leading-none mb-1">{s.value}</dd>
                  <dd className="text-slate-500 text-xs leading-snug">{s.label}</dd>
                </motion.div>
              ))}
            </motion.dl>
          </div>

          {/* Right: Image collage with floating badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative hidden sm:block"
          >
            <div className="relative rounded-[2rem] overflow-hidden aspect-[5/4] shadow-2xl shadow-slate-300/50 ring-1 ring-slate-900/5">
              <Image
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Software team collaborating on a project in a meeting"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/40 via-transparent to-transparent" />
            </div>

            {/* Code snapshot */}
            <div className="absolute -bottom-8 -left-6 w-44 lg:w-52 rounded-2xl overflow-hidden border-4 border-white shadow-xl animate-bob">
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=500"
                  alt="Developer writing code on a laptop"
                  fill
                  className="object-cover"
                  sizes="208px"
                />
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-5 -left-4 lg:-left-8 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-xl shadow-slate-200/70 border border-slate-100 animate-bob-delayed">
              <span className="w-9 h-9 rounded-xl bg-violet/15 text-violet-dark flex items-center justify-center">
                <ShieldCheck size={18} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-900 leading-tight">Senior-led delivery</span>
                <span className="block text-xs text-slate-500">10+ yrs .NET &amp; Azure</span>
              </span>
            </div>

            <div className="absolute -bottom-5 right-4 lg:-right-6 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-xl shadow-slate-200/70 border border-slate-100 animate-bob">
              <span className="w-9 h-9 rounded-xl bg-coral/15 text-coral-dark flex items-center justify-center">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-900 leading-tight">Based in Pune</span>
                <span className="block text-xs text-slate-500">Pimpri Chinchwad</span>
              </span>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  )
}
