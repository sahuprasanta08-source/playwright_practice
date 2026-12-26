import {test, expect} from '@playwright/test';

test('login exception', async ({ page }) => {
    try {
  await page.goto('https://www.saucedemo.com');

   await page.fill('#user-name', 'problem_user');
   await page.fill('#password', 'wrong_sauce');

   await page.click('#login-button');

  await expect(page).toHaveTitle(/Swag Labs/);
    } catch (error) {
        console.error('Error occurred while navigating to the page:', error);

        await page.screenshot({ path: 'error_screenshot.png' });
      }

  await page.close();    
    });