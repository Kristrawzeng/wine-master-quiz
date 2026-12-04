const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 420, height: 860, deviceScaleFactor: 2 });
  await page.goto('http://localhost:8899/', { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  // 撳開始測試
  await page.click('#startBtn');
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(__dirname, 'quiz-screen.png'), fullPage: true });
  console.log('OK quiz-screen.png');
  await browser.close();
})();
