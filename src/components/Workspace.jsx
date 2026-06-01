import { amenities, seatingOptions } from '../constants/amenities'
import { useGsapReveal } from '../hooks/useGsapReveal'
import AmenityIcon from './icons/AmenityIcon'
import ParallaxSection from './ParallaxSection'

export default function Workspace() {
  const revealRef = useGsapReveal({ stagger: 0.08 })

  return (
    <ParallaxSection
      id="workspace"
      imageSrc="/workspace-bg.jpg"
      imageAlt="Workspace seating at The VENUE"
      overlayClass="bg-mocha/72"
      speed={0.32}
      minHeight="min-h-0"
    >
      <div
        ref={revealRef}
        className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32"
      >
        <div className="reveal-item text-center">
          <p className="text-sm font-medium tracking-[0.3em] text-almond-light uppercase">
            Workspace & Amenities
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-latte sm:text-4xl">
            Built for how you work
          </h2>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((item) => (
            <div
              key={item.id}
              className="reveal-item group flex items-start gap-4 rounded-2xl border border-latte/10 bg-latte/10 p-5 backdrop-blur-sm transition-colors hover:border-almond/40 hover:bg-latte/15"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-almond/20 text-almond-light transition-colors group-hover:bg-almond/30">
                <AmenityIcon name={item.icon} />
              </div>
              <div>
                <h3 className="font-medium text-latte">{item.label}</h3>
                {item.description && (
                  <p className="mt-1 text-sm text-latte/70">{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal-item mt-16">
          <h3 className="text-center text-lg font-medium text-almond-light">
            Seating Options
          </h3>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {seatingOptions.map((seat) => (
              <span
                key={seat.label}
                className="inline-flex items-center gap-2 rounded-full border border-latte/20 bg-mocha/30 px-4 py-2 text-sm text-latte backdrop-blur-sm"
              >
                <AmenityIcon name={seat.icon} className="h-4 w-4 text-almond" />
                {seat.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ParallaxSection>
  )
}
