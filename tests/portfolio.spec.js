const { test, expect } = require('@playwright/test');
const slugs=['maiselio','jour-a-nous','inspectoquebec','experts-lavage','prix-couvreur','prix-beton-coffrage'];
test('SEO and public assets match the configured environment',async({page,request})=>{
  await page.goto('/en/projets/maiselio');
  const origin=process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/,'');
  if(origin){
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',`${origin}/en/projets/maiselio`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','index, follow');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',`${origin}/social-card.png`);
    const sitemap=await request.get('/sitemap.xml');expect(sitemap.status()).toBe(200);expect((await sitemap.text()).match(/<url>/g)).toHaveLength(14);
  }else{
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','noindex, nofollow');
    expect((await request.get('/sitemap.xml')).status()).toBe(404);
  }
  const robots=await request.get('/robots.txt');expect(robots.status()).toBe(200);expect(await robots.text()).toContain(origin?'Allow: /':'Disallow: /');
  for(const file of ['/icon.svg','/social-card.png'])expect((await request.get(file)).status()).toBe(200);
  for(const file of ['/Windows11InstallationAssistant.exe','/MouseWithoutBordersSetup.msi'])expect((await request.get(file)).status()).toBe(404);
});
test('case mobile, fallback images, focus and clean console',async({page})=>{
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.setViewportSize({width:320,height:800});
  await page.route('**/projects/*.png',route=>route.abort());
  await page.goto('/en/projets/prix-beton-coffrage');
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
  await page.keyboard.press('Enter');await expect(page.locator('#main')).toBeFocused();
  expect(errors).toEqual([]);
});
test('contact, PDFs and legacy redirects',async({page,request})=>{
  for(const [locale,pdf] of [['fr','/James-cv-2025.pdf'],['en','/james-cv-2025-EN.pdf']]){
    await page.goto(locale==='fr'?'/':'/en');
    const links=page.locator('a[href^="mailto:"]');
    expect(await links.count()).toBeGreaterThan(0);
    for(const link of await links.all()) await expect(link).toHaveAttribute('href','mailto:belljamesp@gmail.com');
    await expect(page.locator(`a[href="${pdf}"]`).first()).toBeVisible();
    const response=await request.get(pdf); expect(response.status()).toBe(200); expect((await response.body()).subarray(0,5).toString()).toBe('%PDF-');
    await expect(page.locator('a[href="https://github.com/wikssjs"]')).toBeVisible();
    await expect(page.locator('a[href="https://www.linkedin.com/in/james-bell-b9b1b9237/"]').first()).toBeAttached();
    await expect(page.locator('form')).toHaveCount(0);
    await expect(page.locator('a[href="#cv"]')).toHaveCount(0);
    for(const [path,anchor] of [['web','projets'],['android','projets'],['apropos','a-propos'],['contact','contact']]){
      const prefix=locale==='en'?'/en':'';
      const result=await request.get(`${prefix}/${path}`,{maxRedirects:0});
      expect(result.status()).toBe(308); expect(result.headers().location).toBe(`${prefix}/#${anchor}`);
    }
  }
});
for(const locale of ['fr','en']) for(const slug of slugs) test(`case ${locale} ${slug}`,async({page})=>{
  const prefix=locale==='en'?'/en':'';
  const response=await page.goto(`${prefix}/projets/${slug}`);
  expect(response.status()).toBe(200);
  await expect(page.getByRole('heading',{level:1})).toHaveCount(1);
  await expect(page.locator('html')).toHaveAttribute('lang',locale);
  await expect(page.locator('[data-case-section]')).toHaveCount(3);
  await page.getByRole('link',{name:locale==='fr'?'Switch to English':'Passer en français'}).click();
  await expect(page).toHaveURL(new RegExp(`${locale==='fr'?'/en':''}/projets/${slug}$`));
  await expect(page.locator('html')).toHaveAttribute('lang',locale==='fr'?'en':'fr');
});
test('unknown case returns 404',async({page})=>{expect((await page.goto('/projets/not-a-project')).status()).toBe(404);});
test('home: six projects and useful navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/James Bell/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Du concret.');
  await expect(page.locator('[data-project-link]')).toHaveCount(6);
  for (const id of ['projets','approche','contact']) await expect(page.locator(`#${id}`)).toBeAttached();
  await expect(page.locator('body')).not.toContainText(/2080|AmazeMart|Bug Tracker/);
});
for (const width of [320,390,768,1440]) test(`home: layout ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/');
  await expect(page.locator('[data-project-link]')).toHaveCount(6);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const shots = page.locator('#projets img');
  await expect(shots).toHaveCount(4);
  for (const img of await shots.all()) { await img.scrollIntoViewIfNeeded(); await expect(img).toHaveJSProperty('naturalWidth',1440); }
});
test('mobile menu keyboard and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  await menu.click(); await expect(menu).toHaveAttribute('aria-expanded','true');
  await page.keyboard.press('Escape'); await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded','false');
  expect(await page.locator('[data-showcase]').evaluate(el=>getComputedStyle(el).transform)).toBe('none');
});
test('no JavaScript: ordinary project links remain available', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled:false });
  const page = await context.newPage(); await page.goto('http://127.0.0.1:3100/');
  await expect(page.locator('[data-project-link]')).toHaveCount(6);
  await expect(page.locator('[data-showcase] a').first()).toHaveAttribute('href','/projets/maiselio');
  await context.close();
});
