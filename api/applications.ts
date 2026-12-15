import { ROLES } from '../src/data.js'
import { sendMail } from '../src/shared/mail.js'
import { validateApplication } from '../src/shared/validation.js'
import { env } from './_env.js'

type Req = { method?: string; body?: unknown }
type Res = { status: (code: number) => Res; json: (body: unknown) => void; setHeader: (name: string, value: string) => void }

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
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
  const errors = validateApplication(input)
  if (Object.keys(errors).length) {
    res.status(422).json({ error: 'Please check the highlighted fields.', fieldErrors: errors })
    return
  }
  const referenceId = reference('AP')
  const role = ROLES.find((r) => r.slug === str(input.role))
  const text = [
    'New job application (' + referenceId + ')',
    '',
    'Role: ' + (role ? role.title : str(input.role)),
    'Name: ' + str(input.name),
    'Email: ' + str(input.email),
    'CV or profile: ' + str(input.cv),
    '',
    'Note:',
    str(input.note) || '-',
  ].join('\n')
  const mail = await sendMail({
    apiKey: env.RESEND_API_KEY,
    from: env.FORM_FROM,
    to: env.FORM_TO,
    replyTo: str(input.email),
    subject: 'Job application ' + referenceId + ' — ' + (role ? role.title : str(input.role)),
    text,
  })
  if (!mail.ok) {
    res.status(502).json({ error: mail.error })
    return
  }
  res.status(201).json({ ok: true, reference: referenceId })
}
