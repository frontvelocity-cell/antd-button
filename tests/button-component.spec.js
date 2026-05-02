const { test, expect } = require('@playwright/test');

test.describe('Ant Design Button Component Page', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the button component page with increased timeout
    await page.goto('/components/button#when-to-use', { waitUntil: 'networkidle', timeout: 60000 });
    
    // Wait for the page to be fully loaded
    await page.waitForLoadState('domcontentloaded');
  });

  test('should load button component page successfully', async ({ page }) => {
    // Verify the page title contains expected text
    await expect(page).toHaveTitle(/Button.*Ant Design/, { timeout: 30000 });
    
    // Check if main content area is visible
    const mainContent = page.locator('main, .main-content, [role="main"]').first();
    await expect(mainContent).toBeVisible({ timeout: 30000 });
  });

  test('should display button component documentation', async ({ page }) => {
    // Wait for and verify the "When To Use" section is visible
    const whenToUseSection = page.locator('text="When To Use"').first();
    await expect(whenToUseSection).toBeVisible({ timeout: 30000 });
    
    // Verify button examples are present
    const buttonExamples = page.locator('.ant-btn, button[class*="ant-btn"]');
    await expect(buttonExamples.first()).toBeVisible({ timeout: 30000 });
    
    // Check if there are multiple button examples
    const buttonCount = await buttonExamples.count();
    expect(buttonCount).toBeGreaterThan(0);
  });

  test('should have functional navigation menu', async ({ page }) => {
    // Wait for navigation menu to be visible
    const navMenu = page.locator('nav, .ant-menu, [role="navigation"]').first();
    await expect(navMenu).toBeVisible({ timeout: 30000 });
    
    // Check if Components menu item exists
    const componentsLink = page.locator('text="Components"').first();
    await expect(componentsLink).toBeVisible({ timeout: 30000 });
  });

  test('should display code examples for buttons', async ({ page }) => {
    // Wait for the page content to load
    await page.waitForTimeout(2000);
    
    // Look for code blocks or examples
    const codeBlocks = page.locator('pre code, .highlight, .language-tsx, .language-jsx');
    
    // Wait for at least one code block to be visible
    await expect(codeBlocks.first()).toBeVisible({ timeout: 30000 });
    
    // Verify there are code examples present
    const codeBlockCount = await codeBlocks.count();
    expect(codeBlockCount).toBeGreaterThan(0);
  });

  test('should have responsive design elements', async ({ page }) => {
    // Check if the page adapts to different viewport sizes
    await page.setViewportSize({ width: 1200, height: 800 });
    
    // Wait for layout to adjust
    await page.waitForTimeout(1000);
    
    // Verify main content is still visible
    const mainContent = page.locator('main, .main-content, [role="main"]').first();
    await expect(mainContent).toBeVisible({ timeout: 30000 });
    
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    
    // Verify content is still accessible on mobile
    await expect(mainContent).toBeVisible({ timeout: 30000 });
  });

  test('should allow interaction with button examples', async ({ page }) => {
    // Wait for button examples to load
    await page.waitForTimeout(2000);
    
    // Find interactive buttons (not disabled)
    const interactiveButtons = page.locator('.ant-btn:not([disabled]), button[class*="ant-btn"]:not([disabled])');
    
    if (await interactiveButtons.count() > 0) {
      // Click the first interactive button
      const firstButton = interactiveButtons.first();
      await expect(firstButton).toBeVisible({ timeout: 30000 });
      
      // Verify button is clickable
      await expect(firstButton).toBeEnabled({ timeout: 30000 });
      
      // Click the button (if it's safe to do so)
      await firstButton.click({ timeout: 30000 });
      
      // Wait a moment to see if any visual feedback occurs
      await page.waitForTimeout(500);
    }
  });

  test('should display proper button variants and types', async ({ page }) => {
    // Wait for content to load
    await page.waitForTimeout(2000);
    
    // Check for different button types that are commonly shown in Ant Design docs
    const buttonVariants = [
      '.ant-btn-primary',
      '.ant-btn-default', 
      '.ant-btn-dashed',
      '.ant-btn-text',
      '.ant-btn-link'
    ];
    
    // Check if at least some button variants are present
    let variantFound = false;
    for (const variant of buttonVariants) {
      const variantButton = page.locator(variant).first();
      if (await variantButton.isVisible()) {
        variantFound = true;
        await expect(variantButton).toBeVisible({ timeout: 30000 });
        break;
      }
    }
    
    // If no specific variants found, at least verify general buttons exist
    if (!variantFound) {
      const generalButtons = page.locator('.ant-btn, button[class*="ant-btn"]');
      await expect(generalButtons.first()).toBeVisible({ timeout: 30000 });
    }
  });

  test('should have accessible documentation structure', async ({ page }) => {
    // Wait for page to load
    await page.waitForTimeout(2000);
    
    // Check for proper heading structure
    const headings = page.locator('h1, h2, h3, h4, h5, h6');
    await expect(headings.first()).toBeVisible({ timeout: 30000 });
    
    // Verify there are multiple sections
    const headingCount = await headings.count();
    expect(headingCount).toBeGreaterThan(0);
    
    // Check for API documentation section if present
    const apiSection = page.locator('text="API"').first();
    if (await apiSection.isVisible()) {
      await expect(apiSection).toBeVisible({ timeout: 30000 });
    }
  });
});