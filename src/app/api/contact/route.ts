import { NextResponse } from 'next/server'

/**
 * PLACEHOLDER — Contact form handler.
 * See /CONTACT_FORM_README.md for implementation instructions.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, company, stage, message } = body

    if (!name || !email || !company) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // TODO: Implement email sending here.
    // See /CONTACT_FORM_README.md for details.
    console.log('Contact form submission:', { name, email, company, stage, message })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
