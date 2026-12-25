import type { Product } from '../../types/product';

export const paket3Products: Product[] = [
  {
    id: '11',
    slug: 'taktik-endustriyel-batarya-bms',
    name: 'Taktik ve Endüstriyel Lityum Batarya Paketleri (+Akıllı BMS)',
    shortSummary:
      "Taktik İHA'lar, İKA'lar, telsizler ve AMR/AGV robotlar için akıllı BMS ve zorlu ortam muhafazalı enerji paketleridir. Yoğun kullanımda 6–24 ay içinde yenilendiğinden çift kullanımlı ve sürekli tekrarlayan nakit akışı sağlar.",
    imagePath: '/images/products/11-taktik-endustriyel-batarya-bms.jpeg',
    galleryImages: [
      {
        src: '/images/products/11-taktik-endustriyel-batarya-bms.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/11-taktik-endustriyel-batarya-bms-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/11-taktik-endustriyel-batarya-bms-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'yedek-parca-asinma',
    categoryLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    revenueModel: 'periyodik-yenileme',
    revenueModelLabel: 'Periyodik Yenileme / Sarf',
    investmentScale: 'dusuk-orta',
    investmentScaleLabel: 'Düşük-Orta Sermaye',
    scenarioBasisNote: '6S/12S Taktik İHA ve 48V AMR Batarya + BMS Karma Ortalama',
    kpis: {
      capexUsd: { min: 350000, max: 850000 },
      workingCapital6MoUsd: { min: 250000, max: 650000 },
      grossMarginPct: { min: 25, max: 38 },
      monthlyCapacity: { min: 400, max: 4000, unitLabel: 'paket' },
      paybackMonths: { min: 12, max: 20 },
    },
    technicalRole:
      "Taktik İHA'lar, insansız kara araçları (İKA), asker taşıma/haberleşme telsizleri ve fabrika depo robotları (AMR/AGV) için yüksek deşarj oranlı (Li-Ion 21700/18650, LiPo veya yarı-katı hâl) hücrelerin akıllı batarya yönetim sistemi (BMS) ve zorlu ortam muhafazası ile birleştirildiği enerji paketleridir.",
    whyThisProduct:
      'Her batarya paketi yoğun kullanımda 6 ile 24 ay içinde kapasite kaybeder ve tamamen yenilenmek zorundadır. Tek bir savunma veya lojistik müşterisi kazanıldığında, yeni araç üretilmese bile yıllarca kesintisiz yenileme siparişi getirir. Çift kullanımlı (hem savunma hem sivil robotik/lojistik) olması nakit akışını güvenceye alır.',
    production: {
      coreMachines: [
        'Otomatik hücre iç direnç (IR) ve voltaj eşleştirme (sorting) makinesi',
        'CNC kontrollü yüksek hassasiyetli punta ve fiber lazer kaynak istasyonları',
        'Çok kanallı yüksek akımlı şarj/deşarj kapasite test ve yaşlandırma (aging) kabinleri',
        'Akıllı BMS yazılım yükleme ve CAN/SMBus haberleşme test fikstürleri',
        'Daralan makaron/potting/IP67 sızdırmazlık montaj hattı',
        'İklimlendirme (-30°C / +60°C) test dolabı',
        'Ultrasonik kaynak/kutu kapama makinesi',
      ],
      minFacilityAreaM2: { min: 400, max: 900 },
      facilityNotes: 'Yangın/termal kaçak korumalı hücre depolama alanı + ESD temiz montaj hattı.',
      initialTeam: [
        '2 Gömülü Elektronik / BMS Tasarım Mühendisi',
        '1 Enerji/Mekanik Mühendisi',
        '1 Kalite/Test Mühendisi',
        '6–12 kaynak ve montaj operatörü',
      ],
      workflowSteps: [
        'Onaylı marka hücrelerin (Samsung, Molicel, LG, Murata vb.) giriş kontrolü ve IR eşleştirmesi',
        'Hücre tutucu bloklara dizilim',
        'Otomatik nikel/bakır bara lazer kaynağı',
        'Yerli tasarım akıllı BMS kartı ve sıcaklık sensörleri entegrasyonu',
        'IP65/67 koruyucu muhafaza ve konnektör montajı',
        '%100 otomatik tam şarj/deşarj döngü ve haberleşme testi',
        'UN38.3 uyumlu paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Atölye Başlangıç',
        monthlyUnits: 400,
        unitLabel: 'paket',
        unitCostUsd: { min: 240, max: 300 },
        unitPriceUsd: { min: 340, max: 440 },
        monthlyRevenueUsd: { min: 136000, max: 176000 },
        monthlyGrossProfitUsd: { min: 40000, max: 56000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 1500,
        unitLabel: 'paket',
        unitCostUsd: { min: 210, max: 265 },
        unitPriceUsd: { min: 310, max: 400 },
        monthlyRevenueUsd: { min: 465000, max: 600000 },
        monthlyGrossProfitUsd: { min: 150000, max: 202500 },
      },
      {
        tierName: 'Tam Kapasite',
        monthlyUnits: 4000,
        unitLabel: 'paket',
        unitCostUsd: { min: 185, max: 235 },
        unitPriceUsd: { min: 285, max: 365 },
        monthlyRevenueUsd: { min: 1140000, max: 1460000 },
        monthlyGrossProfitUsd: { min: 400000, max: 520000 },
      },
    ],
    market: {
      trBuyers: [
        'ASELSAN',
        'STM',
        'Baykar',
        'HAVELSAN (Barkan İKA)',
        'Elektroland',
        'Titra',
        'Milvus Robotics',
        'Bluepath Robotics',
        'Altınay',
        'Yerli AMR ve tarım dronu üreticileri',
      ],
      globalTargets: [
        'Avrupa ve ABD NDAA uyumlu İHA/İKA üreticileri',
        'Lojistik otomasyon/AMR firmaları',
        "Güvenlik ve arama-kurtarma ekipman üreticileri (Bren-Tronics ve Ultralife'ın yüksek fiyatlı paketlerine alternatif arayan alıcılar)",
      ],
      competitorsAndDifferentiation:
        "Türkiye'de ASPİLSAN büyük ölçekli kamu projelerinde güçlüdür; ancak hızlı teslimat, düşük minimum sipariş adedi, müşteriye özel geometri/konnektör uyarlaması ve soğuk hava (-30°C) deşarj performansına sahip akıllı BMS (DroneCAN / CANopen / SMBus) + hücre paketi sunan çevik üreticilere pazar açığı oldukça geniştir.",
    },
    compliance: {
      certifications: [
        'UN 38.3 (Lityum batarya hava/kara taşımacılığı sertifikası)',
        'IEC 62133',
        'MIL-STD-810 (titreşim/şok/sıcaklık)',
        'ISO 9001',
        'ADR tehlikeli madde lojistiği uyumu',
      ],
      keyRisks: [
        "Hücre hammadde maliyetinin toplam maliyetin %55–65'ini oluşturması nedeniyle yüksek işletme sermayesi ihtiyacı",
        'Depolama ve test sırasında yangın güvenliği riski',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–2',
          title: 'Ekipman Temini ve BMS Tasarımı',
          details:
            'Hücre sıralama, lazer kaynak ve çok kanallı test cihazlarının temini, kendi akıllı BMS kartının tasarımı.',
        },
        {
          phase: 'Ay 3–4',
          title: 'Prototip ve Deşarj Testleri',
          details:
            '3–4 standart taktik/AMR paket modelinin prototiplenmesi, termal ve yüksek akım deşarj testleri.',
        },
        {
          phase: 'Ay 5–6',
          title: 'UN 38.3 ve Saha Denemeleri',
          details:
            'UN 38.3 ve IEC 62133 akredite testlerinin tamamlanması, yerli İHA ve AMR üreticilerine saha denemesi.',
        },
        {
          phase: 'Ay 7–9',
          title: 'Seri Yenileme Sevkiyatları',
          details: 'Çerçeve yenileme anlaşmalarıyla düzenli seri sevkiyata geçiş.',
        },
      ],
    },
  },
  {
    id: '12',
    slug: 'karbon-fiber-iha-pervane-kol',
    name: 'Karbon Fiber İHA Pervaneleri ve Yedek Yapısal Kollar',
    shortSummary:
      'Çok rotorlu İHA, VTOL, kargo ve tarım dronları için prepreg karbon fiberden sıcak kalıplama ile üretilen sabit/katlanabilir pervaneler ve yapısal kol yedek parçalarıdır. Eğitim ve operasyonlarda sık kırılan parça olduğu için yüksek kâr marjlı sürekli yenileme sağlar.',
    imagePath: '/images/products/12-karbon-fiber-iha-pervane-kol.jpeg',
    galleryImages: [
      {
        src: '/images/products/12-karbon-fiber-iha-pervane-kol.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/12-karbon-fiber-iha-pervane-kol-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/12-karbon-fiber-iha-pervane-kol-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'yedek-parca-asinma',
    categoryLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    revenueModel: 'periyodik-yenileme',
    revenueModelLabel: 'Periyodik Yenileme / Sarf',
    investmentScale: 'dusuk-orta',
    investmentScaleLabel: 'Düşük-Orta Sermaye',
    scenarioBasisNote: '15–28 inç Taktik/Kargo Karbon Pervane Çifti veya Kol Seti Bazlı',
    kpis: {
      capexUsd: { min: 300000, max: 750000 },
      workingCapital6MoUsd: { min: 120000, max: 300000 },
      grossMarginPct: { min: 35, max: 50 },
      monthlyCapacity: { min: 2000, max: 20000, unitLabel: 'adet' },
      paybackMonths: { min: 12, max: 22 },
    },
    technicalRole:
      "Taktik çok rotorlu İHA'lar, VTOL platformlar, ağır yük kargo/tarım dronları ve sabit kanatlı mini İHA'lar için prepreg karbon fiberden yüksek basınçlı sıcak kalıplama (compression molding) ile üretilen sabit/katlanabilir pervaneler ile yüksek rijitlikli karbon kol/iniş takımı yedek parçalarıdır.",
    whyThisProduct:
      "Dron eğitimlerinde, sert inişlerde, tozlu/taşlı arazide ve operasyonel uçuşlarda en sık kırılan ve değişen mekanik parça pervane ve kol setidir. Bir dron üreticisi sattığı her cihazın yanında mutlaka 2–4 yedek pervane seti verir. Kalıp yatırımı bir kez yapıldığında birim üretim maliyeti çok düşer ve kâr marjı %45'in üzerine çıkar.",
    production: {
      coreMachines: [
        'Hassas çelik pervane kalıplarını işlemek için 5 eksen CNC (ilk aşamada kalıplar dışarıda yaptırılabilir)',
        'Sıcak plakalı çok gözlü hidrolik kompozit kürleme presleri (50–150 ton)',
        'Prepreg karbon kesim makinesi (CNC bıçaklı kesici)',
        'Derin dondurucu (-18°C prepreg saklama odası)',
        'CNC kenar tıraşlama ve göbek delik işleme tezgâhı',
        'Yüksek hassasiyetli statik ve dinamik pervane balans makinesi',
        'Çekme/eğilme ve devir/itki dayanım test düzeneği',
      ],
      minFacilityAreaM2: { min: 350, max: 700 },
      facilityNotes: 'Toz kontrollü temiz serim odası + preshane + zımpara/balans odası.',
      initialTeam: [
        '1 Aerodinamik/Kompozit Mühendisi',
        '1 Üretim Mühendisi',
        '6–12 prepreg serim, pres ve balans teknisyeni',
      ],
      workflowSteps: [
        'CNC bıçakla prepreg karbon katmanlarının kesimi',
        'Isıtılmış çelik kalıba katmanlı serim ve iç köpük/çekirdek yerleştirme',
        'Sıcak hidrolik preste kürleme (15–30 dk döngü)',
        'CNC kenar çapak alma ve göbek işleme',
        'Koruyucu UV/erozyon önleyici vernik',
        'Hassas dinamik balans ayarı ve ağırlık eşleştirme',
        'Çift (CW/CCW) set hâlinde paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Başlangıç (4–6 Kalıp)',
        monthlyUnits: 2000,
        unitLabel: 'adet',
        unitCostUsd: { min: 28, max: 38 },
        unitPriceUsd: { min: 50, max: 70 },
        monthlyRevenueUsd: { min: 100000, max: 140000 },
        monthlyGrossProfitUsd: { min: 44000, max: 64000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 7000,
        unitLabel: 'adet',
        unitCostUsd: { min: 23, max: 31 },
        unitPriceUsd: { min: 44, max: 60 },
        monthlyRevenueUsd: { min: 308000, max: 420000 },
        monthlyGrossProfitUsd: { min: 147000, max: 203000 },
      },
      {
        tierName: 'Tam Kapasite İhracat',
        monthlyUnits: 20000,
        unitLabel: 'adet',
        unitCostUsd: { min: 19, max: 26 },
        unitPriceUsd: { min: 38, max: 52 },
        monthlyRevenueUsd: { min: 760000, max: 1040000 },
        monthlyGrossProfitUsd: { min: 380000, max: 520000 },
      },
    ],
    market: {
      trBuyers: [
        'Baykar (mini/taktik VTOL)',
        'STM',
        'Titra',
        'DASAL',
        'Zyrone Dynamics',
        'Lentatek',
        'Robit',
        'Yerli tarım/ilaçlama ve kargo dronu üreticileri',
      ],
      globalTargets: [
        "ABD ve Avrupa NDAA uyumlu dron üreticileri (Mejzlik'in yüksek fiyatlı ve uzun terminli pervanelerine alternatif arayan sistem entegratörleri)",
        'Avrupa tarım ve endüstriyel denetim dronu üreticileri',
      ],
      competitorsAndDifferentiation:
        "Ucuz Çin karbon pervaneleri (T-Motor vb.) ağırlık tutarsızlığı ve balans bozukluğu yüzünden titreşim yaratır; Çekya menşeli Mejzlik ise çok pahalıdır. Türkiye'de düşük akustik gürültülü (sessiz uçuş profilli), yüksek verimli ve %100 dinamik balans sertifikalı karbon pervane ailesi üreterek hem yerel pazara hem Avrupa/ABD'ye çok hızlı ihracat yapılabilir.",
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'AS9100 (havacılık pazarı için avantaj)',
        'Malzeme izlenebilirliği (Japon Toray/Avrupa prepreg karbon sertifikaları)',
        'Dinamik balans ve aşırı devir (overspeed) patlama testi',
      ],
      keyRisks: [
        'Kalıp tasarımında aerodinamik/titreşim hatası çıkması',
        'Prepreg hammaddenin soğuk zincir raf ömrü yönetimi',
        'Kalıp aşınması',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–3',
          title: 'Profil Tasarımı ve Kalıp',
          details:
            'En çok talep gören 5–6 standart boyutta (ör. 15", 18", 22", 28", 32") aerodinamik profil tasarımı ve çelik kalıp imalatı.',
        },
        {
          phase: 'Ay 4–5',
          title: 'Pres Kurulumu ve Numune',
          details:
            'Sıcak pres, soğuk oda ve dinamik balans cihazının kurulumu, ilk numune baskıları.',
        },
        {
          phase: 'Ay 6–7',
          title: 'İtki ve Uçuş Denemeleri',
          details:
            'İtki/verimlilik/akustik test raporlarının çıkarılması ve yerli İHA üreticileriyle uçuş denemeleri.',
        },
        {
          phase: 'Ay 8–10',
          title: 'Ürün Gamı ve Seri Satış',
          details:
            'Ürün gamına katlanabilir pervane ve standart karbon kol borularının eklenerek seri satışa geçilmesi.',
        },
      ],
    },
  },
  {
    id: '13',
    slug: 'robot-tutucu-parmak-kavrama-pedi',
    name: 'Robot Tutucu Parmak Uçları, Kavrama Pedleri ve Modüler Aşınma Kitleri',
    shortSummary:
      'Endüstriyel robot kolları, cobot ve bomba imha robotlarının uç efektörlerinde kullanılan değiştirilebilir metal çeneler, elastomer kavrama pedleri ve vakum vantuzlarıdır. Düşük yatırım maliyeti ile 1–3 ayda bir yenilenen geniş bir yedek parça pazarına hitap eder.',
    imagePath: '/images/products/13-robot-tutucu-parmak-kavrama-pedi.jpeg',
    galleryImages: [
      {
        src: '/images/products/13-robot-tutucu-parmak-kavrama-pedi.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/13-robot-tutucu-parmak-kavrama-pedi-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/13-robot-tutucu-parmak-kavrama-pedi-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'yedek-parca-asinma',
    categoryLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    revenueModel: 'periyodik-yenileme',
    revenueModelLabel: 'Sürekli Aşınma / Yedek Parça',
    investmentScale: 'dusuk',
    investmentScaleLabel: 'Düşük Sermaye',
    scenarioBasisNote: 'Standart CNC Çene + Aşınma Dayanımlı Kavrama Pedi / Vantuz Seti Bazlı',
    kpis: {
      capexUsd: { min: 200000, max: 550000 },
      workingCapital6MoUsd: { min: 80000, max: 200000 },
      grossMarginPct: { min: 40, max: 55 },
      monthlyCapacity: { min: 1500, max: 15000, unitLabel: 'set' },
      paybackMonths: { min: 10, max: 18 },
    },
    technicalRole:
      "Endüstriyel robot kolları (ABB, FANUC, KUKA, Yaskawa, Universal Robots), cobot'lar, mühimmat dolum/paketleme robotları ve bomba imha/İKA robotlarının uç efektörlerinde (gripper) yer alan; yüksek sürtünmeli, ısıya/yağa/kimyasala dayanıklı değiştirilebilir metal çeneler, elastomer kavrama pedleri, vakum vantuzları ve hızlı değiştirme parmak kitleridir.",
    whyThisProduct:
      'Bir fabrika robot kolu 10 yıl çalışır ama ucundaki kavrama pedi, parmak ucu veya vakum vantuzu günde binlerce döngü yaptığı için her 1–3 ayda bir aşınır ve yenilenir. Çok düşük makine sermayesi ile kurulabilir; savunma fabrikalarından otomotiv, beyaz eşya, gıda ve lojistik tesislerine kadar binlerce aktif robotun bulunduğu devasa bir yedek parça pazarına doğrudan satış yapılır.',
    production: {
      coreMachines: [
        '3 ve 5 eksen dik işleme CNC merkezleri (alüminyum/sertleştirilmiş çelik çene gövdeleri için)',
        'Sıvı silikon (LSR) ve yüksek aşınma dayanımlı poliüretan/Viton kauçuk enjeksiyon ve döküm presleri',
        'Vulkanizasyon (metal-kauçuk yapıştırma) fırınları',
        'Endüstriyel yüksek mukavemetli kompozit/PA12 3D yazıcılar (özel hızlı prototip parmaklar için)',
        'Yüzey sertleştirme/eloksal (dış kaynak veya mini hat)',
        'Sürtünme katsayısı ve aşınma ömür test düzeneği',
      ],
      minFacilityAreaM2: { min: 250, max: 500 },
      facilityNotes: 'Temiz imalat atölyesi.',
      initialTeam: [
        '1 Mekatronik/Tasarım Mühendisi',
        '1 Polimer/Malzeme Mühendisi',
        '4–8 CNC ve elastomer kalıplama teknisyeni',
      ],
      workflowSteps: [
        'Schunk/SMC/Zimmer/OnRobot uyumlu standart arayüzlü metal çenelerin CNC işlenmesi',
        'Metal yüzey kumlama ve yapıştırma astarı',
        'Özel formüllü yüksek sürtünmeli poliüretan, silikon veya Viton kavrama pedinin metale vulkanize/enjeksiyon kaplanması',
        'Çapak temizliği ve Shore A sertlik/boyut kontrolü',
        'Hızlı değiştirilebilir yedek kitler hâlinde paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Atölye Başlangıç',
        monthlyUnits: 1500,
        unitLabel: 'set',
        unitCostUsd: { min: 22, max: 30 },
        unitPriceUsd: { min: 42, max: 60 },
        monthlyRevenueUsd: { min: 63000, max: 90000 },
        monthlyGrossProfitUsd: { min: 30000, max: 45000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 5000,
        unitLabel: 'set',
        unitCostUsd: { min: 18, max: 25 },
        unitPriceUsd: { min: 38, max: 52 },
        monthlyRevenueUsd: { min: 190000, max: 260000 },
        monthlyGrossProfitUsd: { min: 100000, max: 135000 },
      },
      {
        tierName: 'Tam Kapasite İhracat',
        monthlyUnits: 15000,
        unitLabel: 'set',
        unitCostUsd: { min: 15, max: 21 },
        unitPriceUsd: { min: 32, max: 45 },
        monthlyRevenueUsd: { min: 480000, max: 675000 },
        monthlyGrossProfitUsd: { min: 255000, max: 360000 },
      },
    ],
    market: {
      trBuyers: [
        'Tüm robotik sistem entegratörleri (Altınay, Integro, Tezmaksan, Robokobi, Enelkon)',
        'Otomotiv ana/yan sanayi fabrikaları (TOGG, Ford Otosan, Tofaş, Oyak Renault, Mercedes-Benz Türk)',
        'Beyaz eşya devleri (Arçelik, Vestel, BSH)',
        'Savunma mühimmat/otomasyon hatları ve EOD bomba imha robotu üreticileri (ASELSAN, Elektroland)',
      ],
      globalTargets: [
        'Avrupa otomotiv ve otomasyon bakım-onarım (MRO) distribütörleri',
        'Schunk / Zimmer / Piab / Festo yedek parça muadili arayan endüstriyel fabrikalar ve e-ticaret B2B otomasyon platformları',
      ],
      competitorsAndDifferentiation:
        "Avrupalı markaların (Schunk, Piab, Zimmer) orijinal yedek parmak ve pedleri çok pahalı ve teslimat süreleri 4–8 haftadır. Türkiye'deki fabrikalara %40–50 daha uygun fiyatlı, 48 saatte teslim edilen, yüksek aşınma ömürlü ve doğrudan orijinal tutuculara takılabilen yedek kitler sunmak çok hızlı müşteri sadakati yaratır; mikro ihracat yoluyla Avrupa'ya da kolayca satılabilir.",
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'Gıda/ilaç hatları için FDA/EC1935 silikon sertifikası',
        'Elektronik/mühimmat hatları için ESD (antistatik) malzeme uygunluk raporu',
        'Özel askeri izin gerektirmez; giriş bariyeri en düşük ürünlerden biridir',
      ],
      keyRisks: [
        'Çok fazla özel parça geometrisi (SKU çeşitliliği) nedeniyle kalıp ve stok karmaşası oluşması (çözüm: en yaygın 30–40 standart tutucu arayüzüne ve modüler geçmeli ped sistemine odaklanmak)',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–2',
          title: 'Kataloglama ve Kurulum',
          details:
            'Piyasadaki en yaygın 20 endüstriyel tutucu modelinin (Schunk PGN-plus, Zimmer GPP, OnRobot, SMC vb.) bağlantı standartlarının kataloglanması, CNC ve kauçuk/poliüretan pres kurulumu.',
        },
        {
          phase: 'Ay 3–4',
          title: 'Standart Kit Üretimi',
          details:
            'Standart yedek parmak, ESD ped, yağa dayanıklı ped ve ağır yük kavrama kitlerinin üretimi ve aşınma testleri.',
        },
        {
          phase: 'Ay 5–6',
          title: 'Deneme Kitleri ve Sözleşmeler',
          details:
            "Türkiye'deki 50 büyük fabrika ve robotik entegratöre deneme kitleri göndererek yıllık bakım/yedek parça tedarik sözleşmeleri imzalanması.",
        },
        {
          phase: 'Ay 7–9',
          title: 'B2B Platform ve İhracat',
          details:
            'Online B2B konfigüratör ve Avrupa MRO distribütör ağı üzerinden ihracata açılım.',
        },
      ],
    },
  },
  {
    id: '14',
    slug: 'hassas-capraz-makarali-rulman',
    name: 'Hassas Rulmanlar ve Çapraz Makaralı Robot Eklem Yatakları',
    shortSummary:
      'Robot eklemleri, harmonik redüktörler, silah kuleleri, radar ve gimballarda sıfır boşlukla çalışan yüksek hassasiyetli (P4/P2) çapraz makaralı ve ince kesitli rulmanlardır. Japon/Alman/ABD tekelindeki bu segmentte stratejik ithal ikame fırsatı sunar.',
    imagePath: '/images/products/14-hassas-capraz-makarali-rulman.jpeg',
    galleryImages: [
      {
        src: '/images/products/14-hassas-capraz-makarali-rulman.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/14-hassas-capraz-makarali-rulman-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/14-hassas-capraz-makarali-rulman-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'yedek-parca-asinma',
    categoryLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    revenueModel: 'periyodik-yenileme',
    revenueModelLabel: 'Platform + Periyodik Bakım Yenileme',
    investmentScale: 'buyuk',
    investmentScaleLabel: 'Büyük Sermaye',
    scenarioBasisNote: 'Robot Eklemi / Taret / Gimbal için Çapraz Makaralı Rulman Karma Ortalama',
    kpis: {
      capexUsd: { min: 3500000, max: 7500000 },
      workingCapital6MoUsd: { min: 800000, max: 1800000 },
      grossMarginPct: { min: 35, max: 50 },
      monthlyCapacity: { min: 1000, max: 10000, unitLabel: 'adet' },
      paybackMonths: { min: 28, max: 42 },
    },
    technicalRole:
      'Endüstriyel ve insansı robot eklemlerinde, harmonik redüktör çıkışlarında, silah kulelerinde (UKSS), radar döner platformlarında ve elektro-optik gimballarda aynı anda radyal, eksenel ve devrilme momenti yüklerini sıfır boşlukla taşıyan yüksek hassasiyetli (P4/P2 sınıfı) çapraz makaralı (crossed roller) ve ince kesitli (thin-section) rulmanlardır.',
    whyThisProduct:
      "Standart sanayi rulmanlarının aksine bu sınıf tamamen Japonya (THK, IKO, NSK), Almanya (INA/Schaeffler) ve ABD (Kaydon) tekelindedir. Türkiye'de savunma ve robotik firmaları bu rulmanlar için 6–12 ay teslim süresi beklemekte ve birim başına yüzlerce dolar ödemektedir. Hem yeni üretilen her eklem/tarette hem de ağır çalışma saatleri sonrası bakım yenilemelerinde yüksek kârlı, stratejik bir ithal ikame fırsatıdır.",
    production: {
      coreMachines: [
        'Hassas CNC tornalar (ham bilezik işleme)',
        'Kontrollü atmosferli sürekli sertleştirme ve kriyojenik (sıfır altı) ısıl işlem fırınları',
        'Ultra hassas iç/dış çap ve yüzey taşlama makineleri (mikron altı yuvarlaklık toleransı)',
        'Kanal süperfinishing (honlama) makineleri',
        'Temiz oda (ISO Class 7) rulman montaj ve özel gres dolum hattı',
        'Yuvarlaklık (roundness) ölçüm cihazı (Talyrond sınıfı)',
        'Yüzey pürüzlülük ve titreşim/gürültü (anderometer) test istasyonları',
        'CMM ve metalografi laboratuvarı',
      ],
      minFacilityAreaM2: { min: 1500, max: 2500 },
      facilityNotes: 'Sıcaklık sabitlenmiş hassas taşlama holü + ısıl işlem + temiz montaj odası.',
      initialTeam: [
        '2 Rulman/Mekanik Tasarım Mühendisi',
        '2 Metalurji/Isıl İşlem Mühendisi',
        '2 Metroloji/Kalite Mühendisi',
        '12–20 hassas taşlama ve montaj teknisyeni',
      ],
      workflowSteps: [
        'Vakum gazı alınmış yüksek temizlikte rulman çeliği (100Cr6 / 52100 veya 440C paslanmaz) dövme/torna',
        'Sertleştirme, kriyojenik stabilizasyon ve menevişleme',
        'Kaba ve mikron altı hassas iç/dış/kanal taşlama',
        'Süperfinishing ayna yüzey işleme',
        'Ultrasonik temizlik',
        'Silindirik makara ve kafes/ayırıcı seçmeli montajı (ön yükleme/preload ayarı)',
        'Tork, salgı ve gürültü testi',
        'Vakumlu koruyucu paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Pilot Seri',
        monthlyUnits: 1000,
        unitLabel: 'adet',
        unitCostUsd: { min: 75, max: 105 },
        unitPriceUsd: { min: 135, max: 190 },
        monthlyRevenueUsd: { min: 135000, max: 190000 },
        monthlyGrossProfitUsd: { min: 60000, max: 85000 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 4000,
        unitLabel: 'adet',
        unitCostUsd: { min: 62, max: 85 },
        unitPriceUsd: { min: 120, max: 165 },
        monthlyRevenueUsd: { min: 480000, max: 660000 },
        monthlyGrossProfitUsd: { min: 232000, max: 320000 },
      },
      {
        tierName: 'Tam Kapasite İhracat',
        monthlyUnits: 10000,
        unitLabel: 'adet',
        unitCostUsd: { min: 52, max: 72 },
        unitPriceUsd: { min: 105, max: 145 },
        monthlyRevenueUsd: { min: 1050000, max: 1450000 },
        monthlyGrossProfitUsd: { min: 530000, max: 730000 },
      },
    ],
    market: {
      trBuyers: [
        'ASELSAN (UKSS, radar, elektro-optik ASELFLIR)',
        'ILITRON',
        'RMA Robotik',
        'Duran Mekatronik',
        'Altınay Savunma',
        'Samsun Yurt Savunma (UNIROBOTICS)',
        'TUSAŞ',
        'ROKETSAN',
        'Makine/CNC döner tabla üreticileri',
      ],
      globalTargets: [
        'Avrupa ve ABD robotik/otomasyon üreticileri',
        'Çin dışı hassas rulman arayan savunma ve havacılık alt yüklenicileri',
        'Medikal görüntüleme (CT/MRI döner gantry) cihaz üreticileri',
      ],
      competitorsAndDifferentiation:
        "Türkiye'de ORS gibi büyük rulman üreticileri ağırlıklı olarak otomotiv ve standart bilyalı rulmanlara odaklanır; robotik ve savunmanın ihtiyaç duyduğu ince kesitli ve çapraz makaralı (CRB/RB/RU/RE serileri) niş segmentte yerli üretim boşluğu çok büyüktür. İlk aşamada hassas silindirik makaraları (roller) uzman Avrupalı/Japon tedarikçiden alıp bilezik işleme, taşlama, süperfinishing ve ön yüklemeli montajı içeride yapmak yatırım riskini ve süresini ciddi ölçüde azaltır.",
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'AS9100 (havacılık/savunma için)',
        'DIN 620 / ISO 492 P5–P4–P2 hassasiyet sınıfı metroloji belgeleri',
        'Malzeme ultrasonik temizlik raporları',
      ],
      keyRisks: [
        'Ultra hassas taşlama tezgâhlarının yüksek maliyeti ve teslim süresi (8–14 ay)',
        'Mikron seviyesinde termal genleşme kontrolü',
        'Rulman çeliği metalurjik temizlik standardı',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–6',
          title: 'Kod Seçimi ve Tezgâh Siparişi',
          details:
            'En yüksek talep gören 10–15 çapraz makaralı ve ince kesitli kodun (RB/RU/CRBF serisi) seçimi, taşlama tezgâhları ve metroloji laboratuvarı siparişi.',
        },
        {
          phase: 'Ay 7–14',
          title: 'Taşlama Holü ve Prototip',
          details:
            'İklimlendirilmiş hassas taşlama holünün kurulumu, ısıl işlem süreç doğrulaması ve ilk P4 sınıfı prototiplerin üretimi.',
        },
        {
          phase: 'Ay 15–20',
          title: 'Ömür Testi ve Saha Kalifikasyonu',
          details:
            'Hızlandırılmış ömür/yorulma (L10) testleri ve yerli savunma/robotik firmalarının platformlarında saha kalifikasyonu.',
        },
        {
          phase: 'Ay 21–24',
          title: 'Onaylı Tedarik ve Seri Üretim',
          details: 'Ana yüklenici onaylı tedarikçi listesine giriş ve seri üretim.',
        },
      ],
    },
  },
  {
    id: '15',
    slug: 'emi-emc-conta-titresim-izolatoru',
    name: 'EMI/EMC Contaları, Titreşim İzolatörleri ve Askeri IP68 Keçeler',
    shortSummary:
      'Askeri ve endüstriyel elektronik muhafazalar için EMI/EMC korumalı iletken elastomer contalar, IP68 keçeler ve tel halatlı/elastomer titreşim izolatörleridir. Küçük ve hafif yapısına karşın birim katma değeri yüksek periyodik yenileme ürünüdür.',
    imagePath: '/images/products/15-emi-emc-conta-titresim-izolatoru.jpeg',
    galleryImages: [
      {
        src: '/images/products/15-emi-emc-conta-titresim-izolatoru.jpeg',
        caption: 'Teknik Genel Bakış ve Kesit Levhası',
        viewType: 'genel',
      },
      {
        src: '/images/products/15-emi-emc-conta-titresim-izolatoru-v2.png',
        caption: 'Yakın Çekim Detay Görünümü (Üst Panel)',
        viewType: 'detay',
      },
      {
        src: '/images/products/15-emi-emc-conta-titresim-izolatoru-v3.png',
        caption: 'Alternatif Açı ve Profil Detayı (Alt Panel)',
        viewType: 'detay',
      },
    ],
    category: 'yedek-parca-asinma',
    categoryLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    revenueModel: 'periyodik-yenileme',
    revenueModelLabel: 'Platform + Bakım Yenileme Sarfı',
    investmentScale: 'dusuk-orta',
    investmentScaleLabel: 'Düşük-Orta Sermaye',
    scenarioBasisNote: 'İletken EMI Conta, IP68 Keçe ve Tel Halat Titreşim İzolatörü Karma Ortalama',
    kpis: {
      capexUsd: { min: 400000, max: 1000000 },
      workingCapital6MoUsd: { min: 150000, max: 350000 },
      grossMarginPct: { min: 38, max: 52 },
      monthlyCapacity: { min: 15000, max: 150000, unitLabel: 'adet' },
      paybackMonths: { min: 14, max: 22 },
    },
    technicalRole:
      'Radar, haberleşme, aviyonik, zırhlı araç ve İHA elektronik muhafazalarının elektromanyetik girişimden (EMI/EMC) korunmasını ve IP68 su/toz sızdırmazlığını sağlayan iletken elastomer (gümüş-alüminyum / nikel-grafit katkılı silikon veya florosilikon) contalar, metal örgü contalar ile hassas optik/elektronik birimleri şok ve titreşimden koruyan paslanmaz çelik tel halatlı (wire rope) ve elastomer titreşim izolatörleridir.',
    whyThisProduct:
      'Askeri elektronik kutusu bakım için her açıldığında veya belirli servis aralıklarında EMI contaları ve IP68 keçeler yenilenir; zırhlı araçlar, deniz platformları ve fabrika robotlarındaki titreşim takozları ise sıcaklık, yağ ve yorulma nedeniyle periyodik değişir. Fiziksel olarak çok küçük, hafif ve ihracatı kolay olan bu kalemlerde birim gram başına katma değer olağanüstü yüksektir (Parker Chomerics, Laird, Hutchinson gibi yabancı devler çok yüksek kâr marjlarıyla satmaktadır).',
    production: {
      coreMachines: [
        'İletken elastomer karışım mikseri (two-roll mill)',
        'Vakumlu kompresyon ve transfer kauçuk kalıplama presleri (50–200 ton)',
        'Hassas silikon profil ekstrüzyon hattı',
        'CNC lazer/su jeti/bıçaklı conta kesim makinesi (form-in-place dispensing robotu opsiyonel)',
        'Paslanmaz tel halat sarım ve alüminyum bara sıkma presleri (wire rope izolatörler için)',
        'Kürleme ve post-curing fırınları',
        'Hacimsel özdirenç (ohm-cm) ölçer',
        'Çekme-basma-kalıcı deformasyon test cihazları',
        'Temel titreşim sarsıcı (shaker) test düzeneği',
      ],
      minFacilityAreaM2: { min: 400, max: 800 },
      facilityNotes: 'Temiz polimer hazırlama + pres/ekstrüzyon + kesim ve test alanı.',
      initialTeam: [
        '2 Polimer/Kimya Mühendisi',
        '1 Mekanik/Titreşim Analiz Mühendisi',
        '1 Kalite Mühendisi',
        '6–12 pres ve kesim operatörü',
      ],
      workflowSteps: [
        'Silikon/florosilikon hamurunun iletken metal tozlarıyla (Ag/Al, Ni/C) homojen harmanlanması',
        'Vakumlu kalıp presleme veya ekstrüzyon profil çekimi',
        'Sıcak kürleme',
        'Hassas CNC kesim veya tel halat izolatör mekanik montajı',
        'Elektriksel iletkenlik, Shore A sertlik, çekme ve sızdırmazlık kalite testi',
        'Lot numaralı antistatik paketleme',
      ],
    },
    scenarios: [
      {
        tierName: 'Atölye Başlangıç',
        monthlyUnits: 15000,
        unitLabel: 'adet',
        unitCostUsd: { min: 3.5, max: 5 },
        unitPriceUsd: { min: 6.5, max: 9.5 },
        monthlyRevenueUsd: { min: 97500, max: 142500 },
        monthlyGrossProfitUsd: { min: 45000, max: 67500 },
      },
      {
        tierName: 'Orta Ölçek Seri',
        monthlyUnits: 50000,
        unitLabel: 'adet',
        unitCostUsd: { min: 2.9, max: 4.2 },
        unitPriceUsd: { min: 5.8, max: 8.5 },
        monthlyRevenueUsd: { min: 290000, max: 425000 },
        monthlyGrossProfitUsd: { min: 145000, max: 215000 },
      },
      {
        tierName: 'Tam Kapasite İhracat',
        monthlyUnits: 150000,
        unitLabel: 'adet',
        unitCostUsd: { min: 2.4, max: 3.5 },
        unitPriceUsd: { min: 5, max: 7.2 },
        monthlyRevenueUsd: { min: 750000, max: 1080000 },
        monthlyGrossProfitUsd: { min: 390000, max: 555000 },
      },
    ],
    market: {
      trBuyers: [
        'ASELSAN',
        'TUSAŞ',
        'Baykar',
        'ROKETSAN',
        'HAVELSAN',
        'FNSS',
        'Otokar',
        'BMC',
        'Nurol Makina',
        'Karel',
        'Meteksan Savunma',
        'Tüm savunma elektronik muhafaza ve CNC kutu üreticileri',
      ],
      globalTargets: [
        'Avrupa savunma, havacılık, telekomünikasyon, demiryolu ve tıbbi cihaz üreticileri (Parker Chomerics, Laird, Stockwell Elastomerics ve Enidine/ITT ürünlerine daha kısa terminli ve uygun fiyatlı muadil arayan tedarikçiler)',
      ],
      competitorsAndDifferentiation:
        "Türkiye'de standart lastik/O-ring üreticisi çoktur; ancak MIL-DTL-83528 uyumlu gerçek iletken EMI/EMC silikon-florosilikon hamurunu yerli formüle edip test raporuyla satabilen üretici sayısı yok denecek kadar azdır. Ana yüklenicilerin çoğunluğu bu ürünleri yüksek bedeller ve 12–20 haftalık teslim süreleriyle yurt dışından ithal etmektedir.",
    },
    compliance: {
      certifications: [
        'ISO 9001',
        'AS9100',
        'MIL-DTL-83528 (İletken Elastomer EMI Conta standardı)',
        'MIL-STD-810 (tuz sisi, yakıt/kimyasal direnç, titreşim, şok)',
        'MIL-STD-461 ekranlama etkinliği (dB) doğrulama testleri',
      ],
      keyRisks: [
        'Gümüş kaplı alüminyum / nikel kaplı grafit iletken tozlarının ithalat maliyeti',
        'Formülasyonda iletkenlik ile mekanik yırtılma dayanımı arasındaki dengenin tutturulması',
      ],
      roadmapSteps: [
        {
          phase: 'Ay 1–3',
          title: 'Formülasyon ve Hat Kurulumu',
          details:
            "Polimer formülasyon Ar-Ge'si, iletken toz tedarikçilerinin belirlenmesi, vakumlu pres, ekstrüder ve CNC kesim kurulumu.",
        },
        {
          phase: 'Ay 4–6',
          title: 'Standart Conta ve İzolatör Üretimi',
          details:
            'MIL-DTL-83528 Tip A/B/C/L muadili standart levha/O-ring/profil contaların ve 5–6 standart tel halat izolatör modelinin üretimi.',
        },
        {
          phase: 'Ay 7–9',
          title: 'EMC ve Titreşim Sertifikasyonu',
          details:
            'Akredite EMC laboratuvarında (ör. TÜBİTAK BİLGEM / üniversite) ekranlama (dB) ve titreşim sönümleme sertifika testlerinin alınması.',
        },
        {
          phase: 'Ay 10–12',
          title: 'Tedarikçi Portalları ve Siparişler',
          details:
            'ASELSAN/TUSAŞ/Baykar tedarikçi portalları ve CNC muhafaza alt yüklenicileri üzerinden seri siparişlere geçiş.',
        },
      ],
    },
  },
];
