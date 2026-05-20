// Данные приложений
const apps = [
    { id: 1, title: 'Калькулятор', category: 'tools', icon: '🧮', rating: 4.8 },
    { id: 2, title: 'Погода', category: 'weather', icon: '🌤️', rating: 4.6 },
    { id: 3, title: 'Заметки', category: 'productivity', icon: '📝', rating: 4.9 },
    { id: 4, title: 'Карты', category: 'navigation', icon: '🗺️', rating: 4.7 },
    { id: 5, title: 'Фоторедактор', category: 'tools', icon: '📸', rating: 4.5 },
    { id: 6, title: 'Будильник', category: 'tools', icon: '⏰', rating: 4.4 },
    { id: 7, title: 'Календарь', category: 'productivity', icon: '📅', rating: 4.7 },
    { id: 8, title: 'Магазин', category: 'shopping', icon: '🛒', rating: 4.3 },
    { id: 9, title: 'Соцсети', category: 'social', icon: '💬', rating: 4.8 },
    { id: 10, title: 'Музыка', category: 'entertainment', icon: '🎵', rating: 4.9 },
    { id: 11, title: 'Радар дождя', category: 'weather', icon: '🌧️', rating: 4.2 },
    { id: 12, title: 'Список дел', category: 'productivity', icon: '✅', rating: 4.6 },
    { id: 13, title: 'Новости', category: 'social', icon: '📰', rating: 4.5 },
    { id: 14, title: 'Фитнес', category: 'health', icon: '💪', rating: 4.7 },
    { id: 15, title: 'Рецепты', category: 'food', icon: '🍳', rating: 4.4 }
];

// Категории
const categories = [
    { id: 'all', name: 'Все', icon: '🎯' },
    { id: 'tools', name: 'Инструменты', icon: '🔧' },
    { id: 'productivity', name: 'Продуктивность', icon: '⚡' },
    { id: 'weather', name: 'Погода', icon: '🌤️' },
    { id: 'social', name: 'Соцсети', icon: '💬' },
    { id: 'shopping', name: 'Покупки', icon: '🛍️' },
    { id: 'entertainment', name: 'Развлечения', icon: '🎮' },
    { id: 'navigation', name: 'Навигация', icon: '📍' },
    { id: 'health', name: 'Здоровье', icon: '❤️' },
    { id: 'food', name: 'Еда', icon: '🍕' }
];

// Состояния (как в React, только вручную)
let searchTerm = '';
let selectedCategory = 'all';

// DOM элементы
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const resetBtn = document.getElementById('resetBtn');
const emptyResetBtn = document.getElementById('emptyResetBtn');
const filterButtonsContainer = document.getElementById('filterButtons');
const appsGrid = document.getElementById('appsGrid');
const emptyState = document.getElementById('emptyState');
const filterInfo = document.getElementById('filterInfo');
const countDisplay = document.getElementById('countDisplay');

// Функция фильтрации (главная логика)
function getFilteredApps() {
    return apps.filter(app => {
        const matchSearch = app.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchCategory = selectedCategory === 'all' || app.category === selectedCategory;
        return matchSearch && matchCategory;
    });
}

// Обновление UI (рендер)
function render() {
    const filteredApps = getFilteredApps();
    
    // Обновляем счётчик
    countDisplay.innerHTML = `📱 ${filteredApps.length} приложений`;
    
    // Обновляем фильтр-инфо
    filterInfo.innerHTML = '';
    if (searchTerm) {
        filterInfo.innerHTML += `<span class="filterBadge">🔍 Поиск: "${searchTerm}"</span>`;
    }
    if (selectedCategory !== 'all') {
        const cat = categories.find(c => c.id === selectedCategory);
        filterInfo.innerHTML += `<span class="filterBadge">📂 Категория: ${cat?.name}</span>`;
    }
    
    // Показываем/скрываем кнопку сброса
    resetBtn.style.display = (searchTerm || selectedCategory !== 'all') ? 'flex' : 'none';
    clearSearchBtn.style.display = searchTerm ? 'flex' : 'none';
    
    // Рендер карточек или empty state
    if (filteredApps.length === 0) {
        appsGrid.style.display = 'none';
        emptyState.style.display = 'block';
    } else {
        appsGrid.style.display = 'grid';
        emptyState.style.display = 'none';
        
        appsGrid.innerHTML = filteredApps.map(app => {
            const catIcon = categories.find(c => c.id === app.category)?.icon || '📦';
            const stars = '⭐'.repeat(Math.floor(app.rating));
            return `
                <div class="appCard">
                    <div class="appIcon">${app.icon}</div>
                    <div class="appInfo">
                        <h3>${app.title}</h3>
                        <div class="appMeta">
                            <span class="categoryIcon">${catIcon}</span>
                            <span class="rating">${stars} ${app.rating}</span>
                        </div>
                    </div>
                    <button class="downloadBtn" onclick="alert('Скачивание ${app.title}')">
                        <i class="fas fa-download"></i>
                    </button>
                </div>
            `;
        }).join('');
    }
}

// Рендер кнопок фильтрации
function renderFilterButtons() {
    filterButtonsContainer.innerHTML = categories.map(cat => `
        <button class="filterBtn ${selectedCategory === cat.id ? 'active' : ''}" data-category="${cat.id}">
            <span>${cat.icon}</span>
            <span>${cat.name}</span>
        </button>
    `).join('');
    
    // Добавляем обработчики
    document.querySelectorAll('.filterBtn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            selectedCategory = category;
            renderFilterButtons(); // перерисовываем кнопки (чтобы подсветить активную)
            render(); // перерисовываем карточки
        });
    });
}

// Событие поиска
searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    render();
});

// Очистка поиска
clearSearchBtn.addEventListener('click', () => {
    searchTerm = '';
    searchInput.value = '';
    render();
});

// Сброс всех фильтров
function resetAllFilters() {
    searchTerm = '';
    selectedCategory = 'all';
    searchInput.value = '';
    renderFilterButtons();
    render();
}

resetBtn.addEventListener('click', resetAllFilters);
emptyResetBtn.addEventListener('click', resetAllFilters);

// Инициализация
renderFilterButtons();
render();