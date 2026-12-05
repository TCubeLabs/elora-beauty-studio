import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import { Eyebrow, Reveal, SplitHeading } from './ui/Reveal'
import { SALON, TESTIMONIALS, img } from '../data/site'
import { EASE } from '../lib/motion'

const DURATION = 7

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [paused, setPaused] = useState(false)
  const progress = useMotionValue(0)
  const n = TESTIMONIALS.length

  const go = useCallback(
    (next, d) => {
      progress.set(0)
      setDir(d)
      setIndex((next + n) % n)
    },
    [n, progress],
  )

  useEffect(() => {
    if (paused) return
    const controls = animate(progress, 1, {
      duration: DURATION * (1 - progress.get()),
      ease: 'linear',
      onComplete: () => go(index + 1, 1),
    })
    return () => controls.stop()
  }, [index, paused, go, progress])

  const t = TESTIMONIALS[index]

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-linear-to-b from-ivory via-blush/45 to-ivory py-24 md:py-36"
    >
      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Eyebrow>Kind Words</Eyebrow>
          <SplitHeading
            text="Loved by|*Thousands.*"
            className="mt-6 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.02] text-cocoa"
          />

          <Reveal delay={0.2} className="mt-10 flex items-center gap-5">
            <p className="font-display text-7xl leading-none text-cocoa">{SALON.rating}</p>
            <div>
              <div className="flex gap-1 text-champagne">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-current" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-2 text-sm leading-snug text-taupe">
                Average from {SALON.reviewCount}
                <br />
                Google reviews
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3} className="mt-12 hidden items-center gap-3 lg:flex">
            <NavButton onClick={() => go(index - 1, -1)} label="Previous review">
              <ArrowLeft className="size-5" strokeWidth={1.4} />
            </NavButton>
            <NavButton onClick={() => go(index + 1, 1)} label="Next review">
              <ArrowRight className="size-5" strokeWidth={1.4} />
            </NavButton>
          </Reveal>
        </div>

        <Reveal
          delay={0.15}
          className="lg:col-span-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-[2.25rem] bg-ivory/80 p-8 shadow-[0_50px_100px_-50px_rgba(61,43,34,0.45)] ring-1 ring-cocoa/5 backdrop-blur md:p-14">
            <Quote className="absolute right-8 top-8 size-24 rotate-180 text-blush-deep/50 md:size-32" strokeWidth={0.8} />

            <div className="relative min-h-[330px] md:min-h-[300px]" aria-live="polite">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.figure
                  key={index}
                  custom={dir}
                  variants={{
                    enter: (d) => ({ opacity: 0, x: d * 60, filter: 'blur(8px)' }),
                    center: { opacity: 1, x: 0, filter: 'blur(0px)' },
                    exit: (d) => ({ opacity: 0, x: d * -60, filter: 'blur(8px)' }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <div className="flex gap-1 text-champagne" aria-label={`${t.rating} out of 5 stars`}>
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="size-5 fill-current" strokeWidth={0} />
                    ))}
                  </div>
                  <blockquote className="mt-7 font-display text-[1.45rem] italic leading-[1.5] text-cocoa md:text-[1.95rem]">
                    “{t.text}”
                  </blockquote>
                  <figcaption className="mt-9 flex items-center gap-4">
                    <img
                      src={img(t.avatar, 160, '&h=160&crop=faces')}
                      alt={t.name}
                      className="size-14 rounded-full object-cover ring-2 ring-champagne ring-offset-4 ring-offset-ivory"
                    />
                    <div>
                      <p className="font-display text-xl text-cocoa">{t.name}</p>
                      <p className="mt-0.5 text-xs uppercase tracking-[0.2em] text-taupe">
                        {t.service} · {t.location}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center gap-5">
              <div className="hidden gap-2 sm:flex">
                {TESTIMONIALS.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => go(i, i > index ? 1 : -1)}
                    aria-label={`Show review from ${item.name}`}
                    aria-current={i === index}
                    className={`size-9 overflow-hidden rounded-full transition-all duration-500 ${
                      i === index ? 'scale-110 opacity-100 ring-2 ring-champagne' : 'opacity-45 grayscale hover:opacity-90'
                    }`}
                  >
                    <img src={img(item.avatar, 80, '&h=80&crop=faces')} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <div className="relative h-px flex-1 overflow-hidden bg-cocoa/10">
                <motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-champagne" />
              </div>
              <div className="flex gap-2 lg:hidden">
                <NavButton onClick={() => go(index - 1, -1)} label="Previous review" small>
                  <ArrowLeft className="size-4" strokeWidth={1.4} />
                </NavButton>
                <NavButton onClick={() => go(index + 1, 1)} label="Next review" small>
                  <ArrowRight className="size-4" strokeWidth={1.4} />
                </NavButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function NavButton({ children, onClick, label, small }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`grid place-items-center rounded-full border border-cocoa/20 text-cocoa transition-all duration-500 ease-luxe hover:border-cocoa hover:bg-cocoa hover:text-ivory ${
        small ? 'size-10' : 'size-14'
      }`}
    >
      {children}
    </button>
  )
}
