const axios = require('axios');
const iconv = require('iconv-lite');
const cheerio = require('cheerio');
const storage = require('../utils/storage');

async function parse() {
    const url = 'https://www.metal-trade.ru/buy/';
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const decodedHtml = iconv.decode(response.data, 'windows-1251');
    const cleanHtml = decodedHtml.replace(/\r?\n|\r/g, '').replace(/&nbsp;/g, ' ');

    const $ = cheerio.load(cleanHtml);
    const rows = [];

    $('tr').each((i, el) => {
        const tr1 = $(el);
        const tr2 = tr1.next();

        if (!tr1.find('a').length) return;
        if (!tr2.html()) return;

        const a = tr1.find('a').first();
        const href = a.attr('href') || '';
        let rawTitle = a.text().trim();

        if (!rawTitle && a.html().includes('<img')) {
            const imgTitleMatch = a.html().match(/<img[^>]+title="([^"]+)"/i);
            if (imgTitleMatch) rawTitle = imgTitleMatch[1].trim();
        }

        const dateMatch = tr2.html().match(/font-size:\s*0\.9em[^>]*>\s*(\d{2}\.\d{2}\.\d{4} \d{2}:\d{2})/);
        const date = dateMatch ? dateMatch[1].trim() : '—';

        const cityMatch = tr2.html().match(/<br>\s*([^<>]+)<\/td>/);
        const city = cityMatch ? cityMatch[1].trim() : '—';

        const phoneMatch = tr2.html().match(/telephone-bg\.gif[^>]*>\s*<span[^>]*>(.*?)<\/span>/);
        const phone = phoneMatch ? phoneMatch[1].trim() : '—';

        const fullUrl = href.startsWith('http') ? href : 'https://www.metal-trade.ru' + href;

        rows.push({ date, city, title: rawTitle, phone, url: fullUrl });
    });

    storage.saveUniqueTop('metalTrade.json', rows);
    return rows;
}

module.exports = { parse };
