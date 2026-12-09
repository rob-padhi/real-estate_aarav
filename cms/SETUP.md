# Aarav CMS — setup checklist

Use this file as the starting point. Each topic has a separate instruction file.

| Order | Guide | Covers |
| --- | --- | --- |
| 1 | [Backend setup](./BACKEND_SETUP.md) | Architecture, prerequisites, environment settings and image storage |
| 2 | [Database setup](./DATABASE_SETUP.md) | Neon or local PostgreSQL, initial migration, backups |
| 3 | [Local run](./LOCAL_SETUP.md) | Installing, configuring and running the CMS and website locally |
| 4 | [Admin setup](./ADMIN_SETUP.md) | First administrator, project editing, galleries, banners and unit plans |
| 5 | [Deployment](./DEPLOYMENT.md) | Vercel configuration, production migrations and launch checks |
| 6 | [Website integration](./INTEGRATION.md) | Connecting the existing website to published CMS records |

## Before you begin

- Obtain approval to use external database, hosting and image-storage services.
- Download/export the complete source repository.
- Install Node.js 22 LTS and pnpm 10.
- Have access to your GitHub, Neon and Vercel accounts.
- Keep all credentials in a private local `.env` or Vercel's environment settings.

## Quick checklist

- [ ] Install dependencies inside `cms/`.
- [ ] Create a development PostgreSQL database.
- [ ] Create a development **public Vercel Blob** store.
- [ ] Copy `cms/.env.example` to `cms/.env` once and fill in its values.
- [ ] Apply the committed migration to the development database.
- [ ] Run the CMS locally and create the first administrator.
- [ ] Test a draft project, publishing, image uploads and unit plans.
- [ ] Create separate production resources and configure Vercel.
- [ ] Protect first-admin setup and migrate the production database.
- [ ] Deploy and complete the production checks.
- [ ] Implement/test the website integration separately.

## What is ready, and what still needs setup?

The code includes the Payload admin UI, collection schemas, access controls, persistent-storage adapter and an initial migration.

It does **not** create hosting accounts, databases, storage stores or administrator credentials automatically. The admin is a separate application, not a page running in the existing Figma Make preview.

The current public website still uses illustrative local content. Publishing a project in the CMS will expose it through the CMS API, but will not change the existing website until the integration in `INTEGRATION.md` is implemented.
