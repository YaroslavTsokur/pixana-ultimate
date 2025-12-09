module.exports = {
    show: async () => {
        console.log('[LOG] Splash screen displayed');
        console.log('Splash animation placeholder...');
        // имитация анимации на 1 секунду
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
};
