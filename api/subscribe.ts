import { sendMail } from '../src/shared/mail.js'
import { validateSubscribe } from '../src/shared/validation.js'
import { env } from './_env.js'

type Req = { method?: string; body?: unknown }
type Res = { status: (code: number) => Res; json: (body: unknown) => void; setHeader: (name: string, value: string) => void }

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.status(405).json({ error: 'Method not allowed' })
    return
  }
  const body = req.body
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    res.status(400).json({ error: 'Send a JSON object.' })
    return
  }
  const input = body as Record<string, unknown>
  const errors = validateSubscribe(input)
  if (Object.keys(errors).length) {
    res.status(422).json({ error: 'Please check the highlighted fields.', fieldErrors: errors })
    return
  }
  const email = str(input.email)
  const mail = await sendMail({
    apiKey: env.RESEND_API_KEY,
    from: env.FORM_FROM,
    to: env.FORM_TO,
    replyTo: email,
    subject: 'Market notes signup',
    text: 'New market notes signup\n\nEmail: ' + email,
  })
  if (!mail.ok) {
    res.status(502).json({ error: mail.error })
    return
  }
  res.status(201).json({ ok: true })
}
