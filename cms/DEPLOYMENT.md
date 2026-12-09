# Deploy Aarav CMS to Vercel

[Back to setup checklist](./SETUP.md) · [Backend](./BACKEND_SETUP.md) · [Database](./DATABASE_SETUP.md) · [Admin](./ADMIN_SETUP.md) · [Local run](./LOCAL_SETUP.md)

This is a **separate Next.js/Payload application**, not a change to the existing Vite deployment. Do not change the repository's root framework to Next.js.

## 1. Put the code on GitHub

Export/download the complete repository and push it to a GitHub repository you control. Keep the `cms/` directory and its `pnpm-lock.yaml`. No populated `.env` files or credentials should be committed.

You may alternatively copy the contents of `cms/` into a separate `aarav-cms` repository. In that case, use the repository root instead of `cms` in the following settings.

## 2. Create the Vercel project

1. Choose **Add New → Project** in Vercel and import the repository.
2. Set **Root Directory = `cms`**. This is essential.
3. Set **Framework Preset = Next.js** and **Node.js version = 22.x**.
4. Keep the commands from `cms/vercel.json`:
   - Install: `pnpm install --frozen-lockfile`
   - Build: `pnpm build`
   - Output directory: Next.js default (do not enter `dist`).
5. Note the intended stable production domain, for example `https://aarav-cms.vercel.app`.
6. Use **Deployment Protection** during initial setup so an unknown visitor cannot claim the first administrator. If your Vercel plan cannot protect production, create the first administrator locally against the production database before exposing the production deployment.

A first build can fail until environment variables are set. Do not replace missing settings with fake working values.

## 3. Create Neon PostgreSQL

1. In Vercel Storage/Marketplace, add Neon, or create a project at Neon directly.
2. Choose a region near the Vercel deployment.
3. Use a dedicated database for this CMS.
4. Copy the **pooled PostgreSQL connection string** into `DATABASE_URI` in the CMS project's Vercel environment settings.
5. Keep Neon's required SSL connection parameters (for example `sslmode=require`). Do not disable certificate verification.
6. Keep the direct/unpooled URI available in your secure local environment for migrations if required by your database setup.

The integration may create a variable called `DATABASE_URL` or similar. This app deliberately reads **`DATABASE_URI`**: copy/map the correct connection string to that exact name.

## 4. Create Vercel Blob storage

1. In Vercel, open **Storage → Create Store → Blob**.
2. Create a **public** store and connect it to the CMS project.
3. Verify that `BLOB_READ_WRITE_TOKEN` is present for the appropriate environments.
4. Treat that token as a server-only secret.

All assets in this app are intended for the public website. Public media are not suitable for confidential documents. Use a separate store/database for previews if preview content must not affect production.

## 5. Configure environment variables

Open **Vercel → CMS project → Settings → Environment Variables**.

| Name | Value |
| --- | --- |
| `DATABASE_URI` | Neon PostgreSQL connection string |
| `PAYLOAD_SECRET` | At least 32 random characters, generated securely |
| `BLOB_READ_WRITE_TOKEN` | Token from your Vercel Blob store |
| `PAYLOAD_PUBLIC_SERVER_URL` | Stable HTTPS CMS origin, e.g. `https://aarav-cms.vercel.app` |
| `FRONTEND_URL` | Published website origin. Multiple approved origins can be comma-separated |

Do **not** add trailing slashes or paths to the URL settings. Do **not** prefix secret names with `NEXT_PUBLIC_` or `VITE_`.

Generate a Payload secret locally, for example:

```sh
openssl rand -hex 32
```

Paste its result directly into Vercel and your private local `.env`; never put it in chat or source control.

Set environment values separately for Production, Preview and Development as appropriate. Preview deployments should use a separate Neon branch/database and Blob store. Set `PAYLOAD_PUBLIC_SERVER_URL` to the actual stable preview origin when testing previews; the app does not trust arbitrary request-host headers.

## 6. Apply the initial database migration

The initial migration is already included in `cms/src/migrations/`. It creates empty CMS tables and does not insert sample projects or an administrator.

On your computer, from a trusted terminal:

```sh
cd cms
pnpm install --frozen-lockfile
cp .env.example .env
# Fill .env using the same values as your target environment.
pnpm migrate:status
pnpm migrate
pnpm migrate:status
```

Use the Neon direct/unpooled connection as `DATABASE_URI` for this command if needed. Never echo it or put it into a shell command that will be shared. Then restore your local pooled URI for normal application use.

Migrations are **not** run automatically on every Vercel build. This avoids concurrent or preview builds mutating your production database. `push: false` is set in the database adapter; never enable automatic schema push in production.

For future schema updates:
1. Back up the target database.
2. Generate a new migration in development with `pnpm migrate:create descriptive_name`.
3. Review and commit the generated files.
4. Test the migration on a separate database/Neon branch.
5. Run `pnpm migrate` once against the intended target.
6. Deploy the corresponding app code. Use backward-compatible migrations where possible.

Do not use `migrate:fresh`, `migrate:reset`, or rollback commands against a live database unless you have reviewed the data-loss implications.

## 7. Build, deploy, and create your first administrator

```sh
pnpm verify
pnpm build
```

Redeploy the Vercel project after environment variables and migrations are ready.

While deployment protection is enabled, open:

```text
https://YOUR-CMS-DOMAIN/admin
```

Complete Payload's native first-user form using your own email, name and a strong password. No default account/password is shipped.

If production protection is unavailable, use `pnpm dev` locally with the intended database configured, create the first administrator at `http://localhost:3000/admin`, then deploy. Do not expose the empty first-user setup publicly.

After your first administrator exists, unauthenticated visitors cannot create additional staff accounts. Add trusted colleagues from **Administrators** while signed in.

Configure an email adapter/provider before production handover if password-reset emails are needed. The package intentionally includes no provider credentials or placeholder email delivery.

## 8. Verify the deployed CMS

- `/admin` displays a sign-in page for a signed-out browser.
- Signed-out `POST /api/projects`, `PATCH /api/projects/:id` and `DELETE /api/projects/:id` are denied.
- A draft project is not returned to an anonymous `GET /api/projects` request.
- After you publish that project, its details appear through the public API.
- Upload a small image, confirm it has a persistent Blob URL, redeploy, and verify it still loads.
- Change a hero image and save/publish; confirm the returned `heroImage` relation changes.
- Add a gallery photograph with its actual capture date and verify `gallery[].capturedAt`.
- Add separate 3D plans for two units and verify their independent `units[].plan3d` relations.
- Try to delete a media image referenced by a current project; the app should deny it.
- Confirm project deletion removes its public API entry. Referenced files are retained intentionally.

These tests require your configured services; they have not been performed against a live deployment in this workspace.

## 9. Connect the public website

See `INTEGRATION.md`. The current Figma preview still uses illustrative local data. Deploying this CMS alone does **not** switch the website's project source.

Do not add administrator tokens or database credentials to the website. Published project reads are public. Make frontend schema/route changes in a separately tested integration step so project additions, slug changes, unpublished records, and deleted projects are handled consistently.

## Troubleshooting

- **Missing variable:** Add the exact environment-variable name, then redeploy.
- **Invalid Blob token format:** Use the actual token supplied by the Blob store, not the project ID or store URL.
- **Database connection error:** Check the Neon branch, database, region and SSL parameters.
- **Missing relation/table:** Run the committed migration against the same database the deployment uses.
- **Login/upload 403:** Confirm `PAYLOAD_PUBLIC_SERVER_URL` exactly matches the CMS origin; admin writes are intentionally not allowed from arbitrary origins.
- **CORS error on website:** Add that website's exact origin to `FRONTEND_URL` and redeploy.
- **Images disappear after deployment:** Confirm the Blob adapter is configured; do not switch to local filesystem uploads on Vercel.
- **Website does not reflect edits:** It is still using demo arrays until the integration in `INTEGRATION.md` is implemented.
- **Forgotten password:** No mail provider is included. Configure an official Payload email adapter; do not expose password-reset logs.
