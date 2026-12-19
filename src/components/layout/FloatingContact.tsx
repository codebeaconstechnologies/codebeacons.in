import { MessageCircle, Phone } from 'lucide-react'

const phoneDisplay = '+91 81491 05574'
const phoneDigits = '918149105574'
const whatsappMessage = encodeURIComponent('Hi Code Beacons, I would like to discuss a project.')

/**
 * Quick-contact buttons pinned to the bottom-right corner. WhatsApp is shown on
 * every screen size; the call button only on small screens where tapping a
 * phone number starts a call.
 */
export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 print:hidden">
      <a
        href={`tel:+${phoneDigits}`}
        aria-label={`Call us on ${phoneDisplay}`}
        className="md:hidden w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/30 hover:scale-105 transition-transform"
      >
        <Phone size={20} aria-hidden="true" />
      </a>
      <a
        href={`https://wa.me/${phoneDigits}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="group relative flex items-center gap-2 h-12 pl-3.5 pr-3.5 md:pr-5 rounded-full bg-[#25D366] text-white font-semibold text-sm shadow-lg shadow-[#25D366]/30 hover:scale-105 transition-transform"
      >
        <span className="absolute top-1 right-1 flex h-2.5 w-2.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping motion-reduce:hidden" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
        </span>
        <MessageCircle size={20} className="relative" aria-hidden="true" />
        <span className="relative hidden md:inline">Chat on WhatsApp</span>
      </a>
    </div>
  )
}
