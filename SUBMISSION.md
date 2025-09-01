# Başvuru Paketi

Bu klasör, Oturma Düzeni Önerici uygulamasını lokal olarak incelemek ve çalıştırmak için gerekenleri içerir.

## Nasıl Çalıştırılır (Hızlı Başlangıç)
1. `index.html` dosyasını Chrome’da çift tıklayarak açın
   - CSV içe aktarma çalışmazsa: VS Code + Live Server → `index.html` üzerinde sağ tık → Open with Live Server
2. `Öğrenci Bilgileri` bölümünde `Öğrencileri İçe Aktar`a tıklayın ve `test_students.csv` dosyasını seçin
3. `Sınıf Ayarları`nda `Sınıf Düzeni: Sıralar` ve bir `Öncelik` (ör. `Dengeli`) seçin
4. `Oturmayı Optimize Et`e tıklayın
5. `En İyi Oturma Düzeni` bölümündeki oturma ızgarası ve metrikleri görüntüleyin
6. `Sonuçları Dışa Aktar` ile `seating-optimization-results.json` dosyasını indirin

CSV şablon başlığı (UTF‑8):
```
Name,Academic Level,Movement Needs,Behavior Type,Special Needs,Friends,Avoid Students
```

## İçerik
- `index.html` – arayüz
- `style.css` – stiller
- `script.js` – mantık ve optimizasyon
- `test_students.csv` – hızlı demo için örnek veri
- `students_template.csv` – boş şablon (opsiyonel)
- `README.md` – dokümantasyon
- `SUBMISSION.md` – bu dosya
- Pitch/PDF: `MyoGuard - LM 5.0 Final Proje Raporu.pdf`
- Video demo: ayrı link/dosya olarak sağlanır

## Kontrol Listesi
- Kurulumsuz lokal açılıyor mu?
- `test_students.csv` başarıyla içe aktarılıyor mu?
- `Oturmayı Optimize Et` sonrası metrikler görünüyor mu?
- `Sonuçları Dışa Aktar` çıktısında `seating_order` yer alıyor mu?
- 2 dakika içinde anlaşılır bir deneyim sağlıyor mu?

## Notlar
- Gizlilik: Tüm işlemler tarayıcıda lokal yapılır; veri dışarı gönderilmez.
- Tarayıcı: Chrome önerilir; bazı tarayıcılarda file‑URL davranışı farklı olabilir.


