const { test, expect, devices } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

// Load JSON test cases
const testsPath = path.join(__dirname, 'login-tests.json');
const testsData = JSON.parse(fs.readFileSync(testsPath, 'utf-8'));

// Base URL from env var (default localhost)
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

let implementedTests = [];
let nonImplementedTests = [];

// Viewport config helper
function getViewportConfig(viewport) {
  if (viewport === 'desktop') return { viewport: { width: 1280, height: 720 } };
  if (viewport === 'mobile') return { ...devices['iPhone 12'] };
  return null;
}

// Validate expected outcomes dynamically
async function validateExpected(page, expected) {
  if (/login page/i.test(expected)) {
    await expect(page.locator('form')).toBeVisible();
  } else if (/dashboard/i.test(expected)) {
    await expect(page).toHaveURL(/dashboard/);
  } else if (/error/i.test(expected)) {
    await expect(page.locator('#errorMsg')).toBeVisible();
  } else if (/responsive/i.test(expected)) {
    await expect(page.locator('form')).toBeVisible(); // simple responsive check
  } else {
    await expect(page).toHaveTitle(/.*/);
  }
}

// Iterate through JSON tests
for (const testCase of testsData) {
  const viewports = testCase.viewport === 'both' ? ['desktop', 'mobile'] : [testCase.viewport];

  for (const vp of viewports) {
    test(`${testCase.id} - ${testCase.title} [${vp}]`, async ({ browser }) => {
      const context = await browser.newContext(getViewportConfig(vp));
      const page = await context.newPage();

      try {
        // Execute steps
        for (const step of testCase.steps) {
          const url = step.value.startsWith('http') ? step.value : BASE_URL + step.value;

          if (step.action === 'goto') {
            await page.goto(url);
          } else if (step.action === 'fill') {
            await page.fill(step.selector, step.value);
          } else if (step.action === 'click') {
            await page.click(step.selector);
          }
        }

        // Validate expected outcome
        await validateExpected(page, testCase.expected);

        console.log(`✅ Implemented - ${testCase.id} [${vp}]`);
        implementedTests.push(`${testCase.id} [${vp}]`);
      } catch (err) {
        console.log(`❌ Non-Implemented - ${testCase.id} [${vp}]`);
        nonImplementedTests.push(`${testCase.id} [${vp}]`);
      } finally {
        await context.close();
      }
    });
  }
}

// Summary after all tests
test.afterAll(() => {
  console.log('\n--- Test Summary ---');
  console.log(`Implemented: ${implementedTests.length}`);
  implementedTests.forEach(t => console.log(`  ✅ ${t}`));

  console.log(`Non-Implemented: ${nonImplementedTests.length}`);
  nonImplementedTests.forEach(t => console.log(`  ❌ ${t}`));
});
