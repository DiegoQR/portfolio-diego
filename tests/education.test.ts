import { expect, test } from '@playwright/test';

test('opens an accessible education document carousel and wraps image navigation', async ({ page }) => {
  await page.goto('/');

  const degreeTitle = 'Professional Degree in Software Systems Engineering';
  const openButton = page.getByRole('button', { name: `Docs for ${degreeTitle}` });
  await expect(openButton).toHaveText('Docs');
  await expect(openButton.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  await expect(openButton.locator('svg')).toHaveAttribute('width', '1.25em');
  await openButton.click();

  const dialog = page.getByRole('dialog', { name: degreeTitle });
  await expect(dialog).toBeVisible();
  const image = dialog.getByRole('img', { name: `Document 1 for ${degreeTitle}` });
  await expect(image).toHaveAttribute(
    'src',
    'https://res.cloudinary.com/dho0rif9d/image/upload/v1742658625/web-portfolio/education-documents/Titulo-provision_nacional_ystwhm.jpg',
  );
  await expect(dialog.getByText('1 / 2', { exact: true })).toBeVisible();

  await dialog.getByRole('button', { name: 'Previous image' }).click();
  await expect(dialog.getByRole('img')).toHaveAttribute(
    'src',
    'https://res.cloudinary.com/dho0rif9d/image/upload/v1742658404/web-portfolio/education-documents/Licenciatura_UCB_Diego_page-0001_yxfbse.jpg',
  );
  await expect(dialog.getByText('2 / 2', { exact: true })).toBeVisible();

  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByRole('img')).toHaveAttribute(
    'src',
    'https://res.cloudinary.com/dho0rif9d/image/upload/v1742658625/web-portfolio/education-documents/Titulo-provision_nacional_ystwhm.jpg',
  );
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(openButton).toBeFocused();
});

test('shows a single education document without carousel navigation controls', async ({ page }) => {
  await page.goto('/');

  const courseTitle = 'Certificate Program in Full Stack Web Development';
  await page.getByRole('button', { name: `Docs for ${courseTitle}` }).click();

  const dialog = page.getByRole('dialog', { name: courseTitle });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('img', { name: `Document 1 for ${courseTitle}` })).toHaveAttribute(
    'src',
    'https://res.cloudinary.com/dho0rif9d/image/upload/v1795719711/Univalle_-_Full_Stack_Development_Certificado_z7agzb.jpg',
  );
  await expect(dialog.getByText('1 / 1', { exact: true })).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Previous image' })).toHaveCount(0);
  await expect(dialog.getByRole('button', { name: 'Next image' })).toHaveCount(0);

  await dialog.getByRole('button', { name: 'Close documents' }).click();
  await expect(dialog).not.toBeVisible();
});
