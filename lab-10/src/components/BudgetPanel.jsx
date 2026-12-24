import React, { useMemo } from 'react';

const BUDGET_CONFIG = [
  { category: 'Продукты', limit: 15000, icon: '🛒', color: '#10b981' },
  { category: 'Развлечения', limit: 8000, icon: '🎮', color: '#8b5cf6' },
  { category: 'Транспорт', limit: 6000, icon: '🚌', color: '#3b82f6' },
  { category: 'Рестораны', limit: 8000, icon: '🍽️', color: '#f97316' },
];

export default function BudgetPanel({ transactions }) {
  const budgetItems = useMemo(() => {
    return BUDGET_CONFIG.map((item) => {
      const spent = transactions
        .filter((t) => t.type === 'expense' && t.category === item.category)
        .reduce((sum, t) => sum + t.amount, 0);

      const percent = Math.min(100, Math.round((spent / item.limit) * 100));
      return { ...item, spent, percent };
    });
  }, [transactions]);

  const formatMoney = (val) =>
    new Intl.NumberFormat('ru-RU').format(val) + ' ₽';

  return (
    <div className="card budget-card">
      <div className="card-header">
        <h3>Бюджет на месяц</h3>
        <button type="button" className="link-btn">
          Настроить
        </button>
      </div>

      <div className="budget-list">
        {budgetItems.map((item) => (
          <div key={item.category} className="budget-item">
            <div className="budget-item-top">
              <div className="budget-item-title">
                <span className="budget-icon">{item.icon}</span>
                <span>{item.category}</span>
              </div>
              <div className="budget-item-numbers">
                {formatMoney(item.spent)} / {formatMoney(item.limit)}
              </div>
            </div>

            <div className="budget-progress-row">
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${item.percent}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
              <span className="budget-percent">{item.percent}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}