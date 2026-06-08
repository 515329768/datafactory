import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

(async () => {
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  const consoleMessages = [];
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();

  // Capture console messages
  page.on('console', msg => {
    consoleMessages.push({ type: msg.type(), text: msg.text() });
  });
  page.on('pageerror', err => {
    consoleMessages.push({ type: 'pageerror', text: err.message });
  });

  console.log('=== Step 1: Opening page ===');
  await page.goto('http://localhost:5176/governance/', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(10000); // Wait 10 seconds for full load

  // Screenshot 1: Initial page
  await page.screenshot({ path: path.join(screenshotDir, '01-initial-page.png'), fullPage: true });
  console.log('Screenshot 1: Initial page saved');

  // Check 2: Top navigation bar
  console.log('\n=== Step 2: Top navigation bar ===');
  const topNav = await page.$('.top-nav, .header, .navbar, nav, .el-menu--horizontal, .nav-bar, [class*="top-nav"], [class*="header"], [class*="navbar"]');
  if (topNav) {
    const navText = await topNav.textContent();
    console.log('Top nav text content:', navText?.substring(0, 200));
    await topNav.screenshot({ path: path.join(screenshotDir, '02-top-nav.png') });
  } else {
    console.log('Top nav element not found with common selectors, trying broader search...');
  }

  // Try to find menu items by text
  const menuItems = await page.$$('[class*="menu"] span, [class*="menu"] a, [class*="nav"] span, [class*="nav"] a, .el-menu-item, .el-sub-menu__title');
  console.log('Found menu-like elements:', menuItems.length);
  for (const item of menuItems.slice(0, 10)) {
    const text = await item.textContent();
    const color = await item.evaluate(el => window.getComputedStyle(el).color);
    const bgColor = await item.evaluate(el => window.getComputedStyle(el).backgroundColor);
    console.log(`  Menu item: "${text?.trim()}" | color: ${color} | bg: ${bgColor}`);
  }

  // Full page screenshot focusing on top area
  await page.screenshot({ path: path.join(screenshotDir, '02-top-nav-full.png'), fullPage: false, clip: { x: 0, y: 0, width: 1920, height: 200 } });

  // Check 3: Logo
  console.log('\n=== Step 3: Logo ===');
  const logoElements = await page.$$('[class*="logo"], [class*="Logo"], img[src*="logo"]');
  for (const el of logoElements) {
    const text = await el.textContent();
    console.log('Logo element text:', text?.trim());
  }
  // Also search for "数据治理平台" text
  const logoText = await page.getByText('数据治理平台');
  if (await logoText.count() > 0) {
    const isVisible = await logoText.first().isVisible();
    console.log('"数据治理平台" text is visible:', isVisible);
  } else {
    console.log('"数据治理平台" text not found');
  }

  // Check 4: Click "数据仓库"
  console.log('\n=== Step 4: Click 数据仓库 ===');
  const dataWarehouse = page.getByText('数据仓库', { exact: false });
  if (await dataWarehouse.count() > 0) {
    await dataWarehouse.first().click();
    await page.waitForTimeout(3000);
    await page.screenshot({ path: path.join(screenshotDir, '04-after-click-data-warehouse.png'), fullPage: true });
    console.log('Clicked 数据仓库, screenshot saved');
  } else {
    console.log('数据仓库 menu item not found');
    // Try to find any clickable menu items
    const allLinks = await page.$$('a, button, [role="menuitem"], .el-menu-item, .el-sub-menu__title');
    console.log('All clickable elements found:', allLinks.length);
    for (const link of allLinks.slice(0, 15)) {
      const text = await link.textContent();
      console.log(`  Clickable: "${text?.trim()}"`);
    }
  }

  // Check 5: Sidebar text
  console.log('\n=== Step 5: Sidebar text ===');
  const sidebar = await page.$('[class*="sidebar"], [class*="aside"], [class*="side-menu"], .el-menu--vertical, [class*="left-menu"]');
  if (sidebar) {
    const sidebarItems = await sidebar.$$('[class*="menu-item"], [class*="menu"] span, [class*="menu"] a, .el-menu-item, .el-sub-menu__title');
    console.log('Sidebar menu items found:', sidebarItems.length);
    for (const item of sidebarItems.slice(0, 15)) {
      const text = await item.textContent();
      const color = await item.evaluate(el => window.getComputedStyle(el).color);
      const bgColor = await item.evaluate(el => window.getComputedStyle(el).backgroundColor);
      console.log(`  Sidebar item: "${text?.trim()}" | color: ${color} | bg: ${bgColor}`);
    }
    await sidebar.screenshot({ path: path.join(screenshotDir, '05-sidebar.png') });
  } else {
    console.log('Sidebar element not found with common selectors');
    // Try broader search
    const allMenus = await page.$$('[class*="aside"], [class*="sidebar"], [class*="side"]');
    console.log('Broader sidebar search found:', allMenus.length);
  }

  // Check 6: Click sidebar submenu item "数据中心"
  console.log('\n=== Step 6: Click sidebar submenu 数据中心 ===');
  const dataCenter = page.getByText('数据中心', { exact: false });
  if (await dataCenter.count() > 0) {
    await dataCenter.first().click();
    await page.waitForTimeout(3000);
    await page.screenshot({ path: path.join(screenshotDir, '06-after-click-data-center.png'), fullPage: true });
    console.log('Clicked 数据中心, screenshot saved');
  } else {
    console.log('数据中心 not found, trying first available sidebar item...');
    const firstSidebarItem = await page.$('.el-menu-item, [class*="sidebar"] [class*="menu-item"]');
    if (firstSidebarItem) {
      await firstSidebarItem.click();
      await page.waitForTimeout(3000);
      await page.screenshot({ path: path.join(screenshotDir, '06-after-click-first-sidebar.png'), fullPage: true });
      console.log('Clicked first sidebar item, screenshot saved');
    }
  }

  // Check 7: Click "数据组织"
  console.log('\n=== Step 7: Click 数据组织 ===');
  const dataOrg = page.getByText('数据组织', { exact: false });
  if (await dataOrg.count() > 0) {
    await dataOrg.first().click();
    await page.waitForTimeout(3000);
    await page.screenshot({ path: path.join(screenshotDir, '07-after-click-data-org.png'), fullPage: true });
    console.log('Clicked 数据组织, screenshot saved');

    // Click "原始库"
    const rawLib = page.getByText('原始库', { exact: false });
    if (await rawLib.count() > 0) {
      await rawLib.first().click();
      await page.waitForTimeout(3000);
      await page.screenshot({ path: path.join(screenshotDir, '07-after-click-raw-lib.png'), fullPage: true });
      console.log('Clicked 原始库, screenshot saved');
    } else {
      console.log('原始库 not found');
      // Try clicking any visible sidebar item
      const sidebarItems = await page.$$('[class*="aside"] .el-menu-item, [class*="sidebar"] .el-menu-item');
      if (sidebarItems.length > 0) {
        await sidebarItems[0].click();
        await page.waitForTimeout(3000);
        await page.screenshot({ path: path.join(screenshotDir, '07-after-click-first-org-item.png'), fullPage: true });
        console.log('Clicked first org sidebar item');
      }
    }
  } else {
    console.log('数据组织 not found');
  }

  // Check 8: Click "数据作业"
  console.log('\n=== Step 8: Click 数据作业 ===');
  const dataJob = page.getByText('数据作业', { exact: false });
  if (await dataJob.count() > 0) {
    await dataJob.first().click();
    await page.waitForTimeout(3000);
    await page.screenshot({ path: path.join(screenshotDir, '08-after-click-data-job.png'), fullPage: true });
    console.log('Clicked 数据作业, screenshot saved');

    // Click first sidebar item
    const sidebarItems = await page.$$('[class*="aside"] .el-menu-item, [class*="sidebar"] .el-menu-item, .el-menu--vertical .el-menu-item');
    if (sidebarItems.length > 0) {
      await sidebarItems[0].click();
      await page.waitForTimeout(3000);
      await page.screenshot({ path: path.join(screenshotDir, '08-after-click-job-submenu.png'), fullPage: true });
      console.log('Clicked first job sidebar item, screenshot saved');
    } else {
      console.log('No sidebar items found for 数据作业');
    }
  } else {
    console.log('数据作业 not found');
  }

  // Check 9: Console errors
  console.log('\n=== Step 9: Console messages ===');
  const routerFallbacks = consoleMessages.filter(m => m.text.includes('[Router] Component path fallback'));
  const routerNotFound = consoleMessages.filter(m => m.text.includes('[Router] Component not found'));
  const errors = consoleMessages.filter(m => m.type === 'error' || m.type === 'pageerror');
  const warnings = consoleMessages.filter(m => m.type === 'warning');

  console.log(`\nTotal console messages: ${consoleMessages.length}`);
  console.log(`[Router] Component path fallback messages: ${routerFallbacks.length}`);
  for (const msg of routerFallbacks) {
    console.log(`  ${msg.text}`);
  }
  console.log(`[Router] Component not found messages: ${routerNotFound.length}`);
  for (const msg of routerNotFound) {
    console.log(`  ${msg.text}`);
  }
  console.log(`\nError messages (${errors.length}):`);
  for (const msg of errors) {
    console.log(`  [${msg.type}] ${msg.text.substring(0, 300)}`);
  }
  console.log(`\nWarning messages (${warnings.length}):`);
  for (const msg of warnings.slice(0, 20)) {
    console.log(`  [warning] ${msg.text.substring(0, 200)}`);
  }

  // Also dump all non-log messages
  const nonLogMessages = consoleMessages.filter(m => m.type !== 'log' && m.type !== 'info');
  if (nonLogMessages.length > 0) {
    console.log(`\nAll non-log/info messages (${nonLogMessages.length}):`);
    for (const msg of nonLogMessages) {
      console.log(`  [${msg.type}] ${msg.text.substring(0, 300)}`);
    }
  }

  await browser.close();
  console.log('\n=== Test complete ===');
})().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
