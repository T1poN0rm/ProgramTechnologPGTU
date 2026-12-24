import React from 'react';

export default function SummaryCards({ totals }) {
  const formatMoney = (val) =>
    new Intl.NumberFormat('ru-RU').format(val) + ' ₽';

  // Процент выполнения условного общего бюджета расходов (например, 48 000 ₽)
  const budgetLimit = 48000;
  const budgetPercent = Math.min(
    100,
    Math.round((totals.expenses / budgetLimit) * 100)
  );

  return (
    <div className="summary-grid">
      <div className="summary-card">
        <div className="summary-icon income">💼</div>
        <div className="summary-info">
          <div className="summary-value">{formatMoney(totals.income)}</div>
          <div className="summary-title">Доходы</div>
          <div className="summary-delta positive">↑ +12%</div>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon expense">🧾</div>
        <div className="summary-info">
          <div className="summary-value">{formatMoney(totals.expenses)}</div>
          <div className="summary-title">Расходы</div>
          <div className="summary-delta negative">↑ +8%</div>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon balance">💳</div>
        <div className="summary-info">
          <div className="summary-value">{formatMoney(totals.balance)}</div>
          <div className="summary-title">Баланс</div>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon budget">🎯</div>
        <div className="summary-info">
          <div className="summary-value">{budgetPercent}%</div>
          <div className="summary-title">Выполнено бюджета</div>
        </div>
      </div>
    </div>
  );
}