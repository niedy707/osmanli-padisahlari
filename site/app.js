/* Padişahlar — arayüz. Derleme yok; düz JS. Veri: data.js */
(() => {
  "use strict";

  const P = window.PADISAHLAR;
  const D = window.DONEMLER;
  const F = window.FETRET;
  const POR = window.PORTRELER || {};
  const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const BAS = 1299, SON = 1924, ARALIK = SON - BAS; // 1922–1924: son halife (padişah değil)
  const GUN_YIL = 365.2425;
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => Array.from(k.querySelectorAll(s));
  const sayi = (n, k = 1) => n.toLocaleString("tr-TR", { maximumFractionDigits: k });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");

  /* ── Tarih yardımcıları ─────────────────── */
  function tarih(s) {
    const yak = s.startsWith("~");
    const [y, m, d] = s.replace("~", "").split("-").map(Number);
    return { y, m: m || null, d: d || null, yak };
  }
  const gun = (t) => Date.UTC(t.y, (t.m || 1) - 1, t.d || 1) / 86400000;
  const ondalik = (t) => t.y + ((t.m || 1) - 1) / 12 + ((t.d || 1) - 1) / 365;
  const kaba = (t) => t.yak || !t.m; // yalnız yıl ya da "~" → yaklaşık

  function tarihMetin(t) {
    const on = t.yak ? "~" : "";
    if (!t.m) return on + t.y;
    return on + (t.d ? t.d + " " : "") + AY[t.m - 1] + " " + t.y;
  }
  function sureMetin(g, yak, uzun) {
    if (g < 365) {
      if (g < 120) return g + " gün";
      return Math.round(g / 30.44) + " ay";
    }
    if (yak) return "~" + Math.round(g / GUN_YIL) + " yıl";
    const yil = Math.floor((g + 1) / GUN_YIL);
    const ay = Math.floor((g + 1 - yil * GUN_YIL) / 30.44);
    if (uzun || yil < 3) return yil + " yıl" + (ay ? " " + ay + " ay" : "");
    return yil + " yıl";
  }
  function yasHesap(a, b) {
    let y = b.y - a.y;
    const kesin = !kaba(a) && !kaba(b);
    if (kesin && (b.m < a.m || (b.m === a.m && (b.d || 1) < (a.d || 1)))) y--;
    return { y, yak: !kesin };
  }
  const yasMetin = (o) => (o.yak ? "~" : "") + o.y;

  // Son halife için hilal işareti (sıra numarası yerine) — padişah değildir, numara verilmez.
  const HILAL = `<svg class="hilal" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.885 4.048A8 8 0 1 0 19.299 15.276A6.5 6.5 0 1 1 12.885 4.048Z"/></svg>`;
  const HALIFE_RENK = "#64748b";
  const isaret = (p) => (p.halife ? HILAL : p.no);
  // Portre: kamu malı Commons görselleri (portreler.js). Kartta yuvarlak kırpılır, sıra numarası köşede rozet.
  const fotoYol = (p) => `portre/${String(p.no).padStart(2, "0")}.webp`;
  // kirp: [genişlik %, sol %, üst %] — yüz yuvarlağın ortasına gelecek şekilde büyütülmüş görsel
  const kirpStil = (f) => (f.kirp ? `width:${f.kirp[0]}%;left:${f.kirp[1]}%;top:${f.kirp[2]}%` : "");
  function rozetFoto(p, sinif) {
    const f = POR[p.no];
    if (!f) return `<span class="${sinif}">${isaret(p)}</span>`;
    return `<span class="${sinif} foto"><i${f.kirp ? ' class="kirp"' : ""}><img src="${fotoYol(p)}" alt="" loading="lazy" decoding="async" style="${kirpStil(f)}"></i><b>${isaret(p)}</b></span>`;
  }
  function portreHTML(p) {
    const f = POR[p.no];
    if (!f) return "";
    return `<figure class="portre">
        <a href="${f.kaynak}" target="_blank" rel="noopener" title="Görselin Wikimedia Commons sayfası"><img src="${fotoYol(p)}" alt="${esc(p.ad)} portresi" decoding="async"></a>
        <figcaption>${esc(f.kunye)} · ${f.lisans} · <a href="${f.kaynak}" target="_blank" rel="noopener">Commons</a></figcaption>
      </figure>`;
  }
  const kelime = (p) => (p.halife ? { makam: "Hilafet", makamda: "Halifelikte", cikis: "Nasıl halife oldu" }
    : { makam: "Saltanat", makamda: "Tahtta", cikis: "Tahta nasıl çıktı" });

  /* ── Hazırlık: her padişah için hesaplanan alanlar ── */
  P.forEach((p) => {
    p.r = p.halife ? HALIFE_RENK : D[p.donem].renk;
    p.td = tarih(p.dogum);
    p.to = tarih(p.olum);
    p.dilim = p.saltanat.map(([a, b]) => {
      const bas = tarih(a), son = tarih(b);
      return { bas, son, gun: Math.max(1, Math.round(gun(son) - gun(bas))), yak: kaba(bas) || kaba(son) };
    });
    p.gun = p.dilim.reduce((t, d) => t + d.gun, 0);
    p.sureYak = p.dilim.some((d) => d.yak);
    p.yas = yasHesap(p.td, p.to);
    p.dilim.forEach((d) => { d.yasBas = yasHesap(p.td, d.bas); d.yasSon = yasHesap(p.td, d.son); });
    p.tahtYas = yasHesap(p.td, p.dilim[0].bas);
    p.ilk = ondalik(p.dilim[0].bas);
    p.son = ondalik(p.dilim[p.dilim.length - 1].son);
    const aile = [...p.zevceler, ...p.cocuklar, ...p.kardesler].map((k) => k.ad + " " + (k.not || "")).join(" ");
    p.samanlik = norm([p.ad, p.resmi, p.lakap, p.ozet, p.anne, p.baba, p.turbe, p.tahtaCikis, p.olumNedeni,
      p.dogumYeri, p.olumYeri, D[p.donem].ad, ...p.basarilar, ...p.husranlar, aile].join(" "));
  });
  const byNo = (n) => P.find((p) => p.no === n);
  const PS = P.filter((p) => !p.halife); // istatistik ve rekorlar yalnız padişahlar
  const HALIFE = P.find((p) => p.halife);
  const hashOf = (p) => (p.halife ? "#halife" : "#p" + p.no);
  function hashNo(h) {
    if (h === "#halife") return HALIFE && HALIFE.no;
    const m = h.match(/^#p(\d{1,2})$/);
    return m && byNo(+m[1]) && !byNo(+m[1]).halife ? +m[1] : null;
  }

  /* ── Durum ──────────────────────────────── */
  const durum = { secili: null, acik: null, donem: null, ara: "", sira: "sira", sayfa: "gozat" };
  const mq = matchMedia("(max-width: 1179px)");

  /* ── Üst sayılar ────────────────────────── */
  (function sayilar() {
    const ortSalt = PS.reduce((t, p) => t + p.gun, 0) / PS.length / GUN_YIL;
    const ortYas = PS.reduce((t, p) => t + p.yas.y, 0) / PS.length;
    const oldurulen = PS.filter((p) => p.olumTuru === "oldurulme").length;
    $("#sayilar").innerHTML = [
      ["Padişah", PS.length],
      ["Ort. saltanat", sayi(ortSalt) + "<small> yıl</small>"],
      ["Ort. ömür", sayi(ortYas, 0) + "<small> yaş</small>"],
      ["Öldürülen", oldurulen],
    ].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  })();

  /* ── Dönem düğmeleri ────────────────────── */
  (function donemler() {
    const kutu = $("#donemler");
    const dugmeler = [`<button class="cip" type="button" data-donem="" aria-pressed="true">Tümü</button>`]
      .concat(Object.entries(D).map(([k, d]) =>
        `<button class="cip" type="button" data-donem="${k}" aria-pressed="false" style="--renk:${d.renk}" aria-label="${d.ad} dönemi, ${d.yil}"><i></i>${d.ad}</button>`));
    kutu.innerHTML = dugmeler.join("");
    kutu.addEventListener("click", (e) => {
      const b = e.target.closest(".cip");
      if (!b) return;
      durum.donem = b.dataset.donem || null;
      $$(".cip", kutu).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      listeCiz();
    });
  })();

  /* ── Filtre + sıralama ──────────────────── */
  function eslesir(p) {
    if (durum.donem && p.donem !== durum.donem) return false;
    const q = durum.ara.trim();
    if (!q) return true;
    if (/^\d{3,4}$/.test(q)) {
      const y = +q;
      return p.dilim.some((d) => d.bas.y <= y && y <= d.son.y) || (q.length <= 2 && p.no === y);
    }
    if (/^\d{1,2}$/.test(q)) return !p.halife && p.no === +q;
    return norm(q).split(/\s+/).every((k) => p.samanlik.includes(k));
  }
  function sirali(liste) {
    const s = durum.sira;
    // Halife padişah değil: süre/yaş sıralamalarında yer almaz, yalnız kronolojik listede en sonda durur.
    const l = s === "sira" ? liste.slice() : liste.filter((p) => !p.halife);
    if (s === "saltanat-uzun") l.sort((a, b) => b.gun - a.gun);
    else if (s === "saltanat-kisa") l.sort((a, b) => a.gun - b.gun);
    else if (s === "yas-genc") l.sort((a, b) => a.yas.y - b.yas.y || a.no - b.no);
    else if (s === "yas-yasli") l.sort((a, b) => b.yas.y - a.yas.y || a.no - b.no);
    else if (s === "tahta-genc") l.sort((a, b) => a.tahtYas.y - b.tahtYas.y || a.no - b.no);
    return l;
  }

  /* ── Kart ───────────────────────────────── */
  const OLUM = {
    dogal: "Doğal ölüm", savas: "Savaşta şehit", esaret: "Esarette öldü",
    oldurulme: "Öldürüldü", supheli: "Şüpheli ölüm",
  };
  const SONU = { indirildi: "Tahttan indirildi", kaldirildi: "Saltanat kaldırıldı", feragat: "Tahtı bıraktı", hilafet: "Hilafet kaldırıldı" };

  function rozetler(p) {
    const r = [];
    if (p.halife) r.push(`<span class="rozet padisah-degil">Padişah değil</span>`);
    if (p.dilim.length > 1) r.push(`<span class="rozet">2 kez tahta çıktı</span>`);
    if (SONU[p.sonu]) r.push(`<span class="rozet ${p.sonu}">${SONU[p.sonu]}</span>`);
    if (p.olumTuru !== "dogal") r.push(`<span class="rozet ${p.olumTuru}">${OLUM[p.olumTuru]}</span>`);
    return r.join("");
  }
  function altAd(p) {
    if (p.halife) return p.resmi + " · son Osmanlı halifesi";
    const parca = [];
    if (p.resmi !== p.ad) parca.push(p.resmi);
    if (p.lakap && !p.ad.includes(p.lakap.split(" ")[0])) parca.push(p.lakap);
    return parca.length ? parca.join(" · ") : D[p.donem].ad + " dönemi";
  }
  function yilAraligi(p) {
    if (p.dilim.length === 1) {
      const d = p.dilim[0];
      return (d.bas.yak ? "~" : "") + d.bas.y + "–" + d.son.y;
    }
    return p.dilim.map((d) => d.bas.y + "–" + String(d.son.y).slice(-2)).join(", ");
  }
  // Hükümdarlık yaşları: "26–71" (aynı yıl içinde bittiyse tek yaş). Doğum yılı yaklaşıksa başa "~".
  function yasAraligi(d) {
    const yak = d.yasBas.yak || d.yasSon.yak ? "~" : "";
    return d.yasBas.y === d.yasSon.y ? yak + d.yasBas.y : `${yak}${d.yasBas.y}–${d.yasSon.y}`;
  }
  function tahttaMetin(p) {
    const parca = p.dilim.map((d) => `<span class="nw">${yasAraligi(d)}</span>`);
    const tek = p.dilim.length === 1 && p.dilim[0].yasBas.y === p.dilim[0].yasSon.y;
    return parca.join(" ve ") + (tek ? " yaşında" : " yaşları arası");
  }
  // Tek çubuk: tamamı ömrü (doğum → ölüm), boyalı parçalar tahtta geçen yıllar — ömür içindeki gerçek yerinde.
  function omurCubuk(p) {
    const a = ondalik(p.td), L = Math.max(ondalik(p.to) - a, 0.1);
    const parca = p.dilim.map((d) => {
      const x = Math.min(98.8, Math.max(0, ((ondalik(d.bas) - a) / L) * 100));
      const w = Math.min(100 - x, Math.max(1.2, ((ondalik(d.son) - ondalik(d.bas)) / L) * 100));
      return `<i style="left:${x.toFixed(2)}%;width:${w.toFixed(2)}%"></i>`;
    }).join("");
    const metin = `Ömrü ${yasMetin(p.yas)} yıl; ${kelime(p).makamda.toLocaleLowerCase("tr")} ${sureMetin(p.gun, p.sureYak)} (${tahttaMetin(p).replace(/<[^>]+>/g, "")})`;
    return `<span class="omur-cubuk" role="img" aria-label="${metin}" title="${metin}">${parca}</span>`;
  }
  // Birden çok saltanat: her biri kendi satırında, tam yıllarla (1444–1446 / 1451–1481).
  function yillarHTML(p) {
    if (p.dilim.length === 1) return yilAraligi(p);
    return `<span class="yillar">${p.dilim.map((d) => `<span>${d.bas.y}–${d.son.y}</span>`).join("")}</span>`;
  }
  function kisi(k, varsayilan) {
    const not = k.not ? `<small>${esc(k.not)}</small>` : "";
    if (k.p) {
      const h = byNo(k.p);
      return `<button class="kisi" type="button" data-git="${k.p}" style="--renk:${h.r}" title="${esc(h.ad)} sayfasına git">
        <span class="mini-sira">${isaret(h)}</span><span class="kisi-metin">${esc(k.ad)}${not}</span><span class="git" aria-hidden="true">›</span></button>`;
    }
    return `<div class="kisi">${esc(k.ad)}${not}</div>`;
  }
  function grup(baslik, liste, bos) {
    const ic = liste.length ? liste.map((k) => kisi(k)).join("") : `<p class="bos">${bos}</p>`;
    return `<div><h4>${baslik}${liste.length ? `<span>${liste.length}</span>` : ""}</h4><div class="kisiler">${ic}</div></div>`;
  }
  function kartHTML(p) {
    const secili = durum.secili === p.no, acik = durum.acik === p.no;
    return `<article class="kart${p.halife ? " halife" : ""}${secili ? " secili" : ""}${acik ? " acik" : ""}" id="p${p.no}" data-no="${p.no}" style="--renk:${p.r}">
      <button class="kart-bas" type="button" aria-expanded="${acik}" aria-controls="aile-${p.no}">
        ${rozetFoto(p, "sira")}
        <span class="kimlik">
          <span class="ad">${esc(p.ad)}</span>
          <span class="alt-ad">${esc(altAd(p))}</span>
          ${rozetler(p) ? `<span class="rozetler">${rozetler(p)}</span>` : ""}
        </span>
        <span class="olcu saltanat">
          <span class="etiket">${kelime(p).makam}</span>
          <span class="deger"><b>${sureMetin(p.gun, p.sureYak)}</b> · <span class="nw">${yillarHTML(p)}</span></span>
          <span class="tahtta">${tahttaMetin(p)}</span>
        </span>
        <span class="olcu omur">
          <span class="etiket">Ölüm yaşı</span>
          <span class="deger"><b>${yasMetin(p.yas)}</b> · ${p.td.yak ? "~" : ""}${p.td.y}–${p.to.y}</span>
        </span>
        ${omurCubuk(p)}
        <svg class="ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <div class="aile" id="aile-${p.no}">
        ${grup("Zevceleri", p.zevceler, "Kaynaklarda öne çıkan bir eşi yok")}
        ${grup("Çocukları", p.cocuklar, "Hayatta kalan çocuğu olmadı")}
        ${grup("Kardeşleri", p.kardesler, "Kayıtlı kardeşi yok")}
      </div>
    </article>`;
  }
  function fetretHTML() {
    return `<div class="fetret" role="note"><b>Fetret Devri · ${F.bas}–${F.son}</b> — Yıldırım Bayezid'in Ankara'da esir düşmesinin ardından
      oğulları Süleyman, İsa, Musa ve Mehmed çelebiler 11 yıl taht için savaştı. Devleti yeniden birleştiren Çelebi Mehmed oldu.</div>`;
  }

  function saltanatSonuHTML() {
    return `<div class="fetret ayrac-halife" role="note"><b>Saltanatın kaldırılması · 1 Kasım 1922</b> — TBMM saltanatı kaldırdı;
      Vahdeddin 17 Kasım'da ülkeden ayrıldı. Hilafet hanedanda kaldı: Meclis, veliaht Abdülmecid Efendi'yi <b>yalnız halife</b>
      olarak seçti. Padişah değildi; 3 Mart 1924'te hilafet de kaldırıldı.</div>`;
  }

  /* ── Liste ──────────────────────────────── */
  const liste = $("#liste");
  let gorunur = new Set();
  let gozcu = null;

  function listeCiz() {
    const l = sirali(P.filter(eslesir));
    const sirayla = durum.sira === "sira" && !durum.ara.trim() && !durum.donem;
    let html = "";
    l.forEach((p) => {
      if (sirayla && p.halife) html += saltanatSonuHTML();
      html += kartHTML(p);
      if (sirayla && p.no === F.sonra) html += fetretHTML();
    });
    if (!l.length) html = `<div class="liste-bos">Bu aramaya uyan padişah yok. <br><small>İpucu: bir yıl yazın (ör. 1453) ya da eş/çocuk adı arayın (ör. Hürrem).</small></div>`;
    liste.innerHTML = html;
    const eslesen = new Set(l.map((p) => p.no));
    $$(".cz-bar").forEach((b) => b.classList.toggle("soluk", !eslesen.has(+b.dataset.no)));
    gozle();
  }

  liste.addEventListener("click", (e) => {
    const git = e.target.closest("[data-git]");
    if (git) { sec(+git.dataset.git, { kaydir: true, ac: true }); return; }
    const bas = e.target.closest(".kart-bas");
    if (!bas) return;
    const no = +bas.parentElement.dataset.no;
    if (durum.secili === no && durum.acik === no) {
      durum.acik = null;
      kartDurum();
    } else {
      sec(no, { ac: true });
    }
  });

  function kartDurum() {
    $$(".kart", liste).forEach((k) => {
      const no = +k.dataset.no;
      k.classList.toggle("secili", durum.secili === no);
      k.classList.toggle("acik", durum.acik === no);
      $(".kart-bas", k).setAttribute("aria-expanded", String(durum.acik === no));
    });
  }

  /* ── Zaman çizelgesi ────────────────────── */
  const cz = $("#cizelge");
  const yuzdeY = (y) => ((y - BAS) / ARALIK) * 100;
  let pencere, etiket;

  (function cizelgeKur() {
    let h = `<div class="cz-alan">`;
    for (let y = 1300; y <= 1900; y += 50) {
      h += `<div class="cz-cizgi" style="top:${yuzdeY(y)}%"></div>`;
      h += `<div class="cz-yil${y % 100 ? " yarim" : ""}" style="top:${yuzdeY(y)}%">${y}</div>`;
    }
    Object.values(D).forEach((d) => {
      const [a, b] = d.yil.split("–").map(Number);
      h += `<div class="cz-donem" style="--renk:${d.renk};top:${yuzdeY(a)}%;height:${yuzdeY(b) - yuzdeY(a)}%" title="${d.ad} ${d.yil}"></div>`;
    });
    h += `<div class="cz-fetret" style="top:${yuzdeY(1402.55)}%;height:${yuzdeY(1413.5) - yuzdeY(1402.55)}%" data-fetret="1"></div>`;
    P.forEach((p) => {
      p.dilim.forEach((d) => {
        const a = ondalik(d.bas), b = ondalik(d.son);
        h += `<button class="cz-bar${p.halife ? " halife" : p.no % 2 ? " tek" : ""}" type="button" data-no="${p.no}"
          style="--renk:${p.r};top:${yuzdeY(a)}%;height:${yuzdeY(b) - yuzdeY(a)}%"
          aria-label="${esc(p.ad)}, ${d.bas.y}–${d.son.y}"></button>`;
      });
    });
    h += `<div class="cz-pencere" hidden></div><div class="cz-etiket" hidden></div></div>`;
    cz.innerHTML = h;
    pencere = $(".cz-pencere", cz);
    etiket = $(".cz-etiket", cz);
  })();

  const ipucu = $("#ipucu");
  cz.addEventListener("click", (e) => {
    const b = e.target.closest(".cz-bar");
    if (b) sec(+b.dataset.no, { kaydir: true, ac: true });
  });
  cz.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const b = e.target.closest(".cz-bar, .cz-fetret");
    if (!b) { ipucu.hidden = true; return; }
    if (b.dataset.fetret) {
      ipucu.innerHTML = `Fetret Devri<small>${F.bas}–${F.son}</small>`;
    } else {
      const p = byNo(+b.dataset.no);
      ipucu.innerHTML = `${p.halife ? "Halife (padişah değil): " : p.no + ". "}${esc(p.ad)}<small>${yilAraligi(p)} · ${sureMetin(p.gun, p.sureYak)} · ${tahttaMetin(p)}</small>`;
    }
    ipucu.hidden = false;
    ipucu.style.left = e.clientX + 14 + "px";
    ipucu.style.top = e.clientY - 12 + "px";
  });
  cz.addEventListener("pointerleave", () => { ipucu.hidden = true; });

  function cizelgeSecim() {
    $$(".cz-bar", cz).forEach((b) => b.classList.toggle("secili", +b.dataset.no === durum.secili));
    const p = durum.secili && byNo(durum.secili);
    if (!p) { etiket.hidden = true; return; }
    const orta = (p.ilk + p.son) / 2;
    etiket.style.top = yuzdeY(orta) + "%";
    etiket.innerHTML = `${esc(p.resmi)}<small>${p.dilim[0].bas.y}–${p.dilim[p.dilim.length - 1].son.y}</small>`;
    etiket.hidden = false;
  }

  /* Ekranda görünen kartların çizelgedeki penceresi */
  function gozle() {
    if (gozcu) gozcu.disconnect();
    gorunur = new Set();
    gozcu = new IntersectionObserver((girdiler) => {
      girdiler.forEach((g) => {
        const no = +g.target.dataset.no;
        if (g.isIntersecting) gorunur.add(no); else gorunur.delete(no);
      });
      pencereCiz();
    });
    $$(".kart", liste).forEach((k) => gozcu.observe(k));
  }
  function pencereCiz() {
    if (durum.sira !== "sira" || !gorunur.size) { pencere.hidden = true; return; }
    const g = [...gorunur].map(byNo);
    const a = Math.min(...g.map((p) => p.ilk)), b = Math.max(...g.map((p) => p.son));
    pencere.hidden = false;
    pencere.style.top = `calc(${yuzdeY(a)}% - 3px)`;
    pencere.style.height = `calc(${Math.max(0.6, yuzdeY(b) - yuzdeY(a))}% + 6px)`;
  }

  /* ── Bilgi kutusu ───────────────────────── */
  const bilgi = $("#bilgi");
  const perde = $("#perde");

  function satir(dt, dd) { return dd ? `<dt>${dt}</dt><dd>${dd}</dd>` : ""; }

  function bilgiHTML(p) {
    const d = D[p.donem];
    const onceki = byNo(p.no - 1), sonraki = byNo(p.no + 1);
    const dilimler = p.dilim.map((x) =>
      `${tarihMetin(x.bas)} – ${tarihMetin(x.son)}${p.dilim.length > 1 ? ` <small>(${sureMetin(x.gun, x.yak, true)})</small>` : ""}`).join("<br>");
    const ust = p.halife ? p.resmi + " · son halife · padişah değil"
      : [p.resmi !== p.ad ? p.resmi : "", p.lakap, d.ad + " dönemi"].filter(Boolean).join(" · ");
    const k = kelime(p);
    return `
      <header class="bilgi-bas" style="--renk:${p.r}">
        <span class="tutamac" aria-hidden="true"></span>
        ${rozetFoto(p, "buyuk-sira")}
        <div><h2>${esc(p.ad)}</h2><p>${esc(ust)}</p></div>
        <div class="bilgi-dugmeler">
          <button class="ikon-dugme" type="button" data-git="${p.no - 1}" ${onceki ? "" : "disabled"} aria-label="Önceki padişah">‹</button>
          <button class="ikon-dugme" type="button" data-git="${p.no + 1}" ${sonraki ? "" : "disabled"} aria-label="Sonraki padişah">›</button>
          <button class="ikon-dugme kapat" type="button" data-kapat="1" aria-label="Kapat">×</button>
        </div>
      </header>
      <div class="bilgi-kaydir">
        <div class="bilgi-ust">${portreHTML(p)}<p class="ozet">${esc(p.ozet)}</p></div>
        <dl class="kunye">
          ${satir("Doğum", `${tarihMetin(p.td)} <small>· ${esc(p.dogumYeri)}</small>`)}
          ${satir("Ölüm", `${tarihMetin(p.to)} <small>· ${esc(p.olumYeri)}</small>`)}
          ${satir("Ölüm yaşı", `<b>${yasMetin(p.yas)}</b>`)}
          ${satir(p.dilim.length > 1 ? "Saltanatları" : k.makam, dilimler)}
          ${satir(p.dilim.length > 1 ? "Toplam süre" : "Süre", `<b>${sureMetin(p.gun, p.sureYak, true)}</b>`)}
          ${satir(k.makamda, tahttaMetin(p))}
          ${satir("Annesi", esc(p.anne))}
          ${satir("Babası", esc(p.baba))}
          ${satir("Türbesi", esc(p.turbe))}
        </dl>
        <section class="bolum"><h3>${k.cikis}</h3><p>${esc(p.tahtaCikis)}</p></section>
        <section class="bolum"><h3>Nasıl öldü</h3>
          <div class="olum-kutu rozet-renk ${p.olumTuru}" style="${olumRenk(p.olumTuru)}">
            <span class="rozet ${p.olumTuru}">${OLUM[p.olumTuru]}</span>${SONU[p.sonu] ? ` <span class="rozet ${p.sonu}">${SONU[p.sonu]}</span>` : ""}
            <p>${esc(p.olumNedeni)}</p>
          </div>
        </section>
        <section class="bolum"><h3>Başarıları</h3><ul class="maddeler basari">${p.basarilar.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></section>
        <section class="bolum"><h3>Hüsranları</h3><ul class="maddeler husran">${p.husranlar.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></section>
        <nav class="gezinti" aria-label="Padişahlar arasında gezin">
          <button type="button" data-git="${p.no - 1}" ${onceki ? "" : "disabled"}><small>‹ Önceki</small>${onceki ? esc(onceki.ad) : ""}</button>
          <button type="button" data-git="${p.no + 1}" ${sonraki ? "" : "disabled"}><small>Sonraki ›</small>${sonraki ? esc(sonraki.ad) : ""}</button>
        </nav>
      </div>`;
  }
  function olumRenk(t) {
    return { savas: "--r-yazi:#C53030", oldurulme: "--r-yazi:#9b2c2c", esaret: "--r-yazi:#d97706", supheli: "--r-yazi:#b45309" }[t] || "";
  }

  function rekor(baslik, p, deger) {
    return `<button class="rekor" type="button" data-git="${p.no}"><small>${baslik}</small><b>${esc(p.ad)}</b><span>${deger}</span></button>`;
  }
  function genelHTML() {
    const enUzun = PS.reduce((a, b) => (b.gun > a.gun ? b : a));
    const enKisa = PS.reduce((a, b) => (b.gun < a.gun ? b : a));
    const enGenc = PS.reduce((a, b) => (b.yas.y < a.yas.y ? b : a));
    const kesinler = PS.filter((p) => !p.yas.yak);
    const enYasli = kesinler.reduce((a, b) => (b.yas.y > a.yas.y ? b : a));
    const gencTaht = PS.reduce((a, b) => (b.tahtYas.y < a.tahtYas.y ? b : a));
    const yasliTaht = PS.reduce((a, b) => (b.tahtYas.y > a.tahtYas.y ? b : a));
    const say = (f) => PS.filter(f).length;
    return `
      <header class="bilgi-bas genel" style="--renk:#b7791f">
        <span class="tutamac" aria-hidden="true"></span>
        <span class="buyuk-sira">36</span>
        <div><h2>Genel bakış</h2><p>Ayrıntılar için bir padişaha dokunun</p></div>
        <div class="bilgi-dugmeler"><button class="ikon-dugme kapat" type="button" data-kapat="1" aria-label="Kapat">×</button></div>
      </header>
      <div class="bilgi-kaydir">
        <p class="yonerge">Soldaki zaman çizelgesinde her çubuk bir saltanattır; boyu süresiyle orantılıdır. Bir karta tıklayınca
          padişahın <b>eşleri, çocukları ve kardeşleri</b> açılır, burada da hayatı, ölümü, başarıları ve hüsranları görünür.</p>
        <section class="bolum"><h3>Rekorlar</h3><div class="rekorlar">
          ${rekor("En uzun saltanat", enUzun, sureMetin(enUzun.gun, enUzun.sureYak, true))}
          ${rekor("En kısa saltanat", enKisa, sureMetin(enKisa.gun, enKisa.sureYak, true))}
          ${rekor("En genç ölen", enGenc, enGenc.yas.y + " yaşında")}
          ${rekor("En yaşlı ölen", enYasli, enYasli.yas.y + " yaşında")}
          ${rekor("En genç tahta çıkan", gencTaht, gencTaht.tahtYas.y + " yaşında")}
          ${rekor("En yaşlı tahta çıkan", yasliTaht, yasliTaht.tahtYas.y + " yaşında")}
        </div></section>
        <section class="bolum"><h3>Saltanatlar nasıl bitti</h3>
          <dl class="kunye">
            ${satir("Tahtta öldü", say((p) => p.sonu === "olum") + " padişah")}
            ${satir("İndirildi", say((p) => p.sonu === "indirildi") + " padişah")}
            ${satir("Öldürüldü", say((p) => p.olumTuru === "oldurulme") + " padişah <small>(ayrıca 1 şüpheli ölüm sonrası indirilen: Abdülaziz)</small>")}
            ${satir("Savaşta şehit", say((p) => p.olumTuru === "savas") + " <small>(I. Murad, Kosova 1389)</small>")}
            ${satir("Esir düştü", say((p) => p.sonu === "esir") + " <small>(Yıldırım Bayezid, Ankara 1402)</small>")}
            ${satir("2 kez tahta çıktı", say((p) => p.dilim.length > 1) + " <small>(II. Murad, II. Mehmed, I. Mustafa)</small>")}
          </dl>
        </section>
        <section class="bolum"><h3>Dönemler</h3><div class="donem-listesi">
          ${Object.entries(D).map(([k, d]) => `<div class="donem-satir" style="--renk:${d.renk}"><i></i><b>${d.ad}</b><span>${d.yil} · ${say((p) => p.donem === k)} padişah</span></div>`).join("")}
        </div></section>
      </div>`;
  }

  function bilgiCiz() {
    const p = durum.secili && byNo(durum.secili);
    bilgi.innerHTML = p ? bilgiHTML(p) : genelHTML();
    const k = $(".bilgi-kaydir", bilgi);
    if (k) k.scrollTop = 0;
  }

  /* Telefonda/tablette alttan açılan sayfa: kapali | gozat | acik */
  function sayfa(hal) {
    durum.sayfa = hal;
    bilgi.classList.toggle("gozat", hal === "gozat");
    bilgi.classList.toggle("acik", hal === "acik");
    perde.hidden = !(mq.matches && hal === "acik");
    document.body.style.overflow = mq.matches && hal === "acik" ? "hidden" : "";
  }

  bilgi.addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) { sayfa("kapali"); return; }
    const git = e.target.closest("[data-git]");
    if (git && !git.disabled) { sec(+git.dataset.git, { kaydir: true, ac: true }); return; }
    if (mq.matches && e.target.closest(".bilgi-bas") && !e.target.closest("button")) {
      sayfa(durum.sayfa === "acik" ? "gozat" : "acik");
    }
  });
  perde.addEventListener("click", () => sayfa("gozat"));

  // sürükleyerek aç/kapat
  let dokunY = null;
  bilgi.addEventListener("touchstart", (e) => {
    if (e.target.closest(".bilgi-bas")) dokunY = e.touches[0].clientY;
  }, { passive: true });
  bilgi.addEventListener("touchend", (e) => {
    if (dokunY == null) return;
    const dy = e.changedTouches[0].clientY - dokunY;
    dokunY = null;
    if (dy > 40) sayfa(durum.sayfa === "acik" ? "gozat" : "kapali");
    else if (dy < -40) sayfa("acik");
  }, { passive: true });

  /* ── Seçim ──────────────────────────────── */
  function sec(no, { kaydir = false, ac = false } = {}) {
    const p = no && byNo(no);
    durum.secili = p ? p.no : null;
    if (ac) durum.acik = durum.secili;
    if (p && !$("#p" + p.no, liste)) {
      // filtre dışında kalmışsa filtreyi temizle
      durum.ara = ""; $("#ara").value = "";
      durum.donem = null;
      $$(".cip").forEach((c) => c.setAttribute("aria-pressed", String(!c.dataset.donem)));
      listeCiz();
    }
    kartDurum();
    cizelgeSecim();
    bilgiCiz();
    history.replaceState(null, "", p ? hashOf(p) : location.pathname + location.search);
    if (mq.matches) sayfa(p ? (durum.sayfa === "acik" ? "acik" : "gozat") : "gozat");
    if (p && kaydir) {
      const k = $("#p" + p.no, liste);
      const r = k.getBoundingClientRect();
      if (r.top < 0 || r.top > innerHeight * 0.6) k.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ── Arama / sıralama / klavye ──────────── */
  let araZaman;
  $("#ara").addEventListener("input", (e) => {
    clearTimeout(araZaman);
    araZaman = setTimeout(() => { durum.ara = e.target.value; listeCiz(); }, 120);
  });
  $("#sirala").addEventListener("change", (e) => { durum.sira = e.target.value; listeCiz(); window.scrollTo({ top: liste.offsetTop - 12, behavior: "smooth" }); });
  $(".marka").addEventListener("click", (e) => {
    e.preventDefault();
    durum.acik = null;
    sec(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, select, textarea")) {
      if (e.key === "Escape") e.target.blur();
      return;
    }
    if (e.key === "Escape") { if (mq.matches && durum.sayfa === "acik") sayfa("gozat"); return; }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "j" && e.key !== "k") return;
    const sira = $$(".kart", liste).map((k) => +k.dataset.no);
    if (!sira.length) return;
    e.preventDefault();
    const i = sira.indexOf(durum.secili);
    const ileri = e.key === "ArrowDown" || e.key === "j";
    const yeni = i < 0 ? sira[0] : sira[Math.max(0, Math.min(sira.length - 1, i + (ileri ? 1 : -1)))];
    sec(yeni, { kaydir: true, ac: true });
  });

  mq.addEventListener("change", () => sayfa(durum.sayfa));
  addEventListener("hashchange", () => {
    const n = hashNo(location.hash);
    if (n && n !== durum.secili) sec(n, { kaydir: true, ac: true });
  });

  /* ── Başlat ─────────────────────────────── */
  listeCiz();
  const ilkNo = hashNo(location.hash);
  if (ilkNo) {
    sec(ilkNo, { kaydir: true, ac: true });
  } else {
    bilgiCiz();
    sayfa("gozat");
  }
})();
