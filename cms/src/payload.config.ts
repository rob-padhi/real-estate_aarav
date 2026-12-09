import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { Administrators } from './collections/Administrators'
import { Media } from './collections/Media'
import { Projects } from './collections/Projects'

const dirname = path.dirname(fileURLToPath(import.meta.url))
function required(name: string): string {
  const value = process.env[name]?.trim()
  if (!value) throw new Error(`Missing ${name}. See cms/.env.example and cms/DEPLOYMENT.md.`)
  return value
}
const serverURL = new URL(required('PAYLOAD_PUBLIC_SERVER_URL')).origin
const secret = required('PAYLOAD_SECRET')
if (secret.length < 32) throw new Error('PAYLOAD_SECRET must contain at least 32 random characters.')
const frontendOrigins = (process.env.FRONTEND_URL || '').split(',').map(s => s.trim()).filter(Boolean).map(s => new URL(s).origin)

export default buildConfig({
  serverURL,
  secret,
  admin: {
    user: 'administrators',
    meta: { titleSuffix: ' | Aarav Spaces CMS' },
    importMap: { baseDir: dirname },
    components: { beforeDashboard: ['/components/AdminWelcome#AdminWelcome'] },
  },
  collections: [Administrators, Projects, Media],
  db: postgresAdapter({
    pool: { connectionString: required('DATABASE_URI'), max: 3 },
    // Production schema changes happen through reviewed migrations, never schema push.
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  plugins: [
    vercelBlobStorage({
      token: required('BLOB_READ_WRITE_TOKEN'),
      collections: { media: true },
      alwaysInsertFields: true,
      // Prevent old banners from staying cached under a reused file name.
      addRandomSuffix: true,
      cacheControlMaxAge: 3600,
      clientUploads: { access: ({ req }) => Boolean(req.user) },
    }),
  ],
  cors: [serverURL, ...frontendOrigins],
  csrf: [serverURL],
  graphQL: { disable: true },
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  upload: { limits: { fileSize: 10 * 1024 * 1024 }, abortOnLimit: true },
})
