import { validateApplication } from '../src/shared/validation'

type Req = { method?: string; body?: unknown }
type Res = { status: (code: number) => Res; json: (body: unknown) => void; setHeader: (name: string, value: string) => void }

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

export default function handler(req: Req, res: Res) {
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
  const errors = validateApplication(body as Record<string, unknown>)
  if (Object.keys(errors).length) {
    res.status(422).json({ error: 'Please check the highlighted fields.', fieldErrors: errors })
    return
  }
  res.status(201).json({ ok: true, reference: reference('AP') })
}
