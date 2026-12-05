import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Award, Gem, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'
import { Eyebrow, Reveal, RevealImage, SplitHeading } from './ui/Reveal'
import { Button } from './ui/Button'
import { BRANDS, IMAGES, WHY_US } from '../data/site'
import { EASE, VIEWPORT } from '../lib/motion'

const ICONS = { Award, Gem, HeartHandshake, ShieldCheck, Sparkles }

export default function WhyUs() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const glowY = useTransform(scrollYProgress, [0, 1], ['-20%', '30%'])

  return (
    <section id="why" ref={ref} className="relative overflow-hidden bg-cocoa py-24 text-ivory md:py-36">
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -left-40 top-0 size-[42rem] rounded-full bg-champagne/10 blur-3xl"
      />
      <div className="pointer-events-none absolute -bottom-40 right-0 size-[30rem] rounded-full bg-blush-deep/10 blur-3xl" />

      <div className="container-luxe relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
          <Eyebrow light>Why Choose Us</Eyebrow>
          <SplitHeading
            text="The Élora|*Difference.*"
            className="mt-6 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.02] text-ivory"
            emClassName="italic text-champagne"
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ivory/70">
              Luxury lives in the details. Here is what every guest can count on, whether it is your first visit or your
              fiftieth.
            </p>
          </Reveal>

          <div className="mt-12 flex items-end gap-6">
            <RevealImage
              id={IMAGES.why}
              alt="Premium makeup brushes and cosmetics used at Élora"
              sizes="(min-width: 1024px) 18vw, 40vw"
              className="aspect-[3/4] w-[46%] max-w-[15rem] rounded-t-full"
            />
            <Reveal delay={0.3} className="pb-2">
              <p className="eyebrow text-[0.6rem] text-champagne">Products we trust</p>
              <ul className="mt-4 space-y-2 font-display text-lg italic text-ivory/80">
                {BRANDS.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-10">
          <ul>
            {WHY_US.map((item, i) => {
              const Icon = ICONS[item.icon]
              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 1, ease: EASE, delay: i * 0.08 }}
                  className="group relative flex gap-6 border-b border-ivory/10 py-10 first:pt-2 md:gap-10"
                >
                  <span className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-champagne/60 transition-transform duration-700 ease-luxe group-hover:scale-x-100" />
                  <div className="relative grid size-16 shrink-0 place-items-center md:size-20">
                    <span className="absolute inset-0 animate-rotate-slow rounded-full border border-dashed border-champagne/35" />
                    <span className="absolute inset-1.5 rounded-full bg-espresso/40 transition-all duration-700 ease-luxe group-hover:inset-0 group-hover:bg-champagne" />
                    <Icon
                      className="relative size-7 text-champagne transition-all duration-700 ease-luxe group-hover:-rotate-12 group-hover:scale-110 group-hover:text-espresso md:size-8"
                      strokeWidth={1.2}
                    />
                  </div>
                  <div className="transition-transform duration-700 ease-luxe group-hover:translate-x-2">
                    <h3 className="text-2xl text-ivory transition-colors duration-500 group-hover:text-champagne-light md:text-[2rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-lg leading-relaxed text-ivory/65">{item.text}</p>
                  </div>
                </motion.li>
              )
            })}
          </ul>

          <Reveal className="mt-12">
            <Button to="booking" variant="gold">
              Experience it yourself
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
