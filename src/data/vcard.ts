import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITE } from './site';

// vCard 3.0, built from the site data so it never drifts from the visible contact details.
const esc = (t: string) => t.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
const phone = `+${SITE.whatsapp}`;
const photoPath = '/images/brand/suman-contact.jpg';

// Lines longer than 75 characters must be folded (RFC 6350 / 2425).
const fold = (line: string) => line.length <= 75 ? line : line.match(/.{1,74}/g)!.map((l, i) => (i ? ' ' + l : l)).join('\r\n');

const core = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:Baral;Suman;;;',
  `FN:${SITE.name}`,
  'ORG:I.STEM Lab Pvt. Ltd.',
  'TITLE:Founder and CEO',
  `TEL;TYPE=CELL:${phone}`,
  `EMAIL:${SITE.email}`,
];

// Downloadable .vcf: full details, with the photo embedded so it works offline too.
const photo = readFileSync(join(process.cwd(), 'public', photoPath)).toString('base64');
export const vcardFile = [
  ...core,
  `item1.URL:${SITE.url}`,
  'item1.X-ABLabel:Website',
  `item2.URL:${SITE.linkedin}`,
  'item2.X-ABLabel:LinkedIn',
  `X-SOCIALPROFILE;TYPE=linkedin:${SITE.linkedin}`,
  'ADR;TYPE=WORK:;;;Lalitpur;;;Nepal',
  `NOTE:${esc('Tech entrepreneur, AI trainer, data and GIS specialist.')}`,
  `PHOTO;ENCODING=b;TYPE=JPEG:${photo}`,
  'END:VCARD',
].map(fold).join('\r\n') + '\r\n';
