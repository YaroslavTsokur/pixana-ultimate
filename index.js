// index.js
const fs = require('fs');
const readline = require('readline');
const logger = require('./src/utils/logger');
const metalTrade = require('./src/parsers/metalTrade');
const metalInfo = require('./src/parsers/metalInfo');

async function main() {
    logger.log('Splash screen displayed');
    console.log('Splash animation placeholder...');
    logger.log('Main window initialized');

    // === Парсим MetalTrade ===
    try {
        const metalTradeData = await metalTrade.parse(); // без даты
        fs.writeFileSync('metalTrade.json', JSON.stringify(metalTradeData, null, 2), 'utf-8');
        logger.log('Data saved to metalTrade.json');
    } catch (e) {
        console.error('Error parsing MetalTrade:', e);
    }

    // === Парсим MetalInfo ===
    try {
        const metalInfoData = await metalInfo.parse(); // без даты
        fs.writeFileSync('metalInfo.json', JSON.stringify(metalInfoData, null, 2), 'utf-8');
        logger.log('Data saved to metalInfo.json');
    } catch (e) {
        console.error('Error parsing MetalInfo:', e);
    }

    logger.log('Data saved. Application skeleton is working.');
}

main();
