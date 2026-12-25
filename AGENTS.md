---
description: Savunma Sanayii ve Robotik Üretim Fizibilite Portalı — Proje tanım, kapsam raporu ve ajan çalışma kuralları.
---

# PROJE TANIM VE KAPSAM RAPORU: SAVUNMA SANAYİİ VE ROBOTİK ÜRETİM FİZİBİLİTE PORTALI

> **Ajan Notu:** Bu dosya çalışma alanı kural dosyasıdır (`AGENTS.md`) ve bu projedeki tüm oturumlarda otomatik olarak yüklenir. Tüm geliştirme adımlarında bu belgedeki kapsama, aşama sırasına ve kurallara uyulması zorunludur.
> **Mevcut Aşama:** Faz 3, 4 ve 5 Tamamlandı — Portal **20 aktif ürün** (`01..20` arasından 17 ana ürün + `EK-01..EK-03` saf mekanik alternatifler; 60 senaryo) ile çalışmaktadır. `EK-04` (devamı), `EK-05` ve `EK-06` için eksik kaynak JSON beklenmektedir (`docs/raw/` ham arşivi korunmuştur).

## 1. Projenin Amacı ve Hedef Kitle

Bu proje, Türkiye'de savunma sanayii, taktik insansız sistemler ve endüstriyel robotik alanlarında sıfırdan bir üretim ve sanayi şirketi kurmayı hedefleyen yatırımcıya yönelik, veriye dayalı ve interaktif bir **Yatırım Fizibilite ve Ürün Seçim Portalı** oluşturmak amacıyla geliştirilmektedir.

- **Hedef Kitle:** Sanayi yatırımı yapacak karar verici / yatırımcı.
- **Temel Problem:** Komple bir robot, İHA veya ağır savunma platformu üretmek uzun Ar-Ge süreleri, çok yüksek sermaye ve yüksek teknik risk gerektirir. Yatırımcının asıl ihtiyacı; üretim maliyeti daha yönetilebilir, küresel veya yerel arz açığı bulunan, sürekli satış döngüsü yaratan ve yüksek kâr marjına sahip kritik alt bileşenleri ve sarf ürünlerini tek bir platformda kıyaslayabilmektir.
- **Çözüm:** Statik metin veya PDF raporları yerine; her bir ürünün görseli, teknik açıklaması, makine parkuru, seri üretim maliyet/adet senaryoları, kâr marjı, Türkiye/global hedef müşteri haritası ve kurulum yol haritasını standart bir formatta sunan modern bir web uygulaması.

## 2. İş Modeli ve Ürün Seçim Stratejisi

Portalda yaklaşık 500 kalemlik genel sanayi envanteri yerine, sürekli nakit akışı ve tekrarlayan sipariş üretme potansiyeli en yüksek **25 stratejik ürün/bileşen** yer alacaktır. Ürün havuzu üç temel gelir mekanizmasına dayanır:

| Gelir Mekanizması | İş Mantığı | Örnek Ürün Grupları |
| :--- | :--- | :--- |
| **1. Tek Kullanımlık Sarf Ürünleri (ARCA Savunma Modeli)** | Kullanıldığı anda tükenen, küresel stok açığı nedeniyle alıcının sürekli yeniden sipariş vermek zorunda olduğu yüksek hacimli ürünler. | 155mm/120mm boş mühimmat gövdeleri, küçük/orta kalibre kovan-çekirdek, mühimmat tapaları, fiber optik dron makaraları, Çin dışı (NDAA uyumlu) FPV/İHA BLDC motorları ve ESC'ler. |
| **2. Aşınan ve Ömürlü Yedek Parçalar** | Platform satıldıktan sonra bile mekanik aşınma, şarj döngüsü veya raf ömrü nedeniyle periyodik olarak yenilenen parçalar. | Taktik/endüstriyel batarya paketleri (+BMS), karbon fiber İHA pervaneleri, robot tutucu pedleri, hassas rulmanlar, EMI/EMC contaları, balistik plakalar. |
| **3. Çoklu Adet Çarpanlı Bant Tedariki** | Tek bir araç, radar veya robotta 6 ile 100+ adet arasında kullanılan, ana yüklenici onayından sonra yıllık çerçeve sözleşmelerle satılan standart bileşenler. | MIL-STD-38999 dairesel konnektörler, savunma/havacılık kablo demetleri, entegre robotik eklem aktüatörleri, servo motor sürücüleri, mutlak enkoderler, 6 eksen kuvvet-tork sensörleri. |

## 3. Kullanıcı Deneyimi ve Temel Ekranlar

Uygulama iki ana ekran ve yardımcı karşılaştırma modüllerinden oluşacaktır:

### A. Ana Sayfa — Yatırımcı Kontrol Paneli ve Ürün Kataloğu

- **Üst Özet Şeridi:** Toplam ürün sayısı, yatırım ölçeği dağılımı ve gelir modeli kırılımları.
- **Akıllı Filtreleme ve Sıralama:** Yatırımcının sermaye bütçesine (Düşük / Orta / Büyük), gelir modeline (Tek Kullanımlık Sarf / Yedek Parça / Bant Tedariki), kategoriye veya ilk ciro hızına göre ürünleri anında daraltabilmesi.
- **Ürün Kartları (Grid Yapısı):** Her kartta ürünün stüdyo katalog görseli, ürün adı, kısa açıklaması, gelir modeli etiketi, tahmini başlangıç yatırımı bandı ve hedef brüt kâr marjı görünür.
- **Karşılaştırma Modu (Opsiyonel/İkinci Faz):** Yatırımcının seçtiği 2–4 ürünü sermaye, kâr marjı, geri dönüş süresi ve risk açısından yan yana tabloda inceleyebilmesi.

### B. Ürün Detay Sayfası — Yatırım Fizibilite Dosyası

Yatırımcı ana sayfadaki herhangi bir ürün kartına tıkladığında, o ürüne ait **6 standart bloktan** oluşan kapsamlı fizibilite ekranı açılır:

1. **Üst Özet (Hero & KPI Kartları):** Yüksek kaliteli ürün görseli, kategori ve gelir modeli rozetleri ile 4 ana finansal gösterge (Tahmini CAPEX, Hedef Brüt Kâr Marjı, Aylık Seri Üretim Kapasitesi, Tahmini Geri Dönüş Süresi).
2. **Ürün Tanımı ve Pazar Gerekçesi ("Neden Bu Ürün?"):** Parçanın teknik görevi, hangi platformlarda kullanıldığı (İHA, zırhlı araç, robot kol, mühimmat vb.) ve piyasadaki tedarik darboğazı / arz açığı analizi.
3. **Üretim Profili ve Makine Parkuru:** Gerekli temel makineler (CNC, dövme/transfer presi, otomatik sarım makinesi, SMD hattı, test düzeneği vb.), minimum tesis alanı ($m^2$), gerekli mühendislik/operatör ekibi ve üretim akış adımları.
4. **Seri Üretim Maliyet, Adet ve Kârlılık Senaryosu:**
   - **CAPEX (Sabit Yatırım):** Makine, kalıp, test altyapısı ve tesis kurulum bandı.
   - **İşletme Sermayesi:** İlk dönem hammadde, işçilik ve operasyonel nakit ihtiyacı.
   - **Ölçek Bazlı Üretim Tablosu:** Düşük, orta ve yüksek seri üretim adetlerinde tahmini birim maliyet, birim satış fiyatı bandı, aylık ciro ve brüt kâr projeksiyonu.
5. **Hedef Müşteriler ve Rekabet Haritası (TR + Global):**
   - **Türkiye Potansiyel Alıcıları:** Ana yükleniciler (ASELSAN, BAYKAR, TUSAŞ, ROKETSAN, MKE, BMC, Otokar, FNSS, STM, ARCA vb.) ve yerli robotik/otomasyon firmaları.
   - **Global Pazar ve Firmalar:** İhracat yapılabilecek hedef ülkeler, NATO/AB/ABD (NDAA uyumlu) tedarik fırsatları.
   - **Rakipler ve Farklılaşma:** Yerli üreticiler ile yabancı rakiplerin ayrımı ve pazara giriş avantajları.
6. **Sertifikasyon, Riskler ve Kurulum Yol Haritası:**
   - Gerekli yasal izin ve kalite standartları (MSB Üretim İzni, Tesis Güvenlik Belgesi, AS9100, AQAP, ISO 9001, MIL-STD testleri vb.).
   - Hammadde veya teknoloji tedarik riskleri.
   - Aşama aşama fabrika/atölye kurulumundan ilk seri sevkiyata kadar zaman çizelgesi (Yol Haritası).

## 4. Veri Yönetimi ve Görsel Stratejisi

- **Tek Doğruluk Kaynağı (Single Source of Truth):** 25 ürünün tüm içerikleri, finansal aralıkları, müşteri listeleri ve yol haritaları merkezi bir veri yapısında (JSON / TypeScript data modülü) tutulacaktır. Yeni ürün eklemek veya rakamları revize etmek yalnızca veri dosyasını güncelleyerek mümkün olmalıdır.
- **Ön Fizibilite Şeffaflığı:** Makine proforma teklifleri alınmadan oluşturulan maliyet ve marj rakamları tek kesin değer yerine gerçekçi aralıklar (min–max bandı) ve `"Ön Fizibilite Tahmini"` göstergesiyle sunulacaktır.
- **Harici Görsel Entegrasyonu:** Ürün katalog görselleri proje dışından üretilip sabit dosya adlandırma standardıyla (slug tabanlı, ör. `/images/products/01-155mm-bos-govde.png`) ilgili statik klasöre yerleştirilecektir. Arayüz, görsel dosyası henüz klasörde bulunmadığında tasarımı bozmayan kurumsal bir yer tutucu (placeholder) göstermeli; dosya klasöre eklendiğinde ek kod değişikliği olmadan görseli otomatik yüklemelidir.
- **Tasarım Dili:** Ciddi, güven veren, yatırımcı odaklı, kurumsal endüstriyel/savunma estetiği; yüksek okunabilirlik, temiz tipografi, net veri tabloları ve tam mobil/masaüstü uyumluluk.

## 5. Geliştirme Süreci ve Ajan Çalışma Kuralları

Bu proje kontrollü ve aşamalı bir iş akışıyla ilerleyecektir. Geliştirme ajanı aşağıdaki sıraya ve kurallara sadık kalmalıdır:

- **Faz 1 — Proje Bağlamı (Mevcut Aşama):** Bu raporun kapsamını, hedefini ve veri gereksinimlerini anla. Henüz uygulama kodu yazma, klasör oluşturma veya rastgele ürün verisi üretme.
- **Faz 2 — Ürün Envanteri ve Veri Girişi:** Kullanıcı tarafından 25 ürünün detaylı fizibilite verileri, açıklamaları ve finansal parametreleri paylaşılacak.
- **Faz 3 — Klasör Yapısı:** Paylaşılan ürün verilerine ve görsel adlandırma standardına uygun proje dizin yapısı oluşturulacak.
- **Faz 4 — Teknik Mimari ve Veri Şeması:** Kullanılacak teknoloji yığını, rota yapısı, filtreleme mantığı ve TypeScript/JSON veri kontratı netleştirilecek.
- **Faz 5 — Arayüz Tasarımı ve Geliştirme:** Onaylanan mimari üzerinden ana sayfa, ürün detay şablonları, yol haritası bileşenleri ve görsel fallback mekanizması kodlanacak.

> **Kritik Kural:** Ajan hiçbir aşamada eksik gördüğü ürün verilerini, firma isimlerini veya maliyet rakamlarını kendi başına uydurmamalı; tüm içerik ve rakamlar kullanıcı tarafından sağlanan veri setine dayanmalıdır.
