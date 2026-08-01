const TREE = {"feature": [8, 10, 10, 1, 3, -2, -2, 5, -2, -2, 16, -2, -2, 5, 1, 4, -2, -2, 5, -2, -2, 7, 7, -2, -2, 5, -2, -2, 8, 7, 4, 8, -2, -2, 10, -2, -2, 8, 10, -2, -2, 3, -2, -2, 6, 0, 3, -2, -2, 7, -2, -2, 0, 6, -2, -2, 4, -2, -2], "threshold": [0.05254204571247101, 6.5, 4.5, 1.0, 15.375, -2.0, -2.0, 97.70000076293945, -2.0, -2.0, 0.5, -2.0, -2.0, 1198.7083740234375, 5.5333333015441895, 2.5, -2.0, -2.0, 33.66666603088379, -2.0, -2.0, 0.040958188474178314, 0.00433733151294291, -2.0, -2.0, 4748.8046875, -2.0, -2.0, 15.416931629180908, 0.04151785746216774, 37.5, 15.30282974243164, -2.0, -2.0, 6.5, -2.0, -2.0, 10.636600017547607, 0.5, -2.0, -2.0, 107.25, -2.0, -2.0, 0.00036576250568032265, 3.5, 709.0, -2.0, -2.0, 0.02731157746165991, -2.0, -2.0, 13.5, 0.000630899507086724, -2.0, -2.0, 143.0, -2.0, -2.0], "children_left": [1, 2, 3, 4, 5, -1, -1, 8, -1, -1, 11, -1, -1, 14, 15, 16, -1, -1, 19, -1, -1, 22, 23, -1, -1, 26, -1, -1, 29, 30, 31, 32, -1, -1, 35, -1, -1, 38, 39, -1, -1, 42, -1, -1, 45, 46, 47, -1, -1, 50, -1, -1, 53, 54, -1, -1, 57, -1, -1], "children_right": [28, 13, 10, 7, 6, -1, -1, 9, -1, -1, 12, -1, -1, 21, 18, 17, -1, -1, 20, -1, -1, 25, 24, -1, -1, 27, -1, -1, 44, 37, 34, 33, -1, -1, 36, -1, -1, 41, 40, -1, -1, 43, -1, -1, 52, 49, 48, -1, -1, 51, -1, -1, 56, 55, -1, -1, 58, -1, -1], "value": [[0.49999999999997974, 0.49999999999998135], [0.8253720203659003, 0.17462797963400092], [0.937208734354607, 0.06279126564539832], [0.8422334689657396, 0.1577665310342825], [0.9341405811868603, 0.06585941881313968], [0.9543476277094732, 0.04565237229052684], [0.6759978860979856, 0.32400211390201467], [0.7442675833401506, 0.2557324166598494], [0.5033857769877115, 0.49661422301228736], [0.780663704745675, 0.21933629525432569], [1.0, 0.0], [1.0, 0.0], [1.0, 0.0], [0.6332507232693061, 0.36674927673073004], [0.7274012426161797, 0.2725987573838399], [0.8046071286293456, 0.19539287137065464], [0.9700545898577788, 0.029945410142220824], [0.767981567640971, 0.23201843235902886], [0.6494981871683063, 0.35050181283169407], [0.2916790553455377, 0.7083209446544618], [0.7000125924193658, 0.2999874075806351], [0.48674874090654874, 0.513251259093449], [0.4582527537206776, 0.5417472462793205], [1.0, 0.0], [0.44388908069426736, 0.556110919305731], [0.8757173307099524, 0.12428266929004762], [0.9303634662925103, 0.06963653370748987], [0.4226561418086138, 0.5773438581913861], [0.12319943771438914, 0.8768005622856142], [0.20822230613820036, 0.7917776938618125], [0.1938648449957483, 0.806135155004266], [0.12262140268844156, 0.8773785973115559], [0.11833126550868484, 0.8816687344913126], [1.0, 0.0], [0.2350261419365308, 0.7649738580634691], [0.3293000419210694, 0.670699958078931], [0.1492579113434158, 0.8507420886565826], [0.4813709025315661, 0.5186290974684328], [0.6307460659561276, 0.3692539340438726], [0.15470397404703976, 0.8452960259529602], [0.7118767061750578, 0.2881232938249423], [0.2554858584280198, 0.7445141415719804], [0.18617929822849066, 0.8138207017715096], [1.0, 0.0], [0.0705946338622872, 0.9294053661377248], [0.03885246480059137, 0.9611475351994114], [0.02117518678845949, 0.9788248132115412], [0.020760475191490244, 0.9792395248085107], [1.0, 0.0], [0.08484646300973805, 0.9151535369902605], [0.07923597175336267, 0.9207640282466362], [0.5233794443809306, 0.4766205556190693], [0.139538772236461, 0.8604612277635373], [0.13292044931356856, 0.8670795506864297], [1.0, 0.0], [0.13056195757378075, 0.8694380424262176], [0.4606494458579501, 0.5393505541420502], [1.0, 0.0], [0.057498116051243414, 0.9425018839487567]]};

const FEATURE_IMPORTANCE = [{"feature": "PageValues", "importance": 0.8262513675}, {"feature": "Month", "importance": 0.0964858975}, {"feature": "ProductRelated_Duration", "importance": 0.0297506651}, {"feature": "ExitRates", "importance": 0.0148136165}, {"feature": "Administrative_Duration", "importance": 0.0127919319}, {"feature": "ProductRelated", "importance": 0.0082856567}, {"feature": "BounceRates", "importance": 0.005327586}, {"feature": "Informational_Duration", "importance": 0.0039758407}, {"feature": "Administrative", "importance": 0.0023174382}, {"feature": "Weekend", "importance": 0.0}, {"feature": "Informational", "importance": 0.0}, {"feature": "OperatingSystems", "importance": 0.0}, {"feature": "SpecialDay", "importance": 0.0}, {"feature": "Browser", "importance": 0.0}, {"feature": "Region", "importance": 0.0}, {"feature": "TrafficType", "importance": 0.0}, {"feature": "VisitorType", "importance": 0.0}];


/* =====================================================================
   Ortak model yardımcıları — hem model-card.html hem index.html (mağaza
   demosu) tarafından kullanılır.
   ===================================================================== */

const FEATURE_ORDER = [
  "Administrative", "Administrative_Duration", "Informational", "Informational_Duration",
  "ProductRelated", "ProductRelated_Duration", "BounceRates", "ExitRates", "PageValues",
  "SpecialDay", "Month", "OperatingSystems", "Browser", "Region", "TrafficType",
  "VisitorType", "Weekend"
];

// Ağaç dallanmasında pratikte kullanılmayan (importance ≈ 0) alanlar için sabit varsayılanlar
const HIDDEN_DEFAULTS = {
  Informational: 0,
  SpecialDay: 0,
  OperatingSystems: 2,
  Browser: 2,
  Region: 1,
  TrafficType: 2,
  VisitorType: 2, // Returning_Visitor
};

// LabelEncoder ile üretilen alfabetik ay sırası (eğitimdeki ile birebir aynı olmalı)
const MONTHS_ENCODED = ["Aug", "Dec", "Feb", "Jul", "June", "Mar", "May", "Nov", "Oct", "Sep"];
const MONTH_LABELS_TR = {
  Feb: "Şubat", Mar: "Mart", May: "Mayıs", June: "Haziran", Jul: "Temmuz",
  Aug: "Ağustos", Sep: "Eylül", Oct: "Ekim", Nov: "Kasım", Dec: "Aralık",
};

/** Karar ağacında kökten yaprağa iterek P(satın alma) döndürür. */
function predictProba(featureVector) {
  let node = 0;
  while (TREE.children_left[node] !== -1) {
    const f = TREE.feature[node];
    const t = TREE.threshold[node];
    node = featureVector[f] <= t ? TREE.children_left[node] : TREE.children_right[node];
  }
  return TREE.value[node][1]; // P(Revenue = True)
}

/** { Administrative: .., PageValues: .., ... } biçimindeki bir nesneyi
 *  ağacın beklediği sıralı vektöre çevirir; eksik alanlar için
 *  HIDDEN_DEFAULTS veya 0 kullanılır. */
function toFeatureVector(obj) {
  return FEATURE_ORDER.map((key) => {
    if (obj[key] !== undefined) return obj[key];
    if (HIDDEN_DEFAULTS[key] !== undefined) return HIDDEN_DEFAULTS[key];
    return 0;
  });
}

/** Yarım daire gösterge (gauge) — SVG. containerId verilen elemente basılır. */
function renderGauge(containerId, p) {
  const holder = document.getElementById(containerId);
  if (!holder) return;
  const w = 220, h = 130, cx = w / 2, cy = 110, r = 90;
  const angleFor = (frac) => Math.PI - frac * Math.PI;
  const pointAt = (frac) => {
    const a = angleFor(frac);
    return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  };
  const [sx, sy] = pointAt(0);
  const [ex, ey] = pointAt(1);
  const [px, py] = pointAt(p);
  const trackPath = `M ${sx} ${sy} A ${r} ${r} 0 0 1 ${ex} ${ey}`;
  const large = p > 0.5 ? 1 : 0;
  const fillPath = `M ${sx} ${sy} A ${r} ${r} 0 ${large} 1 ${px} ${py}`;
  const color = p >= 0.5 ? "var(--forest, #4c7a5e)" : "var(--red, #a8503f)";

  holder.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
      <path d="${trackPath}" fill="none" stroke="rgba(232,227,212,0.14)" stroke-width="14" stroke-linecap="round"/>
      <path d="${fillPath}" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="${px}" cy="${py}" r="6.5" fill="${color}" stroke="#14140f" stroke-width="3"/>
    </svg>
    <div class="gauge-num">${(p * 100).toFixed(1)}%</div>
  `;
}
