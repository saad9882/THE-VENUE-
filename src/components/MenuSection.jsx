import { menuCategories } from '../constants/menuData'
import { useGsapReveal } from '../hooks/useGsapReveal'

export default function MenuSection() {
  const revealRef = useGsapReveal({ selector: '.menu-reveal', stagger: 0.1 })

  return (
    <section id="menu" className="bg-latte px-6 py-24 sm:px-10 sm:py-32">
      <div ref={revealRef} className="mx-auto max-w-5xl">
        <div className="menu-reveal text-center">
          <p className="text-sm font-medium tracking-[0.3em] text-almond-dark uppercase">
            Our Menu
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-mocha sm:text-4xl md:text-5xl">
            Crafted with care
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-mocha/70">
            All prices in EUR. Ask our baristas about seasonal specials.
          </p>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
          {menuCategories.map((category) => (
            <article
              key={category.id}
              className="menu-reveal rounded-2xl border border-hazelnut bg-hazelnut/50 p-6 sm:p-8"
            >
              <h3 className="border-b border-almond/30 pb-4 text-lg font-semibold tracking-wide text-mocha uppercase">
                {category.title}
              </h3>
              <ul className="mt-6 space-y-4">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="group border-b border-mocha/5 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium tracking-wide text-mocha uppercase transition-colors group-hover:text-almond-dark">
                        {item.name}
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-almond-dark">
                        €{item.price}
                      </span>
                    </div>
                    {item.note && (
                      <p className="mt-1 text-xs text-mocha/55 italic">
                        {item.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
