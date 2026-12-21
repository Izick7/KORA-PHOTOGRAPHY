function PageHero({ label, title, intro, meta }) {
  return (
    <section className="bg-kora-ivory">
      <div className="mx-auto max-w-[1680px] px-6 pb-16 pt-16 md:px-12 md:pb-20 md:pt-24 lg:pt-28">

        <span className="font-sans text-[10px] font-medium leading-none tracking-[0.2em] text-kora-muted uppercase">
          {label}
        </span>

        <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end md:gap-8">

          <h1 className="font-display text-[3.25rem] leading-[0.88] tracking-[-0.04em] text-kora-black sm:text-7xl md:col-span-8 md:text-8xl lg:text-[8rem]">
            {title}
          </h1>

          <div className="flex flex-col gap-6 md:col-span-4 md:pb-3">

            {intro && (
              <p className="max-w-md font-sans text-base leading-[1.6] text-kora-muted md:text-lg">
                {intro}
              </p>
            )}

            {meta}

          </div>

        </div>

      </div>

      <hr className="border-kora-border" />
    </section>
  )
}

export default PageHero
