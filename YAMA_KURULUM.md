# FOREVYE ID — Güvenlik, izin ve Passport yaması

## Kurulum

1. Mevcut GitHub deposunun yedeğini alın.
2. ZIP içindeki `forevye-id-main/` klasörünü açın ve içindeki dosyaları mevcut deponun aynı yollarına yükleyerek üzerine yazın.
3. Bu, önceki `FOREVYE_ID_Guvenlik_ve_Kalite_Yamasi_v2.zip` dosyasının yerine kullanılacak birleştirilmiş güncel yamadır. Önceki yamayı ayrıca uygulamanız gerekmez.
4. ZIP'te bulunmayan dosyalar değiştirilmez. Özellikle `api.js`, `config.js`, `worker/`, CORS dosyaları, D1 ve Worker ayarları aynen kalır.
5. `index.html` eski `board.js` görsel widget'ını yüklemez. Dosya depoda kalabilir; çalıştırılmaz.

## Neler dahil?

- Masaüstü ve mobil Uygulamalar ekranı düzeni, gerçek kapak/ikon önceliği.
- Güvenlik merkezi, oturum ve olay görünümü.
- Uygulama/izin merkezi.
- Gizlilik ekranı ve mevcut ID API verilerinin yerel JSON dışa aktarımı.
- FOREVYE ID Passport: aynı cihazda QR'sız PKCE yönlendirmesi ile başka ekranda telefonla QR eşleştirme arasındaki farkı ve güvenlik adımlarını açıkça gösterir.

## Passport sınırı

Aynı cihaz girişi mevcut `/#/baglan` PKCE akışı ile çalışır. Bilgisayar ekranındaki QR'ı telefonla onaylama akışı için Identity Worker ve D1 tarafında challenge, tek kullanımlık onay ve durum kontrolü gerekir. Bunlar kaynak ZIP'te olmadığı için bu yamada QR üretimi/tarama çalışıyormuş gibi sunulmaz.

## Kontrol

`node --test test/id-dashboard.test.mjs` komutuyla ön yüz sözleşme/regresyon testleri çalıştırılabilir. Bu testler canlı Worker veya gerçek kullanıcı hesabıyla uçtan uca giriş testi değildir.
