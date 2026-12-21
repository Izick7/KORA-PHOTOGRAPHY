import { Link } from "react-router-dom"

import { site } from "../data/content"

const studioLinks = [
  { label: "Portraits", to: "/services#professional-portrait" },
  { label: "Personal Branding", to: "/services#personal-brand" },
  { label: "Creative Direction", to: "/services#creative-portrait" },
]

const pageLinks = [
  { label: "Work", to: "/work" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
]

function Footer() {
  return (
    <footer className="border-t border-kora-border/10 bg-kora-black px-6 pb-12 pt-24 text-kora-ivory md:px-12 md:pb-16 md:pt-32">

      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-12 md:gap-8">

          <div className="flex flex-col gap-6 md:col-span-4">
            <Link
              to="/"
              className="font-sans text-2xl font-medium uppercase tracking-[0.2em] text-kora-ivory"
            >
              KORA
            </Link>
            <p className="max-w-[280px] font-sans text-sm leading-[1.6] text-kora-muted">
              Intentional portraits and personal-brand imagery for people
              building their visibility.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 sm:col-span-1 md:col-span-7 md:col-start-6">

            <div className="flex flex-col gap-4">
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-kora-muted">
                STUDIO
              </span>
              <ul className="flex flex-col gap-3 font-sans text-sm text-kora-ivory/80">
                {studioLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="transition-colors hover:text-kora-ivory"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-kora-muted">
                PAGES
              </span>
              <ul className="flex flex-col gap-3 font-sans text-sm text-kora-ivory/80">
                {pageLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="transition-colors hover:text-kora-ivory"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-kora-muted">
                REACH US
              </span>
              <ul className="flex flex-col gap-3 font-sans text-sm text-kora-ivory/80">
                <li>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-kora-ivory"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="transition-colors hover:text-kora-ivory"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="transition-colors hover:text-kora-ivory"
                  >
                    Book a session
                  </Link>
                </li>
              </ul>
              <span className="mt-4 block font-sans text-xs font-light text-kora-muted">
                {site.location}
              </span>
            </div>

          </div>

        </div>

        <div className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-kora-border/10 pt-8 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-kora-muted md:mt-32 md:flex-row">

          <span>© {new Date().getFullYear()} KORA STUDIOS</span>

          <span>BUILT TO BE SEEN.</span>

        </div>

      </div>

    </footer>
  )
}

export default Footer
