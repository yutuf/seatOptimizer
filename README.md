# Seat Optimizer

Bu proje doğrudan tarayıcıda lokal olarak çalışır. Kurulum gerekmez.

Önemli Uyarı (ZIP)
- Dosyaları .zip içinden açarsanız tarayıcı güvenlik kısıtları nedeniyle bazı işlevler (stil/JS/CSV okuma) çalışmayabilir.
- Çözüm: Zip’i mutlaka bir klasöre çıkarın (Windows: zip’e sağ tık → Tümünü Ayıkla), sonra `index.html`’i açın.
- Sorun devam ederse VS Code + Live Server ile açın.

1) Uygulamayı açın
- Seçenek A: `index.html` dosyasına çift tıklayın ve Chrome ile açın (önerilir)
- Seçenek B (yedek): Klasörü VS Code ile açın → "Live Server" eklentisini kurun → `index.html` üzerinde sağ tık → "Open with Live Server"

2) Örnek sınıfı içe aktarın
- Sayfada `Öğrenci Bilgileri` → "Hızlı İçe Aktarma"
- `Öğrencileri İçe Aktar` düğmesine tıklayın ve `test_students.csv` dosyasını seçin

3) Oturmayı optimize edin
- `Sınıf Ayarları` bölümünde `Sınıf Düzeni: Sıralar` ve `Öncelik: Dengeli` seçebilirsiniz
- `Oturmayı Optimize Et` düğmesine basın
- `En İyi Oturma Düzeni` bölümünde ızgarayı ve metrikleri görün

4) Sonuçları dışa aktarın
- `Sonuçları Dışa Aktar` ile `seating-optimization-results.json` indirilir

Sorun Giderme
- CSV yüklenmezse Live Server ile açıp tekrar deneyin
- Başlık satırı şu sırada olmalı: `Name,Academic Level,Movement Needs,Behavior Type,Special Needs,Friends,Avoid Students`
- Tüm işlem tarayıcı içinde lokal gerçekleşir; ağ isteği yapılmaz

---

# 🎓 Oturma Düzeni Önerici

**Ders için en uygun oturma planını üretir**

## 🚀 Proje Özeti

Oturma Düzeni Önerici; öğrenci özelliklerini (akademik düzey, davranış, özel gereksinim, arkadaş/kaçın tercihleri) dikkate alarak sınıf için en uygun oturma planını üretir. Amaç; akademik dengeyi, sosyal uyumu ve davranış yönetimini aynı anda dengelemektir.

## 🎯 Sorun Tanımı

Öğretmenler sık sık zaman alan, kişisel ihtiyaçları gözetmeyen ve çok hedefli (akademik/sosyal/davranışsal) dengeyi kuramayan oturma planlarıyla uğraşır.

### Çözüm
- Çok amaçlı bir puanlama ve yerleştirme yaklaşımı
- Özel gereksinimler ve arkadaş/kaçın kısıtları
- Basit arayüz, tek tıkla JSON dışa aktarma

## 🔬 Dayanaklar (Özet)
- Ön sıra ve uygun komşulukların etkileşimi artırdığı
- Uyumlu eşleştirmelerin akran öğrenmesini güçlendirdiği
- Stratejik dağılımın davranış sorunlarını azalttığı

## 🛠️ Teknik Uygulama

### Ön Yüz
- HTML5, CSS3, JavaScript (ES6+)

### Çekirdek Özellikler
- Çok amaçlı optimizasyon (akademik/sosyal/davranış)
- Komşuluk uyumluluğu ve kısıt kontrolü (özel gereksinim, kaçınma)
- Gerçek zamanlı görselleştirme ve metrikler

### Optimizasyon Metrikleri
- Akademik Denge
- Sosyal Uyum
- Davranış Uyumu
- Genel Skor

## 🎨 Arayüz Özellikleri
- `Öğrenci Bilgileri` formu ve CSV içe aktarma
- `Sınıf Ayarları` ile düzen/öncelik seçimi
- `En İyi Oturma Düzeni` görselleştirme ve metrikler
- `Sonuçları Dışa Aktar` ile JSON alma

## 📊 Performans (Kavramsal)
- Odak ve işbirliğini artırmayı hedefleyen komşuluk puanlaması
- Özel gereksinimler için ön/merkez yerleşimi öncelikleri

## 🔮 Gelecek Geliştirmeler
- Öğrenen sistem (veriye dayalı iyileştirme)
- Mobil/okul sistemleri entegrasyonları

## 🎯 Hedef Kullanıcılar
- Öğretmenler, okul yöneticileri, rehberlik/özel eğitim ekipleri

## 📁 Proje Yapısı

```
Oturma Düzeni Önerici/
├── index.html          # Uygulama arayüzü
├── style.css           # Stil dosyaları
├── script.js           # Mantık ve optimizasyon
└── README.md           # Dokümantasyon
```

## 👤 Geliştirici Hakkında

Gerçek bir sınıf sorununa pratik, anlaşılır ve yerel (TR) odaklı bir çözüm üretme motivasyonuyla geliştirilmiştir.

## 🌍 Etki ve Vizyon

Amaç; oturma planını “hızlı ve bilinçli” bir karara dönüştürmek, öğretmenin zamanını geri kazandırmaktır.

---

## 🎥 Video

Demo video: [Demo Videosu](https://drive.google.com/file/d/1QXxIGE4j4zGlU7XnRzVzlRshzxYFNwC3/view?usp=sharing)

*Fikrim Gelecek için hazırlanmıştır.*
