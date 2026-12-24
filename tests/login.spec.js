
test('verify login with valid credentials', async ({ page }) => {
await page.goto('/login');
await page.fill('#email', 'validuser@company.com');
await page.fill('#password', 'SecurePass@123');
await page.click('button[type="submit"]');
await expect(page).toHaveURL('/dashboard');
});