import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
await new Promise(r => setTimeout(r, 1000));

const sectionId = process.argv[2] || 'sobre-mi';
const outFile = process.argv[3] || `./temporary screenshots/section-${sectionId}.png`;
const extraScroll = parseInt(process.argv[4] || '0');

await page.evaluate((id, extra) => {
  const el = document.getElementById(id);
  el.scrollIntoView({ behavior: 'instant' });
  if (extra) window.scrollBy(0, extra);
}, sectionId, extraScroll);
await new Promise(r => setTimeout(r, 700));

await page.screenshot({ path: outFile, fullPage: false });
await browser.close();
console.log('Saved:', outFile);
