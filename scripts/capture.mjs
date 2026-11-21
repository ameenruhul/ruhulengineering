import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
for (const [name, width, height] of [['desktop',1440,1000],['mobile',390,844]]) {
 const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
 await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
 await page.evaluate(() => document.fonts.ready);
 for (let y=0; y<await page.locator('body').evaluate(el=>el.scrollHeight); y+=700) { await page.evaluate(y=>window.scrollTo(0,y),y); await page.waitForTimeout(120); }
 await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(400);
 await page.screenshot({path:`artifacts/screenshots/home-${name}.png`,fullPage:true});
 await page.screenshot({path:`artifacts/screenshots/home-${name}-viewport.png`});
 console.log(name, await page.evaluate(()=>({width:innerWidth, documentWidth:document.documentElement.scrollWidth, images:[...document.images].map(i=>({ok:i.complete&&i.naturalWidth>0,alt:i.alt}))})));
 await page.close();
}
await browser.close();
