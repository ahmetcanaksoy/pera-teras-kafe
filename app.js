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

function buildPageHTML(pageIdx) {
  const cat = CATEGORIES[pageIdx];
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
  return banner + `<div class="menu-rows">${rows}</div>` + hint;
}

function resetLayers() {
  const topEl = document.getElementById("bookTop");
  const underEl = document.getElementById("bookUnder");
  const shadowEl = document.getElementById("underShadow");
  const glareEl = document.getElementById("pageGlare");
  const curlEl = document.getElementById("pageCurl");

  topEl.classList.remove("animating", "dragging");
  underEl.classList.remove("animating");
  topEl.style.transform = "";
  topEl.style.borderRadius = "";
  topEl.style.boxShadow = "";
  glareEl.style.opacity = "0";
  glareEl.style.backgroundPosition = "100% 0";
  shadowEl.style.opacity = "0";
  if (curlEl) {
    curlEl.style.width = "";
    curlEl.style.height = "";
  }
  underEl.classList.add("hidden");
}

function openBook(pageIdx) {
  playPageFlipSound();
  currentPage = pageIdx || 0;
  document.getElementById("homeScreen").classList.add("hidden");
  document.getElementById("bookScreen").classList.remove("hidden");
  resetLayers();
  document.getElementById("topContent").innerHTML = buildPageHTML(currentPage);
  renderTabs();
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

function updateBookControls() {
  document.getElementById("pageIndicator").textContent = `Sayfa ${currentPage + 1} / ${CATEGORIES.length}`;
  document.getElementById("prevPageBtn").disabled = currentPage === 0;
  document.getElementById("nextPageBtn").disabled = currentPage === CATEGORIES.length - 1;
  document.getElementById("pageCurl").style.opacity = currentPage === CATEGORIES.length - 1 ? "0" : "1";
}

function applyFold(progress) {
  const topEl = document.getElementById("bookTop");
  const shadowEl = document.getElementById("underShadow");
  const glareEl = document.getElementById("pageGlare");
  const curlEl = document.getElementById("pageCurl");

  const p = Math.max(0, Math.min(1, progress));
  const curve = Math.sin(p * Math.PI);
  const angleY = -102 * p;
  const angleX = 5.5 * curve;
  const angleZ = -3.2 * curve;
  const skewY = -8.5 * curve;
  const scaleX = 1 - 0.09 * curve;
  const liftZ = 18 * curve;
  const radiusTop = 22 + 54 * curve;
  const radiusBottom = 22 + 26 * curve;

  topEl.style.transform = `translateZ(${liftZ}px) rotateY(${angleY}deg) rotateX(${angleX}deg) rotateZ(${angleZ}deg) skewY(${skewY}deg) scaleX(${scaleX})`;
  topEl.style.borderRadius = `6px ${radiusTop}px ${radiusBottom}px 6px`;
  topEl.style.boxShadow = `inset 24px 0 32px -18px rgba(27, 29, 28, 0.22), ${-12 * curve}px ${18 * curve}px ${36 + 24 * curve}px rgba(0, 0, 0, ${0.14 + 0.24 * curve})`;

  shadowEl.style.opacity = (1 - p) * 0.85;
  glareEl.style.opacity = curve * 0.92;
  glareEl.style.backgroundPosition = `${100 - p * 100}% 0`;

  if (curlEl) {
    const size = 34 + 34 * curve;
    curlEl.style.width = `${size}px`;
    curlEl.style.height = `${size}px`;
  }
}

function goToPage(targetIdx) {
  if (isFlipping || targetIdx === currentPage || targetIdx < 0 || targetIdx >= CATEGORIES.length) return;
  const direction = targetIdx > currentPage ? "next" : "prev";
  const topEl = document.getElementById("bookTop");
  const underEl = document.getElementById("bookUnder");
  isFlipping = true;

  playPageFlipSound();

  if (direction === "next") {
    document.getElementById("underContent").innerHTML = buildPageHTML(targetIdx);
    underEl.classList.remove("hidden");
    applyFold(0);
    void topEl.offsetWidth;
    topEl.classList.add("animating");
    underEl.classList.add("animating");
    applyFold(1);

    setTimeout(() => {
      currentPage = targetIdx;
      document.getElementById("topContent").innerHTML = buildPageHTML(currentPage);
      resetLayers();
      renderTabs();
      updateBookControls();
      isFlipping = false;
    }, 590);
  } else {
    document.getElementById("underContent").innerHTML = buildPageHTML(currentPage);
    document.getElementById("topContent").innerHTML = buildPageHTML(targetIdx);
    underEl.classList.remove("hidden");
    applyFold(1);
    void topEl.offsetWidth;
    topEl.classList.add("animating");
    underEl.classList.add("animating");
    applyFold(0);

    setTimeout(() => {
      currentPage = targetIdx;
      resetLayers();
      renderTabs();
      updateBookControls();
      isFlipping = false;
    }, 590);
  }
}

function nextPage() {
  if (currentPage < CATEGORIES.length - 1) goToPage(currentPage + 1);
}

function prevPage() {
  if (currentPage > 0) goToPage(currentPage - 1);
}

function initSwipe() {
  const stage = document.getElementById("bookStage");
  const topEl = document.getElementById("bookTop");
  const underEl = document.getElementById("bookUnder");
  if (!stage || !topEl || !underEl) return;

  let startX = 0;
  let startY = 0;
  let deltaX = 0;
  let isDown = false;
  let dragMode = null;

  function onStart(x, y, target) {
    if (isFlipping || target.closest("button")) return;
    startX = x;
    startY = y;
    deltaX = 0;
    isDown = true;
    dragMode = null;
  }

  function onMove(x, y) {
    if (!isDown || isFlipping) return;
    const dx = x - startX;
    const dy = y - startY;

    if (!dragMode) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
        isDown = false;
        return;
      }
      if (Math.abs(dx) < 10) return;

      if (dx < 0 && currentPage < CATEGORIES.length - 1) {
        dragMode = "next";
        document.getElementById("underContent").innerHTML = buildPageHTML(currentPage + 1);
        underEl.classList.remove("hidden");
        topEl.classList.add("dragging");
      } else if (dx > 0 && currentPage > 0) {
        dragMode = "prev";
        document.getElementById("underContent").innerHTML = buildPageHTML(currentPage);
        document.getElementById("topContent").innerHTML = buildPageHTML(currentPage - 1);
        underEl.classList.remove("hidden");
        topEl.classList.add("dragging");
      } else {
        return;
      }
    }

    deltaX = dx;
    const width = Math.max(240, stage.offsetWidth * 0.72);
    if (dragMode === "next") {
      const progress = Math.max(0, Math.min(1, -dx / width));
      applyFold(progress);
    } else if (dragMode === "prev") {
      const progress = Math.max(0, Math.min(1, 1 - dx / width));
      applyFold(progress);
    }
  }

  function onEnd() {
    if (!isDown) return;
    isDown = false;
    topEl.classList.remove("dragging");

    if (!dragMode) return;

    const mode = dragMode;
    dragMode = null;
    isFlipping = true;
    topEl.classList.add("animating");
    underEl.classList.add("animating");

    if (mode === "next") {
      if (deltaX < -55) {
        playPageFlipSound();
        applyFold(1);
        setTimeout(() => {
          currentPage += 1;
          document.getElementById("topContent").innerHTML = buildPageHTML(currentPage);
          resetLayers();
          renderTabs();
          updateBookControls();
          isFlipping = false;
        }, 590);
      } else {
        applyFold(0);
        setTimeout(() => {
          resetLayers();
          isFlipping = false;
        }, 590);
      }
    } else if (mode === "prev") {
      if (deltaX > 55) {
        playPageFlipSound();
        applyFold(0);
        setTimeout(() => {
          currentPage -= 1;
          resetLayers();
          renderTabs();
          updateBookControls();
          isFlipping = false;
        }, 590);
      } else {
        applyFold(1);
        setTimeout(() => {
          document.getElementById("topContent").innerHTML = buildPageHTML(currentPage);
          resetLayers();
          isFlipping = false;
        }, 590);
      }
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
