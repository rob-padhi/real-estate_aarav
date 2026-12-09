import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_units" ADD COLUMN "price" numeric;
  ALTER TABLE "_projects_v_version_units" ADD COLUMN "price" numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_units" DROP COLUMN "price";
  ALTER TABLE "_projects_v_version_units" DROP COLUMN "price";`)
}
