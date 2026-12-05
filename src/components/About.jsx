import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Eyebrow, Reveal, RevealImage, SplitHeading } from './ui/Reveal'
import { IMAGES, SALON, STATS } from '../data/site'
import { EASE } from '../lib/motion'

function CountUp({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, { duration: 2.2, ease: EASE, onUpdate: setN })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {n.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yMain = useTransform(scrollYProgress, [0, 1], [60, -60])
  const ySmall = useTransform(scrollYProgress, [0, 1], [140, -120])
  const yBadge = useTransform(scrollYProgress, [0, 1], [-40, 80])

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-ivory py-24 md:py-36">
      <div className="pointer-events-none absolute -right-48 top-10 size-[38rem] rounded-full bg-blush/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 size-[26rem] rounded-full bg-champagne-light/40 blur-3xl" />

      <div className="container-luxe relative grid items-center gap-20 lg:grid-cols-12 lg:gap-10">
        {/* Image composition */}
        <div className="relative pb-16 lg:col-span-6 lg:pb-0">
          <motion.div style={{ y: yMain }} className="w-[80%] sm:w-[72%]">
            <RevealImage
              id={IMAGES.aboutMain}
              alt="Stylist creating an elegant updo in the Élora studio"
              sizes="(min-width: 1024px) 36vw, 80vw"
              className="aspect-[3/4] rounded-t-full shadow-[0_40px_80px_-40px_rgba(61,43,34,0.5)]"
            />
          </motion.div>

          <motion.div
            style={{ y: ySmall }}
            className="absolute bottom-0 right-0 w-[50%] sm:w-[44%]"
          >
            <RevealImage
              id={IMAGES.aboutSmall}
              alt="Makeup artist perfecting a bride's look"
              sizes="(min-width: 1024px) 22vw, 50vw"
              delay={0.25}
              className="aspect-[4/5] rounded-[2rem] border-[10px] border-ivory shadow-[0_40px_80px_-30px_rgba(61,43,34,0.55)]"
            />
          </motion.div>

          <motion.div
            style={{ y: yBadge }}
            className="absolute right-[6%] top-[4%] sm:right-[14%]"
          >
            <Reveal delay={0.5} y={20}>
              <div className="grid size-28 animate-float place-items-center rounded-full bg-cocoa text-center text-ivory shadow-2xl md:size-36">
                <div>
                  <p className="font-display text-4xl leading-none text-champagne-light md:text-5xl">12+</p>
                  <p className="mt-1.5 text-[0.55rem] uppercase tracking-[0.28em] text-ivory/70 md:text-[0.6rem]">
                    Years of
                    <br />
                    artistry
                  </p>
                </div>
              </div>
            </Reveal>
          </motion.div>
        </div>

        {/* Story */}
        <div className="lg:col-span-6 lg:pl-12">
          <Eyebrow>Our Story</Eyebrow>
          <SplitHeading
            text="Where Beauty|Meets *Elegance.*"
            className="mt-6 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.02] text-cocoa"
          />

          <Reveal delay={0.15}>
            <p className="mt-9 text-lg leading-[1.8] text-taupe">
              <span className="float-left mr-3 mt-1 font-display text-7xl leading-[0.8] text-gold-deep">É</span>
              lora began in {SALON.established} as a two-chair studio on Linking Road with one simple belief: every woman
              deserves to feel like the most beautiful version of herself. Today our team of eighteen stylists, colourists
              and makeup artists brings that belief to every appointment.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-5 text-lg leading-[1.8] text-taupe">
              From a quick blow-dry before a big meeting to a bridal look your family will talk about for years, we take
              time to understand you first. Then we bring the vision to life with the finest products and techniques.
            </p>
          </Reveal>

          <Reveal delay={0.35} className="mt-10 flex items-center gap-5">
            <p className="font-script text-5xl leading-none text-gold-deep">{SALON.founder}</p>
            <span className="h-10 w-px bg-cocoa/15" />
            <p className="text-xs uppercase leading-relaxed tracking-[0.24em] text-taupe">
              Founder &amp;
              <br />
              Creative Director
            </p>
          </Reveal>

          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-cocoa/10 pt-10 sm:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={0.1 * i} y={24}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl text-cocoa md:text-[2.75rem]">
                  <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
                  {s.label === 'Google rating' && <span className="ml-1 text-2xl text-champagne">★</span>}
                </dd>
                <p className="mt-2 text-[0.68rem] uppercase tracking-[0.2em] text-taupe" aria-hidden="true">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
