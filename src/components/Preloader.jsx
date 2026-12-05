import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { EASE, EASE_IN_OUT } from '../lib/motion'
import { SALON } from '../data/site'

export default function Preloader({ onDone }) {
  const done = useRef(onDone)
  done.current = onDone

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => done.current(), reduce ? 300 : 2200)
    return () => clearTimeout(t)
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-espresso text-ivory"
      exit={{ y: '-100%', transition: { duration: 1.15, ease: EASE_IN_OUT } }}
      aria-hidden="true"
    >
      <div className="flex overflow-hidden pl-[0.3em] font-display text-5xl tracking-[0.3em] md:text-7xl">
        {SALON.wordmark.split('').map((c, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.15 + i * 0.09, duration: 0.95, ease: EASE }}
          >
            {c}
          </motion.span>
        ))}
      </div>
      <motion.div
        className="mt-7 h-px w-44 origin-left bg-champagne"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.75, duration: 1.2, ease: EASE }}
      />
      <motion.p
        className="eyebrow mt-5 text-champagne-light"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.8 }}
      >
        Beauty Studio · Est. {SALON.established}
      </motion.p>
    </motion.div>
  )
}
