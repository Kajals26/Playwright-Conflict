
test('verify login', async ({ page }) => {
await page.goto('/login');
await page.fill('#email', 'user@test.com');
await page.fill('#password', 'password123');
await page.click('#login-btn');
});