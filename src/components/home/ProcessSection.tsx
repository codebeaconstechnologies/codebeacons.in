'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionTag from '@/components/ui/SectionTag'
import FadeUp from '@/components/ui/FadeUp'

const steps = [
  {
    number: '01',
    timing: 'Day 0',
    title: 'Scope It in 30 Minutes',
    description: 'A focused engineering call — no slide decks, no sales scripts. We map your tech stack, constraints, and what success actually looks like. Free, direct, and to the point.',
  },
  {
    number: '02',
    timing: 'Day 1',
    title: 'Technical Deep-Dive',
    description: 'We dig into the architecture, existing codebase (if any), dependencies, and risks. This shapes the right solution — not just the fast one.',
  },
  {
    number: '03',
    timing: 'Day 2–5',
    title: 'Proposal, Team & Sign-off',
    description: 'A crisp written proposal with scope, timeline, and team profiles — ready for your review. For placements, you interview the engineers before committing. Agreements signed digitally, access provisioned, tools connected. Zero friction.',
  },
  {
    number: '04',
    timing: 'Day 7–10',
    title: 'Sprint Kickoff',
    description: 'First standup scheduled. Sprint backlog groomed and prioritised. The team is aligned, access is confirmed, and momentum starts from day one.',
  },
  {
    number: '05',
    timing: 'Ongoing',
    title: 'Continuous Delivery',
    description: 'Weekly progress updates, every pull request reviewed by the technical lead, and meaningful output each sprint — no long silences before a big reveal.',
  },
  {
    number: '06',
    timing: 'Final Sprint',
    title: 'Pre-production & Go Live',
    description: 'Staging environment sign-off, end-to-end QA, performance checks, and infrastructure hardening. Then a controlled production release — monitored, documented, and handed over with confidence.',
  },
]

// Step markers move through the brand colours, matching the timeline gradient.
const stepColors = [
  'border-primary text-teal-700 group-hover:bg-primary',
  'border-primary text-teal-700 group-hover:bg-primary',
  'border-violet text-violet-dark group-hover:bg-violet',
  'border-violet text-violet-dark group-hover:bg-violet',
  'border-coral text-coral-dark group-hover:bg-coral',
  'border-coral text-coral-dark group-hover:bg-coral',
]

export default function ProcessSection() {
  return (
    <section className="section bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16">
        {/* Header stays in view while the timeline scrolls on desktop */}
        <FadeUp className="lg:sticky lg:top-28 lg:self-start">
          <SectionTag label="How We Work" tone="navy" className="mb-4" />
          <h2 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl mb-4 leading-tight tracking-tight">
            From first conversation{' '}
            <span className="gradient-text">to live code — fast</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-md mb-8">
            No lengthy procurement. No bloated proposals. Engineers who understand the
            domain move quickly and deliberately.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-slate-900 font-semibold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
          >
            Start with a free call <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeUp>

        {/* Timeline */}
        <ol className="relative">
          <motion.span
            aria-hidden="true"
            className="absolute left-5 top-2 bottom-2 w-0.5 origin-top bg-gradient-to-b from-primary via-violet to-coral"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          {steps.map((step, i) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group relative pl-16 pb-8 last:pb-0"
            >
              <span className={`absolute left-0 top-0 w-10 h-10 rounded-full bg-white border-2 flex items-center justify-center font-heading font-bold text-sm group-hover:text-white transition-colors ${stepColors[i % stepColors.length]}`}>
                {step.number}
              </span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5 pt-1.5">
                <h3 className="font-heading font-semibold text-slate-900 text-lg group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <span className="text-[11px] text-slate-500 font-mono bg-dark-3 px-2.5 py-0.5 rounded-full">
                  {step.timing}
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
