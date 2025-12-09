const puppeteer = require('puppeteer');
const { saveUniqueTop } = require('../utils/storage');

async function parse() {
  const url = 'https://metalinfo.ru/ru/board?category=b';
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: 'networkidle2' });

  const rows = await page.$$eval('li.row.bulletin', list => {
    return list.map(li => {
      const time = li.querySelector('span.time')?.innerText.trim() || '—';
      const titleEl = li.querySelector('span.title a');
      const title = titleEl?.innerText.trim() || '—';
      const relativeUrl = titleEl?.getAttribute('href') || '';
      const fullUrl = relativeUrl.startsWith('http') ? relativeUrl : 'https://metalinfo.ru' + relativeUrl;
      const city = li.querySelector('span.region')?.innerText.trim() || '—';
      const phone = '—';
      return { date: time, city, title, phone, url: fullUrl };
    });
  });

  await browser.close();
  saveUniqueTop('metalInfo.json', rows);

  console.log(`[LOG] MetalInfo parsed: ${rows.length} entries`);
  return rows;
}

module.exports = { parse };
