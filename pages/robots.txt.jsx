import { getSiteUrl } from '../lib/site-url.mjs';
export default function Robots() { return null; }
export function getServerSideProps({res}) {
  const origin=getSiteUrl();
  res.setHeader('Content-Type','text/plain; charset=utf-8');
  res.end(`User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
  return {props:{}};
}
