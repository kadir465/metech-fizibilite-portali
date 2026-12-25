import type { Product } from '../../types/product';

// İşlemcili, yazılımlı ve ağır kimya Ar-Ge'li ürünler (21–25) kapsam dışına çıkarıldı.
// Saf mekanik alternatif ürünler (EK-01..EK-03) eklendi; EK-04..EK-06 için tam kaynak bekleniyor.
// Eski ham kaynak kayıtları docs/raw/paket-05-raw.md altında korunmaktadır.
export const paket5Products: Product[] = [
  {
    id: 'EK-01',
    slug: '5-eksen-cnc-aviyonik-radar-muhafazalari',
    name: '5 Eksen CNC Aviyonik ve Radar Alüminyum Muhafazaları',
    shortSummary:
      'Aviyonik, radar ve haberleşme kartlarını EMI/EMC girişiminden ve termal yükten koruyan monoblok CNC alüminyum gövdeler.',
    imagePath: '/images/products/ek-01-5-eksen-cnc-aviyonik-radar-muhafazalari.jpeg',
    galleryImages: [
      {
        src: '/images/products/ek-01-5-eksen-cnc-aviyonik-radar-muhafazalari.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/ek-01-5-eksen-cnc-aviyonik-radar-muhafazalari-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/ek-01-5-eksen-cnc-aviyonik-radar-muhafazalari-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'bant-tedariki-bilesen',
    categoryLabel: 'Savunma Elektroniği ve Platform Altyapısı',
    revenueModel: 'coklu-adet-bant',
    revenueModelLabel: 'Çoklu Adetli Bant Tedariki',
    investmentScale: 'orta',
    investmentScaleLabel: 'Orta Sermaye',
    scenarioBasisNote: '6061-T6 / 7075 Monoblok RF Kasa + Soğutucu Kapak Bazlı',
    kpis: {
      capexUsd: { min: 850000, max: 1900000 },
      workingCapital6MoUsd: { min: 250000, max: 550000 },
      grossMarginPct: { min: 32, max: 46 },
      monthlyCapacity: { min: 400, max: 3500, unitLabel: 'set' },
      paybackMonths: { min: 16, max: 26 },
    },
    technicalRole:
      'Yüksek frekanslı RF, radar ve aviyonik kartlar için bölme duvarlı (cavity) elektromanyetik ekranlama, IP67 sızdırmaz conta kanalı ve pasif/aktif ısı dağıtımı sağlayan 5 eksen CNC işlenmiş alüminyum muhafazalardır.',
    whyThisProduct:
      'Yazılım veya işlemci tasarımı gerektirmeden saf talaşlı imalat ve yüzey kaplama ile yüksek katma değer üretir. ASELSAN, Baykar ve TUSAŞ ekosisteminde her platformda onlarca farklı kasa tipi tüketilir.',
    production: {
      coreMachines: [
        '5 eksen yüksek devirli CNC işleme merkezleri',
        'Hassas 3 eksen dik işleme ve kılavuz çekme tezgâhları',
        'Vakumlu sızdırmazlık/emdirme (impregnation) tankı',
        'Kromat (Alodine) ve sert eloksal yüzey işlem hattı (veya onaylı fason)',
        'CMM 3D koordinat ölçüm cihazı ve sızdırmazlık test ünitesi',
      ],
      minFacilityAreaM2: { min: 700, max: 1400 },
      facilityNotes: 'İklim kontrollü 5 eksen CNC holü + CMM ölçüm odası',
      initialTeam: [
        '2 CAM / 5 Eksen Programlama Mühendisi',
        '1 Kalite / Metroloji Mühendisi',
        '8–14 CNC operatörü ve montaj teknisyeni',
      ],
      workflowSteps: [
        'Kütük alüminyum kesimi',
        'Kaba ve ince 5 eksen kavite işleme',
        'EMI conta kanalı ve diş açma',
        'Kromat / sert eloksal kaplama',
        'CMM doğrulama ve paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Pilot Seri',
        monthlyUnits: 400,
        unitLabel: 'set',
        unitCostUsd: { min: 140, max: 195 },
        unitPriceUsd: { min: 225, max: 300 },
        monthlyRevenueUsd: { min: 90000, max: 120000 },
        monthlyGrossProfitUsd: { min: 34000, max: 48000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 1400,
        unitLabel: 'set',
        unitCostUsd: { min: 118, max: 165 },
        unitPriceUsd: { min: 200, max: 270 },
        monthlyRevenueUsd: { min: 280000, max: 378000 },
        monthlyGrossProfitUsd: { min: 114800, max: 156800 },
      },
      {
        tierName: 'Tam Kapasite',
        monthlyUnits: 3500,
        unitLabel: 'set',
        unitCostUsd: { min: 102, max: 142 },
        unitPriceUsd: { min: 185, max: 250 },
        monthlyRevenueUsd: { min: 647500, max: 875000 },
        monthlyGrossProfitUsd: { min: 290500, max: 395500 },
      },
    ],
    market: {
      trBuyers: [
        'ASELSAN',
        'BAYKAR',
        'TUSAŞ',
        'HAVELSAN',
        'Meteksan Savunma',
        'Karel',
        'STM',
      ],
      globalTargets: [
        'Avrupa savunma elektroniği entegratörleri',
        'NATO radar alt yüklenicileri',
        'İHA/uydu kasa tedarikçileri',
      ],
      competitorsAndDifferentiation:
        "Türkiye'de CNC atölyesi çoktur; ancak ince cidarlı RF bölme duvarlarında çarpılma yapmadan AS9100/AQAP toleransında seri üretim ve hızlı numune teslimi ayrıştırır.",
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'AS9100',
        'AQAP 2110',
        'MIL-DTL-5541 / MIL-A-8625 kaplama uyumu',
      ],
      keyRisks: [
        '7075/6061 levha tedarik terminleri',
        'İnce cidarlı işleme sırasında ısıl çarpılma fireleri',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–3',
          title: 'Tezgâh ve CAM Altyapısı',
          details: '5 eksen CNC kurulumu, CMM kalibrasyonu ve malzeme sertifika zinciri.',
        },
        {
          phase: 'Ay 4–6',
          title: 'Numune ve Kaplama Onayı',
          details: 'İlk RF kasa prototipleri, kromat/eloksal doğrulama ve FAI raporları.',
        },
        {
          phase: 'Ay 7–10',
          title: 'Tedarikçi Entegrasyonu',
          details: 'Ana yüklenici portallarına giriş ve çerçeve kasa siparişleri.',
        },
        {
          phase: 'Ay 11–14',
          title: 'Seri Kapasite',
          details: 'Çoklu vardiya üretim ve ihracat sevkiyatları.',
        },
      ],
    },
  },
  {
    id: 'EK-02',
    slug: 'havacilik-savunma-ozel-baglanti-elemanlari',
    name: 'Havacılık ve Savunma Özel Bağlantı Elemanları (NAS / MS)',
    shortSummary:
      'Titanyum, Inconel ve yüksek mukavemetli çelikten üretilen emniyet telli cıvata, somun, pim ve burçlar.',
    imagePath: '/images/products/ek-02-havacilik-savunma-ozel-baglanti-elemanlari.jpeg',
    galleryImages: [
      {
        src: '/images/products/ek-02-havacilik-savunma-ozel-baglanti-elemanlari.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/ek-02-havacilik-savunma-ozel-baglanti-elemanlari-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/ek-02-havacilik-savunma-ozel-baglanti-elemanlari-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'yedek-parca-asinma',
    categoryLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    revenueModel: 'coklu-adet-bant',
    revenueModelLabel: 'Çoklu Adetli Bant Tedariki',
    investmentScale: 'orta-buyuk',
    investmentScaleLabel: 'Orta-Büyük Sermaye',
    scenarioBasisNote: 'Ti-6Al-4V / Inconel 718 NAS-MS Bağlantı Seti Karma Ortalama',
    kpis: {
      capexUsd: { min: 1100000, max: 2600000 },
      workingCapital6MoUsd: { min: 350000, max: 800000 },
      grossMarginPct: { min: 38, max: 55 },
      monthlyCapacity: { min: 25000, max: 250000, unitLabel: 'adet' },
      paybackMonths: { min: 18, max: 30 },
    },
    technicalRole:
      'Hava araçları, İHA\'lar, zırhlı araçlar ve türbin/roket yapılarında yüksek titreşim ve sıcaklığa dayanıklı, izlenebilir sertifikalı özel cıvata, kendinden kilitli somun, kesme pimi ve burçlardır.',
    whyThisProduct:
      'Standart hırdavatın çok ötesinde, her parçanın eriyik/lot izlenebilirliği (traceability) ve diş haddeleme (thread rolling) sertifikası zorunludur. Türkiye\'de büyük oranda ithal edilir.',
    production: {
      coreMachines: [
        'Çok istasyonlu soğuk dövme (cold heading) presleri',
        'Hassas diş haddeleme (thread rolling) makineleri',
        'Kayar otomat CNC (özel burç ve pimler için)',
        'Vakumlu ısıl işlem fırını ve sertlik test cihazları',
        'Optik profil projektörü ve çekme/kesme test tezgâhı',
      ],
      minFacilityAreaM2: { min: 600, max: 1200 },
      facilityNotes: 'Kalıp/takım odası + lot izlenebilirlikli üretim hattı',
      initialTeam: [
        '1 Metalurji / Malzeme Mühendisi',
        '1 Kalıp ve İmalat Mühendisi',
        '6–12 soğuk dövme, haddeleme ve kalite operatörü',
      ],
      workflowSteps: [
        'Sertifikalı tel/çubuk giriş kontrolü',
        'Soğuk dövme veya CNC işleme',
        'Diş haddeleme ve emniyet deliği açma',
        'Isıl işlem ve kaplama',
        'Lot sertifikası ve paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Pilot Seri',
        monthlyUnits: 25000,
        unitLabel: 'adet',
        unitCostUsd: { min: 1.8, max: 2.6 },
        unitPriceUsd: { min: 3.2, max: 4.6 },
        monthlyRevenueUsd: { min: 80000, max: 115000 },
        monthlyGrossProfitUsd: { min: 35000, max: 50000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 90000,
        unitLabel: 'adet',
        unitCostUsd: { min: 1.5, max: 2.2 },
        unitPriceUsd: { min: 2.9, max: 4.2 },
        monthlyRevenueUsd: { min: 261000, max: 378000 },
        monthlyGrossProfitUsd: { min: 126000, max: 180000 },
      },
      {
        tierName: 'Tam Kapasite',
        monthlyUnits: 250000,
        unitLabel: 'adet',
        unitCostUsd: { min: 1.25, max: 1.85 },
        unitPriceUsd: { min: 2.6, max: 3.8 },
        monthlyRevenueUsd: { min: 650000, max: 950000 },
        monthlyGrossProfitUsd: { min: 337500, max: 487500 },
      },
    ],
    market: {
      trBuyers: [
        'TUSAŞ',
        'BAYKAR',
        'TEI',
        'ROKETSAN',
        'ASELSAN',
        'FNSS',
        'Otokar',
      ],
      globalTargets: [
        'Avrupa havacılık Tier-2/Tier-3 tedarikçileri',
        'MRO bakım merkezleri',
        'Savunma araç üreticileri',
      ],
      competitorsAndDifferentiation:
        'Yerli standart cıvatacılar havacılık izlenebilirliği ve Inconel/Ti-6Al-4V diş haddelemede zayıftır; hızlı terminli özel burç/pim/cıvata setleri güçlü giriş sağlar.',
    },
    compliance: {
      certifications: [
        'AS9100',
        'EN 9120 / ISO 9001',
        'NADCAP (ısıl işlem/kaplama uyumu)',
        'NAS / MS / AN standartları',
      ],
      keyRisks: [
        'Sert alaşım tel tedarikinde yüksek MOQ',
        'Kalıp ve haddeleme takımlarında aşınma maliyeti',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–4',
          title: 'Altyapı ve Hammadde',
          details: 'Haddeleme ve CNC hatları, alaşım tel tedarikçileri.',
        },
        {
          phase: 'Ay 5–8',
          title: 'Mekanik Doğrulama',
          details: 'Çekme, yorulma ve sertlik laboratuvar testleri.',
        },
        {
          phase: 'Ay 9–12',
          title: 'Onaylı Tedarikçi',
          details: 'Havacılık ve savunma müşterilerinde ilk lot onayları.',
        },
        {
          phase: 'Ay 13–18',
          title: 'İhracat Ölçekleme',
          details: 'Yıllık çerçeve sözleşmelerle seri üretim.',
        },
      ],
    },
  },
  {
    id: 'EK-03',
    slug: 'zirhli-arac-hidrolik-silindir-valf-blogu',
    name: 'Zırhlı Araç ve İş Makinesi Hidrolik Silindirleri ve Valf Blokları',
    shortSummary:
      '250–350 bar dayanımlı honlanmış silindirler, sert krom piston milleri ve CNC hidrolik manifold blokları.',
    imagePath: '/images/products/ek-03-zirhli-arac-hidrolik-silindir-valf-blogu.jpeg',
    galleryImages: [
      {
        src: '/images/products/ek-03-zirhli-arac-hidrolik-silindir-valf-blogu.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/ek-03-zirhli-arac-hidrolik-silindir-valf-blogu-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/ek-03-zirhli-arac-hidrolik-silindir-valf-blogu-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'yedek-parca-asinma',
    categoryLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    revenueModel: 'periyodik-yenileme',
    revenueModelLabel: 'Periyodik Yenileme / Platform',
    investmentScale: 'orta-buyuk',
    investmentScaleLabel: 'Orta-Büyük Sermaye',
    scenarioBasisNote: 'Yüksek Basınçlı Silindir + CNC Manifold Seti Karma Ortalama',
    kpis: {
      capexUsd: { min: 950000, max: 2200000 },
      workingCapital6MoUsd: { min: 300000, max: 700000 },
      grossMarginPct: { min: 30, max: 44 },
      monthlyCapacity: { min: 150, max: 1500, unitLabel: 'set' },
      paybackMonths: { min: 18, max: 28 },
    },
    technicalRole:
      'Zırhlı araç rampaları, vinç/kurtarıcı kolları, süspansiyon/denge sistemleri ve ağır iş makinelerinde yüksek basınçlı doğrusal kuvvet ve akış yönlendirme sağlar.',
    whyThisProduct:
      'Hem yeni araç üretiminde hem de saha bakım/revizyonlarında keçe, mil ve blok yenilemesiyle tekrarlayan talep yaratır; yazılım/elektronik gerektirmez.',
    production: {
      coreMachines: [
        'Derin delik delme ve silindir honlama tezgâhları',
        'Uzun yataklı CNC torna ve 4/5 eksen işleme merkezleri',
        'Sert krom kaplama ve silindirik taşlama hattı',
        'Sürtünme/ark kaynak ve NDT muayene istasyonu',
        '350–500 bar hidrolik basınç ve sızdırmazlık test tezgâhı',
      ],
      minFacilityAreaM2: { min: 1000, max: 2000 },
      facilityNotes: 'Ağır vinçli mekanik hol + basınç test kabini',
      initialTeam: [
        '2 Makine / Hidrolik Tasarım Mühendisi',
        '1 Kalite / Test Mühendisi',
        '8–15 CNC, honlama ve kaynak teknisyeni',
      ],
      workflowSteps: [
        'Boru honlama ve mil taşlama',
        'Manifold blok CNC kanal işleme',
        'Sert krom kaplama ve kaynak montajı',
        'Keçe montajı ve basınç testi',
        'Korozyon boyası ve sevkiyat',
      ],
    },
    scenarios: [
      {
        tierName: 'Pilot Seri',
        monthlyUnits: 150,
        unitLabel: 'set',
        unitCostUsd: { min: 520, max: 700 },
        unitPriceUsd: { min: 780, max: 1050 },
        monthlyRevenueUsd: { min: 117000, max: 157500 },
        monthlyGrossProfitUsd: { min: 39000, max: 52500 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 550,
        unitLabel: 'set',
        unitCostUsd: { min: 460, max: 620 },
        unitPriceUsd: { min: 720, max: 980 },
        monthlyRevenueUsd: { min: 396000, max: 539000 },
        monthlyGrossProfitUsd: { min: 143000, max: 198000 },
      },
      {
        tierName: 'Tam Kapasite',
        monthlyUnits: 1500,
        unitLabel: 'set',
        unitCostUsd: { min: 410, max: 550 },
        unitPriceUsd: { min: 670, max: 900 },
        monthlyRevenueUsd: { min: 1005000, max: 1350000 },
        monthlyGrossProfitUsd: { min: 390000, max: 525000 },
      },
    ],
    market: {
      trBuyers: [
        'BMC',
        'Otokar',
        'FNSS',
        'Nurol Makina',
        'Katmerciler',
        'ASFAT',
        'Hidromek',
      ],
      globalTargets: [
        'Avrupa/Orta Doğu araç revizyon merkezleri',
        "Madencilik ve iş makinesi OEM'leri",
      ],
      competitorsAndDifferentiation:
        'Standart silindir üreticileri çoktur; kompakt, korozyona dayanıklı ve yüksek basınçlı manifold+silindir entegrasyonu fark yaratır.',
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'AQAP 2110',
        'ISO 4413 hidrolik güvenlik uyumu',
      ],
      keyRisks: [
        'Çapraz kanal çapak temizliği hataları',
        'Krom kaplama çatlak/korozyon riskleri',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–4',
          title: 'Honlama ve CNC Kurulumu',
          details: 'Tezgâh montajı ve 350 bar test standı.',
        },
        {
          phase: 'Ay 5–8',
          title: 'Prototip ve Dayanım',
          details: 'Basınç/yorulma çevrim testleri ve keçe seçimi.',
        },
        {
          phase: 'Ay 9–12',
          title: 'Saha Onayı',
          details: 'Araç üreticileri ve bakım merkezlerinde deneme.',
        },
        {
          phase: 'Ay 13–16',
          title: 'Seri Üretim',
          details: 'Yedek parça ve OEM tedarik sözleşmeleri.',
        },
      ],
    },
  },
];
