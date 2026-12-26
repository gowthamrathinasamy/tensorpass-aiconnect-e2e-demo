const { test, expect } = require('@playwright/test');

test.describe('TensorPass AI Connect Widget E2E', () => {
  test('1. mounts custom element and registers inline tool contract', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');

    const chat = page.locator('aiconnect-chat');
    await expect(chat).toBeAttached();

    const tools = await chat.evaluate(async (el) => await el.tools.listTools());
    expect(tools).toHaveLength(1);
    expect(tools[0].name).toBe('find_item');

    const result = await chat.evaluate(
      async (el) => await el.tools.callTool('find_item', { query: 'keyboard' })
    );
    expect(JSON.parse(result)[0].price).toBe(85);

    expect(errors).toEqual([]);
  });

  test('2. handles tagged tool query arguments cleanly', async ({ page }) => {
    await page.goto('/');
    const chat = page.locator('aiconnect-chat');

    // Verifies sanitization when model wraps tool arguments in <query#id> tags
    const result = await chat.evaluate(
      async (el) => await el.tools.callTool('find_item', { query: '<mechanical keyboard#60150683>' })
    );
    expect(JSON.parse(result)[0].name).toBe('Mechanical Keyboard');
  });

  test('3. opens and closes chat popup via launcher and header controls', async ({ page }) => {
    await page.goto('/');

    const chat = page.locator('aiconnect-chat');
    const launcher = page.locator('aiconnect-chat .aic-fab');

    await expect(launcher).toBeVisible();
    await launcher.click();

    await expect(chat).toHaveAttribute('open', '');
    await expect(page.locator('aiconnect-chat .aic-field-input')).toBeVisible();

    // Close via header close button
    await page.locator('aiconnect-chat header .aic-round').last().click();
    await expect(chat).not.toHaveAttribute('open');
  });

  test('4. renders fallback / free-tier state cleanly without wallet extension', async ({ page }) => {
    await page.goto('/');
    await page.locator('aiconnect-chat .aic-fab').click();

    const emptyIntro = page.locator('aiconnect-chat .aic-intro');
    await expect(emptyIntro).toBeVisible();
  });
});
