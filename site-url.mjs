// The live domain. Set SITE_URL (e.g. https://www.example.com) in the host's
// environment to go live. Until then the build is a noindex preview, so an
// unapproved draft cannot be indexed and canonicals never point at a guess.
const live = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
const preview = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:4321';
export const IS_LIVE = Boolean(live);
export const SITE_URL = live || preview;
