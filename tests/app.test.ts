import { expect, test } from '@playwright/test';
import projects from '../assets/info/projects.json' with { type: 'json' };

test('renders the portfolio and its supplied project entries without runtime errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  await expect(page).toHaveTitle('Diego Quiñones | Software Developer');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Diego Quiñones');
  for (const name of ['About Me', 'Experience', 'Projects', 'Education & Courses']) {
    await expect(page.getByRole('heading', { level: 2, name, exact: true })).toBeVisible();
  }
  await expect(page.getByRole('heading', { name: 'CodeRoad', exact: true })).toBeVisible();
  await expect(page.getByText('Spanish', { exact: true })).toBeVisible();
  await expect(page.getByText('Native', { exact: true })).toBeVisible();
  await expect(page.getByText('English', { exact: true })).toBeVisible();
  await expect(page.getByText('Fluent', { exact: true })).toBeVisible();
  await expect(page.locator('#projects article.project-card')).toHaveCount(6);
  await expect(page.locator('#education summary')).toHaveCount(0);
  const linksKeepExpectedTabBehavior = await page.locator('a').evaluateAll((elements) => (
    elements as HTMLAnchorElement[]
  ).every((anchor) => {
    if (anchor.getAttribute('href')?.startsWith('#')) return !anchor.hasAttribute('target');
    return anchor.target === '_blank'
      && anchor.relList.contains('noopener')
      && anchor.relList.contains('noreferrer');
  }));
  expect(linksKeepExpectedTabBehavior).toBe(true);
  expect(errors).toEqual([]);
});

test('serves the portfolio icon as a PNG favicon', async ({ page }) => {
  await page.goto('/');

  const favicon = page.locator('link[rel="icon"]');
  await expect(favicon).toHaveAttribute('type', 'image/png');
  const faviconUrl = await favicon.getAttribute('href');
  expect(faviconUrl).toBeTruthy();

  const iconResponse = await page.request.get(new URL(faviconUrl!, page.url()).toString());
  expect(iconResponse.ok()).toBe(true);
  expect([...(await iconResponse.body()).subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
});

test('shows technology icons and distinct tags for tech stack and soft skills', async ({ page }) => {
  await page.goto('/');

  const technologyTags = page.getByRole('heading', { name: 'My Tech Stack' }).locator('..').locator('.skill-tag');
  await expect(technologyTags).toHaveCount(10);
  await expect(technologyTags.locator('svg[aria-hidden="true"]')).toHaveCount(10);
  await expect(technologyTags.first()).toHaveClass(/skill-tag--technology/);

  const softSkillTags = page.getByRole('heading', { name: 'My Soft Skills' }).locator('..').locator('.skill-tag');
  await expect(softSkillTags).toHaveCount(7);
  await expect(softSkillTags.locator('svg')).toHaveCount(0);
  await expect(softSkillTags.first()).toHaveClass(/skill-tag--soft-skill/);
});

test('publishes social metadata and serves the 1200×630 preview image', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://diegoqr-portfolio.dev/');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://diegoqr-portfolio.dev/');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Diego Quiñones | Software Developer');
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  const openGraphImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  const twitterImage = await page.locator('meta[name="twitter:image"]').getAttribute('content');
  expect(openGraphImage).toBe('https://diegoqr-portfolio.dev/og-image.png');
  expect(twitterImage).toBe(openGraphImage);

  const imageResponse = await page.request.get(new URL('/og-image.png', page.url()).toString());
  expect(imageResponse.ok()).toBe(true);
  const imageBytes = await imageResponse.body();
  expect([...imageBytes.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
  expect(imageBytes.readUInt32BE(16)).toBe(1200);
  expect(imageBytes.readUInt32BE(20)).toBe(630);
});

test('fits narrow and wide layouts without horizontal overflow', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(hasOverflow, `Horizontal overflow at ${width}px`).toBe(false);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('skips to main content in the same tab and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Skip to content' });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  const main = page.getByRole('main');
  await expect(main).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(main.getByRole('link').first()).toBeFocused();
  expect(page.context().pages()).toHaveLength(1);
  const scrollBehavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  expect(scrollBehavior).toBe('auto');
});

test.describe('prerendered homepage', () => {
  test.use({ javaScriptEnabled: false });

  test('serves visible portfolio content and project links without JavaScript', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Diego Quiñones');
    await expect(page.locator('#projects')).toHaveCSS('opacity', '1');
    for (const project of projects.filter((entry) => !entry.isPlaceholder)) {
      const card = page.getByRole('article', { name: project.title, exact: true });
      await expect(card.getByRole('heading')).toHaveText(project.title);
      await expect(card.getByText(project.description, { exact: true })).toBeVisible();
      if (project.liveUrl) await expect(card.getByRole('link', { name: /live site/i })).toHaveAttribute('href', project.liveUrl);
      if (project.repositoryUrl) await expect(card.getByRole('link', { name: /repository/i })).toHaveAttribute('href', project.repositoryUrl);
    }
  });
});
