// Пример для твоего Бестиарий.txt
const saveToDb = (monsterData) => {
    // Получаем текущих монстров
    const existing = JSON.parse(localStorage.getItem('monstersDB') || '[]');
    // Добавляем или обновляем
    const updated = [...existing, monsterData];
    // Сохраняем локально на устройстве
    localStorage.setItem('monstersDB', JSON.stringify(updated));
    setShowAddModal(false);
};

