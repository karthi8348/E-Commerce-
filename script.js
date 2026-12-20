"use strict";

const products = [
  { id: "linen-shirt", name: "The Easy Linen Shirt", category: "Clothing", price: 54, originalPrice: 68, rating: 4.8, badge: "Bestseller", image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=800&q=80", description: "A relaxed-fit linen blend shirt with an easy drape and just-right details. Wear it open over a tee or buttoned up with your favourite denim." },
  { id: "everyday-tote", name: "Everyday Canvas Tote", category: "Bags", price: 32, originalPrice: 40, rating: 4.7, badge: "Good pick", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80", description: "Your all-day, every-day carryall. A sturdy canvas build, roomy inside pocket, and comfortable straps make it an instant favourite." },
  { id: "weekend-sneaker", name: "Weekend Sneaker", category: "Shoes", price: 72, originalPrice: 89, rating: 4.9, badge: "Bestseller", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80", description: "A clean, comfortable sneaker made for long walks and spontaneous plans. Cushioned underfoot with a versatile low-profile shape." },
  { id: "gold-hoops", name: "Little Gold Hoops", category: "Accessories", price: 28, originalPrice: 35, rating: 4.6, badge: "New", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80", description: "The small hoops that go with absolutely everything. Lightweight, easy to wear, and finished with a subtle warm gold shine." },
  { id: "soft-knit", name: "Cloud Soft Knit", category: "Clothing", price: 68, originalPrice: 84, rating: 4.8, badge: "New", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80", description: "A soft, breathable knit for cooler mornings and late evenings. Relaxed through the body with ribbed cuffs and a classic crew neckline." },
  { id: "crossbody-bag", name: "The Little Crossbody", category: "Bags", price: 58, originalPrice: 72, rating: 4.5, badge: "Good pick", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80", description: "Compact but ready for the day, with room for your essentials and an adjustable strap. A simple shape that works from coffee to dinner." },
  { id: "classic-sandal", name: "Sunday Leather Sandal", category: "Shoes", price: 64, originalPrice: 79, rating: 4.6, badge: "", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80", description: "A minimal sandal with soft straps and a cushioned sole. Easy to dress up, even easier to wear all day." },
  { id: "everyday-sunglasses", name: "Daylight Sunglasses", category: "Accessories", price: 36, originalPrice: 45, rating: 4.4, badge: "New", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", description: "A flattering everyday frame with a lightweight feel. Your sunny-day sidekick, wherever the weekend takes you." },
  { id: "denim-jacket", name: "The Easy Denim Jacket", category: "Clothing", price: 88, originalPrice: 110, rating: 4.7, badge: "", image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=800&q=80", description: "A relaxed denim layer with a lived-in feel from day one. Throw it over dresses, tees, and pretty much everything else." },
  { id: "mini-shoulder-bag", name: "Mini Day Shoulder Bag", category: "Bags", price: 49, originalPrice: 62, rating: 4.3, badge: "Good pick", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80", description: "A neat little shoulder bag that keeps your essentials close. An easy shape with a polished finish for everyday plans." },
  { id: "court-sneaker", name: "Court Classic Sneaker", category: "Shoes", price: 76, originalPrice: 95, rating: 4.8, badge: "Bestseller", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80", description: "A timeless court-inspired sneaker with a cushioned footbed. Clean lines, easy comfort, and a little goes-with-everything magic." },
  { id: "everyday-scarf", name: "Soft Touch Scarf", category: "Accessories", price: 30, originalPrice: 38, rating: 4.5, badge: "", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80", description: "A light, soft scarf that adds a little warmth and a lot of personality. Tie it, wrap it, or let it drape just so." },
  { id: "weekend-dress", name: "The Weekend Dress", category: "Clothing", price: 74, originalPrice: 92, rating: 4.9, badge: "Bestseller", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80", description: "A breezy, easy-to-style dress for sunny afternoons and last-minute dinner plans. Comfortable, flattering, and ready to go." },
  { id: "market-basket", name: "Market Day Basket", category: "Bags", price: 42, originalPrice: 52, rating: 4.4, badge: "New", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80", description: "A roomy woven carryall with plenty of character. Pack it for a market morning, a beach day, or just because." },
  { id: "ankle-boot", name: "Everyday Ankle Boot", category: "Shoes", price: 94, originalPrice: 118, rating: 4.7, badge: "", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80", description: "An easy-to-wear ankle boot with a clean shape and a walkable heel. A favourite for adding a little polish to everyday outfits." },
  { id: "layered-necklace", name: "Layer Me Necklace", category: "Accessories", price: 34, originalPrice: 42, rating: 4.6, badge: "Good pick", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80", description: "A delicate everyday necklace with just enough shine. Wear it on its own or layer it with your other favourites." },
  { id: "relaxed-trousers", name: "Relaxed Day Trousers", category: "Clothing", price: 62, originalPrice: 78, rating: 4.5, badge: "", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80", description: "Comfort-first trousers with a relaxed leg and an easy pull-on waist. Pair with a tucked-in tee or your favourite knit." },
  { id: "zip-wallet", name: "Pocket-Sized Zip Wallet", category: "Accessories", price: 26, originalPrice: 33, rating: 4.2, badge: "", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80", description: "Small enough to slip anywhere, with space for your cards and everyday essentials. A thoughtful little gift, too." },
  { id: "cozy-cardigan", name: "The Cozy Cardigan", category: "Clothing", price: 82, originalPrice: 104, rating: 4.8, badge: "New", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80", description: "A lovely soft cardigan for layering through the seasons. A relaxed fit and classic buttons make it an easy wardrobe staple." },
  { id: "travel-duffel", name: "A Little Getaway Bag", category: "Bags", price: 86, originalPrice: 108, rating: 4.6, badge: "Good pick", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80", description: "A considered weekend bag with room for the things that matter. Ready for an overnight, a gym session, or a change of scene." },
  { id: "ballet-flat", name: "Easy Day Ballet Flat", category: "Shoes", price: 69, originalPrice: 86, rating: 4.4, badge: "", image: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=800&q=80", description: "A simple, comfortable flat that looks lovely with just about anything. A flexible sole and soft lining keep you going all day." },
  { id: "bucket-hat", name: "Weekend Bucket Hat", category: "Accessories", price: 24, originalPrice: 30, rating: 4.3, badge: "New", image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=800&q=80", description: "A laid-back hat for sunny walks and slow weekends. Easy to pack, easy to style, and made for getting outside." },
  { id: "stripe-tee", name: "The Perfect Stripe Tee", category: "Clothing", price: 38, originalPrice: 48, rating: 4.7, badge: "Bestseller", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80", description: "A soft, everyday tee with a classic stripe and a relaxed fit. The one you'll want in every colour (and then some)." },
  { id: "woven-belt", name: "The Woven Everyday Belt", category: "Accessories", price: 29, originalPrice: 36, rating: 4.5, badge: "", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80", description: "A beautifully simple belt to finish off your everyday looks. Comfortable, versatile, and easy to pair with your favourite denim." }
];

const STORAGE_KEYS = { cart: "stylecart-cart-v1", wishlist: "stylecart-wishlist-v1" };
const state = {
  cart: loadFromStorage(STORAGE_KEYS.cart, []),
  wishlist: loadFromStorage(STORAGE_KEYS.wishlist, []),
  search: "",
  category: "all",
  rating: 0,
  sort: "featured",
  activeProduct: null,
  toastTimer: null
};

const productGrid = document.querySelector("#product-grid");
const cartPanel = document.querySelector("#cart-panel");
const wishlistPanel = document.querySelector("#wishlist-panel");
const panelOverlay = document.querySelector("#panel-overlay");
const productDialog = document.querySelector("#product-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");

function loadFromStorage(key, fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : fallback;
  } catch (error) {
    console.warn(`Could not read ${key} from localStorage.`, error);
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`Could not save ${key} to localStorage.`, error);
    showToast("Your browser couldn't save this change. Check your storage settings.");
    return false;
  }
}

function money(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}

function stars(rating) {
  const fullStars = Math.round(rating);
  return `${"★".repeat(fullStars)}${"☆".repeat(5 - fullStars)}`;
}

function findProduct(productId) {
  return products.find((product) => product.id === productId);
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function filteredProducts() {
  let visible = products.filter((product) => {
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(state.search.toLowerCase());
    const matchesCategory = state.category === "all" || product.category === state.category;
    const matchesRating = product.rating >= state.rating;
    return matchesSearch && matchesCategory && matchesRating;
  });

  if (state.sort === "price-asc") visible = visible.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") visible = visible.sort((a, b) => b.price - a.price);
  if (state.sort === "rating") visible = visible.sort((a, b) => b.rating - a.rating);
  return visible;
}

function renderProducts() {
  const visible = filteredProducts();
  document.querySelector("#product-total").textContent = `${visible.length} ${visible.length === 1 ? "piece" : "pieces"}`;
  document.querySelector("#empty-products").classList.toggle("hidden", visible.length > 0);
  productGrid.innerHTML = visible.map((product) => {
    const isSaved = state.wishlist.includes(product.id);
    return `
      <article class="product-card">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
          <button class="product-image-open" type="button" data-action="details" data-id="${product.id}" aria-label="View ${product.name} details"></button>
          <button class="wish-toggle ${isSaved ? "is-saved" : ""}" type="button" data-action="wishlist" data-id="${product.id}" aria-label="${isSaved ? "Remove from" : "Add to"} wishlist" aria-pressed="${isSaved}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 10.1-8.8 10.1S3.2 14 3.2 8.8A4.4 4.4 0 0 1 12 7.1a4.4 4.4 0 0 1 8.8 1.7Z"/></svg>
          </button>
          <button class="quick-add" type="button" data-action="add" data-id="${product.id}">Add to bag</button>
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <a class="product-name" href="#product-${product.id}" data-action="details" data-id="${product.id}">${product.name}</a>
          <div class="product-rating" aria-label="${product.rating} out of 5 stars">${stars(product.rating)}<span class="rating-number">${product.rating}</span></div>
          <div class="product-price">${money(product.price)} <span class="old-price">${money(product.originalPrice)}</span></div>
        </div>
      </article>`;
  }).join("");
}

function updateBadges() {
  const cartTotal = state.cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach((badge) => { badge.textContent = cartTotal; });
  document.querySelector(".wishlist-count").textContent = state.wishlist.length;
  document.querySelector(".cart-count-text").textContent = cartTotal ? `(${cartTotal})` : "";
}

function addToCart(productId, quantity) {
  const product = findProduct(productId);
  if (!product) return;
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) existing.quantity += quantity;
  else state.cart.push({ id: productId, quantity });
  saveToStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
  updateBadges();
  showToast(`${product.name} added to your bag.`);
}

function changeQuantity(productId, change) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) state.cart = state.cart.filter((entry) => entry.id !== productId);
  saveToStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
  updateBadges();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  saveToStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
  updateBadges();
}

function toggleWishlist(productId) {
  const product = findProduct(productId);
  if (!product) return;
  const alreadySaved = state.wishlist.includes(productId);
  state.wishlist = alreadySaved ? state.wishlist.filter((id) => id !== productId) : [...state.wishlist, productId];
  saveToStorage(STORAGE_KEYS.wishlist, state.wishlist);
  renderProducts();
  renderWishlist();
  updateBadges();
  showToast(alreadySaved ? "Removed from your wishlist." : "Saved to your wishlist.");
}

function cartTotals() {
  const subtotal = state.cart.reduce((total, item) => {
    const product = findProduct(item.id);
    return product ? total + product.price * item.quantity : total;
  }, 0);
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 7;
  return { subtotal, shipping, total: subtotal + shipping };
}

function renderCart() {
  const content = document.querySelector("#cart-content");
  const footer = document.querySelector("#cart-footer");
  if (state.cart.length === 0) {
    content.innerHTML = `<div class="panel-empty"><p>Your bag is taking a little break.</p><button class="button button-dark continue-shopping" type="button">Find something lovely</button></div>`;
    footer.innerHTML = "";
    updateBadges();
    return;
  }

  content.innerHTML = state.cart.map((item) => {
    const product = findProduct(item.id);
    if (!product) return "";
    return `<div class="cart-item">
      <img src="${product.image}" alt="${product.name}">
      <div class="cart-item-info"><strong>${product.name}</strong><small>${money(product.price)}</small>
        <div class="qty-control"><button type="button" data-action="quantity" data-id="${product.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-action="quantity" data-id="${product.id}" data-change="1" aria-label="Increase quantity">+</button></div>
      </div>
      <div class="item-end"><strong>${money(product.price * item.quantity)}</strong><button class="remove-item" type="button" data-action="remove-cart" data-id="${product.id}">Remove</button></div>
    </div>`;
  }).join("");

  const totals = cartTotals();
  footer.innerHTML = `<div class="summary-line"><span>Subtotal</span><strong>${money(totals.subtotal)}</strong></div><div class="summary-line muted"><span>Shipping</span><span>${totals.shipping ? money(totals.shipping) : "Free"}</span></div><div class="summary-line total"><span>Total</span><span>${money(totals.total)}</span></div><button class="button button-dark checkout-open" type="button">Continue to checkout <span aria-hidden="true">→</span></button>`;
  updateBadges();
}

function renderWishlist() {
  const content = document.querySelector("#wishlist-content");
  const savedProducts = state.wishlist.map(findProduct).filter(Boolean);
  if (savedProducts.length === 0) {
    content.innerHTML = `<div class="panel-empty"><p>Keep the pieces you love close by saving them here.</p><button class="button button-dark continue-shopping" type="button">Explore the collection</button></div>`;
    return;
  }
  content.innerHTML = savedProducts.map((product) => `<div class="wishlist-item">
    <img src="${product.image}" alt="${product.name}">
    <div class="wishlist-item-info"><strong>${product.name}</strong><small>${money(product.price)}</small><button class="button button-dark" type="button" data-action="add" data-id="${product.id}">Add to bag</button></div>
    <button class="remove-item" type="button" data-action="wishlist" data-id="${product.id}" aria-label="Remove ${product.name} from wishlist">Remove</button>
  </div>`).join("");
}

function openPanel(panel) {
  cartPanel.classList.remove("is-open");
  wishlistPanel.classList.remove("is-open");
  panelOverlay.classList.add("is-open");
  panel.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closePanels() {
  [cartPanel, wishlistPanel].forEach((panel) => {
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
  });
  panelOverlay.classList.remove("is-open");
  document.body.classList.remove("no-scroll");
}

function showProduct(productId) {
  const product = findProduct(productId);
  if (!product) return;
  state.activeProduct = product;
  document.querySelector("#product-detail-content").innerHTML = `<div class="product-detail">
    <div class="product-detail-image"><img src="${product.image}" alt="${product.name}"></div>
    <div class="product-detail-copy"><span class="eyebrow">${product.category}</span><h2>${product.name}</h2>
      <div class="product-rating">${stars(product.rating)}<span class="rating-number">${product.rating} / 5</span></div>
      <div class="product-price detail-price">${money(product.price)} <span class="old-price">${money(product.originalPrice)}</span></div>
      <p>${product.description}</p>
      <div class="detail-controls"><div class="qty-control"><button type="button" data-detail-qty="-1" aria-label="Decrease quantity">−</button><span id="detail-quantity">1</span><button type="button" data-detail-qty="1" aria-label="Increase quantity">+</button></div><button class="button button-dark" type="button" data-action="detail-add" data-id="${product.id}">Add to bag <span aria-hidden="true">→</span></button></div>
    </div>
  </div>`;
  productDialog.showModal();
  document.body.classList.add("no-scroll");
}

function openCheckout() {
  if (state.cart.length === 0) {
    showToast("Your bag is empty.");
    return;
  }
  renderCheckoutSummary();
  closePanels();
  document.querySelector("#checkout-form").reset();
  checkoutDialog.showModal();
  document.body.classList.add("no-scroll");
}

function renderCheckoutSummary() {
  const totals = cartTotals();
  const rows = state.cart.map((item) => {
    const product = findProduct(item.id);
    return product ? `<div class="summary-product"><span>${product.name} × ${item.quantity}</span><strong>${money(product.price * item.quantity)}</strong></div>` : "";
  }).join("");
  document.querySelector("#checkout-summary").innerHTML = `<h3>Your order</h3>${rows}<div class="summary-line"><span>Subtotal</span><strong>${money(totals.subtotal)}</strong></div><div class="summary-line"><span>Shipping</span><span>${totals.shipping ? money(totals.shipping) : "Free"}</span></div><div class="summary-line total"><span>Total</span><span>${money(totals.total)}</span></div>`;
}

function handleCheckout(event) {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const formData = new FormData(event.currentTarget);
  const customerName = String(formData.get("name") || "").trim();
  const customerEmail = String(formData.get("email") || "").trim();
  const orderNumber = `SC-${Date.now().toString().slice(-7)}`;
  const total = cartTotals().total;
  document.querySelector("#checkout-content").innerHTML = `<div class="confirmation"><div class="confirmation-mark">✓</div><span class="eyebrow">ORDER CONFIRMED</span><h2>Thanks, ${escapeHtml(customerName)}!</h2><p>Your demo order <strong>${orderNumber}</strong> for ${money(total)} is confirmed.</p><p>A confirmation note would be sent to ${escapeHtml(customerEmail)} in a live store.</p><button class="button button-dark" type="button" id="finish-order">Back to shopping <span aria-hidden="true">→</span></button></div>`;
  state.cart = [];
  saveToStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
  updateBadges();
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

document.querySelector(".search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  state.search = document.querySelector("#site-search").value.trim();
  renderProducts();
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#site-search").addEventListener("input", (event) => {
  state.search = event.target.value.trim();
  renderProducts();
});
document.querySelector("#category-filter").addEventListener("change", (event) => {
  state.category = event.target.value;
  renderProducts();
});
document.querySelector("#rating-filter").addEventListener("change", (event) => {
  state.rating = Number(event.target.value);
  renderProducts();
});
document.querySelector("#sort-filter").addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

document.addEventListener("click", (event) => {
  const target = event.target;
  const actionElement = target.closest("[data-action]");
  if (actionElement) {
    const { action, id } = actionElement.dataset;
    if (action === "details") {
      showProduct(id);
    } else if (action === "add") {
      event.stopPropagation();
      addToCart(id, 1);
    } else if (action === "wishlist") {
      event.stopPropagation();
      toggleWishlist(id);
    } else if (action === "quantity") {
      changeQuantity(id, Number(actionElement.dataset.change));
    } else if (action === "remove-cart") {
      removeFromCart(id);
    } else if (action === "detail-add") {
      const quantity = Number(document.querySelector("#detail-quantity").textContent);
      addToCart(id, quantity);
      productDialog.close();
      document.body.classList.remove("no-scroll");
    }
  }

  const categoryTile = target.closest("[data-category]");
  if (categoryTile) {
    state.category = categoryTile.dataset.category;
    document.querySelector("#category-filter").value = state.category;
    renderProducts();
    document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
  }

  if (target.closest(".cart-open")) {
    renderCart();
    openPanel(cartPanel);
  } else if (target.closest(".wishlist-open")) {
    renderWishlist();
    openPanel(wishlistPanel);
  } else if (target.closest(".panel-close") || target === panelOverlay) {
    closePanels();
  } else if (target.closest(".checkout-open")) {
    openCheckout();
  } else if (target.closest(".continue-shopping")) {
    closePanels();
    document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
  } else if (target.closest("#finish-order")) {
    checkoutDialog.close();
    document.body.classList.remove("no-scroll");
    document.querySelector("#checkout-content").innerHTML = initialCheckoutMarkup;
    document.querySelector("#checkout-form").addEventListener("submit", handleCheckout);
  } else if (target.matches("[data-detail-qty]")) {
    const quantity = document.querySelector("#detail-quantity");
    quantity.textContent = Math.max(1, Number(quantity.textContent) + Number(target.dataset.detailQty));
  } else if (target.closest(".dialog-close")) {
    const dialog = target.closest("dialog");
    dialog.close();
    document.body.classList.remove("no-scroll");
  }
});

document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  event.currentTarget.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("is-open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
}));

document.querySelector("#checkout-form").addEventListener("submit", handleCheckout);
const initialCheckoutMarkup = document.querySelector("#checkout-content").innerHTML;
document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#newsletter-message").textContent = "You're on the list — watch your inbox!";
  event.currentTarget.reset();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePanels();
    document.body.classList.remove("no-scroll");
  }
});
productDialog.addEventListener("close", () => document.body.classList.remove("no-scroll"));
checkoutDialog.addEventListener("close", () => document.body.classList.remove("no-scroll"));

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
renderWishlist();
updateBadges();
