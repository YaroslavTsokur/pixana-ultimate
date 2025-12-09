const fs = require('fs');
const path = require('path');

module.exports = {
    log: msg => console.log('[LOG]', msg),

    saveUniqueTop: (filename, newData) => {
        const filePath = path.join(__dirname, '../../', filename);
        let oldData = [];

        if (fs.existsSync(filePath)) {
            const fileData = fs.readFileSync(filePath, 'utf-8');
            if (fileData.trim()) {
                try {
                    oldData = JSON.parse(fileData);
                } catch {
                    console.log('[LOG] Old JSON corrupted, starting fresh.');
                    oldData = [];
                }
            }
        }

        // Добавляем новые данные сверху
        const combined = [...newData, ...oldData];

        // Убираем дубли
        const unique = combined.filter((v, i, a) =>
            i === a.findIndex(t =>
                t.date === v.date &&
                t.city === v.city &&
                t.title === v.title &&
                t.phone === v.phone &&
                t.url === v.url
            )
        );

        fs.writeFileSync(filePath, JSON.stringify(unique, null, 2), 'utf-8');
        console.log('[LOG] Data saved.');
    }
};
