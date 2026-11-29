# FOREVYE ID – Gerçek UI kod yaması

Bu paket artık yalnızca açıklama dosyası değil; değiştirilmiş `board.js`, `lamp.js`, `style.css` içerir.

## Uygulananlar
- Mantar pano, uygulamalar sayfası dışındayken kaldırılır.
- Masa lambası yalnızca `#/uygulamalar` ekranında görünür.
- Pano, `FID.api.apps()` katalog listesini yükleyip mevcut kart animasyonu/ipi kullanarak uygulamaları panoya dizer. API erişilemezse eski 4 kartlı görünüm fallback olur.
- Genel ambiyans ışığı diğer sayfalarda kapatılır.
- Sidebar FOREVYE ID marka yanında küçük yeşil `ID ●` rozet stili eklenir.

## Dosyaları değiştirme
Yedek alıp projendeki aynı isimli dosyaların üzerine bu ZIP'teki dosyaları koy. `index.html` veya API dosyaları değiştirilmedi.

## Dikkat / test
Pano API katalog nesnesinden uygulama kimliği ve görünen ad alanlarını (`id/appId`, `displayName/name/title`) okur. API'nin `api.apps({page:1,pageSize:1000})` ile tam katalog döndürdüğü canlı ortamda kontrol edilmeli. Sunucu limit koyuyorsa sayfalama birleştirmesi ayrıca eklenmelidir. Yeşil ID rozeti görsel durum rozetidir, canlı bağlantı/oturum durumu göstermiyor.
