# MİMARİ VE TASARIM TALİMATI — SAVUNMA SANAYİİ VE ROBOTİK ÜRETİM FİZİBİLİTE PORTALI

Bu belge, portalın teknik mimarisini, rota yapısını, tasarım sistemini, veri kontratını ve zorunlu işlevsel kurallarını tanımlar. Tüm geliştirme modülleri bu belgedeki standartlara uymalıdır.

## 1. Teknoloji Yığını

| Katman | Teknoloji | Sürüm / Not |
| :--- | :--- | :--- |
| Çekirdek Arayüz | React | `^18.3.1` |
| Derleme Aracı | Vite | `^6.0.5` |
| Dil & Tip Güvenliği | TypeScript | `^5.7.2` (`strict: true`) |
| Stil Sistemi | Tailwind CSS + PostCSS + Autoprefixer | `^3.4.17` |
| Yönlendirme | React Router DOM | `^6.28.0` |
| İkon Kütüphanesi | Lucide React | `^0.469.0` |
| Tipografi | Inter (Google Fonts) + `system-ui` | `tabular-nums` aktif |

## 2. Rota Yapısı

| Rota | Sayfa | Sorumluluk |
| :--- | :--- | :--- |
| `/` | Ana Sayfa (Yatırımcı Kontrol Paneli & Katalog) | Özet KPI şeridi, arama/filtreleme/sıralama, 25 ürün kartı grid yapısı, karşılaştırma seçici çubuğu. |
| `/urun/:slug` | Ürün Detay Sayfası (Fizibilite Dosyası) | 6 standart blok: Hero & KPI kartları, Teknik Görev & Pazar Gerekçesi, Üretim Profili & Makine Parkuru, Finansal Senaryo Tablosu, TR + Global Müşteri & Rekabet Haritası, Sertifikasyon/Riskler/Yol Haritası. |
| `/karsilastir` | Karşılaştırma Modülü | Seçilen 2–4 ürünün sermaye, kâr marjı, geri dönüş süresi, kapasite, gelir modeli, tesis alanı ve risk/sertifikasyon başlıklarında yan yana kıyaslanması. |

## 3. Tasarım Sistemi ve Kurumsal Estetik

### Renk Paleti

- **Sayfa Zemini:** `#F8FAFC` (`bg-slate-50`)
- **Kart / Yüzey Zemini:** `#FFFFFF` (`bg-white`)
- **Ana Metin / Başlık / Güçlü Vurgu:** `#0F172A` (`text-slate-900`)
- **Gelir & Kârlılık / Olumlu Göstergeler:** `emerald-700` (arka plan `emerald-50`, kenarlık `emerald-200`)
- **Yatırım Ölçeği / Uyarı / Ön Fizibilite Rozeti:** `amber-700` (arka plan `amber-50`, kenarlık `amber-200`)
- **Kategori / Teknik Vurgu / Bağlantılar:** `blue-700` (arka plan `blue-50`, kenarlık `blue-200`)
- **Sınır Çizgileri ve İkincil Metinler:** `slate-200` / `slate-300` kenarlıklar, `slate-600` / `slate-500` yardımcı metinler.

### Tipografi ve Sayısal Hizalama

- Ana font ailesi: `Inter`, `system-ui`, sans-serif.
- Tüm finansal tutarlar, yüzdeler, kapasite aralıkları, ürün kodları ve tablo değerleri **`tabular-nums`** (`font-variant-numeric: tabular-nums`) ile hizalanır.
- Yüksek kontrast ve okunabilir satır aralıkları korunur; gereksiz gölge ve aşırı yuvarlak hatlar yerine keskin, kurumsal sanayi estetiği tercih edilir.

### Kesin Görsel ve İçerik Kuralları

- **Emoji Yasağı:** Arayüzde, rozetlerde, başlıklarda, butonlarda veya yer tutucularda emoji **kesinlikle kullanılmaz**. Tüm semboller `lucide-react` ikonlarıyla çizilir.
- **Ön Fizibilite Şeffaflığı:** Tüm finansal ve kapasite değerleri min–max aralığı olarak ve `"Ön Fizibilite Tahmini"` uyarısıyla birlikte gösterilir.
- **Veri Doğruluğu:** Hiçbir ürün verisi, müşteri adı veya finansal aralık uydurulmaz; tek doğruluk kaynağı proje veri dosyalarıdır (`data/inventory/paket-01..05.json` kaynaklı TypeScript veri modülleri).

### Yazdırma / Yatırımcı Raporu (`@media print`) Desteği

- Ürün detay ve karşılaştırma ekranları doğrudan PDF çıktısına (`window.print()`) uygundur.
- Navigasyon, filtre çubuğu ve etkileşimli butonlar `print:hidden` ile gizlenir.
- Kartlar, KPI kutuları ve tablo satırları `break-inside-avoid` ile sayfa bölünmelerinden korunur.
- `print-color-adjust: exact` ile kurumsal rozet ve tablo başlık renkleri korunur.

## 4. Zorunlu İşlevsel Özellikler

1. **Çoklu Filtreleme ve Arama:** Kategori, gelir modeli, yatırım ölçeği ve metin araması (`slug`, ürün adı, kısa özet) ile anlık daraltma.
2. **Sıralama:** Varsayılan katalog sırası (`#01`–`#25`), tahmini CAPEX (artan/azalan), hedef brüt marj (artan/azalan) ve geri dönüş süresi (artan/azalan).
3. **Kalıcı Karşılaştırma Listesi:** `CompareContext` üzerinden en fazla **4 ürün** seçilebilir (`MAX_COMPARE_ITEMS = 4`). Seçimler `localStorage` (`metech-compare-ids`) içinde güvenli JSON okuma/yazma ile saklanır.
4. **Standart 6 Bloklu Detay Görünümü:** Her ürün detay sayfası aynı görsel hiyerarşi ve bölüm sırasıyla render edilir.
5. **Birim ve Aralık Biçimlendirme:** `src/utils/formatters.ts` tüm TR yerel sayı ve USD aralık biçimlendirmelerinden sorumludur.
6. **Kodsuz Görsel Entegrasyonu:** Harici katalog görselleri `public/images/products/` klasörüne bırakıldığında ek kod değişikliği olmadan otomatik yüklenir.

## 5. `ProductImage` Fallback Mekanizması

Bileşen: `src/components/common/ProductImage.tsx`

- Sabit dosya adlandırma standardı: `/images/products/{id}-{slug}.png` (ör. `/images/products/01-155mm-120mm-bos-govde.png`).
- `imagePath` değiştiğinde `hasError` durumu sıfırlanır ve görsel yeniden denenir.
- Görsel başarıyla yüklendiğinde `object-contain` ve `bg-slate-50` ile oran bozulmadan gösterilir.
- Görsel dosyası henüz klasörde yoksa veya yükleme hatası (`onError`) oluşursa kırık tarayıcı ikonu **asla** gösterilmez; `.blueprint-grid` teknik ızgara deseni üzerinde `lucide-react` ikonu (`Box`), `#id` ürün kodu, ürün adı ve beklenen dosya adı (`imagePath.split('/').pop()`) kurumsal bir yer tutucu olarak render edilir.

## 6. Klasör Yapısı

```text
metech/
├── data/
│   └── inventory/          # Kaynak JSON paketleri (paket-01..05.json) — salt okunur kaynak
├── docs/
│   ├── PROJE_RAPORU.md     # Proje tanım ve kapsam raporu
│   ├── ARCHITECTURE.md     # Bu mimari ve tasarım talimatı
│   ├── products/           # Bireysel ürün dokümanları (01..25-*.md)
│   └── raw/                # Ham paket kayıtları
├── public/
│   └── images/
│       └── products/       # Harici ürün görselleri (.gitkeep + 01..25-*.png)
└── src/
    ├── components/
    │   ├── common/         # ProductImage, ScaleBadge vb. ortak bileşenler
    │   ├── layout/         # Üst başlık, alt bilgi, sayfa iskeleti
    │   ├── catalog/        # Filtre çubuğu, özet şeridi, ürün kartları
    │   └── detail/         # 6 standart fizibilite bloğu bileşenleri
    ├── context/            # CompareContext
    ├── data/
    │   └── products/       # Tip güvenli TypeScript ürün modülleri
    ├── pages/              # Ana sayfa, Ürün Detay, Karşılaştırma sayfaları
    ├── types/
    │   └── product.ts      # Tek tip veri kontratı
    ├── utils/
    │   └── formatters.ts   # TR / USD formatlama yardımcıları
    ├── App.tsx             # Rota ve provider yapılandırması
    ├── index.css           # Tailwind direktifleri, blueprint-grid, print stilleri
    └── main.tsx            # React giriş noktası
```

## 7. Veri Kontratı (`src/types/product.ts`)

```ts
export type ProductCategory =
  | 'muhimmat-sarf'
  | 'taktik-iha-sarf'
  | 'yedek-parca-asinma'
  | 'bant-tedariki-bilesen';

export type RevenueModel =
  | 'tek-kullanimlik-sarf'
  | 'periyodik-yenileme'
  | 'coklu-adet-bant';

export type InvestmentScale =
  | 'dusuk'
  | 'dusuk-orta'
  | 'orta'
  | 'orta-buyuk'
  | 'buyuk';

export interface NumericRange {
  min: number;
  max: number;
}

export interface ProductKPIs {
  capexUsd: NumericRange;
  workingCapital6MoUsd: NumericRange;
  grossMarginPct: NumericRange;
  monthlyCapacity: {
    min: number;
    max: number;
    unitLabel: string;
  };
  paybackMonths: NumericRange;
}

export interface ProductionProfile {
  coreMachines: string[];
  minFacilityAreaM2: NumericRange;
  facilityNotes: string;
  initialTeam: string[];
  workflowSteps: string[];
}

export interface FinancialScenario {
  tierName: string;
  monthlyUnits: number;
  unitLabel: string;
  unitCostUsd: NumericRange;
  unitPriceUsd: NumericRange;
  monthlyRevenueUsd: NumericRange;
  monthlyGrossProfitUsd: NumericRange;
}

export interface MarketAnalysis {
  trBuyers: string[];
  globalTargets: string[];
  competitorsAndDifferentiation: string;
}

export interface RoadmapStep {
  phase: string;
  title: string;
  details: string;
}

export interface ComplianceAndRoadmap {
  certifications: string[];
  keyRisks: string[];
  roadmapSteps: RoadmapStep[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortSummary: string;
  imagePath: string;
  category: ProductCategory;
  categoryLabel: string;
  revenueModel: RevenueModel;
  revenueModelLabel: string;
  investmentScale: InvestmentScale;
  investmentScaleLabel: string;
  scenarioBasisNote: string;
  kpis: ProductKPIs;
  technicalRole: string;
  whyThisProduct: string;
  production: ProductionProfile;
  scenarios: FinancialScenario[];
  market: MarketAnalysis;
  compliance: ComplianceAndRoadmap;
}
```
