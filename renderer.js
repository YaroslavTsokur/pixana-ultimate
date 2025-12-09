const logContainer = document.getElementById('log');

function log(message) {
  const time = new Date().toLocaleTimeString();
  logContainer.innerHTML += `[${time}] ${message}<br>`;
  logContainer.scrollTop = logContainer.scrollHeight;
}

document.getElementById('btnParser').addEventListener('click', async () => {
  try {
    log('Парсинг начался...');

    log('Запуск парсера MetalInfo...');
    const metalInfoData = await window.electronAPI.parseMetalInfo();
    log(`MetalInfo: получено ${metalInfoData.length} записей`);

    log('Запуск парсера MetalTrade...');
    const metalTradeData = await window.electronAPI.parseMetalTrade();
    log(`MetalTrade: получено ${metalTradeData.length} записей`);

    const allData = [...metalInfoData, ...metalTradeData];

    if (!allData.length) {
      log('Данные не найдены.');
      alert('Данные не найдены.');
      return;
    }

    log('Сохранение данных в Excel...');
    const path = await window.electronAPI.saveExcel(allData);
    log(`Файл успешно сохранён: ${path}`);
    alert(`Файл успешно сохранён: ${path}`);
  } catch (err) {
    console.error(err);
    log('Ошибка при парсинге или сохранении файла');
    alert('Ошибка при парсинге или сохранении файла');
  }
});
