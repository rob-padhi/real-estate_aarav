# Backend setup

[Back to setup checklist](./SETUP.md)

## 1. Understand the two applications

```text
repository/
├── src/                  Existing React + Vite public website
├── package.json          Website commands
└── cms/
    ├── src/              Payload + Next.js backend/admin
    ├── package.json      CMS commands
    ├── .env.example      Empty configuration template
    └── src/migrations/   Committed database schema migrations
```

The CMS includes:

- **Admin UI:** `/admin`
- **Published projects API:** `/api/projects`
- **Media API:** `/api/media`
- **Database:** PostgreSQL, with Neon recommended for hosting
- **Image storage:** public Vercel Blob

Do not install Payload into the website's root package or change the root Vite app into Next.js. The CMS is deployed separately.

## 2. Install prerequisites

Install Node.js **22 LTS** and pnpm **10** on your computer.

Check your installation:

```sh
node --version
pnpm --version
```

If pnpm is missing, follow the installation instructions at <https://pnpm.io/installation>.

From the repository root:

```sh
cd cms
pnpm install --frozen-lockfile
```

## 3. Prepare configuration

Copy `.env.example` to `.env` **inside `cms/`**, only if you do not already have a configured `.env`.

```sh
cp .env.example .env
```

Windows PowerShell equivalent:

```powershell
Copy-Item .env.example .env
```

Edit the new file privately on your computer:

| Variable | Required? | Where it comes from |
| --- | --- | --- |
| `DATABASE_URI` | Yes | PostgreSQL/Neon connection string; see [Database setup](./DATABASE_SETUP.md) |
| `PAYLOAD_SECRET` | Yes | A securely generated, random secret of at least 32 characters |
| `BLOB_READ_WRITE_TOKEN` | Yes | Vercel Blob store connection |
| `PAYLOAD_PUBLIC_SERVER_URL` | Yes | CMS origin; locally `http://localhost:3000` |
| `FRONTEND_URL` | For website access | Approved website origin(s), separated by commas |

Generate a new secret locally using either command:

```sh
openssl rand -hex 32
```

Or, using Node.js:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Save the result privately. Keep the same secret for later deployments of the same environment. Do not put secrets in chat, GitHub, screenshots or browser-side variables.

`DATABASE_DIRECT_URI` in the example is only a commented reminder. The app does not automatically read it. For a migration requiring a direct connection, temporarily set the private `DATABASE_URI` to that direct connection.

## 4. Create persistent image storage

1. Create or select a project in Vercel.
2. Open **Storage** and create a **public Blob** store.
3. Connect the store to the CMS Vercel project.
4. Obtain `BLOB_READ_WRITE_TOKEN` from that connection.
5. Put it in your private local `cms/.env` and the appropriate Vercel environment.

Use a separate store for development where possible. Even a local CMS uses Vercel Blob; local filesystem storage is intentionally disabled so uploads will also work after deployment.

Uploads support JPEG, PNG, WebP and AVIF. The configured per-file limit is 10 MB. Media URLs are public, including images attached to draft projects. Never upload private contracts, personal IDs or sensitive customer information.

## 5. Set origins correctly

For local development:

```dotenv
PAYLOAD_PUBLIC_SERVER_URL=http://localhost:3000
FRONTEND_URL=http://localhost:8443
```

For production, use your actual HTTPS CMS and website origins. These are addresses, not credentials. Avoid trailing slashes and paths.

`FRONTEND_URL` permits public API reads from listed website origins. It does not grant administrator permissions. Admin writes are protected by authentication and restricted to the CMS origin.

## Next

Follow [Database setup](./DATABASE_SETUP.md), then [Local run](./LOCAL_SETUP.md).
