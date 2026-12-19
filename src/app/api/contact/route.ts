import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { verifyTurnstileToken } from '@/lib/turnstile'
import { getServiceById } from '@/data/services'

const FIELD_LIMITS = {
  firstName: 100,
  lastName: 100,
  email: 254,
  phone: 30,
  service: 50,
  message: 5000,
} as const

type ContactField = keyof typeof FIELD_LIMITS
type ContactFields = Record<ContactField, string>

function readField(body: Record<string, unknown>, field: ContactField): string | null {
  const value = body[field]
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed.length > FIELD_LIMITS[field] ? null : trimmed
}

// Visitor input is placed in an HTML email, so it must never be rendered as markup.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json()
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
    }

    const fields = {} as ContactFields
    for (const field of Object.keys(FIELD_LIMITS) as ContactField[]) {
      const value = readField(body as Record<string, unknown>, field)
      if (value === null) {
        return NextResponse.json({ error: `Invalid or too long field: ${field}.` }, { status: 400 })
      }
      fields[field] = value
    }

    if (!fields.firstName || !fields.email || !fields.message) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(fields.email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    const record = body as Record<string, unknown>

    // Honeypot: the "website" input is hidden from people, so only bots fill it.
    if (typeof record.website === 'string' && record.website.trim() !== '') {
      return NextResponse.json({ error: 'Submission rejected.' }, { status: 400 })
    }

    const turnstileToken =
      typeof record.turnstileToken === 'string' ? record.turnstileToken.slice(0, 2048) : ''
    const verification = await verifyTurnstileToken(
      turnstileToken,
      req.headers.get('cf-connecting-ip'),
    )
    if (!verification.ok) {
      if (verification.reason === 'not-configured') {
        console.error('TURNSTILE_SECRET_KEY is not configured')
        return NextResponse.json({ error: 'Spam protection not configured.' }, { status: 503 })
      }
      if (verification.reason === 'unavailable') {
        return NextResponse.json({ error: 'Verification service unavailable.' }, { status: 503 })
      }
      return NextResponse.json({ error: 'Verification failed. Please try again.' }, { status: 403 })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json({ error: 'Email service not configured.' }, { status: 503 })
    }

    const resend = new Resend(apiKey)

    const { firstName, lastName, email, phone, service, message } = fields
    // Known form values map to the service's display name; anything else (an
    // older form value, or 'other') is shown as sent, escaped below.
    const serviceLabel = service
      ? getServiceById(service)?.title ?? (service === 'other' ? 'Other / Not sure yet' : service)
      : 'General'
    const safe = {
      name: escapeHtml(`${firstName} ${lastName}`.trim()),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      service: escapeHtml(serviceLabel),
      message: escapeHtml(message),
    }

    // Strip line breaks so visitor input cannot add lines to the subject header.
    const subject = `New Enquiry: ${serviceLabel} — ${firstName} ${lastName}`
      .replace(/[\r\n]+/g, ' ')
      .trim()

    const { error } = await resend.emails.send({
      from: 'Code Beacons Contact <noreply@codebeacons.in>',
      to: ['hrteam@codebeacons.in'],
      reply_to: email,
      subject,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0A0F1C;color:#e5e7eb;border-radius:12px;">
          <h2 style="color:#0ABAB5;margin-top:0;">New Contact Form Submission</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#9ca3af;width:140px;">Name</td><td style="padding:8px 0;color:#fff;">${safe.name}</td></tr>
            <tr><td style="padding:8px 0;color:#9ca3af;">Email</td><td style="padding:8px 0;"><a href="mailto:${safe.email}" style="color:#0ABAB5;">${safe.email}</a></td></tr>
            ${phone ? `<tr><td style="padding:8px 0;color:#9ca3af;">Phone</td><td style="padding:8px 0;color:#fff;">${safe.phone}</td></tr>` : ''}
            ${service ? `<tr><td style="padding:8px 0;color:#9ca3af;">Service</td><td style="padding:8px 0;color:#fff;">${safe.service}</td></tr>` : ''}
          </table>
          <hr style="border:none;border-top:1px solid #1F2937;margin:16px 0;" />
          <h3 style="color:#d1d5db;margin-bottom:8px;">Message</h3>
          <p style="color:#d1d5db;line-height:1.6;white-space:pre-wrap;">${safe.message}</p>
          <hr style="border:none;border-top:1px solid #1F2937;margin:16px 0;" />
          <p style="color:#6b7280;font-size:12px;">Sent via codebeacons.in contact form</p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact route error:', err)
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}
