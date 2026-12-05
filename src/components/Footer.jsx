import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { Button, ScrollLink } from './ui/Button'
import { Reveal, SplitHeading } from './ui/Reveal'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './ui/BrandIcons'
import Img from './ui/Img'
import { IMAGES, NAV_LINKS, SALON, waLink } from '../data/site'

export default function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const wordY = useTransform(scrollYProgress, [0.4, 1], ['40%', '8%'])
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  const socials = [
    { label: 'Instagram', href: SALON.instagram, Icon: InstagramIcon },
    { label: 'Facebook', href: SALON.facebook, Icon: FacebookIcon },
    { label: 'WhatsApp', href: waLink(), Icon: WhatsAppIcon },
  ]

  return (
    <footer id="contact" ref={ref} className="relative overflow-hidden bg-espresso text-ivory">
      {/* Closing call to action */}
      <div className="container-luxe relative grid items-center gap-12 border-b border-ivory/10 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SplitHeading
            text="Ready for your|*glow-up?*"
            className="text-[clamp(2.8rem,6.5vw,5.6rem)] leading-[1] text-ivory"
            emClassName="italic text-champagne"
          />
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-lg text-lg text-ivory/65">
              Reserve your chair in under a minute, or message us and our team will help you choose the perfect treatment.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="booking" variant="gold" size="lg">
                Book an Appointment
              </Button>
              <Button href={waLink()} variant="whatsapp" size="lg" icon={WhatsAppIcon}>
                WhatsApp Us
              </Button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
            <motion.div style={{ y: imgY }} className="absolute inset-x-0 -top-[12%] h-[124%]">
              <Img
                id={IMAGES.footer}
                alt="Bride in a pink lehenga with gold jewellery"
                sizes="30vw"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </Reveal>
      </div>

      {/* Info columns */}
      <div className="container-luxe grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-xs leading-relaxed text-ivory/60">
            A luxury hair and beauty studio in the heart of Bandra, creating confident, radiant looks since{' '}
            {SALON.established}.
          </p>
          <div className="mt-7 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-all duration-500 ease-luxe hover:-translate-y-1 hover:border-champagne hover:bg-champagne hover:text-espresso"
              >
                <Icon className="size-[1.1rem]" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="eyebrow font-sans text-champagne">Explore</h3>
          <ul className="mt-6 space-y-3">
            {[...NAV_LINKS.filter((l) => l.id !== 'contact'), { id: 'booking', label: 'Book Online' }].map((l) => (
              <li key={l.id}>
                <ScrollLink
                  to={l.id}
                  className="group inline-flex items-center gap-2 text-ivory/70 transition-colors hover:text-ivory"
                >
                  <span className="h-px w-0 bg-champagne transition-all duration-500 group-hover:w-4" />
                  {l.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="eyebrow font-sans text-champagne">Visit Us</h3>
          <ul className="mt-6 space-y-4 text-ivory/70">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-champagne" strokeWidth={1.5} />
              <a href={SALON.mapUrl} target="_blank" rel="noopener noreferrer" className="leading-relaxed hover:text-ivory">
                {SALON.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-champagne" strokeWidth={1.5} />
              <a href={SALON.phoneHref} className="hover:text-ivory">
                {SALON.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-champagne" strokeWidth={1.5} />
              <a href={`mailto:${SALON.email}`} className="break-all hover:text-ivory">
                {SALON.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="eyebrow font-sans text-champagne">Opening Hours</h3>
          <dl className="mt-6 space-y-3">
            {SALON.hours.map((h) => (
              <div key={h.days} className="flex items-baseline gap-3 text-sm">
                <dt className="shrink-0 text-ivory/80">{h.days}</dt>
                <span className="flex-1 border-b border-dotted border-ivory/20" />
                <dd className="shrink-0 tabular-nums text-ivory/60">{h.time}</dd>
              </div>
            ))}
          </dl>
          <Button href={waLink()} variant="whatsapp" size="sm" icon={WhatsAppIcon} className="mt-8">
            Chat on WhatsApp
          </Button>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="pointer-events-none relative select-none overflow-hidden" aria-hidden="true">
        <motion.p
          style={{ y: wordY }}
          className="text-outline text-center font-display text-[25vw] leading-[0.78] tracking-[0.04em] text-champagne/30"
        >
          {SALON.wordmark}
        </motion.p>
      </div>

      <div className="relative border-t border-ivory/10">
        <div className="container-luxe flex flex-col items-center justify-between gap-4 pb-24 pt-7 text-xs tracking-wide text-ivory/45 sm:flex-row sm:pb-7 sm:pr-24">
          <p>
            © {new Date().getFullYear()} {SALON.name}. All rights reserved.
          </p>
          <ScrollLink
            to="top"
            className="group inline-flex items-center gap-2 uppercase tracking-[0.24em] text-ivory/60 transition-colors hover:text-champagne"
          >
            Back to top
            <span className="grid size-8 place-items-center rounded-full border border-ivory/20 transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp className="size-3.5" strokeWidth={1.6} />
            </span>
          </ScrollLink>
        </div>
      </div>
    </footer>
  )
}
