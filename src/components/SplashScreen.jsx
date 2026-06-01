import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Full-screen splash using splash.png.
 * Fades out after exactly 2 seconds via GSAP timeline.
 */
export default function SplashScreen({ onComplete }) {
  const overlayRef = useRef(null)
  const logoRef = useRef(null)

  useEffect(() => {
    const overlay = overlayRef.current
    const logo = logoRef.current
    if (!overlay) return

    let completed = false
    const finish = () => {
      if (completed) return
      completed = true
      onComplete?.()
    }

    const tl = gsap.timeline({
      onComplete: finish,
    })

    // Gentle logo pulse while splash is visible
    if (logo) {
      tl.fromTo(
        logo,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' },
        0,
      )
    }

    // Fade begins at exactly 2 seconds
    tl.to(
      overlay,
      {
        opacity: 0,
        duration: 0.85,
        ease: 'power2.inOut',
        pointerEvents: 'none',
      },
      2,
    )

    return () => tl.kill()
  }, [onComplete])

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-mocha-deep"
      aria-hidden="false"
      aria-label="Loading The VENUE"
      role="dialog"
    >
      <img
        src="/splash.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-mocha-deep/55" />
      <div ref={logoRef} className="relative z-10 text-center">
        <p className="text-xs font-medium tracking-[0.45em] text-latte/80 uppercase">
          Welcome to
        </p>
        <h1 className="mt-3 font-semibold text-5xl tracking-tight text-latte sm:text-6xl md:text-7xl">
          The <span className="text-almond">VENUE</span>
        </h1>
        <div className="mx-auto mt-8 h-px w-16 bg-almond/60" />
      </div>
    </div>
  )
}
