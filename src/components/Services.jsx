import { serviceOptions } from '../constants/amenities'
import { useGsapReveal } from '../hooks/useGsapReveal'

export default function Services() {
  const revealRef = useGsapReveal()

  return (
    <section
      id="services"
      className="relative bg-hazelnut px-6 py-24 sm:px-10 sm:py-32"
    >
      <div ref={revealRef} className="mx-auto max-w-4xl text-center">
        <p className="reveal-item text-sm font-medium tracking-[0.3em] text-almond-dark uppercase">
          Service Options
        </p>
        <h2 className="reveal-item mt-4 text-3xl font-semibold text-mocha sm:text-4xl">
          From sunrise to lunch
        </h2>
        <p className="reveal-item mx-auto mt-6 max-w-2xl text-lg text-mocha/80">
          Whether you&apos;re dining in with friends, grabbing takeout on the
          go, or fueling your morning with breakfast and brunch — we&apos;ve got
          you covered through lunch and beyond.
        </p>

        <ul className="reveal-item mt-12 flex flex-wrap justify-center gap-3">
          {serviceOptions.map((service) => (
            <li
              key={service}
              className="rounded-full bg-latte px-6 py-3 text-sm font-semibold tracking-wide text-mocha shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md"
            >
              {service}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
