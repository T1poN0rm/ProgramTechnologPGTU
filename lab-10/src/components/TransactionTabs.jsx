import React from 'react';

export default function TransactionTabs({
  typeFilter,
  onTypeChange,
  periodFilter,
  onPeriodChange,
  sortOrder,
  onSortChange,
  counts,
}) {
  return (
    <div className="tabs-container">
      <div className="tabs-group">
        <button
          type="button"
          className={`tab-btn ${typeFilter === 'all' ? 'active' : ''}`}
          onClick={() => onTypeChange('all')}
        >
          Все ({counts.all})
        </button>
        <button
          type="button"
          className={`tab-btn ${typeFilter === 'income' ? 'active' : ''}`}
          onClick={() => onTypeChange('income')}
        >
          Доходы ({counts.income})
        </button>
        <button
          type="button"
          className={`tab-btn ${typeFilter === 'expense' ? 'active' : ''}`}
          onClick={() => onTypeChange('expense')}
        >
          Расходы ({counts.expense})
        </button>
      </div>

      <div className="tabs-group">
        <button
          type="button"
          className={`tab-btn secondary ${periodFilter === 'today' ? 'active' : ''}`}
          onClick={() => onPeriodChange('today')}
        >
          Сегодня ({counts.today})
        </button>
        <button
          type="button"
          className={`tab-btn secondary ${periodFilter === 'week' ? 'active' : ''}`}
          onClick={() => onPeriodChange('week')}
        >
          Неделя ({counts.week})
        </button>
        <button
          type="button"
          className={`tab-btn secondary ${periodFilter === 'month' ? 'active' : ''}`}
          onClick={() => onPeriodChange('month')}
        >
          Месяц ({counts.month})
        </button>
        <button
          type="button"
          className={`tab-btn secondary ${periodFilter === 'all' ? 'active' : ''}`}
          onClick={() => onPeriodChange('all')}
        >
          Всё время
        </button>
      </div>

      <div className="sort-box">
        <select value={sortOrder} onChange={(e) => onSortChange(e.target.value)}>
          <option value="date_desc">По дате (сначала новые)</option>
          <option value="date_asc">По дате (сначала старые)</option>
          <option value="amount_desc">По сумме (сначала крупные)</option>
        </select>
      </div>
    </div>
  );
}