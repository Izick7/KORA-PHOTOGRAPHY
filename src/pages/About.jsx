import { Link } from "react-router-dom"

import PageHero from "../components/PageHero"
import FinalCta from "../components/FinalCta"

const values = [
  {
    number: "01",
    title: "Intention",
    text: "We begin with purpose. The brief, the mood and the message come before the camera is picked up.",
  },
  {
    number: "02",
    title: "Direction",
    text: "You don't need to know how to pose. We guide expression, movement and energy throughout the session.",
  },
  {
    number: "03",
    title: "Craft",
    text: "Lighting, composition and retouching are treated as one continuous decision, not separate steps.",
  },
]

function About() {
  return (
    <>
      <PageHero
        label="ABOUT"
        title={
          <>
            The
            <br />
            studio.
          </>
        }
        intro="Kora is a portrait and personal-brand photography studio based in Lagos, working with founders, creatives and professionals who want to be seen clearly."
      />

      {/* STORY */}
      <section className="bg-kora-ivory px-6 py-20 md:px-12 md:py-32">

        <div className="mx-auto grid max-w-[1680px] gap-12 md:grid-cols-12 md:items-end md:gap-8">

          <div className="md:col-span-7">
            <div className="overflow-hidden">
              <img
                src="/images/shot1.jpg"
                alt="A Kora Studios session in progress at the Lagos studio"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 md:col-span-4 md:col-start-9 md:pb-2">

            <span className="font-sans text-[10px] font-medium leading-none tracking-[0.2em] text-kora-muted uppercase">
              OUR STORY
            </span>

            <h2 className="font-display text-4xl leading-[0.95] tracking-[-0.03em] text-kora-black sm:text-5xl">
              Portraits with a point of view.
            </h2>

            <p className="font-sans text-sm leading-[1.7] text-kora-muted">
              Kora began with a simple observation: most people have
              photographs, but very few have images that actually represent
              them. A profile picture taken in a hurry. A headshot that belongs
              to a previous version of their career.
            </p>

            <p className="font-sans text-sm leading-[1.7] text-kora-muted">
              We built the studio around the opposite idea — that an image
              should be decided, not defaulted to. Every session starts with a
              conversation about who you are, what you're building and how you
              want to be received.
            </p>

            <p className="font-sans text-sm leading-[1.7] text-kora-muted">
              We work quietly and deliberately, with direction that makes being
              in front of the camera feel less like a performance and more like
              a conversation.
            </p>

            <span className="mt-2 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-kora-black">
              — The Kora Studio
            </span>

          </div>

        </div>

      </section>

      {/* VALUES */}
      <section className="bg-kora-black px-6 py-20 text-kora-ivory md:px-12 md:py-32">

        <div className="mx-auto max-w-[1680px]">

          <div className="grid gap-8 md:grid-cols-12 md:gap-8">

            <div className="md:col-span-5">
              <span className="font-sans text-[10px] font-medium leading-none tracking-[0.2em] text-kora-sand uppercase">
                WHAT WE VALUE
              </span>

              <h2 className="mt-6 font-display text-5xl leading-[0.9] tracking-[-0.03em] text-kora-ivory sm:text-6xl lg:text-[5.5rem]">
                Considered
                <br />
                from start
                <br />
                to finish.
              </h2>
            </div>

            <div className="flex flex-col gap-10 md:col-span-6 md:col-start-7 md:pt-4">

              {values.map((value) => (
                <div
                  key={value.number}
                  className="grid grid-cols-[auto_1fr] gap-6 border-t border-kora-border/15 pt-6"
                >
                  <span className="font-sans text-[10px] font-medium leading-none tracking-[0.18em] text-kora-muted">
                    {value.number}
                  </span>

                  <div>
                    <h3 className="font-display text-xl leading-none text-kora-ivory">
                      {value.title}
                    </h3>

                    <p className="mt-3 max-w-md font-sans text-sm leading-[1.7] text-kora-ivory/60">
                      {value.text}
                    </p>
                  </div>
                </div>
              ))}

            </div>

          </div>

          <div className="mt-16 grid gap-6 border-t border-kora-border/15 pt-10 sm:grid-cols-2 md:mt-24 md:grid-cols-12 md:gap-8">

            <div className="md:col-span-6">
              <p className="max-w-xl font-display text-2xl leading-[1.3] tracking-[-0.01em] text-kora-ivory sm:text-3xl">
                "An image should feel like you on your best, most certain day."
              </p>
            </div>

            <div className="flex items-end md:col-span-4 md:col-start-9 md:justify-end">
              <Link
                to="/work"
                className="group inline-flex items-center gap-4 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-kora-ivory"
              >
                See the work
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>

          </div>

        </div>

      </section>

      <FinalCta />
    </>
  )
}

export default About
