import { useParallax } from '../hooks/useParallax'

/**
 * Section wrapper with parallax background image and content overlay.
 */
export default function ParallaxSection({
  id,
  imageSrc,
  imageAlt = '',
  overlayClass = 'bg-mocha/70',
  speed = 0.3,
  className = '',
  children,
  minHeight = 'min-h-[70vh]',
}) {
  const { sectionRef, bgRef } = useParallax(speed)

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative overflow-hidden ${minHeight} ${className}`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 h-[120%] w-full -top-[10%] object-cover will-change-transform"
          loading="lazy"
        />
        <div className={`absolute inset-0 ${overlayClass}`} />
      </div>
      <div className="relative z-10">{children}</div>
    </section>
  )
}
