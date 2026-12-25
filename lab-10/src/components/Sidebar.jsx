import React from 'react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Обзор', icon: '🏠', badge: 1 },
  { id: 'transactions', label: 'Транзакции', icon: '💳' },
  { id: 'budgets', label: 'Бюджеты', icon: '💼' },
  { id: 'categories', label: 'Категории', icon: '🏷️' },
  { id: 'reports', label: 'Отчеты', icon: '📈' },
  { id: 'goals', label: 'Цели', icon: '🎯' },
  { id: 'settings', label: 'Настройки', icon: '⚙️' },
];

export default function Sidebar({ activeSection, onSelectSection }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">💎</div>
        <div>
          <div className="brand-title">FinanceTracker</div>
          <div className="brand-subtitle">Учёт личных финансов</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onSelectSection(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile-sidebar">
          <div className="avatar">ИП</div>
          <div className="user-info">
            <span className="user-name">Иван Петров</span>
            <span className="user-role">Студент</span>
          </div>
        </div>
        <button className="logout-btn" title="Выйти">
          ↪
        </button>
      </div>
    </aside>
  );
}