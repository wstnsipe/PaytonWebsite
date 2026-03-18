import { NextRequest, NextResponse } from 'next/server'

// ─────────────────────────────────────────────────────────────────────────────
// Contact form API route
//
// PROTOTYPE MODE: Logs submissions to the console and returns success.
//
// TO CONNECT A REAL EMAIL BACKEND, choose one option:
//
// Option A — Formspree (easiest, no backend needed):
//   1. Sign up at formspree.io, create a form, get your form ID.
//   2. In contact/page.tsx, change the fetch URL to:
//      `https://formspree.io/f/YOUR_FORM_ID`
//   3. Remove this API route entirely — Formspree handles it all.
//
// Option B — Resend (best for Next.js on Vercel):
//   1. npm install resend
//   2. Add RESEND_API_KEY to your .env.local and Vercel env vars.
//   3. Replace the TODO section below with:
//
//   import { Resend } from 'resend'
//   const resend = new Resend(process.env.RESEND_API_KEY)
//   await resend.emails.send({
//     from:    'onboarding@resend.dev',   // or your verified domain
//     to:      'travislpayton@outlook.com',
//     subject: `New appointment request from ${body.name}`,
//     text:    formatEmailBody(body),
//   })
//
// Option C — Nodemailer + SMTP (if you have an SMTP provider):
//   Use nodemailer with your provider's SMTP credentials stored in env vars.
// ─────────────────────────────────────────────────────────────────────────────

interface ContactFormBody {
  name:      string
  phone:     string
  email:     string
  service:   string
  message:   string
  preferred: string
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as ContactFormBody

    // Basic validation
    if (!body.name?.trim() || !body.phone?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { error: 'Name, phone, and email are required.' },
        { status: 400 }
      )
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      )
    }

    // ── TODO: Add your email-sending logic here ────────────────────────────
    // See comments at the top of this file for options.
    // For now, log formatted body to console so you can verify the form works locally.
    console.log('──── New Appointment Request ────')
    console.log(formatEmailBody(body))
    console.log('────────────────────────────────')
    // ── END TODO ───────────────────────────────────────────────────────────

    return NextResponse.json({ success: true }, { status: 200 })

  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json(
      { error: 'Internal server error.' },
      { status: 500 }
    )
  }
}

// Utility: format submission into a readable email body (for use with Resend/Nodemailer)
function formatEmailBody(body: ContactFormBody): string {
  return `
New appointment request from paytontreeservice.com

Name:               ${body.name}
Phone:              ${body.phone}
Email:              ${body.email}
Service Requested:  ${body.service || 'Not specified'}
Preferred Contact:  ${body.preferred}

Message:
${body.message || '(No message provided)'}

---
Sent from the Payton Tree Service contact form.
  `.trim()
}
