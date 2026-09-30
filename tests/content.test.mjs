import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { locales, getProfile } from '../content/profile.mjs';
import { getProjects, getProject } from '../content/projects.mjs';
import { getCopy } from '../content/copy.mjs';

const urls = ['https://maiselio.ca/', 'https://jouranous.com/', 'https://inspectoquebec.ca/', 'https://expertslavage.ca/', 'https://prix-couvreur.ca/', 'https://prix-beton.ca/coffrage/'];
for (const locale of ['fr', 'en']) {
  test(`${locale}: six real, complete projects`, () => {
    const projects = getProjects(locale);
    assert.equal(projects.length, 6);
    assert.equal(new Set(projects.map(p => p.slug)).size, 6);
    assert.deepEqual(projects.map(p => p.liveUrl), urls);
    for (const p of projects) {
      for (const field of ['title','summary','role','stack','challenge','implementation','tradeoffs','image']) assert.ok(p[field]?.length, `${p.slug}: ${field}`);
      assert.equal(getProject(p.slug, locale).title, p.title);
    }
    assert.equal(getProject('amazemart', locale), undefined);
  });
  test(`${locale}: contact and actual CV`, () => {
    const profile = getProfile(locale);
    assert.equal(profile.email, 'belljamesp@gmail.com');
    assert.ok(existsSync(new URL(`../public${profile.cvHref}`, import.meta.url)));
    assert.ok(getCopy(locale).projects);
  });
}
test('locale parity', () => {
  assert.deepEqual(locales, ['fr','en']);
  assert.deepEqual(getProjects('fr').map(p=>p.slug), getProjects('en').map(p=>p.slug));
});
