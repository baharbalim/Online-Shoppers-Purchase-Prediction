/* =====================================================================
   Vitrin mağaza demosu — gezinme davranışını gerçek zamanlı olarak
   Karar Ağacı modeline besleyen etkileşim mantığı.
   model.js dosyasındaki TREE / predictProba / renderGauge / MONTHS_ENCODED
   bu dosyadan önce yüklenmiş olmalıdır.
   ===================================================================== */

/* ---------------------------------------------------------------------
   Oturum durumu (session state) — gerçek zamanlı davranış izleme
   --------------------------------------------------------------------- */
const session = {
  administrative: 0,
  administrativeDuration: 0,
  productRelated: 0,
  productRelatedDuration: 0,
  pageValues: 0,
  cartCount: 0,
  interactionCount: 0,
  startedAt: Date.now(),
};

/** Gerçek takvim ayını, eğitimdeki LabelEncoder sırasına eşler.
 *  Veri setinde Ocak/Nisan verisi bulunmadığından en yakın komşu aya düşürülür. */
function currentMonthEncoded() {
  const jsMonthAbbr = ["Jan", "Feb", "Mar", "Apr", "May", "June", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fallback = { Jan: "Dec", Apr: "Mar" };
  let m = jsMonthAbbr[new Date().getMonth()];
  if (fallback[m]) m = fallback[m];
  return m;
}

function currentWeekendFlag() {
  const day = new Date().getDay(); // 0 = Pazar, 6 = Cumartesi
  return (day === 0 || day === 6) ? 1 : 0;
}

function computeBounceExit() {
  // Etkileşim arttıkça hemen çıkma / çıkış oranı gerçekçi biçimde düşer
  const bounce = Math.max(0.005, 0.2 - session.interactionCount * 0.018);
  const exit = Math.max(0.01, 0.18 - session.interactionCount * 0.014);
  return { bounce, exit };
}

function currentFeatureVector() {
  const { bounce, exit } = computeBounceExit();
  return toFeatureVector({
    Administrative: session.administrative,
    Administrative_Duration: session.administrativeDuration,
    ProductRelated: session.productRelated,
    ProductRelated_Duration: session.productRelatedDuration,
    BounceRates: bounce,
    ExitRates: exit,
    PageValues: session.pageValues,
    Month: MONTHS_ENCODED.indexOf(currentMonthEncoded()),
    Weekend: currentWeekendFlag(),
  });
}

/* ---------------------------------------------------------------------
   Widget güncelleme
   --------------------------------------------------------------------- */
function refreshWidget() {
  const vec = currentFeatureVector();
  const p = predictProba(vec);
  const isBuy = p >= 0.5;

  renderGauge("mini-gauge", p);
  document.getElementById("mini-prob").textContent = (p * 100).toFixed(1) + "%";

  const badge = document.getElementById("mini-badge");
  badge.textContent = isBuy ? "satın alma bekleniyor" : "satın alma beklenmiyor";
  badge.className = "badge " + (isBuy ? "buy" : "nobuy");

  document.getElementById("snap-pr").textContent = session.productRelated;
  document.getElementById("snap-prd").textContent = Math.round(session.productRelatedDuration) + " sn";
  document.getElementById("snap-adm").textContent = session.administrative;
  document.getElementById("snap-pv").textContent = session.pageValues.toFixed(1);
}

function updateSessionTimer() {
  const elapsed = Math.floor((Date.now() - session.startedAt) / 1000);
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");
  document.getElementById("session-timer").textContent = `${mm}:${ss}`;
}

/* ---------------------------------------------------------------------
   Toast
   --------------------------------------------------------------------- */
let toastTimer = null;
function showToast(text) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-text").textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------------------------------------------------------------------
   Kategori navigasyonu
   --------------------------------------------------------------------- */
let activeCategory = "tumu";

function renderCategoryNav() {
  const holder = document.getElementById("cat-nav-list");
  holder.innerHTML = "";
  CATEGORIES.forEach((c) => {
    const chip = document.createElement("button");
    chip.className = "cat-chip" + (c.id === activeCategory ? " active" : "");
    chip.textContent = c.label;
    chip.addEventListener("click", () => {
      activeCategory = c.id;
      session.productRelated += 1;
      session.productRelatedDuration += 8;
      session.interactionCount += 1;
      renderCategoryNav();
      renderProductGrid();
      refreshWidget();
    });
    holder.appendChild(chip);
  });
}

/* ---------------------------------------------------------------------
   Ürün ızgarası
   --------------------------------------------------------------------- */
function renderProductGrid() {
  const grid = document.getElementById("product-grid");
  const list = activeCategory === "tumu" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === activeCategory);
  document.getElementById("grid-count").textContent = `${list.length} ürün`;
  document.getElementById("grid-title").textContent =
    activeCategory === "tumu" ? "Senin İçin Seçtiklerimiz" : CATEGORIES.find((c) => c.id === activeCategory).label;

  grid.innerHTML = "";
  list.forEach((p) => {
    const discount = Math.round(100 - (p.price / p.oldPrice) * 100);
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-card__media" style="background:${p.color}">
        <span class="product-card__discount">-%${discount}</span>
        <button class="product-card__fav" title="Favorilere ekle">♡</button>
        <span class="product-card__icon">${CATEGORY_ICONS[p.cat]}</span>
      </div>
      <div class="product-card__body">
        <div class="product-card__cat">${CATEGORIES.find((c) => c.id === p.cat).label}</div>
        <div class="product-card__name">${p.name}</div>
        <div class="product-card__rating">${starRow(p.rating)}<span>${p.rating} (${p.reviews})</span></div>
        <div class="product-card__price-row">
          <span class="product-card__old">${p.oldPrice} TL</span>
          <span class="product-card__price">${p.price} TL</span>
        </div>
        <button class="product-card__add" data-add="${p.id}">Sepete Ekle</button>
      </div>
    `;
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-add]") || e.target.closest(".product-card__fav")) return;
      openQuickView(p);
    });
    card.querySelector("[data-add]").addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(p);
    });
    grid.appendChild(card);
  });
}

/* ---------------------------------------------------------------------
   Hızlı görünüm modalı
   --------------------------------------------------------------------- */
let currentModalProduct = null;

function openQuickView(p) {
  currentModalProduct = p;
  document.getElementById("modal-media").innerHTML = CATEGORY_ICONS[p.cat];
  document.getElementById("modal-media").style.background = p.color;
  document.getElementById("modal-cat").textContent = CATEGORIES.find((c) => c.id === p.cat).label;
  document.getElementById("modal-name").textContent = p.name;
  document.getElementById("modal-old-price").textContent = p.oldPrice + " TL";
  document.getElementById("modal-price").textContent = p.price + " TL";
  document.getElementById("modal-backdrop").classList.add("open");

  // Ürün detayına bakmak, gerçek bir sitede olduğu gibi ürün ilgisi (ProductRelated) sinyali üretir
  session.productRelated += 1;
  session.productRelatedDuration += 42;
  session.interactionCount += 1;
  refreshWidget();
}

function closeQuickView() {
  document.getElementById("modal-backdrop").classList.remove("open");
  currentModalProduct = null;
}

function addToCart(p) {
  session.cartCount += 1;
  document.getElementById("cart-count").textContent = session.cartCount;
  // Sepete ekleme, Google Analytics'teki yüksek "PageValues" sinyaline karşılık gelir
  session.pageValues += 14 + p.price / 60;
  session.productRelated += 1;
  session.productRelatedDuration += 20;
  session.interactionCount += 2;
  refreshWidget();
  showToast(`"${p.name}" sepete eklendi`);
  closeQuickView();
}

/* ---------------------------------------------------------------------
   Yönetimsel (administrative) sayfa tıklamaları
   --------------------------------------------------------------------- */
function initAdminTriggers() {
  document.querySelectorAll("[data-admin]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (el.tagName === "A") e.preventDefault();
      session.administrative += 1;
      session.administrativeDuration += 26;
      session.interactionCount += 1;
      refreshWidget();
      showToast("Bu bölüm yalnızca demo amaçlıdır");
    });
  });
}

/* ---------------------------------------------------------------------
   Widget aç/kapa
   --------------------------------------------------------------------- */
function initWidgetToggle() {
  const widget = document.getElementById("analytics-widget");
  document.getElementById("widget-head").addEventListener("click", () => {
    widget.classList.toggle("collapsed");
  });
}

/* ---------------------------------------------------------------------
   Kampanya geri sayımı (dekoratif)
   --------------------------------------------------------------------- */
function initCountdown() {
  let total = 3 * 3600 + 24 * 60 + 10;
  const el = document.getElementById("countdown");
  setInterval(() => {
    total = total > 0 ? total - 1 : 3 * 3600 + 24 * 60 + 10;
    const h = String(Math.floor(total / 3600)).padStart(2, "0");
    const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    el.textContent = `${h}:${m}:${s}`;
  }, 1000);
}

/* ---------------------------------------------------------------------
   Pasif gezinme süresi — sayfada geçirilen her saniye, genel bir ürün
   sayfası ilgisi olarak biriktirilir (gerçekçi "oturum süresi" hissi).
   --------------------------------------------------------------------- */
function initPassiveTicking() {
  setInterval(() => {
    session.productRelatedDuration += 1;
    updateSessionTimer();
    refreshWidget();
  }, 1000);
}

/* ---------------------------------------------------------------------
   Başlangıç
   --------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderCategoryNav();
  renderProductGrid();
  initAdminTriggers();
  initWidgetToggle();
  initCountdown();
  initPassiveTicking();
  refreshWidget();

  document.getElementById("modal-close").addEventListener("click", closeQuickView);
  document.getElementById("modal-cancel").addEventListener("click", closeQuickView);
  document.getElementById("modal-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "modal-backdrop") closeQuickView();
  });
  document.getElementById("modal-add").addEventListener("click", () => {
    if (currentModalProduct) addToCart(currentModalProduct);
  });
  document.getElementById("hero-cta").addEventListener("click", () => {
    document.getElementById("product-grid").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.getElementById("cart-btn").addEventListener("click", () => {
    showToast(session.cartCount > 0 ? `Sepetinizde ${session.cartCount} ürün var` : "Sepetiniz boş");
  });
});
