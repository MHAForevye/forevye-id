# FOREVYE ID – Uygulama kartı bağlantı yaması

## Değişen dosyalar

Bu dosyaları FOREVYE ID GitHub deposunun köküne, aynı göreli yollarla kopyalayın:

- `config.js` – uygulamaların açılış adreslerini `APP_URLS` altında tanımlar.
- `api.js` – `/identity/apps` sunucu yanıtında `appUrl` yoksa `APP_URLS` değerini uygular. Sunucu gelecekte `appUrl` döndürürse sunucu değeri önceliklidir.
- `app.js` – uygulama görselini tıklanabilir bağlantı yapar ve kartta `Uygulamayı aç` düğmesi gösterir.
- `style.css` – görsel bağlantısı için hover ve klavye odağı görünümü.
- `test/apps-api.test.mjs` – uygulama URL eşlemesi ve tıklanabilir görsel için otomatik testler.

## Kurulum

1. FOREVYE ID deposunun yedeğini alın.
2. ZIP içindeki dosyaları repo köküne çıkarın; `test/` klasörünü de aynı konuma yerleştirin.
3. `config.js` içindeki `APP_URLS` tablosunda bir uygulamanın Pages adresi farklıysa yalnızca o satırdaki URL'yi güncelleyin.
4. Değişiklikleri GitHub'a gönderip mevcut GitHub Pages yayın akışınızın tamamlanmasını bekleyin.

Kartın görseline tıklamak ve `Uygulamayı aç` düğmesini kullanmak aynı sayfayı yeni sekmede açar. Askıya alınmış uygulama kartları açılış bağlantısı göstermez.

## Sunucu güvenliği ve kapsam

Bu yama yalnızca FOREVYE ID statik ön yüzünü değiştirir. `API_BASE`, `MOCK`, kimlik Worker'ı, CORS, D1, `/identity/*` uçları, oturum jetonları, PKCE ve abonelik/Kristal kodları değiştirilmemiştir. Worker deploy gerekmez.

Mantar Pano adresi, Mikro-Klima projesindeki mevcut Mantar Pano bağlantısıyla aynıdır: `https://frovyes.github.io/mantarpano/`. Diğer uygulamaların adresleri mevcut Worker dönüş yolu adları ve FOREVYE ID'nin `mhaforevye.github.io` yayın alanı esas alınarak düzenlenmiştir; canlı Pages yanıtı bu çalışma ortamından doğrulanamadı. Bir uygulamanız `frovyes.github.io` üzerinde ya da farklı repo adıyla yayınlanıyorsa ilgili `APP_URLS` satırını gerçek Pages adresiyle değiştirin.

## Test

FOREVYE ID proje kökünde:

```bash
node --test test/*.test.mjs
```

Bu yamayı hazırlarken testler: **21/21 geçti**. Ayrıca `config.js`, `api.js` ve `app.js` için Node sözdizimi kontrolü başarılı.
