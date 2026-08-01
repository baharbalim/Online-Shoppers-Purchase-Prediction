/* =====================================================================
   model-card.html sayfasına özel görselleştirme ve etkileşim kodu.
   Ağaç verisi ve predictProba/renderGauge fonksiyonları model.js içinde
   tanımlıdır — bu dosyadan önce yüklenmelidir.
   ===================================================================== */

const FEATURE_IMPORTANCE = [{"feature": "PageValues", "importance": 0.8262513675}, {"feature": "Month", "importance": 0.0964858975}, {"feature": "ProductRelated_Duration", "importance": 0.0297506651}, {"feature": "ExitRates", "importance": 0.0148136165}, {"feature": "Administrative_Duration", "importance": 0.0127919319}, {"feature": "ProductRelated", "importance": 0.0082856567}, {"feature": "BounceRates", "importance": 0.005327586}, {"feature": "Informational_Duration", "importance": 0.0039758407}, {"feature": "Administrative", "importance": 0.0023174382}, {"feature": "Weekend", "importance": 0.0}, {"feature": "Informational", "importance": 0.0}, {"feature": "OperatingSystems", "importance": 0.0}, {"feature": "SpecialDay", "importance": 0.0}, {"feature": "Browser", "importance": 0.0}, {"feature": "Region", "importance": 0.0}, {"feature": "TrafficType", "importance": 0.0}, {"feature": "VisitorType", "importance": 0.0}];

const ROC_POINTS = [{"fpr": 0.0, "tpr": 0.0}, {"fpr": 0.0072, "tpr": 0.2277}, {"fpr": 0.0072, "tpr": 0.2304}, {"fpr": 0.013, "tpr": 0.3194}, {"fpr": 0.0331, "tpr": 0.4319}, {"fpr": 0.0643, "tpr": 0.589}, {"fpr": 0.0773, "tpr": 0.7094}, {"fpr": 0.0777, "tpr": 0.7094}, {"fpr": 0.0792, "tpr": 0.7173}, {"fpr": 0.083, "tpr": 0.7356}, {"fpr": 0.1137, "tpr": 0.7853}, {"fpr": 0.1142, "tpr": 0.7853}, {"fpr": 0.1723, "tpr": 0.856}, {"fpr": 0.1819, "tpr": 0.8665}, {"fpr": 0.1876, "tpr": 0.8665}, {"fpr": 0.2687, "tpr": 0.8953}, {"fpr": 0.273, "tpr": 0.9084}, {"fpr": 0.3589, "tpr": 0.9555}, {"fpr": 0.4467, "tpr": 0.9869}, {"fpr": 0.4549, "tpr": 0.9921}, {"fpr": 0.5782, "tpr": 0.9948}, {"fpr": 0.5964, "tpr": 0.9974}, {"fpr": 1.0, "tpr": 1.0}];

function buildFeatureVector(form) {
  const get = (id) => parseFloat(form.querySelector(`#${id}`).value || 0);
  return toFeatureVector({
    Administrative: get("Administrative"),
    Administrative_Duration: get("Administrative_Duration"),
    Informational_Duration: get("Informational_Duration"),
    ProductRelated: get("ProductRelated"),
    ProductRelated_Duration: get("ProductRelated_Duration"),
    BounceRates: get("BounceRates") / 100,
    ExitRates: get("ExitRates") / 100,
    PageValues: get("PageValues"),
    Month: MONTHS_ENCODED.indexOf(form.querySelector("#Month").value),
    Weekend: form.querySelector("#Weekend").checked ? 1 : 0,
  });
}

function initSliders() {
  const ids = [
    "PageValues", "ProductRelated_Duration", "ProductRelated",
    "ExitRates", "BounceRates", "Administrative_Duration", "Administrative",
    "Informational_Duration",
  ];
  ids.forEach((id) => {
    const input = document.getElementById(id);
    const label = document.getElementById("v-" + id);
    if (!input || !label) return;
    const update = () => { label.textContent = input.value; };
    input.addEventListener("input", update);
    update();
  });
}

function renderRocChart() {
  const holder = document.getElementById("roc-chart");
  if (!holder) return;
  const w = 320, h = 240, pad = 30;
  const X = (fpr) => pad + fpr * (w - pad * 1.4);
  const Y = (tpr) => (h - pad) - tpr * (h - pad * 1.6);
  const linePoints = ROC_POINTS.map((pt) => `${X(pt.fpr)},${Y(pt.tpr)}`).join(" ");
  const areaPoints = `${X(0)},${Y(0)} ${linePoints} ${X(1)},${Y(0)}`;

  holder.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}">
      <line x1="${X(0)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(1)}" stroke="rgba(232,227,212,0.18)" stroke-width="1" stroke-dasharray="3 4" />
      <polygon points="${areaPoints}" fill="rgba(76,122,94,0.14)" />
      <polyline points="${linePoints}" fill="none" stroke="var(--forest)" stroke-width="2.5" stroke-linejoin="round" />
      <line x1="${X(0)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(0)}" stroke="rgba(232,227,212,0.3)" stroke-width="1" />
      <line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(1)}" stroke="rgba(232,227,212,0.3)" stroke-width="1" />
      <text x="${X(0)}" y="${h - 8}" class="roc-axis-label">0</text>
      <text x="${X(1) - 14}" y="${h - 8}" class="roc-axis-label">1.0 FPR</text>
      <text x="${X(0) - 22}" y="${Y(1) + 4}" class="roc-axis-label">1.0</text>
    </svg>
  `;
}

function renderFeatureChart() {
  const wrap = document.getElementById("feature-chart");
  if (!wrap) return;
  const top = FEATURE_IMPORTANCE.slice(0, 8);
  const max = top[0].importance;
  top.forEach((f) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    const pct = Math.max((f.importance / max) * 100, 1.5);
    row.innerHTML = `
      <span class="fname">${f.feature}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${pct}%"></span></span>
      <span class="fval">${(f.importance * 100).toFixed(1)}%</span>
    `;
    wrap.appendChild(row);
  });
}

function initInferForm() {
  const form = document.getElementById("infer-form");
  if (!form) return;

  const monthSelect = form.querySelector("#Month");
  MONTHS_ENCODED.forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m;
    opt.textContent = MONTH_LABELS_TR[m] || m;
    monthSelect.appendChild(opt);
  });
  monthSelect.value = "Nov";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const vec = buildFeatureVector(form);
    const p1 = predictProba(vec);
    const isBuy = p1 >= 0.5;

    renderGauge("gauge", p1);

    const badge = document.getElementById("verdict");
    badge.textContent = isBuy ? "SATIN ALMA BEKLENİYOR" : "SATIN ALMA BEKLENMİYOR";
    badge.className = "verdict-badge " + (isBuy ? "buy" : "nobuy");

    document.getElementById("result-meta").textContent =
      `Karar ağacı yaprak düğümü · ${new Date().toLocaleTimeString("tr-TR")} itibarıyla hesaplandı`;
  });

  form.dispatchEvent(new Event("submit"));
}

document.addEventListener("DOMContentLoaded", () => {
  initSliders();
  initInferForm();
  renderFeatureChart();
  renderRocChart();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
