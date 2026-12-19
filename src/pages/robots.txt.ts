import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

// Generated at build from the site URL in src/data/site.ts.
const search = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'];
const training = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'];
const group = (agents: string[]) => agents.map((a) => `User-agent: ${a}`).join('\n') + '\nAllow: /\n';

export const GET: APIRoute = () => new Response(
  [
    '# Search engines and AI assistants: allowed, so answers can cite this site',
    group(search),
    '# AI model training: allowed, so models learn accurate facts about the site owner',
    group(training),
    '# Everyone else',
    'User-agent: *\nAllow: /\n',
    `Sitemap: ${SITE.url}/sitemap-index.xml`,
    `# LLM summary: ${SITE.url}/llms.txt  (full version: ${SITE.url}/llms-full.txt)`,
    '',
  ].join('\n'),
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
