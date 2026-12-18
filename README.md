# Osmanli — Padişahlar

Osmanlı padişahlarını baştan sona incelemek için tek sayfalık, derlemesiz statik site.

- **Solda zaman çizelgesi** (1299 → 1922, üstten alta): her çubuk bir saltanat, boyu süresiyle orantılı;
  renk dönemi gösterir, taralı bölüm Fetret Devri'dir. Çubuğa tıklayınca o padişaha gider.
- **Ortada liste:** sıra, saltanat yılları ve süresi (iki kez tahta çıkanlarda yıllar alt alta), hangi yaşları arasında
  hüküm sürdüğü, ölüm yaşı, ölüm/indirilme rozetleri. Altta tek çubuk: tamamı ömrü (doğum → ölüm), boyalı
  parça(lar) tahtta geçen yıllar, ömür içindeki gerçek yerinde.
- **Son halife Abdülmecid Efendi (1922–1924):** padişah değil — listenin sonunda, "Saltanatın kaldırılması" ayracından
  sonra; numarası yok (hilal işareti), kesik çerçeveli kart, `#halife` bağlantısı. Üst sayılara, rekorlara ve süre/yaş
  sıralamalarına katılmaz (veride `halife: true`, iç anahtar `no: 37`).
  Karta tıklayınca **zevceleri, çocukları ve kardeşleri** açılır; padişah olan çocuk/kardeşe tıklanınca ona geçilir.
- **Sağda bilgi kutusu:** künye (doğum, ölüm, saltanat, tahttaki yaşları, anne/baba, türbe), tahta nasıl çıktı,
  nasıl öldü, başarıları, hüsranları. Telefonda/tablette alttan açılan sayfa olur.
- Arama (padişah, eş, çocuk, savaş adı ya da yıl — `1453`), dönem süzgeci, sıralama (en uzun/kısa saltanat,
  en genç/yaşlı ölüm, en genç tahta çıkış), klavye ile ↑/↓, `#p10` gibi doğrudan bağlantı.

## Çalıştırma

| | |
|---|---|
| Yerel | `python3 -m http.server 3061 --bind 127.0.0.1 --directory site` → http://127.0.0.1:3061 (ya da `.claude/launch.json` → `padisahlar`) |
| Port | `3061` (sabit; yerel port kaydına işli) |
| Canlı | https://osmanli-padisahlari.vercel.app — Vercel projesi `osmanli-padisahlari`, **Git'e bağlı değil**: `site/` klasöründen `vercel deploy --prod` |
| Depo | https://github.com/niedy707/osmanli-padisahlari — **public** (18.12.2026). Commit e-postası GitHub `noreply` adresi (depo yerel ayarı). Push yayın tetiklemez |

## Dosyalar

| Dosya | Ne |
|---|---|
| `site/index.html` | İskelet + logo (sol üstte, altında "Padişahlar") |
| `site/styles.css` | Görünüm — Inter yazı tipi, açık arduvaz zemin (`#e2e8f0`), lacivert vurgu |
| `site/app.js` | Arayüz: çizelge, liste, bilgi kutusu, arama/süzgeç/sıralama |
| `site/data.js` | **Veri** — 36 padişah + son halife (`window.PADISAHLAR`) + dönemler + Fetret |
| `site/portreler.js` | Portre künyeleri: ressam/tarih, lisans, Commons sayfası, kartta yüzü ortalayan `kirp` değerleri |
| `site/portre/NN.webp` | 37 portre — 300 px genişlik, WebP, üst veri yok (toplam ~1 MB) |
| `site/icon.svg` | Logo/favicon: lacivert kare üstünde altın hilal ve yıldız |

### Veri biçimi (`site/data.js`)

- Tarih: `"YYYY-AA-GG"`, `"YYYY-AA"` ya da `"YYYY"`; başında `~` varsa yaklaşık. Süre ve yaşlar bu tarihlerden
  **hesaplanır** (elle yazılmaz); yalnız yıl bilinen tarihten çıkan sonuç `~` ile gösterilir.
- `saltanat: [[başlangıç, bitiş], …]` — II. Murad, II. Mehmed ve I. Mustafa iki dilimlidir.
- Aile listeleri **seçkidir**, tam liste değil. `{ ad, not?, p? }` — `p` padişahsa sıra numarası.
- `sonu` (olum · indirildi · esir · kaldirildi) ve `olumTuru` (dogal · savas · esaret · oldurulme · supheli) rozetleri belirler.

### Veri denetimi (18.12.2026)

Veri yazıldıktan sonra üç alt ajan her padişahı Türkçe ve İngilizce Vikipedi sayfalarına karşı alan alan denetledi;
bulunan ~25 hata düzeltildi (tahta çıkış günleri, Hafize/Hafsa Sultan karışıklığı, eksik eş/çocuk listeleri,
Revan'ın kalıcı alınmadığı, III. Murad ve II. Abdülhamid'in ölüm nedeni vb.). Kaynakların **kendi aralarında
çeliştiği** noktalar düzeltilmedi, metinde "tartışmalı" diye bırakıldı: Osman Gazi'nin ölüm yılı (1324/1326),
Orhan'ın tahta çıkışı, Ankara Savaşı günü (20/28 Temmuz 1402), I. Mustafa'nın doğumu, 1730 cülus günü gibi.
1582 öncesi tarihler Jülyen takvimine göredir (Vikipedi ile aynı) — bkz. `COZUMLER.md`.

## Görseller (18.12.2026)

Bütün portreler **Wikimedia Commons**'tan, **kamu malı** (iki tanesi CC0). Her görselin ressamı, tarihi ve Commons
sayfası bilgi kutusunda portrenin altında yazar (`site/portreler.js`). Seçim ilkeleri:

- Lisansı şüpheli olanlar alınmadı: Vikipedi'nin İbrahim ve II. Ahmed sayfalarındaki görseller Pinterest kaynaklı
  modern dijital çizimlerdi (CC BY-SA diye yüklenmiş); I. Mustafa, II. Osman, III. Osman ve IV. Mustafa'nınki CC BY-SA idi.
  Yerlerine 1579 tarihli Şemâilnâme minyatürleri, John Young'ın 1815 gravürleri, Kapıdağlı ve Metropolitan Müzesi'nin
  kamu malı görselleri kondu. IV. Mehmed ve I. Mahmud'un tam boy resimlerinde yüz çok küçük kaldığı için onlar da
  John Young gravürüyle değiştirildi.
- İşleme: Commons'un 400 px küçük boyu indirildi → `cwebp -q 72 -resize 300 0 -metadata none` → `exiftool` ile
  EXIF/GPS denetimi (boş). Kartta yuvarlak kırpmada yüz ortalansın diye yüz konumları macOS Vision ile bulundu;
  algılanmayan altı minyatürde (8, 12, 14, 15, 20, 22) elle işaretlendi.

## Halka açık uç — maliyet ve istek seli

1. **CDN'de önbelleklenebilir mi?** Evet. Site tamamen statik (HTML/CSS/JS/SVG); Vercel işlev (function) yok.
2. **Bir istek kaç ücretli iş yapıyor?** Sıfır. Redis, dış API, mail, blob yok. Yazı tipi Google Fonts'tan gelir.
3. **Üst sınır ne?** İşlev olmadığı için istek başına hesaplama yok; yalnız CDN trafiği. Hesap düzeyinde
   harcama tavanı ve otomatik duraklatma açık. Form, yükleme, sorgu parametresi kabul eden uç yok.

## Ön tarama (18.12.2026)

GitHub'da `ottoman sultans`, `osmanlı padişahları`, `ottoman family tree`, `ottoman sultans json` aramaları;
adaylar açılıp README ve dosya yapısına bakıldı.

| Depo | Ne | Durum | Lisans | Bize yarar mı |
|---|---|---|---|---|
| `Tunacodin/kpss-tarih` | KPSS için 36 padişahlı etkileşimli zaman çizelgesi (statik JS) | Son push 08.2026, ★0 | **Yok** | Hayır — sınav odaklı konu anlatımı; eş/çocuk/kardeş verisi yok, lisans yok |
| `thisnaeem/ottoman` | Next.js padişah tarih sitesi (`data/sultans.ts`) | Son push 10.2024, ★2 | **Yok** | Hayır — İngilizce, aile verisi yok, lisans yok |
| `tolgafx/padisah-quiz-pwa` | Padişah bilgi yarışması (PWA) | Son push 06.2025, ★0 | **Yok** | Hayır — oyun, veri seti değil |
| `kkaan23/osmanli-padisahlari-sitem` | Okul ödevi: padişah portreleri + HTML | Son push 10.2026, ★0 | **Yok** | Hayır — telifi belirsiz görseller, yapılandırılmış veri yok |
| `omermaydan4-ship-it/osmanli-padisahlari` | "Tarih sitesi" | Boş depo | — | Hayır |

Aile ağacı ya da yapılandırılmış padişah veri seti (JSON) sunan bir depo bulunmadı.
**Karar:** sıfırdan yazıldı; hiçbir depodan kod ya da veri alınmadı (adayların hiçbirinin lisansı yok).

## Kurallar

- Dil Türkçe. Yeni padişah verisi eklenirken tarih ve iddia **kaynaktan** okunur; tahmin `~` ya da "tartışmalı" ile yazılır.
- `TODO.md` · `COZUMLER.md` bu projenin iki zorunlu dosyasıdır.
