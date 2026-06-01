import { useGsapReveal } from '../hooks/useGsapReveal'
import ParallaxSection from './ParallaxSection'

export default function About() {
  const revealRef = useGsapReveal()

  return (
    <ParallaxSection
      id="about"
      imageSrc="/about-bg.jpg"
      imageAlt="Cozy cafe atmosphere with warm lighting"
      overlayClass="bg-mocha/65"
      speed={0.28}
      minHeight="min-h-0"
    >
      <div
        ref={revealRef}
        className="mx-auto max-w-3xl px-6 py-24 text-center sm:px-10 sm:py-32"
      >
        <p className="reveal-item text-sm font-medium tracking-[0.3em] text-almond-light uppercase">
          About Us
        </p>
        <h2 className="reveal-item mt-4 text-3xl font-semibold text-latte sm:text-4xl md:text-5xl">
          Where comfort meets creativity
        </h2>
        <div className="reveal-item mx-auto mt-6 h-px w-20 bg-almond/50" />
        <p className="reveal-item mt-8 text-lg leading-relaxed text-latte/90">
          Step into a space designed for slow mornings and focused afternoons.
          Our cozy atmosphere is bathed in beautiful lighting, with a curated
          soundtrack that sets the perfect mood — whether you&apos;re sipping an
          espresso or diving deep into your latest project.
        </p>
        <p className="reveal-item mt-6 text-lg leading-relaxed text-latte/85">
          The VENUE is the ideal spot for digital nomads and coworking,
          catching up with friends over brunch, or hosting intimate workshops.
          Everyone belongs at our table.
        </p>
      </div>
    </ParallaxSection>
  )
}
