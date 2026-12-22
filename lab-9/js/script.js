// ==================== 1. ДАННЫЕ ПРИЛОЖЕНИЯ ====================
const PRODUCTS = [
  {
    id: 1,
    title: "Пальто классическое",
    brand: "Zara",
    category: "women",
    price: 7990,
    oldPrice: 9990,
    badge: "-20%",
    badgeType: "sale",
    rating: 4.8,
    reviews: 120,
    popularity: 100,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Бежевый", hex: "#d6c7b2" },
      { name: "Черный", hex: "#1e293b" },
      { name: "Серый", hex: "#94a3b8" },
      { name: "Коричневый", hex: "#8b5e3c" },
      { name: "Красный", hex: "#b91c1c" }
    ],
    features: ["new", "sale"],
    image: "images/coat-1.jpg",
    images: [
      "images/coat-1.jpg",
      "images/coat-2.jpg",
      "images/coat-3.jpg"
    ],
    description: "Элегантное классическое пальто из качественной шерстяной ткани. Идеально подходит для прохладной погоды.",
    specs: "Состав: 70% шерсть, 30% полиэстер. Подкладка: 100% вискоза. Уход: химчистка."
  },
  {
    id: 2,
    title: "Свитер оверсайз",
    brand: "H&M",
    category: "women",
    price: 3490,
    oldPrice: 4290,
    badge: "Новинка",
    badgeType: "new",
    rating: 4.6,
    reviews: 89,
    popularity: 95,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Синий", hex: "#1d4ed8" },
      { name: "Серый", hex: "#94a3b8" },
      { name: "Бежевый", hex: "#d6c7b2" }
    ],
    features: ["new"],
    image: "images/sweater-1.jpg",
    images: [
      "images/sweater-1.jpg",
      "images/sweater-2.jpg"
    ],
    description: "Мягкий вязаный свитер свободного кроя оверсайз. Согреет в любой день.",
    specs: "Состав: 60% хлопок, 40% акрил."
  },
  {
    id: 3,
    title: "Кроссовки спортивные",
    brand: "Nike",
    category: "shoes",
    price: 8490,
    oldPrice: 9990,
    badge: "-15%",
    badgeType: "sale",
    rating: 4.9,
    reviews: 342,
    popularity: 110,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Белый", hex: "#f8fafc" },
      { name: "Черный", hex: "#1e293b" }
    ],
    features: ["sale", "hit"],
    image: "images/sneakers-1.jpg",
    images: [
      "images/sneakers-1.jpg",
      "images/sneakers-2.jpg"
    ],
    description: "Лёгкие и удобные кроссовки для бега и повседневной носки.",
    specs: "Верх: сетка и экокожа. Подошва: резина."
  },
  {
    id: 4,
    title: "Рюкзак городской",
    brand: "Urban",
    category: "accessories",
    price: 4990,
    oldPrice: null,
    badge: "Хит",
    badgeType: "hit",
    rating: 4.7,
    reviews: 56,
    popularity: 92,
    sizes: ["M", "L"],
    colors: [
      { name: "Черный", hex: "#1e293b" },
      { name: "Серый", hex: "#64748b" }
    ],
    features: ["hit"],
    image: "images/backpack-1.jpg",
    images: [
      "images/backpack-1.jpg"
    ],
    description: "Вместительный городской рюкзак с отделением для ноутбука 15.6\".",
    specs: "Материал: водоотталкивающий полиэстер. Объём: 22 л."
  },
  {
    id: 5,
    title: "Платье летнее",
    brand: "Zara",
    category: "women",
    price: 4990,
    oldPrice: 6990,
    badge: "-30%",
    badgeType: "sale",
    rating: 4.8,
    reviews: 76,
    popularity: 88,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Розовый", hex: "#f472b6" },
      { name: "Белый", hex: "#f8fafc" }
    ],
    features: ["sale", "new"],
    image: "images/dress-1.jpg",
    images: [
      "images/dress-1.jpg"
    ],
    description: "Лёгкое летнее платье с открытыми плечами.",
    specs: "Состав: 100% хлопок."
  },
  {
    id: 6,
    title: "Худи базовое",
    brand: "Uniqlo",
    category: "men",
    price: 3990,
    oldPrice: null,
    badge: "Новинка",
    badgeType: "new",
    rating: 4.5,
    reviews: 98,
    popularity: 90,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Бежевый", hex: "#d6c7b2" },
      { name: "Черный", hex: "#1e293b" },
      { name: "Серый", hex: "#94a3b8" }
    ],
    features: ["new"],
    image: "images/hoodie-1.jpg",
    images: [
      "images/hoodie-1.jpg"
    ],
    description: "Удобное базовое худи из плотного футера с капюшоном.",
    specs: "Состав: 80% хлопок, 20% полиэстер."
  },
  {
    id: 7,
    title: "Джинсы прямые",
    brand: "Levi's",
    category: "men",
    price: 5990,
    oldPrice: 7990,
    badge: "-25%",
    badgeType: "sale",
    rating: 4.6,
    reviews: 67,
    popularity: 85,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Синий", hex: "#3b82f6" },
      { name: "Черный", hex: "#1e293b" }
    ],
    features: ["sale"],
    image: "images/jeans-1.jpg",
    images: [
      "images/jeans-1.jpg"
    ],
    description: "Классические прямые джинсы из плотного денима.",
    specs: "Состав: 99% хлопок, 1% эластан."
  },
  {
    id: 8,
    title: "Юбка плиссированная",
    brand: "Zara",
    category: "women",
    price: 3990,
    oldPrice: 5490,
    badge: "-25%",
    badgeType: "sale",
    rating: 4.4,
    reviews: 45,
    popularity: 80,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Черный", hex: "#1e293b" },
      { name: "Бежевый", hex: "#d6c7b2" }
    ],
    features: ["sale"],
    image: "images/skirt-1.jpg",
    images: [
      "images/skirt-1.jpg"
    ],
    description: "Элегантная плиссированная юбка средней длины.",
    specs: "Состав: 100% полиэстер."
  },
  {
    id: 9,
    title: "Носки базовые (5 пар)",
    brand: "H&M",
    category: "socks",
    price: 690,
    oldPrice: null,
    badge: null,
    badgeType: null,
    rating: 4.7,
    reviews: 210,
    popularity: 75,
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Белый", hex: "#f8fafc" },
      { name: "Черный", hex: "#1e293b" }
    ],
    features: ["hit"],
    image: "images/socks-1.jpg",
    images: [
      "images/socks-1.jpg"
    ],
    description: "Набор базовых хлопковых носков на каждый день (5 пар).",
    specs: "Состав: 78% хлопок, 20% полиамид, 2% эластан."
  },
  {
    id: 10,
    title: "Куртка демисезонная",
    brand: "Uniqlo",
    category: "men",
    price: 9990,
    oldPrice: 12990,
    badge: "-20%",
    badgeType: "sale",
    rating: 4.8,
    reviews: 54,
    popularity: 89,
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Черный", hex: "#1e293b" },
      { name: "Синий", hex: "#1e3a8a" }
    ],
    features: ["sale", "new"],
    image: "images/jacket-1.jpg",
    images: [
      "images/jacket-1.jpg"
    ],
    description: "Лёгкая демисезонная куртка с ветрозащитной мембраной.",
    specs: "Состав: 100% нейлон."
  }
];

const CATEGORY_LABELS = {
  women: "Женская одежда",
  men: "Мужская одежда",
  shoes: "Обувь",
  accessories: "Аксессуары",
  socks: "Носки"
};

const FEATURE_LABELS = {
  new: "Новинки",
  sale: "Со скидкой",
  hit: "Хиты продаж"
};

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const ALL_COLORS = [
  { name: "Черный", hex: "#1e293b" },
  { name: "Белый", hex: "#f8fafc" },
  { name: "Бежевый", hex: "#d6c7b2" },
  { name: "Серый", hex: "#94a3b8" },
  { name: "Синий", hex: "#2563eb" },
  { name: "Красный", hex: "#ef4444" },
  { name: "Розовый", hex: "#f472b6" }
];
const ALL_BRANDS = ["Zara", "H&M", "Nike", "Uniqlo", "Levi's", "Urban"];

// ==================== 2. СОСТОЯНИЕ ====================
const state = {
  products: PRODUCTS,
  cart: [
    { productId: 1, size: "M", color: "Бежевый", quantity: 1 },
    { productId: 2, size: "L", color: "Синий", quantity: 1 },
    { productId: 3, size: "L", color: "Белый", quantity: 1 }
  ],
  favorites: new Set(),
  orders: [],
  activeCategoryTab: "all",
  activeNav: "catalog",
  viewMode: "grid",
  sortBy: "popular",
  promo: { code: "", discountPercent: 0 },
  filters: {
    categories: [],
    sizes: [],
    colors: [],
    brands: [],
    features: [],
    priceMin: 0,
    priceMax: 15000,
    search: ""
  },
  modalProduct: {
    productId: null,
    selectedSize: null,
    selectedColor: null,
    quantity: 1,
    activeImageIndex: 0,
    activeTab: "desc",
    error: ""
  }
};

// ==================== 3. DOM ЭЛЕМЕНТЫ ====================
const el = {
  productsGrid: document.getElementById("productsGrid"),
  foundCount: document.getElementById("foundCount"),
  categoryTabs: document.getElementById("categoryTabs"),
  sortSelect: document.getElementById("sortSelect"),
  gridViewBtn: document.getElementById("gridViewBtn"),
  listViewBtn: document.getElementById("listViewBtn"),

  categoryFilters: document.getElementById("categoryFilters"),
  sizeFilters: document.getElementById("sizeFilters"),
  colorFilters: document.getElementById("colorFilters"),
  brandFilters: document.getElementById("brandFilters"),
  priceMinRange: document.getElementById("priceMinRange"),
  priceMaxRange: document.getElementById("priceMaxRange"),
  priceMinLabel: document.getElementById("priceMinLabel"),
  priceMaxLabel: document.getElementById("priceMaxLabel"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),

  openFiltersModalBtn: document.getElementById("openFiltersModalBtn"),
  filtersModalOverlay: document.getElementById("filtersModalOverlay"),
  closeFiltersModalBtn: document.getElementById("closeFiltersModalBtn"),
  modalCategoryFilters: document.getElementById("modalCategoryFilters"),
  modalSizeFilters: document.getElementById("modalSizeFilters"),
  modalColorFilters: document.getElementById("modalColorFilters"),
  modalBrandFilters: document.getElementById("modalBrandFilters"),
  modalFeatureFilters: document.getElementById("modalFeatureFilters"),
  modalPriceMinRange: document.getElementById("modalPriceMinRange"),
  modalPriceMaxRange: document.getElementById("modalPriceMaxRange"),
  modalPriceMinLabel: document.getElementById("modalPriceMinLabel"),
  modalPriceMaxLabel: document.getElementById("modalPriceMaxLabel"),
  modalResetFiltersBtn: document.getElementById("modalResetFiltersBtn"),
  modalApplyFiltersBtn: document.getElementById("modalApplyFiltersBtn"),

  cartDrawer: document.getElementById("cartDrawer"),
  cartOverlay: document.getElementById("cartOverlay"),
  cartItems: document.getElementById("cartItems"),
  cartDrawerCount: document.getElementById("cartDrawerCount"),
  cartTotalItems: document.getElementById("cartTotalItems"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartDiscount: document.getElementById("cartDiscount"),
  cartTotal: document.getElementById("cartTotal"),
  promoInput: document.getElementById("promoInput"),
  applyPromoBtn: document.getElementById("applyPromoBtn"),
  promoMessage: document.getElementById("promoMessage"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),

  cartCountBadge: document.getElementById("cartCountBadge"),
  favCountBadge: document.getElementById("favCountBadge"),
  navCartBadge: document.getElementById("navCartBadge"),
  searchInput: document.getElementById("searchInput"),
  searchBtn: document.getElementById("searchBtn"),
  pageTitle: document.getElementById("pageTitle"),
  pageSubtitle: document.getElementById("pageSubtitle"),

  productModalOverlay: document.getElementById("productModalOverlay"),
  productModalBody: document.getElementById("productModalBody"),
  closeProductModalBtn: document.getElementById("closeProductModalBtn"),

  sidebar: document.getElementById("sidebar"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  headerCartBtn: document.getElementById("headerCartBtn"),
  headerFavBtn: document.getElementById("headerFavBtn"),
  toastContainer: document.getElementById("toastContainer")
};

// ==================== 4. УТИЛИТЫ ====================
function formatPrice(num) {
  return num.toLocaleString("ru-RU") + " ₽";
}

function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  el.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.25s";
    setTimeout(() => toast.remove(), 250);
  }, 2600);
}

function pluralize(n, forms) {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
}

// ==================== 5. ФИЛЬТРАЦИЯ И СОРТИРОВКА ====================
function getFilteredProducts() {
  const f = state.filters;

  let list = state.products.filter((p) => {
    if (state.activeCategoryTab === "sales" && !p.features.includes("sale")) {
      return false;
    }
    if (
      state.activeCategoryTab !== "all" &&
      state.activeCategoryTab !== "sales" &&
      p.category !== state.activeCategoryTab
    ) {
      return false;
    }

    if (state.activeNav === "favorites" && !state.favorites.has(p.id)) {
      return false;
    }

    if (f.categories.length && !f.categories.includes(p.category)) {
      return false;
    }

    if (f.sizes.length && !p.sizes.some((s) => f.sizes.includes(s))) {
      return false;
    }

    if (f.colors.length && !p.colors.some((c) => f.colors.includes(c.name))) {
      return false;
    }

    if (f.brands.length && !f.brands.includes(p.brand)) {
      return false;
    }

    if (f.features.length && !p.features.some((feat) => f.features.includes(feat))) {
      return false;
    }

    if (p.price < f.priceMin || p.price > f.priceMax) {
      return false;
    }

    if (f.search.trim()) {
      const q = f.search.trim().toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      if (!matchTitle && !matchBrand) return false;
    }

    return true;
  });

  switch (state.sortBy) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "discount":
      list.sort((a, b) => {
        const dA = a.oldPrice ? a.oldPrice - a.price : 0;
        const dB = b.oldPrice ? b.oldPrice - b.price : 0;
        return dB - dA;
      });
      break;
    default:
      list.sort((a, b) => b.popularity - a.popularity);
  }

  return list;
}

// ==================== 6. ОТРИСОВКА КАТАЛОГА ====================
function renderProducts() {
  const list = getFilteredProducts();
  el.foundCount.textContent = `Найдено ${list.length} ${pluralize(list.length, ["товар", "товара", "товаров"])}`;

  el.productsGrid.className = state.viewMode === "list" ? "products-grid list-view" : "products-grid";
  el.productsGrid.innerHTML = "";

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = `
      <h3>Товары не найдены</h3>
      <p>Попробуйте изменить параметры фильтров или поиска.</p>
    `;
    el.productsGrid.appendChild(empty);
    return;
  }

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = product.id;

    const isFav = state.favorites.has(product.id);

    card.innerHTML = `
      <div class="card-image-wrap">
        ${
          product.badge
            ? `<span class="badge ${product.badgeType === "new" ? "new" : product.badgeType === "hit" ? "hit" : ""}">${product.badge}</span>`
            : ""
        }
        <button class="fav-btn ${isFav ? "active" : ""}" data-action="toggle-fav" title="В избранное" type="button">
          ${isFav ? "♥" : "♡"}
        </button>
        <img class="card-image" src="${product.image}" alt="${product.title}" loading="lazy" data-action="open-modal">
      </div>
      <div class="card-body">
        <h3 class="card-title" data-action="open-modal">${product.title}</h3>
        <p class="card-brand">${product.brand}</p>
        <div class="card-price-row">
          <span class="card-price">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="card-old-price">${formatPrice(product.oldPrice)}</span>` : ""}
        </div>
        <div class="card-rating">
          <span class="star">★</span> ${product.rating} (${product.reviews})
        </div>
        <div class="card-actions">
          <button class="btn-primary btn-block" data-action="add-to-cart" type="button">🛒 В корзину</button>
        </div>
      </div>
    `;

    el.productsGrid.appendChild(card);
  });
}

// ==================== 7. ОТРИСОВКА ФИЛЬТРОВ ====================
function renderFilterControls() {
  const catHtml = Object.entries(CATEGORY_LABELS)
    .map(
      ([key, label]) => `
      <label class="checkbox-label">
        <input type="checkbox" data-filter="category" value="${key}" ${
        state.filters.categories.includes(key) ? "checked" : ""
      }>
        <span>${label}</span>
      </label>`
    )
    .join("");
  el.categoryFilters.innerHTML = catHtml;
  el.modalCategoryFilters.innerHTML = catHtml;

  const sizeHtml = ALL_SIZES.map(
    (size) => `
    <button class="size-chip ${state.filters.sizes.includes(size) ? "active" : ""}" data-filter="size" data-value="${size}" type="button">
      ${size}
    </button>`
  ).join("");
  el.sizeFilters.innerHTML = sizeHtml;
  el.modalSizeFilters.innerHTML = sizeHtml;

  const colorHtml = ALL_COLORS.map(
    (c) => `
    <button class="color-swatch ${state.filters.colors.includes(c.name) ? "active" : ""}" 
      data-filter="color" data-value="${c.name}" 
      style="background:${c.hex}" title="${c.name}" type="button">
    </button>`
  ).join("");
  el.colorFilters.innerHTML = colorHtml;
  el.modalColorFilters.innerHTML = colorHtml;

  const brandHtml = ALL_BRANDS.map(
    (b) => `
    <label class="checkbox-label">
      <input type="checkbox" data-filter="brand" value="${b}" ${
      state.filters.brands.includes(b) ? "checked" : ""
    }>
      <span>${b}</span>
    </label>`
  ).join("");
  el.brandFilters.innerHTML = brandHtml;
  el.modalBrandFilters.innerHTML = brandHtml;

  el.modalFeatureFilters.innerHTML = Object.entries(FEATURE_LABELS)
    .map(
      ([key, label]) => `
      <label class="checkbox-label">
        <input type="checkbox" data-filter="feature" value="${key}" ${
        state.filters.features.includes(key) ? "checked" : ""
      }>
        <span>${label}</span>
      </label>`
    )
    .join("");

  syncPriceUI();
}

function syncPriceUI() {
  el.priceMinRange.value = state.filters.priceMin;
  el.priceMaxRange.value = state.filters.priceMax;
  el.priceMinLabel.textContent = formatPrice(state.filters.priceMin);
  el.priceMaxLabel.textContent = formatPrice(state.filters.priceMax);

  el.modalPriceMinRange.value = state.filters.priceMin;
  el.modalPriceMaxRange.value = state.filters.priceMax;
  el.modalPriceMinLabel.textContent = formatPrice(state.filters.priceMin);
  el.modalPriceMaxLabel.textContent = formatPrice(state.filters.priceMax);
}

// ==================== 8. КОРЗИНА ====================
function getCartDetails() {
  let totalItems = 0;
  let subtotal = 0;

  const items = state.cart
    .map((item) => {
      const product = state.products.find((p) => p.id === item.productId);
      if (!product) return null;
      const lineTotal = product.price * item.quantity;
      totalItems += item.quantity;
      subtotal += lineTotal;
      return { ...item, product, lineTotal };
    })
    .filter(Boolean);

  const discount = Math.round((subtotal * state.promo.discountPercent) / 100);
  const total = subtotal - discount;

  return { items, totalItems, subtotal, discount, total };
}

function renderCart() {
  const { items, totalItems, subtotal, discount, total } = getCartDetails();

  el.cartCountBadge.textContent = totalItems;
  el.navCartBadge.textContent = totalItems;
  el.cartDrawerCount.textContent = totalItems;
  el.cartTotalItems.textContent = totalItems;

  el.cartSubtotal.textContent = formatPrice(subtotal);
  el.cartDiscount.textContent = `- ${formatPrice(discount)}`;
  el.cartTotal.textContent = formatPrice(total);

  if (!items.length) {
    el.cartItems.innerHTML = `
      <div class="empty-state" style="border:none; padding: 30px 10px;">
        <p>Корзина пуста</p>
      </div>
    `;
    return;
  }

  el.cartItems.innerHTML = items
    .map(
      (item) => `
      <div class="cart-item" data-product-id="${item.product.id}" data-size="${item.size}" data-color="${item.color}">
        <img class="cart-item-img" src="${item.product.image}" alt="${item.product.title}">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.product.title}</div>
          <div class="cart-item-meta">${item.product.brand} · ${item.color} · ${item.size}</div>
          <div class="cart-item-row">
            <div class="qty-control">
              <button class="qty-btn" data-cart-action="dec" ${item.quantity <= 1 ? "disabled" : ""}>−</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn" data-cart-action="inc">+</button>
            </div>
            <span class="cart-item-price">${formatPrice(item.lineTotal)}</span>
            <button class="remove-item-btn" data-cart-action="remove" title="Удалить">✕</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function addToCart(productId, size, color, quantity = 1) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) {
    showToast("Товар не найден", "error");
    return;
  }

  const chosenSize = size || product.sizes[1] || product.sizes[0];
  const chosenColor = color || product.colors[0].name;

  const existing = state.cart.find(
    (i) => i.productId === productId && i.size === chosenSize && i.color === chosenColor
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({
      productId,
      size: chosenSize,
      color: chosenColor,
      quantity
    });
  }

  renderCart();
  showToast(`«${product.title}» добавлен в корзину`, "success");
}

function openCart() {
  el.cartDrawer.classList.add("open");
  el.cartOverlay.classList.add("open");
}

function closeCart() {
  el.cartDrawer.classList.remove("open");
  el.cartOverlay.classList.remove("open");
}

// ==================== 9. МОДАЛЬНОЕ ОКНО ТОВАРА ====================
function openProductModal(productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;

  state.modalProduct = {
    productId,
    selectedSize: null,
    selectedColor: product.colors[0].name,
    quantity: 1,
    activeImageIndex: 0,
    activeTab: "desc",
    error: ""
  };

  renderProductModal();
  el.productModalOverlay.classList.add("open");
}

function closeProductModal() {
  el.productModalOverlay.classList.remove("open");
}

function renderProductModal() {
  const mp = state.modalProduct;
  const product = state.products.find((p) => p.id === mp.productId);
  if (!product) return;

  const images = product.images && product.images.length ? product.images : [product.image];
  const currentImg = images[mp.activeImageIndex] || images[0];

  const thumbsHtml = images
    .map(
      (img, idx) => `
      <img src="${img}" class="thumb-img ${idx === mp.activeImageIndex ? "active" : ""}" 
        data-modal-action="thumb" data-index="${idx}" alt="${product.title}">
    `
    )
    .join("");

  const colorsHtml = product.colors
    .map(
      (c) => `
      <button class="color-swatch ${mp.selectedColor === c.name ? "active" : ""}" 
        data-modal-action="color" data-value="${c.name}" 
        style="background:${c.hex}" title="${c.name}" type="button"></button>
    `
    )
    .join("");

  const sizesHtml = product.sizes
    .map(
      (s) => `
      <button class="size-chip ${mp.selectedSize === s ? "active" : ""}" 
        data-modal-action="size" data-value="${s}" type="button">${s}</button>
    `
    )
    .join("");

  let tabContent = "";
  if (mp.activeTab === "desc") tabContent = product.description;
  else if (mp.activeTab === "specs") tabContent = product.specs;
  else tabContent = `Отзывов: ${product.reviews}. Средняя оценка: ★ ${product.rating} из 5.`;

  el.productModalBody.innerHTML = `
    <div class="modal-gallery">
      <div class="thumb-list">${thumbsHtml}</div>
      <img src="${currentImg}" alt="${product.title}" class="modal-main-img">
    </div>
    <div class="modal-info">
      <h2>${product.title}</h2>
      <div class="modal-brand">${product.brand} · ★ ${product.rating} (${product.reviews} отзывов)</div>
      <div class="modal-price-row">
        <span class="modal-price">${formatPrice(product.price)}</span>
        ${product.oldPrice ? `<span class="modal-old-price">${formatPrice(product.oldPrice)}</span>` : ""}
        ${product.badge ? `<span class="badge ${product.badgeType === "new" ? "new" : ""}" style="position:static">${product.badge}</span>` : ""}
      </div>

      <div class="option-block">
        <label>Цвет: <strong>${mp.selectedColor}</strong></label>
        <div class="color-list">${colorsHtml}</div>
      </div>

      <div class="option-block">
        <label>Размер</label>
        <div class="size-grid">${sizesHtml}</div>
      </div>

      <div class="modal-error" id="modalProductError">${mp.error}</div>

      <div class="modal-buy-row">
        <div class="qty-control">
          <button class="qty-btn" data-modal-action="qty-dec" ${mp.quantity <= 1 ? "disabled" : ""}>−</button>
          <span class="qty-val">${mp.quantity}</span>
          <button class="qty-btn" data-modal-action="qty-inc">+</button>
        </div>
        <button class="btn-primary" style="flex:1" data-modal-action="add-to-cart">🛒 В корзину</button>
      </div>

      <div class="modal-tabs">
        <button class="modal-tab ${mp.activeTab === "desc" ? "active" : ""}" data-modal-action="tab" data-tab="desc">Описание</button>
        <button class="modal-tab ${mp.activeTab === "specs" ? "active" : ""}" data-modal-action="tab" data-tab="specs">Характеристики</button>
        <button class="modal-tab ${mp.activeTab === "reviews" ? "active" : ""}" data-modal-action="tab" data-tab="reviews">Отзывы (${product.reviews})</button>
      </div>
      <div class="modal-tab-content">${tabContent}</div>
    </div>
  `;
}

// ==================== 10. НАВИГАЦИЯ И СОСТОЯНИЯ ====================
function setActiveNav(navKey) {
  state.activeNav = navKey;

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === navKey);
  });
  document.querySelectorAll(".mobile-nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === navKey);
  });

  if (navKey === "cart") {
    openCart();
    return;
  }

  if (navKey === "favorites") {
    el.pageTitle.textContent = "Избранное";
    el.pageSubtitle.textContent = "Сохранённые товары";
    renderProducts();
    return;
  }

  if (navKey === "orders") {
    renderOrdersView();
    return;
  }

  if (navKey === "profile" || navKey === "settings") {
    el.pageTitle.textContent = navKey === "profile" ? "Профиль" : "Настройки";
    el.pageSubtitle.textContent = "Раздел в разработке";
    el.productsGrid.innerHTML = `
      <div class="empty-state">
        <h3>${navKey === "profile" ? "Личный кабинет" : "Настройки магазина"}</h3>
        <p>Демонстрационный раздел клиентского приложения.</p>
      </div>
    `;
    el.foundCount.textContent = "";
    return;
  }

  if (navKey === "sales") {
    state.activeCategoryTab = "sales";
    el.pageTitle.textContent = "Магазин одежды";
    el.pageSubtitle.textContent = "Товары со скидкой";
    renderProducts();
    return;
  }

  el.pageTitle.textContent = "Магазин одежды";
  el.pageSubtitle.textContent = "Стильные образы для любого случая";
  renderProducts();
}

function renderOrdersView() {
  el.pageTitle.textContent = "Мои заказы";
  el.pageSubtitle.textContent = "История оформленных покупок";
  el.foundCount.textContent = `Всего заказов: ${state.orders.length}`;

  if (!state.orders.length) {
    el.productsGrid.innerHTML = `
      <div class="empty-state">
        <h3>Заказов пока нет</h3>
        <p>Добавьте товары в корзину и оформите первый заказ.</p>
      </div>
    `;
    return;
  }

  el.productsGrid.innerHTML = state.orders
    .map(
      (order) => `
      <div class="product-card" style="grid-column: 1 / -1; padding: 16px;">
        <h3>Заказ №${order.id} от ${order.date}</h3>
        <p style="color:var(--text-muted); margin:6px 0;">Товаров: ${order.count} · Сумма: <strong>${formatPrice(order.total)}</strong></p>
        <div style="font-size:13px; color:var(--text-muted);">${order.summary}</div>
      </div>
    `
    )
    .join("");
}

// ==================== 11. ОБРАБОТЧИКИ СОБЫТИЙ ====================
el.productsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".product-card");
  if (!card) return;
  const productId = Number(card.dataset.id);
  const actionEl = e.target.closest("[data-action]");
  const action = actionEl?.dataset.action;

  if (action === "toggle-fav") {
    e.stopPropagation();
    if (state.favorites.has(productId)) {
      state.favorites.delete(productId);
      showToast("Удалено из избранного");
    } else {
      state.favorites.add(productId);
      showToast("Добавлено в избранное", "success");
    }
    el.favCountBadge.textContent = state.favorites.size;
    renderProducts();
  } else if (action === "add-to-cart") {
    addToCart(productId);
  } else if (action === "open-modal") {
    openProductModal(productId);
  }
});

el.sortSelect.addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  renderProducts();
});

el.gridViewBtn.addEventListener("click", () => {
  state.viewMode = "grid";
  el.gridViewBtn.classList.add("active");
  el.listViewBtn.classList.remove("active");
  renderProducts();
});

el.listViewBtn.addEventListener("click", () => {
  state.viewMode = "list";
  el.listViewBtn.classList.add("active");
  el.gridViewBtn.classList.remove("active");
  renderProducts();
});

el.categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;

  state.activeCategoryTab = btn.dataset.category;
  state.activeNav = "catalog";

  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  renderProducts();
});

function handleSearch() {
  state.filters.search = el.searchInput.value;
  state.activeNav = "catalog";
  renderProducts();
}

el.searchBtn.addEventListener("click", handleSearch);
el.searchInput.addEventListener("input", handleSearch);

function handleFilterClick(e) {
  const target = e.target.closest("[data-filter]");
  if (!target) return;

  const type = target.dataset.filter;
  if (type === "size" || type === "color") {
    const val = target.dataset.value;
    const arr = type === "size" ? state.filters.sizes : state.filters.colors;
    const idx = arr.indexOf(val);
    if (idx >= 0) arr.splice(idx, 1);
    else arr.push(val);

    renderFilterControls();
    renderProducts();
  }
}

document.querySelector(".filters-sidebar").addEventListener("click", handleFilterClick);
document.querySelector(".modal-filters-body").addEventListener("click", handleFilterClick);

function handleFilterChange(e) {
  const input = e.target.closest("input[data-filter]");
  if (!input) return;

  const type = input.dataset.filter;
  const val = input.value;
  const map = {
    category: state.filters.categories,
    brand: state.filters.brands,
    feature: state.filters.features
  };
  const arr = map[type];
  if (!arr) return;

  if (input.checked) {
    if (!arr.includes(val)) arr.push(val);
  } else {
    const idx = arr.indexOf(val);
    if (idx >= 0) arr.splice(idx, 1);
  }

  renderFilterControls();
  renderProducts();
}

document.querySelector(".filters-sidebar").addEventListener("change", handleFilterChange);
document.querySelector(".modal-filters-body").addEventListener("change", handleFilterChange);

function updatePrice(minVal, maxVal) {
  let min = Number(minVal);
  let max = Number(maxVal);

  if (min > max) {
    [min, max] = [max, min];
  }

  state.filters.priceMin = min;
  state.filters.priceMax = max;
  syncPriceUI();
  renderProducts();
}

el.priceMinRange.addEventListener("input", () => updatePrice(el.priceMinRange.value, el.priceMaxRange.value));
el.priceMaxRange.addEventListener("input", () => updatePrice(el.priceMinRange.value, el.priceMaxRange.value));
el.modalPriceMinRange.addEventListener("input", () => updatePrice(el.modalPriceMinRange.value, el.modalPriceMaxRange.value));
el.modalPriceMaxRange.addEventListener("input", () => updatePrice(el.modalPriceMinRange.value, el.modalPriceMaxRange.value));

function resetFilters() {
  state.filters = {
    categories: [],
    sizes: [],
    colors: [],
    brands: [],
    features: [],
    priceMin: 0,
    priceMax: 15000,
    search: ""
  };
  state.activeCategoryTab = "all";
  el.searchInput.value = "";
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.category === "all");
  });
  renderFilterControls();
  renderProducts();
  showToast("Фильтры сброшены");
}

el.resetFiltersBtn.addEventListener("click", resetFilters);
el.modalResetFiltersBtn.addEventListener("click", resetFilters);

el.openFiltersModalBtn.addEventListener("click", () => {
  el.filtersModalOverlay.classList.add("open");
});

el.closeFiltersModalBtn.addEventListener("click", () => {
  el.filtersModalOverlay.classList.remove("open");
});

el.modalApplyFiltersBtn.addEventListener("click", () => {
  el.filtersModalOverlay.classList.remove("open");
  showToast("Фильтры применены", "success");
});

el.headerCartBtn.addEventListener("click", openCart);
el.closeCartBtn.addEventListener("click", closeCart);
el.cartOverlay.addEventListener("click", closeCart);

el.cartItems.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cart-action]");
  if (!btn) return;

  const itemEl = btn.closest(".cart-item");
  const productId = Number(itemEl.dataset.productId);
  const size = itemEl.dataset.size;
  const color = itemEl.dataset.color;
  const action = btn.dataset.cartAction;

  const idx = state.cart.findIndex(
    (i) => i.productId === productId && i.size === size && i.color === color
  );
  if (idx === -1) return;

  if (action === "inc") {
    state.cart[idx].quantity += 1;
  } else if (action === "dec") {
    if (state.cart[idx].quantity > 1) {
      state.cart[idx].quantity -= 1;
    }
  } else if (action === "remove") {
    state.cart.splice(idx, 1);
    showToast("Товар удалён из корзины");
  }

  renderCart();
});

el.applyPromoBtn.addEventListener("click", () => {
  const code = el.promoInput.value.trim().toUpperCase();

  if (!code) {
    state.promo = { code: "", discountPercent: 0 };
    el.promoMessage.textContent = "Введите промокод";
    el.promoMessage.className = "promo-message error";
    renderCart();
    return;
  }

  if (code === "SALE10") {
    state.promo = { code, discountPercent: 10 };
    el.promoMessage.textContent = "Промокод SALE10 применён (-10%)";
    el.promoMessage.className = "promo-message success";
    showToast("Промокод применён: скидка 10%", "success");
  } else if (code === "CLOTH15") {
    state.promo = { code, discountPercent: 15 };
    el.promoMessage.textContent = "Промокод CLOTH15 применён (-15%)";
    el.promoMessage.className = "promo-message success";
    showToast("Промокод применён: скидка 15%", "success");
  } else {
    state.promo = { code: "", discountPercent: 0 };
    el.promoMessage.textContent = "Неверный промокод";
    el.promoMessage.className = "promo-message error";
  }

  renderCart();
});

el.checkoutBtn.addEventListener("click", () => {
  const { items, totalItems, total } = getCartDetails();

  if (!items.length) {
    showToast("Корзина пуста — добавьте товары перед оформлением", "error");
    return;
  }

  const summary = items.map((i) => `${i.product.title} (${i.quantity} шт.)`).join(", ");
  state.orders.push({
    id: Math.floor(1000 + Math.random() * 9000),
    date: new Date().toLocaleDateString("ru-RU"),
    count: totalItems,
    total,
    summary
  });

  state.cart = [];
  state.promo = { code: "", discountPercent: 0 };
  el.promoInput.value = "";
  el.promoMessage.textContent = "";
  renderCart();
  closeCart();
  showToast("Заказ успешно оформлен!", "success");
});

el.closeProductModalBtn.addEventListener("click", closeProductModal);
el.productModalOverlay.addEventListener("click", (e) => {
  if (e.target === el.productModalOverlay) closeProductModal();
});

el.productModalBody.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-modal-action]");
  if (!btn) return;

  const action = btn.dataset.modalAction;
  const mp = state.modalProduct;
  const product = state.products.find((p) => p.id === mp.productId);
  if (!product) return;

  if (action === "thumb") {
    mp.activeImageIndex = Number(btn.dataset.index);
    renderProductModal();
  } else if (action === "color") {
    mp.selectedColor = btn.dataset.value;
    renderProductModal();
  } else if (action === "size") {
    mp.selectedSize = btn.dataset.value;
    mp.error = "";
    renderProductModal();
  } else if (action === "qty-inc") {
    mp.quantity += 1;
    renderProductModal();
  } else if (action === "qty-dec") {
    if (mp.quantity > 1) {
      mp.quantity -= 1;
      renderProductModal();
    }
  } else if (action === "tab") {
    mp.activeTab = btn.dataset.tab;
    renderProductModal();
  } else if (action === "add-to-cart") {
    if (!mp.selectedSize) {
      mp.error = "Пожалуйста, выберите размер перед добавлением в корзину";
      renderProductModal();
      return;
    }
    addToCart(mp.productId, mp.selectedSize, mp.selectedColor, mp.quantity);
    closeProductModal();
  }
});

document.querySelectorAll(".nav-item, .mobile-nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    setActiveNav(btn.dataset.nav);
    el.sidebar.classList.remove("open");
  });
});

el.headerFavBtn.addEventListener("click", () => setActiveNav("favorites"));

el.mobileMenuBtn.addEventListener("click", () => {
  el.sidebar.classList.toggle("open");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCart();
    closeProductModal();
    el.filtersModalOverlay.classList.remove("open");
    el.sidebar.classList.remove("open");
  }
});

// ==================== 12. ИНИЦИАЛИЗАЦИЯ ====================
function init() {
  renderFilterControls();
  renderProducts();
  renderCart();
  el.favCountBadge.textContent = state.favorites.size;
}

init();