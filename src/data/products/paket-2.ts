import type { Product } from '../../types/product';

export const paket2Products: Product[] = [
  {
    id: '06',
    slug: 'ndaa-uyumlu-iha-bldc-motor',
    name: 'Çin Dışı (NDAA Uyumlu) FPV / Kamikaze İHA BLDC Motorları',
    shortSummary:
      '7–15 inç arası taktik, keşif ve kamikaze FPV dronlar için yüksek güç/ağırlık oranlı dıştan rotorlu BLDC motorlardır. NDAA 848 ve NATO kısıtlamaları nedeniyle Çin dışı sertifikalı seri üretim talebi çok yüksektir.',
    imagePath: '/images/products/06-ndaa-uyumlu-iha-bldc-motor.jpeg',
    galleryImages: [
      {
        src: '/images/products/06-ndaa-uyumlu-iha-bldc-motor.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/06-ndaa-uyumlu-iha-bldc-motor-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/06-ndaa-uyumlu-iha-bldc-motor-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'taktik-iha-sarf',
    categoryLabel: 'Taktik İHA ve Elektronik Harp Sarf Bileşenleri',
    revenueModel: 'tek-kullanimlik-sarf',
    revenueModelLabel: 'Tek Kullanımlık Sarf',
    investmentScale: 'orta',
    investmentScaleLabel: 'Orta Sermaye',
    scenarioBasisNote: '2807 / 3115 Sınıfı Taktik BLDC Motor Bazlı',
    kpis: {
      capexUsd: { min: 650000, max: 1500000 },
      workingCapital6MoUsd: { min: 250000, max: 600000 },
      grossMarginPct: { min: 30, max: 45 },
      monthlyCapacity: { min: 4000, max: 40000, unitLabel: 'adet' },
      paybackMonths: { min: 14, max: 24 },
    },
    technicalRole:
      '7 inç – 15 inç arası taktik, keşif ve kamikaze FPV dronlarda kullanılan, yüksek güç/ağırlık oranına sahip dıştan rotorlu (outrunner) fırçasız doğru akım (BLDC) elektrik motorlarıdır (ör. 2807, 3115, 4214 sınıfları).',
    whyThisProduct:
      "Tek bir kamikaze dronda 4 adet motor tek uçuşta tükenir. Küresel pazarın %85'inden fazlası Çin'in elindedir; ancak ABD (NDAA 848 düzenlemesi) ve NATO müttefikleri askeri dronlarda Çin menşeli motor kullanımını yasakladığı için Türkiye gibi stratejik tedarikçilerden güvenilir, sertifikalı ve seri üretim yapabilen fabrika arayışı çok yüksektir.",
    production: {
      coreMachines: [
        'Çok milli otomatik dıştan/içten stator sarım (needle winding) makineleri',
        'Stator laminasyon sacı pres/istifleme hattı',
        '5 eksen veya kayar otomat CNC alüminyum çan (bell) işleme tezgâhları',
        'Yüksek hassasiyetli dinamik balans makineleri',
        'Mıknatıs yapıştırma ve UV/termal kürleme fırınları',
        'Otomatik KV/direnç/itki/verimlilik dinamometre test istasyonları',
        'Epoksi vernikleme (impregnation) sistemi',
      ],
      minFacilityAreaM2: { min: 600, max: 1200 },
      facilityNotes: 'Kapalı üretim ve temiz montaj alanı.',
      initialTeam: [
        '2 Elektromanyetik/Motor Tasarım Mühendisi',
        '2 Üretim/CNC Mühendisi',
        '1 Kalite/Test Mühendisi',
        '8–16 sarım, CNC ve montaj operatörü',
      ],
      workflowSteps: [
        'Silisli sac stator istifleme ve yalıtım kaplama',
        'Otomatik bakır tel sarımı ve uç lehimleme',
        '7075 alüminyum rotor çanı CNC işleme',
        'Yüksek ısı dayanımlı (N52SH) ark mıknatıs dizimi ve kürleme',
        'Rulman/titanyum mil montajı',
        'Dinamik balans',
        '%100 otomatik elektriksel ve itki testi',
        'Paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Pilot Seri (1.000 Dron/Ay)',
        monthlyUnits: 4000,
        unitLabel: 'adet',
        unitCostUsd: { min: 16, max: 20 },
        unitPriceUsd: { min: 26, max: 34 },
        monthlyRevenueUsd: { min: 104000, max: 136000 },
        monthlyGrossProfitUsd: { min: 40000, max: 56000 },
      },
      {
        tierName: 'Orta Ölçek (3.750 Dron/Ay)',
        monthlyUnits: 15000,
        unitLabel: 'adet',
        unitCostUsd: { min: 13, max: 17 },
        unitPriceUsd: { min: 22, max: 30 },
        monthlyRevenueUsd: { min: 330000, max: 450000 },
        monthlyGrossProfitUsd: { min: 135000, max: 195000 },
      },
      {
        tierName: 'Tam Kapasite (10.000 Dron/Ay)',
        monthlyUnits: 40000,
        unitLabel: 'adet',
        unitCostUsd: { min: 11, max: 14 },
        unitPriceUsd: { min: 20, max: 26 },
        monthlyRevenueUsd: { min: 800000, max: 1040000 },
        monthlyGrossProfitUsd: { min: 360000, max: 480000 },
      },
    ],
    market: {
      trBuyers: [
        'STM (Kargu/Boyga)',
        'Baykar',
        'Skydagger',
        'Titra',
        'Zyrone Dynamics',
        'Lentatek',
        'DASAL',
        'Yerli kamikaze ve tarım/kargo dron üreticileri',
      ],
      globalTargets: [
        'ABD ve Avrupa NDAA uyumlu dron üreticileri (Red Cat, Skydio, AeroVironment, Anduril, Quantum Systems, Helsing)',
        'Doğu Avrupa taktik dron montaj hatları',
      ],
      competitorsAndDifferentiation:
        "Çinli markalar (T-Motor, BrotherHobby, EMAX) çok ucuzdur ancak Batı savunma ihalelerine giremezler. Batılı rakiplerin (KDE Direct, Maxon, Hacker) birim fiyatları ise aşırı yüksektir. Türkiye'den Çin dışı hammadde izlenebilirliği (Japon/Avrupa silisli sac, yerli bakır tel, Çin dışı menşeli veya onaylı mıknatıs tedariki) ile rekabetçi fiyatlı seri üretim yapmak doğrudan boş bir pazara yerleşmek demektir.",
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'NDAA Section 848 / Blue UAS bileşen uyumluluğu ve menşe izlenebilirlik belgeleri',
        'IP54/toz-nem dayanım testleri',
        'Silah lisansı gerektirmez',
      ],
      keyRisks: [
        'Nadir toprak elementi (Neodimyum) ark mıknatıs tedarikinde Çin dışı kaynakların (Japonya, Avrupa, ABD, Kore) maliyetinin yüksek ve termin sürelerinin uzun olması',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–3',
          title: 'Tasarım ve Tedarik Zinciri',
          details:
            '2–3 standart taktik boyutun (ör. 2807, 3115, 4214) elektromanyetik tasarımı, sarım ve dinamik balans makinelerinin siparişi, Çin dışı sac/mıknatıs tedarik zinciri kurulumu.',
        },
        {
          phase: 'Ay 4–6',
          title: 'Prototip ve İtki Haritalaması',
          details:
            'Makine kurulumu, ilk 500 prototip motor üretimi, termal ömür ve itki/verimlilik haritalaması.',
        },
        {
          phase: 'Ay 7–9',
          title: 'Numune ve NDAA Dosyası',
          details:
            'Yerli ve yabancı taktik dron üreticilerine test numunesi gönderimi, Blue UAS / NDAA uyumluluk dosyasının hazırlanması.',
        },
        {
          phase: 'Ay 10–12',
          title: 'Seri Üretime Geçiş',
          details:
            'Yıllık çerçeve siparişlerle aylık 10.000+ adetlik seri üretime geçiş.',
        },
      ],
    },
  },
  {
    id: '08',
    slug: 'roket-govde-borusu-nozul',
    name: 'Roket Gövde Boruları ve Grafit/Kompozit Nozullar',
    shortSummary:
      'Katı yakıtlı roket ve füzeler için yüksek yanma basıncına dayanıklı çelik veya karbon fiber motor gövde boruları ile izostatik grafit boğazlı nozullardır. Yakıt döküm sürecine girmeden kritik yapısal alt bileşen üretimi sağlar.',
    imagePath: '/images/products/08-roket-govde-borusu-nozul.jpeg',
    galleryImages: [
      {
        src: '/images/products/08-roket-govde-borusu-nozul.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/08-roket-govde-borusu-nozul-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/08-roket-govde-borusu-nozul-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'muhimmat-sarf',
    categoryLabel: 'Mühimmat ve Yüksek Hacimli Sarf',
    revenueModel: 'tek-kullanimlik-sarf',
    revenueModelLabel: 'Tek Kullanımlık Sarf',
    investmentScale: 'orta-buyuk',
    investmentScaleLabel: 'Orta-Büyük Sermaye',
    scenarioBasisNote: '107mm / 122mm Sınıfı Gövde Borusu + Nozul Seti Bazlı',
    kpis: {
      capexUsd: { min: 1500000, max: 3500000 },
      workingCapital6MoUsd: { min: 500000, max: 1200000 },
      grossMarginPct: { min: 32, max: 46 },
      monthlyCapacity: { min: 300, max: 3000, unitLabel: 'set' },
      paybackMonths: { min: 20, max: 32 },
    },
    technicalRole:
      "Katı yakıtlı roket ve füzelerde yanma basıncına (100–250 bar) dayanan hassas alaşımlı çelik veya karbon fiber sarımlı motor gövde boruları ile 3.000 °C'ye ulaşan egzoz gazına dayanıklı izostatik grafit boğazlı / karbon-fenolik kompozit nozullardır.",
    whyThisProduct:
      "Her topçu roketi (107mm, 122mm, 230mm, 300mm) ve taktik füze atışında tek seferde tükenir. Yakıt dökümü gibi yüksek tehlikeli kimyasal sürece girmeden, yalnızca boş motor tüpü ve nozul üretmek çok daha yönetilebilir bir sanayi yatırımıdır ve hem Türkiye'de hem dünyada roket üreticilerinin en kritik yapısal tedarik kalemidir.",
    production: {
      coreMachines: [
        'Çok eksenli CNC filament sarım (filament winding) makinesi (kompozit gövdeler için) veya akış şekillendirme (flow forming) / derin delik işleme + uzun yataklı CNC torna (metal gövdeler için)',
        'Kürleme fırını / otoklav',
        'İzostatik grafit işleme için özel vakum toz emişli 5 eksen CNC',
        'Hidrolik/kompozit nozul presi',
        'Yüksek basınçlı hidrostatik test ünitesi',
        'X-ray/ultrasonik NDT muayene sistemi',
        'CMM ölçüm cihazı',
      ],
      minFacilityAreaM2: { min: 1200, max: 2200 },
      facilityNotes: 'Kompozit temiz oda + grafit izole CNC bölümü + basınç test alanı.',
      initialTeam: [
        '2 Malzeme/Kompozit Mühendisi',
        '2 Makine/Termal Yapısal Mühendis',
        '1 NDT/Kalite Mühendisi',
        '10–16 CNC ve kompozit teknisyeni',
      ],
      workflowSteps: [
        'Çelik boru hassas işleme veya mandrel üzerine karbon/reçine filament sarım',
        'Otoklav/fırın kürleme ve uç diş açma',
        'İzostatik grafit nozul boğazı ve karbon-fenolik çıkış konisi işleme/presleme',
        'Yapısal montaj',
        '%100 hidrostatik basınç ve NDT çatlak/delaminasyon kontrolü',
        'Koruyucu paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Pilot Seri',
        monthlyUnits: 300,
        unitLabel: 'set',
        unitCostUsd: { min: 420, max: 550 },
        unitPriceUsd: { min: 680, max: 900 },
        monthlyRevenueUsd: { min: 204000, max: 270000 },
        monthlyGrossProfitUsd: { min: 78000, max: 105000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 1000,
        unitLabel: 'set',
        unitCostUsd: { min: 360, max: 470 },
        unitPriceUsd: { min: 620, max: 820 },
        monthlyRevenueUsd: { min: 620000, max: 820000 },
        monthlyGrossProfitUsd: { min: 260000, max: 350000 },
      },
      {
        tierName: 'Tam Kapasite',
        monthlyUnits: 3000,
        unitLabel: 'set',
        unitCostUsd: { min: 310, max: 400 },
        unitPriceUsd: { min: 550, max: 720 },
        monthlyRevenueUsd: { min: 1650000, max: 2160000 },
        monthlyGrossProfitUsd: { min: 720000, max: 960000 },
      },
    ],
    market: {
      trBuyers: [
        'ROKETSAN',
        'TÜBİTAK SAGE',
        'MKE',
        'DeltaV',
        'Yerli roket/mühimmat projeleri yürüten özel savunma firmaları',
      ],
      globalTargets: [
        'Orta Doğu, Doğu Avrupa, Asya ve NATO müttefiki katı yakıtlı roket üreticileri (ör. Nammo, MBDA, Avio, EDGE/Halcon, Polonya ve Romanya roket fabrikaları)',
      ],
      competitorsAndDifferentiation:
        'Kompozit gövde sarımı (filament winding) metal gövdelere göre roket ağırlığını ciddi oranda düşürerek menzili artırır. Ayrıca grafit/karbon-karbon nozul işleme konusunda özelleşmiş tozsuz CNC hattına sahip tedarikçi sayısı az olduğu için yüksek kâr marjı korunur.',
    },
    compliance: {
      certifications: [
        'MSB Üretim İzni',
        'TGB',
        'AS9100 / AQAP 2110',
        'NADCAP (kompozit ve NDT süreçleri için büyük avantaj)',
        'Hidrostatik patlama ve sızdırmazlık standartları',
      ],
      keyRisks: [
        'Havacılık sınıfı karbon fiber, yüksek yoğunluklu izostatik grafit ve özel maraging/4130 çelik tedarikinde ihracat kısıtlamaları',
        'Kürleme sonrası mikro boşluk kaynaklı fireler',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–5',
          title: 'Çap Seçimi ve Ekipman Kurulumu',
          details:
            'Hedef çap ailesinin (ör. 107mm–122mm) seçimi, MSB izinleri, filament sarım / CNC ve NDT ekipman kurulumu.',
        },
        {
          phase: 'Ay 6–10',
          title: 'Kalıp ve Hidrostatik Doğrulama',
          details:
            'Mandrel ve kalıp üretimi, ilk gövde ve nozul prototiplerinin hidrostatik basınç ve boyutsal doğrulaması.',
        },
        {
          phase: 'Ay 11–15',
          title: 'Statik Ateşleme ve Kalifikasyon',
          details:
            'Ana yüklenici tesislerinde statik motor ateşleme (hot-fire) testlerinden geçiş ve kalifikasyon onayı.',
        },
        {
          phase: 'Ay 16–20',
          title: 'Uzun Vadeli Seri Sevkiyat',
          details: 'Uzun vadeli tedarik anlaşmalarıyla seri sevkiyat.',
        },
      ],
    },
  },
  {
    id: '10',
    slug: 'askeri-muhimmat-tasima-konteyneri',
    name: 'Askeri Mühimmat Taşıma Sandıkları ve Konteynerleri',
    shortSummary:
      'NATO standardı su/hava geçirmez çelik mühimmat kutuları ile obüs, havan ve roketler için darbe emici polimer/kompozit taşıma tüpleri ve konteynerlerdir. Patlayıcı lisansı ve ağır Ar-Ge gerektirmeyen düşük riskli, hızlı nakit akışı yaratan bir kalemdir.',
    imagePath: '/images/products/10-askeri-muhimmat-tasima-konteyneri.jpeg',
    galleryImages: [
      {
        src: '/images/products/10-askeri-muhimmat-tasima-konteyneri.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/10-askeri-muhimmat-tasima-konteyneri-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/10-askeri-muhimmat-tasima-konteyneri-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'muhimmat-sarf',
    categoryLabel: 'Mühimmat ve Yüksek Hacimli Sarf',
    revenueModel: 'tek-kullanimlik-sarf',
    revenueModelLabel: 'Yüksek Hacimli Sevkiyat / Sarf',
    investmentScale: 'dusuk-orta',
    investmentScaleLabel: 'Düşük-Orta Sermaye',
    scenarioBasisNote: 'M2A1 / PA108 Çelik Kutu ve Mühimmat Tüpü Karma Ortalama',
    kpis: {
      capexUsd: { min: 400000, max: 1000000 },
      workingCapital6MoUsd: { min: 200000, max: 450000 },
      grossMarginPct: { min: 24, max: 36 },
      monthlyCapacity: { min: 5000, max: 40000, unitLabel: 'adet' },
      paybackMonths: { min: 12, max: 22 },
    },
    technicalRole:
      'Küçük kalibre fişekler için NATO standardı su/hava geçirmez çelik mühimmat kutuları (M2A1, PA108, M19A1) ile 120mm havan, 155mm obüs ve roket/füzeler için darbe emici polimer/kompozit taşıma tüpleri ve paletli konteynerlerdir.',
    whyThisProduct:
      'Üretilen her mühimmatın güvenli taşınması ve yıllarca depolanması için mutlaka bir kutu veya konteynere girmesi gerekir; yani talep mühimmat üretimiyle birebir büyür. Patlayıcı lisansı ve ağır Ar-Ge gerektirmez, teknik riski en düşük kalemlerden biridir ve hızlı nakit akışı yaratarak yatırımcının savunma sanayiine girişini hızlandırır.',
    production: {
      coreMachines: [
        '(Çelik kutu hattı için) 100–300 ton hidrolik/eksantrik derin çekme ve form presleri',
        'Sac kesim/lazer hattı',
        'Otomatik dikiş ve robotik punta kaynak hücreleri',
        'Kilit/menteşe montaj istasyonları',
        'Fosfatlama ve askeri standart elektrostatik toz/yaş boya hattı',
        '(Polimer/tüp hattı için) büyük tonajlı plastik enjeksiyon veya rotasyonel kalıplama (rotomolding) makineleri',
        'Ortak olarak basınçlı hava/su sızdırmazlık ve düşme (drop) test düzenekleri',
      ],
      minFacilityAreaM2: { min: 1000, max: 2000 },
      facilityNotes: 'Kapalı üretim ve yüksek hacimli istifleme/sevkiyat deposu.',
      initialTeam: [
        '1 Üretim/Kalıp Mühendisi',
        '1 Kalite Kontrol Mühendisi',
        '10–18 pres, kaynak, boya ve montaj operatörü',
      ],
      workflowSteps: [
        'Sac kesim ve derin çekme / polimer kalıplama',
        'Robotik dikiş kaynağı',
        'Kapak, taşıma kulpu ve mandal montajı',
        'Yüzey temizliği ve korozyon önleyici askeri boyama',
        'EPDM sızdırmazlık contası montajı',
        '%100 hava/su sızdırmazlık testi',
        'Askeri işaretleme (stenciling) ve paletleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Başlangıç / Tek Hat',
        monthlyUnits: 5000,
        unitLabel: 'adet',
        unitCostUsd: { min: 16, max: 22 },
        unitPriceUsd: { min: 24, max: 33 },
        monthlyRevenueUsd: { min: 120000, max: 165000 },
        monthlyGrossProfitUsd: { min: 40000, max: 55000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 15000,
        unitLabel: 'adet',
        unitCostUsd: { min: 14, max: 19 },
        unitPriceUsd: { min: 21, max: 29 },
        monthlyRevenueUsd: { min: 315000, max: 435000 },
        monthlyGrossProfitUsd: { min: 105000, max: 150000 },
      },
      {
        tierName: 'Tam Kapasite İhracat',
        monthlyUnits: 40000,
        unitLabel: 'adet',
        unitCostUsd: { min: 12, max: 16 },
        unitPriceUsd: { min: 19, max: 25 },
        monthlyRevenueUsd: { min: 760000, max: 1000000 },
        monthlyGrossProfitUsd: { min: 280000, max: 360000 },
      },
    ],
    market: {
      trBuyers: [
        'MKE',
        'ARCA Savunma',
        'ROKETSAN',
        'Turaç',
        'Özkursan',
        'ZSR',
        'ASSAN',
        'ASELSAN (optik/elektronik taşıma çantaları)',
        'TSK lojistik ihaleleri',
      ],
      globalTargets: [
        'NATO Destek ve Tedarik Ajansı (NSPA)',
        'Avrupa ve ABD mühimmat fabrikaları (Rheinmetall, Nammo, CSG, Vista)',
        'ABD sivil/askeri surplus ve depolama pazarı',
      ],
      competitorsAndDifferentiation:
        'Klasik çelik M2A1 kutularında rekabet yüksek olsa da füze, 120mm havan ve taktik İHA mühimmatları için özel köpük içlikli, NATO UN sertifikalı kompozit/polimer konteynerlerde birim kâr marjı çok daha yüksektir. Hızlı kalıp değişikliği ve doğrudan mühimmat fabrikasının kapısına tam zamanında (JIT) sevkiyat en büyük satış avantajıdır.',
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'UN/ADR Tehlikeli Madde Ambalaj Sertifikası (4A/4H2/1A2)',
        'MIL-DTL-3060 / MIL-STD-810 düşme, istifleme, tuz sisi ve sızdırmazlık testleri',
      ],
      keyRisks: [
        'Çelik sac ve polimer hammadde fiyat dalgalanmaları',
        'Hacimli ürün olması nedeniyle lojistik/navlun maliyetlerinin ihracatta fiyatı etkilemesi',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–3',
          title: 'Ürün Seçimi ve Kalıp İmalatı',
          details:
            'Hedef ürün grubunun seçimi (ör. M2A1 çelik kutu + 120mm/155mm polimer tüp), derin çekme/enjeksiyon kalıplarının imalatı.',
        },
        {
          phase: 'Ay 4–6',
          title: 'Hat Kurulumu ve Numune',
          details:
            'Pres, kaynak/enjeksiyon ve boya hatlarının kurulumu, ilk numune üretimi.',
        },
        {
          phase: 'Ay 7–8',
          title: 'UN/ADR ve Çevresel Sertifikasyon',
          details:
            'Akredite laboratuvarlarda UN/ADR düşme, basınç, su geçirmezlik ve tuz sisi testlerinden sertifika alınması.',
        },
        {
          phase: 'Ay 9–10',
          title: 'NSPA ve Seri Teslimatlar',
          details:
            'Yerli mühimmat üreticileri ve NSPA ihaleleri üzerinden seri teslimatlara geçiş.',
        },
      ],
    },
  },
];
