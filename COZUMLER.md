# COZUMLER — Osmanli

## 18.12.2026 — Padişah tarihleri kaynaklar arasında günlerce, hatta yıllarca kayıyor

**Belirti:** Aynı olay için Türkçe ve İngilizce Vikipedi farklı gün veriyor (Ankara Savaşı 20 / 28 Temmuz 1402,
Kanuni'nin ölümü 6 / 7 Eylül 1566, III. Mehmed'in cülusu 16 / 27 Ocak 1595); bir padişahın saltanat bitişi
ile halefinin başlangıcı birbirini tutmuyor.

**Kök neden:** Üç ayrı karışıklık üst üste biniyor: (1) 1582 öncesi tarihler Jülyen takvimindedir, bazı Türkçe
kaynaklar yanına Gregoryen karşılığı yazar (Kosova: 15 Haziran Jülyen = 28 Haziran Gregoryen); (2) "saltanat
başlangıcı" bazen **selefin ölüm günü**, bazen yeni padişahın başkente varıp **cülus** ettiği gündür
(II. Selim → III. Murad: 15 Aralık ölüm, 27 Aralık cülus); (3) Hicrî tarihten çevirirken bir gün kayar.

**Çözüm:** `site/data.js`'de 1582 öncesi Jülyen tarih (Vikipedi ile aynı) ve **cülus günü** esas alındı.
Kaynaklar çelişiyorsa tarih düzeltilmedi, metne "tartışmalı" yazıldı. Süre/yaş elle yazılmaz, `app.js`
tarihlerden hesaplar; yalnız yıl bilinen tarihlerde sonuç `~` ile gösterilir.

**Neden bariz olan işe yaramadı:** "Tek kaynağa güven" denendi — TR ve EN Vikipedi'nin bilgi kutusu ile kendi
metni bile birbirini tutmuyor (III. Osman doğumu 2/3 Ocak, I. Mahmud cülusu 30 Eylül/1 Ekim). Hafızadan
yazılan ilk veride de ~25 hata çıktı (tahta çıkış günleri, Hafsa/Hafize Sultan karışıklığı). Veri eklerken
her padişah sayfası **açılıp okunmalı**.

## 18.12.2026 — Yalnız yılı bilinen saltanat 27 yıl yerine 26 yıl görünüyordu

**Belirti:** Osman Gazi 1299–1326 için kartta "~26 yıl".
**Kök neden:** Gün sayısı / 365,2425 aşağı yuvarlanıyordu; 27 takvim yılı 9861 gün = 26,998 yıl.
**Çözüm:** `site/app.js` → `sureMetin`: yaklaşık sürelerde `Math.round`, kesin sürelerde 1 günlük tolerans
(`Math.floor((g + 1) / 365.2425)`).
**Neden bariz olan işe yaramadı:** Her yerde `Math.round` kesin sürelerde "45 yıl 11 ay"ı (Kanuni) "46 yıl"a
çevirip ay hanesini bozuyordu.

## 18.12.2026 — Vikipedi'nin sayfa görseli "serbest lisanslı" görünse de güvenilir değil

**Belirti:** Vikipedi'nin İbrahim ve II. Ahmed sayfalarının ana görseli Commons'ta "CC BY-SA 4.0" etiketliydi;
kaynak alanında `pinterest.com` yazıyordu.
**Kök neden:** Bunlar "Sahand Ace" imzalı **modern dijital çizimler**; yükleyen kişi telifi kendisine ait olmayan
görseli serbest lisansla yüklemiş. Etiket lisansı kanıtlamaz.
**Çözüm:** Her görselin Commons `extmetadata` alanı (LicenseShortName, Artist, DateTimeOriginal) okundu; kaynağı
Pinterest olan, sanatçısı/tarihi belirsiz ya da CC BY-SA olanlar elendi, yerine tarihi belli kamu malı eserler
(1579 Şemâilnâme, 1815 John Young gravürleri, müze koleksiyonları) kondu. Liste ve künyeler `site/portreler.js`'te.
**Neden bariz olan işe yaramadı:** "Vikipedi'deki görseli al" en kısa yoldu; ama sayfa görseli editörlerin seçimidir,
lisans denetimi değildir. Commons araması (`list=search`) o gün "too busy" döndü; kategori listesi
(`list=categorymembers`) ve dosya adı tahmini (`<Ad> by John Young.jpg`) ile ilerlendi.

## 18.12.2026 — Yuvarlak portrede yüzü ortalamak: macOS Vision

**Belirti:** Tam boy minyatürlerde `object-fit: cover` yuvarlağa gövdeyi koyuyordu; yüz küçük ve kenardaydı.
**Çözüm:** Swift ile `VNDetectFaceRectanglesRequest` (betik oturum karalamasındaydı; mantığı: `boundingBox` →
üstten ölçülü merkez + genişlik). Görsel, yüz yuvarlağın %40'ı olacak kadar büyütülüp (en çok 3×) yüz merkeze
gelecek şekilde konumlandı → `kirp: [genişlik %, sol %, üst %]`. 37 görselin 31'inde yüz bulundu; altı minyatürde
elle işaretlendi. Yüzü çok küçük olan iki tam boy resim (IV. Mehmed, I. Mahmud) 3× sınırında bile okunmadığı için
görsel değiştirildi.
