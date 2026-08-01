/* =====================================================================
   Kurgusal ürün kataloğu — tamamen demo amaçlı, gerçek marka/ürün değildir.
   İkonlar (emoji) kategori temsilidir; gerçek ürün fotoğrafı kullanılmaz.
   ===================================================================== */

const CATEGORIES = [
  { id: "tumu", label: "Tümü" },
  { id: "kadin", label: "Kadın Giyim" },
  { id: "erkek", label: "Erkek Giyim" },
  { id: "elektronik", label: "Elektronik" },
  { id: "ev", label: "Ev & Yaşam" },
  { id: "ayakkabi", label: "Ayakkabı & Çanta" },
  { id: "kozmetik", label: "Kozmetik" },
  { id: "supermarket", label: "Süpermarket" },
];

const CATEGORY_ICONS = {
  kadin: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6h12l4 8-6 4v22H20V18l-6-4z"/><path d="M18 6c0 3 2.5 5 6 5s6-2 6-5"/></svg>`,
  erkek: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8l8 4 8-4 6 6-5 5-3-2v21H14V17l-3 2-5-5z"/></svg>`,
  elektronik: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="6" width="30" height="30" rx="3"/><circle cx="24" cy="21" r="6"/><path d="M18 38h12M24 38v4"/></svg>`,
  ev: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22 24 9l16 13"/><path d="M12 19v19h24V19"/><path d="M19 38v-9h10v9"/></svg>`,
  ayakkabi: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 33c0-6 3-9 8-11l7-6c2-2 4-2 6-1l9 5c3 2 5 4 5 8v6H7v-1z"/><path d="M7 33h34M18 22v6"/></svg>`,
  kozmetik: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="16" height="24" rx="3"/><path d="M20 16v-5a4 4 0 0 1 8 0v5"/><path d="M16 24h16"/></svg>`,
  supermarket: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12h4l3 21a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3l2-14H15"/><circle cx="20" cy="40" r="2.2"/><circle cx="32" cy="40" r="2.2"/></svg>`,
};

function starRow(rating) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  let out = "";
  for (let i = 0; i < 5; i++) {
    const state = i < full ? "full" : (i === full && hasHalf ? "half" : "empty");
    out += `<svg class="star star--${state}" viewBox="0 0 20 20" width="12" height="12"><path d="M10 1.5l2.6 5.6 6 .7-4.5 4.2 1.2 6-5.3-3-5.3 3 1.2-6L1.4 7.8l6-.7z"/></svg>`;
  }
  return out;
}

const PRODUCTS = [
  { id: 1, cat: "kadin", icon: "👗", name: "Straight Kesim Keten Elbise", price: 349, oldPrice: 699, rating: 4.6, reviews: 812, color: "#fbeaf1" },
  { id: 2, cat: "erkek", icon: "🧥", name: "Oversize Kaban", price: 899, oldPrice: 1499, rating: 4.4, reviews: 233, color: "#eef1fb" },
  { id: 3, cat: "elektronik", icon: "🎧", name: "Kablosuz Gürültü Önleyici Kulaklık", price: 1299, oldPrice: 1899, rating: 4.7, reviews: 1502, color: "#eafaf0" },
  { id: 4, cat: "elektronik", icon: "⌚", name: "Akıllı Saat Spor Serisi", price: 2199, oldPrice: 3199, rating: 4.5, reviews: 640, color: "#fff4e6" },
  { id: 5, cat: "ev", icon: "🕯️", name: "Aromaterapi Mum Seti (3'lü)", price: 259, oldPrice: 399, rating: 4.8, reviews: 344, color: "#f5eefc" },
  { id: 6, cat: "ev", icon: "🍳", name: "Granit Kaplama Tava Seti", price: 799, oldPrice: 1199, rating: 4.3, reviews: 210, color: "#eaf6fb" },
  { id: 7, cat: "ayakkabi", icon: "👟", name: "Örgü Detaylı Spor Ayakkabı", price: 649, oldPrice: 999, rating: 4.5, reviews: 987, color: "#fdeeee" },
  { id: 8, cat: "ayakkabi", icon: "👜", name: "Deri Görünümlü Omuz Çantası", price: 449, oldPrice: 799, rating: 4.2, reviews: 156, color: "#f3f0fb" },
  { id: 9, cat: "kozmetik", icon: "💄", name: "Mat Likit Ruj Seti", price: 189, oldPrice: 299, rating: 4.6, reviews: 1120, color: "#fdeaf3" },
  { id: 10, cat: "kozmetik", icon: "🧴", name: "C Vitaminli Nemlendirici Serum", price: 229, oldPrice: 349, rating: 4.7, reviews: 890, color: "#eafaf4" },
  { id: 11, cat: "supermarket", icon: "☕", name: "Filtre Kahve Çekirdeği 1kg", price: 379, oldPrice: 499, rating: 4.6, reviews: 405, color: "#f6f0e8" },
  { id: 12, cat: "supermarket", icon: "🍯", name: "Doğal Süzme Bal 850g", price: 259, oldPrice: 349, rating: 4.9, reviews: 322, color: "#fff8e6" },
  { id: 13, cat: "kadin", icon: "👖", name: "Yüksek Bel Mom Jean", price: 429, oldPrice: 749, rating: 4.4, reviews: 601, color: "#eaf1fb" },
  { id: 14, cat: "erkek", icon: "👕", name: "Slim Fit Oxford Gömlek", price: 399, oldPrice: 599, rating: 4.3, reviews: 288, color: "#f0f4fb" },
  { id: 15, cat: "elektronik", icon: "🔌", name: "65W Hızlı Şarj Adaptörü", price: 349, oldPrice: 499, rating: 4.5, reviews: 743, color: "#eef7f2" },
  { id: 16, cat: "ev", icon: "🪴", name: "Seramik Saksı Üçlü Set", price: 299, oldPrice: 449, rating: 4.6, reviews: 176, color: "#eef7ee" },
];
