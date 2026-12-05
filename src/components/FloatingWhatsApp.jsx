import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { WhatsAppIcon } from './ui/BrandIcons'
import { waLink } from '../data/site'
import { EASE } from '../lib/motion'

export default function FloatingWhatsApp() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 500))

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book on WhatsApp"
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 30 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="group fixed z-40 flex items-center"
          style={{
            right: 'max(1.25rem, env(safe-area-inset-right))',
            bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
          }}
        >
          <span className="pointer-events-none mr-3 hidden translate-x-3 whitespace-nowrap rounded-full bg-espresso px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-ivory opacity-0 shadow-xl transition-all duration-500 ease-luxe group-hover:translate-x-0 group-hover:opacity-100 md:block">
            Book on WhatsApp
          </span>
          <span className="relative grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_16px_40px_-10px_rgba(37,211,102,0.8)] transition-transform duration-500 ease-luxe group-hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.4s]" />
            <WhatsAppIcon className="relative size-7" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
