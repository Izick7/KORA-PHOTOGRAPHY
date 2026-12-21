import { useState } from "react"

import PageHero from "../components/PageHero"
import { services, site } from "../data/content"
import { ENQUIRIES_ENDPOINT } from "../lib/api"
import { CUSTOM_SERVICE } from "../../shared/services.js"

const initialForm = {
  name: "",
  email: "",
  service: services[0].title,
  message: "",
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldClass =
  "w-full border-b border-kora-border bg-transparent py-3 font-sans text-sm text-kora-black placeholder:text-kora-muted/50 transition-colors duration-200 focus:border-kora-black focus:outline-none"

const labelClass =
  "font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-kora-muted"

function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const isSubmitting = status === "submitting"

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))

    if (status === "success") {
      setStatus("idle")
    }

    if (status === "error") {
      setStatus("idle")
      setErrorMessage("")
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (isSubmitting) return

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      service: form.service.trim(),
      message: form.message.trim(),
    }

    if (!payload.name || !payload.email || !payload.service || !payload.message) {
      setStatus("error")
      setErrorMessage("Please complete all fields before sending your enquiry.")
      return
    }

    if (!emailPattern.test(payload.email)) {
      setStatus("error")
      setErrorMessage("Please enter a valid email address.")
      return
    }

    setStatus("submitting")
    setErrorMessage("")

    let response

    try {
      response = await fetch(ENQUIRIES_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })
    } catch {
      setStatus("error")
      setErrorMessage(
        "We couldn't reach the studio right now. Please check your connection and try again."
      )
      return
    }

    const data = await response.json().catch(() => null)

    if (!response.ok || data?.status !== "success") {
      setStatus("error")
      setErrorMessage(
        data?.message ||
          "Something went wrong and your enquiry wasn't sent. Please try again."
      )
      return
    }

    setForm(initialForm)
    setErrorMessage("")
    setStatus("success")
  }

  return (
    <>
      <PageHero
        label="CONTACT"
        title={
          <>
            Let's make
            <br />
            something.
          </>
        }
        intro="Tell us what the images are for and where they will live. We'll come back with availability, direction and next steps."
      />

      <section className="bg-kora-ivory px-6 py-20 md:px-12 md:py-32">

        <div className="mx-auto grid max-w-[1680px] gap-16 md:grid-cols-12 md:gap-8">

          {/* FORM */}
          <div className="md:col-span-7">

            <span className={labelClass}>SESSION ENQUIRY</span>

            <h2 className="mt-6 font-display text-4xl leading-[0.95] tracking-[-0.03em] text-kora-black sm:text-5xl">
              Tell us about the project.
            </h2>

            <form
              onSubmit={handleSubmit}
              aria-busy={isSubmitting}
              className="mt-10 grid gap-8 sm:grid-cols-2"
            >

              <div className="flex flex-col gap-2">
                <label htmlFor="name" className={labelClass}>
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={updateField("name")}
                  disabled={isSubmitting}
                  className={fieldClass}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={updateField("email")}
                  disabled={isSubmitting}
                  className={fieldClass}
                />
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <label htmlFor="service" className={labelClass}>
                  Session
                </label>
                <div className="relative">
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={updateField("service")}
                    disabled={isSubmitting}
                    className={`${fieldClass} appearance-none pr-8`}
                  >
                    {services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value={CUSTOM_SERVICE}>{CUSTOM_SERVICE}</option>
                  </select>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-kora-muted"
                  >
                    <svg
                      viewBox="0 0 12 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-2 w-3"
                    >
                      <path d="M1 1.5 6 6.5l5-5" />
                    </svg>
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  placeholder="What are the images for? When do you need them?"
                  value={form.message}
                  onChange={updateField("message")}
                  disabled={isSubmitting}
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-14 items-center justify-center bg-kora-black px-8 font-sans text-[11px] font-medium uppercase leading-none tracking-[0.22em] text-kora-white transition-colors duration-300 hover:bg-kora-muted disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Sending enquiry…" : "Send enquiry"}
                </button>

                <p className="max-w-xs font-sans text-xs leading-[1.6] text-kora-muted">
                  We'll reply within 1–2 business days. For urgent enquiries,
                  email us directly.
                </p>

              </div>

              {status === "success" && (
                <p
                  role="status"
                  className="sm:col-span-2 font-sans text-xs leading-[1.6] text-kora-black"
                >
                  Thank you — your enquiry has been received. We'll be in touch
                  within 1–2 business days.
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="sm:col-span-2 font-sans text-xs leading-[1.6] text-kora-black"
                >
                  {errorMessage} Or email us directly at{" "}
                  <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                    {site.email}
                  </a>
                  .
                </p>
              )}

            </form>

          </div>

          {/* DETAILS */}
          <aside className="md:col-span-4 md:col-start-9">

            <div className="flex flex-col divide-y divide-kora-border border-t border-kora-border">

              <div className="flex flex-col gap-3 py-7">
                <span className={labelClass}>Email</span>
                <a
                  href={`mailto:${site.email}`}
                  className="font-display text-xl leading-none text-kora-black underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
              </div>

              <div className="flex flex-col gap-3 py-7">
                <span className={labelClass}>Studio</span>
                <p className="font-sans text-sm leading-[1.6] text-kora-black">
                  {site.location}
                  <br />
                  <span className="text-kora-muted">Sessions by appointment</span>
                </p>
              </div>

              <div className="flex flex-col gap-3 py-7">
                <span className={labelClass}>Response</span>
                <p className="font-sans text-sm leading-[1.6] text-kora-black">
                  Within 1–2 business days.
                  <br />
                  <span className="text-kora-muted">
                    For commissions, collaborations and press, use the same
                    address.
                  </span>
                </p>
              </div>

              <div className="flex flex-col gap-3 py-7">
                <span className={labelClass}>Follow</span>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="font-sans text-sm text-kora-black underline-offset-4 hover:underline"
                >
                  Instagram ↗
                </a>
              </div>

            </div>

          </aside>

        </div>

      </section>
    </>
  )
}

export default Contact
