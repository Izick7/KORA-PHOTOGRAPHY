import { Link } from "react-router-dom"

import PageHero from "../components/PageHero"
import FinalCta from "../components/FinalCta"
import { faqs, services } from "../data/content"

function Services() {
  return (
    <>
      <PageHero
        label="SERVICES"
        title={
          <>
            Three
            <br />
            ways in.
          </>
        }
        intro="Different needs, different sessions. Every option includes direction, considered lighting and edited images you can actually use."
      />

      {/* SERVICES */}
      {services.map((service, index) => {
        const isReversed = index % 2 === 1

        return (
          <section
            key={service.id}
            id={service.id}
            className={`scroll-mt-8 px-6 py-20 md:px-12 md:py-28 ${
              isReversed ? "bg-kora-sand" : "bg-kora-ivory"
            }`}
          >

            <div className="mx-auto grid max-w-[1680px] gap-10 md:grid-cols-12 md:items-center md:gap-12">

              <div
                className={`md:col-span-6 ${
                  isReversed ? "md:order-2 md:col-start-7" : ""
                }`}
              >
                <div className="group overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div
                className={`md:col-span-5 ${
                  isReversed ? "md:order-1 md:col-start-1" : "md:col-start-8"
                }`}
              >

                <span className="font-sans text-[10px] font-medium leading-none tracking-[0.18em] text-kora-muted">
                  {service.number}
                </span>

                <h2 className="mt-5 font-display text-4xl leading-[0.95] tracking-[-0.03em] text-kora-black sm:text-5xl lg:text-[3.5rem]">
                  {service.title}
                </h2>

                <p className="mt-6 font-sans text-base leading-[1.6] text-kora-black/70 md:text-lg">
                  {service.summary}
                </p>

                <p className="mt-4 max-w-lg font-sans text-sm leading-[1.7] text-kora-muted">
                  {service.description}
                </p>

                <div className="mt-8 border-t border-kora-black/15 pt-6">

                  <span className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-kora-black">
                    What's included
                  </span>

                  <ul className="mt-4 flex flex-col gap-3">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 font-sans text-sm leading-[1.5] text-kora-muted"
                      >
                        <span aria-hidden="true" className="text-kora-black">
                          —
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                </div>

                <Link
                  to="/contact"
                  className="group mt-8 inline-flex items-center gap-4 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-kora-black"
                >
                  Enquire about this session
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>

              </div>

            </div>

          </section>
        )
      })}

      {/* FAQ */}
      <section className="bg-kora-black px-6 py-20 text-kora-ivory md:px-12 md:py-32">

        <div className="mx-auto grid max-w-[1680px] gap-12 md:grid-cols-12 md:gap-8">

          <div className="md:col-span-4">

            <span className="font-sans text-[10px] font-medium leading-none tracking-[0.2em] text-kora-sand uppercase">
              QUESTIONS
            </span>

            <h2 className="mt-6 font-display text-5xl leading-[0.9] tracking-[-0.03em] text-kora-ivory sm:text-6xl lg:text-[5rem]">
              Good to
              <br />
              know.
            </h2>

            <p className="mt-6 max-w-xs font-sans text-sm leading-[1.6] text-kora-ivory/60">
              Still unsure which session fits? Tell us what the images are for
              and we'll point you in the right direction.
            </p>

          </div>

          <div className="divide-y divide-kora-border/20 border-t border-kora-border/20 md:col-span-7 md:col-start-6">

            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">

                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-sans text-sm text-kora-ivory [&::-webkit-details-marker]:hidden md:text-base">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-lg font-light text-kora-muted transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="mt-4 max-w-xl font-sans text-sm leading-[1.7] text-kora-ivory/60">
                  {faq.answer}
                </p>

              </details>
            ))}

          </div>

        </div>

      </section>

      <FinalCta />
    </>
  )
}

export default Services
