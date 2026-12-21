import { Link } from "react-router-dom"

function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-kora-ivory px-6 py-24 text-center md:px-12">

      <span className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-kora-muted">
        404
      </span>

      <h1 className="mt-6 font-display text-6xl leading-[0.9] tracking-[-0.03em] text-kora-black sm:text-8xl">
        Page not found.
      </h1>

      <p className="mt-6 max-w-sm font-sans text-base leading-[1.6] text-kora-muted">
        The page you're looking for has moved or never existed. Let's get you
        back to the work.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">

        <Link
          to="/"
          className="inline-flex h-14 items-center justify-center bg-kora-black px-8 font-sans text-[11px] font-medium uppercase leading-none tracking-[0.22em] text-kora-white transition-colors duration-300 hover:bg-kora-muted"
        >
          Back home
        </Link>

        <Link
          to="/work"
          className="inline-flex h-14 items-center justify-center border border-kora-black/30 px-8 font-sans text-[11px] font-medium uppercase leading-none tracking-[0.22em] text-kora-black transition-colors duration-300 hover:bg-kora-black hover:text-kora-white"
        >
          View the work
        </Link>

      </div>

    </section>
  )
}

export default NotFound
