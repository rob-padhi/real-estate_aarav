# Admin panel setup and usage

[Back to setup checklist](./SETUP.md)

Payload supplies the complete admin UI. You do not need to build a separate dashboard.

## 1. Create the first administrator

After completing [Local run](./LOCAL_SETUP.md), open:

```text
http://localhost:3000/admin
```

On a fresh database, Payload displays its first-user setup form. Enter:

- Your name
- Your staff email address
- A strong, unique password

No default username or password is shipped.

**Protect this first-user step.** Do it locally before exposing the database through a public deployment, or keep the production deployment behind Vercel Deployment Protection until the first administrator exists.

Once an administrator exists, signed-out visitors cannot create additional staff accounts.

## 2. Sign in after deployment

Use:

```text
https://YOUR-CMS-DOMAIN/admin
```

Sign in with an administrator stored in that deployment's database.

Development and production databases have separate accounts. An account created against a development Neon branch does not automatically appear in production.

## 3. Add a project

Open **Projects → Create new**.

### Project details

Enter:

- Name and generated URL slug
- Location and optional full address
- Construction status: ongoing or completed
- Description and optional short introduction
- Starting price in **Indian rupees as a number**, not formatted text
- Available BHK configurations
- Minimum and maximum super built-up area
- Amenities
- Verified RERA registration number, when available

Example: enter `9500000` to represent ₹95 lakhs. Do not enter `₹95 Lakhs` into the numeric price field.

### Edit prices

- **Project starting price:** Projects → select a project → Project details → Starting price.
- **Individual unit price:** Projects → select a project → Unit plans → expand a unit → Unit price (INR).
- Enter the full numeric amount in rupees, not a per-square-foot rate. Example: `12000000` represents ₹1.2 crore.
- Unit price is optional. Leave it blank to show **Price on request** after the website API integration is enabled.
- Dimensions starting prices should be derived from the lowest-priced unit per configuration. The same per-unit amounts should appear on 3D cards.
- Save/publish after editing. Keep the project marketing price consistent with the lowest unit price.
- Run the newly committed `unit_prices` migration before deploying the updated CMS schema (`pnpm migrate` inside `cms/`). No existing prices are overwritten.
- The in-preview admin has the project price under **Project details** and a **Unit pricing** panel below the unit plan editor. Preview edits remain session-only and do not change the public demo website.

Keep a published slug stable where possible; changing it will change the URL used by a future website integration.

### Hero banner

Open the project's **Hero banner** tab:

1. Select an existing media image or upload a new one.
2. Enter meaningful alt text in the media record.
3. Add a caption if useful.
4. Enable the artist-impression flag for renders, not real photographs.
5. Save/publish the project when ready.

### Dated photo gallery

Open **Dated photo gallery**:

1. Add a row for each photo.
2. Upload/select the image.
3. Add its caption.
4. Enter the **capture date**—when it was taken, not when it was uploaded.
5. Choose construction, exterior, amenities/landscaping or interior.
6. Flag visualisations as artist's impressions.

Rows can be reordered and removed in the native editor. Month/year grouping is a frontend integration concern based on each row's capture date; see `INTEGRATION.md`.

### Unit-wise 3D plans

Open **Unit plans**:

1. Add one row per apartment unit.
2. Enter tower, unit number and floor.
3. Select its BHK configuration.
4. Enter the super built-up area and optional carpet area in square feet.
5. Choose facing, if known.
6. Upload the furnished **3D apartment plan**.
7. Optionally upload the matching 2D drawing.
8. Add plan/specification disclaimers as necessary.

The tower + unit number combination must be unique within the project. Different units can have separate areas and plan images.

## 4. Draft, publish and remove

- **Save draft:** retain work without making the project publicly readable.
- **Publish:** expose the project record through the public API.
- **Unpublish:** remove it from public project reads while retaining it in the CMS.
- **Delete:** remove the project record using Payload's delete action. Confirm carefully.

Project revisions are retained up to the configured limit. Media files are separate: restoring a project revision cannot restore an image that was deleted from storage.

The public website currently uses demo arrays. Publishing here changes the CMS API, not the existing website, until the API integration is implemented.

## 5. Manage media safely

Open **Media** to upload, edit descriptions or delete unused images.

- All uploaded media are public, including files attached to drafts.
- Supported formats: JPEG, PNG, WebP, AVIF.
- File-size limit: 10 MB per image.
- The CMS blocks deletion of images referenced by current published projects or their latest drafts.
- Deleting a project does not automatically delete its images.
- Older revisions may still reference files; retain any assets needed for historical restores.

Only upload images your organization has rights/permission to publish.

## 6. Add staff

While signed in, open **Administrators → Create new** and add the approved staff member.

Every account in this CMS has full administrator access, including editing and deleting projects/media. There is no restricted editor role in the current package.

Do not create customer accounts here. Do not delete the last administrator.

## 7. Passwords and production handover

Login attempts are rate-limited by account lockout settings after repeated failures.

An email adapter is **not** configured. Password-reset emails are not delivered until an official Payload email adapter and mail provider are configured. Do not assume a visible reset form means email delivery is working.

Before handing over production access:

- Configure and test the mail provider if email recovery is required.
- Confirm staff can sign in/out.
- Verify signed-out writes are denied and drafts are not publicly readable.
- Store staff credentials in an approved password manager.
- Back up the database and media.

Do not place admin passwords, session tokens or API secrets in frontend code.
