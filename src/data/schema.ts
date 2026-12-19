import { SITE, ventures, sectors, capabilities, credentials, faq } from './site';

// Everything here is derived from src/data/site.ts, so it stays in step with the visible content.
const build = new Date().toISOString();
export const buildDate = build;
const abs = (p: string) => (p.startsWith('http') ? p : `${SITE.url}${p}`);

export const istemLabSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#istemlab`,
  name: 'I.STEM Lab Pvt. Ltd.',
  alternateName: 'I.STEM Lab',
  url: 'https://istemlab.ai',
  foundingDate: '2015',
  founder: { '@id': `${SITE.url}/#person` },
  address: { '@type': 'PostalAddress', addressLocality: 'Lalitpur', addressCountry: 'NP' },
  description: ventures[0].text,
  makesOffer: ventures.slice(1).map((v) => ({ '@type': 'Offer', itemOffered: { '@type': 'SoftwareApplication', name: v.name, url: v.href, description: v.text, applicationCategory: v.meta } })),
};

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE.url}/#person`,
  name: SITE.name,
  jobTitle: ['Tech Entrepreneur', 'AI Trainer', 'Data Professional', 'Geospatial Specialist'],
  description: SITE.bio,
  url: SITE.url,
  image: `${SITE.url}/images/hero-suman.webp`,
  ...(SITE.email ? { email: SITE.email } : {}),
  address: { '@type': 'PostalAddress', addressLocality: 'Lalitpur', addressCountry: 'NP' },
  worksFor: { '@id': `${SITE.url}/#istemlab` },
  owns: ventures.map((v) => ({ '@type': 'Organization', name: v.name, url: v.href })),
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Paris Lodron University of Salzburg' },
    { '@type': 'CollegeOrUniversity', name: 'Kathmandu University' },
  ],
  hasCredential: credentials.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c })),
  knowsAbout: [...new Set(['AI training', 'Generative AI', 'Data analysis', 'Monitoring and evaluation', 'Dashboards', 'GIS', 'Remote sensing', 'Technology entrepreneurship', ...sectors.map((s) => s.name), ...capabilities.map((c) => c.name)])],
  knowsLanguage: ['en', 'ne'],
  sameAs: [SITE.linkedin],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'en',
  publisher: { '@id': `${SITE.url}/#person` },
};

export const serviceSchema = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: abs(path),
  provider: { '@id': `${SITE.url}/#person` },
  areaServed: [{ '@type': 'Country', name: 'Nepal' }, 'Worldwide (online)'],
});

export const faqSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.flatMap((g) => g.items).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
