import { Sparkle } from './ui/BrandIcons'
import { MARQUEE } from '../data/site'

export default function Marquee() {
  return (
    <section aria-label="Signature treatments" className="relative overflow-hidden border-b border-cocoa/10 bg-ivory py-7 md:py-9">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {MARQUEE.map((word, i) => (
              <li key={word} className="flex items-center gap-8 px-8 md:gap-12 md:px-12">
                <span
                  className={`whitespace-nowrap font-display text-4xl md:text-6xl ${
                    i % 2 === 0 ? 'italic text-cocoa' : 'text-outline text-gold-deep/70'
                  }`}
                >
                  {word}
                </span>
                <Sparkle className="size-4 text-champagne md:size-5" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
