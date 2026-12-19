import Link from 'next/link'
import { ArrowRight, CheckCircle2, Mail, Phone } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'

const nextSteps = [
  { num: '01', title: 'Tell us about the problem', body: 'Fill the form or book a call — two minutes, no lengthy brief required.' },
  { num: '02', title: 'We review it personally', body: 'A hands-on engineer reads every submission the same day, no intake queue.' },
  { num: '03', title: 'Straight-talking technical call', body: '30 minutes. We tell you honestly whether we are the right fit and what a solution would look like.' },
]

const helpWith = [
  'Need developers on your team?',
  'Got a project to ship?',
  'Want more customers from Google?',
  'Have a specific technical problem?',
]

export default function CTASection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent via-[#1d2f84] to-violet-dark bg-[length:200%_200%] animate-gradient-shift px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          {/* Decorative glow + grid */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary/30 blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-coral/25 blur-3xl pointer-events-none" aria-hidden="true" />
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            aria-hidden="true"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 items-center">
            {/* Left */}
            <FadeUp>
              <p className="text-primary-light font-bold text-xs uppercase tracking-widest mb-4">
                Let&apos;s solve something together
              </p>
              <h2 className="font-heading font-bold text-white text-3xl sm:text-4xl mb-5 leading-tight tracking-tight">
                Describe the challenge.{' '}
                <span className="text-primary-light">We&apos;ll give you a straight answer.</span>
              </h2>
              <p className="text-slate-200/90 text-base leading-relaxed mb-8 max-w-lg">
                Tell us what you are trying to build or fix. We will ask the right engineering
                questions and be honest about whether we are the right team for it. No sales
                process, no pressure.
              </p>

              <ol className="space-y-4">
                {nextSteps.map((s) => (
                  <li key={s.num} className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-heading font-bold text-coral-light text-xs flex-shrink-0">
                      {s.num}
                    </span>
                    <span>
                      <span className="block text-white font-semibold text-sm">{s.title}</span>
                      <span className="block text-slate-300 text-sm">{s.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </FadeUp>

            {/* Right: CTA card */}
            <FadeUp delay={0.1}>
              <div className="rounded-2xl bg-white p-7 sm:p-8 shadow-2xl shadow-black/20">
                <h3 className="font-heading font-semibold text-slate-900 text-xl mb-2">
                  Free 30-minute consultation
                </h3>
                <p className="text-slate-500 text-sm mb-5">
                  No commitment required. You speak directly with an engineer, not an account manager.
                </p>

                <ul className="space-y-2.5 mb-6">
                  {helpWith.map((label) => (
                    <li key={label} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 size={17} className="text-primary flex-shrink-0" aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="group w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-slate-900 font-bold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25 mb-5"
                >
                  Book a free consultation
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2 sm:gap-5 text-sm">
                  <a href="tel:+918149105574" className="inline-flex items-center gap-2 text-slate-600 hover:text-primary transition-colors">
                    <Phone size={15} className="text-primary" aria-hidden="true" /> +91 81491 05574
                  </a>
                  <a href="mailto:hrteam@codebeacons.in" className="inline-flex items-center gap-2 text-slate-600 hover:text-primary transition-colors">
                    <Mail size={15} className="text-primary" aria-hidden="true" /> hrteam@codebeacons.in
                  </a>
                </div>
                <p className="text-slate-400 text-xs text-center mt-3">Typically back to you within one business day</p>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}
