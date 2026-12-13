import { SITE } from '../data/site';
import { routes } from '../seo/meta';

export default function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  return routes.map((route) => ({ url: `${SITE.url}${route}`, lastModified: today }));
}
