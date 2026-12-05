import { motion } from 'framer-motion'
import { ArrowUpRight, Clock, Crown, Feather, Flower2, Hand, Palette, Scissors } from 'lucide-react'
import Img from './ui/Img'
import { Eyebrow, Reveal, SplitHeading } from './ui/Reveal'
import { Button } from './ui/Button'
import { WhatsAppIcon } from './ui/BrandIcons'
import { SERVICES, waLink } from '../data/site'
import { EASE, VIEWPORT } from '../lib/motion'

const ICONS = { Scissors, Crown, Flower2, Hand, Palette, Feather }

export const formatINR = (n) => `₹${n.toLocaleString('en-IN')}`

export default function Services({ onBook }) {
  return (
    <section id="services" className="relative overflow-hidden bg-sand py-24 md:py-36">
      <div className="container-luxe">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow>Our Services</Eyebrow>
            <SplitHeading
              text="Rituals Made|for *Every You.*"
              className="mt-6 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.02] text-cocoa"
            />
          </div>
          <Reveal delay={0.2} className="md:col-span-5 md:pb-3">
            <p className="text-lg leading-relaxed text-taupe">
              Six signature services, one standard of care. Every treatment begins with a personal consultation and ends
              with a look made only for you.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} onBook={onBook} />
          ))}
        </div>

        <Reveal className="mt-24 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-cocoa/10 bg-ivory/70 p-8 backdrop-blur md:flex-row md:items-center md:p-10 lg:mt-36">
          <div>
            <p className="font-display text-2xl text-cocoa md:text-3xl">
              Not sure what suits you? <span className="italic text-gold-deep">Let’s talk.</span>
            </p>
            <p className="mt-2 text-taupe">
              Book a free 15-minute consultation. Bridal packages include a complimentary trial.
            </p>
          </div>
          <Button
            href={waLink('Hello Élora! I would like a free consultation to find the right service for me.')}
            variant="whatsapp"
            icon={WhatsAppIcon}
            className="shrink-0"
          >
            Ask on WhatsApp
          </Button>
        </Reveal>
      </div>
    </section>
  )
}

function ServiceCard({ service: s, index, onBook }) {
  const Icon = ICONS[s.icon]
  return (
    <motion.article
      className={`group relative flex flex-col ${index % 3 === 1 ? 'lg:mt-20' : ''}`}
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.1, ease: EASE, delay: (index % 3) * 0.12 }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-ivory shadow-[0_30px_60px_-35px_rgba(61,43,34,0.55)] transition-shadow duration-700 group-hover:shadow-[0_50px_80px_-35px_rgba(61,43,34,0.6)]">
        <Img
          id={s.image}
          alt={s.name}
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
          className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-espresso/75 via-espresso/0 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100" />

        <span className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full bg-ivory/90 px-3.5 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-cocoa backdrop-blur">
          <Clock className="size-3.5" strokeWidth={1.6} />
          {s.duration}
        </span>
      </div>

      <div className="flex items-start justify-between gap-4">
        <h3 className="mt-6 text-[1.85rem] leading-tight text-cocoa transition-colors duration-500 group-hover:text-gold-deep">
          {s.name}
        </h3>
        <div className="relative -mt-9 mr-4 grid size-[4.5rem] shrink-0 place-items-center rounded-full bg-cocoa text-champagne-light ring-[10px] ring-sand transition-transform duration-[900ms] ease-luxe group-hover:-rotate-[20deg] group-hover:scale-105">
          <Icon className="size-7" strokeWidth={1.3} />
        </div>
      </div>
      <p className="mt-3 flex-1 leading-relaxed text-taupe">{s.description}</p>

      <div className="relative mt-7 flex items-end justify-between gap-4 border-t border-cocoa/15 pt-6">
        <span className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-champagne transition-transform duration-700 ease-luxe group-hover:scale-x-100" />
        <div>
          <p className="text-[0.62rem] uppercase tracking-[0.26em] text-taupe">Starting from</p>
          <p className="mt-1 font-display text-[2rem] leading-none text-cocoa">{formatINR(s.price)}</p>
        </div>
        <button
          type="button"
          onClick={() => onBook(s.name)}
          className="group/btn inline-flex items-center gap-2 rounded-full border border-cocoa/25 px-5 py-3 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-cocoa transition-all duration-500 ease-luxe hover:border-cocoa hover:bg-cocoa hover:text-ivory"
          aria-label={`Book ${s.name}`}
        >
          Book Now
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover/btn:rotate-45" strokeWidth={1.6} />
        </button>
      </div>
    </motion.article>
  )
}
