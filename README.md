# 🛍️ Vitrin — Online Alışveriş Niyeti Tahmin Projesi

Bir e-ticaret ziyaretçisinin oturum verilerine bakarak **satın alma yapıp yapmayacağını** tahmin eden bir makine öğrenmesi projesi. Proje iki sayfadan oluşur:

1. **`index.html` — Vitrin (Mağaza Demosu):** Gerçekçi bir pazar yeri arayüzü. Ürünlere göz atıp sepete ekledikçe, sağ altta beliren **"Canlı Müşteri Analizi"** widget'ı, gerçek eğitilmiş Karar Ağacı modeliyle **anlık olarak** satın alma olasılığını hesaplar.
2. **`model-card.html` — Model Kartı:** Modelin teknik dokümantasyonu — veri seti, metodoloji, ROC eğrisi, karmaşıklık matrisi, özellik önem düzeyleri ve sınırlamalar.

**🔗 Canlı Demo:** `https://<kullanici-adin>.github.io/<repo-adin>/` *(GitHub Pages'i etkinleştirdikten sonra buraya linkini ekle)*

---

## 📌 Proje Özeti

| | |
|---|---|
| **Problem türü** | İkili sınıflandırma (Binary Classification) |
| **Veri seti** | [UCI Online Shoppers Purchasing Intention Dataset](https://archive.ics.uci.edu/dataset/468/online+shoppers+purchasing+intention+dataset) — 12.330 oturum, 18 değişken |
| **Model** | Decision Tree Classifier (scikit-learn), `max_depth=5`, `class_weight="balanced"` |
| **Test Doğruluğu** | %83.2 |
| **ROC-AUC** | 0.916 |
| **En etkili özellik** | `PageValues` (sayfa değeri) — model kararlarının ~%82'sini açıklıyor |

Detaylı analiz için: [`notebook/online_shoppers_intention_analiz.ipynb`](notebook/online_shoppers_intention_analiz.ipynb)

---

## 🖥️ "Vitrin" Mağaza Demosu Nasıl Çalışıyor?

`index.html`, gerçekçi (ama tamamen kurgusal) bir online alışveriş sitesi arayüzüdür:

- Ürün kartlarına tıklamak → **ProductRelated** sinyali üretir
- "Sepete Ekle" → **PageValues** sinyalini belirgin şekilde artırır (gerçek Google Analytics mantığına benzer şekilde)
- "Hesabım" / "Yardım" / "İade & Değişim" tıklamaları → **Administrative** sinyali üretir
- Sayfada geçirilen her saniye → **ProductRelated_Duration** birikir
- Gerçek takvim ayı ve hafta sonu bilgisi → **Month** / **Weekend** özelliklerine otomatik yansır

Bu sinyaller, `model.js` içine JSON olarak gömülü olan **gerçek eğitilmiş karar ağacının düğüm yapısını** (feature, threshold, children_left, children_right, value) yeniden uygulayarak anlık bir olasılık üretir. Hiçbir API çağrısı, backend ya da veri gönderimi yoktur — tamamen istemci tarafında (client-side) çalışır.

> ⚠️ **Not:** Ürün adları, fiyatları ve renkli ikon görselleri tamamen kurgusaldır; herhangi bir gerçek marka/satıcıyla ilişkisi yoktur.

## 📁 Klasör Yapısı

```
├── index.html            → Vitrin: mağaza demosu + canlı tahmin widget'ı
├── model-card.html        → Modelin teknik dokümantasyonu (model card)
├── model.js               → Ortak: ağaç verisi + predictProba() + renderGauge()
├── shop.css / shop.js      → Mağaza arayüzü stili ve etkileşim mantığı
├── shop-data.js            → Kurgusal ürün kataloğu
├── model-card.css / script.js → Model kartı sayfasının stili ve mantığı
├── notebook/
│   └── online_shoppers_intention_analiz.ipynb → Uçtan uca analiz & model eğitimi
├── data/
│   └── online_shoppers_intention.csv → Ham veri seti
└── README.md
```

## 🚀 Yerelde Çalıştırma

```bash
git clone https: https://github.com/baharbalim/Online-Shoppers-Purchase-Prediction
open index.html   # macOS, ya da çift tıkla (Windows/Linux)
```

Notebook'u çalıştırmak için:
```bash
pip install pandas numpy matplotlib scikit-learn jupyter
jupyter notebook notebook/online_shoppers_intention_analiz.ipynb
```

## 🛠️ Kullanılan Teknolojiler

- **Python:** pandas, numpy, scikit-learn, matplotlib
- **Web:** vanilla HTML / CSS / JavaScript (framework yok, bağımlılık yok)

## 📚 Kaynak

Sakar, C.O., Polat, S.O., Katircioglu, M., Kastro, Y. (2019). *Real-time prediction of online shoppers' purchasing intention using multilayer perceptron and LSTM recurrent neural networks*. Neural Computing and Applications, 31, 6893–6908.

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.
