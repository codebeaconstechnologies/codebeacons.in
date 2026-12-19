'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Drama } from 'lucide-react'
import SectionTag from '@/components/ui/SectionTag'
import FadeUp from '@/components/ui/FadeUp'
import { clients, type Client } from '@/data/clients'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: 'easeOut' } },
}

function ClientLogo({ client }: { client: Client }) {
  if (client.kind === 'image') {
    // Wide wordmarks get less height so they carry the same visual weight as square logos.
    const isWide = client.logoWidth / client.logoHeight > 2
    return (
      <Image
        src={client.logoSrc}
        alt={`${client.name} logo`}
        width={client.logoWidth}
        height={client.logoHeight}
        className={`w-auto max-w-[80%] object-contain transition-transform duration-500 group-hover:scale-105 ${
          isWide ? 'h-9 sm:h-10' : 'h-24 sm:h-28'
        }`}
        sizes="200px"
      />
    )
  }

  // Text logo, mirroring how the client's own website displays its name.
  return (
    <span className="flex flex-col items-center text-center transition-transform duration-500 group-hover:scale-105">
      {client.tagline ? <Drama size={26} className="text-coral mb-1.5" aria-hidden="true" /> : null}
      <span className="font-heading font-bold text-slate-800 text-lg leading-tight">{client.wordmark}</span>
      {client.tagline && <span className="text-[11px] uppercase tracking-wider text-slate-500 mt-1">{client.tagline}</span>}
    </span>
  )
}

export default function TrustedBy() {
  return (
    <section className="section relative overflow-hidden bg-white" aria-labelledby="trusted-by-heading">
      {/* Soft colour wash */}
      <div className="absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-violet/10 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-coral/10 blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center mb-10">
          <SectionTag label="Trusted By" tone="violet" className="mb-4" />
          <h2 id="trusted-by-heading" className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl tracking-tight">
            Businesses that <span className="gradient-text">build with us</span>
          </h2>
        </FadeUp>

        <motion.ul
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
        >
          {clients.map((client) => (
            <motion.li key={client.name} variants={itemVariants}>
              <div className="group h-36 sm:h-40 rounded-2xl flex items-center justify-center p-4 bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-violet/30 hover:shadow-violet/10">
                <ClientLogo client={client} />
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
