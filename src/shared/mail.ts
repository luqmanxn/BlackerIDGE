// Sends form submissions as email through Resend (https://resend.com).
// Set RESEND_API_KEY (required), FORM_TO and FORM_FROM in the host's env vars.
export type MailInput = {
  apiKey?: string
  from?: string
  to?: string
  subject: string
  text: string
  replyTo?: string
}

export type MailResult = { ok: true } | { ok: false; error: string }

const RESEND_URL = 'https://api.resend.com/emails'
const DEFAULT_TO = 'luqmanxn@proton.me'
const DEFAULT_FROM = 'Blackridge Coal <onboarding@resend.dev>'

export async function sendMail({ apiKey, from, to, subject, text, replyTo }: MailInput): Promise<MailResult> {
  if (!apiKey) {
    return { ok: false, error: 'Email is not set up yet. Please email us directly at ' + DEFAULT_TO + '.' }
  }
  const recipients = (to || DEFAULT_TO)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  try {
    const res = await fetch(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: from || DEFAULT_FROM,
        to: recipients,
        subject,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    })
    if (!res.ok) {
      const detail = await res.text().catch(() => '')
      console.error('Resend error', res.status, detail)
      return { ok: false, error: 'We could not send your message. Please email us directly at ' + DEFAULT_TO + '. [' + res.status + '] ' + detail }
    }
    return { ok: true }
  } catch (err) {
    console.error('Resend request failed', err)
    return { ok: false, error: 'We could not send your message. Please email us directly at ' + DEFAULT_TO + '.' }
  }
}
