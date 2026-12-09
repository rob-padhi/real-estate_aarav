# Run locally

[Back to setup checklist](./SETUP.md)

The commands below are for **your own computer after downloading the source**. The existing Figma Make preview already runs the public website; it does not run this separate CMS.

## 1. Prepare services and environment

Complete:

- [Backend setup](./BACKEND_SETUP.md)
- [Database setup](./DATABASE_SETUP.md)

Even for local development you need a PostgreSQL database and a Vercel Blob token. There is no fake database, browser-only persistence or local-upload fallback.

Make sure the configured local URLs match the ports you will use:

```dotenv
PAYLOAD_PUBLIC_SERVER_URL=http://localhost:3000
FRONTEND_URL=http://localhost:8443
```

## 2. Start the CMS

In terminal 1, from the repository root:

```sh
cd cms
pnpm install --frozen-lockfile
pnpm migrate:status
pnpm migrate
pnpm dev
```

Open:

- Admin: <http://localhost:3000/admin>
- Public project API: <http://localhost:3000/api/projects?depth=1>

On a fresh database, complete the administrator setup described in [Admin setup](./ADMIN_SETUP.md).

An empty `docs` array in the API is normal until a project is published.

If port 3000 is busy, stop the conflicting process or use:

```sh
pnpm dev --port 3001
```

When changing ports, also change `PAYLOAD_PUBLIC_SERVER_URL` to `http://localhost:3001`, restart the CMS and open the matching address.

## 3. Start the website separately

In terminal 2, from the repository root—not inside `cms/`:

```sh
pnpm install --frozen-lockfile
pnpm dev --port 8443
```

Open <http://localhost:8443>.

Do not confuse the commands:

| Working directory | Command | Result |
| --- | --- | --- |
| Repository root | `pnpm dev --port 8443` | Public Vite website |
| `cms/` | `pnpm dev` | Next.js/Payload CMS on port 3000 |

The website still displays its demo data. Starting both apps does **not** connect them automatically. See [Website integration](./INTEGRATION.md) for the separate integration work.

## 4. Run checks

CMS checks, from `cms/`:

```sh
pnpm verify
pnpm build
```

Website checks, from the repository root:

```sh
pnpm exec tsc --noEmit
pnpm build
```

If your shell explicitly sets `NODE_ENV=development`, unset that override before running a production build. Do not change the app to permit development-mode production builds.

To test the built CMS locally, stop its development server first, then run inside `cms/`:

```sh
pnpm start
```

This uses the same database/storage configured in your private environment.

## 5. Stop and restart

- Press **Ctrl+C** in each terminal to stop its server.
- Restart the CMS after changing `.env`.
- Database records and Blob images persist after the servers stop.
- Removing a local build folder does not reset the database.

## Common problems

- **Missing environment variable:** confirm the populated file is `cms/.env`, not only the repository-root `.env`.
- **Invalid Blob token:** use the actual store read/write token, not a store URL or project ID.
- **Cannot sign in/upload:** match the browser origin to `PAYLOAD_PUBLIC_SERVER_URL`.
- **Missing database table:** run `pnpm migrate` against the correct database.
- **Website has old content:** the current website is still in demo mode until its CMS API integration is implemented.
- **No password-reset email:** a mail adapter has not been configured; see the admin guide.

## Next

Follow [Admin setup](./ADMIN_SETUP.md), then [Deployment](./DEPLOYMENT.md).
