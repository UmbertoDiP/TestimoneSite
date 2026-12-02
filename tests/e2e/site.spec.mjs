import { test, expect } from '@playwright/test';

const BUST = () => `?e2e=${Date.now()}-${Math.random().toString(36).slice(2)}`;

test('tema: parte dal sistema, il toggle cambia e resta dopo il reload', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'light', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('/' + BUST());
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.locator('[data-theme-toggle]').first().click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await ctx.close();
});

test('tema scuro di sistema: la landing parte scura', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'dark' });
  const page = await ctx.newPage();
  await page.goto('/' + BUST());
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await ctx.close();
});

test('lingue: 36 in elenco, solo italiano e inglese attive', async ({ page }) => {
  await page.goto('/' + BUST());
  const select = page.locator('select[data-lang-select]').first();
  await expect(select.locator('option')).toHaveCount(36);
  await expect(select.locator('option:not([disabled])')).toHaveCount(2);
  await select.selectOption('en');
  await expect(page.locator('h1')).toContainText('The verifiable record of your work calls');
  await select.selectOption('it');
  await expect(page.locator('h1')).toContainText('Il registro verificabile delle tue chiamate di lavoro');
});

test('per chi: sezione con 4 pubblici raggiungibile dalla nav', async ({ page }) => {
  await page.goto('/' + BUST());
  const section = page.locator('#perchi');
  await expect(section).toBeVisible();
  await expect(section.locator('article.card')).toHaveCount(4);
  await page.locator('nav.nav-links a[href="#perchi"]').click();
  await expect(page).toHaveURL(/#perchi$/);
});

test('conversione: il portfolio è raggiungibile dalla pagina', async ({ page }) => {
  await page.goto('/' + BUST());
  const links = page.locator('a[href="https://umbertodipuorto.it"]');
  expect(await links.count()).toBeGreaterThanOrEqual(2);
  const target = await links.first().getAttribute('target');
  expect(target).toBe('_blank');
});

test('menu mobile: apre, chiude toccando fuori e con Escape', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
  const page = await ctx.newPage();
  await page.goto('/' + BUST());
  const panel = page.locator('#nav-mobile');
  await expect(panel).toBeHidden();
  await page.locator('[data-nav-toggle]').click();
  await expect(panel).toBeVisible();
  await page.mouse.click(12, 700);
  await expect(panel).toBeHidden();
  await page.locator('[data-nav-toggle]').click();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await ctx.close();
});

for (const width of [360, 390, 768, 1440]) {
  test(`nessun overflow orizzontale a ${width}px`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, isMobile: width < 800 });
    const page = await ctx.newPage();
    await page.goto('/' + BUST());
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await ctx.close();
  });
}

test('pagine legali: privacy, termini, cookie, licenza con sezioni e tema', async ({ page }) => {
  for (const doc of ['privacy', 'terms', 'cookie', 'eula']) {
    const res = await page.goto('/' + doc);
    expect(res.status()).toBe(200);
    await expect(page.locator('section').first()).toBeVisible();
    expect(await page.locator('section').count()).toBeGreaterThanOrEqual(5);
    await page.locator('[data-theme-toggle]').first().click();
    expect(['light', 'dark']).toContain(await page.locator('html').getAttribute('data-theme'));
  }
});

test('nessun errore JavaScript sulla landing', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/' + BUST());
  await page.waitForTimeout(800);
  expect(errors).toEqual([]);
});
