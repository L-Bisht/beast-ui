import { test, expect } from '@playwright/test';

test.describe('Interactive Demo — /components/alert', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components/alert');
  });

  test('renders the Alert component inside the Demo wrapper', async ({ page }) => {
    // The live preview area should contain at least one beast-alert element
    const alert = page.locator('.beast-alert').first();
    await expect(alert).toBeVisible();
  });

  test('hides source code by default', async ({ page }) => {
    // The code block should NOT be visible before toggling
    const codeBlock = page.locator('.code-demo-source');
    await expect(codeBlock).not.toBeVisible();
  });

  test('"Show Code" button toggles the code block visibility', async ({ page }) => {
    const showCodeButton = page.getByRole('button', { name: /show code/i });
    await expect(showCodeButton).toBeVisible();

    // Click to reveal code
    await showCodeButton.click();
    const codeBlock = page.locator('.code-demo-source');
    await expect(codeBlock).toBeVisible();

    // Button label should now say "Hide Code"
    await expect(page.getByRole('button', { name: /hide code/i })).toBeVisible();
  });

  test('"Hide Code" button collapses the code block', async ({ page }) => {
    // Open then close
    await page.getByRole('button', { name: /show code/i }).click();
    await page.getByRole('button', { name: /hide code/i }).click();

    const codeBlock = page.locator('.code-demo-source');
    await expect(codeBlock).not.toBeVisible();
  });

  test('code block contains syntax-highlighted tokens after toggle', async ({ page }) => {
    await page.getByRole('button', { name: /show code/i }).click();

    // prism-react-renderer renders token spans
    const tokens = page.locator('.code-demo-source span');
    await expect(tokens.first()).toBeVisible();
    const count = await tokens.count();
    expect(count).toBeGreaterThan(0);
  });
});
