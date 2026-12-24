import React, { useMemo } from 'react';

const CATEGORY_COLORS = {
  'Продукты': '#ef4444',
  'Рестораны': '#f59e0b',
  'Транспорт': '#3b82f6',
  'Развлечения': '#8b5cf6',
  'Жилье': '#06b6d4',
  'Остальное': '#94a3b8',
};

export default function CategoryChart({
  transactions,
  selectedCategory,
  onSelectCategory,
}) {
  const { data, totalExpenses } = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const total = expenses.reduce((sum, t) => sum + t.amount, 0);

    const grouped = {};
    expenses.forEach((tx) => {
      grouped[tx.category] = (grouped[tx.category] || 0) + tx.amount;
    });

    const list = Object.entries(grouped)
      .map(([category, amount]) => ({
        category,
        amount,
        percent: total > 0 ? Math.round((amount / total) * 100) : 0,
        color: CATEGORY_COLORS[category] || '#64748b',
      }))
      .sort((a, b) => b.amount - a.amount);

    return { data: list, totalExpenses: total };
  }, [transactions]);

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let accumulatedOffset = 0;

  const formatMoney = (num) =>
    new Intl.NumberFormat('ru-RU').format(num) + ' ₽';

  return (
    <div className="card chart-card">
      <div className="card-header">
        <h3>Расходы по категориям</h3>
      </div>

      <div className="chart-body">
        <div className="donut-wrapper">
          <svg viewBox="0 0 180 180" className="donut-svg">
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="transparent"
              stroke="#e2e8f0"
              strokeWidth="24"
            />
            {data.map((item) => {
              const dashLength = (item.percent / 100) * circumference;
              const strokeDasharray = `${dashLength} ${circumference - dashLength}`;
              const strokeDashoffset = -accumulatedOffset;
              accumulatedOffset += dashLength;

              const isSelected = selectedCategory === item.category;

              return (
                <circle
                  key={item.category}
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="transparent"
                  stroke={item.color}
                  strokeWidth={isSelected ? '28' : '24'}
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 90 90)"
                  className="donut-segment"
                  onClick={() => onSelectCategory(item.category)}
                >
                  <title>
                    {item.category}: {formatMoney(item.amount)} ({item.percent}%)
                  </title>
                </circle>
              );
            })}
          </svg>
          <div className="donut-center">
            <div className="donut-total">{formatMoney(totalExpenses)}</div>
            <div className="donut-label">Всего расходов</div>
          </div>
        </div>

        <ul className="chart-legend">
          {data.map((item) => (
            <li
              key={item.category}
              className={`legend-item ${
                selectedCategory === item.category ? 'selected' : ''
              }`}
              onClick={() => onSelectCategory(item.category)}
            >
              <span
                className="legend-dot"
                style={{ backgroundColor: item.color }}
              />
              <span className="legend-name">{item.category}</span>
              <span className="legend-percent">{item.percent}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}