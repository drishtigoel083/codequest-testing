import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://code-quest-teal.vercel.app/');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'you@example.com' }).click();
  await page.getByRole('textbox', { name: 'you@example.com' }).fill('sampleacc@gmail.com');
  await page.getByRole('textbox', { name: '••••••••' }).click();
  await page.getByRole('textbox', { name: '••••••••' }).fill('sample');
  await page.getByRole('button', { name: 'Sign In' }).click();
  
  await expect(page).toHaveURL('https://code-quest-teal.vercel.app/problems');
});

test('wrong password does not log in', async ({ page }) => {
  await page.goto('https://code-quest-teal.vercel.app/');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'you@example.com' }).fill('sampleacc@gmail.com');
  await page.getByRole('textbox', { name: '••••••••' }).fill('12334');
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page.getByText('Invalid credentials')).toBeVisible();
});
