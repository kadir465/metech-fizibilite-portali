import type { Product } from '../../types/product';

export const paket4Products: Product[] = [
  {
    id: '16',
    slug: 'askeri-endustriyel-hidrolik-yakit-filtre',
    name: 'Askeri ve Endüstriyel Hidrolik, Yakıt ve Hava Filtreleri',
    shortSummary:
      'Zırhlı kara araçları, askeri gemiler, havacılık yer destek ekipmanları ve ağır endüstriyel presler için 200–420 bar mikro-cam elyaf hidrolik, yakıt-su ayırıcı ve hava filtreleridir. Periyodik bakım saatleri dolduğunda zorunlu olarak değiştiği için öngörülebilir bir sarf gelir modeli sunar.',
    imagePath: '/images/products/16-askeri-endustriyel-hidrolik-yakit-filtre.jpeg',
    galleryImages: [
      {
        src: '/images/products/16-askeri-endustriyel-hidrolik-yakit-filtre.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/16-askeri-endustriyel-hidrolik-yakit-filtre-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/16-askeri-endustriyel-hidrolik-yakit-filtre-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'yedek-parca-asinma',
    categoryLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    revenueModel: 'periyodik-yenileme',
    revenueModelLabel: 'Periyodik Bakım Sarfı',
    investmentScale: 'orta',
    investmentScaleLabel: 'Orta Sermaye',
    scenarioBasisNote:
      'Yüksek Basınçlı Hidrolik / Askeri Yakıt-Su Ayırıcı Kartuş Filtre Karma Ortalama',
    kpis: {
      capexUsd: { min: 550000, max: 1300000 },
      workingCapital6MoUsd: { min: 200000, max: 500000 },
      grossMarginPct: { min: 30, max: 45 },
      monthlyCapacity: { min: 3000, max: 30000, unitLabel: 'adet' },
      paybackMonths: { min: 16, max: 26 },
    },
    technicalRole:
      'Zırhlı kara araçları (tank, zırhlı personel taşıyıcı), askeri gemiler, helikopter/havacılık yer destek ekipmanları ve ağır endüstriyel hidrolik/otomasyon preslerinde kullanılan; yüksek basınçlı (200–420 bar) mikro-cam elyaf (microglass) hidrolik kartuş filtreler, su ayırıcı yakıt filtreleri ve ağır toz koşullarına dayanıklı güç paketi hava filtreleridir.',
    whyThisProduct:
      'Standart otomobil filtrelerinde rekabet aşırı yoğunken, yüksek basınçlı askeri hidrolik ve deniz/kara platformu filtreleri ağırlıklı olarak yabancı markalardan (Pall, Hydac, Donaldson, Parker) yüksek fiyatlarla ithal edilmektedir. Çalışma saati (250–1.000 saat) dolduğunda araç savaşa girmese bile periyodik bakımda zorunlu olarak değiştiği için öngörülebilir, krizlere dayanıklı bir sarf gelir modeli sunar.',
    production: {
      coreMachines: [
        'Çok katmanlı mikro-cam elyaf ve paslanmaz tel örgü pileleme (pleating) makineleri',
        'Delikli iç destek borusu (spiral core) şekillendirme ve nokta kaynak makinesi',
        'Ultrasonik/epoksi boyuna dikiş kapama ünitesi',
        'CNC alüminyum/çelik uç kapak (end-cap) işleme veya pres hattı',
        'İki bileşenli poliüretan/epoksi uç yapıştırma (potting) robotu ve kürleme fırını',
        'Kabarcık noktası (bubble point) sızdırmazlık ve ISO 16889 çok geçişli (multi-pass) basınç/çökme test düzeneği',
      ],
      minFacilityAreaM2: { min: 700, max: 1400 },
      facilityNotes:
        'Temiz pileleme ve montaj alanı + epoksi kürleme + basınç test laboratuvarı.',
      initialTeam: [
        '2 Makine/Akışkanlar Mekaniği Mühendisi',
        '1 Malzeme/Kalite Mühendisi',
        '8–14 pileleme, montaj ve test operatörü',
      ],
      workflowSteps: [
        'Çok katmanlı filtrasyon medyasının (Hollingsworth & Vose / Lydall sınıfı) pilelenmesi',
        'İç paslanmaz destek tüpüne sarım ve boyuna dikiş',
        'Uç kapaklara kimyasal/sıcaklık dayanımlı epoksi dökümü ve kürleme',
        'Viton/NBR O-ring montajı',
        '%100 kabarcık noktası bütünlük testi',
        'Lot bazlı basınç ve filtrasyon verimi (Beta oranı) doğrulaması',
        'Paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Başlangıç / Tek Hat',
        monthlyUnits: 3000,
        unitLabel: 'adet',
        unitCostUsd: { min: 22, max: 30 },
        unitPriceUsd: { min: 36, max: 48 },
        monthlyRevenueUsd: { min: 108000, max: 144000 },
        monthlyGrossProfitUsd: { min: 42000, max: 54000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 10000,
        unitLabel: 'adet',
        unitCostUsd: { min: 18, max: 25 },
        unitPriceUsd: { min: 32, max: 44 },
        monthlyRevenueUsd: { min: 320000, max: 440000 },
        monthlyGrossProfitUsd: { min: 140000, max: 190000 },
      },
      {
        tierName: 'Tam Kapasite İhracat',
        monthlyUnits: 30000,
        unitLabel: 'adet',
        unitCostUsd: { min: 16, max: 22 },
        unitPriceUsd: { min: 28, max: 38 },
        monthlyRevenueUsd: { min: 840000, max: 1140000 },
        monthlyGrossProfitUsd: { min: 360000, max: 480000 },
      },
    ],
    market: {
      trBuyers: [
        'BMC',
        'Otokar',
        'FNSS',
        'Nurol Makina',
        'Katmerciler',
        'ASFAT (Askeri Fabrika ve Tersane İşletme)',
        'STM',
        'MKE',
        'TSK Kara/Deniz Kuvvetleri bakım-idame ihaleleri',
        'Ağır iş makinesi (Hidromek, Çukurova) üreticileri',
        'Hidrolik güç ünitesi üreticileri',
      ],
      globalTargets: [
        'Avrupa ve Orta Doğu zırhlı araç/donanma lojistik filoları',
        'Madencilik/enerji/ağır sanayi bakım-onarım (MRO) distribütörleri (Pall, Hydac ve Donaldson muadili arayan yüksek hacimli alıcılar)',
      ],
      competitorsAndDifferentiation:
        'Türkiye\'de güçlü otomotiv filtre üreticileri (Fil Filtre, Şampiyon Filtre, Asaş vb.) vardır; ancak 3–10 mikron yüksek basınçlı hidrolik, paslanmaz tel örgülü ve askeri standartlı özel yakıt/hava elemanlarında esnek düşük-orta lot üretim ve hızlı mühendislik uyarlaması sunan uzman tedarikçi sayısı azdır.',
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'ISO 16889 (Multi-pass filtrasyon performans testi)',
        'ISO 2941 (Çökme/patlama direnci)',
        'ISO 2942 (Üretim bütünlüğü)',
        'NATO Stok Numarası (NSN) uyumu',
        'AQAP 2110',
      ],
      keyRisks: [
        'Yüksek performanslı mikro-cam elyaf filtre kağıdının ithalata bağımlı olması',
        'Hatalı yapıştırma sonucu yüksek basınçta baypas/patlama yaşanması',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–3',
          title: 'Kod Analizi ve Sipariş',
          details:
            'Türkiye\'deki zırhlı araç ve ağır sanayi envanterinde en çok tüketilen 30–50 yüksek basınçlı filtre kodunun analiz edilmesi, pileleme ve test ekipmanlarının siparişi.',
        },
        {
          phase: 'Ay 4–6',
          title: 'Hat Kurulumu ve Numune',
          details:
            'Hat kurulumu, özel epoksi formülasyonu ve uç kapak kalıplarının devreye alınması, ilk numune üretimi.',
        },
        {
          phase: 'Ay 7–9',
          title: 'ISO Testleri ve Saha',
          details:
            'Akredite laboratuvarda ISO 16889 / ISO 2941 performans raporlarının alınması ve ASFAT/araç üreticilerinde saha denemeleri.',
        },
        {
          phase: 'Ay 10–12',
          title: 'İhale ve Sürekli Satış',
          details:
            'Yıllık bakım-idame ihaleleri ve endüstriyel MRO bayileri üzerinden sürekli satışa geçiş.',
        },
      ],
    },
  },
  {
    id: '17',
    slug: 'elektromanyetik-fren-asinma-kiti',
    name: 'Elektromanyetik Güvenlik Frenleri ve Aşınma Disk Kitleri',
    shortSummary:
      'Robot eklemleri, servo motorlar, İKA\'lar ve silah kulelerinde elektrik kesildiğinde mekanizmayı kilitleyen yay baskılı veya kalıcı mıknatıslı güvenlik frenleri ile sürtünme disk kitleridir. Yeni platform üretiminin yanı sıra aşınan fren disklerinden sürekli yedek parça geliri sağlar.',
    imagePath: '/images/products/17-elektromanyetik-fren-asinma-kiti.jpeg',
    galleryImages: [
      {
        src: '/images/products/17-elektromanyetik-fren-asinma-kiti.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/17-elektromanyetik-fren-asinma-kiti-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/17-elektromanyetik-fren-asinma-kiti-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'yedek-parca-asinma',
    categoryLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    revenueModel: 'periyodik-yenileme',
    revenueModelLabel: 'Platform + Aşınma Yedek Parçası',
    investmentScale: 'dusuk-orta',
    investmentScaleLabel: 'Düşük-Orta Sermaye',
    scenarioBasisNote:
      'Robot Eklemi / Servo Motor Yay Baskılı Fren ve Sürtünme Diski Kiti Karma Ortalama',
    kpis: {
      capexUsd: { min: 450000, max: 1100000 },
      workingCapital6MoUsd: { min: 180000, max: 450000 },
      grossMarginPct: { min: 32, max: 46 },
      monthlyCapacity: { min: 1000, max: 10000, unitLabel: 'adet' },
      paybackMonths: { min: 16, max: 26 },
    },
    technicalRole:
      'Endüstriyel ve insansı robot eklemlerinde, servo motor arkalarında, medikal cihazlarda, İKA\'larda ve uzaktan komutalı silah kulelerinde (UKSS) elektrik kesildiğinde veya acil durdurmada mekanizmayı anında kilitleyen yay baskılı (fail-safe) veya kalıcı mıknatıslı elektromanyetik frenler ile bunların periyodik olarak aşınan sürtünme disk (balata) kitleridir.',
    whyThisProduct:
      'Bir 6 eksenli robot kolda 6 adet, bir insansı robotta 10+ adet, her servo eksenli silah kulesinde ve radar elevasyon mekanizmasında mutlaka bulunur. Enerji kesildiğinde kolun düşmemesi için zorunlu güvenlik parçasıdır. Hem yeni robot/motor üreticilerine satılır hem de mevcut fabrikalardaki robotların aşınan fren disklerinin yenilenmesinden sürekli yedek parça geliri elde edilir.',
    production: {
      coreMachines: [
        'Hassas CNC torna ve dik işleme merkezleri (düşük karbonlu manyetik çelik gövde ve armatür plakası işleme)',
        'Otomatik bobin sarım makineleri',
        'Vakumlu epoksi reçine dolum (potting) ünitesi ve kürleme fırını',
        'Yüzey taşlama makinesi (hava boşluğu hassasiyeti için)',
        'Sürtünme diski sıcak yapıştırma presi ve hassas taşlama hattı',
        'Tork/tepki süresi (milisaniye) ve acil frenleme ömür test dinamometresi',
      ],
      minFacilityAreaM2: { min: 450, max: 900 },
      facilityNotes: 'Kapalı elektromekanik üretim alanı.',
      initialTeam: [
        '1 Elektromanyetik Tasarım Mühendisi',
        '1 Makine/Triboloji Mühendisi',
        '1 Test/Kalite Mühendisi',
        '6–12 CNC, sarım ve montaj teknisyeni',
      ],
      workflowSteps: [
        'Manyetik çelik gövde ve armatürün CNC işlenmesi ve yüzey taşlanması',
        'Bakır bobinin sarımı, gövdeye yerleştirilmesi ve vakumlu epoksiyle mühürlenmesi',
        'Özel yüksek sürtünmeli (asbestsiz organik/sinter) balata diskinin alüminyum/çelik göbeğe yapıştırılıp taşlanması',
        'Kalibreli yayların ve armatürün montajı',
        '%100 tutma torku, açma/kapama gerilimi ve hava boşluğu (air gap) testi',
        'Paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Atölye Başlangıç',
        monthlyUnits: 1000,
        unitLabel: 'adet',
        unitCostUsd: { min: 55, max: 75 },
        unitPriceUsd: { min: 90, max: 125 },
        monthlyRevenueUsd: { min: 90000, max: 125000 },
        monthlyGrossProfitUsd: { min: 35000, max: 50000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 3500,
        unitLabel: 'adet',
        unitCostUsd: { min: 48, max: 65 },
        unitPriceUsd: { min: 82, max: 112 },
        monthlyRevenueUsd: { min: 287000, max: 392000 },
        monthlyGrossProfitUsd: { min: 119000, max: 164500 },
      },
      {
        tierName: 'Tam Kapasite İhracat',
        monthlyUnits: 10000,
        unitLabel: 'adet',
        unitCostUsd: { min: 42, max: 58 },
        unitPriceUsd: { min: 75, max: 102 },
        monthlyRevenueUsd: { min: 750000, max: 1020000 },
        monthlyGrossProfitUsd: { min: 330000, max: 440000 },
      },
    ],
    market: {
      trBuyers: [
        'ILITRON',
        'YMTM Teknoloji',
        'Altınay Savunma/Robot',
        'ASELSAN (UKSS, elektro-optik ve radar hareket sistemleri)',
        'UNIROBOTICS',
        'RMA Robotik',
        'Dinamik Motor',
        'Yerli servo motor ve asansör/vinç/otomasyon makinesi üreticileri',
      ],
      globalTargets: [
        'Avrupa ve ABD robotik aktüatör üreticileri',
        'Alman Mayr, Kendrion ve Japon Ogura markalarına daha kısa terminli ve rekabetçi fiyatlı alternatif arayan OEM\'ler ve robot bakım/revizyon şirketleri',
      ],
      competitorsAndDifferentiation:
        'Türkiye\'de standart ağır sanayi AC motor frenleri üretilse de robotik ve savunmaya özel ince kesitli (ultra-thin), içi boş milli (hollow shaft), 24V/48V düşük güç tüketimli ve sıfır boşluklu (zero-backlash) kalıcı mıknatıslı/yaylı frenlerde neredeyse tamamen ithalata bağımlılık vardır.',
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'CE',
        'UL/CSA yalıtım sınıfı (Class F/H bobin yalıtımı)',
        'Robotik güvenlik uyumluluğu (ISO 13849 performans seviyesi test verileri)',
        'MIL-STD-810 sıcaklık/titreşim doğrulaması',
      ],
      keyRisks: [
        'Sürtünme balata malzemesinin sıcaklık değişiminde tork kaybetmesi',
        'Yüksek devirde acil frenleme sırasında kalıcı deformasyon oluşması',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–3',
          title: 'Tork Sınıfları ve Tasarım',
          details:
            'Robotik ve servo motorlar için 5–6 standart tork sınıfının (0,5 Nm – 40 Nm arası) elektromanyetik ve mekanik tasarımı, bobin sarım/epoksi/test altyapısı kurulumu.',
        },
        {
          phase: 'Ay 4–6',
          title: 'Prototip ve Döngü Testi',
          details:
            'Prototip üretimi, 100.000+ açma-kapama döngüsü ve acil durdurma tork testlerinin tamamlanması.',
        },
        {
          phase: 'Ay 7–9',
          title: 'OEM Entegrasyon Numuneleri',
          details:
            'Yerli motor/aktüatör üreticileri (ILITRON, YMTM vb.) ve savunma alt sistem firmalarına entegrasyon numunesi verilmesi.',
        },
        {
          phase: 'Ay 10–12',
          title: 'OEM ve Yedek Ölçekleme',
          details:
            'Yıllık OEM tedarik anlaşmaları ve yedek disk kitleriyle satış ölçeklendirme.',
        },
      ],
    },
  },
  {
    id: '18',
    slug: 'balistik-koruma-plakalari',
    name: 'Balistik Koruma Plakaları (Seramik / UHMWPE Kompozit)',
    shortSummary:
      'Asker/polis hücum yelekleri için NIJ Seviye III / III+ / IV çoklu eğimli plakalar ile zırhlı araç, helikopter ve deniz botları için STANAG 4569 seramik + UHMWPE kompozit panellerdir. Standart 5–7 yıllık servis ömrü ve araç modernizasyonları nedeniyle sürekli ihale talebi oluşturur.',
    imagePath: '/images/products/18-balistik-koruma-plakalari.jpeg',
    galleryImages: [
      {
        src: '/images/products/18-balistik-koruma-plakalari.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/18-balistik-koruma-plakalari-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/18-balistik-koruma-plakalari-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'yedek-parca-asinma',
    categoryLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    revenueModel: 'periyodik-yenileme',
    revenueModelLabel: 'Periyodik Yenileme / Yüksek Hacimli İhale',
    investmentScale: 'orta-buyuk',
    investmentScaleLabel: 'Orta-Büyük Sermaye',
    scenarioBasisNote:
      'NIJ Seviye IV Seramik+UHMWPE Yelek Plakası ve Araç Zırh Paneli Karma Ortalama',
    kpis: {
      capexUsd: { min: 850000, max: 2200000 },
      workingCapital6MoUsd: { min: 350000, max: 900000 },
      grossMarginPct: { min: 28, max: 42 },
      monthlyCapacity: { min: 1500, max: 12000, unitLabel: 'plaka' },
      paybackMonths: { min: 16, max: 26 },
    },
    technicalRole:
      'Asker/polis hücum yelekleri için NIJ Seviye III / III+ / IV standardında çoklu eğimli (multi-curve) göğüs-sırt plakaları ile zırhlı kara araçları, helikopter tabanları ve deniz botları için STANAG 4569 Seviye 1–4 arası modüler eklenti (add-on) seramik (Alümina, Silisyum Karbür, Bor Karbür) + UHMWPE (Ultra Yüksek Moleküler Ağırlıklı Polietilen) kompozit zırh panelleridir.',
    whyThisProduct:
      'Kişisel balistik plakaların standart 5–7 yıllık garanti ve servis ömrü vardır; süre dolduğunda güvenlik güçlerinin ve orduların stokları periyodik olarak tamamen yenilenir. Ayrıca araç modernizasyonları ve küresel çatışma ortamı nedeniyle hem yurt içinde hem de Orta Doğu, Afrika, Doğu Avrupa ve ABD pazarında sürekli yüksek adetli ihale talebi oluşmaktadır.',
    production: {
      coreMachines: [
        'Yüksek basınçlı (500–2.000 ton) ısıtmalı ve su soğutmalı çok katlı hidrolik kompozit presler',
        'Çoklu eğimli (3D multi-curve) çelik plaka kalıpları',
        'CNC otomatik UHMWPE/aramid kumaş kesim masası',
        'Vakumlu torbalama ve otoklav/fırın yapıştırma hattı (seramik-polietilen bağlama için)',
        'Poliürea (polyurea) veya Cordura kılıf kaplama istasyonu',
        'Su jeti (waterjet) panel kesim makinesi',
        'X-ray / ultrasonik delaminasyon kontrol cihazı',
      ],
      minFacilityAreaM2: { min: 800, max: 1800 },
      facilityNotes:
        'Kumaş kesim + ağır preshane + yapıştırma/kaplama + kalite alanı.',
      initialTeam: [
        '2 Malzeme/Kompozit Mühendisi',
        '1 Üretim Mühendisi',
        '1 Balistik Test/Kalite Uzmanı',
        '10–18 pres, kesim ve kaplama operatörü',
      ],
      workflowSteps: [
        'UHMWPE (Dyneema/Honeywell veya muadili) tabakalarının CNC kesimi',
        'Sıcak yüksek basınçlı preste arka destek (backing) plakasının basılması ve basınç altında soğutulması',
        'Seramik karoların (Al2O3 / SiC / B4C) özel darbe emici yapıştırıcı ile arka panele vakumlu laminasyonu',
        'Darbe ve su geçirmez poliürea veya balistik kumaş kaplama',
        'X-ray kontrolü ve lot bazlı akredite poligon atış testi',
        'Paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Başlangıç (1–2 Pres)',
        monthlyUnits: 1500,
        unitLabel: 'plaka',
        unitCostUsd: { min: 125, max: 165 },
        unitPriceUsd: { min: 185, max: 250 },
        monthlyRevenueUsd: { min: 277500, max: 375000 },
        monthlyGrossProfitUsd: { min: 90000, max: 127500 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 4500,
        unitLabel: 'plaka',
        unitCostUsd: { min: 110, max: 145 },
        unitPriceUsd: { min: 170, max: 230 },
        monthlyRevenueUsd: { min: 765000, max: 1035000 },
        monthlyGrossProfitUsd: { min: 270000, max: 382500 },
      },
      {
        tierName: 'Tam Kapasite İhracat',
        monthlyUnits: 12000,
        unitLabel: 'plaka',
        unitCostUsd: { min: 95, max: 125 },
        unitPriceUsd: { min: 155, max: 210 },
        monthlyRevenueUsd: { min: 1860000, max: 2520000 },
        monthlyGrossProfitUsd: { min: 720000, max: 1020000 },
      },
    ],
    market: {
      trBuyers: [
        'Emniyet Genel Müdürlüğü',
        'Jandarma',
        'TSK tedarik ihaleleri',
        'Otokar',
        'FNSS',
        'BMC',
        'Nurol Makina',
        'Katmerciler',
        'TUSAŞ (helikopter kabin zırhlama)',
        'Özel güvenlik ve zırhlı nakit/VIP araç dönüşüm firmaları',
      ],
      globalTargets: [
        'Avrupa, Orta Doğu, Afrika ve Güney Amerika savunma/polis tedarik kurumları',
        'Uluslararası taktik ekipman dağıtıcıları',
        'ABD sivil/kolluk kuvvetleri pazarı',
      ],
      competitorsAndDifferentiation:
        'Türkiye\'de Nurol Teknoloji, Garanti Kompozit ve CES gibi güçlü oyuncular vardır. Yeni bir üreticinin rekabet avantajı; ultra hafif (2,2–2,5 kg altı) Silisyum Karbür/Bor Karbür multi-curve personel plakaları, hızlı teslimatlı ihracat odaklı özel araç zırh kitleri (pick-up, kamyon kabini, İKA/dron koruma) ve agresif fiyat/ağırlık oranıdır.',
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'NIJ 0101.06 / 0101.07 (akredite ABD/Avrupa laboratuvar sertifikasyonu ihracat için kritik)',
        'NATO STANAG 4569 (araç zırhı)',
        'VPAM standartları',
        'İhracatta çift kullanımlı malzeme izinleri',
      ],
      keyRisks: [
        'Yüksek kaliteli UHMWPE ve teknik seramik (SiC/B4C) hammadde tedarik süreleri',
        'Poligon atış testlerinde arka yüz çökme (BFS - Backface Signature) sınırının aşılması',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–4',
          title: 'Pres ve Hammadde Kurulumu',
          details:
            'Pres, kalıp ve kesim hattı kurulumu; yerli (ör. Eti Maden/yerli seramik) ve global seramik + UHMWPE hammadde tedarik sözleşmeleri.',
        },
        {
          phase: 'Ay 5–7',
          title: 'Reçete ve Ön Atış',
          details:
            'Seviye III+ ve Seviye IV reçete optimizasyonu, düşme testi ve yerli poligon ön atış doğrulamaları.',
        },
        {
          phase: 'Ay 8–10',
          title: 'NIJ ve STANAG Sertifikası',
          details:
            'Uluslararası akredite laboratuvarlardan (ör. HP White, NTS Chesapeake, Beschussamt) NIJ / STANAG sertifika raporlarının alınması.',
        },
        {
          phase: 'Ay 11–12',
          title: 'Yurt İçi ve İhracat',
          details:
            'Yurt içi araç üreticileri ve uluslararası savunma fuarları üzerinden ihracat siparişlerine geçiş.',
        },
      ],
    },
  },
  {
    id: '19',
    slug: 'mil-std-38999-dairesel-konnektor',
    name: 'Askeri Standartlı (MIL-STD-38999) Dairesel Konnektörler',
    shortSummary:
      'Askeri uçak, İHA, radar, füze, zırhlı araç, gemi ve ağır endüstriyel robotlarda zorlu ortam koşullarında kesintisiz güç ve veri bağlantısı sağlayan üç dişli hızlı kilitlemeli dairesel konnektörlerdir. Tek platformda 30 ile 150+ adet kullanıldığından onay sonrası uzun yıllar yüksek marjlı nakit akışı yaratır.',
    imagePath: '/images/products/19-mil-std-38999-dairesel-konnektor.jpeg',
    galleryImages: [
      {
        src: '/images/products/19-mil-std-38999-dairesel-konnektor.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/19-mil-std-38999-dairesel-konnektor-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/19-mil-std-38999-dairesel-konnektor-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'bant-tedariki-bilesen',
    categoryLabel: 'Çoklu Adet Çarpanlı Standart Bileşenler',
    revenueModel: 'coklu-adet-bant',
    revenueModelLabel: 'Yüksek Adetli Bant Tedariki',
    investmentScale: 'orta-buyuk',
    investmentScaleLabel: 'Orta-Büyük Sermaye',
    scenarioBasisNote:
      'MIL-DTL-38999 Seri III Fiş / Priz / Backshell Karma Ortalama',
    kpis: {
      capexUsd: { min: 1200000, max: 2800000 },
      workingCapital6MoUsd: { min: 400000, max: 1000000 },
      grossMarginPct: { min: 38, max: 55 },
      monthlyCapacity: { min: 3000, max: 25000, unitLabel: 'adet' },
      paybackMonths: { min: 18, max: 30 },
    },
    technicalRole:
      'Askeri uçak, İHA, radar, füze, zırhlı araç, gemi ve ağır endüstriyel robotlarda yüksek titreşim, şok, tuz sisi, elektromanyetik girişim (EMI) ve IP68 su altı koşullarında kesintisiz güç ve yüksek hızlı veri bağlantısı sağlayan üç dişli hızlı kilitlemeli (MIL-DTL-38999 Seri III vb.) dairesel elektrik konnektörleridir.',
    whyThisProduct:
      'Tek bir zırhlı araçta veya İHA\'da 30 ile 150+ adet, bir savaş gemisinde veya radarda binlerce adet kullanılır. Küresel pazarda Amphenol, TE Connectivity, Souriau ve Glenair çok yüksek fiyatlarla ve 16–30 haftalık teslim süreleriyle satış yapmaktadır. Türkiye\'deki savunma üretim hacmi hızla arttığı için yerli konnektör arzı talebi hâlâ karşılayamamaktadır; onay alındığında uzun yıllar yüksek marjlı kesintisiz nakit akışı sağlar.',
    production: {
      coreMachines: [
        'Çok eksenli İsviçre tipi (Swiss-type) kayar otomat CNC tezgâhları (alüminyum 6061, paslanmaz 316L gövde ve bakır alaşım kontak pinleri için)',
        'Yüksek hassasiyetli dikey/yatay plastik enjeksiyon makineleri (yüksek sıcaklığa dayanıklı PEEK/epoksi izolatör blokları için)',
        'Florosilikon conta kalıplama presleri',
        'Hassas yüzey kaplama hattı (kadmiyumsuz zeytin yeşili çinko-nikel, siyah çinko-nikel, elektroless nikel ve kontak pinler için sert altın kaplama — ilk fazda kontrollü uzman fason da olabilir)',
        'Otomatik pin yerleştirme/montaj istasyonları',
        'Yüksek gerilim izolasyon (Hi-Pot), kontak direnci, tuz sisi (500 saat), titreşim ve takma-çıkarma ömür test cihazları',
      ],
      minFacilityAreaM2: { min: 800, max: 1600 },
      facilityNotes:
        'Hassas CNC holü + enjeksiyon + kaplama/kalite + temiz montaj odası.',
      initialTeam: [
        '2 Elektromekanik Tasarım Mühendisi',
        '2 İmalat/CNC ve Kalıp Mühendisi',
        '1 Yüzey İşlem/Kalite Mühendisi',
        '10–18 CNC, enjeksiyon ve montaj teknisyeni',
      ],
      workflowSteps: [
        'Gövde, bağlantı somunu ve arka adaptörün (backshell) kayar otomat CNC\'de işlenmesi',
        'Korozyon ve EMI iletkenliği sağlayan askeri yüzey kaplama',
        'Bakır alaşım erkek/dişi pinlerin hassas tornalanması ve altın kaplanması',
        'İzolatör bloğu ve florosilikon sızdırmazlık contasının enjeksiyonu',
        'Gövde içi montaj ve lazer kodlama',
        '%100 elektriksel izolasyon/geçiş ve mekanik kilitleme testi',
        'Paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Pilot Seri',
        monthlyUnits: 3000,
        unitLabel: 'adet',
        unitCostUsd: { min: 38, max: 52 },
        unitPriceUsd: { min: 70, max: 100 },
        monthlyRevenueUsd: { min: 210000, max: 300000 },
        monthlyGrossProfitUsd: { min: 96000, max: 144000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 10000,
        unitLabel: 'adet',
        unitCostUsd: { min: 32, max: 44 },
        unitPriceUsd: { min: 62, max: 90 },
        monthlyRevenueUsd: { min: 620000, max: 900000 },
        monthlyGrossProfitUsd: { min: 300000, max: 460000 },
      },
      {
        tierName: 'Tam Kapasite İhracat',
        monthlyUnits: 25000,
        unitLabel: 'adet',
        unitCostUsd: { min: 28, max: 38 },
        unitPriceUsd: { min: 55, max: 80 },
        monthlyRevenueUsd: { min: 1375000, max: 2000000 },
        monthlyGrossProfitUsd: { min: 675000, max: 1050000 },
      },
    ],
    market: {
      trBuyers: [
        'ASELSAN',
        'TUSAŞ',
        'Baykar',
        'ROKETSAN',
        'HAVELSAN',
        'STM',
        'BMC',
        'Otokar',
        'FNSS',
        'Nurol Makina',
        'Karel',
        'Meteksan',
        'Tüm savunma kablo demeti (harness) üreticileri',
        'Endüstriyel robotik firmaları',
      ],
      globalTargets: [
        'Avrupa, Orta Doğu ve Asya savunma/havacılık kablo demeti üreticileri',
        'Demiryolu, petrol-gaz ve ağır otomasyon ekipmanı üreticileri (Amphenol ve Souriau\'nun uzun terminlerinden şikayetçi olan küresel alıcılar)',
      ],
      competitorsAndDifferentiation:
        'Türkiye\'de birkaç yerli girişim (ör. Armsoto, Tekom, Aselsan yerlileştirme ortakları) bulunsa da sektördeki kod çeşitliliği ve adet ihtiyacı devasadır. Stratejik giriş yöntemi: Önce kablo arka adaptörleri (backshell ve koruyucu kapaklar) ile hızlı ciroya geçip ardından en çok tüketilen 15–20 gövde ölçüsünde (Shell Size 9–25) tam MIL-DTL-38999 Seri III ailesini devreye almaktır.',
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'AS9100',
        'MIL-DTL-38999 Seri III uyumluluk test raporları (500 saat tuz sisi, 500 takma-çıkarma döngüsü, EMI ekranlama, titreşim/şok, -65°C/+175°C termal şok)',
        'RoHS/REACH (kadmiyumsuz kaplama)',
      ],
      keyRisks: [
        'Çok sayıda gövde boyutu ve pin dizilimi (insert arrangement) nedeniyle yüksek kalıp yatırımı',
        'Altın kaplama kalınlığında ve temas yay kuvvetinde hata oluşması',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–4',
          title: 'Kod Tespiti ve Yatırım',
          details:
            'Türkiye\'de en çok ithal edilen 15–20 MIL-DTL-38999 gövde ve pin diziliminin tespiti, kayar otomat CNC ve enjeksiyon kalıp yatırımları.',
        },
        {
          phase: 'Ay 5–9',
          title: 'Backshell ve Prototip Üretimi',
          details:
            'Backshell ve ilk 5 gövde boyutunun seri prototip üretimi, kaplama proses doğrulaması.',
        },
        {
          phase: 'Ay 10–14',
          title: 'Akredite Kalifikasyon Testleri',
          details:
            'Akredite laboratuvarlarda tuz sisi, şok, titreşim ve elektriksel kalifikasyon testlerinin tamamlanması.',
        },
        {
          phase: 'Ay 15–18',
          title: 'Onaylı Tedarik ve Satış',
          details:
            'Ana yüklenici onaylı tedarikçi portallarına kayıt ve yerli/yabancı kablo demeti üreticilerine çerçeve sözleşmeli satış.',
        },
      ],
    },
  },
  {
    id: '20',
    slug: 'savunma-robotik-kablo-demeti',
    name: 'Savunma, İHA ve Robotik Kablo Demetleri (Harness)',
    shortSummary:
      'İHA, zırhlı araç, deniz platformu, radar ve endüstriyel robotların güç, veri ve sensör hatlarını toplayan EMI ekranlı özel kablo demetleridir. Düşük makine yatırımıyla büyük savunma ana yüklenicilerinin onaylı tedarikçi listesine en hızlı girilen kapı açıcı iştir.',
    imagePath: '/images/products/20-savunma-robotik-kablo-demeti.jpeg',
    galleryImages: [
      {
        src: '/images/products/20-savunma-robotik-kablo-demeti.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/20-savunma-robotik-kablo-demeti-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/20-savunma-robotik-kablo-demeti-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'bant-tedariki-bilesen',
    categoryLabel: 'Çoklu Adet Çarpanlı Standart Bileşenler',
    revenueModel: 'coklu-adet-bant',
    revenueModelLabel: 'Sürekli Proje ve Bant Tedariki',
    investmentScale: 'dusuk',
    investmentScaleLabel: 'Düşük Sermaye',
    scenarioBasisNote:
      'Zırhlı Araç / Taktik İHA / Endüstriyel Robot Çok Kollu Ekranlı Kablo Demeti Karma Ortalama',
    kpis: {
      capexUsd: { min: 180000, max: 480000 },
      workingCapital6MoUsd: { min: 150000, max: 400000 },
      grossMarginPct: { min: 24, max: 36 },
      monthlyCapacity: { min: 250, max: 2500, unitLabel: 'set' },
      paybackMonths: { min: 8, max: 16 },
    },
    technicalRole:
      'İHA\'lar, zırhlı kara araçları, deniz platformları, radar/elektronik sistemler ve endüstriyel robot kollarının içindeki tüm güç, kontrol, veri (Ethernet, CAN, RF koaksiyel) ve sensör hatlarını tek bir dayanıklı, EMI ekranlı ve ısıya/yağa/titreşime dayanıklı organizasyonda toplayan özel üretim kablo demetleridir (wire harness).',
    whyThisProduct:
      'Tüm listedeki en düşük makine yatırımıyla en hızlı ciroya ulaşılan ve büyük savunma ana yüklenicilerinin (ASELSAN, Baykar, TUSAŞ, BMC, Otokar) onaylı tedarikçi listesine en çabuk girilen "kapı açıcı" iştir. Ana yükleniciler işçilik yoğun ve yer kaplayan kablo demeti üretimini kendi fabrikalarında yapmak yerine onaylı dış tedarikçilere vermeyi tercih eder. Hem tek başına düzenli nakit akışı üretir hem de ileride konnektör, sürücü veya aktüatör gibi yüksek teknolojili ürünlerin satışını kolaylaştırır.',
    production: {
      coreMachines: [
        'Otomatik kablo kesme, sıyırma ve uç açma makineleri (Komax/Schleuniger sınıfı)',
        'UV lazer kablo markalama makinesi (havacılık standartlı silinmez etiketleme)',
        'Pnömatik/kalibreli askeri sıkma (crimping) el aletleri (DMC/Astro Tool) ve çekme kuvveti test cihazı',
        'Modüler formboard (çivi/kalıp) montaj masaları',
        'Otomatik örme (braiding) makinesi (EMI/Nomex dış örgü için)',
        'Sıcak hava/daralan makaron istasyonları',
        'Çok noktalı otomatik kablo süreklilik/izolasyon/Hi-Pot test cihazları (Cirris/Ditmco sınıfı)',
      ],
      minFacilityAreaM2: { min: 300, max: 700 },
      facilityNotes:
        'ESD ve iklim kontrollü temiz montaj alanı + hammadde deposu.',
      initialTeam: [
        '2 Elektrik-Elektronik / Üretim Mühendisi (E3.series veya Zuken/SolidWorks Electrical)',
        '1 IPC/WHMA-A-620 Sertifikalı Kalite Uzmanı',
        '10–25 sertifikalı kablo montaj teknisyeni',
      ],
      workflowSteps: [
        'Müşteri teknik çizimlerinin (BOM ve kablo şeması) analiz edilmesi',
        'Otomatik kesme, sıyırma ve lazer markalama',
        'Kalibreli askeri kontak sıkma (crimping) ve çekme testi',
        'Formboard masasında güzergâh dizimi',
        'EMI ekranlama örgüsü, koruyucu kılıf ve DR-25 daralan makaron/bot uygulaması',
        'MIL-STD konnektör montajı',
        '%100 otomatik elektriksel geçiş, kısa devre ve yüksek gerilim izolasyon (Hi-Pot) testi',
        'Raporlu teslimat',
      ],
    },
    scenarios: [
      {
        tierName: 'Butik / Başlangıç',
        monthlyUnits: 250,
        unitLabel: 'set',
        unitCostUsd: { min: 320, max: 440 },
        unitPriceUsd: { min: 450, max: 620 },
        monthlyRevenueUsd: { min: 112500, max: 155000 },
        monthlyGrossProfitUsd: { min: 32500, max: 45000 },
      },
      {
        tierName: 'Orta Ölçek (Onaylı Tedarikçi)',
        monthlyUnits: 900,
        unitLabel: 'set',
        unitCostUsd: { min: 290, max: 400 },
        unitPriceUsd: { min: 420, max: 580 },
        monthlyRevenueUsd: { min: 378000, max: 522000 },
        monthlyGrossProfitUsd: { min: 117000, max: 162000 },
      },
      {
        tierName: 'Tam Kapasite (Çoklu Hat)',
        monthlyUnits: 2500,
        unitLabel: 'set',
        unitCostUsd: { min: 265, max: 365 },
        unitPriceUsd: { min: 395, max: 545 },
        monthlyRevenueUsd: { min: 987500, max: 1362500 },
        monthlyGrossProfitUsd: { min: 325000, max: 450000 },
      },
    ],
    market: {
      trBuyers: [
        'ASELSAN',
        'TUSAŞ',
        'Baykar',
        'ROKETSAN',
        'BMC',
        'Otokar',
        'FNSS',
        'Nurol Makina',
        'STM',
        'HAVELSAN',
        'Altınay Robotik',
        'Milvus Robotics',
        'Yerli İHA, makine ve elektrikli ticari araç üreticileri',
      ],
      globalTargets: [
        'Avrupa savunma, havacılık, raylı sistemler ve endüstriyel robotik firmaları (Batı Avrupa\'daki yüksek işçilik maliyetleri nedeniyle Türkiye\'den IPC-620 sertifikalı harness fasonu arayan üreticiler)',
      ],
      competitorsAndDifferentiation:
        'Türkiye\'de çok sayıda otomotiv kablo grubu üreticisi vardır ancak AS9100 + IPC/WHMA-A-620 Class 3 + yüksek frekanslı RF/fiber hibrit kablaj kabiliyetine ve hızlı mühendislik revizyon çevikliğine sahip savunma odaklı atölyeler hâlâ kapasite dolu çalışmaktadır. Üstelik Avrupa\'ya ihracatta işçilik avantajıyla %30–40 fiyat rekabeti sağlanır.',
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'IPC/WHMA-A-620 Class 3 (Havacılık ve Savunma Kablo Demeti Kabul Standardı — personel ve kurum sertifikası)',
        'AS9100 (havacılık için)',
        'AQAP 2110',
      ],
      keyRisks: [
        'Nitelikli ve IPC sertifikalı montaj personelinin devir hızı',
        'İthal konnektör ve askeri kablo (M22759/Raychem) tedarik sürelerinin proje nakit akışını uzatması (çözüm: ana yükleniciden malzeme konsinye veya ön avanslı çalışma)',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–2',
          title: 'ESD Atölye ve Ekipman',
          details:
            'Temiz ESD atölye kurulumu, otomatik kesme/sıyırma, lazer markalama, sıkma aletleri ve Cirris test cihazı alımı.',
        },
        {
          phase: 'Ay 3–4',
          title: 'IPC-620 ve Kalite Sistemi',
          details:
            'İlk çekirdek ekibin IPC/WHMA-A-620 Class 3 eğitim ve sertifikasyonlarının tamamlanması, ISO 9001 / AS9100 kalite sisteminin kurulması.',
        },
        {
          phase: 'Ay 5–6',
          title: 'Portal Kaydı ve Pilot',
          details:
            'Ana yüklenici tedarikçi portallarına (ASELSAN, TUSAŞ, BMC, Otokar) kayıt ve ilk pilot/deneme kablaj siparişlerinin teslimi.',
        },
        {
          phase: 'Ay 7–9',
          title: 'Seri Üretim ve İhracat',
          details:
            'Çerçeve tedarik sözleşmeleriyle düzenli aylık seri üretime ve Avrupa endüstriyel/savunma ihracatına geçiş.',
        },
      ],
    },
  },
];
