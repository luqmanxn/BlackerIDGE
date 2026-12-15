type Env = Record<string, string | undefined>

/** Vercel environment variables. Configure them in Project Settings → Environment Variables. */
export const env = ((globalThis as { process?: { env?: Env } }).process?.env ?? {}) as Env
