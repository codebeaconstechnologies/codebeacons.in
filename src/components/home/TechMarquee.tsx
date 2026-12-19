import Image from 'next/image'

const coreTech = [
  { name: '.NET', src: '/images/tech/dotnetcore.svg' },
  { name: 'C#', src: '/images/tech/csharp.svg' },
  { name: 'Azure', src: '/images/tech/azure.svg' },
  { name: 'SQL Server', src: '/images/tech/microsoftsqlserver.svg' },
  { name: 'React', src: '/images/tech/react.svg' },
  { name: 'Next.js', src: '/images/tech/nextjs.svg' },
  { name: 'TypeScript', src: '/images/tech/typescript.svg' },
  { name: 'Angular', src: '/images/tech/angular.svg' },
]

/**
 * Infinitely scrolling strip of core technologies. The list is rendered twice so
 * the CSS translate loop is seamless; the copy is hidden from assistive tech.
 */
export default function TechMarquee() {
  return (
    <section aria-label="Core technologies" className="relative py-8 bg-white border-y border-slate-100 overflow-hidden">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-6">
        Technologies we ship to production
      </p>
      <div className="relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex items-center gap-12 pr-12" aria-hidden={copy === 1 ? true : undefined}>
              {coreTech.map((tech) => (
                <li key={tech.name} className="flex items-center gap-3 text-slate-500 grayscale hover:grayscale-0 transition-[filter] duration-300">
                  <Image src={tech.src} alt="" width={32} height={32} className="h-8 w-8" />
                  <span className="font-heading font-semibold text-base whitespace-nowrap">{tech.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
