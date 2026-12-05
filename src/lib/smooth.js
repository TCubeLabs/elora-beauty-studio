import Lenis from 'lenis'
import { useEffect } from 'react'

let lenis = null
let locks = 0

function applyLock() {
  const locked = locks > 0
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  if (lenis) locked ? lenis.stop() : lenis.start()
}

export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  })
  applyLock()
  let frame
  const raf = (time) => {
    lenis?.raf(time)
    frame = requestAnimationFrame(raf)
  }
  frame = requestAnimationFrame(raf)
  return () => {
    cancelAnimationFrame(frame)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id) {
  if (id === 'top') {
    if (lenis) lenis.scrollTo(0, { force: true })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: 0, force: true })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function lockScroll() {
  locks += 1
  applyLock()
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1)
  applyLock()
}

export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return
    lockScroll()
    return unlockScroll
  }, [active])
}
