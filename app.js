let cart = [];
let currentPage = 0;
let isFlipping = false;
let selectedBase = 0;
let selectedMilk = 0;
let selectedSyrup = 0;
let toastTimer = null;
let touchStartX = 0;

function initTheme() {
  const saved = localStorage.getItem("pera_theme_v2");
  const hour = new Date().getHours();
  const isNight = hour >= 19 || hour < 7;
  if (saved === "dark" || (!saved && isNight)) {
    document.body.classList.add("dark-theme");
    document.getElementById("themeIcon").textContent = "☀";
  } else {
    document.getElementById("themeIcon").textContent = "☾";
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("pera_theme_v2", isDark ? "dark" : "light");
  document.getElementById("themeIcon").textContent = isDark ? "☀" : "☾";
  showToast(isDark ? "Gece modu aktif" : "Gündüz modu aktif");
}

function initTables() {
  const options = CONFIG.tables.map(t => `<option value="${t}">${t}</option>`).join("");
  document.getElementById("waiterTable").innerHTML = options;
  document.getElementById("orderTable").innerHTML = options;
}

function dismissPreloader() {
  const el = document.getElementById("preloader");
  if (el) el.classList.add("hide");
}

function showHome() {
  document.getElementById("homeScreen").classList.remove("hidden");
  document.getElementById("bookScreen").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openBook(pageIdx) {
  currentPage = pageIdx || 0;
  document.getElementById("homeScreen").classList.add("hidden");
  document.getElementById("bookScreen").classList.remove("hidden");
  renderTabs();
  renderPageContent();
  updateBookControls();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderTabs() {
  const html = CATEGORIES.map((cat, idx) => `
    <button type="button" class="cat-tab${idx === currentPage ? " active" : ""}" onclick="goToPage(${idx})">
      ${cat.name}
    </button>
  `).join("");
  document.getElementById("catTabs").innerHTML = html;
  const activeTab = document.querySelector(".cat-tab.active");
  if (activeTab) {
    activeTab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
}

function goToPage(targetIdx) {
  if (isFlipping || targetIdx === currentPage || targetIdx < 0 || targetIdx >= CATEGORIES.length) return;
  const direction = targetIdx > currentPage ? "next" : "prev";
  const pageEl = document.getElementById("bookPage");
  isFlipping = true;

  pageEl.classList.remove("turn-in-next", "turn-in-prev", "turn-out-next", "turn-out-prev");
  pageEl.classList.add(direction === "next" ? "turn-out-next" : "turn-out-prev");

  setTimeout(() => {
    currentPage = targetIdx;
    renderTabs();
    renderPageContent();
    updateBookControls();
    pageEl.classList.remove("turn-out-next", "turn-out-prev");
    pageEl.classList.add(direction === "next" ? "turn-in-next" : "turn-in-prev");

    setTimeout(() => {
      pageEl.classList.remove("turn-in-next", "turn-in-prev");
      isFlipping = false;
    }, 420);
  }, 320);
}

function nextPage() {
  if (currentPage < CATEGORIES.length - 1) goToPage(currentPage + 1);
}

function prevPage() {
  if (currentPage > 0) goToPage(currentPage - 1);
}

function updateBookControls() {
  document.getElementById("pageIndicator").textContent = `Sayfa ${currentPage + 1} / ${CATEGORIES.length}`;
  document.getElementById("prevPageBtn").disabled = currentPage === 0;
  document.getElementById("nextPageBtn").disabled = currentPage === CATEGORIES.length - 1;
}

function renderPageContent() {
  const cat = CATEGORIES[currentPage];
  const banner = `
    <div class="page-banner">
      <img src="${cat.img}" alt="${cat.name}">
      <div class="page-banner-overlay">
        <span class="page-banner-sub">${cat.sub}</span>
        <h2 class="page-banner-title">${cat.name}</h2>
      </div>
    </div>
  `;

  if (cat.isAtelier) {
    document.getElementById("bookPage").innerHTML = banner + buildAtelierHTML();
    return;
  }

  const items = PRODUCTS.filter(p => p.cat === cat.id);
  const rows = items.map(item => {
    const safeName = item.name.replace(/'/g, "\\'");
    return `
      <div class="menu-row">
        <img src="${item.img}" alt="${item.name}" class="menu-thumb" loading="lazy">
        <div class="menu-info">
          <div class="menu-top">
            <span class="menu-name">${item.name}</span>
            <span class="menu-price">${item.price} ₺</span>
          </div>
          <p class="menu-desc">${item.desc}</p>
        </div>
        <button type="button" class="prod-add" onclick="addToCart('${safeName}', ${item.price})" aria-label="Ekle">+</button>
      </div>
    `;
  }).join("");

  document.getElementById("bookPage").innerHTML = banner + `<div class="menu-rows">${rows}</div>`;
}

function buildAtelierHTML() {
  const base = ATELIER.bases[selectedBase];
  const milk = ATELIER.milks[selectedMilk];
  const syrup = ATELIER.syrups[selectedSyrup];
  const total = base.price + milk.price + syrup.price;

  const baseChips = ATELIER.bases.map((b, i) => `
    <button type="button" class="chip${i === selectedBase ? " active" : ""}" onclick="selectedBase=${i};renderPageContent()">
      ${b.name} (${b.price} ₺)
    </button>
  `).join("");

  const milkChips = ATELIER.milks.map((m, i) => `
    <button type="button" class="chip${i === selectedMilk ? " active" : ""}" onclick="selectedMilk=${i};renderPageContent()">
      ${m.name}${m.price ? ` (+${m.price} ₺)` : ""}
    </button>
  `).join("");

  const syrupChips = ATELIER.syrups.map((s, i) => `
    <button type="button" class="chip${i === selectedSyrup ? " active" : ""}" onclick="selectedSyrup=${i};renderPageContent()">
      ${s.name}${s.price ? ` (+${s.price} ₺)` : ""}
    </button>
  `).join("");

  return `
    <div class="atelier-group">
      <span class="atelier-label">1. Kahve Bazı</span>
      <div class="chip-wrap">${baseChips}</div>
    </div>
    <div class="atelier-group">
      <span class="atelier-label">2. Süt Tercihi</span>
      <div class="chip-wrap">${milkChips}</div>
    </div>
    <div class="atelier-group">
      <span class="atelier-label">3. Aroma</span>
      <div class="chip-wrap">${syrupChips}</div>
    </div>
    <div class="atelier-summary">
      <div>
        <div class="atelier-preview">${base.name} • ${milk.name} • ${syrup.name}</div>
        <div class="atelier-price">${total} ₺</div>
      </div>
      <button type="button" class="primary-cta" onclick="addCustomCoffee()">Siparişe Ekle</button>
    </div>
  `;
}

function addCustomCoffee() {
  const base = ATELIER.bases[selectedBase];
  const milk = ATELIER.milks[selectedMilk];
  const syrup = ATELIER.syrups[selectedSyrup];
  const total = base.price + milk.price + syrup.price;
  addToCart(`Özel ${base.name} (${milk.name}, ${syrup.name})`, total);
}

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCartUI();
  bumpCartBar();
  showToast(`${name} eklendi`);
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  let count = 0;
  let total = 0;
  cart.forEach(item => {
    count += item.qty;
    total += item.price * item.qty;
  });

  document.getElementById("cartBarCount").textContent = count;
  document.getElementById("cartBarTotal").textContent = `${total} ₺`;
  document.getElementById("cartTotalDisplay").textContent = `${total} ₺`;

  const container = document.getElementById("cartItems");
  if (cart.length === 0) {
    container.innerHTML = `<div class="cart-empty">Henüz ürün eklemediniz.</div>`;
    return;
  }

  container.innerHTML = cart.map((item, idx) => `
    <div class="cart-row">
      <div class="cart-row-info">
        <strong>${item.name}</strong>
        <span>${item.price * item.qty} ₺</span>
      </div>
      <div class="cart-qty">
        <button type="button" class="qty-btn" onclick="changeQty(${idx}, -1)">−</button>
        <span>${item.qty}</span>
        <button type="button" class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function bumpCartBar() {
  const btn = document.getElementById("cartBarBtn");
  btn.classList.remove("bump");
  void btn.offsetWidth;
  btn.classList.add("bump");
}

function openWaiterModal() {
  document.getElementById("waiterBg").classList.add("open");
  document.getElementById("waiterModal").classList.add("open");
}

function closeWaiterModal() {
  document.getElementById("waiterBg").classList.remove("open");
  document.getElementById("waiterModal").classList.remove("open");
}

function openCartDrawer() {
  document.getElementById("cartBg").classList.add("open");
  document.getElementById("cartDrawer").classList.add("open");
}

function closeCartDrawer() {
  document.getElementById("cartBg").classList.remove("open");
  document.getElementById("cartDrawer").classList.remove("open");
}

function sendWaiterWA(action) {
  const table = document.getElementById("waiterTable").value;
  const text = `Pera Teras • ${table}\nTalep: ${action}`;
  window.open(`https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(text)}`, "_blank");
  closeWaiterModal();
}

function sendOrderWA() {
  if (cart.length === 0) {
    showToast("Önce menüden ürün ekleyin");
    return;
  }
  const table = document.getElementById("orderTable").value;
  let total = 0;
  const lines = [`Pera Teras • ${table}`, ""];
  cart.forEach(item => {
    const sub = item.price * item.qty;
    total += sub;
    lines.push(`${item.qty}x ${item.name} (${sub} ₺)`);
  });
  lines.push("", `Toplam: ${total} ₺`);
  window.open(`https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
  closeCartDrawer();
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

const stage = document.getElementById("bookStage");
if (stage) {
  stage.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  stage.addEventListener("touchend", e => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (diff < -55) nextPage();
    if (diff > 55) prevPage();
  }, { passive: true });
}

initTheme();
initTables();
updateCartUI();
window.addEventListener("load", () => setTimeout(dismissPreloader, 750));
setTimeout(dismissPreloader, 1400);
