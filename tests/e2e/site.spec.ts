import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import axe from 'axe-core';

const site = 'https://superiorparking.net';
const routes = ['/', '/parking-rates/', '/monthly-parking/', '/location/', '/contact/', '/privacy/'];

for (const route of routes) {
  test(`metadata, media and accessibility for ${route}`, async ({ page }) => {
    const axePath = '/__qa__/axe.js';
    await page.route(`**${axePath}`, (request) => request.fulfill({
      contentType: 'application/javascript',
      body: axe.source,
    }));
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('response', (response) => {
      if (response.status() >= 400 && response.url().startsWith('http://127.0.0.1:4321')) {
        errors.push(response.url());
      }
    });
    expect((await page.goto(route))?.ok()).toBe(true);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', site + route);
    await expect(page.getByRole('link', { name: 'Md Anisur Rahman Chowdhury', exact: true })).toHaveAttribute('href', 'https://marcbd.com/');
    for (const image of await page.locator('main img').all()) {
      if (!(await image.isVisible())) continue;
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    await page.addScriptTag({ url: axePath });
    const violations = await page.evaluate(async () => {
      const runtime = (window as Window & { axe?: typeof axe }).axe;
      if (!runtime) throw new Error('axe did not load');
      return (await runtime.run()).violations.map(({ id, nodes }) => ({
        id,
        targets: nodes.map(({ target }) => target),
      }));
    });
    expect(violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

for (const width of [360, 390, 768, 1024, 1440]) {
  test(`key pages fit a ${width}px viewport`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('main')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
    if (browserName === 'chromium') {
      await page.goto('/');
      await page.screenshot({ path: `qa-artifacts/home-${width}.png`, fullPage: true, animations: 'disabled' });
    }
  });
}

test('mobile keyboard, reduced motion and business links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  const menu = page.getByText('Menu', { exact: true });
  await menu.focus();
  await page.keyboard.press('Enter');
  const mobileNav = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(mobileNav).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(mobileNav.getByRole('link', { name: 'Rates' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(mobileNav).toBeHidden();
  const actions = page.getByRole('navigation', { name: 'Parking actions' });
  await expect(actions.getByRole('link', { name: 'Call' })).toHaveAttribute('href', 'tel:+16613021268');
  const map = await actions.getByRole('link', { name: 'Directions' }).getAttribute('href');
  expect(new URL(map ?? '').searchParams.get('query')).toBe('1415 18th St, Suites 318, Bakersfield, CA 93301');
  await expect(page.getByRole('link', { name: 'View parking rates' })).toHaveCSS('transition-duration', '0s');
  await page.getByText('What are the current parking hours?', { exact: true }).click();
  await expect(page.getByText('Please call before visiting to confirm the hours for your day.')).toBeVisible();
});

test('parking estimator handles zero, invalid input and rate changes', async ({ page }) => {
  await page.goto('/parking-rates/');
  const duration = page.getByLabel('Number of hours');
  const estimate = page.locator('output');
  await expect(estimate).toHaveText('Example estimate: $2.50');
  await duration.fill('0');
  await expect(estimate).toHaveText('Example estimate: $0.00');
  await duration.fill('1.5');
  await expect(duration).toHaveAttribute('aria-invalid', 'true');
  await page.getByRole('combobox', { name: 'Rate', exact: true }).selectOption('monthly');
  await page.getByLabel('Number of months').fill('2');
  await expect(estimate).toHaveText('Example estimate: $140.00');
});

test('core content and navigation work when JavaScript is off', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('/');
  await page.getByText('Menu', { exact: true }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Rates' }).click();
  await expect(page).toHaveURL(/\/parking-rates\/$/);
  await expect(page.getByText('$2.50', { exact: true })).toBeVisible();
  await context.close();
});

test('missing pages return 404 and discovery endpoints exist', async ({ page, request }) => {
  expect((await page.goto('/missing-garage-page/'))?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  expect(await (await request.get('/sitemap.xml')).text()).toContain(site + '/parking-rates/');
  expect(await (await request.get('/robots.txt')).text()).toContain(site + '/sitemap.xml');
});

test('compiled Pages CSP permits the estimator and local assets', async ({ page }) => {
  const headers = await readFile('out/_headers', 'utf8');
  const policy = headers.match(/Content-Security-Policy: ([^\n]+)/)?.[1];
  expect(policy).toBeTruthy();
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.route('**/parking-rates/', async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': policy ?? '' } });
  });
  await page.goto('/parking-rates/');
  await expect(page.locator('output')).toHaveText('Example estimate: $2.50');
  expect(errors).toEqual([]);
});

test('copy address reports success or provides a fallback', async ({ page }) => {
  await page.goto('/location/');
  const copy = page.getByRole('button', { name: 'Copy address' });
  await expect(copy).toBeVisible();
  await copy.click();
  await expect(page.locator('.copy-status')).toHaveText(/Address copied|Select the address/);
});

test('garage gallery supports selection, enlarged photos and keyboard navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('link', { name: 'Explore the garage' }).click();
  const gallery = page.getByRole('region', { name: 'Explore the garage' });
  await expect(gallery.getByRole('heading', { name: 'Front of the garage' })).toBeVisible();
  const next = gallery.getByRole('button', { name: 'Next gallery item' });
  await next.click();
  await expect(gallery.getByRole('heading', { name: 'Street view' })).toBeVisible();
  await next.press('ArrowRight');
  await expect(gallery.getByRole('heading', { name: 'Upper deck' })).toBeVisible();
  await gallery.getByRole('button', { name: 'Inside the garage' }).click();
  const expand = gallery.getByRole('button', { name: 'Enlarge photo' });
  await expand.click();
  const dialog = page.getByRole('dialog', { name: 'Inside the garage' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Next photo' }).click();
  await expect(page.getByRole('dialog', { name: 'Front of the garage' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(expand).toBeFocused();
});

test('the silent garage walkthrough loads only when selected', async ({ page, request }) => {
  await page.goto('/location/');
  const gallery = page.getByRole('region', { name: 'Explore the garage' });
  await expect(gallery.locator('video')).toHaveCount(0);
  await gallery.getByRole('button', { name: 'Garage walkthrough' }).click();
  const player = gallery.locator('video');
  await expect(player).toBeVisible();
  await expect(player).toHaveAttribute('controls', '');
  await expect(player).toHaveAttribute('preload', 'none');
  expect(await player.evaluate((element: HTMLVideoElement) => element.autoplay)).toBe(false);
  await expect(player.locator('source[type="video/webm"]')).toHaveAttribute('src', '/walkthrough/garage-walkthrough.webm');
  const media = await request.get('/walkthrough/garage-walkthrough.mp4');
  expect(media.status()).toBe(200);
  expect(media.headers()['content-type']).toContain('video/mp4');
  expect((await media.body()).subarray(4, 8).toString()).toBe('ftyp');
  const webm = await request.get('/walkthrough/garage-walkthrough.webm');
  expect(webm.status()).toBe(200);
  expect(webm.headers()['content-type']).toContain('video/webm');
  await gallery.getByRole('button', { name: 'Front of the garage' }).click();
  await expect(gallery.locator('video')).toHaveCount(0);
});
