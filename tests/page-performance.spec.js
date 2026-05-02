const { test, expect } = require('@playwright/test');

test.describe('Ant Design Page Performance and Loading', () => {
  test('should load page within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    
    // Navigate to the page with timeout
    await page.goto('/components/button#when-to-use', { 
      waitUntil: 'networkidle', 
      timeout: 60000 
    });
    
    const loadTime = Date.now() - startTime;
    
    // Verify page loads within 10 seconds (adjust as needed)
    expect(loadTime).toBeLessThan(10000);
    
    // Verify page title is loaded
    await expect(page).toHaveTitle(/.*/, { timeout: 30000 });
  });

  test('should have no console errors on page load', async ({ page }) => {
    const errors = [];
    
    // Listen for console errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    // Navigate to the page
    await page.goto('/components/button#when-to-use', { 
      waitUntil: 'networkidle', 
      timeout: 60000 
    });
    
    // Wait for page to fully load
    await page.waitForTimeout(3000);
    
    // Check that there are no critical errors
    const criticalErrors = errors.filter(error => 
      !error.includes('favicon') && 
      !error.includes('analytics') &&
      !error.includes('tracking')
    );
    
    expect(criticalErrors.length).toBe(0);
  });

  test('should load all critical resources', async ({ page }) => {
    const failedRequests = [];
    
    // Listen for failed requests
    page.on('requestfailed', request => {
      const url = request.url();
      // Filter out non-critical resources
      if (!url.includes('analytics') && 
          !url.includes('tracking') && 
          !url.includes('ads') &&
          !url.includes('favicon.ico')) {
        failedRequests.push(url);
      }
    });
    
    // Navigate to the page
    await page.goto('/components/button#when-to-use', { 
      waitUntil: 'networkidle', 
      timeout: 60000 
    });
    
    // Wait for resources to load
    await page.waitForTimeout(3000);
    
    // Verify no critical resources failed to load
    expect(failedRequests.length).toBe(0);
  });

  test('should have responsive layout at different screen sizes', async ({ page }) => {
    // Test desktop layout
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/components/button#when-to-use', { timeout: 60000 });
    await page.waitForTimeout(2000);
    
    // Verify main content is visible
    const mainContent = page.locator('main, .main-content, [role="main"]').first();
    await expect(mainContent).toBeVisible({ timeout: 30000 });
    
    // Test tablet layout
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(1000);
    await expect(mainContent).toBeVisible({ timeout: 30000 });
    
    // Test mobile layout
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    await expect(mainContent).toBeVisible({ timeout: 30000 });
  });

  test('should load CSS and JavaScript resources', async ({ page }) => {
    const loadedResources = {
      css: false,
      js: false
    };
    
    // Listen for response events
    page.on('response', response => {
      const url = response.url();
      const contentType = response.headers()['content-type'] || '';
      
      if (contentType.includes('text/css') || url.includes('.css')) {
        loadedResources.css = true;
      }
      
      if (contentType.includes('javascript') || url.includes('.js')) {
        loadedResources.js = true;
      }
    });
    
    // Navigate to the page
    await page.goto('/components/button#when-to-use', { 
      waitUntil: 'networkidle', 
      timeout: 60000 
    });
    
    // Wait for resources to load
    await page.waitForTimeout(3000);
    
    // Verify CSS and JS resources were loaded
    expect(loadedResources.css).toBe(true);
    expect(loadedResources.js).toBe(true);
  });

  test('should have proper meta tags and SEO elements', async ({ page }) => {
    await page.goto('/components/button#when-to-use', { timeout: 60000 });
    
    // Check for title tag
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
    
    // Check for meta description
    const metaDescription = page.locator('meta[name="description"]');
    if (await metaDescription.count() > 0) {
      const description = await metaDescription.getAttribute('content');
      expect(description).toBeTruthy();
    }
    
    // Check for viewport meta tag
    const viewportMeta = page.locator('meta[name="viewport"]');
    await expect(viewportMeta).toHaveCount(1);
    
    const viewportContent = await viewportMeta.getAttribute('content');
    expect(viewportContent).toContain('width=device-width');
  });

  test('should handle page reload gracefully', async ({ page }) => {
    // Initial page load
    await page.goto('/components/button#when-to-use', { timeout: 60000 });
    await page.waitForTimeout(2000);
    
    // Verify content is loaded
    const mainContent = page.locator('main, .main-content, [role="main"]').first();
    await expect(mainContent).toBeVisible({ timeout: 30000 });
    
    // Reload the page
    await page.reload({ waitUntil: 'networkidle', timeout: 60000 });
    
    // Verify content is still visible after reload
    await expect(mainContent).toBeVisible({ timeout: 30000 });
    
    // Verify URL is maintained
    expect(page.url()).toContain('/components/button');
  });

  test('should maintain functionality after browser back/forward', async ({ page }) => {
    // Navigate to button page
    await page.goto('/components/button#when-to-use', { timeout: 60000 });
    await page.waitForTimeout(2000);
    
    // Navigate to home page
    await page.goto('/', { timeout: 60000 });
    await page.waitForTimeout(1000);
    
    // Go back to button page
    await page.goBack({ waitUntil: 'networkidle', timeout: 60000 });
    
    // Verify we're back on the button page
    expect(page.url()).toContain('/components/button');
    
    // Verify content is still functional
    const mainContent = page.locator('main, .main-content, [role="main"]').first();
    await expect(mainContent).toBeVisible({ timeout: 30000 });
    
    // Go forward
    await page.goForward({ waitUntil: 'networkidle', timeout: 60000 });
    
    // Verify we're on home page
    expect(page.url()).not.toContain('/components/button');
  });

  test('should load page content progressively', async ({ page }) => {
    // Start timing
    const startTime = Date.now();
    
    // Navigate to page
    await page.goto('/components/button#when-to-use', { timeout: 60000 });
    
    // Check that basic structure loads quickly
    const header = page.locator('header, .ant-layout-header').first();
    await expect(header).toBeVisible({ timeout: 10000 });
    
    const headerLoadTime = Date.now() - startTime;
    expect(headerLoadTime).toBeLessThan(5000); // Header should load within 5 seconds
    
    // Wait for main content
    const mainContent = page.locator('main, .main-content, [role="main"]').first();
    await expect(mainContent).toBeVisible({ timeout: 30000 });
    
    // Wait for interactive elements
    await page.waitForTimeout(2000);
    
    // Verify buttons are interactive
    const buttons = page.locator('.ant-btn, button[class*="ant-btn"]');
    if (await buttons.count() > 0) {
      await expect(buttons.first()).toBeVisible({ timeout: 30000 });
    }
  });
});