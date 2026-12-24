
test('verify successful login', async ({ page }) => {
await page.goto('/login');
await page.fill('[data-testid="email"]', 'testuser@example.com');
await page.fill('[data-testid="password"]', 'Test@1234');
await page.click('[data-testid="login-button"]');
await expect(page.locator('.welcome')).toBeVisible();
});