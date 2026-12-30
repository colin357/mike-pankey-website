# Mike Pankey website

Static site for Mike Pankey (NMLS #718905), Fairway Spokane. Built with [Astro](https://astro.build); needs Node 22.23.4 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run check    # links, metadata, headings, alt text, JSON-LD on dist/
```

## Going live

The site deploys from the default branch to https://www.mikepankey.com on Vercel, so **every push to that branch goes live**. Optional settings on the host (see `.env.example`):

- `SITE_URL`: overrides the domain in `site-url.mjs`. Vercel's production build is indexable without it. Preview and local builds are always `noindex` unless it is set.
- `PUBLIC_LEAD_ENDPOINT`: receives the contact form as a JSON POST (`name, phone, email, topic, state, message, consent, source`). It must allow cross-origin requests. Until it is set, the form opens a pre-filled email.

## Where things are

- `src/lib/site.ts`: phone, email, licenses, team, review figure. Change it once here.
- `src/content/docs/`: every loan, reverse mortgage, area and guide page, as Markdown. The `answer` field is the short answer at the top of the page, also used in `llms.txt`. `faqs` render on the page and as FAQ markup.
- `src/lib/schema.ts`: structured data.
- `src/pages/disclosures.astro`: licenses, Fairway's reverse mortgage disclosure and photo credits.

## Yearly review

Loan limits change each January: `guides/2027-loan-limits.md`, `reverse-mortgages/index.md`, `fha-loans.md`, `jumbo-loans.md`. Also check VA funding fees, the property tax figures in `areas/` and `guides/property-tax-relief.md`, and the branch review figure. Update each page's `updated` date when you do.
