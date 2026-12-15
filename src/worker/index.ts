import { Hono } from 'hono'

import { sendMail } from '../shared/mail'
import { validateApplication, validateBrief, validateSubscribe, type FieldErrors } from '../shared/validation'

// The Worker in front of the static site. The form routes validate input and
// return a reference; connect them to email, a CRM or a D1 table to keep the
// briefs and applications. Everything else falls through to the built assets.
type Env = {
  ASSETS: Fetcher
  RESEND_API_KEY?: string
  FORM_TO?: string
  FORM_FROM?: string
}

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) =>
  Response.json({ error: 'Please check the highlighted fields.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Send a JSON object.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

app.post('/api/briefs', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateBrief(body)
  if (Object.keys(errors).length) return invalid(errors)
  const referenceId = reference('BC')
  const services = Array.isArray(body.services) ? body.services.map(String).join(', ') : ''
  const text = [
    'New quote request (' + referenceId + ')',
    '',
    'Products: ' + services,
    'Volume: ' + str(body.budget),
    'Delivery: ' + str(body.timeline),
    '',
    'Message:',
    str(body.message),
    '',
    'Name: ' + str(body.name),
    'Email: ' + str(body.email),
    'Company: ' + (str(body.company) || '-'),
    'Website: ' + (str(body.website) || '-'),
  ].join('\n')
  const mail = await sendMail({
    apiKey: c.env.RESEND_API_KEY,
    from: c.env.FORM_FROM,
    to: c.env.FORM_TO,
    replyTo: str(body.email),
    subject: 'Quote request ' + referenceId + ' — ' + str(body.name),
    text,
  })
  if (!mail.ok) return c.json({ error: mail.error }, 502)
  return c.json({ ok: true, reference: referenceId }, 201)
})

app.post('/api/applications', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateApplication(body)
  if (Object.keys(errors).length) return invalid(errors)
  const referenceId = reference('AP')
  const text = [
    'New job application (' + referenceId + ')',
    '',
    'Role: ' + str(body.role),
    'Name: ' + str(body.name),
    'Email: ' + str(body.email),
    'CV or profile: ' + str(body.cv),
    '',
    'Note:',
    str(body.note) || '-',
  ].join('\n')
  const mail = await sendMail({
    apiKey: c.env.RESEND_API_KEY,
    from: c.env.FORM_FROM,
    to: c.env.FORM_TO,
    replyTo: str(body.email),
    subject: 'Job application ' + referenceId + ' — ' + str(body.role),
    text,
  })
  if (!mail.ok) return c.json({ error: mail.error }, 502)
  return c.json({ ok: true, reference: referenceId }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  const email = str(body.email)
  const mail = await sendMail({
    apiKey: c.env.RESEND_API_KEY,
    from: c.env.FORM_FROM,
    to: c.env.FORM_TO,
    replyTo: email,
    subject: 'Market notes signup',
    text: 'New market notes signup\n\nEmail: ' + email,
  })
  if (!mail.ok) return c.json({ error: mail.error }, 502)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
