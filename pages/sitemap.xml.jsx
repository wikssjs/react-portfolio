import { getSitemap } from '../lib/site-url.mjs';
export default function Sitemap() { return null; }
export function getServerSideProps({res}) {
  const xml=getSitemap();
  res.setHeader('Content-Type','application/xml; charset=utf-8');
  res.setHeader('X-Robots-Tag','noindex');
  if(!xml) res.statusCode=404;
  res.end(xml || '<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>');
  return {props:{}};
}
