import type { VercelRequest, VercelResponse } from '@vercel/node'
import { createRemoteJWKSet, jwtVerify } from 'jose'

// Sprint 13: Smart Capture จากรูปภาพ — this is the Server-side Integration Proxy
// (architecture.md's known-gap container) that keeps the Gemini API key secret.
// It verifies the caller is a signed-in Firebase user (Business Rule 3), forwards
// the image to Gemini's vision API, and returns extracted Event fields only —
// the image itself is never persisted anywhere (Business Rule 6, ephemeral).

const FIREBASE_PROJECT_ID = 'my-today-a25d9'
const GOOGLE_JWKS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
const jwks = createRemoteJWKSet(new URL(GOOGLE_JWKS_URL))

async function verifyFirebaseIdToken(idToken: string): Promise<string> {
  const { payload } = await jwtVerify(idToken, jwks, {
    issuer: `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`,
    audience: FIREBASE_PROJECT_ID,
  })
  if (!payload.sub) throw new Error('Token missing subject')
  return payload.sub
}

interface ExtractedEventFields {
  title?: string
  date?: string
  startTime?: string
  endTime?: string
  location?: string
}

const EXTRACTION_PROMPT = `You are extracting event details from an image (e.g. a poster, invitation, or announcement).
Read the image and extract, if present: the event title, the date (in YYYY-MM-DD format), the start time (in 24-hour HH:MM format), the end time (in 24-hour HH:MM format), and the location.
Respond ONLY with a JSON object with keys "title", "date", "startTime", "endTime", "location" — use an empty string "" for any field you cannot confidently determine. Do not guess a date/time/location if it is not clearly stated in the image. Do not include any other text.`

// Each Gemini attempt is cut after this long. Two attempts (10 s + 10 s) still fit inside the 30 s function limit.
const ATTEMPT_TIMEOUT_MS = 10_000

export class GeminiTimeoutError extends Error {
  constructor() {
    super('Gemini did not answer in time')
  }
}

export async function callGemini(imageBase64: string, mimeType: string): Promise<ExtractedEventFields> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) throw new Error('GEMINI_API_KEY is not configured')

  // gemini-3.6-flash "thinks" at a medium level by default, which adds seconds to a task as simple as
  // reading a poster. MINIMAL is the lowest level the docs list for this model. If Gemini ever rejects
  // that field (400), retry once without it so the feature never breaks over a speed tweak.
  //
  // A normal call finishes in ~5 s, but the occasional one hangs far past the function limit. Waiting
  // longer never helps those, so each attempt is cut at ATTEMPT_TIMEOUT_MS and retried once — the
  // second request usually returns quickly. The body is read inside the attempt so the timeout also
  // covers a response that starts and then stalls.
  const send = async (generationConfig: Record<string, unknown>): Promise<{ status: number; body: string } | null> => {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: EXTRACTION_PROMPT },
                { inline_data: { mime_type: mimeType, data: imageBase64 } },
              ],
            },
          ],
          generationConfig,
        }),
      })
      return { status: res.status, body: await res.text() }
    } catch (err) {
      if (err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')) return null
      throw err
    }
  }

  let config: Record<string, unknown> = { responseMimeType: 'application/json', thinkingConfig: { thinkingLevel: 'MINIMAL' } }
  let res = await send(config)
  if (res?.status === 400) {
    console.warn('smart-capture: Gemini rejected thinkingConfig, retrying without it', res.body.slice(0, 200))
    config = { responseMimeType: 'application/json' }
    res = await send(config)
  }
  // timeout, or a 500/503 (usually momentary overload): one quick retry
  if (!res || res.status === 500 || res.status === 503) {
    console.warn(`smart-capture: ${res ? `Gemini returned ${res.status}` : 'attempt timed out'}, retrying once`)
    if (res) await new Promise((resolve) => setTimeout(resolve, 700))
    res = await send(config)
  }
  if (!res) throw new GeminiTimeoutError()

  if (res.status < 200 || res.status >= 300) {
    throw new Error(`Gemini API error (${res.status}): ${res.body.slice(0, 300)}`)
  }

  let data: { candidates?: Array<{ content?: { parts?: Array<{ text?: string; thought?: boolean }> } }> }
  try {
    data = JSON.parse(res.body)
  } catch {
    throw new Error('Gemini returned a non-JSON response')
  }
  const parts = data?.candidates?.[0]?.content?.parts ?? []
  const text: string | undefined = parts.find((p) => typeof p.text === 'string' && !p.thought)?.text
  if (!text) throw new Error('Gemini returned no content')

  let parsed: ExtractedEventFields
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error('Gemini response was not valid JSON')
  }
  return {
    title: typeof parsed.title === 'string' ? parsed.title : '',
    date: typeof parsed.date === 'string' ? parsed.date : '',
    startTime: typeof parsed.startTime === 'string' ? parsed.startTime : '',
    endTime: typeof parsed.endTime === 'string' ? parsed.endTime : '',
    location: typeof parsed.location === 'string' ? parsed.location : '',
  }
}

function redactSecrets(text: string): string {
  return text.replace(/AIza[0-9A-Za-z_-]{20,}/g, '[redacted]').replace(/([?&]key=)[^&\s"']+/gi, '$1[redacted]')
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const { idToken, imageBase64, mimeType } = req.body ?? {}

  if (!idToken || typeof idToken !== 'string') {
    res.status(401).json({ error: 'ต้อง sign in ก่อนใช้ Smart Capture จากรูปภาพ' })
    return
  }
  try {
    await verifyFirebaseIdToken(idToken)
  } catch {
    res.status(401).json({ error: 'ยืนยันตัวตนไม่สำเร็จ กรุณา sign in ใหม่' })
    return
  }

  if (!imageBase64 || typeof imageBase64 !== 'string' || !mimeType || typeof mimeType !== 'string') {
    res.status(400).json({ error: 'ไม่พบข้อมูลรูปภาพ' })
    return
  }

  const started = Date.now()
  try {
    const extracted = await callGemini(imageBase64, mimeType)
    const ms = Date.now() - started
    console.log(`smart-capture: ok in ${ms} ms, payload ${Math.round(imageBase64.length / 1024)} KB base64`)
    // `ms` lets a tester read the server-side time in the browser's Network tab without Vercel log access
    res.status(200).json({ ...extracted, ms })
  } catch (err) {
    console.error(`smart-capture: failed after ${Date.now() - started} ms`, err instanceof Error ? err.message : err)
    if (err instanceof GeminiTimeoutError) {
      res.status(504).json({ error: 'AI ใช้เวลานานเกินไป ลองใหม่หรือกรอกเอง' })
      return
    }
    res.status(502).json({
      error: 'วิเคราะห์รูปภาพไม่สำเร็จ ลองใหม่อีกครั้งหรือกรอกฟอร์มเอง',
      // The client shows this under the error box so a failed scan can be diagnosed without Vercel logs.
      // The Gemini key travels in the request URL, so strip anything key-shaped before it leaves the server.
      detail: redactSecrets(err instanceof Error ? err.message : String(err)),
    })
  }
}
