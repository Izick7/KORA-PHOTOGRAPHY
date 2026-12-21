import express from "express"
import { rateLimit } from "express-rate-limit"

import { SERVICE_OPTIONS } from "../../../shared/services.js"
import pool from "../config/db.js"

const router = express.Router()

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const allowedServices = new Set(SERVICE_OPTIONS)
const fieldLimits = [
  { label: "Name", maxLength: 100 },
  { label: "Email", maxLength: 255 },
  { label: "Service", maxLength: 100 },
  { label: "Message", maxLength: 5000 },
]

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      status: "error",
      message: "Too many enquiries from this address. Please try again later.",
    })
  },
})

router.post("/", enquiryLimiter, async (req, res) => {
  try {
    const body = req.body

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({
        status: "error",
        message: "Request body must be a JSON object",
      })
    }

    const { name, email, service, message } = body

    const values = [
      typeof name === "string" ? name.trim() : "",
      typeof email === "string" ? email.trim() : "",
      typeof service === "string" ? service.trim() : "",
      typeof message === "string" ? message.trim() : "",
    ]

    // Basic validation
    if (values.some((value) => !value)) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required",
      })
    }

    const oversizedField = fieldLimits.find(
      ({ maxLength }, index) => values[index].length > maxLength
    )

    if (oversizedField) {
      return res.status(400).json({
        status: "error",
        message: `${oversizedField.label} must be ${oversizedField.maxLength} characters or fewer`,
      })
    }

    if (!emailPattern.test(values[1])) {
      return res.status(400).json({
        status: "error",
        message: "Please provide a valid email address",
      })
    }

    if (!allowedServices.has(values[2])) {
      return res.status(400).json({
        status: "error",
        message: "Please select a valid service",
      })
    }

    const query = `
      INSERT INTO enquiries (name, email, service, message)
      VALUES ($1, $2, $3, $4)
      RETURNING id, created_at
    `

    const result = await pool.query(query, values)

    return res.status(201).json({
      status: "success",
      message: "Enquiry submitted successfully",
      enquiry: result.rows[0],
    })
  } catch (error) {
    console.error("Enquiry submission error:", error)

    return res.status(500).json({
      status: "error",
      message: "Something went wrong. Please try again.",
    })
  }
})

export default router
