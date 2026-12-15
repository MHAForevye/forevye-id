# FOREVYE ID Passport — cihazlar arası doğrulama sözleşmesi

Bu belge yalnızca Passport akışını tanımlar. Amaç, aynı telefonda QR taratmayı zorunlu kılmadan, farklı ekranda başlatılan girişin telefon üzerinden güvenli onaylanabilmesidir.

## 1. Aynı cihaz: QR olmadan yönlendirme

Telefonunda bir FOREVYE uygulamasında giriş başlatan kullanıcı, mevcut `/#/baglan` PKCE yetkilendirme ekranına yönlendirilir. FOREVYE ID oturumu varsa kullanıcı uygulama adını, yönlendirme adresini ve istenen izin kapsamlarını görür; onaydan sonra mevcut tek kullanımlık authorization code ile uygulamaya geri döner. Gerekli olduğunda giriş yapar ve aynı akışa döner.

Bu senaryoda:
- QR üretilmez ve kamera açılmaz.
- Aynı telefonda bir uygulamadan diğerine geçiş derin bağlantı/universal link veya web yönlendirmesi ile yapılır.
- Uygulama parolayı almaz; mevcut PKCE sözleşmesi korunur.
- Kullanıcı zaten izin vermişse mevcut sunucu davranışı geçerli olur; izin kapsamı değişmişse yeniden onay istenir.

## 2. Farklı ekran: QR, telefonun kamerasıyla taranır

QR, kullanıcının bilgisayarında veya başka bir ekranda açık olan uygulama tarafından gösterilir. Telefon QR'ı gösteren cihaz değil, onaylayan cihazdır.

Önerilen adımlar:
1. Bilgisayar uygulaması mevcut PKCE `client_id`, izin kapsamları ve dönüş adresiyle eşleştirme isteği başlatır.
2. Worker rastgele, kriptografik olarak güvenli, kısa ömürlü bir `request_id`/nonce üretir ve isteği D1'e `pending` durumunda kaydeder.
3. Bilgisayar yalnızca bu isteğe ait QR'ı gösterir. QR'ın içinde parola, User ID, e-posta veya bearer/refresh token bulunmaz; yalnızca kısa ömürlü eşleştirme referansı ve doğrulama verisi bulunur.
4. Telefon kamerası QR'ı okur; FOREVYE ID sunucuya isteği sorar. Telefon, uygulama adını, doğrulanmış alan adını, cihaz/oturum bilgisini ve istenen izinleri onaydan önce gösterir.
5. Kullanıcı açıkça onaylarsa ve oturum yeterince güncelse Worker isteği `approved` olarak tek sefer tüketilebilir duruma getirir. Reddedilirse `denied` olur.
6. Bilgisayar yalnızca kendi bekleyen isteğinin sonucunu alır. Başarılı tamamlamada mevcut PKCE akışındaki tek kullanımlık kod değişimi ve redirect doğrulamaları uygulanır.

## 3. Kamera kullanılamazsa manuel eşleştirme

Bilgisayar QR'ın yanında kısa, yüksek entropili bir eşleştirme kodu gösterebilir. Kullanıcı bu kodu telefona yazar. Kod da QR ile aynı isteğe bağlı, kısa ömürlü, deneme limiti olan ve tek kullanımlık olmalıdır. Kısa kod tek başına kalıcı oturum açma sırrı değildir.

## 4. Zorunlu güvenlik koşulları

- Challenge tek kullanımlık, tahmin edilemez ve kısa ömürlü olmalı.
- İstek `client_id`, kayıtlı redirect URI, origin, PKCE challenge ve istenen scope'larla sunucu tarafında bağlanmalı.
- Tarayıcıdan gönderilen uygulama adı veya alan adı tek başına güvenilir kabul edilmemeli; kayıtlı uygulama kaydından çözülmeli.
- Onay, oturum sahibi tarafından telefonda açıkça verilmeli. Hassas kapsamlar için yakın zamanda yeniden kimlik doğrulama/2FA istenmesi değerlendirilmeli.
- `pending → approved/denied/expired/consumed` durum geçişleri atomik olmalı; aynı istek iki kez tüketilememeli.
- Onay, ret, iptal, süre aşımı ve başarısız denemeler güvenlik olaylarına yazılmalı.
- Polling kullanılırsa yalnızca kendi request ID'si için, kısa aralık ve süre/deneme sınırıyla yapılmalı; geniş katalog veya oturum verisi tekrar tekrar çekilmemeli.
- QR veya kısa kod tekrar kullanılamamalı; iptal ve süre aşımı bilgisayara güvenli şekilde yansıtılmalı.

## 5. Sunucu tarafında gereken dosyalar

Bu ön yüz ZIP'inde Identity Worker'ın tam giriş dosyası, D1 migration'ları ve canlı kimlik rotaları bulunmadığından farklı ekran eşleştirmesi etkinleştirilmemiştir. Gerçek uygulama öncesi ilgili Worker route/helper dosyaları, D1 şeması/migration'ları, gizli değerleri çıkarılmış Wrangler binding tanımları ve testler incelenmelidir. Bu dosyalar incelenmeden yeni endpoint adı, tablo veya deploy değişikliği varsayılmamalıdır.

## 6. Bu yamadaki gerçek durum

- Aynı cihaz girişi: mevcut `/#/baglan` PKCE akışıyla desteklenir.
- Farklı ekran QR eşleştirmesi: arayüzde akış ve güvenlik sözleşmesi açıklanır; henüz çalışır QR/tarama düğmesi yoktur.
- Identity Worker, IP/Worker uçları, D1 ve canlı sunucu ayarları bu yamada değiştirilmez.
