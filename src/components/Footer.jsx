import { googleMapsUrl, venueAddress } from '../constants/site'

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/the_venue_lisbon/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
  { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
]

function SocialIcon({ name }) {
  const icons = {
    instagram: (
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    ),
    facebook: (
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    ),
    twitter: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  }

  return (
    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-hazelnut bg-mocha text-latte"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <h2 className="text-2xl font-semibold">
            The <span className="text-almond">VENUE</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-latte/70">
            Specialty coffee & workspace cafe in the heart of Lisbon.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-widest text-almond uppercase">
            Location
          </h3>
          <address className="mt-4 not-italic text-sm leading-relaxed text-latte/80">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-almond"
              aria-label={`Open ${venueAddress.full} in Google Maps`}
            >
              {venueAddress.line1}
              <br />
              {venueAddress.line2}
            </a>
            <span className="mt-2 block text-xs text-latte/50">
              Tap address for directions
            </span>
            <a
              href="mailto:hello@thevenue.pt"
              className="mt-3 inline-block text-almond-light hover:text-almond"
            >
              hello@thevenue.pt
            </a>
          </address>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-widest text-almond uppercase">
            Hours
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-latte/80">
            <li className="flex justify-between gap-4">
              <span>Mon – Fri</span>
              <span>7:00 – 22:00</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Saturday</span>
              <span>8:00 – 23:00</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Sunday</span>
              <span>8:00 – 20:00</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-widest text-almond uppercase">
            Connect & Pay
          </h3>
          <div className="mt-4 flex gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-latte/20 text-latte transition-colors hover:border-almond hover:bg-almond/10 hover:text-almond"
                aria-label={link.label}
              >
                <SocialIcon name={link.icon} />
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm text-latte/70">
            We accept credit & debit cards and NFC mobile payments (Apple Pay,
            Google Pay).
          </p>
        </div>
      </div>

      <div className="border-t border-latte/10 px-6 py-6 text-center text-xs text-latte/50 sm:px-10">
        © {new Date().getFullYear()} The VENUE. All rights reserved. Made with love
      </div>
    </footer>
  )
}
