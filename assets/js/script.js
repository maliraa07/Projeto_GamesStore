const CART_KEY = "gamestore_cart";
const USERS_KEY = "gamestore_users";
const CURRENT_USER_KEY = "gamestore_current_user";
const CART_COUPON_KEY = "gamestore_coupon";
const THEME_KEY = "gamestore_theme";
const ORDERS_KEY = "gamestore_orders";
const FAVORITES_KEY = "gamestore_favorites";

const IS_PAGES_DIR = window.location.pathname.includes("/pages/");
const ROUTES = {
  index: IS_PAGES_DIR ? "../index.html" : "index.html",
  login: IS_PAGES_DIR ? "login.html" : "pages/login.html",
  cadastro: IS_PAGES_DIR ? "cadastro.html" : "pages/cadastro.html",
  carrinho: IS_PAGES_DIR ? "carrinho.html" : "pages/carrinho.html",
  shop: IS_PAGES_DIR ? "shop.html" : "pages/shop.html",
  details: IS_PAGES_DIR ? "shop-details.html" : "pages/shop-details.html",
  contact: IS_PAGES_DIR ? "contact.html" : "pages/contact.html",
  checkout: IS_PAGES_DIR ? "checkout.html" : "pages/checkout.html",
  account: IS_PAGES_DIR ? "account.html" : "pages/account.html"
};

const PRODUCT_CATALOG = [
  { id: 1, name: "Turbo Night Racer", genre: "Corrida", platform: "PC/Console", price: 149.9, image: "https://images.pexels.com/photos/7915577/pexels-photo-7915577.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Corrida arcade em pistas neon.", badge: "Popular" },
  { id: 2, name: "Warzone Legacy", genre: "FPS", platform: "PC/Console", price: 199.9, image: "https://images.pexels.com/photos/7915285/pexels-photo-7915285.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Combate tatico com modo coop.", badge: "Competitivo" },
  { id: 3, name: "Legends of Arkan", genre: "RPG", platform: "PC", price: 249.9, image: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Mundo aberto com missoes epicas.", badge: "Novo" },
  { id: 4, name: "Champions Football 26", genre: "Esporte", platform: "Console", price: 289.9, image: "https://images.pexels.com/photos/3945659/pexels-photo-3945659.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Simulador de futebol da nova geracao.", badge: "Top venda" },
  { id: 5, name: "Ghost Strike", genre: "Acao", platform: "PC/Console", price: 179.9, image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Acao furtiva com combate intenso.", badge: "Promo" },
  { id: 6, name: "Sky Realms Online", genre: "RPG", platform: "PC", price: 139.9, image: "https://images.pexels.com/photos/7915437/pexels-photo-7915437.jpeg?auto=compress&cs=tinysrgb&w=800", description: "MMORPG com raids e guildas.", badge: "Online" },
  { id: 7, name: "Urban Drift League", genre: "Corrida", platform: "Console", price: 159.9, image: "https://images.pexels.com/photos/163016/city-cars-traffic-lights-163016.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Drift noturno e customizacao extrema.", badge: "Hot" },
  { id: 8, name: "Shadow Battalion", genre: "FPS", platform: "PC", price: 229.9, image: "https://images.pexels.com/photos/3278749/pexels-photo-3278749.jpeg?auto=compress&cs=tinysrgb&w=800", description: "FPS militar com campanha cinematica.", badge: "AAA" },
  { id: 9, name: "Street Hoops Pro", genre: "Esporte", platform: "PC/Console", price: 119.9, image: "https://images.pexels.com/photos/2834917/pexels-photo-2834917.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Basquete arcade com jogadas insanas.", badge: "Promo" },
  { id: 10, name: "Eternal Dynasty", genre: "RPG", platform: "Console", price: 259.9, image: "https://images.pexels.com/photos/7915527/pexels-photo-7915527.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Narrativa profunda e batalhas estrategicas.", badge: "Lancamento" },
  { id: 11, name: "Neon Havoc", genre: "Acao", platform: "PC", price: 169.9, image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Combate rapido em cidade cyberpunk.", badge: "Destaque" },
  { id: 12, name: "Counter Pulse", genre: "FPS", platform: "Console", price: 189.9, image: "https://images.pexels.com/photos/7915230/pexels-photo-7915230.jpeg?auto=compress&cs=tinysrgb&w=800", description: "Partidas ranked com balanceamento competitivo.", badge: "Esports" }
];

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getCoupon() {
  return JSON.parse(localStorage.getItem(CART_COUPON_KEY) || "null");
}

function saveCoupon(coupon) {
  if (!coupon) {
    localStorage.removeItem(CART_COUPON_KEY);
    return;
  }
  localStorage.setItem(CART_COUPON_KEY, JSON.stringify(coupon));
}

function getOrders() {
  return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function getFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
}

function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function buildRatingStarsMarkup(count = 5) {
  const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 21l1.1-6.5L2.6 9.8l6.5-.9z"></path></svg>';
  return Array.from({ length: count }, () => star).join("");
}

function getShopCardIconMarkup(genre) {
  const iconMap = {
    RPG: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 5 3.4 8.4 7 10 3.6-1.6 7-5 7-10V6z"></path><path d="m9.5 12 2 2 3-3"></path></svg>',
    FPS: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2"></path></svg>',
    Esporte: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m12 8 2 1.5-.7 2.4h-2.6L10 9.5z"></path><path d="m7 11 3 1.5M14 12.5 17 11M8.6 16l2.2-1.6h2.4L15.4 16"></path></svg>',
    Corrida: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 14h14l2-3h2v5h-2a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H3z"></path><path d="M6 14 8 9h5l2 5"></path></svg>',
    Acao: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 5 13h6l-1 9 8-11h-6z"></path></svg>'
  };
  return iconMap[genre] || iconMap.Acao;
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count-badge");
  if (!badge) return;
  const quantity = getCart().reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = quantity;
}

function updateFavoriteButtons() {
  const favorites = getFavorites();
  document.querySelectorAll(".favorite-btn").forEach((button) => {
    const id = Number(button.dataset.id);
    const isFavorite = favorites.includes(id);
    button.classList.toggle("is-favorite", isFavorite);
    button.innerHTML = isFavorite ? "♥" : "♡";
  });
}

function addToCart(product) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === product.id);
  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
  updateCartBadge();
  showToast("success", `${product.name} foi adicionado ao carrinho!`);
}

function bindAddToCartButtons() {
  const buttons = document.querySelectorAll(".add-to-cart");
  if (!buttons.length) return;
  buttons.forEach((button) => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => {
      addToCart({
        id: Number(button.dataset.id),
        name: button.dataset.name,
        price: Number(button.dataset.price)
      });
    });
  });
}

function bindFavoriteButtons() {
  const buttons = document.querySelectorAll(".favorite-btn");
  if (!buttons.length) return;
  buttons.forEach((button) => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      const favorites = getFavorites();
      const exists = favorites.includes(id);
      const updated = exists ? favorites.filter((item) => item !== id) : [...favorites, id];
      saveFavorites(updated);
      updateFavoriteButtons();
      showToast("success", exists ? "Removido dos favoritos." : "Adicionado aos favoritos.");
      renderAccountPage();
    });
  });
  updateFavoriteButtons();
}

function getActiveGenre() {
  const active = document.querySelector("#genre-filters .chip.active");
  return active ? active.dataset.filter || "all" : "all";
}

function buildProductCard(product) {
  const detailsHref = `${ROUTES.details}?id=${product.id}`;
  return `
    <article class="card reveal-on-scroll">
      <a href="${detailsHref}">
        <img src="${product.image}" alt="Capa do jogo ${product.name}" loading="lazy" decoding="async">
      </a>
      <div class="card-body">
        <div class="card-headline">
          <span class="card-badge">${product.badge}</span>
          <div class="card-headline-actions">
            <span class="card-platform">${product.platform}</span>
            <button class="favorite-btn" data-id="${product.id}" aria-label="Favoritar jogo">♡</button>
          </div>
        </div>
        <h3><a href="${detailsHref}">${product.name}</a></h3>
        <p class="card-description">${product.description}</p>
        <div class="meta">
          <span>${product.genre}</span>
          <span>Entrega imediata</span>
          <span>Key oficial</span>
        </div>
        <div class="card-footer">
          <strong>${formatBRL(product.price)}</strong>
          <button class="btn btn-small add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">Adicionar</button>
        </div>
      </div>
    </article>
  `;
}

function buildShopCard(product) {
  const detailsHref = `${ROUTES.details}?id=${product.id}`;
  const mediaClassMap = {
    RPG: "card-media-rpg",
    FPS: "card-media-fps",
    Esporte: "card-media-sport",
    Corrida: "card-media-race",
    Acao: "card-media-action"
  };
  const mediaClass = mediaClassMap[product.genre] || "card-media-action";
  return `
    <article class="card reveal-on-scroll">
      <a href="${detailsHref}" class="card-media ${mediaClass}" aria-label="Ver detalhes de ${product.name}">
        ${getShopCardIconMarkup(product.genre)}
      </a>
      <div class="card-body">
        <div class="card-headline">
          <span class="card-badge">${product.badge}</span>
          <div class="card-headline-actions">
            <span class="card-platform">${product.platform}</span>
            <button class="favorite-btn" data-id="${product.id}" aria-label="Favoritar jogo">♡</button>
          </div>
        </div>
        <h3><a href="${detailsHref}">${product.name}</a></h3>
        <p class="card-description">${product.description}</p>
        <div class="meta">
          <span>${product.genre}</span>
          <span>Entrega imediata</span>
          <span>Suporte 24/7</span>
        </div>
        <div class="card-footer">
          <strong>${formatBRL(product.price)}</strong>
          <button class="btn btn-small add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">Adicionar</button>
        </div>
      </div>
    </article>
  `;
}

function getFilteredProducts() {
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const search = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const sortValue = sortSelect ? sortSelect.value : "featured";
  const activeGenre = getActiveGenre();

  const filtered = PRODUCT_CATALOG.filter((product) => {
    const matchesGenre = activeGenre === "all" || product.genre === activeGenre;
    const searchable = `${product.name} ${product.genre} ${product.platform}`.toLowerCase();
    return matchesGenre && (!search || searchable.includes(search));
  });

  if (sortValue === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortValue === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sortValue === "name-asc") filtered.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

  return filtered;
}

function renderCatalog() {
  const grid = document.getElementById("products-grid");
  const emptyState = document.getElementById("empty-catalog");
  if (!grid || !emptyState) return;

  grid.innerHTML = '<div class="skeleton-card"></div><div class="skeleton-card"></div><div class="skeleton-card"></div><div class="skeleton-card"></div>';

  const products = getFilteredProducts();
  window.setTimeout(() => {
    grid.innerHTML = products.map((product) => buildProductCard(product)).join("");
    emptyState.classList.toggle("hidden", products.length > 0);
    bindAddToCartButtons();
    bindFavoriteButtons();
    initScrollReveal();
  }, 220);
}

function bindCatalogFilters() {
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const chips = document.querySelectorAll("#genre-filters .chip");
  if (!searchInput || !sortSelect || !chips.length) return;

  searchInput.addEventListener("input", renderCatalog);
  sortSelect.addEventListener("change", renderCatalog);
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((item) => item.classList.remove("active"));
      chip.classList.add("active");
      renderCatalog();
    });
  });
}

function getActiveShopGenre() {
  const active = document.querySelector("[data-shop-filter].active");
  return active ? active.dataset.shopFilter || "all" : "all";
}

function getActiveMaxPrice() {
  const active = document.querySelector(".price-filter.active");
  return active ? Number(active.dataset.maxPrice || 1000) : 1000;
}

function getFilteredShopProducts() {
  const searchInput = document.getElementById("shop-search-input");
  const sortSelect = document.getElementById("shop-sort-select");
  const search = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const sortValue = sortSelect ? sortSelect.value : "featured";
  const genre = getActiveShopGenre();
  const maxPrice = getActiveMaxPrice();

  const filtered = PRODUCT_CATALOG.filter((product) => {
    const matchesGenre = genre === "all" || product.genre === genre;
    const matchesPrice = product.price <= maxPrice;
    const searchable = `${product.name} ${product.genre} ${product.platform}`.toLowerCase();
    return matchesGenre && matchesPrice && (!search || searchable.includes(search));
  });

  if (sortValue === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortValue === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sortValue === "name-asc") filtered.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

  return filtered;
}

function renderShopPage() {
  const grid = document.getElementById("shop-grid");
  const emptyState = document.getElementById("empty-shop");
  const resultsCount = document.getElementById("shop-results-count");
  if (!grid || !emptyState) return;
  grid.innerHTML = '<div class="skeleton-card"></div><div class="skeleton-card"></div><div class="skeleton-card"></div><div class="skeleton-card"></div>';
  const products = getFilteredShopProducts();
  window.setTimeout(() => {
    grid.innerHTML = products.map((product) => buildShopCard(product)).join("");
    emptyState.classList.toggle("hidden", products.length > 0);
    if (resultsCount) {
      const label = products.length === 1 ? "resultado" : "resultados";
      resultsCount.textContent = `${products.length} ${label}`;
    }
    bindAddToCartButtons();
    bindFavoriteButtons();
    initScrollReveal();
  }, 220);
}

function bindShopFilters() {
  const searchInput = document.getElementById("shop-search-input");
  const sortSelect = document.getElementById("shop-sort-select");
  const genreButtons = document.querySelectorAll("[data-shop-filter]");
  const priceButtons = document.querySelectorAll(".price-filter");
  const clearButton = document.getElementById("shop-clear-filters");
  if (!searchInput || !sortSelect) return;

  searchInput.addEventListener("input", renderShopPage);
  sortSelect.addEventListener("change", renderShopPage);

  genreButtons.forEach((button) => {
    button.addEventListener("click", () => {
      genreButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderShopPage();
    });
  });

  priceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      priceButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderShopPage();
    });
  });

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      searchInput.value = "";
      sortSelect.value = "featured";
      genreButtons.forEach((item) => item.classList.remove("active"));
      priceButtons.forEach((item) => item.classList.remove("active"));
      const defaultGenre = document.querySelector("[data-shop-filter='all']");
      const defaultPrice = document.querySelector(".price-filter[data-max-price='1000']");
      if (defaultGenre) defaultGenre.classList.add("active");
      if (defaultPrice) defaultPrice.classList.add("active");
      renderShopPage();
    });
  }
}

function getPromotionsCatalog() {
  return PRODUCT_CATALOG.slice(0, 8).map((product, index) => {
    const percent = 18 + (index % 4) * 7;
    const originalPrice = Number((product.price * (1 + percent / 100)).toFixed(2));
    const stockLeft = 5 + ((index * 3) % 17);
    const soldCount = 120 + index * 37;
    return { ...product, percent, originalPrice, stockLeft, soldCount };
  });
}

function buildPromotionCard(product) {
  const isHotDeal = product.percent >= 30;
  return `
    <article class="flash-card reveal-on-scroll">
      <span class="flash-badge ${isHotDeal ? "hot" : ""}">${isHotDeal ? "ULTIMAS HORAS" : `-${product.percent}% OFF`}</span>
      <div class="flash-title-row">
        <h3>${product.name}</h3>
        <span class="flash-urgency">Restam ${product.stockLeft}</span>
      </div>
      <p>${product.description}</p>
      <div class="meta">
        <span>${product.genre}</span>
        <span>${product.soldCount}+ vendidos</span>
        <span>Entrega imediata</span>
      </div>
      <p class="flash-price">${formatBRL(product.price)} <span>${formatBRL(product.originalPrice)}</span></p>
      <button class="btn btn-small add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">Adicionar</button>
    </article>
  `;
}

function getActivePromotionFilter() {
  const active = document.querySelector("[data-promo-filter].active");
  return active ? Number(active.dataset.promoFilter || 0) : 0;
}

function getFilteredPromotions() {
  const minDiscount = getActivePromotionFilter();
  return getPromotionsCatalog().filter((product) => minDiscount === 0 || product.percent >= minDiscount);
}

function bindPromotionFilters() {
  const filterButtons = document.querySelectorAll("[data-promo-filter]");
  if (!filterButtons.length) return;
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderPromotionsPage();
    });
  });
}

function renderPromotionsPage() {
  const grid = document.getElementById("promotions-grid");
  const emptyState = document.getElementById("empty-promotions");
  const results = document.getElementById("promotions-results");
  if (!grid || !emptyState) return;
  const promotions = getFilteredPromotions();
  grid.innerHTML = promotions.map((product) => buildPromotionCard(product)).join("");
  emptyState.classList.toggle("hidden", promotions.length > 0);
  if (results) {
    const label = promotions.length === 1 ? "oferta encontrada" : "ofertas encontradas";
    results.textContent = `${promotions.length} ${label}`;
  }
  bindAddToCartButtons();
  initScrollReveal();
}

function getProductById(id) {
  return PRODUCT_CATALOG.find((product) => product.id === id) || PRODUCT_CATALOG[0];
}

function renderProductDetailsPage() {
  const title = document.getElementById("detail-title");
  if (!title) return;

  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("id")) || PRODUCT_CATALOG[0].id;
  const product = getProductById(productId);

  document.getElementById("detail-image").src = product.image;
  document.getElementById("detail-image").alt = `Capa ${product.name}`;
  document.getElementById("detail-image").setAttribute("decoding", "async");
  document.getElementById("detail-title").textContent = product.name;
  document.getElementById("detail-description").textContent = product.description;
  document.getElementById("detail-genre").textContent = product.genre;
  document.getElementById("detail-platform").textContent = product.platform;
  document.getElementById("detail-price").textContent = formatBRL(product.price);
  document.getElementById("detail-tag").textContent = product.badge;
  const ratingElement = document.getElementById("detail-rating-stars");
  if (ratingElement) ratingElement.innerHTML = buildRatingStarsMarkup(5);

  const addButton = document.getElementById("detail-add-to-cart");
  addButton.dataset.id = String(product.id);
  addButton.dataset.name = product.name;
  addButton.dataset.price = String(product.price);
  addButton.classList.add("add-to-cart");
  bindAddToCartButtons();

  const relatedGrid = document.getElementById("related-grid");
  const relatedProducts = PRODUCT_CATALOG.filter((item) => item.id !== product.id).slice(0, 4);
  if (relatedGrid) {
    relatedGrid.innerHTML = relatedProducts.map((item) => buildShopCard(item)).join("");
    bindAddToCartButtons();
    bindFavoriteButtons();
    initScrollReveal();
  }
}

function setMessage(element, text, type) {
  if (!element) return;
  element.textContent = text;
  element.classList.remove("success", "error");
  if (type) element.classList.add(type);
}

function calculateTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const coupon = getCoupon();
  const discount = coupon ? subtotal * (coupon.percent / 100) : 0;
  return { subtotal, discount, total: Math.max(0, subtotal - discount) };
}

function bindCoupon() {
  const applyBtn = document.getElementById("apply-coupon");
  const input = document.getElementById("coupon-input");
  const message = document.getElementById("coupon-message");
  if (!applyBtn || !input || !message) return;

  const availableCoupons = {
    GAME10: 10,
    ULTRA20: 20
  };

  const activeCoupon = getCoupon();
  if (activeCoupon) {
    input.value = activeCoupon.code;
    setMessage(message, `Cupom ativo: ${activeCoupon.code} (-${activeCoupon.percent}%)`, "success");
  }

  applyBtn.addEventListener("click", () => {
    const code = input.value.trim().toUpperCase();
    if (!code || !availableCoupons[code]) {
      saveCoupon(null);
      setMessage(message, "Cupom invalido. Tente GAME10 ou ULTRA20.", "error");
      showToast("error", "Cupom invalido.");
      renderCartPage();
      return;
    }
    saveCoupon({ code, percent: availableCoupons[code] });
    setMessage(message, `Cupom ${code} aplicado com sucesso!`, "success");
    showToast("success", `Cupom ${code} aplicado.`);
    renderCartPage();
  });
}

function renderCartPage() {
  const container = document.getElementById("cart-items");
  const totalElement = document.getElementById("cart-total");
  const subtotalElement = document.getElementById("subtotal-value");
  const discountElement = document.getElementById("discount-value");
  const clearBtn = document.getElementById("clear-cart");
  const checkoutBtn = document.getElementById("checkout");
  if (!container || !totalElement || !clearBtn || !checkoutBtn) return;

  const cart = getCart();
  if (!cart.length) {
    container.innerHTML = "<p class='empty-state'>Seu carrinho esta vazio no momento.</p>";
  } else {
    container.innerHTML = cart
      .map(
        (item) => `
          <article class="cart-item">
            <div>
              <h3>${item.name}</h3>
              <small>${item.quantity}x ${formatBRL(item.price)}</small>
            </div>
            <button class="btn remove-btn" data-id="${item.id}">Remover</button>
          </article>
        `
      )
      .join("");

    container.querySelectorAll(".remove-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const id = Number(button.dataset.id);
        const updated = getCart().filter((entry) => entry.id !== id);
        saveCart(updated);
        if (!updated.length) saveCoupon(null);
        updateCartBadge();
        renderCartPage();
      });
    });
  }

  const totals = calculateTotals();
  if (subtotalElement) subtotalElement.textContent = formatBRL(totals.subtotal);
  if (discountElement) discountElement.textContent = `- ${formatBRL(totals.discount)}`;
  totalElement.textContent = formatBRL(totals.total);

  if (!clearBtn.dataset.bound) {
    clearBtn.dataset.bound = "true";
    clearBtn.addEventListener("click", () => {
      saveCart([]);
      saveCoupon(null);
      updateCartBadge();
      renderCartPage();
      showToast("success", "Carrinho limpo.");
    });
  }

  if (!checkoutBtn.dataset.bound) {
    checkoutBtn.dataset.bound = "true";
    checkoutBtn.addEventListener("click", () => {
      if (!getCart().length) {
        showToast("error", "Seu carrinho esta vazio.");
        return;
      }
      navigateTo(ROUTES.checkout);
    });
  }
}

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function bindRegisterForm() {
  const form = document.getElementById("register-form");
  const message = document.getElementById("register-message");
  if (!form || !message) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim().toLowerCase();
    const password = document.getElementById("register-password").value;

    const users = getUsers();
    if (users.find((user) => user.email === email)) {
      setMessage(message, "Este e-mail já está cadastrado.", "error");
      return;
    }

    users.push({ name, email, password });
    saveUsers(users);
    setMessage(message, "Cadastro realizado! Redirecionando para login...", "success");
    showToast("success", "Cadastro realizado com sucesso!");
    form.reset();

    setTimeout(() => {
      navigateTo(ROUTES.login);
    }, 900);
  });
}

function bindLoginForm() {
  const form = document.getElementById("login-form");
  const message = document.getElementById("login-message");
  if (!form || !message) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const user = getUsers().find((item) => item.email === email && item.password === password);

    if (!user) {
      setMessage(message, "E-mail ou senha inválidos.", "error");
      return;
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ name: user.name, email: user.email }));
    setMessage(message, `Bem-vindo, ${user.name}! Redirecionando...`, "success");
    showToast("success", `Bem-vindo, ${user.name}!`);
    setTimeout(() => {
      navigateTo(ROUTES.index);
    }, 800);
  });
}

function bindContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    showToast("success", "Mensagem enviada! Vamos responder em breve.");
  });
}

function formatOrderDate() {
  return new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
}

function bindCheckoutFlow() {
  const stepper = document.getElementById("checkout-steps");
  if (!stepper) return;

  const cart = getCart();
  if (!cart.length) {
    navigateTo(ROUTES.carrinho);
    return;
  }

  const form = document.getElementById("checkout-form");
  const paymentForm = document.getElementById("payment-form");
  const finishBtn = document.getElementById("finish-order");
  const backToDataBtn = document.getElementById("back-to-data");
  const checkoutSubtotal = document.getElementById("checkout-subtotal");
  const checkoutDiscount = document.getElementById("checkout-discount");
  const checkoutTotal = document.getElementById("checkout-total");
  const confirmationCode = document.getElementById("confirmation-code");

  const panels = {
    1: document.getElementById("step-1"),
    2: document.getElementById("step-2"),
    3: document.getElementById("step-3")
  };

  let currentStep = 1;
  const totals = calculateTotals();
  if (checkoutSubtotal) checkoutSubtotal.textContent = formatBRL(totals.subtotal);
  if (checkoutDiscount) checkoutDiscount.textContent = `- ${formatBRL(totals.discount)}`;
  if (checkoutTotal) checkoutTotal.textContent = formatBRL(totals.total);

  const setStep = (step) => {
    currentStep = step;
    stepper.querySelectorAll("[data-step]").forEach((item) => {
      item.classList.toggle("active", Number(item.dataset.step) === step);
      item.classList.toggle("done", Number(item.dataset.step) < step);
    });
    Object.keys(panels).forEach((key) => {
      const panel = panels[key];
      if (panel) panel.classList.toggle("hidden", Number(key) !== step);
    });
  };

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      setStep(2);
    });
  }

  if (backToDataBtn) {
    backToDataBtn.addEventListener("click", () => setStep(1));
  }

  if (paymentForm) {
    paymentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const randomFail = Math.random() < 0.15;
      if (randomFail) {
        showToast("error", "Pagamento recusado. Tente outro método.");
        return;
      }
      setStep(3);
      if (confirmationCode) {
        confirmationCode.textContent = `GS-${Date.now().toString().slice(-8)}`;
      }

      const currentUser = JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null");
      const orders = getOrders();
      orders.unshift({
        id: `GS-${Date.now().toString().slice(-8)}`,
        date: formatOrderDate(),
        total: totals.total,
        itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
        email: currentUser?.email || "visitante@gamestore.com"
      });
      saveOrders(orders.slice(0, 20));
      saveCart([]);
      saveCoupon(null);
      updateCartBadge();
    });
  }

  if (finishBtn) {
    finishBtn.addEventListener("click", () => navigateTo(ROUTES.account));
  }

  setStep(currentStep);
}

function renderAccountPage() {
  const accountName = document.getElementById("account-name");
  if (!accountName) return;

  const currentUser = JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null");
  const orders = getOrders();
  const favorites = getFavorites();
  const favoriteProducts = PRODUCT_CATALOG.filter((product) => favorites.includes(product.id));

  document.getElementById("account-email").textContent = currentUser?.email || "Visitante";
  accountName.textContent = currentUser?.name || "Jogador";

  const ordersList = document.getElementById("orders-list");
  ordersList.innerHTML = orders.length
    ? orders
        .map(
          (order) => `
            <article class="account-item">
              <div>
                <h4>Pedido ${order.id}</h4>
                <small>${order.date} • ${order.itemCount} item(ns)</small>
              </div>
              <strong>${formatBRL(order.total)}</strong>
            </article>
          `
        )
        .join("")
    : "<p class='empty-state'>Nenhum pedido finalizado ainda.</p>";

  const favoritesList = document.getElementById("favorites-list");
  favoritesList.innerHTML = favoriteProducts.length
    ? favoriteProducts
        .map(
          (product) => `
            <article class="account-item">
              <div>
                <h4>${product.name}</h4>
                <small>${product.genre} • ${product.platform}</small>
              </div>
              <div class="account-actions">
                <strong>${formatBRL(product.price)}</strong>
                <a href="${ROUTES.details}?id=${product.id}" class="btn btn-small">Ver</a>
              </div>
            </article>
          `
        )
        .join("")
    : "<p class='empty-state'>Nenhum favorito salvo ainda.</p>";
}

function initCountdown() {
  const days = document.getElementById("countdown-days");
  const hours = document.getElementById("countdown-hours");
  const minutes = document.getElementById("countdown-minutes");
  const seconds = document.getElementById("countdown-seconds");
  if (!days || !hours || !minutes || !seconds) return;

  const target = new Date();
  target.setDate(target.getDate() + 7);

  const tick = () => {
    const now = new Date();
    const diff = Math.max(0, target.getTime() - now.getTime());
    const totalSeconds = Math.floor(diff / 1000);
    const d = Math.floor(totalSeconds / 86400);
    const h = Math.floor((totalSeconds % 86400) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    days.textContent = String(d).padStart(2, "0");
    hours.textContent = String(h).padStart(2, "0");
    minutes.textContent = String(m).padStart(2, "0");
    seconds.textContent = String(s).padStart(2, "0");
  };

  tick();
  window.setInterval(tick, 1000);
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-on-scroll:not([data-reveal-bound])");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
  );

  elements.forEach((element, index) => {
    element.dataset.revealBound = "true";
    if (!element.style.getPropertyValue("--reveal-delay")) {
      element.style.setProperty("--reveal-delay", `${(index % 6) * 45}ms`);
    }
    observer.observe(element);
  });
}

function syncHeaderHeightVar() {
  const announcement = document.querySelector(".announcement");
  const topbar = document.querySelector(".topbar");
  const totalHeight = (announcement ? announcement.offsetHeight : 0) + (topbar ? topbar.offsetHeight : 0);
  if (totalHeight > 0) {
    document.documentElement.style.setProperty("--header-stack-h", `${totalHeight}px`);
  }
}

function ensureToastStack() {
  let stack = document.querySelector(".toast-stack");
  if (!stack) {
    stack = document.createElement("div");
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }
  return stack;
}

function showToast(type, message, duration = 2400) {
  const stack = ensureToastStack();
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  stack.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("is-visible");
  });

  window.setTimeout(() => {
    toast.classList.remove("is-visible");
    window.setTimeout(() => toast.remove(), 260);
  }, duration);
}

function ensurePageLoader() {
  let loader = document.querySelector(".page-loader");
  if (!loader) {
    loader = document.createElement("div");
    loader.className = "page-loader";
    loader.innerHTML = '<div class="loader-orb"></div>';
    document.body.appendChild(loader);
  }
  return loader;
}

function showPageLoader() {
  const loader = ensurePageLoader();
  loader.classList.add("is-active");
}

function hidePageLoader() {
  const loader = ensurePageLoader();
  loader.classList.remove("is-active");
}

function animatePageIn() {
  document.body.classList.add("page-transition-ready");
  requestAnimationFrame(() => {
    document.body.classList.add("page-transition-visible");
  });
}

function navigateTo(url) {
  if (!url) return;
  const target = new URL(url, window.location.href);
  const current = `${window.location.pathname}${window.location.search}`;
  const destination = `${target.pathname}${target.search}`;
  if (destination === current) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    window.location.href = target.href;
    return;
  }

  document.body.classList.add("page-transition-leave");
  window.setTimeout(() => {
    window.location.href = target.href;
  }, 140);
}

function initLinkTransitions() {
  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[href]");
    if (!anchor) return;
    if (anchor.target && anchor.target !== "_self") return;
    if (anchor.hasAttribute("download")) return;
    if (anchor.dataset.noTransition === "true") return;
    const href = anchor.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return;

    const target = new URL(href, window.location.href);
    if (target.origin !== window.location.origin) return;

    event.preventDefault();
    navigateTo(target.href);
  });
}

function initPageTransitions() {
  ensurePageLoader();
  animatePageIn();
  hidePageLoader();
  initLinkTransitions();
}

function enforceDarkThemeOnly() {
  document.documentElement.setAttribute("data-theme", "dark");
  localStorage.setItem(THEME_KEY, "dark");
}

document.addEventListener("DOMContentLoaded", () => {
  initPageTransitions();
  enforceDarkThemeOnly();
  syncHeaderHeightVar();
  window.addEventListener("resize", syncHeaderHeightVar);
  updateCartBadge();
  bindCatalogFilters();
  renderCatalog();
  bindShopFilters();
  renderShopPage();
  renderProductDetailsPage();
  bindCheckoutFlow();
  renderAccountPage();
  bindCoupon();
  renderCartPage();
  bindRegisterForm();
  bindLoginForm();
  bindContactForm();
  initCountdown();
  bindPromotionFilters();
  renderPromotionsPage();
  bindAddToCartButtons();
  initScrollReveal();
});
