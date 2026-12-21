import express from "express"
import enquiryRoutes from "./routes/enquiryRoutes.js"

const app = express()

const trustProxy = Number.parseInt(process.env.TRUST_PROXY ?? "", 10)

if (Number.isInteger(trustProxy) && trustProxy > 0) {
  app.set("trust proxy", trustProxy)
}

const allowedOrigins = (process.env.CORS_ORIGIN ?? "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean)

app.use((req, res, next) => {
  const origin = req.headers.origin

  if (origin) {
    const isAllowed =
      allowedOrigins.length > 0
        ? allowedOrigins.includes(origin)
        : /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)

    res.setHeader("Vary", "Origin")

    if (isAllowed) {
      res.setHeader("Access-Control-Allow-Origin", origin)
    }
  }

  if (req.method === "OPTIONS") {
    if (res.getHeader("Access-Control-Allow-Origin")) {
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
      res.setHeader("Access-Control-Allow-Headers", "Content-Type")
    }

    return res.sendStatus(204)
  }

  next()
})

app.use(express.json({ limit: "10kb", strict: false }))

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "KORA API is running",
  })
})

app.use("/api/enquiries", enquiryRoutes)

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error)
  }

  if (error.type === "entity.too.large" || error.status === 413) {
    return res.status(413).json({
      status: "error",
      message: "Request body is too large",
    })
  }

  if (error.type === "entity.parse.failed" || (error instanceof SyntaxError && error.status === 400)) {
    return res.status(400).json({
      status: "error",
      message: "Malformed JSON in request body",
    })
  }

  console.error("Unhandled request error:", error)

  const status =
    Number.isInteger(error.status) && error.status >= 400 && error.status < 500
      ? error.status
      : 500

  return res.status(status).json({
    status: "error",
    message:
      status === 500
        ? "Something went wrong. Please try again."
        : "Invalid request",
  })
})

export default app