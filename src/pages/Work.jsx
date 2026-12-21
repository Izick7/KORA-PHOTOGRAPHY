import { useState } from "react"
import { Link } from "react-router-dom"

import PageHero from "../components/PageHero"
import FinalCta from "../components/FinalCta"
import { projects } from "../data/content"

const categories = ["All", ...new Set(projects.map((project) => project.category))]

function Work() {
  const [activeCategory, setActiveCategory] = useState("All")

  const visibleProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <>
      <PageHero
        label="PORTFOLIO"
        title={
          <>
            Selected
            <br />
            work.
          </>
        }
        intro="A selection of portraits and personal-brand stories created for people building something worth being seen."
      />

      <section className="bg-kora-ivory px-6 pb-20 md:px-12 md:pb-32">

        <div className="mx-auto max-w-[1680px]">

          {/* FILTERS */}
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-kora-border py-6">

            <div className="flex flex-wrap gap-x-8 gap-y-3">

              {categories.map((category) => {
                const isActive = category === activeCategory

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`font-sans text-[10px] font-medium uppercase leading-none tracking-[0.18em] transition-colors duration-200 ${
                      isActive
                        ? "text-kora-black underline underline-offset-[10px]"
                        : "text-kora-muted hover:text-kora-black"
                    }`}
                  >
                    {category}
                  </button>
                )
              })}

            </div>

            <span
              aria-live="polite"
              className="font-sans text-[10px] font-medium uppercase leading-none tracking-[0.18em] text-kora-muted"
            >
              {String(visibleProjects.length).padStart(2, "0")}{" "}
              {visibleProjects.length === 1 ? "Project" : "Projects"}
            </span>

          </div>

          {/* PROJECT GRID */}
          <div className="mt-12 grid gap-x-8 gap-y-16 md:mt-16 md:grid-cols-2 lg:gap-x-16">

            {visibleProjects.map((project, index) => {
              const isLastOdd =
                index === visibleProjects.length - 1 &&
                visibleProjects.length % 2 === 1

              return (
                <article
                  key={project.name}
                  className={
                    isLastOdd
                      ? "md:col-span-2 md:mx-auto md:w-1/2"
                      : index % 2 === 1
                        ? "md:mt-24"
                        : undefined
                  }
                >
                  <div className="group overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <h2 className="font-display text-[15px] font-bold leading-none tracking-[0.14em] text-kora-black uppercase">
                        {project.name}
                      </h2>

                      <p className="mt-2 font-sans text-[11px] leading-none tracking-[0.08em] text-kora-muted uppercase">
                        {project.role}
                      </p>
                    </div>

                    <p className="font-sans text-[10px] leading-none tracking-[0.08em] text-kora-muted uppercase">
                      {project.category} · Lagos
                    </p>
                  </div>
                </article>
              )
            })}

          </div>

          <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-kora-border pt-8 md:mt-28 md:flex-row md:items-center">

            <p className="max-w-md font-sans text-base leading-[1.6] text-kora-muted">
              Every project begins with a conversation about what the images
              need to do.
            </p>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-kora-black"
            >
              Start a project
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

          </div>

        </div>

      </section>

      <FinalCta />
    </>
  )
}

export default Work
