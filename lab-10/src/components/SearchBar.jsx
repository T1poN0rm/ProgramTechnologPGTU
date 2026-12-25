import React from 'react';

export default function SearchBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
}) {
  return (
    <div className="search-bar-wrapper">
      <div className="search-input-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Поиск по транзакциям, категориям, заметкам..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onSearchChange('')}
            title="Очистить"
          >
            ✕
          </button>
        )}
      </div>

      <div className="category-select-box">
        <span className="select-icon">🏷️</span>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">Все категории</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}