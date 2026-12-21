const rawBaseUrl = (import.meta.env.VITE_API_URL ?? "").trim()

export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "")

export const ENQUIRIES_ENDPOINT = `${API_BASE_URL}/api/enquiries`
