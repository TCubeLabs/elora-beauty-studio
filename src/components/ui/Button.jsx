import { ArrowUpRight } from 'lucide-react'
import { scrollToId } from '../../lib/smooth'

/** Anchor that glides to a section with smooth scrolling. */
export function ScrollLink({ to, children, onClick, ...rest }) {
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        e.preventDefault()
        onClick?.(e)
        scrollToId(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

const VARIANTS = {
  gold: 'bg-champagne text-espresso hover:bg-champagne-light shadow-[0_14px_40px_-14px_rgba(201,164,106,0.9)]',
  dark: 'bg-cocoa text-ivory hover:bg-espresso shadow-[0_14px_40px_-18px_rgba(35,23,16,0.8)]',
  outlineLight: 'border border-ivory/40 bg-ivory/5 text-ivory backdrop-blur-md hover:bg-ivory hover:text-espresso',
  outlineDark: 'border border-cocoa/25 text-cocoa hover:bg-cocoa hover:text-ivory',
  whatsapp: 'bg-whatsapp text-white hover:brightness-95 shadow-[0_14px_40px_-16px_rgba(37,211,102,0.9)]',
}

const SIZES = {
  sm: 'px-5 py-3 text-[0.68rem]',
  md: 'px-7 py-4 text-[0.74rem]',
  lg: 'px-8 py-5 text-[0.78rem]',
}

/**
 * Pill button. Give it `to` to scroll to a section, `href` for an external link,
 * or neither for a plain <button>.
 */
export function Button({
  to,
  href,
  variant = 'gold',
  size = 'md',
  icon: Icon = ArrowUpRight,
  shine = variant === 'gold',
  className = '',
  children,
  ...rest
}) {
  const classes = `group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-full font-medium uppercase tracking-[0.2em] transition-all duration-500 ease-luxe hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${className}`

  const inner = (
    <>
      {shine && (
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] skew-x-[-20deg] bg-white/40 group-hover:animate-shine" />
      )}
      <span className="relative">{children}</span>
      {Icon && (
        <Icon
          className={`relative size-4 shrink-0 transition-transform duration-500 ease-luxe ${
            Icon === ArrowUpRight ? 'group-hover:rotate-45' : 'group-hover:scale-110'
          }`}
          strokeWidth={1.6}
        />
      )}
    </>
  )

  if (to)
    return (
      <ScrollLink to={to} className={classes} {...rest}>
        {inner}
      </ScrollLink>
    )
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {inner}
      </a>
    )
  return (
    <button type="button" className={classes} {...rest}>
      {inner}
    </button>
  )
}
