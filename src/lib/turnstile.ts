/**
 * Cloudflare Turnstile spam protection for the contact form.
 *
 * The site key is public and rendered in the browser. The secret key is a
 * Worker secret: `npx wrangler secret put TURNSTILE_SECRET_KEY`.
 */
export const TURNSTILE_SITE_KEY = '0x4AAAAAAF8xlk-V79RjyUbb'

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

export type TurnstileResult =
  | { ok: true }
  | { ok: false; reason: 'not-configured' | 'missing-token' | 'rejected' | 'unavailable' }

interface SiteverifyResponse {
  success: boolean
  'error-codes'?: string[]
  hostname?: string
}

export async function verifyTurnstileToken(
  token: string,
  remoteIp: string | null,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return { ok: false, reason: 'not-configured' }
  if (!token) return { ok: false, reason: 'missing-token' }

  const form = new FormData()
  form.append('secret', secret)
  form.append('response', token)
  if (remoteIp) form.append('remoteip', remoteIp)

  const res = await fetch(SITEVERIFY_URL, { method: 'POST', body: form })
  if (!res.ok) {
    console.error('Turnstile siteverify HTTP error:', res.status)
    return { ok: false, reason: 'unavailable' }
  }

  const data = (await res.json()) as SiteverifyResponse
  if (!data.success) {
    console.warn('Turnstile rejected token:', data['error-codes']?.join(',') ?? 'unknown')
    return { ok: false, reason: 'rejected' }
  }
  return { ok: true }
}
