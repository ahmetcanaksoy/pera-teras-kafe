let categoriesRendered = false;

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
}

function dismissPreloader() {
  const el = document.getElementById("preloader");
  if (el) el.classList.add("hide");
}

function showScreen(screenId) {
  document.getElementById("homeScreen").classList.add("hidden");
  document.getElementById("categoriesScreen").classList.add("hidden");
  document.getElementById("productsScreen").classList.add("hidden");
  document.getElementById(screenId).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function showHome(skipHistory) {
  showScreen("homeScreen");
  if (!skipHistory) {
    history.pushState({ view: "home" }, "", "#");
  }
}

function openCategories(skipHistory) {
  if (!categoriesRendered) {
    renderCategories();
    categoriesRendered = true;
  }
  showScreen("categoriesScreen");
  if (!skipHistory) {
    history.pushState({ view: "categories" }, "", "#kategoriler");
  }
}

function openCategory(catId, skipHistory) {
  const cat = CATEGORIES.find(c => c.id === catId);
  if (!cat) return;

  document.getElementById("prodNavTitle").textContent = cat.name;

  const items = PRODUCTS.filter(p => p.cat === cat.id);
  const rows = items.map(item => `
    <div class="menu-row">
      <img src="${item.img}" alt="${item.name}" class="menu-thumb" loading="lazy" decoding="async">
      <div class="menu-info">
        <div class="menu-top">
          <span class="menu-name">${item.name}</span>
          <span class="menu-price">${item.price} ₺</span>
        </div>
        <p class="menu-desc">${item.desc}</p>
      </div>
    </div>
  `).join("");

  document.getElementById("prodContent").innerHTML = `
    <div class="section-banner">
      <img src="${cat.img}" alt="${cat.name}" decoding="async">
      <div class="section-banner-overlay">
        <span class="section-sub">${cat.sub}</span>
        <h2 class="section-title">${cat.name}</h2>
      </div>
    </div>
    <div class="menu-rows">${rows}</div>
  `;

  showScreen("productsScreen");
  if (!skipHistory) {
    history.pushState({ view: "category", catId: cat.id }, "", `#${cat.id}`);
  }
}

function renderCategories() {
  const html = CATEGORIES.map(cat => `
    <button type="button" class="cat-card" onclick="openCategory('${cat.id}')">
      <img src="${cat.img}" alt="${cat.name}" loading="lazy" decoding="async">
      <div class="cat-card-overlay">
        <span class="cat-card-sub">${cat.sub}</span>
        <div class="cat-card-row">
          <span class="cat-card-title">${cat.name}</span>
          <span class="cat-card-arrow">→</span>
        </div>
      </div>
    </button>
  `).join("");
  document.getElementById("catGrid").innerHTML = html;
}

window.addEventListener("popstate", e => {
  const state = e.state;
  if (!state || state.view === "home") {
    showHome(true);
  } else if (state.view === "categories") {
    openCategories(true);
  } else if (state.view === "category" && state.catId) {
    openCategory(state.catId, true);
  }
});

const heroVideo = document.querySelector(".hero-video");
if (heroVideo) heroVideo.playbackRate = 0.8;

initTheme();
history.replaceState({ view: "home" }, "", "#");
window.addEventListener("load", () => setTimeout(dismissPreloader, 750));
setTimeout(dismissPreloader, 1400);
