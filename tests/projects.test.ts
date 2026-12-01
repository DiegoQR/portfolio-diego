import { expect, test } from '@playwright/test';

test('renders project cards with images, technology icons, and available actions', async ({ page }) => {
  await page.route('https://res.cloudinary.com/**', (route) => route.fulfill({
    status: 200,
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"></svg>',
  }));
  await page.goto('/');

  const projectCards = page.locator('#projects article.project-card');
  await expect(projectCards).toHaveCount(6);

  const firstCard = projectCards.nth(0);
  await expect(firstCard.getByRole('heading', { name: 'Niños con Valor (NCV)' })).toBeVisible();
  await expect(firstCard.getByRole('img', { name: 'Niños con Valor (NCV) project preview' })).toHaveAttribute(
    'src',
    'https://res.cloudinary.com/dho0rif9d/image/upload/v1741906694/web-portfolio/projects-screenshots/imagen_2025-03-13_185810809_p2v0cx.png',
  );
  await expect(firstCard.locator('.skill-tag--technology')).toHaveCount(7);
  await expect(firstCard.locator('.skill-tag--technology svg[aria-hidden="true"]')).toHaveCount(7);
  await expect(firstCard.getByRole('link', { name: 'View GitHub repository for Niños con Valor (NCV)' }))
    .toHaveAttribute('href', 'https://github.com/UCB-TallerDeDesarrollo/NCV.git');
  await expect(firstCard.getByRole('link', { name: 'View live site for Niños con Valor (NCV)' })).toHaveCount(0);

  const twoActionCard = projectCards.nth(1);
  await expect(twoActionCard.getByRole('link', { name: 'View live site for IP Address Tracker' }))
    .toHaveAttribute('href', 'https://ip-address-tracket.netlify.app');
  await expect(twoActionCard.getByRole('link', { name: 'View GitHub repository for IP Address Tracker' }))
    .toHaveAttribute('href', 'https://github.com/DiegoQR/ip-address-tracker.git');
  await expect(twoActionCard.getByRole('link', { name: 'View live site for IP Address Tracker' }).locator('svg[aria-hidden="true"]'))
    .toHaveCount(1);
});

test('shows only available actions and keeps each project image non-interactive', async ({ page }) => {
  await page.goto('/');

  const projectCards = page.locator('#projects article.project-card');
  await expect(projectCards).toHaveCount(6);
  const lastCard = projectCards.nth(5);
  await expect(lastCard.getByRole('heading', { name: 'TRUEXTEND Main Page' })).toBeVisible();
  await expect(lastCard.getByRole('link', { name: 'View live site for TRUEXTEND Main Page' }))
    .toHaveAttribute('href', 'https://truextend.com');
  await expect(lastCard.getByRole('link', { name: 'View GitHub repository for TRUEXTEND Main Page' })).toHaveCount(0);
  await expect(lastCard.locator('a')).toHaveCount(1);

  for (const card of await projectCards.all()) {
    await expect(card.locator('.project-card-media a')).toHaveCount(0);
  }
});

test('shows an accessible fallback when a project image cannot load', async ({ page }) => {
  await page.route('https://res.cloudinary.com/**', (route) => route.abort());
  await page.goto('/');

  await page.locator('#projects article').first().scrollIntoViewIfNeeded();
  await expect(page.getByRole('img', { name: 'Niños con Valor (NCV) project preview unavailable' })).toBeVisible();
});
