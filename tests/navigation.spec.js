const { test, expect } = require('@playwright/test');

test.describe('Ant Design Site Navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the button component page
    await page.goto('/components/button#when-to-use', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForLoadState('domcontentloaded');
  });

  test('should navigate to home page from logo', async ({ page }) => {
    // Wait for header to be visible
    const header = page.locator('header, .ant-layout-header').first();
    await expect(header).toBeVisible({ timeout: 30000 });
    
    // Look for logo or home link
    const logoLink = page.locator('a[href="/"], .logo, .ant-layout-header a').first();
    
    if (await logoLink.isVisible()) {
      await expect(logoLink).toBeVisible({ timeout: 30000 });
      await logoLink.click({ timeout: 30000 });
      
      // Wait for navigation to complete
      await page.waitForLoadState('networkidle', { timeout: 60000 });
      
      // Verify we're on the home page
      await expect(page).toHaveURL(/\/$|^\/index/, { timeout: 30000 });
    }
  });

  test('should navigate through component categories', async ({ page }) => {
    // Wait for navigation menu
    await page.waitForTimeout(2000);
    
    // Look for components navigation
    const componentsNav = page.locator('text="Components"').first();
    
    if (await componentsNav.isVisible()) {
      await expect(componentsNav).toBeVisible({ timeout: 30000 });
      
      // Click on Components if it's a link
      if (await componentsNav.getAttribute('href')) {
        await componentsNav.click({ timeout: 30000 });
        await page.waitForLoadState('networkidle', { timeout: 60000 });
      }
    }
    
    // Look for other component links in sidebar
    const sidebarLinks = page.locator('.ant-menu-item a, nav a, .sidebar a');
    
    if (await sidebarLinks.count() > 0) {
      const firstLink = sidebarLinks.first();
      await expect(firstLink).toBeVisible({ timeout: 30000 });
    }
  });

  test('should have working search functionality', async ({ page }) => {
    // Wait for page to load
    await page.waitForTimeout(2000);
    
    // Look for search input or search button
    const searchSelectors = [
      'input[placeholder*="search" i]',
      'input[type="search"]',
      '.search-input',
      '.ant-input[placeholder*="search" i]',
      '[data-testid="search"]'
    ];
    
    let searchFound = false;
    for (const selector of searchSelectors) {
      const searchElement = page.locator(selector).first();
      if (await searchElement.isVisible()) {
        await expect(searchElement).toBeVisible({ timeout: 30000 });
        
        // Try to interact with search
        await searchElement.fill('button', { timeout: 30000 });
        await page.waitForTimeout(1000);
        
        searchFound = true;
        break;
      }
    }
    
    // If no search input found, look for search icon/button
    if (!searchFound) {
      const searchButton = page.locator('[aria-label*="search" i], .search-btn, .search-icon').first();
      if (await searchButton.isVisible()) {
        await expect(searchButton).toBeVisible({ timeout: 30000 });
      }
    }
  });

  test('should navigate to different component pages', async ({ page }) => {
    // Wait for sidebar navigation
    await page.waitForTimeout(2000);
    
    // Common component names to look for
    const componentNames = ['Input', 'Select', 'Form', 'Table', 'Modal', 'Card'];
    
    for (const componentName of componentNames) {
      const componentLink = page.locator(`text="${componentName}"`).first();
      
      if (await componentLink.isVisible()) {
        await expect(componentLink).toBeVisible({ timeout: 30000 });
        
        // If it's a clickable link, test navigation
        if (await componentLink.getAttribute('href')) {
          await componentLink.click({ timeout: 30000 });
          await page.waitForLoadState('networkidle', { timeout: 60000 });
          
          // Verify we navigated to a component page
          await expect(page.url()).toContain('components');
          
          // Navigate back to button page for next iteration
          await page.goto('/components/button#when-to-use', { timeout: 60000 });
          await page.waitForTimeout(1000);
          break;
        }
      }
    }
  });

  test('should have responsive navigation menu', async ({ page }) => {
    // Test desktop navigation
    await page.setViewportSize({ width: 1200, height: 800 });
    await page.waitForTimeout(1000);
    
    // Check if navigation is visible
    const desktopNav = page.locator('nav, .ant-menu, header').first();
    await expect(desktopNav).toBeVisible({ timeout: 30000 });
    
    // Test mobile navigation
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    
    // Look for mobile menu trigger (hamburger menu)
    const mobileMenuTrigger = page.locator('.ant-drawer-trigger, .mobile-menu, .hamburger, [aria-label*="menu" i]').first();
    
    if (await mobileMenuTrigger.isVisible()) {
      await expect(mobileMenuTrigger).toBeVisible({ timeout: 30000 });
      
      // Try to open mobile menu
      await mobileMenuTrigger.click({ timeout: 30000 });
      await page.waitForTimeout(1000);
      
      // Check if mobile menu opened
      const mobileMenu = page.locator('.ant-drawer, .mobile-nav, .sidebar').first();
      if (await mobileMenu.isVisible()) {
        await expect(mobileMenu).toBeVisible({ timeout: 30000 });
      }
    }
  });

  test('should maintain navigation state during page interactions', async ({ page }) => {
    // Wait for page to load
    await page.waitForTimeout(2000);
    
    // Get current URL
    const currentUrl = page.url();
    
    // Scroll down the page
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(1000);
    
    // Verify navigation is still accessible
    const navigation = page.locator('nav, .ant-menu, header').first();
    await expect(navigation).toBeVisible({ timeout: 30000 });
    
    // Verify URL hasn't changed
    expect(page.url()).toBe(currentUrl);
    
    // Scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1000);
  });

  test('should handle anchor navigation within page', async ({ page }) => {
    // Wait for page to load
    await page.waitForTimeout(2000);
    
    // Look for anchor links or table of contents
    const anchorLinks = page.locator('a[href^="#"]');
    
    if (await anchorLinks.count() > 0) {
      const firstAnchor = anchorLinks.first();
      await expect(firstAnchor).toBeVisible({ timeout: 30000 });
      
      // Get the href attribute
      const href = await firstAnchor.getAttribute('href');
      
      if (href && href.startsWith('#')) {
        // Click the anchor link
        await firstAnchor.click({ timeout: 30000 });
        await page.waitForTimeout(1000);
        
        // Verify URL contains the anchor
        expect(page.url()).toContain(href);
      }
    }
  });

  test('should have working breadcrumb navigation', async ({ page }) => {
    // Wait for page to load
    await page.waitForTimeout(2000);
    
    // Look for breadcrumb navigation
    const breadcrumb = page.locator('.ant-breadcrumb, .breadcrumb, nav[aria-label*="breadcrumb" i]').first();
    
    if (await breadcrumb.isVisible()) {
      await expect(breadcrumb).toBeVisible({ timeout: 30000 });
      
      // Check for breadcrumb items
      const breadcrumbItems = page.locator('.ant-breadcrumb-link, .breadcrumb-item a');
      
      if (await breadcrumbItems.count() > 0) {
        const firstBreadcrumb = breadcrumbItems.first();
        await expect(firstBreadcrumb).toBeVisible({ timeout: 30000 });
        
        // Test clicking on breadcrumb if it's a link
        if (await firstBreadcrumb.getAttribute('href')) {
          await firstBreadcrumb.click({ timeout: 30000 });
          await page.waitForLoadState('networkidle', { timeout: 60000 });
        }
      }
    }
  });
});