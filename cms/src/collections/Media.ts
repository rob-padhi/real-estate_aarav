import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { APIError, type CollectionConfig, type Where } from 'payload'
import { administrator } from '../access'

const directory = path.dirname(fileURLToPath(import.meta.url))
export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    useAsTitle: 'alt',
    group: 'Website',
    description: 'PUBLIC website images only. Files are publicly accessible even when used in a draft. Never upload private documents.',
    defaultColumns: ['filename', 'alt', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: administrator,
    update: administrator,
    delete: administrator,
  },
  upload: {
    staticDir: path.resolve(directory, '../../media'),
    // Blob is mandatory on Vercel. There is intentionally no temporary-disk fallback.
    disableLocalStorage: true,
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    filesRequiredOnCreate: true,
    bulkUpload: true,
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=3600, s-maxage=3600')
      return headers
    },
  },
  hooks: {
    beforeDelete: [async ({ id, req }) => {
      const referenceQuery: Where = {
        or: [
          { heroImage: { equals: id } },
          { 'gallery.image': { equals: id } },
          { 'units.plan3d': { equals: id } },
          { 'units.plan2d': { equals: id } },
        ],
      }
      // Check the published record AND its latest draft, so a draft replacement
      // cannot make an image on the published website eligible for deletion.
      for (const draft of [false, true]) {
        const result = await req.payload.find({
          collection: 'projects',
          overrideAccess: false,
          user: req.user,
          req,
          draft,
          limit: 1,
          depth: 0,
          where: referenceQuery,
        })
        if (result.totalDocs > 0) throw new APIError('This image is used by a project. Remove its references and publish that change before deleting the image.', 409)
      }
    }],
  },
  fields: [
    { name: 'alt', type: 'text', required: true, label: 'Image description / alt text' },
    { name: 'credit', type: 'text', admin: { description: 'Photographer or visualisation credit, if applicable.' } },
  ],
}
