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

export async function callGemini(imageBase64: string, mimeType: string): Promise<ExtractedEventFields> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) throw new Error('GEMINI_API_KEY is not configured')

  // gemini-3.6-flash "thinks" at a medium level by default, which adds seconds to a task as simple as
  // reading a poster. MINIMAL is the lowest level the docs list for this model. If Gemini ever rejects
  // that field (400), retry once without it so the feature never breaks over a speed tweak.
  const requestFor = (generationConfig: Record<string, unknown>) =>
    fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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

  let config: Record<string, unknown> = { responseMimeType: 'application/json', thinkingConfig: { thinkingLevel: 'MINIMAL' } }
  let res = await requestFor(config)
  if (res.status === 400) {
    console.warn('smart-capture: Gemini rejected thinkingConfig, retrying without it', (await res.text()).slice(0, 200))
    config = { responseMimeType: 'application/json' }
    res = await requestFor(config)
  }
  // 500/503 from Gemini are usually momentary overload — one quick retry turns many of those into a success
  if (res.status === 500 || res.status === 503) {
    console.warn(`smart-capture: Gemini returned ${res.status}, retrying once`)
    await new Promise((resolve) => setTimeout(resolve, 700))
    res = await requestFor(config)
  }

  if (!res.ok) {
    const body = await res.text()
    throw new Error(`Gemini API error (${res.status}): ${body.slice(0, 300)}`)
  }

  const data = await res.json()
  const parts: Array<{ text?: string; thought?: boolean }> = data?.candidates?.[0]?.content?.parts ?? []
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
    res.status(502).json({
      error: 'วิเคราะห์รูปภาพไม่สำเร็จ ลองใหม่อีกครั้งหรือกรอกฟอร์มเอง',
      detail: err instanceof Error ? err.message : String(err),
    })
  }
}
