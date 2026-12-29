import { mike, branch, abs } from './site';

const id = { person: abs('/#mike-pankey'), branch: abs('/#branch'), site: abs('/#website') };
const states = ['Washington', 'Idaho', 'Oregon', 'Montana'].map((name) => ({ '@type': 'State', name }));

export type Faq = { q: string; a: string };
export type Crumb = { name: string; path: string };

// No AggregateRating here on purpose: search engines treat a business marking up
// its own ratings as self-serving, and the published figure is branch-wide.
export function baseGraph(image: string) {
  return [
    {
      '@type': 'Person',
      '@id': id.person,
      name: mike.name,
      jobTitle: mike.title,
      description: `${mike.name} (NMLS #${mike.nmls}) is a ${mike.title.toLowerCase()} and ${mike.specialty.toLowerCase()} with Fairway in Spokane, Washington, licensed in Washington, Idaho, Oregon and Montana.`,
      url: abs('/about/'),
      image,
      telephone: mike.tel,
      email: mike.email,
      worksFor: { '@id': id.branch },
      areaServed: states,
      identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: mike.nmls },
      knowsAbout: ['Reverse mortgages', 'Home Equity Conversion Mortgage (HECM)', 'HECM for Purchase', 'VA loans', 'FHA loans', 'First-time home buying', 'Mortgage refinancing', 'Jumbo loans', 'Investment property loans'],
      sameAs: [mike.fairway, mike.nmlsUrl, mike.linkedin, mike.instagram],
    },
    {
      '@type': 'FinancialService',
      '@id': id.branch,
      name: branch.name,
      url: abs('/'),
      image,
      telephone: mike.tel,
      email: mike.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: branch.street,
        addressLocality: branch.city,
        addressRegion: branch.region,
        postalCode: branch.zip,
        addressCountry: 'US',
      },
      geo: { '@type': 'GeoCoordinates', latitude: branch.lat, longitude: branch.lng },
      areaServed: states,
      employee: { '@id': id.person },
      parentOrganization: {
        '@type': 'Organization',
        name: branch.company,
        url: 'https://www.fairway.com/',
        identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: branch.companyNmls },
      },
      sameAs: [branch.url, branch.reviews.url],
    },
    {
      '@type': 'WebSite',
      '@id': id.site,
      url: abs('/'),
      name: 'Mike Pankey, Fairway Spokane',
      inLanguage: 'en-US',
      publisher: { '@id': id.person },
    },
  ];
}

export function pageNode(o: { path: string; title: string; description: string; updated?: string; type?: string; about?: string }) {
  return {
    '@type': o.type ?? 'WebPage',
    '@id': abs(o.path) + '#page',
    url: abs(o.path),
    name: o.title,
    description: o.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': id.site },
    about: o.about ? { '@type': 'Thing', name: o.about } : { '@id': id.person },
    ...(o.updated ? { dateModified: o.updated } : {}),
  };
}

export const crumbNode = (crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});

export const faqNode = (faqs: Faq[], path: string) => ({
  '@type': 'FAQPage',
  '@id': abs(path) + '#faq',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const serviceNode = (name: string, description: string, path: string) => ({
  '@type': 'Service',
  name,
  description,
  serviceType: name,
  url: abs(path),
  provider: { '@id': id.branch },
  areaServed: states,
});

export const articleNode = (o: { title: string; description: string; path: string; updated: string; image: string }) => ({
  '@type': 'Article',
  headline: o.title,
  description: o.description,
  mainEntityOfPage: { '@id': abs(o.path) + '#page' },
  datePublished: o.updated,
  dateModified: o.updated,
  image: o.image,
  author: { '@id': id.person },
  publisher: { '@id': id.branch },
});
