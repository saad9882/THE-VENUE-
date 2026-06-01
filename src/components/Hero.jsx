import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useParallax } from '../hooks/useParallax'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const contentRef = useRef(null)
  const { sectionRef, bgRef } = useParallax(0.25)

  useEffect(() => {
    const content = contentRef.current
    if (!content) return

    const items = content.querySelectorAll('.hero-animate')
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 2.9,
        },
      )
    }, content)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/hero-cafe.jpg"
          alt="The VENUE cafe interior"
          className="absolute inset-0 h-[120%] w-full -top-[10%] object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-mocha/75 via-mocha/55 to-mocha/80" />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-4xl px-6 pt-24 pb-20 text-center sm:px-10"
      >
        <p className="hero-animate text-sm font-medium tracking-[0.35em] text-almond-light uppercase sm:text-base">
          Specialty Coffee & Workspace
        </p>
        <h1 className="hero-animate mt-5 text-balance text-4xl leading-tight font-semibold text-latte sm:text-5xl md:text-6xl lg:text-7xl">
          The most delicious coffee in Lisbon
        </h1>
        <p className="hero-animate mx-auto mt-6 max-w-xl text-lg text-latte/85 sm:text-xl">
          Pull up a chair, plug in, and stay awhile. Your table is waiting at
          The VENUE.
        </p>
        <div className="hero-animate mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#menu"
            className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-almond px-8 py-3.5 text-sm font-semibold tracking-wide text-mocha uppercase transition-all hover:bg-almond-light hover:shadow-lg hover:shadow-almond/25 active:scale-[0.98]"
          >
            View Menu
          </a>
          <a
            href="#workspace"
            className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-latte/40 px-8 py-3.5 text-sm font-medium tracking-wide text-latte uppercase transition-all hover:border-almond hover:text-almond-light"
          >
            Explore Workspace
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <span className="block h-10 w-px animate-pulse bg-latte/40" />
      </div>
    </section>
  )
}
