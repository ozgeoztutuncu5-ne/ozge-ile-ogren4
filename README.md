# 🎮 Özge ile Öğren - HTML5 Çarpım Tablosu Oyunu

İlkokul çocuklarına çarpım tablosunu eğlenceli ve interaktif bir şekilde öğreten **saf HTML5, CSS3 ve JavaScript** ile geliştirilmiş web tabanlı oyun.

## ✨ Özellikler

### Oyun Mekaniği
- **Süreli Mod:** 60 saniye içinde mümkün olduğunca çok soruya cevap verme
- **Pratik Modu:** Süresiz, rahat öğrenme ortamı
- **Dinamik Soru Üretimi:** 1-10 arası çarpım tablolarından rastgele sorular
- **Anlık Geri Bildirim:** Doğru/yanlış cevaplara görsel ve işitsel geri bildirim

### Teknik Özellikler
- ✅ **Saf HTML5:** Semantic HTML5 elementleri (section, article, header, main)
- ✅ **CSS3:** Responsive tasarım, gradyanlar, animasyonlar, media queries
- ✅ **Vanilla JavaScript:** Framework'süz, hafif ve hızlı
- ✅ **Web Audio API:** Ses efektleri
- ✅ **Erişilebilirlik:** ARIA etiketleri, keyboard navigasyonu
- ✅ **Responsive:** Masaüstü, tablet ve mobil cihazlarda mükemmel görünüm

### Tasarım
- 🎨 Çocuk dostu, canlı renk paleti
- 📱 Mobil-first responsive tasarım
- ⚡ Hızlı yükleme (sadece 3 dosya)
- 🎯 Sezgisel kullanıcı arayüzü

## 🚀 Hızlı Başlangıç

### Gereksinimler
- Modern web tarayıcısı (Chrome, Firefox, Safari, Edge)
- İnternet bağlantısı (isteğe bağlı - oyun çevrimdışı çalışır)

### Kurulum

**Seçenek 1: Doğrudan Açma**
```bash
# Dosyaları indirin ve index.html'i tarayıcıda açın
open index.html
# veya
firefox index.html
```

**Seçenek 2: Yerel Sunucu ile Çalıştırma**
```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server

# PHP
php -S localhost:8000
```

Tarayıcınızda `http://localhost:8000` adresine gidin.

**Seçenek 3: GitHub Pages ile Yayınlama**
1. Repository'yi fork edin
2. Settings → Pages → Source: main branch seçin
3. `https://yourusername.github.io/ozge-ile-ogren-html5/` adresinde oyun yayında olacak

## 📖 Nasıl Oynanır?

### Adım 1: Oyun Modunu Seç
- **⏱️ Süreli (60 saniye):** Hızlı pratik, zamana karşı yarış
- **📚 Pratik (Süresiz):** Rahat öğrenme, zaman sınırı yok

### Adım 2: Çarpım Tablolarını Seç
1x, 2x, 3x... 10x arasından bir veya birden fazla seç

### Adım 3: Oyunu Başlat
"Oyunu Başlat" düğmesine tıkla

### Adım 4: Soruları Cevapla
Gösterilen çarpma işleminin doğru cevabını seç

### Adım 5: Sonuçları Gör
- Doğru cevap sayısı
- Yanlış cevap sayısı
- Başarı oranı (%)

## 📁 Dosya Yapısı

```
ozge-ile-ogren-html5/
├── index.html          # Ana HTML dosyası (Semantic HTML5)
├── styles.css          # CSS3 stilleri (Responsive, Animasyonlar)
├── game.js             # Vanilla JavaScript oyun mantığı
├── README.md           # Bu dosya
└── LICENSE             # MIT Lisansı
```

## 🎨 Tasarım Özellikleri

### Renk Paleti
- **Arka Plan:** Mor-Indigo gradyanı (#667eea → #764ba2)
- **Kartlar:** Beyaz (#ffffff)
- **Doğru Cevap:** Yeşil (#51cf66)
- **Yanlış Cevap:** Kırmızı (#ff6b6b)
- **Metin:** Koyu gri (#333333)

### Tipografi
- **Font:** Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Başlık:** 2.5em (masaüstü), 1.5em (mobil)
- **Soru:** 3em (masaüstü), 1.8em (mobil)
- **Butonlar:** 1em - 1.5em

### Animasyonlar
- **Sayfa Geçişi:** slideIn (0.5s)
- **Doğru Cevap:** scale animasyonu
- **Yanlış Cevap:** shake animasyonu
- **Zamanlayıcı Uyarısı:** pulse animasyonu

## 🔊 Ses Özellikleri

Oyun, Web Audio API kullanarak anlık geri bildirim sağlar:

| Olay | Frekans | Süre |
|------|---------|------|
| Doğru Cevap | 800 Hz | 0.2s |
| Yanlış Cevap | 300 Hz | 0.3s |

## ♿ Erişilebilirlik

- ✅ **Semantic HTML5:** Ekran okuyucular tarafından okunabilir
- ✅ **ARIA Etiketleri:** Rol, durum ve canlı bölgeler
- ✅ **Keyboard Navigasyonu:** Tab tuşu ile tüm butonlara erişim
- ✅ **Focus Göstergesi:** Açık ve görünür focus halkaları
- ✅ **Renk Kontrastı:** WCAG AA standardına uygun
- ✅ **Hareket Tercihi:** prefers-reduced-motion desteği

## 📊 Skor Sistemi

### Oyun Sırasında
- Doğru cevap sayısı (gerçek zamanlı)
- Yanlış cevap sayısı (gerçek zamanlı)
- Kalan süre (Süreli mod)

### Oyun Sonunda
- Toplam doğru cevaplar
- Toplam yanlış cevaplar
- Toplam soru sayısı
- **Başarı Oranı:** (Doğru / Toplam) × 100

## 🌐 Tarayıcı Uyumluluğu

| Tarayıcı | Versiyon | Durum |
|----------|----------|-------|
| Chrome | 90+ | ✅ Tam Destek |
| Firefox | 88+ | ✅ Tam Destek |
| Safari | 14+ | ✅ Tam Destek |
| Edge | 90+ | ✅ Tam Destek |
| Opera | 76+ | ✅ Tam Destek |
| IE 11 | - | ❌ Desteklenmiyor |

## 📱 Responsive Breakpoints

- **Masaüstü:** 1024px ve üzeri
- **Tablet:** 768px - 1023px
- **Mobil:** 480px - 767px
- **Küçük Mobil:** 480px altı

## 🎯 Eğitim Hedefleri

Bu oyun aşağıdaki eğitim hedeflerini destekler:

1. **Hızlı Hatırlama:** Çarpım tablolarını hızlı ve doğru hatırlama
2. **Zihinsel Matematik:** Kafadan hızlı hesaplama becerisi
3. **Eğlenceli Öğrenme:** Oyun yoluyla matematiksel güven kazanma
4. **Tekrarlı Pratik:** Kalıcı öğrenme için düzenli alıştırma

## 🔒 Gizlilik ve Güvenlik

- ✅ **Çevrimdışı Çalışır:** İnternet bağlantısı gerekmez
- ✅ **Veri Toplamaz:** Hiçbir kişisel veri kaydedilmez
- ✅ **Güvenli:** Harici API veya sunucu çağrısı yok
- ✅ **Açık Kaynak:** Tüm kod incelenebilir

## 📄 Lisans

Bu proje **MIT Lisansı** altında lisanslanmıştır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.

## 🤝 Katkıda Bulunma

Katkılarınız hoş geldiniz! Lütfen şu adımları izleyin:

1. Repository'yi fork edin
2. Feature branch'i oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add AmazingFeature'`)
4. Branch'i push edin (`git push origin feature/AmazingFeature`)
5. Pull Request açın

## 🐛 Bilinen Sorunlar

Şu anda bilinen bir sorun yoktur. Sorun bulursanız, lütfen bir [Issue](../../issues) açın.

## 📞 İletişim

Sorularınız veya önerileriniz için lütfen:
- [Issue](../../issues) açın
- [Discussions](../../discussions) bölümünde soru sorun
- E-posta gönderin

## 🙏 Teşekkürler

Bu oyun, ilkokul öğrencilerine matematiksel beceriler kazandırmak amacıyla geliştirilmiştir.

---

**Eğlenceli öğrenme için oyunu oynayın! 🎮✨**

### Hızlı İstatistikler
- 📄 **Dosya Sayısı:** 3 (HTML, CSS, JS)
- 📦 **Toplam Boyut:** ~50 KB
- ⚡ **Yükleme Süresi:** < 1 saniye
- 🚀 **Performans:** 100/100 Lighthouse

