import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { Button, ScrollLink } from './ui/Button'
import { WhatsAppIcon } from './ui/BrandIcons'
import { NAV_LINKS, SALON, waLink } from '../data/site'
import { EASE, EASE_IN_OUT } from '../lib/motion'
import { scrollToId, useScrollLock } from '../lib/smooth'

const OBSERVED = ['top', ...NAV_LINKS.map((l) => l.id), 'booking']

function useActiveSection() {
  const [active, setActive] = useState('top')
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    OBSERVED.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])
  return active
}

export default function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  useScrollLock(open)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > prev && y > 600)
  })

  const solid = scrolled

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !open ? '-110%' : '0%' }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <div
          className={`transition-[background-color,padding,box-shadow,backdrop-filter] duration-500 ease-luxe ${
            solid
              ? 'bg-ivory/85 py-3 shadow-[0_1px_0_rgba(61,43,34,0.08),0_20px_40px_-30px_rgba(61,43,34,0.35)] backdrop-blur-xl'
              : 'bg-transparent py-6'
          }`}
        >
          <nav className="container-luxe flex items-center justify-between gap-6" aria-label="Main">
            <Logo light={!solid} />

            <ul className="hidden items-center gap-9 lg:flex">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <ScrollLink
                    to={l.id}
                    className={`relative py-2 text-[0.74rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                      solid ? 'text-cocoa/80 hover:text-cocoa' : 'text-ivory/85 hover:text-ivory'
                    }`}
                  >
                    {l.label}
                    {active === l.id && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-champagne"
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    )}
                  </ScrollLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 sm:gap-3">
              <Button to="booking" variant={solid ? 'dark' : 'gold'} size="sm" className="hidden min-[400px]:inline-flex">
                Book Now
              </Button>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                className={`grid size-11 place-items-center rounded-full border transition-colors duration-500 lg:hidden ${
                  solid ? 'border-cocoa/20 text-cocoa' : 'border-ivory/40 text-ivory'
                }`}
              >
                <Menu className="size-5" strokeWidth={1.5} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu active={active} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}

function MobileMenu({ active, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const go = (id) => {
    onClose()
    setTimeout(() => scrollToId(id), 60)
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overflow-x-hidden overscroll-contain bg-espresso text-ivory lg:hidden"
      initial={{ clipPath: 'circle(0% at 92% 4%)' }}
      animate={{ clipPath: 'circle(150% at 92% 4%)' }}
      exit={{ clipPath: 'circle(0% at 92% 4%)' }}
      transition={{ duration: 0.85, ease: EASE_IN_OUT }}
    >
      <div className="pointer-events-none absolute -right-40 -top-40 size-[30rem] rounded-full bg-champagne/10 blur-3xl" />
      <div className="container-luxe flex items-center justify-between py-6">
        <Logo light onClick={onClose} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid size-11 place-items-center rounded-full border border-ivory/30 text-ivory"
        >
          <X className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <nav className="container-luxe mt-6 flex-1" aria-label="Mobile">
        <ul className="flex flex-col">
          {[...NAV_LINKS, { id: 'booking', label: 'Book a Visit' }].map((l, i) => (
            <motion.li
              key={l.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: EASE }}
              className="border-b border-ivory/10"
            >
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.id)
                }}
                className="group flex items-center justify-between py-4"
              >
                <span
                  className={`font-display text-[2.1rem] leading-tight transition-colors ${
                    active === l.id ? 'italic text-champagne' : 'text-ivory group-hover:text-champagne-light'
                  }`}
                >
                  {l.label}
                </span>
                <ArrowUpRight className="size-5 text-champagne transition-transform group-hover:rotate-45" strokeWidth={1.4} />
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div
        className="container-luxe flex flex-col gap-3 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <Button href={waLink()} variant="whatsapp" icon={WhatsAppIcon} className="w-full">
          Book on WhatsApp
        </Button>
        <a href={SALON.phoneHref} className="flex items-center justify-center gap-2 py-2 text-sm tracking-wider text-ivory/70">
          <Phone className="size-4" strokeWidth={1.5} /> {SALON.phone}
        </a>
      </motion.div>
    </motion.div>
  )
}
