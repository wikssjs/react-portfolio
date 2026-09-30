import { getProjects } from '../content/projects.mjs';
export function getSiteUrl(value=process.env.NEXT_PUBLIC_SITE_URL) {
  if(!value?.trim()) return null;
  const url=new URL(value);
  if(url.protocol!=='https:' || url.username || url.password || url.pathname!=='/' || url.search || url.hash) throw new Error('NEXT_PUBLIC_SITE_URL must be an HTTPS origin, without path, credentials, query or fragment.');
  return url.origin;
}
export function getPageSeo(locale,path,origin=getSiteUrl()) {
  const route=path.split(/[?#]/)[0].replace(/^\/en(?=\/|$)/,'') || '/';
  const english=route==='/'?'/en':`/en${route}`;
  const alternates=origin?{fr:origin+route,en:origin+english}:{};
  return { canonical:origin?alternates[locale]||alternates.fr:null,alternates,robots:origin?'index, follow':'noindex, nofollow' };
}
export function getSitemap(origin=getSiteUrl()) {
  if(!origin) return null;
  const routes=['/',...getProjects('fr').map(p=>`/projets/${p.slug}`)];
  const urls=routes.flatMap(path=>Object.values(getPageSeo('fr',path,origin).alternates));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url=>`<url><loc>${url}</loc></url>`).join('')}</urlset>`;
}
