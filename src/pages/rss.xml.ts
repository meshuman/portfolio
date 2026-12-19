import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET() {
  const posts = (await getCollection('insights')).sort((a, b) => +b.data.published - +a.data.published);
  return rss({
    title: `${SITE.name}: Insights`,
    description: 'Practical articles on AI at work, data, GIS and building tech ventures, from real projects in Nepal.',
    site: SITE.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.shortAnswer,
      pubDate: p.data.published,
      link: `/insights/${p.id}`,
      categories: [p.data.category],
    })),
  });
}
