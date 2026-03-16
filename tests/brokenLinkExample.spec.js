import { test } from '@playwright/test';

test('Check broken links', async ({ page, request }) => {

  await page.goto('https://example.com');

  const links = await page.locator('a').all();

  for (const link of links) {

    const url = await link.getAttribute('href');

    if (url) {

      const response = await request.get(url);

      const status = response.status();

      if (status >= 400) {
        console.log(`Broken link: ${url} - Status: ${status}`);
      }

    }
  }

});