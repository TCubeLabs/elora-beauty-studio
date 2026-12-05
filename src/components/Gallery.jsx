import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import Img from './ui/Img'
import { Eyebrow, Reveal, SplitHeading } from './ui/Reveal'
import { Button } from './ui/Button'
import { GALLERY, GALLERY_SERVICE, img } from '../data/site'
import { EASE } from '../lib/motion'
import { useScrollLock } from '../lib/smooth'

const FILTERS = ['All', 'Hair', 'Bridal', 'Skin', 'Studio']

const SPAN = {
  big: 'col-span-2 row-span-2',
  wide: 'col-span-2',
  tall: 'row-span-2',
  base: '',
}

export default function Gallery({ onBook }) {
  const [filter, setFilter] = useState('All')
  const [openIndex, setOpenIndex] = useState(null)

  const items = useMemo(() => (filter === 'All' ? GALLERY : GALLERY.filter((g) => g.cat === filter)), [filter])

  return (
    <section id="gallery" className="relative bg-ivory py-24 md:py-36">
      <div className="container-luxe">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>The Lookbook</Eyebrow>
            <SplitHeading
              text="Artistry in|Every *Detail.*"
              className="mt-6 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.02] text-cocoa"
            />
          </div>

          <Reveal delay={0.2}>
            <div role="tablist" aria-label="Filter gallery" className="flex flex-wrap gap-1 sm:gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  role="tab"
                  type="button"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={`relative rounded-full px-3 py-2.5 text-[0.66rem] font-medium uppercase tracking-[0.16em] transition-colors duration-300 sm:px-5 sm:text-[0.7rem] sm:tracking-[0.22em] ${
                    filter === f ? 'text-ivory' : 'text-cocoa/70 hover:text-cocoa'
                  }`}
                >
                  {filter === f && (
                    <motion.span
                      layoutId="gallery-filter"
                      className="absolute inset-0 rounded-full bg-cocoa"
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  )}
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div
          layout
          className="mt-14 grid grid-flow-dense auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:grid-cols-4 md:auto-rows-[230px] md:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {items.map((g, i) => (
              <motion.button
                layout
                key={g.id}
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`Open image: ${g.title}`}
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.35 } }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ duration: 0.9, ease: EASE, delay: (i % 4) * 0.08 }}
                className={`group relative overflow-hidden bg-sand text-left ${SPAN[g.size]} ${
                  g.size === 'tall' ? 'rounded-t-full rounded-b-3xl' : 'rounded-3xl'
                }`}
              >
                <Img
                  id={g.img}
                  alt={g.title}
                  sizes={g.size === 'big' || g.size === 'wide' ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'}
                  widths={[400, 700, 1000, 1400]}
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-espresso/80 via-espresso/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 md:p-6">
                  <p className="eyebrow text-[0.6rem] text-champagne-light">{g.cat}</p>
                  <p className="mt-1.5 font-display text-xl italic text-ivory md:text-2xl">{g.title}</p>
                </div>
                <span className="absolute right-4 top-4 grid size-10 scale-50 place-items-center rounded-full bg-ivory/90 text-cocoa opacity-0 backdrop-blur transition-all duration-500 ease-luxe group-hover:scale-100 group-hover:opacity-100">
                  <Maximize2 className="size-4" strokeWidth={1.6} />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            items={items}
            index={openIndex}
            setIndex={setOpenIndex}
            onClose={() => setOpenIndex(null)}
            onBook={onBook}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

function Lightbox({ items, index, setIndex, onClose, onBook }) {
  const [dir, setDir] = useState(0)
  useScrollLock(true)

  const go = useCallback(
    (d) => {
      setDir(d)
      setIndex((i) => (i + d + items.length) % items.length)
    },
    [items.length, setIndex],
  )

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  const item = items[index]
  const service = GALLERY_SERVICE[item.cat]

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${item.title}`}
      className="fixed inset-0 z-[80] flex flex-col bg-espresso/95 text-ivory backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="container-luxe flex items-center justify-between py-5">
        <p className="eyebrow tabular-nums text-ivory/60">
          {String(index + 1).padStart(2, '0')} <span className="text-champagne">/</span> {String(items.length).padStart(2, '0')}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="grid size-11 place-items-center rounded-full border border-ivory/25 transition-colors hover:bg-ivory hover:text-espresso"
        >
          <X className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 md:px-24" onClick={onClose}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={item.id}
            src={img(item.img, 1600)}
            alt={item.title}
            custom={dir}
            variants={{
              enter: (d) => ({ x: d * 140, opacity: 0, scale: 0.94 }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (d) => ({ x: d * -140, opacity: 0, scale: 0.94 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.65, ease: EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1)
              else if (info.offset.x > 80) go(-1)
            }}
            onClick={(e) => e.stopPropagation()}
            draggable={false}
            className="max-h-full max-w-full cursor-grab select-none rounded-2xl object-contain shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)] active:cursor-grabbing"
          />
        </AnimatePresence>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            go(-1)
          }}
          aria-label="Previous image"
          className="absolute left-3 grid size-12 place-items-center rounded-full border border-ivory/25 bg-espresso/40 backdrop-blur transition-colors hover:bg-ivory hover:text-espresso md:left-8 md:size-14"
        >
          <ChevronLeft className="size-5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            go(1)
          }}
          aria-label="Next image"
          className="absolute right-3 grid size-12 place-items-center rounded-full border border-ivory/25 bg-espresso/40 backdrop-blur transition-colors hover:bg-ivory hover:text-espresso md:right-8 md:size-14"
        >
          <ChevronRight className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="container-luxe flex flex-col items-center gap-5 py-6 md:flex-row md:justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="text-center md:text-left"
          >
            <p className="eyebrow text-[0.6rem] text-champagne">{item.cat}</p>
            <p className="mt-1 font-display text-2xl italic">{item.title}</p>
          </motion.div>
        </AnimatePresence>

        <div className="hidden gap-2 lg:flex">
          {items.map((g, i) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setDir(i > index ? 1 : -1)
                setIndex(i)
              }}
              aria-label={`Show ${g.title}`}
              className={`size-12 overflow-hidden rounded-lg transition-all duration-300 ${
                i === index ? 'opacity-100 ring-2 ring-champagne ring-offset-2 ring-offset-espresso' : 'opacity-40 hover:opacity-80'
              }`}
            >
              <img src={img(g.img, 120, '&h=120')} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>

        {service && (
          <Button
            variant="gold"
            size="sm"
            onClick={() => {
              onClose()
              onBook(service)
            }}
          >
            Book this look
          </Button>
        )}
      </div>
    </motion.div>
  )
}
