let cart = [];
let selectedBase = 0;
let selectedMilk = 0;
let selectedSyrup = 0;
let toastTimer = null;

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
  const options = CONFIG.tables
    .map(t => `<option value="${t}">${t}</option>`)
    .join("");
  document.getElementById("waiterTable").innerHTML = options;
  document.getElementById("orderTable").innerHTML = options;
}

function dismissPreloader() {
  const el = document.getElementById("preloader");
  if (el) el.classList.add("hide");
}

function showHome() {
  document.getElementById("homeScreen").classList.remove("hidden");
  document.getElementById("categoriesScreen").classList.add("hidden");
  document.getElementById("productsScreen").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openCategories() {
  document.getElementById("homeScreen").classList.add("hidden");
  document.getElementById("productsScreen").classList.add("hidden");
  document.getElementById("categoriesScreen").classList.remove("hidden");
  renderCategories();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCategories() {
  const html = CATEGORIES.map((cat, index) => {
    const delay = (index * 0.04).toFixed(2);
    const featuredClass = cat.isAtelier ? " featured" : "";
    return `
      <button type="button" class="cat-card${featuredClass}" style="animation-delay:${delay}s" onclick="openCategory('${cat.id}')">
        <img src="${cat.img}" alt="${cat.name}" class="cat-img" loading="lazy">
        <div class="cat-overlay"></div>
        <div class="cat-meta">
          <div class="cat-sub">${cat.sub}</div>
          <div class="cat-name">${cat.name}</div>
        </div>
      </button>
    `;
  }).join("");
  document.getElementById("catGrid").innerHTML = html;
}

function openCategory(catId) {
  const cat = CATEGORIES.find(c => c.id === catId);
  if (!cat) return;

  document.getElementById("homeScreen").classList.add("hidden");
  document.getElementById("categoriesScreen").classList.add("hidden");
  document.getElementById("productsScreen").classList.remove("hidden");
  document.getElementById("prodTitle").textContent = cat.name;

  if (cat.isAtelier) {
    document.getElementById("prodCount").textContent = "Kişiselleştirilmiş kahve";
    renderAtelier();
  } else {
    const items = PRODUCTS.filter(p => p.cat === catId);
    document.getElementById("prodCount").textContent = `${items.length} ürün`;
    const html = items.map((item, idx) => {
      const delay = (idx * 0.04).toFixed(2);
      const safeName = item.name.replace(/'/g, "\\'");
      return `
        <article class="prod-card" style="animation-delay:${delay}s">
          <img src="${item.img}" alt="${item.name}" class="prod-thumb" loading="lazy">
          <div class="prod-info">
            <div class="prod-top">
              <div class="prod-name">${item.name}</div>
              <div class="prod-price">${item.price} ₺</div>
            </div>
            <p class="prod-desc">${item.desc}</p>
          </div>
          <button type="button" class="prod-add" onclick="addToCart('${safeName}', ${item.price})" aria-label="Ekle">+</button>
        </article>
      `;
    }).join("");
    document.getElementById("prodList").innerHTML = html;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAtelier() {
  const base = ATELIER.bases[selectedBase];
  const milk = ATELIER.milks[selectedMilk];
  const syrup = ATELIER.syrups[selectedSyrup];
  const total = base.price + milk.price + syrup.price;

  const baseChips = ATELIER.bases.map((b, i) => `
    <button type="button" class="chip${i === selectedBase ? " active" : ""}" onclick="selectedBase=${i};renderAtelier()">
      ${b.name} (${b.price} ₺)
    </button>
  `).join("");

  const milkChips = ATELIER.milks.map((m, i) => `
    <button type="button" class="chip${i === selectedMilk ? " active" : ""}" onclick="selectedMilk=${i};renderAtelier()">
      ${m.name}${m.price ? ` (+${m.price} ₺)` : ""}
    </button>
  `).join("");

  const syrupChips = ATELIER.syrups.map((s, i) => `
    <button type="button" class="chip${i === selectedSyrup ? " active" : ""}" onclick="selectedSyrup=${i};renderAtelier()">
      ${s.name}${s.price ? ` (+${s.price} ₺)` : ""}
    </button>
  `).join("");

  document.getElementById("prodList").innerHTML = `
    <div class="atelier-card" style="grid-column: 1 / -1">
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
    </div>
  `;
}

function addCustomCoffee() {
  const base = ATELIER.bases[selectedBase];
  const milk = ATELIER.milks[selectedMilk];
  const syrup = ATELIER.syrups[selectedSyrup];
  const total = base.price + milk.price + syrup.price;
  const label = `Özel ${base.name} (${milk.name}, ${syrup.name})`;
  addToCart(label, total);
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
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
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
  let lines = [`Pera Teras • ${table}`, ""];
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

initTheme();
initTables();
updateCartUI();
window.addEventListener("load", () => setTimeout(dismissPreloader, 750));
setTimeout(dismissPreloader, 1500);

