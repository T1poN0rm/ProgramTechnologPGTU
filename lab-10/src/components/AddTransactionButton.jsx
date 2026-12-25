import React, { useState, useEffect } from 'react';

const EXPENSE_CATEGORIES = [
  'Продукты',
  'Рестораны',
  'Транспорт',
  'Развлечения',
  'Жилье',
  'Остальное',
];
const INCOME_CATEGORIES = ['Доходы', 'Доп. доход'];

export default function AddTransactionButton({
  isOpen,
  onOpen,
  onClose,
  onSave,
  editingTransaction,
}) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Продукты');
  const [date, setDate] = useState('2026-10-16');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTransaction) {
      setType(editingTransaction.type);
      setAmount(String(editingTransaction.amount));
      setCategory(editingTransaction.category);
      setDate(editingTransaction.date);
      setDescription(editingTransaction.description);
    } else {
      setType('expense');
      setAmount('');
      setCategory('Продукты');
      setDate('2026-10-16');
      setDescription('');
    }
    setError('');
  }, [editingTransaction, isOpen]);

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(newType === 'expense' ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!description.trim()) {
      setError('Введите описание операции');
      return;
    }
    if (!numericAmount || numericAmount <= 0) {
      setError('Введите корректную сумму больше 0');
      return;
    }

    onSave({
      type,
      amount: numericAmount,
      category,
      date,
      description: description.trim(),
    });
  };

  const availableCategories =
    type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  return (
    <>
      <button type="button" className="add-tx-btn" onClick={onOpen}>
        <span>＋</span> Добавить транзакцию
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={onClose}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {editingTransaction
                  ? 'Редактировать транзакцию'
                  : 'Новая транзакция'}
              </h3>
              <button type="button" className="modal-close" onClick={onClose}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="tx-form">
              <div className="type-switch">
                <button
                  type="button"
                  className={type === 'expense' ? 'active expense' : ''}
                  onClick={() => handleTypeChange('expense')}
                >
                  Расход
                </button>
                <button
                  type="button"
                  className={type === 'income' ? 'active income' : ''}
                  onClick={() => handleTypeChange('income')}
                >
                  Доход
                </button>
              </div>

              <label className="form-field">
                <span>Сумма (₽)</span>
                <input
                  type="number"
                  min="1"
                  step="any"
                  placeholder="Например, 1500"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Категория</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {availableCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-field">
                <span>Дата</span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Описание</span>
                <input
                  type="text"
                  placeholder="Например, Продукты в магазине"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </label>

              {error && <div className="form-error">{error}</div>}

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={onClose}>
                  Отмена
                </button>
                <button type="submit" className="btn-submit">
                  {editingTransaction ? 'Сохранить изменения' : 'Добавить'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}