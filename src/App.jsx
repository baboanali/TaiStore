import React, { useState } from 'react';
import styles from './App.module.css';

function App() {

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  const filteredApps = apps.filter(app => {
    const matchSearch = app.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchCategory = selectedCategory === 'all' || app.category === selectedCategory;
    
    return matchSearch && matchCategory;
  });

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const handleReset = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        {}
        <header className={styles.header}>
          <div className={styles.logo}>
            <i className="fas fa-store"></i>
            <span>App<span>Store</span></span>
          </div>
          <div className={styles.stats}>
            <span>📱 {filteredApps.length} приложений</span>
          </div>
        </header>

        {}
        <section className={styles.hero}>
          <h1>Интерактивная <span className={styles.gradient}>витрина</span></h1>
          <p>Вводи текст → фильтруй по категориям → моментальный результат</p>
        </section>

        {}
        <section className={styles.controls}>
          {}
          <div className={styles.searchBox}>
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Поиск приложений..."
              value={searchTerm}
              onChange={handleSearchChange}
              className={styles.searchInput}
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className={styles.clearBtn}
              >
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>

          {}
          <div className={styles.filterButtons}>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`${styles.filterBtn} ${selectedCategory === cat.id ? styles.active : ''}`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {}
          {(searchTerm || selectedCategory !== 'all') && (
            <button onClick={handleReset} className={styles.resetBtn}>
              <i className="fas fa-undo-alt"></i> Сбросить всё
            </button>
          )}
        </section>

        {}
        <section className={styles.results}>
          {}
          <div className={styles.filterInfo}>
            {searchTerm && (
              <span className={styles.filterBadge}>
                🔍 Поиск: "{searchTerm}"
              </span>
            )}
            {selectedCategory !== 'all' && (
              <span className={styles.filterBadge}>
                📂 Категория: {categories.find(c => c.id === selectedCategory)?.name}
              </span>
            )}
          </div>

          {}
          {filteredApps.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>🔍❌</div>
              <h3>Ничего не найдено</h3>
              <p>Попробуйте изменить поисковый запрос или категорию</p>
              <button onClick={handleReset} className={styles.emptyBtn}>
                Показать все приложения
              </button>
            </div>
          ) : (
            <div className={styles.appsGrid}>
              {filteredApps.map(app => (
                <div key={app.id} className={styles.appCard}>
                  <div className={styles.appIcon}>{app.icon}</div>
                  <div className={styles.appInfo}>
                    <h3>{app.title}</h3>
                    <div className={styles.appMeta}>
                      <span className={styles.category}>
                        {categories.find(c => c.id === app.category)?.icon || '📦'}
                      </span>
                      <span className={styles.rating}>
                        {'⭐'.repeat(Math.floor(app.rating))} {app.rating}
                      </span>
                    </div>
                  </div>
                  <button className={styles.downloadBtn}>
                    <i className="fas fa-download"></i>
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {}
        <section className={styles.demoInfo}>
          <div className={styles.infoCard}>
            <h3>⚛️ Как работает интерактив?</h3>
            <div className={styles.codeExample}>
              <code>
                const [searchTerm, setSearchTerm] = useState('')<br/>
                const [category, setCategory] = useState('all')<br/><br/>
                const filteredApps = apps.filter(app =&gt; &#123;<br/>
                &nbsp;&nbsp;const matchSearch = app.title.toLowerCase().includes(searchTerm.toLowerCase())<br/>
                &nbsp;&nbsp;const matchCategory = category === 'all' || app.category === category<br/>
                &nbsp;&nbsp;return matchSearch &amp;&amp; matchCategory<br/>
                &#125;)
              </code>
            </div>
            <p className={styles.infoText}>
              ✅ state хранит значения<br/>
              ✅ onChange обновляет state<br/>
              ✅ filter пересчитывает список<br/>
              ✅ UI обновляется автоматически
            </p>
          </div>
        </section>

        {}
        <footer className={styles.footer}>
          <p>Воркшоп 4 — React: State, События, Поиск, Фильтр</p>
          <p className={styles.footerSmall}>Пользователь вводит → интерфейс обновляется сам</p>
        </footer>
      </div>
    </div>
  );
}

export default App;