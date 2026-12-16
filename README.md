# Gunnerius – Destek Hizmetleri Daire Başkanlığı Sunum ve Brifing Çalışma Alanı

Bu depo, Destek Hizmetleri Daire Başkanlığı için sunum, brifing ve kısa tanıtım videosu hazırlarken kullanılacak araçların ve çalışma düzeninin merkezidir.

> Not: Aşağıdaki depolar web araştırmasıyla bulunmuştur. Yıldız sayıları, sürümler ve lisans bilgileri zamanla değişir; kullanmadan önce depo sayfasından kontrol edin.

## 1. Önerilen araç seti

| İhtiyaç | Depo | Lisans | Ne işe yarar |
|---|---|---|---|
| Video / animasyonlu brifing | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Apache-2.0 | HTML + CSS ile yazılan sahneyi MP4 videoya çevirir. Masaüstünüzdeki HyperFrames bu projedir. |
| Hızlı, Markdown tabanlı sunum | [marp-team/marp-cli](https://github.com/marp-team/marp-cli) | MIT | Markdown dosyasından PDF ve PPTX üretir. Yazması en kolay seçenektir. |
| Web tabanlı, etkileşimli sunum | [hakimel/reveal.js](https://github.com/hakimel/reveal.js) | MIT | Tarayıcıda çalışan, en olgun HTML sunum çatısıdır. |
| Geliştirici odaklı sunum | [slidevjs/slidev](https://github.com/slidevjs/slidev) | MIT | Vue tabanlıdır. Teknik sunumlar için uygundur, bu iş için gerekli değildir. |
| Yapay zekâ ile PPTX üretimi | [presenton/presenton](https://github.com/presenton/presenton) | Apache-2.0 | Yerelde çalışır. Mevcut kurum şablonunuzu (PPTX) yükleyip yeni sunum üretebilir. Ollama ile veri dışarı çıkmadan kullanılabilir. |
| Programla PPTX üretimi (Python) | [scanny/python-pptx](https://github.com/scanny/python-pptx) | MIT | Excel / CSV verisinden otomatik slayt üretir. |
| Programla PPTX üretimi (JS) | [gitbrent/PptxGenJS](https://github.com/gitbrent/pptxgenjs) | MIT | Node veya tarayıcıda PPTX üretir. |
| Claude ile Word, Excel, PPTX, PDF | [anthropics/skills](https://github.com/anthropics/skills) | Klasöre göre değişir | Belge becerileri (docx, pptx, xlsx, pdf) burada bulunur. |
| Grafik ve veri görselleştirme | [apache/echarts](https://github.com/apache/echarts), [chartjs/Chart.js](https://github.com/chartjs/Chart.js), [d3/d3](https://github.com/d3/d3) | Apache-2.0 / MIT / ISC | Bütçe, filo, personel ve talep grafikleri için kullanılır. |
| Görselleştirme kaynak listesi | [fasouto/awesome-dataviz](https://github.com/fasouto/awesome-dataviz) | – | Veri görselleştirme araçlarının derlemesidir. |

## 2. Türkiye'ye özgü veri ve kaynaklar

- [ozancanozdemir/Turkiye-deki-Acik-Veri-Portallari](https://github.com/ozancanozdemir/Turkiye-deki-Acik-Veri-Portallari-Open-Data-Portals-in-Turkey-): Türkiye'deki açık veri portallarının TR/EN kataloğu.
- [kaymal/acik-veri](https://github.com/kaymal/acik-veri): Açık veri platformları. "Belediyeler" ve "Şehirler" kategorileri var.
- [izzetkalic/geojsons-of-turkey](https://github.com/izzetkalic/geojsons-of-turkey): İl ve ilçe haritaları (GeoJSON). Hizmet bölgesi haritaları için kullanılabilir.
- [3rt4nm4n/turkish-apis](https://github.com/3rt4nm4n/turkish-apis): Türkiye'ye ait API listesi.

Belediyelere özel hazır bir Türkçe sunum şablonu içeren bir GitHub deposu bulunamadı. Şablonu kurumun kendi kurumsal kimliğiyle (logo, renk, yazı tipi) bu depoda oluşturmanız gerekecek.

## 3. Önerilen iş akışı

1. **Sunum (toplantı, kurul, başkan brifingi):** Marp ile Markdown yazın, PPTX ve PDF alın. Kurumsal şablon PPTX olarak kalacaksa Presenton'u deneyin.
2. **Veri destekli rapor:** Excel / CSV verisini python-pptx ile slayta, ECharts ile grafiğe dönüştürün.
3. **Tanıtım veya bilgilendirme videosu:** HyperFrames ile HTML sahnesi yazıp MP4 alın.

## 4. Hazır şablonlar (kuruldu)

```
sablon/tema.css                    -> Kurumsal renkler (tek yerden değişir)
sunumlar/ornek-brifing/            -> Animasyonlu 8 slaytlık sunum (reveal.js)
brifing/ornek-brifing-notu.html    -> 2 sayfalık A4 brifing notu
araclar/                           -> Yerel sunucu ve PDF aracı
cikti/                             -> PDF çıktıları
```

**Kullanım**

```bash
npm install
npm run sunum
```

Sunum şu adreste açılır: `http://localhost:8080/sunumlar/ornek-brifing/` (F: tam ekran, S: konuşmacı notları, Esc: slayt özeti).

```bash
npx playwright install chromium
npm run pdf -- sunumlar/ornek-brifing
npm run pdf -- brifing/ornek-brifing-notu.html
```

PDF'ler `cikti/` klasörüne yazılır. Şablonlardaki rakam ve metinler **örnek veridir**, kendi verilerinizle değiştirin. Yeni sunum için `sunumlar/ornek-brifing` klasörünü kopyalayın.

Tüm dosyalar yerelden çalışır, internet bağlantısı gerekmez.

## 5. Kurumsal kimlik

Logo ve palet [trabzon.bel.tr/Web/Logolar](https://www.trabzon.bel.tr/Web/Logolar) sayfasından alınmıştır (`sablon/logo/`).

- Mavi tonlar: `#113768 #194379 #23528E #376AAC #4D81C5`
- Kırmızı tonlar: `#C03D3D #D25656 #DC6868 #E57B7B #EE9999`
- Sitedeki logo kuralları: logonun oranı, boyutu ve renkleri değiştirilmez, logo başka bir logonun veya tasarım öğesinin parçası yapılmaz, çevresinde logo yüksekliği kadar boşluk bırakılır.
- Koyu zeminde beyaz logo, açık zeminde renkli logo kullanılır.

## 6. Gizlilik uyarısı

Depo GitHub'a yüklenir. Kişisel veri, ihale ve personel bilgisi, iç yazışma ve gizli belgeleri buraya koymayın. Depoyu özel (private) tutun.
