import React from 'react';

const CATEGORY_BADGES = {
  'Доходы': 'badge-income',
  'Доп. доход': 'badge-income',
  'Продукты': 'badge-food',
  'Развлечения': 'badge-entertainment',
  'Рестораны': 'badge-restaurant',
  'Транспорт': 'badge-transport',
  'Жилье': 'badge-housing',
  'Остальное': 'badge-other',
};

export default function TransactionList({ transactions, onDelete, onEdit }) {
  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatAmount = (tx) => {
    const formatted = new Intl.NumberFormat('ru-RU').format(tx.amount);
    return tx.type === 'income' ? `+ ${formatted} ₽` : `- ${formatted} ₽`;
  };

  return (
    <div className="table-wrapper">
      <table className="tx-table">
        <thead>
          <tr>
            <th>Дата</th>
            <th>Описание</th>
            <th>Категория</th>
            <th>Сумма</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id}>
              <td className="tx-date">{formatDate(tx.date)}</td>
              <td className="tx-desc">{tx.description}</td>
              <td>
                <span
                  className={`category-pill ${
                    CATEGORY_BADGES[tx.category] || 'badge-other'
                  }`}
                >
                  {tx.category}
                </span>
              </td>
              <td
                className={`tx-amount ${
                  tx.type === 'income' ? 'income-text' : 'expense-text'
                }`}
              >
                {formatAmount(tx)}
              </td>
              <td className="tx-actions">
                <button
                  type="button"
                  className="action-btn edit"
                  onClick={() => onEdit(tx)}
                  title="Редактировать"
                >
                  ✎
                </button>
                <button
                  type="button"
                  className="action-btn delete"
                  onClick={() => onDelete(tx.id)}
                  title="Удалить"
                >
                  🗑
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}