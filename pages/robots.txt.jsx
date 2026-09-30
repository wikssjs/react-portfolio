import { getSiteUrl } from '../lib/site-url.mjs';
export default function Robots() { return null; }
export function getServerSideProps({res}) {
  const origin=getSiteUrl();
  res.setHeader('Content-Type','text/plain; charset=utf-8');
  res.end(origin?`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n');
  return {props:{}};
}
