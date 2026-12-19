export type Tone = 'teal' | 'violet' | 'coral' | 'navy'

/** Shared colour classes for the four brand colours, used to vary sections and cards. */
export const toneClasses: Record<Tone, { chip: string; dot: string; icon: string; iconHover: string; glow: string }> = {
  teal: {
    chip: 'bg-primary/10 border-primary/20 text-teal-700',
    dot: 'bg-primary',
    icon: 'bg-primary/10 text-teal-700',
    iconHover: 'group-hover:bg-primary group-hover:text-white',
    glow: 'bg-primary/15',
  },
  violet: {
    chip: 'bg-violet/10 border-violet/20 text-violet-dark',
    dot: 'bg-violet',
    icon: 'bg-violet/10 text-violet-dark',
    iconHover: 'group-hover:bg-violet group-hover:text-white',
    glow: 'bg-violet/15',
  },
  coral: {
    chip: 'bg-coral/10 border-coral/25 text-coral-dark',
    dot: 'bg-coral',
    icon: 'bg-coral/10 text-coral-dark',
    iconHover: 'group-hover:bg-coral group-hover:text-white',
    glow: 'bg-coral/15',
  },
  navy: {
    chip: 'bg-accent/5 border-accent/15 text-accent',
    dot: 'bg-accent',
    icon: 'bg-accent/10 text-accent',
    iconHover: 'group-hover:bg-accent group-hover:text-white',
    glow: 'bg-accent/10',
  },
}

/** Cycles through the four colours so neighbouring cards differ. */
export const toneCycle: Tone[] = ['teal', 'violet', 'coral', 'navy']

interface SectionTagProps {
  label: string
  className?: string
  tone?: Tone
}

export default function SectionTag({ label, className = '', tone = 'teal' }: SectionTagProps) {
  const t = toneClasses[tone]
  return (
    <span
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-widest ${t.chip} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full animate-pulse-glow ${t.dot}`} />
      {label}
    </span>
  )
}
