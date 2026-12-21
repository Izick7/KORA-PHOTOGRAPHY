import "dotenv/config"
import app from "./app.js"
import pool from "./config/db.js"

const PORT = process.env.PORT || 5000

let server = null
let isShuttingDown = false

async function closeHttpServer() {
  if (!server?.listening) return

  await new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error)
        return
      }

      resolve()
    })
  })
}

async function shutdown(signal) {
  if (isShuttingDown) {
    console.log(`${signal} received, but shutdown is already in progress`)
    return
  }

  isShuttingDown = true
  console.log(`${signal} received. Shutting down gracefully...`)

  try {
    await closeHttpServer()
    console.log("HTTP server closed")
  } catch (error) {
    console.error("Failed to close HTTP server:", error.message)
    process.exitCode = 1
  }

  try {
    await pool.end()
    console.log("PostgreSQL pool closed")
  } catch (error) {
    console.error("Failed to close PostgreSQL pool:", error.message)
    process.exitCode = 1
  }

  process.exit(process.exitCode ?? 0)
}

function handleSignal(signal) {
  shutdown(signal).catch((error) => {
    console.error("Graceful shutdown failed:", error.message)
    process.exit(1)
  })
}

process.on("SIGINT", () => handleSignal("SIGINT"))
process.on("SIGTERM", () => handleSignal("SIGTERM"))

async function startServer() {
  try {
    await pool.query("SELECT NOW()")

    console.log("PostgreSQL connected successfully")

    server = app.listen(PORT, () => {
      console.log(`KORA API running on port ${PORT}`)
    })
  } catch (error) {
    console.error("Database connection failed:", error.message)
    process.exit(1)
  }
}

startServer()
