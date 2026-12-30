'use server'

import { contactFields, emailError } from '@/lib/submission-input'

export type FormResult = { status: 'idle' | 'success' | 'error'; message: string; fields?: Record<string, string> }

const value = (form: FormData, field: string) => {
  const input = form.get(field)
  return typeof input === 'string' ? input.trim() : ''
}

export async function sendMessage(_: FormResult, form: FormData): Promise<FormResult> {
  const data = { name: value(form, 'name'), email: value(form, 'email'), subject: value(form, 'subject'), message: value(form, 'message') }
  const fields: Record<string, string> = {}
  for (const field of contactFields) {
    if (!data[field.name]) fields[field.name] = `${field.label} is required.`
    else if (data[field.name].length > field.max) fields[field.name] = `Use at most ${field.max} characters.`
  }
  const validEmail = emailError(data.email)
  if (data.email && validEmail !== true) fields.email = validEmail
  if (Object.keys(fields).length) return { status: 'error', message: 'Check the highlighted fields and try again.', fields }
  if (value(form, 'website')) return { status: 'error', message: 'This message could not be submitted.' }

  const webhook = process.env.CONTACT_WEBHOOK_URL
  if (!webhook) {
    return { status: 'error', message: 'Direct form submissions are not configured yet. Please reach out to @Anvayeem on X.' }
  }
  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Request failed')
    return { status: 'success', message: 'Thanks. Your message was received.' }
  } catch {
    return { status: 'error', message: 'Your message could not be saved. Please try again later.' }
  }
}

export async function subscribe(_: FormResult, form: FormData): Promise<FormResult> {
  const email = value(form, 'email').toLowerCase()
  if (email.length > 254 || emailError(email) !== true) return { status: 'error', message: 'Enter a valid email address.' }
  if (value(form, 'website')) return { status: 'error', message: 'This signup could not be submitted.' }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL
  if (!webhook) {
    return { status: 'error', message: 'Newsletter signups are not configured yet. Follow @Anvayeem on X for updates.' }
  }
  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
    if (!response.ok) throw new Error('Request failed')
    return { status: 'success', message: 'Thanks. Your signup was saved.' }
  } catch {
    return { status: 'error', message: 'Your signup could not be saved. Please try again later.' }
  }
}
