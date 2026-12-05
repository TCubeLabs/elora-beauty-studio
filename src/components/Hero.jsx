import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Star } from 'lucide-react'
import Img from './ui/Img'
import { Button, ScrollLink } from './ui/Button'
import { SplitHeading } from './ui/Reveal'
import { IMAGES, SALON, TESTIMONIALS, img } from '../data/site'
import { EASE, EASE_IN_OUT } from '../lib/motion'

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '24%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  const fade = (delay, y = 24) => ({
    initial: { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.1, ease: EASE, delay },
  })

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[660px] w-full overflow-hidden bg-espresso">
      {/* Arch-shaped image reveal that opens to full bleed */}
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: 'inset(16% 22% 10% 22% round 400px 400px 0px 0px)' }}
        animate={ready ? { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)' } : {}}
        transition={{ duration: 1.7, ease: EASE_IN_OUT, delay: 0.1 }}
      >
        <motion.div style={{ y: imageY }} className="absolute inset-x-0 -top-[2%] h-[118%]">
          <motion.div
            className="h-full w-full"
            initial={{ scale: 1.35 }}
            animate={ready ? { scale: 1.04 } : {}}
            transition={{ duration: 2.6, ease: EASE, delay: 0.1 }}
          >
            <Img
              id={IMAGES.hero}
              alt="Smiling woman with glossy, freshly styled brown hair"
              priority
              sizes="100vw"
              widths={[800, 1200, 1800, 2400]}
              className="h-full w-full object-cover object-[68%_30%]"
            />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-r from-espresso/90 via-espresso/55 to-espresso/5" />
        <div className="absolute inset-0 bg-linear-to-t from-espresso/80 via-transparent to-espresso/30" />
      </motion.div>

      {/* Vertical editorial caption */}
      <motion.p
        {...fade(1.6, 0)}
        className="eyebrow absolute left-5 top-1/2 hidden origin-left -translate-y-1/2 -rotate-90 text-[0.62rem] text-ivory/50 xl:block"
        style={{ left: 'max(1.25rem, calc((100vw - 1320px) / 2 - 1rem))' }}
      >
        Est. {SALON.established} — {SALON.city}
      </motion.p>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full items-end pb-36 md:items-center md:pb-0"
      >
        <div className="container-luxe">
          <div className="max-w-3xl">
            <motion.div {...fade(0.9, 12)} className="flex items-center gap-4">
              <span className="h-px w-12 bg-champagne" />
              <span className="eyebrow text-champagne-light">Luxury Hair &amp; Beauty Studio</span>
            </motion.div>

            <SplitHeading
              as="h1"
              text="Your Beauty,|Our *Passion.*"
              play={ready}
              delay={1.0}
              stagger={0.12}
              className="mt-6 font-display text-[clamp(3.3rem,9.5vw,8.4rem)] leading-[0.95] tracking-[-0.01em] text-ivory"
              emClassName="italic text-champagne-light"
            />

            <motion.p {...fade(1.55)} className="mt-7 max-w-md text-lg font-light leading-relaxed text-ivory/80 md:text-xl">
              Discover the art of beauty, elegance, and self-care.
            </motion.p>

            <motion.div {...fade(1.7)} className="mt-10 flex flex-wrap items-center gap-4">
              <Button to="booking" variant="gold" size="lg">
                Book an Appointment
              </Button>
              <Button to="services" variant="outlineLight" size="lg" icon={null}>
                Explore Services
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom strip: social proof + scroll cue */}
      <motion.div
        {...fade(2.0, 16)}
        className="absolute inset-x-0 bottom-0 z-10 pb-[max(1.75rem,env(safe-area-inset-bottom))]"
      >
        <div className="container-luxe flex items-end justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {TESTIMONIALS.slice(0, 4).map((t) => (
                <img
                  key={t.name}
                  src={img(t.avatar, 96, '&h=96&crop=faces')}
                  alt=""
                  className="size-10 rounded-full border-2 border-espresso object-cover"
                  loading="lazy"
                />
              ))}
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5 text-champagne">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" strokeWidth={0} />
                ))}
                <span className="ml-1 text-sm font-medium text-ivory">{SALON.rating}</span>
              </div>
              <p className="mt-1 text-xs tracking-wide text-ivory/60">{SALON.reviewCount} Google reviews</p>
            </div>
          </div>

          <ScrollLink
            to="about"
            className="group hidden flex-col items-center gap-3 text-ivory/60 transition-colors hover:text-ivory md:flex"
          >
            <span className="eyebrow text-[0.6rem]">Scroll</span>
            <span className="relative h-14 w-px overflow-hidden bg-ivory/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-champagne"
                animate={{ y: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </ScrollLink>

          <RotatingBadge />
        </div>
      </motion.div>
    </section>
  )
}

function RotatingBadge() {
  return (
    <ScrollLink
      to="booking"
      aria-label="Book your appointment"
      className="group relative hidden size-32 shrink-0 place-items-center md:grid"
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 animate-rotate-slow text-ivory/85">
        <defs>
          <path id="badge-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text fill="currentColor" style={{ fontFamily: 'Jost, sans-serif', fontSize: 15, letterSpacing: '0.32em' }}>
          <textPath href="#badge-circle" textLength="495" lengthAdjust="spacing">
            BOOK YOUR GLOW · ÉLORA STUDIO ·
          </textPath>
        </text>
      </svg>
      <span className="grid size-14 place-items-center rounded-full bg-champagne text-espresso transition-transform duration-700 ease-luxe group-hover:scale-110 group-hover:rotate-[-45deg]">
        <ArrowDown className="size-5" strokeWidth={1.6} />
      </span>
    </ScrollLink>
  )
}
