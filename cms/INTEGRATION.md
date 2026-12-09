# Public website API integration contract

The construction timeline reads published gallery entries when the website's `VITE_CMS_URL` is configured. Other project content still uses demo data.

## Public reads

Payload supplies the REST API. No custom mutation endpoints or admin API keys are needed.

```text
GET https://YOUR-CMS-DOMAIN/api/projects?depth=1&limit=12&page=1&sort=name
GET https://YOUR-CMS-DOMAIN/api/projects?where[slug][equals]=the-grove-residences&depth=1&limit=1
```

Encode query parameters through `URLSearchParams` in code rather than concatenating untrusted input. Responses contain `docs`, `totalDocs`, `totalPages`, `page`, `hasNextPage` and `nextPage`.

Anonymous reads return published projects only, because the collection access policy adds `_status = published`. Never pass an admin token to the public frontend. Never query the database directly from a browser.

## Fields and existing UI mapping

| CMS field | Website use |
| --- | --- |
| `name`, `slug` | Project title and `/projects/:slug` URL |
| `location`, `address`, `description`, `tagline` | Location and project details |
| `constructionStatus` | Ongoing/completed filters |
| `startingPrice` | Number in INR; format as lakh/crore consistently across hero/cards/details |
| `configurations`, `areaMin`, `areaMax`, `amenities` | Configuration, area and amenities |
| `heroImage` | Populated media document for list/detail hero |
| `heroIsIllustration`, `heroCaption` | Honest image label and caption |
| `gallery[]` | Project-specific dated photographs |
| `units[]` | Individual apartment unit metadata and uploaded plans |
| `featured` | Candidate for home-page featured project |

At `depth=1`, uploads are populated objects with `url`, `alt`, `width`, `height`, `filename` and `mimeType`. Always handle an ID-only or missing relationship without crashing. Use useful alt text and an image-error fallback. Do not substitute unrelated static photos when a CMS project has no image.

## Gallery grouping by month and year

For the timeline, use the existing project URL slug in Payload. In **Projects → Dated photo gallery**, upload actual site photos, choose **Construction update**, enter the capture date, and leave **Artist’s impression** unchecked. Publish the project. The website fetches these entries on opening the project page; other categories and renderings are excluded. Allow the website origin in the CMS `FRONTEND_URL` setting.

Sort the project's `gallery` by `capturedAt` descending. Use the capture date—not `createdAt`, which is the document upload/update lifecycle.

For stable month buckets:

```ts
const key = new Date(photo.capturedAt).toISOString().slice(0, 7) // YYYY-MM
const label = new Intl.DateTimeFormat('en-IN', {
  month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(new Date(photo.capturedAt))
```

Use the stored category for construction/exterior/amenities/interior filters. Show the artist-impression label only when `isIllustration` is true. Unit uploads belong in `units`, not the gallery.

## Unit-wise plans

Each `units[]` row contains:

```text
tower, unitNumber, floor, configuration, superBuiltUpArea,
carpetArea?, facing?, price?, plan3d, plan2d?, notes?
```

Render `plan3d.url` as the card/expanded plan image; filter by configuration. Use tower + unit number as the meaningful unit identifier. Missing plans should show an explicit unavailable state rather than silently falling back to demo SVGs.

`units[].price` is an optional numeric full unit price in INR (not a per-square-foot rate). Render a missing/null price as **Price on request**, not zero. Group units by configuration for the Dimensions table and calculate each starting price from its lowest non-null unit price. Use those same unit prices on 3D cards and expanded previews. Retain the taxes/registration disclaimer.

The top-level `startingPrice` remains an independently editable project marketing price; keep it consistent with the unit catalogue. Demo Dimensions/3D views share `src/projectUnits.ts`. The local admin preview does not write to that public demo source or the real CMS.

## Routes and publishing

Replace the three hardcoded project-slug routes with a dynamic `/projects/:slug` route. The current entry point for website routes is `src/Route.ts`; the fixed page slugs are in `src/navigation.ts`. Load the list and slug detail from a shared data adapter rather than merging CMS documents into the old static arrays.

Treat unknown/unpublished/deleted project slugs as not found. Keep fixed home/about/contact URLs. Do not silently redirect deleted projects to a different property.

Plan content lifecycle before connecting:

- Existing informational pages can remain static/client-rendered.
- The current Vite app is a client-side SPA; fetching published records on navigation makes them visible on the next fetch without rebuilding the website.
- If migrated to cached server-rendered editorial pages, use cached list/detail queries and invalidate list plus old/new/deleted slug keys on every content write. A TTL alone is not sufficient.
- Loading and failed-fetch states are necessary once a network data source replaces local arrays.
- Do not fall back to fictional demo content in a configured production CMS mode after a request fails or a project is deleted.

No real records have been seeded or migrated. Keep demo mode explicit until the complete frontend data adapter, dynamic routes, month-wise gallery and uploaded-unit-plan rendering are integrated and tested against the deployed CMS.
