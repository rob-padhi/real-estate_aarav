# Database setup

[Back to setup checklist](./SETUP.md)

Choose **Neon PostgreSQL** for the simplest hosted setup, or use an existing local PostgreSQL server for development.

Images are not stored in PostgreSQL. The database stores project records, gallery metadata, unit details and media references; the files live in Vercel Blob.

## Option A — Neon PostgreSQL

1. Sign in at <https://neon.tech> or add Neon from Vercel's Storage/Marketplace.
2. Create a dedicated database/project for Aarav CMS.
3. Select a region near your planned Vercel deployment.
4. Create a development branch/database separate from production.
5. Open the connection details and copy the **pooled PostgreSQL connection string**.
6. Save it as `DATABASE_URI` in your private `cms/.env`.
7. Preserve the provider's SSL settings. Do not disable SSL verification.

If Vercel's integration creates `DATABASE_URL`, map that value to **`DATABASE_URI`** because that is the variable this CMS reads.

Keep the direct/unpooled connection available for migrations if your database setup requires it. Do not paste database connection strings into chat.

## Option B — existing local PostgreSQL

1. Install and start PostgreSQL, or use a trusted PostgreSQL container on your computer.
2. Use pgAdmin or your normal database administration tool to create:
   - A dedicated database for this CMS.
   - A dedicated login with a strong password.
   - Permission for that login to create/manage the CMS tables in its schema.
3. Put that database's PostgreSQL connection URI in `cms/.env` as `DATABASE_URI`.
4. Confirm the host, port, database and credentials match your local installation.

For local PostgreSQL only, follow your local server's SSL configuration. Do not remove SSL requirements from hosted/production connection strings.

Do not reuse a database containing unrelated application tables. Use separate development and production databases.

## Apply the initial migration

Complete the other required settings in `.env` first: the Payload CLI loads the complete CMS configuration, including Blob settings, even when running a migration.

From the repository root:

```sh
cd cms
pnpm install --frozen-lockfile
pnpm migrate:status
pnpm migrate
pnpm migrate:status
```

These commands connect to the database specified by **`DATABASE_URI`**. Confirm the intended database in your provider dashboard before running them.

The committed migration creates empty tables for:

- Administrators and authentication/session data
- Projects and project revision history
- Project gallery entries and unit-plan metadata
- Media metadata and Payload internal records

It does not create an administrator or import the website's fictional projects.

After success, `pnpm migrate:status` should show the committed initial migration as applied. You do not need to run `migrate:create` for the initial setup.

## Future schema changes

The application has `push: false`, so schema changes are not automatically pushed into a live database.

For a future schema change:

```sh
# Generate on your development copy after editing the CMS schema:
pnpm migrate:create descriptive_name

# Review the generated migration, then test it on a development database:
pnpm migrate
```

Commit the migration together with its related code. Back up production, review data-loss risks, test on a separate branch, then apply the migration once through a trusted process before deploying compatible code.

Do not run reset, fresh or rollback commands on production without understanding their data-loss implications.

## Backups

- Enable database backups/point-in-time restore according to your Neon plan.
- Back up media separately; restoring PostgreSQL does not restore deleted Blob files.
- Test a restore into an isolated database before relying on it.
- Keep preview deployments pointed at a development branch, not production.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Connection refused | Database is running, host/port are correct, network access is allowed |
| Password authentication failed | Database login and private connection string |
| SSL error | Provider's required SSL parameters and certificate configuration |
| Missing table/relation | Apply the committed migration to the database this app actually uses |
| Empty admin/project list | A new database starts empty; create the admin and projects next |
| Migration tries the wrong database | Stop and correct `DATABASE_URI`; do not continue against an unintended target |

## Next

Follow [Local run](./LOCAL_SETUP.md) and [Admin setup](./ADMIN_SETUP.md).
