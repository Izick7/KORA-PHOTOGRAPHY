import { useState } from "react"
import { Link, NavLink } from "react-router-dom"

const navItems = [
  { label: "WORK", path: "/work" },
  { label: "SERVICES", path: "/services" },
  { label: "ABOUT", path: "/about" },
  { label: "CONTACT", path: "/contact" },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="relative border-b border-kora-border bg-kora-ivory px-6 py-6 md:px-10">

      <div className="flex items-center justify-between">

        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="font-sans text-[21px] font-medium leading-none tracking-[0.34em] text-kora-black"
        >
          KORA
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex md:items-center gap-10">

          <nav aria-label="Primary" className="flex gap-10">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-[12px] font-normal leading-none tracking-[0.14em] text-kora-black underline-offset-8 transition-colors ${
                    isActive ? "underline" : "hover:underline"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/contact"
            className="bg-kora-black px-6 py-4 font-sans text-[11px] tracking-[0.18em] text-kora-white transition-colors duration-300 hover:bg-kora-sand hover:text-kora-black"
          >
            BOOK A SESSION
          </Link>

        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="block text-black focus:outline-none md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>

      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-0 top-full z-50 flex w-full flex-col gap-4 border-b border-kora-border bg-kora-ivory px-6 py-6 shadow-md md:hidden"
        >

          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `py-1 font-sans text-[15px] font-medium text-kora-black ${
                    isActive ? "underline underline-offset-4" : "hover:underline"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="w-full bg-kora-black py-3 text-center font-sans text-[11px] tracking-[0.18em] text-kora-white"
          >
            BOOK A SESSION
          </Link>

        </div>
      )}

    </header>
  )
}

export default Navbar
