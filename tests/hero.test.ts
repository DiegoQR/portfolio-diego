import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('gives each decorative hero ring a distinct gyroscope rotation', async ({ page }) => {
  await page.goto('/');

  const ringAnimations = await page.locator('.hero-orbit-ring').evaluateAll((rings) => (
    rings.map((ring) => {
      const styles = getComputedStyle(ring);
      return { direction: styles.animationDirection, duration: styles.animationDuration, name: styles.animationName };
    })
  ));

  expect(ringAnimations).toEqual([
    { direction: 'normal', duration: '40s', name: 'hero-gyroscope-spin-x' },
    { direction: 'reverse', duration: '32s', name: 'hero-gyroscope-spin-y' },
    { direction: 'normal', duration: '24s', name: 'hero-gyroscope-spin-x' },
    { direction: 'reverse', duration: '18s', name: 'hero-gyroscope-spin-y' },
  ]);
  await expect(page.locator('.hero-orbit')).toHaveAttribute('aria-hidden', 'true');
});

test('changes the visible orientation of a ring as it animates', async ({ page }) => {
  await page.goto('/');
  const outerRing = page.locator('.hero-orbit-ring-outer');
  const startingTransform = await outerRing.evaluate((ring) => getComputedStyle(ring).transform);

  await expect.poll(
    () => outerRing.evaluate((ring) => getComputedStyle(ring).transform),
    { timeout: 2_000 },
  ).not.toBe(startingTransform);
});

test('keeps all decorative hero rings still when reduced motion is preferred', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const animationNames = await page.locator('.hero-orbit-ring').evaluateAll((rings) => (
    rings.map((ring) => getComputedStyle(ring).animationName)
  ));
  expect(animationNames).toEqual(['none', 'none', 'none', 'none']);
});

test('contact link addresses Diego with the exact requested email message', async ({ page }) => {
  await page.goto('/');
  const href = await page.getByRole('link', { name: 'Contact Me', exact: true }).getAttribute('href');
  const mailto = new URL(href ?? '');
  expect(mailto.protocol).toBe('mailto:');
  expect(mailto.pathname).toBe('diegoqr2000@gmail.com');
  expect(mailto.searchParams.get('body')).toBe('Hello Diego, we are interested in your curriculum and we would like to know if we can schedule a meeting with you.');
});

test('downloads the actual CV PDF from the production build', async ({ page }) => {
  await page.goto('/');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download My CV', exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('Diego-Quinones-CV.pdf');
  expect(await download.failure()).toBeNull();
  const downloadPath = await download.path();
  if (!downloadPath) throw new Error('The CV download did not produce a file.');
  const downloadedCv = await readFile(downloadPath);
  const originalCv = await readFile(new URL('../assets/CV/Diego Quinones - CV.pdf', import.meta.url));
  expect(downloadedCv.equals(originalCv)).toBe(true);
});
