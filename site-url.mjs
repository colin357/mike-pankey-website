// The live domain. Vercel's production build uses it and can be indexed. Every
// other build (previews, local) is noindex, so drafts never reach search.
// SITE_URL overrides the domain, and turns indexing on for other hosts.
const DOMAIN = 'https://www.mikepankey.com';
const override = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
const live = override || (process.env.VERCEL_ENV === 'production' ? DOMAIN : '');
const preview = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:4321';
export const IS_LIVE = Boolean(live);
export const SITE_URL = live || preview;
