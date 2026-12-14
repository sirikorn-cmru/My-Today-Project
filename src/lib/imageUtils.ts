export interface PreparedImage {
  base64: string
  mimeType: string
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = String(reader.result)
      resolve(result.slice(result.indexOf(',') + 1))
    }
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

const MAX_SIDE = 1600
const JPEG_QUALITY = 0.85
const SKIP_RESIZE_BELOW_BYTES = 600_000

// Phone photos are often 3-8 MB. Sending them whole makes the upload slow and can exceed the
// serverless request-size limit (Vercel: 4.5 MB, and base64 adds ~33%), so scale the longest side
// down to 1600px and re-encode as JPEG before upload. Small images are sent untouched, and any
// decode failure (e.g. HEIC in a browser that can't read it) falls back to the original file.
export async function prepareImageForScan(file: File): Promise<PreparedImage> {
  const original = async (): Promise<PreparedImage> => ({ base64: await blobToBase64(file), mimeType: file.type })
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
    if (scale === 1 && file.size <= SKIP_RESIZE_BELOW_BYTES) {
      bitmap.close()
      return original()
    }
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      bitmap.close()
      return original()
    }
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY))
    if (!blob || blob.size >= file.size) return original()
    return { base64: await blobToBase64(blob), mimeType: 'image/jpeg' }
  } catch {
    return original()
  }
}
