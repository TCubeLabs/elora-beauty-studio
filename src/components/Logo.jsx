import { ScrollLink } from './ui/Button'
import { SALON } from '../data/site'

export default function Logo({ light = false, className = '', onClick }) {
  return (
    <ScrollLink
      to="top"
      onClick={onClick}
      aria-label={`${SALON.name}, back to top`}
      className={`group flex shrink-0 flex-col whitespace-nowrap leading-none ${className}`}
    >
      <span
        className={`font-display text-[1.6rem] tracking-[0.32em] transition-colors duration-500 ${
          light ? 'text-ivory' : 'text-cocoa'
        }`}
      >
        {SALON.wordmark}
      </span>
      <span
        className={`mt-1.5 text-[0.52rem] font-medium uppercase tracking-[0.5em] transition-colors sm:tracking-[0.62em] duration-500 ${
          light ? 'text-champagne-light' : 'text-gold-deep'
        }`}
      >
        Beauty Studio
      </span>
    </ScrollLink>
  )
}
