import type { Access } from 'payload'

// This is a staff-only CMS. Every account is an administrator.
// Public website visitors never create CMS accounts.
export const administrator: Access = ({ req }) => Boolean(req.user)
export const publishedOrAdministrator: Access = ({ req }) =>
  req.user ? true : { _status: { equals: 'published' } }
