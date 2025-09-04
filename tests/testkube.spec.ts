import { test, expect } from '@playwright/test';

test.describe('Testkube.io Website Tests', () => {
  test('should load the homepage successfully', async ({ page }) => {
    await page.goto('/');
    
    // Check that the page loads and has the correct title
    await expect(page).toHaveTitle(/Testkube/);
    
    // Check that the main heading is visible
    await expect(page.locator('h1')).toBeVisible();
  });

  test('should have working navigation menu', async ({ page }) => {
    await page.goto('/');
    
    // Check if navigation menu is visible
    const navMenu = page.locator('nav, [role="navigation"]');
    await expect(navMenu).toBeVisible();
    
    // Look for common navigation links
    const navLinks = page.locator('nav a, [role="navigation"] a');
    const linkCount = await navLinks.count();
    expect(linkCount).toBeGreaterThan(0);
  });

  test('should have a hero section with call-to-action', async ({ page }) => {
    await page.goto('/');
    
    // Look for common hero section elements
    const heroSection = page.locator('section, .hero, [class*="hero"]').first();
    await expect(heroSection).toBeVisible();
    
    // Check for call-to-action buttons
    const ctaButtons = page.locator('button, a[class*="button"], a[class*="btn"]');
    const ctaCount = await ctaButtons.count();
    expect(ctaCount).toBeGreaterThan(0);
  });

  test('should have footer with links', async ({ page }) => {
    await page.goto('/');
    
    // Check if footer is visible
    const footer = page.locator('footer, [role="contentinfo"]');
    await expect(footer).toBeVisible();
    
    // Check for footer links
    const footerLinks = page.locator('footer a, [role="contentinfo"] a');
    const footerLinkCount = await footerLinks.count();
    expect(footerLinkCount).toBeGreaterThan(0);
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Check that the page still loads and is visible
    await expect(page).toHaveTitle(/Testkube/);
    
    // Check that main content is still visible
    await expect(page.locator('body')).toBeVisible();
  });

  test('should have working links', async ({ page }) => {
    await page.goto('/');
    
    // Get all internal links (starting with / or #)
    const internalLinks = page.locator('a[href^="/"], a[href^="#"]');
    const linkCount = await internalLinks.count();
    
    if (linkCount > 0) {
      // Test the first few links
      const maxLinksToTest = Math.min(3, linkCount);
      
      for (let i = 0; i < maxLinksToTest; i++) {
        const link = internalLinks.nth(i);
        const href = await link.getAttribute('href');
        
        if (href && !href.startsWith('#')) {
          // Click the link and verify it loads
          await link.click();
          await page.waitForLoadState('networkidle');
          
          // Verify the page loaded successfully
          expect(page.url()).toContain('testkube.io');
          
          // Go back to homepage for next test
          await page.goto('/');
        }
      }
    }
  });

  test('should have proper meta tags', async ({ page }) => {
    await page.goto('/');
    
    // Check for essential meta tags
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveCount(1);
    
    const metaViewport = page.locator('meta[name="viewport"]');
    await expect(metaViewport).toHaveCount(1);
  });

  test('should load without JavaScript errors', async ({ page }) => {
    const errors: string[] = [];
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    page.on('pageerror', error => {
      errors.push(error.message);
    });
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Filter out common non-critical errors
    const criticalErrors = errors.filter(error => 
      !error.includes('favicon') && 
      !error.includes('404') &&
      !error.includes('net::ERR_ABORTED')
    );
    
    expect(criticalErrors).toHaveLength(0);
  });
});
