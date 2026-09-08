import { test, expect } from '@playwright/test';

test('register -> login -> create vehicle flow', async ({ page, baseURL }) => {
  const rnd = Math.floor(Math.random() * 100000);
  const name = `TestUser${rnd}`;
  const email = `test${rnd}@example.com`;
  const password = 'pass1234';

  await page.goto('/register');
  await page.fill('input[placeholder="Name"]', name);
  await page.fill('input[placeholder="Contact Number"]', '0123456789');
  await page.fill('input[placeholder="Email"]', email);
  await page.fill('input[placeholder="Password"]', password);
  await page.selectOption('select', 'individual');
  await page.click('button:has-text("Create Account")');

  // Wait for navigation or presence of Logout button
  await page.waitForSelector('button:has-text("Logout")', { timeout: 5000 });
  expect(await page.isVisible('button:has-text("Logout")')).toBeTruthy();

  // Navigate to vehicles and create a vehicle
  await page.click('a:has-text("Vehicles")');
  await page.waitForSelector('input[placeholder="Vehicle Name"]');
  await page.fill('input[placeholder="Vehicle Name"]', 'MyCar');
  await page.fill('input[placeholder="Registration Number"]', 'ABC123');
  await page.fill('input[placeholder="Manufacturer"]', 'TestMotors');
  await page.fill('input[placeholder="Model Year"]', '2020');
  await page.selectOption('select', 'Petrol');
  await page.fill('input[placeholder="Km/L"]', '12');
  await page.fill('input[placeholder="Tank Capacity (L)"]', '50');
  await page.click('button:has-text("Add")');

  // Ensure vehicle appears in list
  await page.waitForSelector('text=MyCar');
  expect(await page.isVisible('text=MyCar')).toBeTruthy();
});
