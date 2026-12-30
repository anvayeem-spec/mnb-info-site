'use client'

import Link from 'next/link'
import { useActionState, useId, useState } from 'react'
import { sendMessage, subscribe, type FormResult } from '@/app/(frontend)/submission-actions'
import { contactFields } from '@/lib/submission-input'

const initial: FormResult = { status: 'idle', message: '' }
const fieldStyle = 'block min-h-11 w-full min-w-0 rounded-sm border border-[#b9b4a9] bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-muted'
const submitStyle = 'inline-flex min-h-11 items-center justify-center rounded-sm bg-accent px-5 py-2 text-sm font-semibold whitespace-nowrap text-white hover:bg-accent-hover disabled:cursor-wait disabled:bg-accent-disabled'

function Trap() { return <div hidden><label>Leave this field empty <input name="website" tabIndex={-1} autoComplete="off" /></label></div> }
function Status({ result, id }: { result: FormResult; id?: string }) {
  return <p id={id} role={result.status === 'error' ? 'alert' : 'status'} className={`${result.message ? 'mt-2' : ''} text-sm ${result.status === 'error' ? 'text-[#9e2721]' : 'text-accent'}`}>{result.message}</p>
}

export function ContactForm() {
  const id = useId()
  const [values, setValues] = useState<Record<string, string>>({})
  const [result, action, pending] = useActionState(async (previous: FormResult, form: FormData) => {
    const next = await sendMessage(previous, form)
    if (next.status === 'success') setValues({})
    return next
  }, initial)
  return <form action={action} className="grid gap-3 sm:grid-cols-2">
    <Trap />
    {contactFields.map(field => {
      const name = field.name
      const error = result.fields?.[name]
      const props = { id: `${id}-${name}`, name, required: true, maxLength: field.max, autoComplete: field.autocomplete, placeholder: field.placeholder, 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-${name}-error` : undefined, className: fieldStyle, value: values[name] ?? '', onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues({ ...values, [name]: event.target.value }) }
      return <div key={name} className={name === 'subject' || name === 'message' ? 'sm:col-span-2' : undefined}>
        <label htmlFor={props.id} className="mb-1 block text-sm font-medium">{field.label}</label>
        {field.type === 'textarea' ? <textarea {...props} rows={4} /> : <input {...props} type={field.type} />}
        {error && <p id={`${id}-${name}-error`} className="mt-1 text-sm text-[#9e2721]">{error}</p>}
      </div>
    })}
    <div className="sm:col-span-2"><button disabled={pending} className={submitStyle}>{pending ? 'Sending…' : 'Send Message'}</button><Status result={result} /></div>
  </form>
}

export function NewsletterForm() {
  const id = useId()
  const [result, action, pending] = useActionState(subscribe, initial)
  return <form action={action} className="min-w-0">
    <Trap />
    <label htmlFor={`${id}-email`} className="sr-only">Email address for newsletter</label>
    <div className="flex flex-wrap gap-2 sm:flex-nowrap">
      <input id={`${id}-email`} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Enter your email address" className={`${fieldStyle} flex-1 basis-48`} aria-describedby={`${id}-note ${id}-result`} />
      <button className={submitStyle} disabled={pending}>{pending ? 'Subscribing…' : 'Subscribe'}</button>
    </div>
    <p id={`${id}-note`} className="mt-2 text-sm text-muted">See how we use your email in our <Link href="/privacy-policy" className="inline-flex min-h-11 items-center text-accent underline underline-offset-2">Privacy Policy</Link>.</p>
    <Status result={result} id={`${id}-result`} />
  </form>
}
