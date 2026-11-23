import rss from '@astrojs/rss';
import { posts } from '../lib/content';
import { site } from '../lib/site';
import { excerpt } from '../lib/i18n';

export function GET() {
  return rss({
    title: `${site.name} Blog`,
    description: site.description,
    site: site.url,
    items: posts.map((p) => ({
      title: p.title_id,
      link: `/blog/${p.slug}/`,
      pubDate: new Date(p.published_at.replace(' ', 'T') + '+07:00'),
      description: excerpt(p.content_id, 300),
      author: site.contact.email,
    })),
    customData: '<language>id-ID</language>',
  });
}
