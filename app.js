let menuRendered = false;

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

function showHome() {
  document.getElementById("homeScreen").classList.remove("hidden");
  document.getElementById("menuScreen").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openMenu() {
  document.getElementById("homeScreen").classList.add("hidden");
  document.getElementById("menuScreen").classList.remove("hidden");
  if (!menuRendered) {
    renderMenu();
    initScrollSpy();
    menuRendered = true;
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderMenu() {
  const tabsHtml = CATEGORIES.map((cat, idx) => `
    <button type="button" class="cat-tab${idx === 0 ? " active" : ""}" data-cat="${cat.id}" onclick="scrollToCategory('${cat.id}')">
      ${cat.name}
    </button>
  `).join("");
  document.getElementById("catTabs").innerHTML = tabsHtml;

  const sectionsHtml = CATEGORIES.map(cat => {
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

    return `
      <div class="menu-section" id="sec-${cat.id}" data-cat="${cat.id}">
        <div class="section-banner">
          <img src="${cat.img}" alt="${cat.name}" loading="lazy" decoding="async">
          <div class="section-banner-overlay">
            <span class="section-sub">${cat.sub}</span>
            <h2 class="section-title">${cat.name}</h2>
          </div>
        </div>
        <div class="menu-rows">${rows}</div>
      </div>
    `;
  }).join("");

  document.getElementById("menuSections").innerHTML = sectionsHtml;
}

function setActiveTab(catId) {
  const tabs = document.querySelectorAll(".cat-tab");
  tabs.forEach(btn => {
    const isMatch = btn.getAttribute("data-cat") === catId;
    btn.classList.toggle("active", isMatch);
    if (isMatch) {
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  });
}

function scrollToCategory(catId) {
  const target = document.getElementById(`sec-${catId}`);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveTab(catId);
  }
}

function initScrollSpy() {
  const sections = document.querySelectorAll(".menu-section");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveTab(entry.target.getAttribute("data-cat"));
      }
    });
  }, {
    rootMargin: "-140px 0px -65% 0px",
    threshold: 0
  });

  sections.forEach(sec => observer.observe(sec));
}

const heroVideo = document.querySelector(".hero-video");
if (heroVideo) heroVideo.playbackRate = 0.8;

initTheme();
window.addEventListener("load", () => setTimeout(dismissPreloader, 750));
setTimeout(dismissPreloader, 1400);
