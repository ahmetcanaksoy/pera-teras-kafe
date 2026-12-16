let currentPage = 0;
let isFlipping = false;
let soundEnabled = true;
let audioCtx = null;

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

function toggleSound() {
  soundEnabled = !soundEnabled;
  document.getElementById("soundIcon").textContent = soundEnabled ? "🔊" : "🔇";
}

function playPageFlipSound() {
  if (!soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const duration = 0.28;
    const sampleRate = audioCtx.sampleRate;
    const bufferSize = Math.floor(sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 1.4;
    const now = audioCtx.currentTime;
    filter.frequency.setValueAtTime(750, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.11);
    filter.frequency.exponentialRampToValueAtTime(600, now + duration);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(now);
    noise.stop(now + duration);
  } catch (e) {}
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
  playPageFlipSound();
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

  playPageFlipSound();

  pageEl.style.transform = "";
  pageEl.style.opacity = "";
  pageEl.style.borderRadius = "";
  pageEl.classList.remove("dragging", "spring-back", "turn-in-next", "turn-in-prev", "turn-out-next", "turn-out-prev");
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
    }, 460);
  }, 360);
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
      <img src="${cat.img}" alt="${cat.name}" draggable="false">
      <div class="page-banner-overlay">
        <span class="page-banner-sub">${cat.sub}</span>
        <h2 class="page-banner-title">${cat.name}</h2>
      </div>
    </div>
  `;

  const items = PRODUCTS.filter(p => p.cat === cat.id);
  const rows = items.map(item => `
    <div class="menu-row">
      <img src="${item.img}" alt="${item.name}" class="menu-thumb" loading="lazy" draggable="false">
      <div class="menu-info">
        <div class="menu-top">
          <span class="menu-name">${item.name}</span>
          <span class="menu-price">${item.price} ₺</span>
        </div>
        <p class="menu-desc">${item.desc}</p>
      </div>
    </div>
  `).join("");

  const hint = `<div class="swipe-hint">← Sayfayı çevirmek için kaydırın →</div>`;
  document.getElementById("bookPage").innerHTML = banner + `<div class="menu-rows">${rows}</div>` + hint;
}

function initSwipe() {
  const stage = document.getElementById("bookStage");
  const pageEl = document.getElementById("bookPage");
  if (!stage || !pageEl) return;

  let startX = 0;
  let startY = 0;
  let deltaX = 0;
  let isPointerDown = false;
  let isHorizontal = false;

  function onStart(x, y, target) {
    if (isFlipping || target.closest("button")) return;
    startX = x;
    startY = y;
    deltaX = 0;
    isPointerDown = true;
    isHorizontal = false;
    pageEl.classList.remove("spring-back");
  }

  function onMove(x, y) {
    if (!isPointerDown || isFlipping) return;
    const dx = x - startX;
    const dy = y - startY;

    if (!isHorizontal) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
        isPointerDown = false;
        return;
      }
      if (Math.abs(dx) > 10) {
        isHorizontal = true;
        pageEl.classList.add("dragging");
      } else {
        return;
      }
    }

    deltaX = dx;
    const atStart = currentPage === 0 && dx > 0;
    const atEnd = currentPage === CATEGORIES.length - 1 && dx < 0;
    const damp = (atStart || atEnd) ? 0.2 : 1;
    const clamped = Math.max(-240, Math.min(240, dx * damp));
    const ratio = clamped / 240;
    const angle = ratio * 36;
    const skew = ratio * 6;
    const scaleX = 1 - Math.abs(ratio) * 0.08;
    const cornerRadius = 22 + Math.abs(ratio) * 34;
    const opacity = 1 - Math.abs(ratio) * 0.25;

    pageEl.style.transform = `translateX(${clamped * 0.22}px) rotateY(${angle}deg) skewY(${skew}deg) scaleX(${scaleX})`;
    pageEl.style.borderRadius = `6px ${cornerRadius}px ${cornerRadius * 0.8}px 6px`;
    pageEl.style.opacity = opacity;
  }

  function onEnd() {
    if (!isPointerDown) return;
    isPointerDown = false;
    pageEl.classList.remove("dragging");

    if (!isHorizontal) return;

    if (deltaX < -55 && currentPage < CATEGORIES.length - 1) {
      nextPage();
    } else if (deltaX > 55 && currentPage > 0) {
      prevPage();
    } else {
      pageEl.classList.add("spring-back");
      pageEl.style.transform = "";
      pageEl.style.borderRadius = "";
      pageEl.style.opacity = "";
    }
  }

  stage.addEventListener("touchstart", e => onStart(e.touches[0].clientX, e.touches[0].clientY, e.target), { passive: true });
  stage.addEventListener("touchmove", e => onMove(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  stage.addEventListener("touchend", onEnd, { passive: true });
  stage.addEventListener("touchcancel", onEnd, { passive: true });

  stage.addEventListener("mousedown", e => onStart(e.clientX, e.clientY, e.target));
  window.addEventListener("mousemove", e => onMove(e.clientX, e.clientY));
  window.addEventListener("mouseup", onEnd);
}
const heroVideo = document.querySelector(".hero-video");
if (heroVideo) heroVideo.playbackRate = 0.8;

initTheme();
initSwipe();
window.addEventListener("load", () => setTimeout(dismissPreloader, 750));
setTimeout(dismissPreloader, 1400);
