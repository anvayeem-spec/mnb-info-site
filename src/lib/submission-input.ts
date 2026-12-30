export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const emailError = (value: string) => emailPattern.test(value) ? true : 'Enter a valid email address.'
export const requiredText = (value?: string | null) => Boolean(value?.trim()) || 'This field is required.'
export const contactFields = [
  { name: 'name', label: 'Name', max: 120, type: 'text', autocomplete: 'name', placeholder: 'Your name' },
  { name: 'email', label: 'Email', max: 254, type: 'email', autocomplete: 'email', placeholder: 'you@example.com' },
  { name: 'subject', label: 'Subject', max: 180, type: 'text', autocomplete: 'off', placeholder: 'What’s on your mind?' },
  { name: 'message', label: 'Message', max: 4000, type: 'textarea', autocomplete: 'off', placeholder: 'Write your message…' },
] as const
