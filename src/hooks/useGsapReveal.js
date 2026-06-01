import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Animates children with a staggered fade-up reveal on scroll.
 */
export function useGsapReveal(options = {}) {
  const ref = useRef(null)
  const {
    selector = '.reveal-item',
    y = 48,
    duration = 0.9,
    stagger = 0.12,
    start = 'top 85%',
  } = options

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const items = container.querySelectorAll(selector)
    if (!items.length) return

    const ctx = gsap.context(() => {
      gsap.set(items, { opacity: 0, y })

      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start,
          toggleActions: 'play none none reverse',
        },
      })
    }, container)

    return () => ctx.revert()
  }, [selector, y, duration, stagger, start])

  return ref
}
