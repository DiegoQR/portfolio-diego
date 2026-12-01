import { expect, test } from '@playwright/test';

test('links to the supplied social profiles and email', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  const linkedInLink = footer.getByRole('link', { name: 'LinkedIn', exact: true });
  await expect(linkedInLink).toHaveAttribute('href', 'https://www.linkedin.com/in/diego-alejandro-quinones-rudon/');
  await expect(linkedInLink.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  await expect(linkedInLink.locator('svg')).toHaveAttribute('width', '1.25em');
  const gitHubLink = footer.getByRole('link', { name: 'GitHub', exact: true });
  await expect(gitHubLink).toHaveAttribute('href', 'https://github.com/DiegoQR');
  await expect(gitHubLink.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  await expect(gitHubLink.locator('svg')).toHaveAttribute('width', '1.25em');
  await expect(footer.getByRole('link', { name: 'diegoqr2000@gmail.com', exact: true })).toHaveAttribute('href', 'mailto:diegoqr2000@gmail.com');
});
