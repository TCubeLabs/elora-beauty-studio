import { motion } from 'framer-motion'
import { EASE, EASE_IN_OUT, VIEWPORT } from '../../lib/motion'
import Img from './Img'

/** Fades + lifts its children into place when scrolled into view. */
export function Reveal({ children, delay = 0, y = 40, x = 0, className = '', as = 'div', ...rest }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

/** Small uppercase label with a gold rule in front. */
export function Eyebrow({ children, className = '', light = false, delay = 0 }) {
  return (
    <Reveal delay={delay} y={16} className={`flex items-center gap-4 ${className}`}>
      <motion.span
        className={`h-px w-10 origin-left ${light ? 'bg-champagne' : 'bg-champagne'}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.1, ease: EASE, delay: delay + 0.15 }}
      />
      <span className={`eyebrow ${light ? 'text-champagne-light' : 'text-gold-deep'}`}>{children}</span>
    </Reveal>
  )
}

/**
 * Heading whose words rise out of a mask one after another.
 * Use "|" for a line break and wrap words in *asterisks* to set them in gold italics.
 * Pass `play` to control timing manually (e.g. the hero waits for the preloader).
 */
export function SplitHeading({
  text,
  as = 'h2',
  className = '',
  emClassName = 'italic text-gold-deep',
  delay = 0,
  stagger = 0.07,
  play,
}) {
  const Tag = motion[as]
  const plain = text.replace(/[|*]/g, ' ').replace(/\s+/g, ' ').trim()
  const trigger =
    play === undefined
      ? { whileInView: 'show', viewport: VIEWPORT }
      : { animate: play ? 'show' : 'hidden' }

  let index = 0
  let inEm = false

  return (
    <Tag className={className} initial="hidden" {...trigger} aria-label={plain}>
      {text.split('|').map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line
            .trim()
            .split(/\s+/)
            .map((raw, wi) => {
              let word = raw
              if (word.startsWith('*')) {
                inEm = true
                word = word.slice(1)
              }
              const closes = word.endsWith('*')
              if (closes) word = word.slice(0, -1)
              const isEm = inEm
              if (closes) inEm = false
              const i = index++
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
                  <motion.span
                    className={`inline-block ${isEm ? emClassName : ''}`}
                    variants={{
                      hidden: { y: '115%', rotate: 3 },
                      show: {
                        y: '0%',
                        rotate: 0,
                        transition: { duration: 1.1, ease: EASE, delay: delay + i * stagger },
                      },
                    }}
                  >
                    {word}
                  </motion.span>
                  {' '}
                </span>
              )
            })}
        </span>
      ))}
    </Tag>
  )
}

/** Image that wipes open from the bottom and settles from a slight zoom. */
export function RevealImage({ id, alt, className = '', imgClassName = '', sizes, delay = 0, priority }) {
  return (
    <motion.div
      className={`relative overflow-hidden bg-sand ${className}`}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={VIEWPORT}
      transition={{ duration: 1.4, ease: EASE_IN_OUT, delay }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.3 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 2, ease: EASE, delay }}
      >
        <Img id={id} alt={alt} sizes={sizes} priority={priority} className={`h-full w-full object-cover ${imgClassName}`} />
      </motion.div>
    </motion.div>
  )
}
