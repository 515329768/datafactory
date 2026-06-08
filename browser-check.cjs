const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  const consoleMessages = [];
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();

  page.on('console', msg => {
    consoleMessages.push({ type: msg.type(), text: msg.text() });
  });
  page.on('pageerror', err => {
    consoleMessages.push({ type: 'pageerror', text: err.message });
  });

  // Screenshot with very short timeout and no fullPage
  async function quickScreenshot(name) {
    try {
      await page.screenshot({ path: path.join(screenshotDir, name), timeout: 5000, fullPage: false });
      console.log(`Screenshot saved: ${name}`);
    } catch (e) {
      console.log(`Screenshot FAILED: ${name} - ${e.message.substring(0, 80)}`);
    }
  }

  // Check content area via evaluate (no screenshot)
  async function checkContentArea(label) {
    try {
      const contentInfo = await page.evaluate(() => {
        const mainEl = document.querySelector('[class*="app-main"], [class*="main-content"], [class*="content-area"], main, [class*="page-container"]');
        if (!mainEl) return { found: false };
        return {
          found: true,
          tagName: mainEl.tagName,
          className: mainEl.className.substring(0, 100),
          childCount: mainEl.children.length,
          textContent: mainEl.textContent?.substring(0, 200),
          hasCanvas: !!mainEl.querySelector('canvas'),
          hasTable: !!mainEl.querySelector('table, .el-table'),
          hasForm: !!mainEl.querySelector('form, .el-form'),
          hasChart: !!mainEl.querySelector('[class*="chart"], [class*="echarts"]'),
          hasRouterView: !!mainEl.querySelector('[class*="router"]'),
        };
      });
      console.log(`[${label}] Content area:`, JSON.stringify(contentInfo, null, 2));
    } catch (e) {
      console.log(`[${label}] Content area check failed: ${e.message.substring(0, 100)}`);
    }
  }

  console.log('=== Step 1: Opening page ===');
  await page.goto('http://localhost:5176/governance/', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(10000);
  await quickScreenshot('01-initial-page.png');

  // Check 2: Top navigation bar
  console.log('\n=== Step 2: Top navigation bar ===');
  const menuItems = await page.$$('[class*="menu"] span, [class*="menu"] a, [class*="nav"] span, [class*="nav"] a, .el-menu-item, .el-sub-menu__title');
  console.log('Found menu-like elements:', menuItems.length);
  for (const item of menuItems.slice(0, 12)) {
    const text = await item.textContent();
    const color = await item.evaluate(el => window.getComputedStyle(el).color);
    const parentBg = await item.evaluate(el => {
      const parent = el.parentElement?.closest('[class*="menu"], [class*="nav"], nav, header');
      return parent ? window.getComputedStyle(parent).backgroundColor : 'N/A';
    });
    console.log(`  Menu item: "${text?.trim()}" | color: ${color} | parent-bg: ${parentBg}`);
  }
  await quickScreenshot('02-top-nav.png');

  // Check 3: Logo
  console.log('\n=== Step 3: Logo ===');
  const logoText = page.getByText('数据治理平台');
  if (await logoText.count() > 0) {
    const isVisible = await logoText.first().isVisible();
    console.log('"数据治理平台" text is visible:', isVisible);
  } else {
    console.log('"数据治理平台" text not found');
  }

  // Check 4: Click "数据仓库"
  console.log('\n=== Step 4: Click 数据仓库 ===');
  const dataWarehouse = page.getByText('数据仓库', { exact: true });
  if (await dataWarehouse.count() > 0) {
    await dataWarehouse.first().click();
    await page.waitForTimeout(3000);
    await quickScreenshot('04-after-click-data-warehouse.png');
    console.log('Clicked 数据仓库');
  } else {
    console.log('数据仓库 not found');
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
  } else {
    console.log('Sidebar not found');
  }

  // Check 6: Click sidebar submenu "数据中心"
  console.log('\n=== Step 6: Click sidebar submenu 数据中心 ===');
  const dataCenter = page.getByText('数据中心', { exact: true });
  if (await dataCenter.count() > 0) {
    await dataCenter.first().click();
    await page.waitForTimeout(3000);
    console.log('Clicked 数据中心');
    await checkContentArea('Step6-数据中心');
  } else {
    console.log('数据中心 not found');
  }

  // Check 7: Click "数据组织"
  console.log('\n=== Step 7: Click 数据组织 ===');
  const dataOrg = page.getByText('数据组织', { exact: true });
  if (await dataOrg.count() > 0) {
    await dataOrg.first().click();
    await page.waitForTimeout(3000);
    console.log('Clicked 数据组织');

    const sidebarItems2 = await page.$$('[class*="aside"] .el-menu-item, [class*="sidebar"] .el-menu-item, .el-menu--vertical .el-menu-item');
    console.log('Sidebar items after 数据组织:', sidebarItems2.length);
    for (const item of sidebarItems2.slice(0, 10)) {
      const text = await item.textContent();
      console.log(`  Item: "${text?.trim()}"`);
    }

    const rawLib = page.getByText('原始库', { exact: true });
    if (await rawLib.count() > 0) {
      await rawLib.first().click();
      await page.waitForTimeout(3000);
      console.log('Clicked 原始库');
      await checkContentArea('Step7-原始库');
    } else {
      console.log('原始库 not found');
      if (sidebarItems2.length > 0) {
        const firstText = await sidebarItems2[0].textContent();
        console.log(`Clicking first sidebar item: "${firstText?.trim()}"`);
        await sidebarItems2[0].click();
        await page.waitForTimeout(3000);
        await checkContentArea('Step7-first-item');
      }
    }
  } else {
    console.log('数据组织 not found');
  }

  // Check 8: Click "数据作业"
  console.log('\n=== Step 8: Click 数据作业 ===');
  const dataJob = page.getByText('数据作业', { exact: true });
  if (await dataJob.count() > 0) {
    await dataJob.first().click();
    await page.waitForTimeout(3000);
    console.log('Clicked 数据作业');

    const sidebarItems3 = await page.$$('[class*="aside"] .el-menu-item, [class*="sidebar"] .el-menu-item, .el-menu--vertical .el-menu-item');
    console.log('Sidebar items after 数据作业:', sidebarItems3.length);
    for (const item of sidebarItems3.slice(0, 10)) {
      const text = await item.textContent();
      console.log(`  Item: "${text?.trim()}"`);
    }

    if (sidebarItems3.length > 0) {
      const firstText = await sidebarItems3[0].textContent();
      console.log(`Clicking first sidebar item: "${firstText?.trim()}"`);
      await sidebarItems3[0].click();
      await page.waitForTimeout(3000);
      await checkContentArea('Step8-first-item');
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
    console.log(`  ${msg.text.substring(0, 500)}`);
  }
  console.log(`[Router] Component not found messages: ${routerNotFound.length}`);
  for (const msg of routerNotFound) {
    console.log(`  ${msg.text.substring(0, 500)}`);
  }
  console.log(`\nError messages (${errors.length}):`);
  for (const msg of errors) {
    console.log(`  [${msg.type}] ${msg.text.substring(0, 500)}`);
  }
  console.log(`\nWarning messages (${warnings.length}):`);
  for (const msg of warnings.slice(0, 20)) {
    console.log(`  [warning] ${msg.text.substring(0, 300)}`);
  }

  const nonLogMessages = consoleMessages.filter(m => m.type !== 'log' && m.type !== 'info');
  if (nonLogMessages.length > 0) {
    console.log(`\nAll non-log/info messages (${nonLogMessages.length}):`);
    for (const msg of nonLogMessages.slice(0, 50)) {
      console.log(`  [${msg.type}] ${msg.text.substring(0, 300)}`);
    }
  }

  await browser.close();
  console.log('\n=== Test complete ===');
})().catch(err => {
  console.error('Test failed:', err.message);
  process.exit(1);
});
