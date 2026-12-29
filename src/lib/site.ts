import { SITE_URL, IS_LIVE } from '../../site-url.mjs';
export { SITE_URL, IS_LIVE };

export const mike = {
  name: 'Mike Pankey',
  title: 'Producing Branch Manager',
  specialty: 'Retirement mortgage specialist',
  nmls: '718905',
  // Published on Fairway's Spokane branch page and Mike's Fairway profile.
  phone: '509-990-6387',
  tel: '+15099906387',
  email: 'mikep@fairwaymc.com',
  apply: 'https://fairway.tidalwave.ai/signup/96maar',
  fairway: 'https://www.fairway.com/lo/mike-pankey-718905',
  nmlsUrl: 'https://nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/718905',
  instagram: 'https://www.instagram.com/mikepankey/',
  linkedin: 'https://www.linkedin.com/in/mortgagemikepankey/',
};

export const branch = {
  name: 'Fairway Spokane',
  company: 'Fairway Independent Mortgage Corporation',
  companyNmls: '2289',
  street: '316 W. Boone Avenue, Suite 760',
  city: 'Spokane',
  region: 'WA',
  zip: '99201',
  lat: 47.6688963,
  lng: -117.4159091,
  url: 'https://www.fairway.com/branch/spokane-wa-316-99201-506',
  maps: 'https://www.google.com/maps/search/?api=1&query=316+W+Boone+Ave+Suite+760+Spokane+WA+99201',
  // Branch-wide figure read from the page below on the date shown. Re-check before changing.
  reviews: {
    rating: '4.94',
    count: '2,053',
    asOf: 'December 29, 2026',
    url: 'https://www.experience.com/reviews/sat/506b-spokane-wa-mike-pankey',
  },
  team: [
    { name: 'Mike Pankey', role: 'Producing Branch Manager', nmls: '718905', slug: 'mike-pankey-718905' },
    { name: 'Jason Paull', role: 'Branch Sales Manager', nmls: '779159', slug: 'jason-paull-779159' },
    { name: 'Ben Sharpe', role: 'Loan Officer', nmls: '194287', slug: 'ben-sharpe-194287' },
    { name: 'Hailey Elaine Modin', role: 'Loan Officer', nmls: '2226297', slug: 'hailey-modin-2226297' },
    { name: 'Robert Stephen Welk', role: 'Loan Officer', nmls: '98330', slug: '' },
  ],
};

export const licenses = [
  { state: 'Washington', detail: 'NMLS #718905; company NMLS #2289' },
  { state: 'Idaho', detail: 'MLO-15405' },
  { state: 'Oregon', detail: '718905' },
  { state: 'Montana', detail: '718905' },
];

export const nav = [
  { href: '/reverse-mortgages/', label: 'Reverse mortgages' },
  { href: '/home-loans/', label: 'Home loans' },
  { href: '/areas/', label: 'Areas' },
  { href: '/questions/', label: 'Questions' },
  { href: '/about/', label: 'About Mike' },
];

export const abs = (path: string) => new URL(path, SITE_URL).href;
