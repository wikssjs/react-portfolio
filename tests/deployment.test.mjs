import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { getSiteUrl, getPageSeo, getSitemap } from '../lib/site-url.mjs';
test('missing origin is a non-indexable preview',()=>{
  assert.equal(getSiteUrl(''),null);
  const seo=getPageSeo('fr','/',null);assert.equal(seo.canonical,null);assert.equal(seo.robots,'noindex, nofollow');
  assert.equal(getSitemap(null),null);
});
test('origin requires HTTPS and no credentials, path, query or fragment',()=>{
  for(const value of ['not a url','http://example.org','https://x:y@example.org','https://example.org/path','https://example.org/?a=1','https://example.org/#x']) assert.throws(()=>getSiteUrl(value));
  assert.equal(getSiteUrl('https://example.org/'),'https://example.org');
});
test('localized canonical and alternates',()=>{
  const seo=getPageSeo('en','/projets/maiselio?x=y#main','https://example.org');
  assert.equal(seo.canonical,'https://example.org/en/projets/maiselio');
  assert.deepEqual(seo.alternates,{fr:'https://example.org/projets/maiselio',en:'https://example.org/en/projets/maiselio'});
  assert.equal(seo.robots,'index, follow');
});
test('sitemap includes fourteen unique pages',()=>{
  const sitemap=getSitemap('https://example.org');
  assert.equal((sitemap.match(/<url>/g)||[]).length,14);
  assert.ok(sitemap.includes('https://example.org/en/projets/prix-beton-coffrage'));
});
test('no public executables',()=>{
  assert.equal(readdirSync(new URL('../public',import.meta.url),{recursive:true}).filter(p=>/\.(exe|msi)$/i.test(p)).length,0);
});
