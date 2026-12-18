/* Osmanlı Padişahları — veri
 *
 * Tarih biçimi: "YYYY-AA-GG", "YYYY-AA" ya da "YYYY". Başında "~" varsa yaklaşık/tartışmalıdır.
 * Saltanat: [[başlangıç, bitiş], …] — iki kez tahta çıkanlarda iki dilim.
 * Aile listeleri SEÇKİDİR (tam liste değil): tarihte öne çıkan eş, çocuk ve kardeşler.
 *   { ad, not?, p? }  →  p: padişahsa sıra numarası (tıklanınca o padişaha gider).
 * sonu      : saltanat nasıl bitti  — olum | indirildi | feragat | esir | kaldirildi
 * olumTuru  : dogal | savas | esaret | oldurulme | supheli
 */
window.DONEMLER = {
  kurulus:   { ad: "Kuruluş",   yil: "1299–1453", renk: "#2f855a" },
  yukselme:  { ad: "Yükselme",  yil: "1453–1579", renk: "#b7791f" },
  duraklama: { ad: "Duraklama", yil: "1579–1699", renk: "#2b6cb0" },
  gerileme:  { ad: "Gerileme",  yil: "1699–1792", renk: "#6b46c1" },
  dagilma:   { ad: "Dağılma",   yil: "1792–1922", renk: "#9b2c2c" }
};

window.PADISAHLAR = [
  {
    no: 1, ad: "Osman Gazi", resmi: "I. Osman", lakap: "Gazi", donem: "kurulus",
    dogum: "~1258", dogumYeri: "Söğüt",
    olum: "~1326", olumYeri: "Söğüt",
    saltanat: [["~1299", "~1326"]],
    anne: "Halime Hatun (rivayet)", baba: "Ertuğrul Gazi",
    turbe: "Bursa, Tophane (Osman Gazi Türbesi)",
    tahtaCikis: "Babası Ertuğrul Gazi'nin ölümünden (~1281) sonra Kayı aşiretinin ve Söğüt çevresindeki uç beyliğinin başına geçti. 1299 geleneksel olarak beyliğin bağımsızlık tarihi kabul edilir.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Nikris (gut) hastalığı. Ölüm yılı tartışmalıdır (1324 ya da 1326). Bursa kuşatması sürerken öldü; oğlu Orhan şehri alınca naaşı Bursa'ya taşındı.",
    ozet: "Devletin kurucusu. Bizans'ın Bitinya'daki tekfurlarıyla mücadele ederek küçük bir uç beyliğini Marmara'ya uzanan bir güce dönüştürdü.",
    basarilar: [
      "Bafeus Savaşı'nda (1302) Bizans ordusunu yendi — ilk büyük zafer",
      "Karacahisar, Bilecik, Yarhisar ve İnegöl'ü aldı; Yenişehir'i merkez yaptı",
      "Bursa kuşatmasını başlatarak fethin zeminini hazırladı",
      "Adını taşıyan hanedan 623 yıl hüküm sürdü"
    ],
    husranlar: [
      "Bursa'nın fethini göremedi; kuşatma onun ölümünden sonra sonuçlandı",
      "Hayatının erken dönemi hakkında güvenilir çağdaş kaynak çok azdır; anlatılanların bir kısmı efsanedir"
    ],
    zevceler: [
      { ad: "Malhun Hatun", not: "Ömer Bey'in kızı; Orhan'ın annesi (geleneksel)" },
      { ad: "Rabia Bala Hatun", not: "Şeyh Edebali'nin kızı (geleneksel)" }
    ],
    cocuklar: [
      { ad: "Orhan Gazi", p: 2 },
      { ad: "Alaeddin Ali Bey", not: "devlet teşkilatında rol aldığı rivayet edilir" },
      { ad: "Çoban Bey" }, { ad: "Melik Bey" }, { ad: "Hamid Bey" }, { ad: "Pazarlu Bey" },
      { ad: "Fatma Hatun" }
    ],
    kardesler: [
      { ad: "Gündüz Bey" }, { ad: "Savcı Bey", not: "Bizans'la çatışmada öldüğü rivayet edilir" }
    ]
  },
  {
    no: 2, ad: "Orhan Gazi", resmi: "Orhan", lakap: "Gazi", donem: "kurulus",
    dogum: "~1281", dogumYeri: "Söğüt",
    olum: "1362-03", olumYeri: "Bursa",
    saltanat: [["~1326", "1362-03"]],
    anne: "Malhun Hatun", baba: "Osman Gazi",
    turbe: "Bursa, Tophane (Orhan Gazi Türbesi)",
    tahtaCikis: "Babası Osman Gazi'nin ölümüyle (1324 ya da 1326; kaynaklar ayrışır) beyliğin başına geçti. Rivayete göre kardeşi Alaeddin Bey yönetimi ona bıraktı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "İleri yaşta doğal ölüm. Veliahdı Süleyman Paşa'nın 1357'de attan düşerek ölümü son yıllarını gölgeledi.",
    ozet: "Beyliği devlete dönüştüren hükümdar: başkent, para, düzenli ordu ve medrese onunla geldi; Osmanlılar ilk kez Rumeli'ye geçti.",
    basarilar: [
      "Bursa'yı aldı (1326) ve başkent yaptı",
      "Maltepe (Palekanon) Savaşı'nda (1329) Bizans imparatorunu yendi",
      "İznik (1331) ve İzmit (1337) fethedildi",
      "Karesi Beyliği'ni topraklarına kattı — ilk beylik ilhakı ve ilk donanma çekirdeği",
      "Çimpe Kalesi (1353) ve Gelibolu (1354) ile Rumeli'ye geçildi",
      "Akçe bastırdı; ilk düzenli orduyu (yaya ve müsellem) ve ilk Osmanlı medresesini (İznik, 1331) kurdu"
    ],
    husranlar: [
      "Veliahdı Süleyman Paşa'yı 1357'de bir av kazasında kaybetti",
      "Oğlu Şehzade Halil İzmit yakınlarında korsanlarca kaçırılıp Foça'ya götürüldü (1357); ancak fidyeyle kurtarılabildi"
    ],
    zevceler: [
      { ad: "Nilüfer Hatun", not: "I. Murad'ın annesi" },
      { ad: "Asporça Hatun" },
      { ad: "Theodora Hatun", not: "Bizans İmparatoru VI. İoannes Kantakuzenos'un kızı; Halil'in annesi" },
      { ad: "Efendize Hatun" }
    ],
    cocuklar: [
      { ad: "Süleyman Paşa", not: "Rumeli'ye geçişin komutanı; 1357'de öldü" },
      { ad: "I. Murad", p: 3 },
      { ad: "Şehzade Halil" }, { ad: "Şehzade İbrahim" }, { ad: "Şehzade Kasım" },
      { ad: "Fatma Hatun" }
    ],
    kardesler: [
      { ad: "Alaeddin Ali Bey" }, { ad: "Çoban Bey" }, { ad: "Melik Bey" },
      { ad: "Hamid Bey" }, { ad: "Pazarlu Bey" }, { ad: "Fatma Hatun" }
    ]
  },
  {
    no: 3, ad: "I. Murad", resmi: "I. Murad", lakap: "Hüdavendigâr", donem: "kurulus",
    dogum: "~1326", dogumYeri: "Bursa",
    olum: "1389-06-15", olumYeri: "Kosova",
    saltanat: [["1362-03", "1389-06-15"]],
    anne: "Nilüfer Hatun", baba: "Orhan Gazi",
    turbe: "Bursa, Çekirge (Hüdavendigâr Türbesi); iç organları Kosova'daki Meşhed-i Hüdavendigâr'da",
    tahtaCikis: "Babası Orhan Gazi'nin ölümüyle tahta geçti. Ağabeyi Süleyman Paşa daha önce öldüğü için veliahttı.",
    sonu: "olum", olumTuru: "savas",
    olumNedeni: "I. Kosova Savaşı kazanıldıktan sonra savaş alanını gezerken, yaralılar arasından kalkan Sırp soylusu Miloš Obilić tarafından hançerlendi. Savaş meydanında şehit düşen tek Osmanlı padişahıdır.",
    ozet: "Balkanlar'ı Osmanlı'nın asıl yurdu hâline getiren, Yeniçeri Ocağı'nı kuran ve 'sultan' unvanını kullanan ilk hükümdar.",
    basarilar: [
      "Edirne'yi aldı ve başkent yaptı",
      "Sırpsındığı (1364) ve Çirmen (1371) savaşlarında Balkan ittifaklarını yendi",
      "I. Kosova Savaşı'nı (1389) kazandı; Sırbistan vergiye bağlandı",
      "Yeniçeri Ocağı'nı ve devşirme düzenini kurdu; Rumeli Beylerbeyliği'ni oluşturdu",
      "Germiyan'dan çeyiz, Hamitoğulları'ndan satın alma yoluyla Anadolu'da toprak kazandı"
    ],
    husranlar: [
      "Ploçnik'te (1386–1387) Sırp-Bosna ordusuna yenildi",
      "Oğlu Savcı Bey, Bizans şehzadesi Andronikos ile birlikte ona isyan etti; isyan kanlı bastırıldı",
      "Zafer kazandığı savaşın sonunda suikasta kurban gitti"
    ],
    zevceler: [
      { ad: "Gülçiçek Hatun", not: "Yıldırım Bayezid'in annesi" },
      { ad: "Kera Tamara Hatun", not: "Bulgar Çarı İvan Şişman'ın kız kardeşi" },
      { ad: "Paşa Melek Hatun" }
    ],
    cocuklar: [
      { ad: "I. Bayezid (Yıldırım)", p: 4 },
      { ad: "Şehzade Yakub Çelebi", not: "Kosova'da babasının ölümünün ardından boğduruldu" },
      { ad: "Savcı Bey", not: "isyan ettiği için cezalandırıldı" },
      { ad: "Şehzade İbrahim" },
      { ad: "Nefise Hatun", not: "Karamanoğlu Alaeddin Bey'le evlendi" }
    ],
    kardesler: [
      { ad: "Süleyman Paşa", not: "1357'de öldü" },
      { ad: "Şehzade Halil" }, { ad: "Şehzade İbrahim" }, { ad: "Şehzade Kasım" }, { ad: "Fatma Hatun" }
    ]
  },
  {
    no: 4, ad: "Yıldırım Bayezid", resmi: "I. Bayezid", lakap: "Yıldırım", donem: "kurulus",
    dogum: "~1360", dogumYeri: "Tartışmalı (Türkçe kaynaklarda Edirne, ~1354)",
    olum: "1403-03-08", olumYeri: "Akşehir",
    saltanat: [["1389-06-16", "1402-07-28"]],
    anne: "Gülçiçek Hatun", baba: "I. Murad",
    turbe: "Bursa (Yıldırım Bayezid Türbesi)",
    tahtaCikis: "Babası Kosova'da şehit düşünce savaş meydanında tahta çıkarıldı; kardeşi Yakub Çelebi aynı gün boğduruldu.",
    sonu: "esir", olumTuru: "esaret",
    olumNedeni: "Ankara Savaşı'nda (1402) Timur'a esir düştü; yaklaşık sekiz ay sonra Akşehir'de esaretteyken öldü. Ölüm nedeni kesin değildir (hastalık/inme; intihar rivayeti de anlatılır).",
    ozet: "Hızlı seferleri yüzünden 'Yıldırım' diye anıldı. Anadolu beyliklerini birleştirdi, İstanbul'u ilk kuşatan padişah oldu; fakat Timur karşısında her şeyi kaybetti.",
    basarilar: [
      "Niğbolu'da (1396) büyük Haçlı ordusunu bozguna uğrattı",
      "İstanbul'u kuşatan ilk Osmanlı padişahı; Anadoluhisarı'nı (Güzelcehisar) yaptırdı",
      "Germiyan, Aydın, Saruhan, Menteşe, Hamid ve Karaman topraklarını alarak Anadolu Türk birliğini büyük ölçüde sağladı",
      "Bulgaristan'ı tamamen ele geçirdi (Tırnova, 1393)"
    ],
    husranlar: [
      "Ankara Savaşı'nda (1402) Timur'a yenildi ve esir düşen tek Osmanlı padişahı oldu",
      "Anadolu birliği dağıldı; beylikler yeniden kuruldu",
      "Oğulları arasında 11 yıl sürecek taht kavgası — Fetret Devri — başladı"
    ],
    zevceler: [
      { ad: "Devlet Hatun", not: "I. Mehmed'in annesi" },
      { ad: "Olivera Despina Hatun", not: "Sırp Knezi Lazar'ın kızı" },
      { ad: "Hafsa Hatun", not: "Aydınoğlu İsa Bey'in kızı" }
    ],
    cocuklar: [
      { ad: "Emir Süleyman Çelebi", not: "Fetret'te Rumeli'ye hâkim oldu; 1411'de öldürüldü" },
      { ad: "İsa Çelebi", not: "Fetret'te öldürüldü" },
      { ad: "Musa Çelebi", not: "1413'te Çamurlu'da yenilip öldü" },
      { ad: "I. Mehmed (Çelebi)", p: 5 },
      { ad: "Mustafa Çelebi", not: "'Düzmece' diye anılan taht davacısı" },
      { ad: "Ertuğrul Çelebi" }, { ad: "Kasım Çelebi" },
      { ad: "Hundi Hatun", not: "Emir Sultan'ın eşi" }
    ],
    kardesler: [
      { ad: "Şehzade Yakub Çelebi", not: "tahta çıkışında boğduruldu" },
      { ad: "Savcı Bey" }, { ad: "Şehzade İbrahim" }, { ad: "Nefise Hatun" }
    ]
  },
  {
    no: 5, ad: "Çelebi Mehmed", resmi: "I. Mehmed", lakap: "Çelebi", donem: "kurulus",
    dogum: "~1386", dogumYeri: "Bursa (tartışmalı)",
    olum: "1421-05-26", olumYeri: "Edirne",
    saltanat: [["1413-07-05", "1421-05-26"]],
    anne: "Devlet Hatun", baba: "I. Bayezid",
    turbe: "Bursa (Yeşil Türbe)",
    tahtaCikis: "Fetret Devri'nde kardeşleri İsa, Süleyman ve Musa çelebilerle mücadele etti; Musa'yı Çamurlu Savaşı'nda (5 Temmuz 1413) yenerek ülkeyi yeniden tek elde topladı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Edirne'de av sırasında rahatsızlanıp (inme olduğu düşünülür) öldü. Ölümü, oğlu Murad gelip tahta geçene kadar ordudan gizlendi.",
    ozet: "Fetret'i bitirip dağılan devleti yeniden birleştirdiği için 'ikinci kurucu' sayılır.",
    basarilar: [
      "Fetret Devri'ni sona erdirerek devleti yeniden birleştirdi",
      "Şeyh Bedreddin isyanını bastırdı",
      "Kaybedilen Anadolu topraklarının bir kısmını geri aldı",
      "Bursa'da Yeşil Cami ve Yeşil Türbe'yi yaptırdı"
    ],
    husranlar: [
      "Osmanlı'nın ilk büyük deniz savaşında Gelibolu açıklarında Venedik'e yenildi (1416)",
      "Kardeşi Mustafa Çelebi (Düzmece) sorunu çözülemedi; Bizans onu yıllarca koz olarak kullandı"
    ],
    zevceler: [
      { ad: "Emine Hatun", not: "Dulkadiroğlu Nasıreddin Mehmed Bey'in kızı" }
    ],
    cocuklar: [
      { ad: "II. Murad", p: 6 },
      { ad: "Küçük Mustafa Çelebi", not: "1423'te ağabeyine isyan edip öldürüldü" },
      { ad: "Şehzade Yusuf", not: "gözlerine mil çekildi" },
      { ad: "Şehzade Mahmud", not: "gözlerine mil çekildi" },
      { ad: "Selçuk Hatun" }, { ad: "Sultan Hatun" }
    ],
    kardesler: [
      { ad: "Emir Süleyman Çelebi" }, { ad: "İsa Çelebi" }, { ad: "Musa Çelebi" },
      { ad: "Mustafa Çelebi (Düzmece)" }, { ad: "Ertuğrul Çelebi" }, { ad: "Kasım Çelebi" }
    ]
  },
  {
    no: 6, ad: "II. Murad", resmi: "II. Murad", lakap: "", donem: "kurulus",
    dogum: "1404-06", dogumYeri: "Amasya",
    olum: "1451-02-03", olumYeri: "Edirne",
    saltanat: [["1421-05-26", "1444-08"], ["1446-09", "1451-02-03"]],
    anne: "Emine Hatun (geleneksel kayıt; bazı araştırmacılara göre adı bilinmeyen bir cariye)", baba: "I. Mehmed",
    turbe: "Bursa (Muradiye Külliyesi)",
    tahtaCikis: "Babasının ölümüyle tahta çıktı. 1444'te 12 yaşındaki oğlu Mehmed lehine tahttan çekildi; Varna tehlikesi ve yeniçeri karışıklığı üzerine 1446'da yeniden tahta çağrıldı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Edirne'de ağır hastalık sonucu öldü (inme olduğu düşünülür).",
    ozet: "Taht kavgalarını bastırıp devleti toparladı; Haçlı ordularını iki kez yendi. Tahtı sağlığında oğluna bırakan ilk padişah.",
    basarilar: [
      "Amcası Mustafa Çelebi'nin (1422) ve kardeşi Küçük Mustafa'nın (1423) isyanlarını bastırdı",
      "Selanik'i Venedik'ten aldı (1430)",
      "Varna Savaşı'nda (1444) Haçlı ordusunu yendi; Macar kralı savaşta öldü",
      "II. Kosova Savaşı'nda (1448) Hunyadi Yanoş'u yendi",
      "Edirne'de Üç Şerefeli Cami'yi yaptırdı"
    ],
    husranlar: [
      "İstanbul kuşatması (1422) ve Belgrad kuşatması (1440) başarısız oldu",
      "İzladi yenilgisi (1443) ve aynı yıl oğlu Şehzade Alaeddin'in ölümüyle sarsılıp tahtı bıraktı",
      "Arnavutluk'ta İskender Bey'e karşı Akçahisar kuşatması (1450) sonuçsuz kaldı"
    ],
    zevceler: [
      { ad: "Hüma Hatun", not: "II. Mehmed'in annesi" },
      { ad: "Halime Hatun", not: "Candaroğlu; Küçük Ahmed'in annesi" },
      { ad: "Mara Hatun", not: "Sırp Despotu Đurađ Branković'in kızı" }
    ],
    cocuklar: [
      { ad: "Şehzade Ahmed Çelebi", not: "1437'de öldü" },
      { ad: "Şehzade Alaeddin Ali", not: "1443'te öldü" },
      { ad: "II. Mehmed (Fatih)", p: 7 },
      { ad: "Küçük Ahmed", not: "1451'de Fatih'in tahta çıkışında boğduruldu" },
      { ad: "Fatma Hatun" }, { ad: "Hatice Hatun" }
    ],
    kardesler: [
      { ad: "Küçük Mustafa Çelebi", not: "isyan edip öldürüldü (1423)" },
      { ad: "Şehzade Yusuf" }, { ad: "Şehzade Mahmud" },
      { ad: "Selçuk Hatun" }, { ad: "Sultan Hatun" }
    ]
  },
  {
    no: 7, ad: "Fatih Sultan Mehmed", resmi: "II. Mehmed", lakap: "Fatih", donem: "yukselme",
    dogum: "1432-03-30", dogumYeri: "Edirne",
    olum: "1481-05-03", olumYeri: "Gebze (Hünkârçayırı)",
    saltanat: [["1444-08", "1446-09"], ["1451-02-03", "1481-05-03"]],
    anne: "Hüma Hatun", baba: "II. Murad",
    turbe: "İstanbul, Fatih Camii",
    tahtaCikis: "Babası 1444'te tahtı ona bıraktı; 1446'da yeniçeri ayaklanması ve Haçlı tehlikesi üzerine tahttan çekildi. Babasının ölümüyle 1451'de ikinci kez ve kalıcı olarak tahta çıktı.",
    sonu: "olum", olumTuru: "supheli",
    olumNedeni: "Yeni bir sefere çıkarken Gebze yakınlarında, ordugâhta öldü. Nikris (gut) ve şiddetli karın ağrısı çektiği bilinir; hekimi Yakub Paşa tarafından zehirlendiği şüphesi hâlâ tartışılır.",
    ozet: "İstanbul'u fethederek Bizans'a son veren, Osmanlı'yı imparatorluğa dönüştüren hükümdar. Fetihle bir çağ kapandı, yenisi açıldı.",
    basarilar: [
      "İstanbul'u fethetti (29 Mayıs 1453) ve başkent yaptı",
      "Sırbistan (1459), Mora (1460), Trabzon Rum İmparatorluğu (1461) ve Bosna (1463) alındı",
      "Otlukbeli'nde (1473) Akkoyunlu hükümdarı Uzun Hasan'ı yendi",
      "Kırım Hanlığı'nı Osmanlı himayesine aldı (1475); Karamanoğulları'nı ortadan kaldırdı",
      "16 yıllık Venedik savaşını kazançla bitirdi (1479); İtalya'da Otranto'yu aldı (1480)",
      "Kanunname-i Âl-i Osman'ı, Topkapı Sarayı'nı, Rumelihisarı'nı ve Sahn-ı Seman medreselerini yaptırdı",
      "Bilim ve sanatı himaye etti; Venedikli ressam Bellini'yi saraya davet etti"
    ],
    husranlar: [
      "İlk saltanatı (1444–1446) yeniçeri ayaklanmasıyla bitti",
      "Belgrad kuşatmasında (1456) yaralandı, kuşatma başarısız oldu",
      "Rodos kuşatması (1480) başarısız oldu",
      "Boğdan Voyvodası Stefan'a karşı Akdere (Vaslui) yenilgisi (1475)",
      "Kardeş katlini kanunnamesine koyarak sonraki iki yüzyılın kanlı geleneğini meşrulaştırdı"
    ],
    zevceler: [
      { ad: "Gülbahar Hatun", not: "II. Bayezid'in annesi" },
      { ad: "Gülşah Hatun", not: "Şehzade Mustafa'nın annesi" },
      { ad: "Sitti Mükrime Hatun", not: "Dulkadiroğlu prensesi" },
      { ad: "Çiçek Hatun", not: "Cem Sultan'ın annesi" }
    ],
    cocuklar: [
      { ad: "II. Bayezid", p: 8 },
      { ad: "Şehzade Mustafa", not: "Karaman valisi; 1474'te öldü" },
      { ad: "Cem Sultan", not: "taht mücadelesini kaybedip Avrupa'da esir öldü (1495)" },
      { ad: "Gevherhan Hatun" }
    ],
    kardesler: [
      { ad: "Şehzade Ahmed Çelebi" }, { ad: "Şehzade Alaeddin Ali" },
      { ad: "Küçük Ahmed", not: "tahta çıkışında boğduruldu" },
      { ad: "Fatma Hatun" }, { ad: "Hatice Hatun" }
    ]
  },
  {
    no: 8, ad: "II. Bayezid", resmi: "II. Bayezid", lakap: "Veli", donem: "yukselme",
    dogum: "1447-12-03", dogumYeri: "Dimetoka",
    olum: "1512-05-26", olumYeri: "Havsa yakınları (Dimetoka yolu)",
    saltanat: [["1481-05-22", "1512-04-24"]],
    anne: "Gülbahar Hatun", baba: "II. Mehmed",
    turbe: "İstanbul, Bayezid Camii",
    tahtaCikis: "Babasının ölümünün ardından kardeşi Cem Sultan'dan önce İstanbul'a ulaşıp tahta çıktı; Cem'in taht davasını Yenişehir'de (1481) yenerek bastırdı.",
    sonu: "indirildi", olumTuru: "supheli",
    olumNedeni: "Oğlu Selim'in yeniçerilerin desteğiyle tahtı zorla almasından sonra Dimetoka'ya giderken yolda öldü. Zehirlendiği rivayet edilir; kesin değildir.",
    ozet: "Fatih'in yorgun bıraktığı devleti dinlendirdi, hazineyi düzeltti, donanmayı büyüttü. Dindarlığı yüzünden 'Veli' diye anıldı.",
    basarilar: [
      "Kili ve Akkerman'ı alarak (1484) Karadeniz'in kuzey ticaret yollarını denetime aldı",
      "Venedik'e karşı İnebahtı, Modon, Koron ve Navarin'i aldı (1499–1503); donanma güçlendi",
      "1492'de İspanya'dan sürülen Yahudileri İmparatorluğa kabul etti",
      "Edirne'de darüşşifası ile ünlü külliyeyi ve İstanbul'da Bayezid Camii'ni yaptırdı"
    ],
    husranlar: [
      "Kardeşi Cem Sultan Avrupa'da 'koz' olarak tutulduğu için 14 yıl dış politikada eli bağlı kaldı",
      "Memlüklerle savaş (1485–1491) sonuçsuz kaldı",
      "Anadolu'da Şahkulu isyanı (1511) büyük kayıplara yol açtı",
      "Oğulları arasındaki taht kavgası sonunda tahtı oğlu Selim'e bırakmaya zorlandı"
    ],
    zevceler: [
      { ad: "Gülbahar Hatun", not: "I. Selim'in annesi" },
      { ad: "Bülbül Hatun", not: "Şehzade Ahmed'in annesi" },
      { ad: "Şirin Hatun", not: "Şehzade Abdullah'ın annesi" },
      { ad: "Hüsnüşah Hatun", not: "Şehzade Şehinşah'ın annesi" },
      { ad: "Nigar Hatun" }
    ],
    cocuklar: [
      { ad: "Şehzade Ahmed", not: "Yavuz'a karşı savaşta yenilip idam edildi (1513)" },
      { ad: "Şehzade Korkud", not: "Yavuz'un emriyle boğduruldu (1513)" },
      { ad: "I. Selim (Yavuz)", p: 9 },
      { ad: "Şehzade Şehinşah" }, { ad: "Şehzade Abdullah" }, { ad: "Şehzade Alemşah" },
      { ad: "Ayşe Sultan" }, { ad: "Hatice Sultan" }, { ad: "Selçuk Sultan" }
    ],
    kardesler: [
      { ad: "Cem Sultan", not: "taht rakibi; Napoli'de öldü (1495)" },
      { ad: "Şehzade Mustafa", not: "1474'te öldü" },
      { ad: "Gevherhan Hatun" }
    ]
  },
  {
    no: 9, ad: "Yavuz Sultan Selim", resmi: "I. Selim", lakap: "Yavuz", donem: "yukselme",
    dogum: "1470-10-10", dogumYeri: "Amasya",
    olum: "1520-09-22", olumYeri: "Çorlu (Sırtköy)",
    saltanat: [["1512-04-24", "1520-09-22"]],
    anne: "Gülbahar Hatun", baba: "II. Bayezid",
    turbe: "İstanbul, Yavuz Selim Camii",
    tahtaCikis: "Uzun yıllar Trabzon sancakbeyliği yaptı, ardından Kefe ve Semendire'de bulundu. Babasına karşı ayaklandı ve Ağustos 1511'de Çorlu yakınında yenildi, ama yeniçerilerin desteğiyle 1512'de babasını tahttan indirip padişah oldu. Ardından kardeşleri Ahmed ve Korkud'u ve yeğenlerini öldürttü.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Edirne'ye giderken Çorlu yakınlarında, 'şirpençe' denilen ağır bir çıban/şarbon hastalığından öldü (bazı araştırmacılar kanser ya da veba ihtimalini öne sürer).",
    ozet: "Sekiz yıllık kısa saltanatında Osmanlı topraklarını yaklaşık iki katına çıkardı; Mısır'ı ve kutsal şehirleri alarak İslam dünyasının liderliğini üstlendi.",
    basarilar: [
      "Çaldıran'da (1514) Safevi Şahı İsmail'i yendi; Doğu Anadolu ve Tebriz yolu açıldı",
      "Turnadağ'da (1515) Dulkadiroğulları'nı ortadan kaldırdı",
      "Mercidabık (1516) ve Ridaniye (1517) savaşlarıyla Memlük Devleti'ne son verdi; Suriye, Filistin, Mısır ve Hicaz alındı",
      "'Hâdimü'l-Haremeyn' unvanını aldı; halifeliğin Osmanlı'ya geçtiği geleneksel olarak bu sefere bağlanır",
      "Ölümünde hazineyi dolu bıraktı"
    ],
    husranlar: [
      "Tahta çıkmak için babasını indirdi; kardeşlerini ve yeğenlerini öldürttü",
      "Vezirlerini çok sık idam ettirdiği için 'Yavuz'a vezir olasın' sözü beddua olarak kaldı",
      "Hazırladığı Rodos seferini göremeden öldü"
    ],
    zevceler: [
      { ad: "Hafsa Sultan", not: "Kanuni'nin annesi; 'Valide Sultan' unvanını taşıyan ilk kadın" },
      { ad: "Ayşe Hatun", not: "Kırım Hanı Mengli Giray'ın kızı olduğu ileri sürülür (tartışmalı)" }
    ],
    cocuklar: [
      { ad: "I. Süleyman (Kanuni)", p: 10 },
      { ad: "Hatice Sultan" }, { ad: "Fatma Sultan" }, { ad: "Beyhan Sultan" },
      { ad: "Şah Sultan" }, { ad: "Hafize Sultan" }
    ],
    kardesler: [
      { ad: "Şehzade Ahmed", not: "Yenişehir'de yenilip idam edildi (1513)" },
      { ad: "Şehzade Korkud", not: "boğduruldu (1513)" },
      { ad: "Şehzade Şehinşah" }, { ad: "Şehzade Abdullah" }, { ad: "Şehzade Alemşah" }
    ]
  },
  {
    no: 10, ad: "Kanuni Sultan Süleyman", resmi: "I. Süleyman", lakap: "Kanuni · Muhteşem", donem: "yukselme",
    dogum: "1494-11-06", dogumYeri: "Trabzon",
    olum: "1566-09-07", olumYeri: "Zigetvar (Macaristan)",
    saltanat: [["1520-09-30", "1566-09-07"]],
    anne: "Hafsa Sultan", baba: "I. Selim",
    turbe: "İstanbul, Süleymaniye Camii",
    tahtaCikis: "Babasının tek yetişkin oğluydu; Yavuz'un ölümüyle rakipsiz olarak tahta çıktı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "71 yaşında, Zigetvar kuşatması sırasında çadırında öldü (yaşlılık ve hastalık; nikris ve dizanteri anlatılır). Sadrazam Sokullu Mehmed Paşa ölümü, kale düşene ve II. Selim tahta geçene kadar haftalarca gizledi.",
    ozet: "46 yıllık saltanatıyla en uzun hüküm süren padişah. İmparatorluk siyasi, askeri ve kültürel zirvesini onunla yaşadı; Avrupa'da 'Muhteşem', kendi halkı arasında 'Kanuni' diye anıldı.",
    basarilar: [
      "Belgrad (1521) ve Rodos (1522) alındı",
      "Mohaç Meydan Muharebesi'nde (1526) Macar ordusunu yok etti",
      "Irakeyn Seferi'yle Bağdat alındı (1534); Amasya Antlaşması (1555) ile doğu sınırı belirlendi",
      "Barbaros Hayreddin Paşa'nın komutasında Preveze'de (1538) Haçlı donanmasını yendi; Akdeniz bir 'Türk gölü'ne dönüştü",
      "Kanunnameleriyle hukuku düzenledi",
      "Mimar Sinan'a Şehzade ve Süleymaniye camilerini yaptırdı",
      "'Muhibbî' mahlasıyla divan şiiri yazdı"
    ],
    husranlar: [
      "Viyana kuşatması (1529) ve Malta kuşatması (1565) başarısız oldu",
      "Hint Okyanusu'nda Portekiz'e karşı Diu seferi (1538) sonuçsuz kaldı",
      "Yakın dostu ve sadrazamı Pargalı İbrahim Paşa'yı idam ettirdi (1536)",
      "Oğulları Şehzade Mustafa'yı (1553) ve Şehzade Bayezid'i (1561) idam ettirdi",
      "Saray kadınlarının siyasete etkisi onun döneminde başladı"
    ],
    zevceler: [
      { ad: "Mahidevran Sultan", not: "Şehzade Mustafa'nın annesi" },
      { ad: "Hürrem Sultan", not: "resmî nikâhla evlendiği ilk cariye; 'Haseki' unvanı onunla başladı" },
      { ad: "Fülane Hatun", not: "Şehzade Mahmud'un annesi" },
      { ad: "Gülfem Hatun" }
    ],
    cocuklar: [
      { ad: "Şehzade Mahmud", not: "1521'de çocukken öldü" },
      { ad: "Şehzade Mustafa", not: "1553'te babasının emriyle boğduruldu" },
      { ad: "Şehzade Mehmed", not: "1543'te öldü" },
      { ad: "Mihrimah Sultan", not: "Rüstem Paşa'nın eşi" },
      { ad: "II. Selim", p: 11 },
      { ad: "Şehzade Bayezid", not: "isyan edip İran'a sığındı; 1561'de idam edildi" },
      { ad: "Şehzade Cihangir", not: "1553'te öldü" }
    ],
    kardesler: [
      { ad: "Hatice Sultan" }, { ad: "Fatma Sultan" }, { ad: "Beyhan Sultan" },
      { ad: "Şah Sultan" }, { ad: "Hafize Sultan" }
    ]
  },
  {
    no: 11, ad: "II. Selim", resmi: "II. Selim", lakap: "Sarı Selim", donem: "yukselme",
    dogum: "1524-05-28", dogumYeri: "İstanbul",
    olum: "1574-12-15", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1566-09-07", "1574-12-15"]],
    anne: "Hürrem Sultan", baba: "I. Süleyman",
    turbe: "İstanbul, Ayasofya",
    tahtaCikis: "Kardeşleri Mustafa ve Bayezid'in ölümünden sonra tek veliaht kaldı; babası Zigetvar'da ölünce tahta çıktı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Topkapı Sarayı'ndaki hamamda düşüp yaralandı; birkaç gün sonra yükselen ateşle öldü.",
    ozet: "Sefere bizzat çıkmayan ilk padişah. Yönetim büyük ölçüde Sadrazam Sokullu Mehmed Paşa'nın elindeydi.",
    basarilar: [
      "Kıbrıs fethedildi (1571)",
      "Tunus İspanyollardan alındı (1574)",
      "Yemen isyanı bastırıldı",
      "Mimar Sinan'ın 'ustalık eseri' Edirne Selimiye Camii'ni yaptırdı"
    ],
    husranlar: [
      "İnebahtı'da (1571) Osmanlı donanması Haçlı donanmasına yenildi (donanma bir kışta yeniden kuruldu)",
      "Don-Volga kanalı ve Astrahan seferi (1569) başarısız oldu",
      "Sefere çıkmayan ilk padişah oldu; yönetimi sadrazama bıraktı"
    ],
    zevceler: [
      { ad: "Nurbanu Sultan", not: "III. Murad'ın annesi" }
    ],
    cocuklar: [
      { ad: "III. Murad", p: 12 },
      { ad: "İsmihan Sultan", not: "Sokullu Mehmed Paşa'nın eşi" },
      { ad: "Gevherhan Sultan", not: "Piyale Paşa'nın eşi" },
      { ad: "Şah Sultan" }, { ad: "Fatma Sultan" },
      { ad: "Beş şehzade", not: "1574'te III. Murad'ın tahta çıkışında boğduruldu" }
    ],
    kardesler: [
      { ad: "Şehzade Mustafa", not: "1553'te idam edildi" },
      { ad: "Şehzade Bayezid", not: "1561'de idam edildi" },
      { ad: "Şehzade Mehmed" }, { ad: "Şehzade Cihangir" }, { ad: "Mihrimah Sultan" }
    ]
  },
  {
    no: 12, ad: "III. Murad", resmi: "III. Murad", lakap: "", donem: "duraklama",
    dogum: "1546-07-04", dogumYeri: "Manisa",
    olum: "1595-01-16", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1574-12-27", "1595-01-16"]],
    anne: "Nurbanu Sultan", baba: "II. Selim",
    turbe: "İstanbul, Ayasofya",
    tahtaCikis: "Manisa sancakbeyiyken babasının ölümü üzerine İstanbul'a gelip tahta çıktı; beş kardeşi boğduruldu.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Topkapı Sarayı'nda felç geçirerek öldü.",
    ozet: "Doğuda en geniş sınırlara ulaşıldı; ama sarayda kadınların ve gözdelerin etkisi arttı, para değer kaybetti, ordu bozulmaya başladı.",
    basarilar: [
      "Osmanlı-Safevi Savaşı'nı (1578–1590) Ferhad Paşa Antlaşması ile kazandı; Kafkasya, Azerbaycan ve Tebriz alındı",
      "Fas, Vâdi'üs-Seyl zaferiyle (1578) Osmanlı nüfuzuna girdi",
      "İngiltere ile ilişkiler kuruldu, İngiliz tüccarlarına kapitülasyon verildi (1580)",
      "Şehinşahname gibi tezhipli eserlerle saray nakkaşhanesi en parlak dönemini yaşadı"
    ],
    husranlar: [
      "Takiyüddin'in İstanbul Rasathanesi'ni kurulduktan kısa süre sonra yıktırdı (1580)",
      "Akçenin değerinin düşürülmesi Beylerbeyi Vakası'na (1589) — büyük yeniçeri ayaklanmasına — yol açtı",
      "Sokullu'nun öldürülmesinden (1579) sonra rüşvet ve iltimas yayıldı",
      "Habsburglarla 13 yıl sürecek Uzun Savaş başladı (1593); hiç sefere çıkmadı"
    ],
    zevceler: [
      { ad: "Safiye Sultan", not: "III. Mehmed'in annesi" }
    ],
    cocuklar: [
      { ad: "III. Mehmed", p: 13 },
      { ad: "Ayşe Sultan" }, { ad: "Fatma Sultan" }, { ad: "Mihrimah Sultan" }, { ad: "Fahriye Sultan" },
      { ad: "19 şehzade", not: "1595'te III. Mehmed'in tahta çıkışında boğduruldu" }
    ],
    kardesler: [
      { ad: "İsmihan Sultan" }, { ad: "Gevherhan Sultan" }, { ad: "Şah Sultan" }, { ad: "Fatma Sultan" },
      { ad: "Beş kardeşi", not: "tahta çıkışında boğduruldu" }
    ]
  },
  {
    no: 13, ad: "III. Mehmed", resmi: "III. Mehmed", lakap: "Eğri Fatihi", donem: "duraklama",
    dogum: "1566-05-26", dogumYeri: "Manisa",
    olum: "1603-12-22", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1595-01-16", "1603-12-22"]],
    anne: "Safiye Sultan", baba: "III. Murad",
    turbe: "İstanbul, Ayasofya",
    tahtaCikis: "Manisa'dan gelerek babasının yerine geçti. Tahta çıktığı gün 19 kardeşi boğduruldu — Osmanlı tarihinin en kalabalık kardeş katli.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Tebriz'in düşüş haberleriyle sarsılmıştı; birkaç gün içinde ağırlaşan bir hastalıkla 37 yaşında öldü. Kaynaklar kalp krizi, inme ya da veba ihtimallerini sayar.",
    ozet: "Sancağa çıkan son padişah. Kanuni'den sonra sefere bizzat katılan ilk padişah olarak Eğri'yi aldı.",
    basarilar: [
      "Eğri Kalesi'ni aldı ve Haçova Meydan Muharebesi'ni (1596) kazandı",
      "Kanuni'den sonra orduya bizzat komuta eden ilk padişah oldu"
    ],
    husranlar: [
      "Tahta çıkışında 19 kardeşini boğdurdu",
      "Celali isyanları Anadolu'yu kasıp kavurdu (Karayazıcı, Deli Hasan)",
      "Oğlu Şehzade Mahmud'u isyan şüphesiyle idam ettirdi (1603)",
      "Safeviler Tebriz'i geri aldı (1603)"
    ],
    zevceler: [
      { ad: "Handan Sultan", not: "I. Ahmed'in annesi" },
      { ad: "Halime Sultan", not: "I. Mustafa'nın annesi" }
    ],
    cocuklar: [
      { ad: "Şehzade Mahmud", not: "1603'te babasının emriyle boğduruldu" },
      { ad: "Şehzade Selim", not: "çocukken öldü" },
      { ad: "I. Ahmed", p: 14 },
      { ad: "I. Mustafa", p: 15 }
    ],
    kardesler: [
      { ad: "19 erkek kardeş", not: "tahta çıkışında boğduruldu" },
      { ad: "Ayşe Sultan" }, { ad: "Fatma Sultan" }, { ad: "Mihrimah Sultan" }
    ]
  },
  {
    no: 14, ad: "I. Ahmed", resmi: "I. Ahmed", lakap: "Bahtî (mahlası)", donem: "duraklama",
    dogum: "1590-04-18", dogumYeri: "Manisa",
    olum: "1617-11-22", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1603-12-22", "1617-11-22"]],
    anne: "Handan Sultan", baba: "III. Mehmed",
    turbe: "İstanbul, Sultanahmet Camii",
    tahtaCikis: "13 yaşında tahta çıktı — sancağa çıkmadan, çocuk yaşta padişah olan ilk hükümdar. Kardeşi Mustafa'yı öldürtmedi.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "27 yaşında tifüsten (lekeli humma) öldü.",
    ozet: "Kardeş katlini fiilen durdurup tahtı 'hanedanın en yaşlı erkeğine' (ekber-i erşed) bırakma geleneğini başlattı; Sultanahmet Camii'ni yaptırdı.",
    basarilar: [
      "Zitvatorok Antlaşması (1606) ile Habsburglarla 13 yıllık Uzun Savaş'ı bitirdi",
      "Kuyucu Murad Paşa eliyle Celali isyanlarını bastırdı",
      "Sultanahmet (Mavi) Camii'ni yaptırdı (1609–1617)",
      "Kardeşini öldürtmeyerek ekber-i erşed (en yaşlı hanedan üyesi) usulüne geçişi başlattı"
    ],
    husranlar: [
      "Zitvatorok'ta Habsburg imparatoru Osmanlı padişahına eşit sayıldı — prestij kaybı",
      "Safevilere karşı doğuda kayıplar verildi; Nasuh Paşa Antlaşması (1612) ile toprak geri verildi",
      "Erken ölümü, akli rahatsızlığı olan kardeşi Mustafa'nın tahta çıkmasına yol açtı"
    ],
    zevceler: [
      { ad: "Kösem Sultan", not: "IV. Murad ve İbrahim'in annesi; tarihin en güçlü valide sultanlarından" },
      { ad: "Mahfiruz Hatun", not: "II. Osman'ın annesi" }
    ],
    cocuklar: [
      { ad: "II. Osman (Genç Osman)", p: 16 },
      { ad: "IV. Murad", p: 17 },
      { ad: "İbrahim", p: 18 },
      { ad: "Şehzade Mehmed", not: "1621'de II. Osman'ın emriyle boğduruldu" },
      { ad: "Şehzade Bayezid", not: "1635'te IV. Murad'ın emriyle idam edildi" },
      { ad: "Şehzade Kasım", not: "1638'de IV. Murad'ın emriyle idam edildi" },
      { ad: "Ayşe Sultan" }, { ad: "Fatma Sultan" }, { ad: "Gevherhan Sultan" }
    ],
    kardesler: [
      { ad: "I. Mustafa", p: 15 },
      { ad: "Şehzade Mahmud", not: "1603'te idam edildi" },
      { ad: "Şehzade Selim" }
    ]
  },
  {
    no: 15, ad: "I. Mustafa", resmi: "I. Mustafa", lakap: "Deli Mustafa", donem: "duraklama",
    dogum: "~1591", dogumYeri: "Manisa",
    olum: "1639-01-20", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1617-11-22", "1618-02-26"], ["1622-05-19", "1623-09-10"]],
    anne: "Halime Sultan", baba: "III. Mehmed",
    turbe: "İstanbul, Ayasofya",
    tahtaCikis: "Ağabeyi I. Ahmed'in ölümüyle, ekber-i erşed usulüyle tahta çıkan ilk padişah oldu. İkinci kez II. Osman'ı deviren yeniçerilerce tahta getirildi.",
    sonu: "indirildi", olumTuru: "dogal",
    olumNedeni: "İkinci kez tahttan indirildikten sonra 15 yıl sarayda kapalı yaşadı ve orada öldü. Sara (epilepsi) hastası olduğu kaydedilir.",
    ozet: "Akli dengesi yerinde olmadığı için iki kez tahttan indirildi; yönetimi devlet adamları ve annesi yürüttü.",
    basarilar: [
      "Ekber-i erşed usulüyle tahta çıkan ilk padişah — kardeş katlinin sona ermesinin ilk somut adımı"
    ],
    husranlar: [
      "İlk saltanatı 96 gün sürdü; akli rahatsızlığı nedeniyle indirildi",
      "İkinci saltanatı, Genç Osman'ın öldürülmesi ve Abaza Mehmed Paşa isyanıyla kaos içinde geçti",
      "Hiç çocuğu olmadı"
    ],
    zevceler: [],
    cocuklar: [],
    kardesler: [
      { ad: "I. Ahmed", p: 14 },
      { ad: "Şehzade Mahmud", not: "1603'te idam edildi" },
      { ad: "Şehzade Selim" }
    ]
  },
  {
    no: 16, ad: "Genç Osman", resmi: "II. Osman", lakap: "Genç", donem: "duraklama",
    dogum: "1604-11-03", dogumYeri: "İstanbul",
    olum: "1622-05-20", olumYeri: "İstanbul (Yedikule Zindanı)",
    saltanat: [["1618-02-26", "1622-05-19"]],
    anne: "Mahfiruz Hatun", baba: "I. Ahmed",
    turbe: "İstanbul, Sultanahmet Camii",
    tahtaCikis: "Amcası I. Mustafa'nın akli rahatsızlığı nedeniyle indirilmesi üzerine 13 yaşında tahta çıkarıldı.",
    sonu: "indirildi", olumTuru: "oldurulme",
    olumNedeni: "Yeniçeri ayaklanmasıyla (Haile-i Osmaniye) tahttan indirildi; ertesi gün Yedikule Zindanı'nda boğularak öldürüldü. Kulları tarafından öldürülen ilk padişahtır.",
    ozet: "Yeniçeri Ocağı'nın bozulduğunu görüp köklü değişiklik planlayan ilk genç ıslahatçı padişah. Planı ortaya çıkınca canıyla ödedi.",
    basarilar: [
      "Yeniçeri Ocağı'nın yerine Anadolu'dan yeni bir ordu kurmayı düşünen ilk ıslahatçı padişah",
      "Hotin Seferi (1621) sonunda Lehistan'la Hotin Antlaşması imzalandı"
    ],
    husranlar: [
      "Hotin Kalesi alınamadı; yenilgiden yeniçerileri sorumlu tuttu",
      "Hac bahanesiyle Anadolu'ya geçme planı ortaya çıkınca isyan patladı",
      "Tahttan indirilip öldürüldü — 17 yaşında",
      "Sefere çıkmadan önce kardeşi Şehzade Mehmed'i boğdurdu (1621)"
    ],
    zevceler: [
      { ad: "Akile Hatun", not: "Şeyhülislam Hocazade Esad Efendi'nin kızı" },
      { ad: "Meylişah Hatun" }, { ad: "Ayşe Hatun" }
    ],
    cocuklar: [
      { ad: "Şehzade Ömer", not: "bebekken öldü" },
      { ad: "Şehzade Mustafa", not: "ikiz; babasının ölümünden sonra doğdu, bebekken öldü" },
      { ad: "Zeynep Sultan", not: "ikiz; babasının ölümünden sonra doğdu, bebekken öldü" }
    ],
    kardesler: [
      { ad: "IV. Murad", p: 17 },
      { ad: "İbrahim", p: 18 },
      { ad: "Şehzade Mehmed", not: "1621'de onun emriyle boğduruldu" },
      { ad: "Şehzade Bayezid" }, { ad: "Şehzade Kasım" },
      { ad: "Ayşe Sultan" }, { ad: "Fatma Sultan" }
    ]
  },
  {
    no: 17, ad: "IV. Murad", resmi: "IV. Murad", lakap: "Bağdat Fatihi", donem: "duraklama",
    dogum: "1612-07-27", dogumYeri: "İstanbul",
    olum: "1640-02-08", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1623-09-10", "1640-02-08"]],
    anne: "Kösem Sultan", baba: "I. Ahmed",
    turbe: "İstanbul, Sultanahmet Camii",
    tahtaCikis: "I. Mustafa'nın ikinci kez indirilmesinin ardından 11 yaşında tahta çıktı. İlk dokuz yıl yönetim annesi Kösem Sultan'ın naibeliğindeydi.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "27 yaşında nikris (gut) ve karaciğer hastalığından (siroz) öldü.",
    ozet: "Sert ve korkulan bir hükümdar. Otoriteyi kanlı önlemlerle yeniden kurdu; Bağdat'ı geri alarak bugünkü Türkiye-İran sınırının temelini attı.",
    basarilar: [
      "Revan (1635) ve Bağdat (1638) seferlerine bizzat katıldı; Revan ertesi yıl yeniden kaybedildi, Bağdat kalıcı olarak geri alındı",
      "Kasr-ı Şirin Antlaşması (1639) ile bugünkü Türkiye-İran sınırının temeli atıldı",
      "Sipahi ve yeniçeri zorbalarını sindirerek merkezi otoriteyi yeniden kurdu",
      "Koçi Bey'den devletin bozulma nedenlerini anlatan risaleyi istedi",
      "Topkapı'da Revan ve Bağdat köşklerini yaptırdı"
    ],
    husranlar: [
      "Çocukluğunda Bağdat Safevilere kaptırıldı (1624)",
      "Kardeşleri Bayezid, Süleyman ve Kasım'ı idam ettirdi",
      "Tütün ve kahve yasaklarını idam cezalarıyla uyguladı",
      "Hiçbir oğlu yaşamadı; ölümüyle hanedan tek bir erkeğe — kardeşi İbrahim'e — kaldı"
    ],
    zevceler: [
      { ad: "Ayşe Sultan", not: "haseki" }
    ],
    cocuklar: [
      { ad: "Kaya Sultan", not: "Melek Ahmed Paşa'nın eşi" },
      { ad: "Şehzadeler", not: "hiçbiri çocukluk çağını atlatamadı" }
    ],
    kardesler: [
      { ad: "II. Osman (Genç Osman)", p: 16 },
      { ad: "İbrahim", p: 18 },
      { ad: "Şehzade Bayezid", not: "1635'te idam edildi" },
      { ad: "Şehzade Süleyman", not: "1635'te idam edildi" },
      { ad: "Şehzade Kasım", not: "1638'de idam edildi" }
    ]
  },
  {
    no: 18, ad: "Sultan İbrahim", resmi: "İbrahim", lakap: "Deli İbrahim", donem: "duraklama",
    dogum: "1615-11-05", dogumYeri: "İstanbul",
    olum: "1648-08-18", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1640-02-09", "1648-08-08"]],
    anne: "Kösem Sultan", baba: "I. Ahmed",
    turbe: "İstanbul, Ayasofya",
    tahtaCikis: "Ağabeyi IV. Murad'ın ölümüyle hanedanın hayattaki tek erkeği olarak tahta çıktı. Yıllarca idam edilme korkusuyla kafeste yaşamıştı.",
    sonu: "indirildi", olumTuru: "oldurulme",
    olumNedeni: "Ulema ve yeniçerilerin ortak hareketiyle tahttan indirildi; on gün sonra şeyhülislam fetvasıyla boğularak öldürüldü.",
    ozet: "Ruhsal sorunları ve saray israfıyla anılır. İlk yıllarda Sadrazam Kemankeş Kara Mustafa Paşa'nın mali reformlarıyla devlet toparlandı.",
    basarilar: [
      "Kemankeş Kara Mustafa Paşa'nın sadrazamlığında bütçe dengelendi, akçe düzeltildi",
      "Azak Kalesi Kazaklardan geri alındı (1642)",
      "Girit seferi başladı, Hanya alındı (1645)"
    ],
    husranlar: [
      "Başarılı sadrazamı Kemankeş Kara Mustafa Paşa'yı idam ettirdi (1644)",
      "Saray israfı ve gözdelerin etkisi hazineyi tüketti",
      "Girit savaşı 24 yıl sürecek bir yük hâline geldi; Venedik Çanakkale Boğazı'nı abluka altına aldı",
      "Tahttan indirilip öldürüldü"
    ],
    zevceler: [
      { ad: "Turhan Hatice Sultan", not: "IV. Mehmed'in annesi" },
      { ad: "Saliha Dilaşub Sultan", not: "II. Süleyman'ın annesi" },
      { ad: "Muazzez Sultan", not: "II. Ahmed'in annesi" },
      { ad: "Telli Hümaşah Sultan", not: "resmî nikâhla evlendi" }
    ],
    cocuklar: [
      { ad: "IV. Mehmed (Avcı)", p: 19 },
      { ad: "II. Süleyman", p: 20 },
      { ad: "II. Ahmed", p: 21 },
      { ad: "Gevherhan Sultan" }, { ad: "Beyhan Sultan" }
    ],
    kardesler: [
      { ad: "II. Osman (Genç Osman)", p: 16 },
      { ad: "IV. Murad", p: 17 },
      { ad: "Şehzade Bayezid" }, { ad: "Şehzade Süleyman" }, { ad: "Şehzade Kasım" }
    ]
  },
  {
    no: 19, ad: "Avcı Mehmed", resmi: "IV. Mehmed", lakap: "Avcı", donem: "duraklama",
    dogum: "1642-01-02", dogumYeri: "İstanbul",
    olum: "1693-01-06", olumYeri: "Edirne",
    saltanat: [["1648-08-08", "1687-11-08"]],
    anne: "Turhan Hatice Sultan", baba: "İbrahim",
    turbe: "İstanbul, Yeni Cami (Turhan Sultan Türbesi)",
    tahtaCikis: "Babası İbrahim'in tahttan indirilmesiyle 6 yaşında padişah oldu. Büyükannesi Kösem ile annesi Turhan arasındaki iktidar kavgası Kösem'in öldürülmesiyle (1651) bitti.",
    sonu: "indirildi", olumTuru: "dogal",
    olumNedeni: "1687'de ordunun isyanıyla tahttan indirildi; Edirne Sarayı'nda gözetim altında yaşadı ve orada hastalanarak öldü.",
    ozet: "39 yıllık saltanatıyla en uzun hüküm süren ikinci padişah. Köprülüler devrinde imparatorluk batıda en geniş sınırlarına ulaştı, ama II. Viyana bozgunu büyük çözülmeyi başlattı.",
    basarilar: [
      "Köprülü Mehmed Paşa'yı (1656) sadrazam yaparak otoriteyi yeniden kurdu",
      "Girit'in fethi Kandiye'nin alınmasıyla tamamlandı (1669)",
      "Uyvar alındı (1663); Bucaş Antlaşması (1672) ile Podolya kazanıldı — batıda en geniş sınırlar",
      "Annesi Turhan Sultan döneminde Yeni Cami tamamlandı"
    ],
    husranlar: [
      "II. Viyana Kuşatması (1683) bozgunla bitti; Kutsal İttifak savaşları başladı",
      "Budin (1686) kaybedildi; Mohaç'ta (1687) ağır yenilgi alındı",
      "Ava düşkünlüğü yüzünden devlet işlerini sadrazamlara bıraktığı eleştirildi",
      "Yenilgiler üzerine ordu ayaklandı ve tahttan indirildi"
    ],
    zevceler: [
      { ad: "Gülnuş Emetullah Sultan", not: "II. Mustafa ve III. Ahmed'in annesi" }
    ],
    cocuklar: [
      { ad: "II. Mustafa", p: 22 },
      { ad: "III. Ahmed", p: 23 },
      { ad: "Hatice Sultan" }, { ad: "Fatma Sultan" }
    ],
    kardesler: [
      { ad: "II. Süleyman", p: 20 },
      { ad: "II. Ahmed", p: 21 },
      { ad: "Gevherhan Sultan" }, { ad: "Beyhan Sultan" }
    ]
  },
  {
    no: 20, ad: "II. Süleyman", resmi: "II. Süleyman", lakap: "", donem: "duraklama",
    dogum: "1642-04-15", dogumYeri: "İstanbul",
    olum: "1691-06-22", olumYeri: "Edirne",
    saltanat: [["1687-11-08", "1691-06-22"]],
    anne: "Saliha Dilaşub Sultan", baba: "İbrahim",
    turbe: "İstanbul, Süleymaniye Camii (Kanuni Türbesi)",
    tahtaCikis: "Ağabeyi IV. Mehmed'in indirilmesiyle, yaklaşık 40 yıl sarayda kapalı yaşadıktan sonra 45 yaşında tahta çıktı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Edirne'de su toplaması (istiskâ/ödem) hastalığından öldü.",
    ozet: "Kutsal İttifak savaşlarının en ağır döneminde tahta çıktı; Köprülüzade Fazıl Mustafa Paşa ile toparlanma denedi.",
    basarilar: [
      "Köprülüzade Fazıl Mustafa Paşa'yı sadrazam yaptı",
      "Niş ve Belgrad geri alındı (1690)"
    ],
    husranlar: [
      "Tahta çıkışında İstanbul'da büyük asker zorbalığı yaşandı",
      "Belgrad 1688'de kaybedildi",
      "Çocuğu olmadı"
    ],
    zevceler: [
      { ad: "Hatice Kadın" }, { ad: "Behzad Kadın" }, { ad: "İvaz Kadın" },
      { ad: "Süğlün Kadın" }, { ad: "Şehsuvar Kadın" }, { ad: "Zeyneb Kadın" }
    ],
    cocuklar: [],
    kardesler: [
      { ad: "IV. Mehmed (Avcı)", p: 19 },
      { ad: "II. Ahmed", p: 21 }
    ]
  },
  {
    no: 21, ad: "II. Ahmed", resmi: "II. Ahmed", lakap: "", donem: "duraklama",
    dogum: "1643-02-25", dogumYeri: "İstanbul",
    olum: "1695-02-06", olumYeri: "Edirne",
    saltanat: [["1691-06-22", "1695-02-06"]],
    anne: "Muazzez Sultan", baba: "İbrahim",
    turbe: "İstanbul, Süleymaniye Camii (Kanuni Türbesi)",
    tahtaCikis: "Ağabeyi II. Süleyman'ın ölümüyle, 48 yaşında tahta çıktı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Edirne'de su toplaması (istiskâ/ödem) hastalığından öldü.",
    ozet: "Kısa saltanatı Kutsal İttifak savaşlarının yenilgileriyle geçti; mali alanda malikâne sistemini başlattı.",
    basarilar: [
      "Vergilerin ömür boyu iltizama verildiği malikâne sistemine geçildi (1695)"
    ],
    husranlar: [
      "Salankamen yenilgisi (1691); Sadrazam Köprülüzade Fazıl Mustafa Paşa savaşta öldü",
      "Sakız Adası Venediklilere kaptırıldı (1694)"
    ],
    zevceler: [
      { ad: "Rabia Sultan", not: "haseki" }
    ],
    cocuklar: [
      { ad: "Şehzade İbrahim", not: "ikiz" },
      { ad: "Şehzade Selim", not: "ikiz; küçük yaşta öldü" }
    ],
    kardesler: [
      { ad: "IV. Mehmed (Avcı)", p: 19 },
      { ad: "II. Süleyman", p: 20 }
    ]
  },
  {
    no: 22, ad: "II. Mustafa", resmi: "II. Mustafa", lakap: "", donem: "duraklama",
    dogum: "1664-02-06", dogumYeri: "Edirne",
    olum: "1703-12-29", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1695-02-06", "1703-08-22"]],
    anne: "Gülnuş Emetullah Sultan", baba: "IV. Mehmed",
    turbe: "İstanbul, Yeni Cami",
    tahtaCikis: "Amcası II. Ahmed'in ölümüyle tahta çıktı. İlk fermanında sefere bizzat çıkacağını ilan etti.",
    sonu: "indirildi", olumTuru: "dogal",
    olumNedeni: "Edirne Vakası (1703) ile tahttan indirildi; dört ay sonra Topkapı'da hastalıktan öldü.",
    ozet: "Kayıpları geri almak için orduya bizzat komuta etti, ama Zenta bozgunu ve Karlofça Antlaşması Osmanlı'nın ilk büyük toprak kaybını getirdi.",
    basarilar: [
      "Sefere bizzat çıktı; Lugos zaferini (1695) kazandı",
      "Sakız Adası geri alındı (1695)",
      "Amcazade Hüseyin Paşa ile Karlofça sonrası ıslahat girişimleri başladı"
    ],
    husranlar: [
      "Azak Ruslara kaptırıldı (1696)",
      "Zenta'da (1697) Prens Eugen'e ağır yenilgi alındı",
      "Karlofça Antlaşması (1699): Macaristan, Erdel, Podolya ve Mora kaybedildi — ilk büyük toprak kaybı",
      "Şeyhülislam Feyzullah Efendi'nin nüfuzu Edirne Vakası'na yol açtı ve tahttan indirildi"
    ],
    zevceler: [
      { ad: "Saliha Sultan", not: "I. Mahmud'un annesi" },
      { ad: "Şehsuvar Sultan", not: "III. Osman'ın annesi" },
      { ad: "Alicenab Kadın" }
    ],
    cocuklar: [
      { ad: "I. Mahmud", p: 24 },
      { ad: "III. Osman", p: 25 },
      { ad: "Ayşe Sultan" }, { ad: "Emetullah Sultan" }, { ad: "Safiye Sultan" }
    ],
    kardesler: [
      { ad: "III. Ahmed", p: 23 },
      { ad: "Hatice Sultan" }, { ad: "Fatma Sultan" }
    ]
  },
  {
    no: 23, ad: "III. Ahmed", resmi: "III. Ahmed", lakap: "", donem: "gerileme",
    dogum: "1673-12-30", dogumYeri: "Hacıoğlu Pazarcığı (bugün Dobriç, Bulgaristan)",
    olum: "1736-07-01", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1703-08-22", "1730-10-01"]],
    anne: "Gülnuş Emetullah Sultan", baba: "IV. Mehmed",
    turbe: "İstanbul, Yeni Cami",
    tahtaCikis: "Edirne Vakası'yla ağabeyi II. Mustafa'nın indirilmesi üzerine tahta çıkarıldı.",
    sonu: "indirildi", olumTuru: "dogal",
    olumNedeni: "Patrona Halil İsyanı'yla (1730) tahttan indirildi; altı yıl sonra Topkapı'da hastalıktan öldü.",
    ozet: "Lale Devri'nin padişahı. Prut'ta Rusya'yı köşeye sıkıştırdı; matbaa, ilk elçilikler ve Batı'ya açılan kapılar onun döneminde geldi.",
    basarilar: [
      "Prut Savaşı'nda (1711) Çar I. Petro'yu kuşattı; Azak geri alındı",
      "Mora Venedik'ten geri alındı (1715)",
      "Lale Devri (1718–1730): İbrahim Müteferrika'nın matbaası (1727), Paris'e Yirmisekiz Mehmed Çelebi elçiliği, ilk itfaiye (tulumbacılar)",
      "III. Ahmed Çeşmesi ve Sadabad; hattat olarak da tanınır"
    ],
    husranlar: [
      "Petervaradin yenilgisi (1716) ve Pasarofça Antlaşması (1718) ile Belgrad ve Sırbistan'ın kuzeyi kaybedildi",
      "Lale Devri'nin saray eğlenceleri halkta öfke yarattı",
      "İran'daki kayıplar üzerine Patrona Halil İsyanı patladı; Damat İbrahim Paşa öldürüldü, padişah indirildi"
    ],
    zevceler: [
      { ad: "Mihrişah Kadın", not: "III. Mustafa'nın annesi" },
      { ad: "Rabia Şermi Kadın", not: "I. Abdülhamid'in annesi" },
      { ad: "Emetullah Kadın" }
    ],
    cocuklar: [
      { ad: "III. Mustafa", p: 26 },
      { ad: "I. Abdülhamid", p: 27 },
      { ad: "Fatma Sultan", not: "Nevşehirli Damat İbrahim Paşa'nın eşi" },
      { ad: "Saliha Sultan" }, { ad: "Zeynep Sultan" }, { ad: "Esma Sultan" }
    ],
    kardesler: [
      { ad: "II. Mustafa", p: 22 },
      { ad: "Hatice Sultan" }, { ad: "Fatma Sultan" }
    ]
  },
  {
    no: 24, ad: "I. Mahmud", resmi: "I. Mahmud", lakap: "Kambur", donem: "gerileme",
    dogum: "1696-08-02", dogumYeri: "Edirne",
    olum: "1754-12-13", olumYeri: "İstanbul",
    saltanat: [["1730-10-01", "1754-12-13"]],
    anne: "Saliha Sultan", baba: "II. Mustafa",
    turbe: "İstanbul, Yeni Cami",
    tahtaCikis: "Patrona Halil İsyanı'yla amcası III. Ahmed'in indirilmesi üzerine isyancılarca tahta çıkarıldı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Cuma namazından dönerken at üzerinde fenalaşıp öldü.",
    ozet: "İsyanı bastırıp düzeni kurdu; Belgrad'ı geri alan son kazançlı barışı imzaladı ve Batı tarzı askeri ıslahatı başlattı.",
    basarilar: [
      "Patrona Halil ve elebaşılarını ortadan kaldırarak düzeni sağladı (1730–1731)",
      "Belgrad Antlaşması (1739) ile Belgrad ve Sırbistan geri alındı — Osmanlı'nın son kazançlı barışı",
      "Humbaracı Ahmed Paşa (Comte de Bonneval) ile Humbaracı Ocağı ve Hendesehane kuruldu",
      "Nuruosmaniye Camii'nin yapımını başlattı; İstanbul'da birçok kütüphane kurdu"
    ],
    husranlar: [
      "İran'da Nadir Şah ile uzun ve yıpratıcı savaşlar yapıldı",
      "Tahta isyancıların eliyle çıktı; ilk aylar Patrona Halil'in gölgesinde geçti",
      "Çocuğu olmadı"
    ],
    zevceler: [
      { ad: "Ayşe Kadın" }, { ad: "Hatem Kadın" }
    ],
    cocuklar: [],
    kardesler: [
      { ad: "III. Osman", p: 25 },
      { ad: "Ayşe Sultan" }, { ad: "Emetullah Sultan" }, { ad: "Safiye Sultan" }
    ]
  },
  {
    no: 25, ad: "III. Osman", resmi: "III. Osman", lakap: "", donem: "gerileme",
    dogum: "1699-01-02", dogumYeri: "Edirne",
    olum: "1757-10-30", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1754-12-13", "1757-10-30"]],
    anne: "Şehsuvar Sultan", baba: "II. Mustafa",
    turbe: "İstanbul, Yeni Cami",
    tahtaCikis: "Ağabeyi I. Mahmud'un ölümüyle, 50 yılı aşkın kafes hayatından sonra 55 yaşında tahta çıktı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Topkapı Sarayı'nda hastalıktan öldü.",
    ozet: "Kısa ve huzursuz bir saltanat: üç yılda sık sık sadrazam değiştirdi.",
    basarilar: [
      "Nuruosmaniye Camii'ni tamamlattı (1755) — Osmanlı barok mimarisinin ilk büyük örneği"
    ],
    husranlar: [
      "Üç yılda yedi kez sadrazam değiştirdi",
      "Büyük Cibali yangını (1756) İstanbul'un geniş bir bölümünü yaktı",
      "Gayrimüslimlere sert kıyafet yasakları getirdi",
      "Çocuğu olmadı"
    ],
    zevceler: [
      { ad: "Leyla Kadın" }, { ad: "Zevki Kadın" }, { ad: "Emine Ferhunde Kadın" }
    ],
    cocuklar: [],
    kardesler: [
      { ad: "I. Mahmud", p: 24 },
      { ad: "Ayşe Sultan" }, { ad: "Emetullah Sultan" }
    ]
  },
  {
    no: 26, ad: "III. Mustafa", resmi: "III. Mustafa", lakap: "", donem: "gerileme",
    dogum: "1717-01-28", dogumYeri: "Edirne",
    olum: "1774-01-21", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1757-10-30", "1774-01-21"]],
    anne: "Mihrişah Kadın", baba: "III. Ahmed",
    turbe: "İstanbul, Laleli Camii",
    tahtaCikis: "Kuzeni III. Osman'ın ölümüyle tahta çıktı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Rusya ile savaş sürerken, ağır hastalık (kalp rahatsızlığı olduğu kaydedilir) sonucu öldü.",
    ozet: "Islahatın gerekliliğini gören, ama yıkıcı 1768–1774 Rus savaşının içinde ölen padişah.",
    basarilar: [
      "Koca Ragıp Paşa'nın sadrazamlığında mali düzen ve barış dönemi",
      "Deniz Mühendishanesi'nin (Mühendishane-i Bahrî-i Hümayun, 1773) temeli atıldı",
      "Baron de Tott ile süratçi (hafif topçu) birlikleri kuruldu",
      "Laleli Camii'ni yaptırdı"
    ],
    husranlar: [
      "Osmanlı-Rus Savaşı (1768–1774): Çeşme'de (1770) Osmanlı donanması yakıldı",
      "Kartal (Kagul) Muharebesi'nde (1770) ağır yenilgi",
      "Kırım Ruslar tarafından işgal edildi (1771)"
    ],
    zevceler: [
      { ad: "Mihrişah Sultan", not: "III. Selim'in annesi" },
      { ad: "Adilşah Kadın" }, { ad: "Aynülhayat Kadın" }
    ],
    cocuklar: [
      { ad: "III. Selim", p: 28 },
      { ad: "Hibetullah Sultan" }, { ad: "Şah Sultan" }, { ad: "Beyhan Sultan" }, { ad: "Hatice Sultan" }
    ],
    kardesler: [
      { ad: "I. Abdülhamid", p: 27 },
      { ad: "Saliha Sultan" }, { ad: "Zeynep Sultan" }, { ad: "Esma Sultan" }
    ]
  },
  {
    no: 27, ad: "I. Abdülhamid", resmi: "I. Abdülhamid", lakap: "", donem: "gerileme",
    dogum: "1725-03-20", dogumYeri: "İstanbul",
    olum: "1789-04-07", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1774-01-21", "1789-04-07"]],
    anne: "Rabia Şermi Kadın", baba: "III. Ahmed",
    turbe: "İstanbul, Bahçekapı (I. Abdülhamid Türbesi)",
    tahtaCikis: "Ağabeyi III. Mustafa'nın ölümüyle, 43 yıl kafes hayatından sonra 48 yaşında tahta çıktı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Özi Kalesi'nin düşüşü ve ardından yaşanan katliam haberiyle derinden sarsıldı; kısa süre sonra inme geçirerek öldü.",
    ozet: "Tahta çıktığı yıl imzalanan Küçük Kaynarca Antlaşması ile Kırım elden çıktı. Halife unvanı onun döneminde uluslararası bir antlaşmada ilk kez siyasi araç olarak kullanıldı.",
    basarilar: [
      "Küçük Kaynarca'da Kırım Müslümanları üzerindeki dinî otorite 'halife' sıfatıyla korundu",
      "Gazi Hasan Paşa ile donanma ve Halil Hamid Paşa ile ordu ıslahatı denendi",
      "Beylerbeyi Camii ve Bahçekapı'daki külliyesini yaptırdı"
    ],
    husranlar: [
      "Küçük Kaynarca Antlaşması (1774): Kırım bağımsız oldu, Rusya'ya Ortodokslar üzerinde koruyuculuk bahanesi verildi, ilk kez savaş tazminatı ödendi",
      "Kırım Rusya tarafından ilhak edildi (1783) — Müslüman nüfuslu ilk büyük toprak kaybı",
      "Özi Kalesi Ruslara düştü (1788)"
    ],
    zevceler: [
      { ad: "Nakşidil Sultan", not: "II. Mahmud'un annesi" },
      { ad: "Sineperver Sultan", not: "IV. Mustafa'nın annesi" },
      { ad: "Ruhşah Kadın" }
    ],
    cocuklar: [
      { ad: "IV. Mustafa", p: 29 },
      { ad: "II. Mahmud", p: 30 },
      { ad: "Esma Sultan" }, { ad: "Şehzade Mehmed", not: "küçük yaşta öldü" }
    ],
    kardesler: [
      { ad: "III. Mustafa", p: 26 },
      { ad: "Saliha Sultan" }, { ad: "Zeynep Sultan" }, { ad: "Esma Sultan" }
    ]
  },
  {
    no: 28, ad: "III. Selim", resmi: "III. Selim", lakap: "İlhâmî (mahlası)", donem: "dagilma",
    dogum: "1761-12-24", dogumYeri: "İstanbul",
    olum: "1808-07-28", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1789-04-07", "1807-05-29"]],
    anne: "Mihrişah Sultan", baba: "III. Mustafa",
    turbe: "İstanbul, Laleli Camii (III. Mustafa Türbesi)",
    tahtaCikis: "Amcası I. Abdülhamid'in ölümüyle tahta çıktı. Veliahtken bile Fransa kralıyla yazışarak ıslahat fikirleri geliştirmişti.",
    sonu: "indirildi", olumTuru: "oldurulme",
    olumNedeni: "Kabakçı Mustafa İsyanı'yla (1807) tahttan indirildi. Alemdar Mustafa Paşa onu yeniden tahta çıkarmak için saraya girince, IV. Mustafa'nın emriyle Topkapı'da öldürüldü.",
    ozet: "Nizam-ı Cedid adıyla kapsamlı ıslahatı başlatan padişah. Batı tarzı ordu, daimi elçilikler ve mühendis okulları onunla geldi; bedelini canıyla ödedi.",
    basarilar: [
      "Nizam-ı Cedid ordusunu kurdu (1793)",
      "Londra, Paris, Viyana ve Berlin'de ilk daimi elçilikleri açtı",
      "Mühendishane-i Berrî-i Hümayun'u kurdu (1795)",
      "Napolyon'un Mısır işgaline karşı Akka savunması (1799) ve Mısır'ın geri alınması (1801)",
      "Bestekârdı: Sûzidilârâ makamını terkip etti, 'İlhâmî' mahlasıyla şiir yazdı"
    ],
    husranlar: [
      "Yaş Antlaşması (1792) ile Kırım'ın Rusya'ya ait olduğu kabul edildi",
      "Mısır Fransızlarca işgal edildi (1798); Sırp isyanı başladı (1804)",
      "Kabakçı Mustafa İsyanı ile Nizam-ı Cedid kaldırıldı, kendisi tahttan indirildi",
      "Sarayda öldürüldü; çocuğu olmadı"
    ],
    zevceler: [
      { ad: "Nefizar Kadın" }, { ad: "Afitab Kadın" }, { ad: "Refet Kadın" }, { ad: "Pakize Hanım" }
    ],
    cocuklar: [],
    kardesler: [
      { ad: "Hibetullah Sultan" }, { ad: "Şah Sultan" }, { ad: "Beyhan Sultan" }, { ad: "Hatice Sultan" }
    ]
  },
  {
    no: 29, ad: "IV. Mustafa", resmi: "IV. Mustafa", lakap: "", donem: "dagilma",
    dogum: "1779-09-08", dogumYeri: "İstanbul",
    olum: "1808-11-16", olumYeri: "İstanbul (Topkapı Sarayı)",
    saltanat: [["1807-05-29", "1808-07-28"]],
    anne: "Sineperver Sultan", baba: "I. Abdülhamid",
    turbe: "İstanbul, Bahçekapı (I. Abdülhamid Türbesi)",
    tahtaCikis: "Kabakçı Mustafa İsyanı'nda III. Selim'in indirilmesiyle isyancılarca tahta çıkarıldı.",
    sonu: "indirildi", olumTuru: "oldurulme",
    olumNedeni: "Alemdar Mustafa Paşa tarafından tahttan indirildi. Birkaç ay sonra yeniçeri ayaklanması sırasında, II. Mahmud hanedanın tek erkeği kalsın diye boğduruldu.",
    ozet: "İsyancıların padişahı. 14 aylık saltanatı Nizam-ı Cedid'in tasfiyesi ve iç karışıklıkla geçti.",
    basarilar: [
      "Kısa saltanatında kayda değer bir başarı kaydedilmedi"
    ],
    husranlar: [
      "Nizam-ı Cedid ıslahatları tamamen kaldırıldı",
      "Tahtını korumak için III. Selim'in ve kardeşi Mahmud'un öldürülmesini emretti; Selim öldürüldü, Mahmud kurtuldu",
      "Tahttan indirildi ve öldürüldü"
    ],
    zevceler: [
      { ad: "Şevkinur Kadın" }, { ad: "Peykidil Kadın" }, { ad: "Dilpezir Kadın" }, { ad: "Seyare Kadın" }
    ],
    cocuklar: [
      { ad: "Şehzade Ahmed", not: "ölümünden sonra (1809) doğdu, bebekken öldü" },
      { ad: "Emine Sultan", not: "ölümünden sonra (1809) doğdu, bebekken öldü" }
    ],
    kardesler: [
      { ad: "II. Mahmud", p: 30 },
      { ad: "Esma Sultan" }
    ]
  },
  {
    no: 30, ad: "II. Mahmud", resmi: "II. Mahmud", lakap: "İnkılapçı · Adlî (mahlası)", donem: "dagilma",
    dogum: "1785-07-20", dogumYeri: "İstanbul",
    olum: "1839-07-01", olumYeri: "İstanbul (Çamlıca)",
    saltanat: [["1808-07-28", "1839-07-01"]],
    anne: "Nakşidil Sultan", baba: "I. Abdülhamid",
    turbe: "İstanbul, Divanyolu (II. Mahmud Türbesi)",
    tahtaCikis: "Alemdar Mustafa Paşa'nın darbesiyle tahta çıkarıldı. III. Selim'i öldürenler onu da aradı; bir cariyenin yardımıyla damdan kaçarak kurtuldu.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "Verem (tüberküloz) hastalığından öldü.",
    ozet: "Yeniçeri Ocağı'nı kaldırıp devleti baştan aşağı yeniden örgütleyen büyük ıslahatçı. Modern Türk devletinin pek çok kurumu onun dönemine uzanır.",
    basarilar: [
      "Sened-i İttifak'ı imzaladı (1808)",
      "Vaka-i Hayriye (1826) ile Yeniçeri Ocağı'nı kaldırdı; Asâkir-i Mansûre-i Muhammediye kuruldu",
      "İlk resmî gazete Takvim-i Vekayi (1831) ve ilk nüfus sayımı (1831)",
      "Mekteb-i Tıbbiye (1827) ve Mekteb-i Harbiye (1834) kuruldu",
      "Divan yerine bakanlıklar (nezaretler), posta teşkilatı, fes ve kıyafet düzenlemesi"
    ],
    husranlar: [
      "Yunan isyanı sonunda Navarin'de (1827) donanma yakıldı; Yunanistan bağımsız oldu (1830)",
      "Cezayir Fransa tarafından işgal edildi (1830)",
      "Mısır Valisi Kavalalı Mehmed Ali Paşa isyanı: Kütahya Antlaşması (1833); Rusya'ya Hünkâr İskelesi ayrıcalıkları",
      "Balta Limanı Antlaşması (1838) yerli üretimi zor duruma soktu",
      "Nizip yenilgisinin (1839) haberini almadan öldü"
    ],
    zevceler: [
      { ad: "Bezmiâlem Sultan", not: "Abdülmecid'in annesi" },
      { ad: "Pertevniyal Sultan", not: "Abdülaziz'in annesi" },
      { ad: "Aşubcan Kadın" }, { ad: "Hoşyar Kadın" }
    ],
    cocuklar: [
      { ad: "Abdülmecid", p: 31 },
      { ad: "Abdülaziz", p: 32 },
      { ad: "Adile Sultan", not: "divan şairi" },
      { ad: "Saliha Sultan" }, { ad: "Mihrimah Sultan" }, { ad: "Atiye Sultan" }
    ],
    kardesler: [
      { ad: "IV. Mustafa", p: 29, not: "onun emriyle boğduruldu (1808)" },
      { ad: "Esma Sultan" }
    ]
  },
  {
    no: 31, ad: "Abdülmecid", resmi: "I. Abdülmecid", lakap: "", donem: "dagilma",
    dogum: "1823-04-25", dogumYeri: "İstanbul",
    olum: "1861-06-25", olumYeri: "İstanbul",
    saltanat: [["1839-07-02", "1861-06-25"]],
    anne: "Bezmiâlem Sultan", baba: "II. Mahmud",
    turbe: "İstanbul, Yavuz Selim Camii haziresi",
    tahtaCikis: "Babası II. Mahmud'un ölümüyle 16 yaşında tahta çıktı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "38 yaşında verem (tüberküloz) hastalığından öldü.",
    ozet: "Tanzimat'ın padişahı. Hukukta eşitlik ve güvence ilan edildi; Kırım Savaşı zaferle bitti ama ilk dış borçla birlikte mali çöküşün tohumu atıldı.",
    basarilar: [
      "Tanzimat Fermanı (Gülhane Hatt-ı Hümayunu, 3 Kasım 1839)",
      "Islahat Fermanı (1856)",
      "Kırım Savaşı (1853–1856) müttefiklerle kazanıldı; Paris Antlaşması ile Avrupa devletler topluluğuna kabul edildi",
      "Dolmabahçe Sarayı'nı yaptırdı (1856); ilk kâğıt para (kaime) çıkarıldı",
      "1849'da sığınan Macar ve Polonyalı mültecileri Avusturya ve Rusya'nın baskısına rağmen iade etmedi"
    ],
    husranlar: [
      "Kırım Savaşı sırasında ilk dış borç alındı (1854); borçlanma hızla büyüdü",
      "Saray harcamaları ve israf eleştirildi",
      "Kuleli Vakası (1859) ile ona karşı darbe girişimi oldu",
      "Lübnan ve Şam olayları (1860) Avrupa müdahalesine yol açtı"
    ],
    zevceler: [
      { ad: "Şevkefza Kadın", not: "V. Murad'ın annesi" },
      { ad: "Tirimüjgan Kadın", not: "II. Abdülhamid'in annesi" },
      { ad: "Gülcemal Kadın", not: "V. Mehmed Reşad'ın annesi" },
      { ad: "Gülüstü Hanım", not: "VI. Mehmed Vahdeddin'in annesi" },
      { ad: "Perestu Kadın", not: "II. Abdülhamid'i büyüten üvey annesi" },
      { ad: "Servetseza Kadın" }
    ],
    cocuklar: [
      { ad: "V. Murad", p: 33 },
      { ad: "II. Abdülhamid", p: 34 },
      { ad: "V. Mehmed Reşad", p: 35 },
      { ad: "VI. Mehmed Vahdeddin", p: 36 },
      { ad: "Fatma Sultan" }, { ad: "Refia Sultan" }, { ad: "Cemile Sultan" },
      { ad: "Seniha Sultan" }, { ad: "Mediha Sultan" }
    ],
    kardesler: [
      { ad: "Abdülaziz", p: 32 },
      { ad: "Adile Sultan" }, { ad: "Saliha Sultan" }, { ad: "Mihrimah Sultan" }
    ]
  },
  {
    no: 32, ad: "Abdülaziz", resmi: "Abdülaziz", lakap: "", donem: "dagilma",
    dogum: "1830-02-08", dogumYeri: "İstanbul",
    olum: "1876-06-04", olumYeri: "İstanbul (Feriye Sarayı)",
    saltanat: [["1861-06-25", "1876-05-30"]],
    anne: "Pertevniyal Sultan", baba: "II. Mahmud",
    turbe: "İstanbul, Divanyolu (II. Mahmud Türbesi)",
    tahtaCikis: "Ağabeyi Abdülmecid'in ölümüyle, hanedanın en yaşlı erkeği olarak tahta çıktı.",
    sonu: "indirildi", olumTuru: "supheli",
    olumNedeni: "Hüseyin Avni Paşa ve Midhat Paşa'nın darbesiyle tahttan indirildi; beş gün sonra Feriye Sarayı'nda bilekleri kesilmiş hâlde ölü bulundu. Resmî rapor intihar dedi; 1881'deki Yıldız Mahkemesi ise cinayet sonucuna vardı. Tartışma sürmektedir.",
    ozet: "Avrupa'ya resmî gezi yapan tek padişah. Güçlü bir donanma ve yeni kurumlar kurdu, ama ödenemeyen borçlar ve Balkan isyanları saltanatını bitirdi.",
    basarilar: [
      "Avrupa'yı resmî olarak gezen tek padişah (1867: Paris Fuarı, Londra, Viyana)",
      "Zırhlılarla güçlü bir donanma kurdu",
      "Galatasaray Mekteb-i Sultanîsi (1868), Şûra-yı Devlet (1868) ve Mecelle'nin hazırlanması",
      "Vilayet Nizamnamesi (1864); ilk demiryolu ve telgraf yatırımları",
      "Güreş, resim ve müzikle ilgilendi; bestekârdı"
    ],
    husranlar: [
      "Dış borçlar ödenemez hâle geldi; Ramazan Kararnamesi (1875) ile ödemeler durduruldu",
      "Hersek ve Bulgar isyanları (1875–1876) Avrupa'nın müdahalesine yol açtı",
      "1874 kıtlığı halkı ağır etkiledi",
      "Darbeyle tahttan indirildi; ölümü hâlâ şüphelidir"
    ],
    zevceler: [
      { ad: "Dürrünev Kadın", not: "Şehzade Yusuf İzzeddin'in annesi" },
      { ad: "Hayranidil Kadın", not: "Abdülmecid Efendi'nin (son halife) annesi" },
      { ad: "Edadil Kadın" }, { ad: "Neşerek Kadın" }
    ],
    cocuklar: [
      { ad: "Şehzade Yusuf İzzeddin", not: "veliaht; 1916'da öldü" },
      { ad: "Şehzade Mahmud Celaleddin" },
      { ad: "Abdülmecid Efendi", not: "son halife (1922–1924); padişah değildi", p: 37 },
      { ad: "Şehzade Mehmed Şevket" },
      { ad: "Saliha Sultan" }, { ad: "Nazime Sultan" }, { ad: "Esma Sultan" }, { ad: "Emine Sultan" }
    ],
    kardesler: [
      { ad: "Abdülmecid", p: 31 },
      { ad: "Adile Sultan" }
    ]
  },
  {
    no: 33, ad: "V. Murad", resmi: "V. Murad", lakap: "", donem: "dagilma",
    dogum: "1840-09-21", dogumYeri: "İstanbul",
    olum: "1904-08-29", olumYeri: "İstanbul (Çırağan Sarayı)",
    saltanat: [["1876-05-30", "1876-08-31"]],
    anne: "Şevkefza Kadın", baba: "Abdülmecid",
    turbe: "İstanbul, Yeni Cami (Turhan Sultan Türbesi)",
    tahtaCikis: "Amcası Abdülaziz'i deviren darbeciler tarafından, meşrutiyet yanlısı olduğu için tahta çıkarıldı.",
    sonu: "indirildi", olumTuru: "dogal",
    olumNedeni: "Akli rahatsızlığı gerekçesiyle tahttan indirildi; Çırağan Sarayı'nda 28 yıl gözetim altında yaşadıktan sonra şeker hastalığının yol açtığı sorunlardan öldü.",
    ozet: "93 gün süren saltanatıyla en kısa hüküm süren padişah. Batı kültürüne açık, piyanist ve besteci bir şehzadeydi.",
    basarilar: [
      "Meşrutiyet yanlısı, Yeni Osmanlılarla yakın bir veliahttı",
      "Piyano çalan, Batı tarzında besteler yapan bir hükümdardı"
    ],
    husranlar: [
      "Abdülaziz'in şüpheli ölümü ve Çerkez Hasan Vakası'ndan sonra ağır bir sinir krizine girdi",
      "93 gün sonra tahttan indirildi",
      "Ali Suavi'nin onu yeniden tahta çıkarma girişimi (Çırağan Vakası, 1878) kanlı bitti",
      "Ömrünün 28 yılını sarayda kapalı geçirdi"
    ],
    zevceler: [
      { ad: "Reftarıdil Kadın", not: "Şehzade Selaheddin'in annesi" },
      { ad: "Şayan Kadın" }, { ad: "Elaru Kadın" }
    ],
    cocuklar: [
      { ad: "Şehzade Mehmed Selaheddin" },
      { ad: "Hatice Sultan" }, { ad: "Fehime Sultan" }, { ad: "Fatma Sultan" }
    ],
    kardesler: [
      { ad: "II. Abdülhamid", p: 34 },
      { ad: "V. Mehmed Reşad", p: 35 },
      { ad: "VI. Mehmed Vahdeddin", p: 36 },
      { ad: "Fatma Sultan" }, { ad: "Cemile Sultan" }
    ]
  },
  {
    no: 34, ad: "II. Abdülhamid", resmi: "II. Abdülhamid", lakap: "", donem: "dagilma",
    dogum: "1842-09-21", dogumYeri: "İstanbul",
    olum: "1918-02-10", olumYeri: "İstanbul (Beylerbeyi Sarayı)",
    saltanat: [["1876-08-31", "1909-04-27"]],
    anne: "Tirimüjgan Kadın", baba: "Abdülmecid",
    turbe: "İstanbul, Divanyolu (II. Mahmud Türbesi)",
    tahtaCikis: "Ağabeyi V. Murad'ın indirilmesiyle, Kanun-i Esasi'yi ilan edeceği sözüyle tahta çıktı.",
    sonu: "indirildi", olumTuru: "dogal",
    olumNedeni: "31 Mart Vakası'nın ardından tahttan indirildi; Selanik'te üç yıl sürgünde kaldı, 1912'de İstanbul'a getirildi ve Beylerbeyi Sarayı'nda kalp yetmezliğinden öldü.",
    ozet: "33 yıl imparatorluğu tek başına yöneten padişah. Meclisi kapatıp istibdat kurdu; denge siyaseti, eğitim ve demiryolu yatırımlarıyla devleti ayakta tutmaya çalıştı.",
    basarilar: [
      "Kanun-i Esasi (1876) — ilk anayasa — ve ilk meclis (1877)",
      "Okullaşma hamlesi: binlerce ilk ve ortaokul, Darülfünun (1900) ve yüksek okullar",
      "Hicaz Demiryolu (1900–1908) halkın bağışlarıyla yapıldı",
      "Darülaceze (1895) ve Şişli Etfal Hastanesi (1899) kuruldu",
      "Duyun-u Umumiye (1881) ile borçlar düzene sokuldu; Osmanlı-Yunan Savaşı (1897) kazanıldı",
      "Büyük devletler arasında denge siyasetiyle toprak kaybını yavaşlattı"
    ],
    husranlar: [
      "93 Harbi (1877–1878) ve Berlin Antlaşması: Sırbistan, Karadağ, Romanya bağımsız oldu; Kars, Ardahan ve Batum Rusya'ya, Kıbrıs İngiltere'ye geçti",
      "Tunus (1881) Fransa'ya, Mısır (1882) İngiltere'ye kaptırıldı",
      "Meclisi kapatıp (1878) anayasayı 30 yıl askıya aldı; sansür ve hafiye teşkilatıyla yönetti",
      "31 Mart Vakası (1909) sonrası Hareket Ordusu'yla tahttan indirildi"
    ],
    zevceler: [
      { ad: "Bedrifelek Kadın", not: "Şehzade Mehmed Selim'in annesi" },
      { ad: "Bidar Kadın", not: "Şehzade Abdülkadir'in annesi" },
      { ad: "Müşfika Kadın", not: "Ayşe Sultan'ın annesi" },
      { ad: "Nazikeda Kadın" }, { ad: "Saliha Naciye Kadın" }
    ],
    cocuklar: [
      { ad: "Şehzade Mehmed Selim" }, { ad: "Şehzade Abdülkadir" }, { ad: "Şehzade Ahmed Nureddin" },
      { ad: "Şehzade Mehmed Burhaneddin" }, { ad: "Şehzade Abdurrahim Hayri" }, { ad: "Şehzade Mehmed Abid" },
      { ad: "Zekiye Sultan" }, { ad: "Naime Sultan" }, { ad: "Şadiye Sultan" },
      { ad: "Ayşe Sultan", not: "'Babam Sultan Abdülhamid' hatıratının yazarı" }, { ad: "Refia Sultan" }
    ],
    kardesler: [
      { ad: "V. Murad", p: 33 },
      { ad: "V. Mehmed Reşad", p: 35 },
      { ad: "VI. Mehmed Vahdeddin", p: 36 },
      { ad: "Fatma Sultan" }, { ad: "Cemile Sultan" }
    ]
  },
  {
    no: 35, ad: "Mehmed Reşad", resmi: "V. Mehmed", lakap: "Reşad", donem: "dagilma",
    dogum: "1844-11-02", dogumYeri: "İstanbul",
    olum: "1918-07-03", olumYeri: "İstanbul (Yıldız Sarayı)",
    saltanat: [["1909-04-27", "1918-07-03"]],
    anne: "Gülcemal Kadın", baba: "Abdülmecid",
    turbe: "İstanbul, Eyüp (Sultan Reşad Türbesi)",
    tahtaCikis: "II. Abdülhamid'in indirilmesiyle, 64 yaşında İttihat ve Terakki'nin desteğiyle tahta çıktı.",
    sonu: "olum", olumTuru: "dogal",
    olumNedeni: "I. Dünya Savaşı'nın son aylarında Yıldız Sarayı'nda kalp yetmezliğinden öldü.",
    ozet: "Meşruti (anayasal) bir hükümdar: yönetim fiilen İttihat ve Terakki'nin elindeydi. Balkan Savaşları ve I. Dünya Savaşı onun döneminde yaşandı.",
    basarilar: [
      "Meşruti yönetimin sembolü oldu; yetkilerini meclis ve hükümete bıraktı",
      "Çanakkale (1915) ve Kûtü'l-Amâre (1916) zaferleri onun döneminde kazanıldı",
      "Rumeli'ye son padişah gezisini yaptı (Kosova, 1911)"
    ],
    husranlar: [
      "Trablusgarp Savaşı (1911–1912): Libya ve Onikiada kaybedildi",
      "Balkan Savaşları (1912–1913): Selanik dahil Rumeli'nin büyük bölümü kaybedildi",
      "I. Dünya Savaşı'na girildi (1914); Sarıkamış faciası, Arap İsyanı, Irak ve Filistin cephelerinde kayıplar",
      "Halife sıfatıyla ilan ettiği cihat çağrısı beklenen etkiyi yaratmadı"
    ],
    zevceler: [
      { ad: "Kamures Kadın", not: "Şehzade Ziyaeddin'in annesi" },
      { ad: "Dürriaden Kadın", not: "Şehzade Necmeddin'in annesi" },
      { ad: "Mihrengiz Kadın", not: "Şehzade Ömer Hilmi'nin annesi" },
      { ad: "Nazperver Kadın" }, { ad: "Dilfirib Kadın" }
    ],
    cocuklar: [
      { ad: "Şehzade Mehmed Ziyaeddin" },
      { ad: "Şehzade Mahmud Necmeddin" },
      { ad: "Şehzade Ömer Hilmi" },
      { ad: "Refia Sultan", not: "1888'de doğdu, bebekken öldü" }
    ],
    kardesler: [
      { ad: "V. Murad", p: 33 },
      { ad: "II. Abdülhamid", p: 34 },
      { ad: "VI. Mehmed Vahdeddin", p: 36 }
    ]
  },
  {
    no: 36, ad: "Vahdeddin", resmi: "VI. Mehmed", lakap: "Vahdeddin", donem: "dagilma",
    dogum: "1861-01-14", dogumYeri: "İstanbul (Dolmabahçe Sarayı)",
    olum: "1926-05-16", olumYeri: "San Remo, İtalya",
    saltanat: [["1918-07-04", "1922-11-01"]],
    anne: "Gülüstü Hanım", baba: "Abdülmecid",
    turbe: "Şam, Süleymaniye Külliyesi haziresi",
    tahtaCikis: "Ağabeyi V. Mehmed Reşad'ın ölümüyle 57 yaşında tahta çıktı.",
    sonu: "kaldirildi", olumTuru: "dogal",
    olumNedeni: "Saltanatın kaldırılmasından sonra İngiliz zırhlısı Malaya ile ülkeden ayrıldı; İtalya'nın San Remo kentinde sürgündeyken kalp krizinden öldü.",
    ozet: "Son Osmanlı padişahı. Mütareke ve işgal yıllarında İstanbul'da tahttaydı; Ankara'daki Millî Mücadele hükümetiyle karşı karşıya geldi.",
    basarilar: [
      "Mustafa Kemal Paşa'nın 9. Ordu Müfettişliğine atanmasını onayladı (30 Nisan 1919); Mustafa Kemal 19 Mayıs'ta Samsun'a çıktı"
    ],
    husranlar: [
      "Mondros Mütarekesi (1918) ve İstanbul'un işgali onun döneminde yaşandı",
      "Meclis-i Mebusan'ı kapattı (1920)",
      "Hükümeti Sevr Antlaşması'nı imzaladı (1920)",
      "Millî Mücadele'ye karşı fetvalar çıkarıldı, Kuva-yı İnzibatiye kuruldu",
      "TBMM saltanatı kaldırdı (1 Kasım 1922); 17 Kasım'da İngiliz zırhlısıyla İstanbul'dan ayrıldı"
    ],
    zevceler: [
      { ad: "Emine Nazikeda Kadın", not: "kızlarının annesi" },
      { ad: "Müveddet Kadın", not: "Şehzade Ertuğrul'un annesi" },
      { ad: "İnşirah Hanım" }, { ad: "Nevvare Hanım" }, { ad: "Nevzad Hanım" }
    ],
    cocuklar: [
      { ad: "Fatma Ulviye Sultan" },
      { ad: "Rukiye Sabiha Sultan", not: "Şehzade Ömer Faruk'un eşi" },
      { ad: "Şehzade Mehmed Ertuğrul" },
      { ad: "Münire Fenire Sultan", not: "bebekken öldü" }
    ],
    kardesler: [
      { ad: "V. Murad", p: 33 },
      { ad: "II. Abdülhamid", p: 34 },
      { ad: "V. Mehmed Reşad", p: 35 }
    ]
  },
  {
    // Padişah DEĞİL: son halife. Arayüzde sıra numarası gösterilmez (iç anahtar 37), istatistiklere ve
    // süre/yaş sıralamalarına girmez. Kaynak: TR/EN Vikipedi (18.12.2026).
    no: 37, halife: true, ad: "Abdülmecid Efendi", resmi: "II. Abdülmecid", lakap: "", donem: "dagilma",
    dogum: "1868-05-29", dogumYeri: "İstanbul (Dolmabahçe Sarayı); bazı kaynaklarda 30 Mayıs",
    olum: "1944-08-23", olumYeri: "Paris, Fransa",
    saltanat: [["1922-11-18", "1924-03-03"]],
    anne: "Hayranidil Kadın", baba: "Abdülaziz",
    turbe: "Medine, Cennetü'l-Bakî (1954)",
    tahtaCikis: "4 Temmuz 1918'de Vahdeddin tahta çıkınca veliaht oldu. TBMM 1 Kasım 1922'de saltanatı kaldırdı; Vahdeddin ülkeden ayrılınca Meclis onu yalnız halife olarak seçti (18 Kasım 1922, 162 mebustan 148 oy; bazı kaynaklarda 19 Kasım). Padişah olmadı: saltanat ve devlet başkanlığı yetkisi verilmedi.",
    sonu: "hilafet", olumTuru: "dogal",
    olumNedeni: "3 Mart 1924'te hilafet kaldırıldı; hanedanla birlikte aynı gece yurt dışına çıkarıldı, önce İsviçre'ye, sonra Fransa'ya (Nice, Paris) yerleşti. 23 Ağustos 1944'te Paris'te kalp krizinden öldü. Türkiye'ye gömülmesine izin verilmedi; cenazesi yaklaşık on yıl Paris Camii'nde bekletildi, 1954'te Medine'de toprağa verildi.",
    ozet: "Son Osmanlı halifesi — padişah değildi. Saltanat kaldırıldıktan sonra Meclis onu yalnız dinî makam olarak halife seçti; 1924'te hilafet de kaldırıldı. Hanedanın en tanınmış ressamı ve müzisyeniydi.",
    basarilar: [
      "Ressamdı: 'Haremde Beethoven' ve 'Haremde Goethe' en bilinen tablolarıdır; hocaları Osman Hamdi Bey ve Salvatore Valeri'ydi",
      "'Yavuz Sultan Selim' tablosu 1917 Viyana sergisinde gösterildi",
      "1909'da kurulan Osmanlı Ressamlar Cemiyeti'nin fahri başkanı ve hamisiydi",
      "Piyano ve keman çaldı, oda müziği eserleri besteledi",
      "Hilal-i Ahmer Cemiyeti'nin (bugünkü Kızılay) fahri başkanlığını yaptı"
    ],
    husranlar: [
      "Halife olarak siyasi yetkisi yoktu; yalnız dinî bir makam olarak seçildi",
      "1920'de Dolmabahçe'de göz hapsinde tutuldu",
      "Hilafet 3 Mart 1924'te kaldırıldı; hanedanın bütün üyeleriyle birlikte sürgüne gönderildi",
      "Ölünce Türkiye'ye gömülmesine izin verilmedi"
    ],
    zevceler: [
      { ad: "Şehsuvar Kadınefendi", not: "Ömer Faruk Efendi'nin annesi; evlilik 1896" },
      { ad: "Hayrünnisa Kadın", not: "evlilik 1902" },
      { ad: "Atiye Mehisti Kadınefendi", not: "Dürrüşehvar Sultan'ın annesi; evlilik 1912" },
      { ad: "Mihrimah Bihruz Kadın", not: "evlilik yılı kaynaklarda 1912 ya da 1921" }
    ],
    cocuklar: [
      { ad: "Ömer Faruk Efendi", not: "Vahdeddin'in kızı Sabiha Sultan'la evlendi" },
      { ad: "Dürrüşehvar Sultan", not: "Haydarabad Nizamı'nın oğluyla evlendi" }
    ],
    kardesler: [
      { ad: "Şehzade Yusuf İzzeddin", not: "veliaht; 1916'da öldü (resmî açıklamaya göre intihar)" },
      { ad: "Şehzade Mahmud Celaleddin" },
      { ad: "Şehzade Mehmed Şevket" },
      { ad: "Saliha Sultan" }, { ad: "Nazime Sultan" }, { ad: "Esma Sultan" }, { ad: "Emine Sultan" }
    ]
  }
];

/* Fetret Devri — I. Bayezid'in esir düşmesinden I. Mehmed'in tek hükümdar oluşuna kadar */
window.FETRET = { bas: 1402, son: 1413, sonra: 4 };
