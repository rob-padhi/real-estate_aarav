import type { CollectionConfig } from 'payload'
import { administrator } from '../access'

export const Administrators: CollectionConfig = {
  slug: 'administrators',
  labels: { singular: 'Administrator', plural: 'Administrators' },
  admin: {
    useAsTitle: 'name',
    group: 'Settings',
    description: 'Trusted CMS staff only. All accounts can manage projects and public media.',
    defaultColumns: ['name', 'email', 'updatedAt'],
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 600000,
    tokenExpiration: 7200,
    cookies: {
      sameSite: 'Lax',
      secure: process.env.NODE_ENV === 'production',
    },
  },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: administrator,
    read: administrator,
    update: administrator,
    delete: administrator,
  },
  fields: [{ name: 'name', type: 'text', required: true }],
}
