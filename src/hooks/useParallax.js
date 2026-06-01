import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Applies subtle vertical parallax to a background layer on scroll.
 */
export function useParallax(speed = 0.35) {
  const bgRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const bg = bgRef.current
    const section = sectionRef.current
    if (!bg || !section) return

    const ctx = gsap.context(() => {
      gsap.to(bg, {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [speed])

  return { sectionRef, bgRef }
}
