import { expect, test } from '@playwright/test';

test('reveals each section on scroll and keeps it revealed', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 600 });
  await page.goto('/');

  const educationSection = page.locator('#education');
  await expect(educationSection).not.toHaveClass(/is-revealed/);

  await educationSection.scrollIntoViewIfNeeded();
  await expect(educationSection).toHaveClass(/is-revealed/);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(educationSection).toHaveClass(/is-revealed/);
});

test('keeps content immediately visible when reduced motion is preferred', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const educationSection = page.locator('#education');
  await expect(educationSection).toBeVisible();

  const sectionStyles = await educationSection.evaluate((element) => ({
    animationName: getComputedStyle(element).animationName,
    opacity: getComputedStyle(element).opacity,
    transform: getComputedStyle(element).transform,
  }));
  expect(sectionStyles).toEqual({ animationName: 'none', opacity: '1', transform: 'none' });

  const heroAnimation = await page.locator('.hero-name').evaluate((element) => getComputedStyle(element).animationName);
  expect(heroAnimation).toBe('none');
});
