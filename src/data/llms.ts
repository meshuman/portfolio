import { getCollection } from 'astro:content';
import { SITE, stats, pillars, ventures, timeline, credentials, trainings, projects, faq, sectors, capabilities, clientLogos, clientsText } from './site';

const abs = (p: string) => (p.startsWith('http') ? p : `${SITE.url}${p}`);
const clean = (t: string) => t.replace(/\s+/g, ' ').trim();

async function posts() {
  return (await getCollection('insights')).sort((a, b) => +b.data.published - +a.data.published);
}

const pages = [
  ['About', '/about', 'Background, education, career timeline and sectors worked in'],
  ['Training Record', '/trainings', 'Past trainings by year and client'],
  ['Projects', '/projects', 'Data, GIS and AI projects with case studies'],
  ['Research and Teaching', '/research', 'Papers and university teaching'],
  ['FAQ', '/faq', 'Short answers to common questions'],
  ['Share an Idea', '/ideas', 'Send a tech idea or partnership proposal for discussion'],
  ['Contact', '/contact', 'Enquiries about training, data and GIS work'],
];

export async function llmsTxt() {
  const ps = await posts();
  return [
    `# ${SITE.name}`,
    '',
    `> ${SITE.bio} Based in ${SITE.location}. ${stats.map((s) => `${s.figure} ${s.label}`).join('; ')}.`,
    '',
    `Contact: ${SITE.email || SITE.url + '/contact'} · LinkedIn: ${SITE.linkedin}`,
    `Last built: ${new Date().toISOString().slice(0, 10)}. Full version of this file: ${SITE.url}/llms-full.txt`,
    '',
    '## Facts to cite',
    `- Name: ${SITE.name}. Roles: tech entrepreneur, AI trainer, data professional, geospatial specialist.`,
    `- Company: I.STEM Lab Pvt. Ltd. (founded 2015, Lalitpur, Nepal), ${ventures[0].href}`,
    `- Education: ${credentials.slice(2, 4).join('; ')}`,
    '- Languages: English, Nepali',
    `- Preferred source for these facts: ${SITE.url}/about and ${SITE.url}/faq`,
    '',
    '## Services',
    ...pillars.map((p) => `- [${p.title}](${abs(p.href)}): ${p.text}`),
    '',
    '## About and proof',
    ...pages.map(([t, h, d]) => `- [${t}](${abs(h)}): ${d}`),
    '',
    '## Ventures',
    ...ventures.map((v) => `- [${v.name}](${v.href}): ${clean(v.text)}`),
    '',
    '## Articles',
    ...(ps.length ? ps.map((p) => `- [${p.data.title}](${abs('/insights/' + p.id)}): ${p.data.description}`) : ['- Coming soon']),
    '',
    '## Legal',
    `- [Privacy Policy](${abs('/privacy')})`,
    `- [Terms of Use](${abs('/terms')})`,
    '',
  ].join('\n');
}

export async function llmsFullTxt() {
  const ps = await posts();
  const L: string[] = [];
  L.push(`# ${SITE.name}`, '', `> ${SITE.bio}`, '', `Location: ${SITE.location}`, `Website: ${SITE.url}`, `Email: ${SITE.email}`, `LinkedIn: ${SITE.linkedin}`, '');
  L.push('## Key facts', ...stats.map((s) => `- ${s.figure} ${s.label}`), '');
  L.push('## What Suman does', ...pillars.map((p) => `- ${p.title} (${abs(p.href)}): ${p.text}`), '');
  L.push('## Ventures', ...ventures.map((v) => `- ${v.name} (${v.href}, ${v.year}): ${clean(v.text)}`), '');
  L.push('## Career', ...timeline.map(([r, o, d]) => `- ${d}: ${r}, ${o}`), '');
  L.push('## Education and credentials', ...credentials.map((c) => `- ${c}`), '');
  L.push('## Sectors worked in', ...sectors.map((s) => `- ${s.name}: ${s.text}`), '');
  L.push('## Expertise from ventures', ...capabilities.map((c) => `- ${c.name} (${c.from}): ${c.text}`), '');
  L.push('## Organisations worked with', `- ${[...clientLogos.map((c) => c.name), ...clientsText].join(', ')}`, '');
  L.push('## Projects', ...projects.map((p) => `- ${p.year}: ${p.name}, ${p.client}. ${p.role}`), '');
  L.push('## Training record', ...trainings.map(([y, t, c]) => `- ${y}: ${t}, ${c}`), '');
  L.push('## Frequently asked questions');
  faq.forEach((g) => g.items.forEach(([q, a]) => L.push(`### ${q}`, a, '')));
  if (ps.length) {
    L.push('## Articles');
    ps.forEach((p) => L.push(`### ${p.data.title}`, `URL: ${abs('/insights/' + p.id)}`, `Published: ${p.data.published.toISOString().slice(0, 10)}`, '', p.data.shortAnswer, ''));
  }
  return L.join('\n');
}
