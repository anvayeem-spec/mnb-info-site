import type { Access, CollectionConfig, Field } from 'payload'
import { emailError, requiredText } from '../lib/submission-input'

const staff: Access = ({ req }) => req.user?.collection === 'admins'
const create: Access = ({ req }) => req.user?.collection === 'admins' || req.context?.editorialSubmission === true
const access = { create, read: staff, update: staff, delete: staff }
const email = {
  name: 'email', type: 'email', required: true,
  validate: (value?: string | null) => value && value.length <= 254 ? emailError(value) : 'Enter a valid email address.',
  hooks: { beforeValidate: [({ value }: { value?: unknown }) => typeof value === 'string' ? value.trim().toLowerCase() : value] },
} satisfies Field

export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  access,
  admin: { group: 'Audience', useAsTitle: 'subject' },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120, validate: requiredText },
    email,
    { name: 'subject', type: 'text', required: true, maxLength: 180, validate: requiredText },
    { name: 'message', type: 'textarea', required: true, maxLength: 4000, validate: requiredText },
  ],
}

export const NewsletterSubscribers: CollectionConfig = {
  slug: 'newsletter-subscribers',
  access,
  admin: { group: 'Audience', useAsTitle: 'email' },
  fields: [{ ...email, unique: true }],
}
