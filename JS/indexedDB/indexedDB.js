// Инициализация базы данных
function initDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open("KalendarDatabase", 1); 

        request.onupgradeneeded = function(event) {
            const db = event.target.result;

            if (!db.objectStoreNames.contains("historyKalendar")) {
                db.createObjectStore("historyKalendar", { keyPath: "id" });
            }
        };


        request.onsuccess = function(event) {
            resolve(event.target.result);
        };

        request.onerror = function(event) {
            reject("Ошибка открытия базы: " + event.target.errorCode);
        };
    });
}

// Сохранение данных в IndexedDB
async function saveHistoryData(arrayOfObjects) {
    const db = await initDatabase();
    const tx = db.transaction("historyKalendar", "readwrite");
    const store = tx.objectStore("historyKalendar");

    // Очищаем старые данные
    store.clear();

    // Сохраняем новый массив с уникальными id для каждого объекта
    arrayOfObjects.forEach((obj, index) => {
        const dataToSave = { id: index, ...obj }; // Добавляем id как ключ
        store.put(dataToSave); // Сохраняем с ключом id
    });

    tx.oncomplete = () => {
        console.log("Массив сохранён");
    };

    tx.onerror = () => {
        console.error("Ошибка сохранения массива");
    };
}

// Загрузка данных из IndexedDB
async function loadHistoryData() {
    const db = await initDatabase();

    return new Promise((resolve, reject) => {
        const tx = db.transaction("historyKalendar", "readonly");
        const store = tx.objectStore("historyKalendar");

        // Получаем все объекты
        const request = store.getAll(); // Получаем все записи

        request.onsuccess = () => {
            resolve(request.result); // Возвращаем все объекты
        };

        request.onerror = () => {
            reject("Ошибка загрузки массива");
        };
    });
}
