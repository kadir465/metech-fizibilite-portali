import type { Product } from '../../types/product';

export const paket1Products: Product[] = [
  {
    id: '01',
    slug: '155mm-120mm-bos-govde',
    name: '155mm Obüs ve 120mm Havan Boş Metal Gövdeleri',
    shortSummary:
      'Topçu obüsleri (155mm NATO standardı) ve havan sistemleri (120mm) için yüksek mukavemetli çelikten üretilen patlayıcı dolumu yapılmamış (boş/inert) metal mühimmat gövdesidir. Patlayıcı dolum tesisi regülasyonlarına girmeden Tier-2 sanayi tesisi olarak hızlı devreye alınabilir ve küresel stok açığını hedefler.',
    imagePath: '/images/products/01-155mm-120mm-bos-govde.jpeg',
    galleryImages: [
      {
        src: '/images/products/01-155mm-120mm-bos-govde.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/01-155mm-120mm-bos-govde-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/01-155mm-120mm-bos-govde-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'muhimmat-sarf',
    categoryLabel: 'Mühimmat ve Yüksek Hacimli Sarf',
    revenueModel: 'tek-kullanimlik-sarf',
    revenueModelLabel: 'Tek Kullanımlık Sarf',
    investmentScale: 'buyuk',
    investmentScaleLabel: 'Büyük Sermaye',
    scenarioBasisNote: '155mm Boş Gövde Bazlı',
    kpis: {
      capexUsd: { min: 4500000, max: 8500000 },
      workingCapital6MoUsd: { min: 1500000, max: 3000000 },
      grossMarginPct: { min: 28, max: 40 },
      monthlyCapacity: { min: 2000, max: 12000, unitLabel: 'adet' },
      paybackMonths: { min: 24, max: 36 },
    },
    technicalRole:
      'Topçu obüsleri (155mm NATO standardı) ve havan sistemleri (120mm) için yüksek mukavemetli çelikten sıcak dövme ve hassas talaşlı imalatla üretilen, patlayıcı dolumu yapılmamış (boş/inert) metal mühimmat gövdesidir.',
    whyThisProduct:
      'Küresel çapta NATO ve müttefik ülkelerin mühimmat stoklarında çok yıllık bir üretim açığı vardır. Patlayıcı dolum tesisi kurmak aşırı ağır güvenlik regülasyonları ve devasa arazi gerektirirken; yalnızca boş metal gövde üreten bir Tier-2 sanayi tesisi çok daha hızlı devreye alınabilir ve dolum tesislerinin en büyük hammadde darboğazını çözer.',
    production: {
      coreMachines: [
        '1.000–2.500 tonluk sıcak dövme ve delme (piercing) hidrolik presleri',
        'Yüksek frekanslı indüksiyon ısıtma ocağı',
        'Burun şekillendirme (nosing) presi',
        'Ağır tip CNC torna ve işleme merkezleri',
        'Otomatik ısıl işlem (su verme ve menevişleme) fırını',
        'Bakır sevk çemberi (driving band) presi',
        'Ultrasonik ve manyetik parçacık (NDT) muayene hattı',
        'Kumlama ve fosfatlama/boya hattı',
      ],
      minFacilityAreaM2: { min: 2500, max: 4000 },
      facilityNotes:
        'Kapalı ağır sanayi alanı (yüksek tavanlı, tavan vinçli, yüksek elektrik trafo güçlü).',
      initialTeam: [
        '2 Metalurji/Malzeme Mühendisi',
        '3 Makine/İmalat Mühendisi',
        '2 NDT/Kalite Mühendisi',
        '15–25 CNC ve pres operatörü',
      ],
      workflowSteps: [
        'Çelik kütük kesim',
        'İndüksiyon ısıtma',
        'Sıcak dövme ve delme',
        'Kaba CNC tornalama',
        'Burun şekillendirme',
        'Isıl işlem',
        'Hassas iç/dış CNC işleme ve diş açma',
        'Bakır çember montajı',
        'NDT ve ağırlık/balans kontrolü',
        'Yüzey kaplama ve paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Başlangıç / Pilot Seri',
        monthlyUnits: 2000,
        unitLabel: 'adet',
        unitCostUsd: { min: 170, max: 210 },
        unitPriceUsd: { min: 250, max: 310 },
        monthlyRevenueUsd: { min: 500000, max: 620000 },
        monthlyGrossProfitUsd: { min: 160000, max: 200000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 5000,
        unitLabel: 'adet',
        unitCostUsd: { min: 150, max: 185 },
        unitPriceUsd: { min: 240, max: 290 },
        monthlyRevenueUsd: { min: 1200000, max: 1450000 },
        monthlyGrossProfitUsd: { min: 450000, max: 525000 },
      },
      {
        tierName: 'Tam Kapasite (Çoklu Vardiya)',
        monthlyUnits: 12000,
        unitLabel: 'adet',
        unitCostUsd: { min: 135, max: 165 },
        unitPriceUsd: { min: 230, max: 275 },
        monthlyRevenueUsd: { min: 2760000, max: 3300000 },
        monthlyGrossProfitUsd: { min: 1140000, max: 1320000 },
      },
    ],
    market: {
      trBuyers: [
        'MKE',
        'ARCA Savunma',
        'ROKETSAN',
        'ASSAN Group',
        'Makine ve Kimya alt yüklenicileri',
      ],
      globalTargets: [
        'Rheinmetall (Almanya)',
        'Nammo (Norveç)',
        'Nexter/KNDS (Fransa)',
        'BAE Systems (İngiltere)',
        'General Dynamics Ordnance (ABD)',
        'CSG/Excalibur (Çekya)',
        'Orta Doğu ve Doğu Avrupa orduları',
      ],
      competitorsAndDifferentiation:
        "Türkiye'de MKE, ARCA ve büyük ölçekli özel gruplar dövme hatlarına yatırım yapmaktadır. Yeni bir üretici için temel farklılaşma; dolum tesisleriyle uzun vadeli çerçeve tedarik anlaşması (off-take) imzalamak, teslimat sürelerini kısaltmak ve 120mm/155mm arasında hızlı kalıp geçişi yapabilen esnek CNC hattı kurmaktır.",
    },
    compliance: {
      certifications: [
        'MSB Kuruluş ve Üretim İzni',
        'Tesis Güvenlik Belgesi (TGB)',
        'AQAP 2110',
        'ISO 9001',
        'NATO STANAG 4425 / MIL-STD kalite standartları',
      ],
      keyRisks: [
        'Özel alaşımlı çelik kütük (AISI 9260 / HF1 / 60SiMn5) tedarik dalgalanmaları',
        'Yüksek enerji maliyeti',
        'Isıl işlemde mikro çatlak kaynaklı fire oranı',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–4',
          title: 'İzinler ve Tedarik Sözleşmeleri',
          details:
            'MSB kuruluş izin başvuruları, tesis seçimi, ağır pres ve CNC tedarik sözleşmeleri.',
        },
        {
          phase: 'Ay 5–10',
          title: 'Hat ve Laboratuvar Kurulumu',
          details:
            'Makine kurulumu, kalıp imalatı, NDT laboratuvarı ve kalite altyapısının kurulması.',
        },
        {
          phase: 'Ay 11–14',
          title: 'Deneme Üretimi ve FAI',
          details:
            'Deneme dövmeleri, metalurjik/balistik şekil doğrulama ve müşteri numune onayı (FAI).',
        },
        {
          phase: 'Ay 15–18',
          title: 'Seri Üretim ve Sevkiyat',
          details:
            'İlk seri üretim sözleşmeleri ve düzenli aylık sevkiyatlara geçiş.',
        },
      ],
    },
  },
  {
    id: '02',
    slug: 'kovan-cekirdek',
    name: 'Küçük ve Orta Kalibre Kovan ve Çekirdek (9mm – 12.7mm)',
    shortSummary:
      '9x19mm, 5.56x45mm, 7.62x51mm ve 12.7x99mm fişekler için kartuş pirincinden (C26000) derin çekme boş kovanlar ile bakır ceketli çekirdeklerdir. Barut ve kapsül dolumuna girmeden askeri ve sivil pazara yüksek hacimli ihracat imkânı sunar.',
    imagePath: '/images/products/02-kovan-cekirdek.jpeg',
    galleryImages: [
      {
        src: '/images/products/02-kovan-cekirdek.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/02-kovan-cekirdek-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/02-kovan-cekirdek-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'muhimmat-sarf',
    categoryLabel: 'Mühimmat ve Yüksek Hacimli Sarf',
    revenueModel: 'tek-kullanimlik-sarf',
    revenueModelLabel: 'Tek Kullanımlık Sarf',
    investmentScale: 'buyuk',
    investmentScaleLabel: 'Büyük Sermaye',
    scenarioBasisNote: '5.56mm / 7.62mm Kovan + Çekirdek Seti Bazlı',
    kpis: {
      capexUsd: { min: 3000000, max: 6500000 },
      workingCapital6MoUsd: { min: 1000000, max: 2500000 },
      grossMarginPct: { min: 22, max: 35 },
      monthlyCapacity: { min: 2000000, max: 15000000, unitLabel: 'adet' },
      paybackMonths: { min: 24, max: 36 },
    },
    technicalRole:
      '9x19mm, 5.56x45mm, 7.62x51mm ve 12.7x99mm fişeklerde kullanılan, kartuş pirincinden (C26000) derin çekme ile üretilen boş kovanlar ile bakır ceketli kurşun/çelik çekirdeklerdir.',
    whyThisProduct:
      "Askeri eğitim ve operasyonların yanı sıra ABD ve Avrupa'daki devasa sivil atıcılık pazarı sayesinde 12 ay kesintisiz tüketim vardır. Barut ve kapsül dolumuna girmeden sadece kovan ve çekirdek üretmek, hem yerli fişek üreticilerine hem de kendi dolumunu yapan yabancı tesislere milyonlarca adetlik ihracat kapısı açar.",
    production: {
      coreMachines: [
        'Çok istasyonlu yüksek hızlı transfer ve derin çekme (deep drawing) pres hatları',
        'Kovan dip şekillendirme (heading) ve kanal açma (tapering/turning) makineleri',
        'Sürekli tavlama fırınları',
        'Kimyasal yıkama ve parlatma tamburları',
        'Çekirdek ceketleme ve kurşun basma presleri',
        'Yüksek hızlı kameralı/lazerli otomatik optik ayıklama makineleri',
        'Hassas kalıp bakım atölyesi (tel erezyon, taşlama)',
      ],
      minFacilityAreaM2: { min: 1500, max: 3000 },
      facilityNotes: 'Kapalı endüstriyel alan.',
      initialTeam: [
        '2 Üretim/Kalıp Mühendisi',
        '1 Metalurji Mühendisi',
        '2 Kalite Kontrol Uzmanı',
        '10–18 pres ve kalıp bakım teknisyeni',
      ],
      workflowSteps: [
        'Pirinç şerit/kap besleme',
        'Çok kademeli derin çekme',
        'Ara tavlama ve yıkama',
        'Dip şekillendirme ve kapsül yuvası açma',
        'Ağız kesme ve boyun daraltma',
        '%100 otomatik optik boyut ve çatlak kontrolü',
        'Paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Tek Hat Başlangıç',
        monthlyUnits: 2000000,
        unitLabel: 'adet',
        unitCostUsd: { min: 0.11, max: 0.14 },
        unitPriceUsd: { min: 0.16, max: 0.2 },
        monthlyRevenueUsd: { min: 320000, max: 400000 },
        monthlyGrossProfitUsd: { min: 100000, max: 120000 },
      },
      {
        tierName: 'Orta Ölçek (Çoklu Hat)',
        monthlyUnits: 5000000,
        unitLabel: 'adet',
        unitCostUsd: { min: 0.1, max: 0.13 },
        unitPriceUsd: { min: 0.15, max: 0.19 },
        monthlyRevenueUsd: { min: 750000, max: 950000 },
        monthlyGrossProfitUsd: { min: 250000, max: 300000 },
      },
      {
        tierName: 'Yüksek Kapasite İhracat',
        monthlyUnits: 15000000,
        unitLabel: 'adet',
        unitCostUsd: { min: 0.09, max: 0.11 },
        unitPriceUsd: { min: 0.14, max: 0.17 },
        monthlyRevenueUsd: { min: 2100000, max: 2550000 },
        monthlyGrossProfitUsd: { min: 750000, max: 900000 },
      },
    ],
    market: {
      trBuyers: [
        'MKE',
        'Turaç (Sterling)',
        'Özkursan',
        'ZSR Patlayıcı',
        'Yavaşçalar',
        'Samsun Yurt Savunma (CANiK grubu ekosistem ortakları)',
        'ARCA',
      ],
      globalTargets: [
        'ABD sivil/askeri dolum tesisleri (Vista Outdoor, Winchester/Olin, Hornady alt tedariki)',
        'Avrupa fişek üreticileri (Fiocchi, Sellier & Bellot, RUAG)',
        'Orta Doğu ve Afrika dolum fabrikaları',
      ],
      competitorsAndDifferentiation:
        "Sektörde adet bazlı kâr marjı ince olduğundan rekabet kalıp ömrü, makine verimliliği (OEE) ve sıfır hata oranı üzerinden döner. Özellikle 12.7mm ağır makineli tüfek kalibresi ve kurşunsuz/özel çekirdek tipleri, standart 9mm'ye göre çok daha yüksek kâr marjı sunar.",
    },
    compliance: {
      certifications: [
        'MSB Üretim İzni',
        'SAAMI ve C.I.P. boyutsal standartları',
        'NATO STANAG uyumu',
        'ISO 9001',
        'AQAP',
      ],
      keyRisks: [
        'Bakır ve çinko (pirinç) emtia fiyat dalgalanmaları',
        'Kalıp aşınmasına bağlı ölçü sapmaları',
        'İhracat izin süreçleri',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–4',
          title: 'Kalibre Seçimi ve Pres Siparişi',
          details:
            'Kalibre seçimi (ör. 5.56mm + 9mm), MSB izin süreci, transfer pres hattı siparişi.',
        },
        {
          phase: 'Ay 5–9',
          title: 'Montaj ve Kalıp Atölyesi',
          details:
            'Makine montajı, tavlama ve optik kontrol hatlarının devreye alınması, kalıp atölyesi kurulumu.',
        },
        {
          phase: 'Ay 10–12',
          title: 'Numune ve Atışlı Doğrulama',
          details:
            'Numune üretimi, SAAMI/NATO ölçü testleri ve dolum tesislerinde atışlı doğrulama.',
        },
        {
          phase: 'Ay 13–15',
          title: 'Tedarik Anlaşmaları ve İhracat',
          details:
            'Yıllık tedarik anlaşmaları ve ihracat sevkiyatlarının başlaması.',
        },
      ],
    },
  },
  {
    id: '04',
    slug: 'muhimmat-serit-link',
    name: 'Mühimmat Şerit Bağlantı Elemanları (M13 / M27 / M9 Link)',
    shortSummary:
      '5.56mm (M27), 7.62mm (M13) ve 12.7mm (M9) makineli tüfek mühimmatlarını birbirine bağlayan yay çeliği bağlantı klipsleridir. Patlayıcı veya ağır silah lisansı gerektirmeden yüksek hacimli sarf üretimine olanak tanır.',
    imagePath: '/images/products/04-muhimmat-serit-link.jpeg',
    galleryImages: [
      {
        src: '/images/products/04-muhimmat-serit-link.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/04-muhimmat-serit-link-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/04-muhimmat-serit-link-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'muhimmat-sarf',
    categoryLabel: 'Mühimmat ve Yüksek Hacimli Sarf',
    revenueModel: 'tek-kullanimlik-sarf',
    revenueModelLabel: 'Tek Kullanımlık Sarf',
    investmentScale: 'dusuk-orta',
    investmentScaleLabel: 'Düşük-Orta Sermaye',
    scenarioBasisNote: 'M27 / M13 / M9 Karma Ortalama',
    kpis: {
      capexUsd: { min: 450000, max: 1100000 },
      workingCapital6MoUsd: { min: 150000, max: 350000 },
      grossMarginPct: { min: 25, max: 38 },
      monthlyCapacity: { min: 1500000, max: 15000000, unitLabel: 'adet' },
      paybackMonths: { min: 14, max: 24 },
    },
    technicalRole:
      '5.56mm (M27), 7.62mm (M13) ve 12.7mm (M9) makineli tüfek mühimmatlarını birbirine bağlayarak şerit (mayon) oluşturan, atış sırasında dağılan yüksek elastikiyetli yay çeliği bağlantı klipsleridir.',
    whyThisProduct:
      'Her makineli tüfek mermisiyle birebir harcanır ve sahada geri toplanmaz. Patlayıcı veya ağır silah lisansı gerektirmez; klasik bir hassas sac şekillendirme ve ısıl işlem işidir. Mühimmat fabrikaları kapasite artırdıkça şerit bağlantısı ihtiyacı doğrudan katlanır, ancak çoğu ana üretici bunu dışarıdan almayı tercih eder.',
    production: {
      coreMachines: [
        'Yüksek hızlı progresif eksantrik presler (60–160 ton, dakikada 150–400 vuruş)',
        'Çok istasyonlu hassas progresif sac kalıpları',
        'Rulo açıcı ve servo sürücüler',
        'Sürekli konveyörlü östemperleme (austempering) ısıl işlem fırını',
        'Mangan/çinko fosfat kaplama hattı',
        'Çekme/tutma kuvveti test cihazları ve kameralı boyut kontrol sistemi',
      ],
      minFacilityAreaM2: { min: 500, max: 1000 },
      facilityNotes: 'Kapalı sanayi atölyesi.',
      initialTeam: [
        '1 Kalıp/Üretim Mühendisi',
        '1 Kalite Mühendisi',
        '2 Kalıp Bakım Ustası',
        '4–8 pres ve kaplama operatörü',
      ],
      workflowSteps: [
        'Yay çeliği rulo şerit besleme',
        'Progresif pres kesme ve bükme',
        'Yağ alma',
        'Östemperleme ısıl işlemi (yaylanma ve kırılmazlık için kritik)',
        'Fosfatlama ve koruyucu yağlama',
        'Çekme kuvveti ve şerit besleme testi',
        'Kutulama',
      ],
    },
    scenarios: [
      {
        tierName: 'Tek Pres Başlangıç',
        monthlyUnits: 1500000,
        unitLabel: 'adet',
        unitCostUsd: { min: 0.035, max: 0.05 },
        unitPriceUsd: { min: 0.055, max: 0.075 },
        monthlyRevenueUsd: { min: 82500, max: 112500 },
        monthlyGrossProfitUsd: { min: 30000, max: 37500 },
      },
      {
        tierName: 'Orta Ölçek (3 Pres)',
        monthlyUnits: 5000000,
        unitLabel: 'adet',
        unitCostUsd: { min: 0.03, max: 0.042 },
        unitPriceUsd: { min: 0.05, max: 0.068 },
        monthlyRevenueUsd: { min: 250000, max: 340000 },
        monthlyGrossProfitUsd: { min: 100000, max: 130000 },
      },
      {
        tierName: 'Yüksek Hacim İhracat',
        monthlyUnits: 15000000,
        unitLabel: 'adet',
        unitCostUsd: { min: 0.025, max: 0.035 },
        unitPriceUsd: { min: 0.045, max: 0.06 },
        monthlyRevenueUsd: { min: 675000, max: 900000 },
        monthlyGrossProfitUsd: { min: 300000, max: 375000 },
      },
    ],
    market: {
      trBuyers: [
        'MKE',
        'Samsun Yurt Savunma (CANiK M2 12.7mm ekosistemi)',
        'Kalekalıp',
        'Sarsılmaz',
        'Turaç',
        'ARCA',
        'TSK ve Emniyet lojistik ihaleleri',
      ],
      globalTargets: [
        'NATO orduları lojistik komutanlıkları (NSPA ihaleleri)',
        'Avrupa ve ABD mühimmat paketleme tesisleri',
        'Körfez ve Asya savunma tedarikçileri',
      ],
      competitorsAndDifferentiation:
        "Teknik sırrı kalıp hassasiyeti ve östemperleme ısıl işlem kalitesidir; kötü ısıl işlem yapılan link silahta tutukluk yaratır. NATO MIL-DTL-45403 / STANAG çekme ve korozyon testlerinden ilk seferde geçen yüksek kaliteli yerli üretici, Avrupa'daki rakiplerine göre %25–35 fiyat avantajıyla hızla ihracat alabilir.",
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'NATO Stok Numarası (NSN) uyumlu üretim',
        'MIL-DTL-45403 (M13) / MIL-DTL-46934 (M27) teknik şartnameleri',
        'Tuz sisi korozyon testi',
      ],
      keyRisks: [
        'Kalıp tasarım hataları',
        'Isıl işlemde kırılganlık veya gevşeme sorunu',
        'Düşük kaliteli yay çeliği rulo tedariki',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–3',
          title: 'Kalıp ve Pres Tedariki',
          details:
            'Progresif kalıp tasarımı/siparişi, 1 adet yüksek hızlı pres ve kalite test ekipmanı tedariki.',
        },
        {
          phase: 'Ay 4–6',
          title: 'Isıl İşlem ve Kaplama Doğrulama',
          details:
            'Isıl işlem ve fosfatlama (ilk aşamada anlaşmalı fason, orta ölçekte tesis içi) sürecinin doğrulanması.',
        },
        {
          phase: 'Ay 7–9',
          title: 'Şeritleme ve Poligon Testleri',
          details:
            'Makineli tüfek şeritleme ve poligon tutukluk testlerinin tamamlanması.',
        },
        {
          phase: 'Ay 10–12',
          title: 'Düzenli Sevkiyata Geçiş',
          details:
            'Yerli mühimmat üreticileri ve NSPA/ihracat kanallarına düzenli sevkiyat.',
        },
      ],
    },
  },
  {
    id: '05',
    slug: 'fiber-optik-dron-makarasi',
    name: 'Fiber Optik Dron Güdüm Makaraları (5–20 km) ve Optik Dönüştürücü Seti',
    shortSummary:
      'Elektronik harp sistemlerinden etkilenmeden görüntü ve kontrol sinyali ileten 5–20 km ultra hafif fiber optik bobin makarası ve dönüştürücü setidir. Düşük yatırım maliyeti, hızlı geri dönüş ve Çin dışı tedarikçi talebiyle öne çıkar.',
    imagePath: '/images/products/05-fiber-optik-dron-makarasi.jpeg',
    galleryImages: [
      {
        src: '/images/products/05-fiber-optik-dron-makarasi.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/05-fiber-optik-dron-makarasi-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/05-fiber-optik-dron-makarasi-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'taktik-iha-sarf',
    categoryLabel: 'Taktik İHA ve Elektronik Harp Sarf Bileşenleri',
    revenueModel: 'tek-kullanimlik-sarf',
    revenueModelLabel: 'Tek Kullanımlık Sarf',
    investmentScale: 'dusuk-orta',
    investmentScaleLabel: 'Düşük-Orta Sermaye',
    scenarioBasisNote: '10 km Makara + Optik Dönüştürücü Seti Bazlı',
    kpis: {
      capexUsd: { min: 250000, max: 650000 },
      workingCapital6MoUsd: { min: 150000, max: 400000 },
      grossMarginPct: { min: 38, max: 55 },
      monthlyCapacity: { min: 500, max: 6000, unitLabel: 'adet' },
      paybackMonths: { min: 8, max: 16 },
    },
    technicalRole:
      'Elektronik harp (jammer) sistemlerinden tamamen etkilenmeden görüntü ve kontrol sinyali ileten taktik/kamikaze dronların altına takılan, uçuş sırasında kopmadan ve dolaşmadan açılan 5–20 km uzunluğunda ultra hafif fiber optik bobin makarası ve çift yönlü optik-elektronik dönüştürücü (media converter) setidir.',
    whyThisProduct:
      'Modern muharebe sahasında RF karıştırma sistemleri klasik dronların etkinliğini ciddi ölçüde düşürdü; bu nedenle fiber optik dronlar hızla standart hâline geldi. Her uçuşta 1 makara tamamen tükenir. Ağır metal sanayisine göre makine yatırımı çok düşüktür, geri dönüş süresi tüm listedeki en hızlı kalemlerden biridir ve Batı pazarında Çin dışı tedarikçi talebi zirvededir.',
    production: {
      coreMachines: [
        'Hassas gerilim kontrollü yüksek hızlı çapraz fiber optik sarım (precision payout winding) makineleri (4–12 istasyonlu)',
        'Hafif polimer/kompozit makara gövdesi için enjeksiyon kalıpları veya endüstriyel 3D/kompozit hattı',
        'Fiber füzyon ekleme (fusion splicer) cihazları',
        'OTDR (Optik Zaman Alanı Reflektometresi) kayıp ölçüm cihazları',
        'Yüksek hızlı açılma ve rüzgar/manevra simülasyon test düzeneği',
        'Mini PCB test istasyonu',
      ],
      minFacilityAreaM2: { min: 250, max: 500 },
      facilityNotes: 'Temiz, tozsuz ve iklimlendirilmiş atölye alanı.',
      initialTeam: [
        '2 Optik/Elektronik Mühendisi',
        '1 Mekanik/Üretim Mühendisi',
        '6–12 sarım ve test operatörü',
      ],
      workflowSteps: [
        'Makara gövdesi üretimi',
        'G.657.A2 bükülmez çıplak fiberin (250 mikron) kontrollü tansiyonla çapraz sarımı',
        'Dış koruyucu kovan ve yönlendirici nozul montajı',
        'Konnektör füzyon ekleme',
        'OTDR ile sinyal zayıflama testi',
        'Optik dönüştürücü kart eşleştirme',
        'Hızlı açılma kalite kontrolü ve paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Atölye Başlangıç',
        monthlyUnits: 500,
        unitLabel: 'adet',
        unitCostUsd: { min: 150, max: 180 },
        unitPriceUsd: { min: 260, max: 330 },
        monthlyRevenueUsd: { min: 130000, max: 165000 },
        monthlyGrossProfitUsd: { min: 55000, max: 75000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 2000,
        unitLabel: 'adet',
        unitCostUsd: { min: 130, max: 160 },
        unitPriceUsd: { min: 235, max: 300 },
        monthlyRevenueUsd: { min: 470000, max: 600000 },
        monthlyGrossProfitUsd: { min: 210000, max: 280000 },
      },
      {
        tierName: 'Yüksek Kapasite İhracat',
        monthlyUnits: 6000,
        unitLabel: 'adet',
        unitCostUsd: { min: 115, max: 140 },
        unitPriceUsd: { min: 210, max: 270 },
        monthlyRevenueUsd: { min: 1260000, max: 1620000 },
        monthlyGrossProfitUsd: { min: 570000, max: 780000 },
      },
    ],
    market: {
      trBuyers: [
        'STM (Kargu/Alpagu ekosistemi)',
        'Baykar',
        'Skydagger',
        'Titra Teknoloji',
        'Lentatek',
        'Robit',
        'Yerli FPV/kamikaze dron girişimleri',
      ],
      globalTargets: [
        'Doğu Avrupa ve Ukrayna savunma tedarikçileri',
        'ABD/NATO NDAA uyumlu taktik dron üreticileri (Anduril, AeroVironment, Skydio, Red Cat ekosistemi)',
        'Orta Doğu ve Asya-Pasifik güvenlik birimleri',
      ],
      competitorsAndDifferentiation:
        'Piyasadaki ucuz Çin makaralarının en büyük sorunu ani dron manevralarında fiberin kendi üzerine dolaşması veya yüksek bükülme kaybı (macro-bending loss) nedeniyle görüntünün kesilmesidir. Sıfır dolaşma garantili özel çapraz sarım geometrisi, hafif tasarım (10 km için 1,1 kg altı) ve düşük gecikmeli yerli/NDAA uyumlu optik dönüştürücü kartı en güçlü rekabet avantajını sağlar.',
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'NDAA uyumluluk beyanı (Çin dışı optik/elektronik bileşen izlenebilirliği)',
        'Sıcaklık/nem depolama testleri',
        'Patlayıcı veya ateşli silah lisansı gerektirmez; hızlı kurulur',
      ],
      keyRisks: [
        'G.657.A2 çıplak fiber optik hammadde tedarikinde (Japonya/ABD/Avrupa kaynaklı) teslim sürelerinin uzaması',
        'Yüksek hızda açılma sırasında kopma problemleri',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–2',
          title: 'Makine ve Hammadde Tedariki',
          details:
            'Sarım makinesi tedariki, makara geometrisi ve nozul tasarımı, Japon/Avrupa/ABD menşeli fiber hammadde tedarik anlaşmaları.',
        },
        {
          phase: 'Ay 3–4',
          title: 'Prototip ve Uçuş Testleri',
          details:
            'İlk 5 km ve 10 km prototip makaraların sarılması, OTDR ve gerçek FPV dron uçuş/manevra testleri.',
        },
        {
          phase: 'Ay 5–6',
          title: 'Kart Entegrasyonu ve Demo',
          details:
            'Optik dönüştürücü kartının entegrasyonu, yerli taktik dron üreticilerine demo ve saha doğrulaması.',
        },
        {
          phase: 'Ay 7–9',
          title: 'Seri Üretim ve İhracat',
          details:
            'Aylık 1.000+ adetlik seri üretim hattına geçiş ve uluslararası fuar/ihracat kanallarının açılması.',
        },
      ],
    },
  },
];
