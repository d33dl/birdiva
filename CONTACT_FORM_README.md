# Contact Form — Backend Implementation Guide

## Overview

The contact form at `/contact` submits a POST request to `/api/contact` with the following JSON body:

```json
{
  "name": "string (required)",
  "email": "string (required)",
  "company": "string (required)",
  "stage": "string (optional) — one of: pre-revenue, founder-led, first-hires, scaling, enterprise",
  "message": "string (optional)"
}
```

The handler is at `src/app/api/contact/route.ts`. Currently it logs submissions to the console and returns `{ success: true }`. You need to wire it up to actually send emails.

## What to implement

Emails should be sent **to**: `vugar@birdiva.com`
Set **reply-to** to the submitter's email so replies go directly to them.

## Recommended approach (Resend)

1. Sign up at https://resend.com
2. Add and verify the `birdiva.com` domain (DNS records in Resend dashboard)
3. Create an API key
4. Add to `.env`:
   ```
   RESEND_API_KEY=re_xxxxx
   ```
5. Install the SDK: `npm install resend`
6. In `route.ts`, send the email:
   ```ts
   import { Resend } from 'resend'
   const resend = new Resend(process.env.RESEND_API_KEY)

   await resend.emails.send({
     from: 'Birdiva Contact <noreply@birdiva.com>',
     to: 'vugar@birdiva.com',
     replyTo: email,
     subject: `New contact form: ${name} from ${company}`,
     html: `<h2>New contact form</h2>
       <p><strong>Name:</strong> ${name}</p>
       <p><strong>Email:</strong> ${email}</p>
       <p><strong>Company:</strong> ${company}</p>
       <p><strong>Stage:</strong> ${stage || 'Not specified'}</p>
       <p><strong>Message:</strong> ${message || 'No message'}</p>`,
   })
   ```

## Security checklist

- [ ] Rate-limit the endpoint (e.g. 5 requests per IP per minute)
- [ ] Sanitize all user input before inserting into HTML email (prevent XSS/injection)
- [ ] Add CAPTCHA or honeypot field to prevent bot spam
- [ ] Validate email format server-side
- [ ] Keep `RESEND_API_KEY` in environment variables, never commit it
- [ ] Consider adding CORS restrictions if the API should only accept requests from your domain

## Alternative providers

If you prefer a different email service, the same pattern applies — just swap the send call:
- **SendGrid**: `@sendgrid/mail`
- **AWS SES**: `@aws-sdk/client-ses`
- **Nodemailer**: works with any SMTP provider
