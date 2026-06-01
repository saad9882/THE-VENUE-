import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../constants/navLinks'

/**
 * Fixed top bar with hamburger on all breakpoints.
 * Opens a compact dropdown under the header (not full-screen).
 */
export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef(null)

  const closeMenu = () => setIsOpen(false)
  const toggleMenu = () => setIsOpen((prev) => !prev)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close when clicking outside the header / panel
  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const handleLinkClick = () => {
    closeMenu()
  }

  return (
    <>
      {/* Backdrop — dims page only, sits below header */}
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-mocha/40 backdrop-blur-[2px]"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      )}

      <header
        ref={headerRef}
        className="fixed top-0 right-0 left-0 z-50 w-full"
      >
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a
            href="#home"
            className="shrink-0 text-lg font-semibold tracking-tight text-latte drop-shadow-sm sm:text-xl"
            onClick={handleLinkClick}
          >
            The <span className="text-almond-light">VENUE</span>
          </a>

          <button
            type="button"
            onClick={toggleMenu}
            className="relative z-[60] flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-latte/30 bg-mocha/80 backdrop-blur-md transition-colors hover:border-almond/50 hover:bg-mocha"
            aria-expanded={isOpen}
            aria-controls="nav-menu-panel"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <span
              className={`block h-0.5 w-5 rounded-full bg-latte transition-all duration-300 ${
                isOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-latte transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-latte transition-all duration-300 ${
                isOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </nav>

        {/* Compact menu panel — anchored under the bar */}
        <div
          id="nav-menu-panel"
          className={`absolute top-full right-0 left-0 border-t border-latte/10 bg-mocha shadow-2xl transition-all duration-300 ease-out ${
            isOpen
              ? 'visible max-h-[min(70vh,420px)] translate-y-0 opacity-100'
              : 'invisible max-h-0 -translate-y-2 overflow-hidden opacity-0 pointer-events-none'
          }`}
          aria-hidden={!isOpen}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-end px-5 pt-2 pb-1 sm:px-8">
            <button
              type="button"
              onClick={closeMenu}
              className="text-xs font-semibold tracking-widest text-almond uppercase hover:text-almond-light"
            >
              Close
            </button>
          </div>

          <ul className="mx-auto max-w-7xl px-5 pb-6 sm:px-8">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-latte/10 last:border-0">
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block py-3.5 text-lg font-medium text-latte transition-colors hover:text-almond sm:text-xl"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>
    </>
  )
}
