import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import TransactionTabs from './components/TransactionTabs';
import AddTransactionButton from './components/AddTransactionButton';
import CategoryChart from './components/CategoryChart';
import SummaryCards from './components/SummaryCards';
import TransactionList from './components/TransactionList';
import BudgetPanel from './components/BudgetPanel';

const INITIAL_TRANSACTIONS = [
  { id: 1, date: '2026-10-16', description: 'Зарплата', category: 'Доходы', type: 'income', amount: 30000 },
  { id: 2, date: '2026-10-15', description: 'Продукты в магазине', category: 'Продукты', type: 'expense', amount: 2450 },
  { id: 3, date: '2026-10-14', description: 'Подписка Netflix', category: 'Развлечения', type: 'expense', amount: 599 },
  { id: 4, date: '2026-10-14', description: 'Кафе с друзьями', category: 'Рестораны', type: 'expense', amount: 1200 },
  { id: 5, date: '2026-10-13', description: 'Фриланс-проект', category: 'Доп. доход', type: 'income', amount: 12000 },
  { id: 6, date: '2026-10-12', description: 'Транспорт', category: 'Транспорт', type: 'expense', amount: 750 },
  { id: 7, date: '2026-10-10', description: 'Кэшбэк и проценты', category: 'Доп. доход', type: 'income', amount: 10400 },
  { id: 8, date: '2026-10-08', description: 'Продукты на неделю', category: 'Продукты', type: 'expense', amount: 9790 },
  { id: 9, date: '2026-10-07', description: 'Ужин в ресторане', category: 'Рестораны', type: 'expense', amount: 5685 },
  { id: 10, date: '2026-10-06', description: 'Проездной и такси', category: 'Транспорт', type: 'expense', amount: 4605 },
  { id: 11, date: '2026-10-05', description: 'Аренда квартиры', category: 'Жилье', type: 'expense', amount: 3825 },
  { id: 12, date: '2026-10-04', description: 'Кино и концерт', category: 'Развлечения', type: 'expense', amount: 3991 },
  { id: 13, date: '2026-10-03', description: 'Одежда и связь', category: 'Остальное', type: 'expense', amount: 5355 },
];

// Опорная дата для демонстрации фильтров периода (соответствует данным)
const REFERENCE_DATE = new Date('2026-10-16');

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_tracker_tx');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [activeSection, setActiveSection] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all'); // all | income | expense
  const [periodFilter, setPeriodFilter] = useState('month'); // all | today | week | month
  const [sortOrder, setSortOrder] = useState('date_desc');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Сохранение в localStorage при изменении транзакций
  useEffect(() => {
    localStorage.setItem('finance_tracker_tx', JSON.stringify(transactions));
  }, [transactions]);

  // Имитация начальной загрузки данных через useEffect
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  // Закрытие модального окна по Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Список всех категорий для выпадающего списка SearchBar
  const categories = useMemo(() => {
    const set = new Set(transactions.map((t) => t.category));
    return Array.from(set);
  }, [transactions]);

  // Подсчёт количества транзакций по типам и периодам для вкладок
  const counts = useMemo(() => {
    const now = REFERENCE_DATE.getTime();
    const dayMs = 24 * 60 * 60 * 1000;

    return {
      all: transactions.length,
      income: transactions.filter((t) => t.type === 'income').length,
      expense: transactions.filter((t) => t.type === 'expense').length,
      today: transactions.filter((t) => (now - new Date(t.date).getTime()) / dayMs <= 1 && (now - new Date(t.date).getTime()) >= 0).length,
      week: transactions.filter((t) => (now - new Date(t.date).getTime()) / dayMs <= 7 && (now - new Date(t.date).getTime()) >= 0).length,
      month: transactions.filter((t) => {
        const d = new Date(t.date);
        return d.getMonth() === REFERENCE_DATE.getMonth() && d.getFullYear() === REFERENCE_DATE.getFullYear();
      }).length,
    };
  }, [transactions]);

  // Фильтрация и сортировка транзакций
  const filteredTransactions = useMemo(() => {
    const now = REFERENCE_DATE.getTime();
    const dayMs = 24 * 60 * 60 * 1000;

    return transactions
      .filter((tx) => {
        // Поиск по описанию или категории
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          tx.description.toLowerCase().includes(q) ||
          tx.category.toLowerCase().includes(q);

        // Фильтр по категории
        const matchesCategory = selectedCategory === 'all' || tx.category === selectedCategory;

        // Фильтр по типу
        const matchesType = typeFilter === 'all' || tx.type === typeFilter;

        // Фильтр по периоду
        let matchesPeriod = true;
        const diffDays = (now - new Date(tx.date).getTime()) / dayMs;
        if (periodFilter === 'today') matchesPeriod = diffDays >= 0 && diffDays <= 1;
        if (periodFilter === 'week') matchesPeriod = diffDays >= 0 && diffDays <= 7;
        if (periodFilter === 'month') {
          const d = new Date(tx.date);
          matchesPeriod =
            d.getMonth() === REFERENCE_DATE.getMonth() &&
            d.getFullYear() === REFERENCE_DATE.getFullYear();
        }

        return matchesSearch && matchesCategory && matchesType && matchesPeriod;
      })
      .sort((a, b) => {
        if (sortOrder === 'date_desc') return new Date(b.date) - new Date(a.date);
        if (sortOrder === 'date_asc') return new Date(a.date) - new Date(b.date);
        if (sortOrder === 'amount_desc') return b.amount - a.amount;
        return 0;
      });
  }, [transactions, searchQuery, selectedCategory, typeFilter, periodFilter, sortOrder]);

  // Общие показатели (доходы, расходы, баланс)
  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      income,
      expenses,
      balance: income - expenses,
    };
  }, [transactions]);

  // Добавление или обновление транзакции
  const handleSaveTransaction = (txData) => {
    if (editingTransaction) {
      setTransactions((prev) =>
        prev.map((t) => (t.id === editingTransaction.id ? { ...t, ...txData } : t))
      );
      setEditingTransaction(null);
    } else {
      const newTx = {
        ...txData,
        id: Date.now(),
      };
      setTransactions((prev) => [newTx, ...prev]);
    }
    setIsModalOpen(false);
  };

  // Удаление транзакции
  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // Редактирование транзакции
  const handleEditClick = (tx) => {
    setEditingTransaction(tx);
    setIsModalOpen(true);
  };

  // Клик по категории на диаграмме или в легенде
  const handleSelectChartCategory = (category) => {
    setSelectedCategory((prev) => (prev === category ? 'all' : category));
  };

  return (
    <div className="app-layout">
      <Sidebar activeSection={activeSection} onSelectSection={setActiveSection} />

      <main className="main-content">
        {/* Верхняя панель */}
        <header className="topbar">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={categories}
          />

          <div className="topbar-actions">
            <AddTransactionButton
              isOpen={isModalOpen}
              onOpen={() => {
                setEditingTransaction(null);
                setIsModalOpen(true);
              }}
              onClose={() => {
                setIsModalOpen(false);
                setEditingTransaction(null);
              }}
              onSave={handleSaveTransaction}
              editingTransaction={editingTransaction}
            />

            <button className="icon-btn notification-btn" title="Уведомления">
              <span>🔔</span>
              <span className="badge">3</span>
            </button>

            <div className="user-profile-top">
              <div className="avatar">ИП</div>
              <div className="user-info">
                <span className="user-name">Иван Петров</span>
                <span className="user-role">Студент</span>
              </div>
            </div>
          </div>
        </header>

        {/* Основной контент */}
        <div className="dashboard-grid">
          {/* Левая и центральная часть */}
          <section className="dashboard-main">
            <SummaryCards totals={totals} />

            <div className="content-card">
              <TransactionTabs
                typeFilter={typeFilter}
                onTypeChange={setTypeFilter}
                periodFilter={periodFilter}
                onPeriodChange={setPeriodFilter}
                sortOrder={sortOrder}
                onSortChange={setSortOrder}
                counts={counts}
              />

              {isLoading ? (
                <div className="empty-state">Загрузка операций...</div>
              ) : filteredTransactions.length === 0 ? (
                <div className="empty-state">
                  <p>Операции не найдены</p>
                  <span>Попробуйте изменить фильтры или добавьте новую транзакцию</span>
                </div>
              ) : (
                <TransactionList
                  transactions={filteredTransactions}
                  onDelete={handleDeleteTransaction}
                  onEdit={handleEditClick}
                />
              )}
            </div>
          </section>

          {/* Правая колонка: Диаграмма и Бюджет */}
          <aside className="dashboard-side">
            <CategoryChart
              transactions={transactions}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectChartCategory}
            />
            <BudgetPanel transactions={transactions} />
          </aside>
        </div>
      </main>
    </div>
  );
}