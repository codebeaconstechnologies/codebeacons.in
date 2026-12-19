import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionTag, { type Tone } from '@/components/ui/SectionTag'

const checkColor: Record<Tone, string> = {
  teal: 'text-primary',
  violet: 'text-violet',
  coral: 'text-coral',
  navy: 'text-accent',
}

interface ServiceDetailProps {
  id: string
  tag: string
  title: string
  description: string
  features: string[]
  imageUrl: string
  imageAlt: string
  reverse?: boolean
  learnMoreHref?: string
  learnMoreLabel?: string
  tone?: Tone
}

export default function ServiceDetail({
  id,
  tag,
  title,
  description,
  features,
  imageUrl,
  imageAlt,
  reverse = false,
  learnMoreHref,
  learnMoreLabel,
  tone = 'teal',
}: ServiceDetailProps) {
  return (
    <div id={id} className="section border-b border-slate-100 last:border-0 scroll-mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Text */}
          <FadeUp>
            <SectionTag label={tag} tone={tone} className="mb-5" />
            <h2 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl mb-5 leading-tight tracking-tight">
              {title}
            </h2>
            <p className="text-slate-500 leading-relaxed mb-7">{description}</p>
            <ul className="space-y-3">
              {features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-slate-600 text-sm">
                  <CheckCircle2 size={18} className={checkColor[tone] + ' flex-shrink-0 mt-0.5'} aria-hidden="true" />
                  {feat}
                </li>
              ))}
            </ul>
            {learnMoreHref && learnMoreLabel && (
              <Link
                href={learnMoreHref}
                className="inline-flex items-center gap-2 mt-7 text-primary font-semibold hover:underline"
              >
                {learnMoreLabel} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </FadeUp>

          {/* Image — placed in the first column on desktop for alternating rows */}
          <FadeUp delay={0.15} className={reverse ? 'lg:order-first' : ''}>
            <div className="group relative">
              <div
                className={`absolute -inset-3 rounded-[2rem] bg-gradient-to-br ${reverse ? 'from-accent/15 to-primary/20' : 'from-primary/20 to-accent/15'} blur-xl opacity-70 group-hover:opacity-100 transition-opacity`}
                aria-hidden="true"
              />
              <div className="relative rounded-[1.75rem] overflow-hidden aspect-[4/3] shadow-xl ring-1 ring-slate-900/5">
                <Image
                  src={imageUrl}
                  alt={imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/30 to-transparent" />
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </div>
  )
}
