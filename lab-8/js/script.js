// Простая визуальная имитация интерактивности (без сложной логики)
document.addEventListener('DOMContentLoaded', () => {
  const cartBadge = document.getElementById('cartCount');
  let cartItems = 0;

  // Функция добавления в корзину (визуальный счётчик)
  function incrementCart() {
    cartItems += 1;
    if (cartBadge) {
      cartBadge.textContent = cartItems;
    }
  }

  // Кнопки "В корзину" в карточках
  document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      incrementCart();
      const originalText = btn.textContent;
      btn.textContent = 'Добавлено ✓';
      btn.classList.replace('btn-primary-pink', 'btn-success');
      setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.replace('btn-success', 'btn-primary-pink');
      }, 1000);
    });
  });

  // Кнопка "Добавить в корзину" в модальном окне
  const modalAddBtn = document.querySelector('.modal-add-cart');
  if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
      incrementCart();
      const modalEl = document.getElementById('quickViewModal');
      const modalInstance = bootstrap.Modal.getInstance(modalEl);
      if (modalInstance) modalInstance.hide();
    });
  }

  // Кнопки избранного (сердечко)
  document.querySelectorAll('.favorite-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const icon = btn.querySelector('i');
      if (btn.classList.contains('active')) {
        icon.classList.replace('bi-heart', 'bi-heart-fill');
      } else {
        icon.classList.replace('bi-heart-fill', 'bi-heart');
      }
    });
  });

  // Заполнение модального окна "Быстрый просмотр"
  const quickViewModal = document.getElementById('quickViewModal');
  if (quickViewModal) {
    quickViewModal.addEventListener('show.bs.modal', (event) => {
      const button = event.relatedTarget;
      if (!button) return;

      const title = button.getAttribute('data-title');
      const price = button.getAttribute('data-price');
      const oldPrice = button.getAttribute('data-oldprice');
      const img = button.getAttribute('data-img');
      const desc = button.getAttribute('data-desc');
      const sizes = button.getAttribute('data-sizes');

      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalPrice').textContent = price;
      document.getElementById('modalOldPrice').textContent = oldPrice || '';
      document.getElementById('modalImg').src = img;
      document.getElementById('modalDesc').textContent = desc;
      document.getElementById('modalSizes').textContent = sizes;
    });
  }

  // Ползунок цены
  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  if (priceRange && priceValue) {
    priceRange.addEventListener('input', () => {
      priceValue.textContent = Number(priceRange.value).toLocaleString('ru-RU') + ' ₽';
    });
  }

  // Переключение активного размера в фильтрах
  document.querySelectorAll('.size-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-btn').forEach((b) => {
        b.classList.remove('btn-primary-pink', 'active');
        b.classList.add('btn-outline-secondary');
      });
      btn.classList.remove('btn-outline-secondary');
      btn.classList.add('btn-primary-pink', 'active');
    });
  });

  // Переключение активного цвета в фильтрах
  document.querySelectorAll('.color-swatch').forEach((swatch) => {
    swatch.addEventListener('click', () => {
      document.querySelectorAll('.color-swatch').forEach((s) => s.classList.remove('active'));
      swatch.classList.add('active');
    });
  });
});