'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SectionTag, { toneClasses, toneCycle } from '@/components/ui/SectionTag'
import FadeUp from '@/components/ui/FadeUp'
import { services } from '@/data/services'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export default function ServicesPreview() {
  return (
    <section className="section bg-dark-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="mb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <SectionTag label="Services" className="mb-4" />
            <h2 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl mb-3 tracking-tight">
              Everything you need to build and grow online
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl">
              From your website and custom software to the team that builds it and the
              marketing that brings it customers — delivered by one accountable partner.
            </p>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 self-start lg:self-auto px-6 py-3 rounded-full border border-primary/30 text-primary font-semibold hover:bg-primary hover:text-slate-900 transition-colors"
          >
            See all services <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeUp>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {services.map((s, i) => {
            const Icon = s.icon
            const tone = toneClasses[toneCycle[i % toneCycle.length]]
            return (
              <motion.div key={s.id} variants={itemVariants}>
                <Link
                  href={s.href}
                  className="group relative flex flex-col h-full p-6 rounded-2xl bg-white border border-slate-100 hover:border-slate-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/80 transition-all duration-300 overflow-hidden"
                >
                  <span
                    className={`absolute -top-16 -right-16 w-32 h-32 rounded-full ${tone.glow} scale-0 group-hover:scale-100 transition-transform duration-500`}
                    aria-hidden="true"
                  />
                  <div className="relative flex items-start justify-between mb-4">
                    <span className={`w-11 h-11 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-all duration-300 ${tone.icon} ${tone.iconHover}`}>
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-slate-300 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="relative font-heading font-semibold text-slate-900 text-lg mb-2 leading-snug group-hover:text-primary transition-colors">
                    {s.title}
                  </h3>
                  <p className="relative text-slate-500 text-sm leading-relaxed mb-4 flex-1">
                    {s.summary}
                  </p>
                  <div className="relative flex flex-wrap gap-1.5">
                    {s.tags.map((tag) => (
                      <span key={tag} className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-dark-3 text-slate-500">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
