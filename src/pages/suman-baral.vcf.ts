import type { APIRoute } from 'astro';
import { vcardFile } from '../data/vcard';
export const GET: APIRoute = () => new Response(vcardFile, { headers: { 'Content-Type': 'text/vcard; charset=utf-8', 'Content-Disposition': 'inline; filename="Suman-Baral.vcf"' } });
