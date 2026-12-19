'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck } from 'lucide-react'
import SectionTag from '@/components/ui/SectionTag'
import FadeUp from '@/components/ui/FadeUp'

const profiles = [
  { initials: 'TL', title: 'Technical Lead', sub: '10+ yrs .NET & Azure', color: 'bg-primary/15 text-teal-700' },
  { initials: 'BE', title: 'Backend Engineer', sub: 'Assessed · 8+ yrs production', color: 'bg-blue-100 text-blue-700' },
  { initials: 'FS', title: 'Full-Stack Engineer', sub: 'Assessed · 7+ yrs production', color: 'bg-purple-100 text-purple-700' },
  { initials: 'UX', title: 'Product Designer', sub: 'UI/UX · Specialist network', color: 'bg-amber-100 text-amber-700' },
  { initials: 'QA', title: 'QA Engineer', sub: 'Quality Assurance · Specialist network', color: 'bg-orange-100 text-orange-700' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}
const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export default function AboutPreview() {
  return (
    <section className="section bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Image */}
        <FadeUp className="relative order-2 lg:order-1">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-violet/25 via-transparent to-coral/20 blur-2xl" aria-hidden="true" />
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] shadow-xl ring-1 ring-slate-900/5 group">
            <Image
              src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Team of engineers reviewing work together on a laptop"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-5 right-6 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-lg border border-slate-100 animate-bob">
            <BadgeCheck size={18} className="text-violet" aria-hidden="true" />
            <span className="text-sm font-semibold text-slate-800">Multi-stage technical assessment</span>
          </div>
        </FadeUp>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <FadeUp>
            <SectionTag label="Our Team" tone="violet" className="mb-4" />
            <h2 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl mb-4 tracking-tight">
              Real engineers.{' '}
              <span className="gradient-text">Real production experience.</span>
            </h2>
            <p className="text-slate-500 text-lg mb-8">
              Everyone in our team has been through a multi-stage technical review and has shipped
              production systems on real enterprise projects — not just personal side-work.
            </p>
          </FadeUp>

          <motion.ul
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="space-y-2.5 mb-8"
          >
            {profiles.map((p) => (
              <motion.li
                key={p.initials}
                variants={itemVariants}
                className="flex items-center gap-4 rounded-xl px-3 py-2.5 hover:bg-dark-2 transition-colors"
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center font-heading font-bold text-sm flex-shrink-0 ${p.color}`}>
                  {p.initials}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-heading font-semibold text-slate-900 text-sm">{p.title}</span>
                  <span className="block text-slate-500 text-xs">{p.sub}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>

          <FadeUp>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-violet/10 border border-violet/25 text-violet-dark font-semibold hover:bg-violet hover:text-white transition-colors"
            >
              Learn how we assess our team <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
