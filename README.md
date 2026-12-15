# FOREVYE ID — Kimlik Merkezi

FOREVYE ekosistemindeki uygulamalar için ortak kimlik hesabı arayüzüdür. Bu repo GitHub Pages üzerinde yayımlanan statik ön yüzü içerir.

## Çalışma ayarları

`config.js` içinde üretim için `MOCK: false` ve `API_BASE` olarak Identity Worker adresi kullanılır. Varsayılan API adresi `https://mikroklimakontrolmerkezi.forevye.workers.dev` şeklindedir. `API_BASE` sonunda `/` olmamalıdır.

## Sayfalar ve özellikler

- E-posta/parola ile kayıt ve giriş, e-posta doğrulama ve parola sıfırlama
- İki aşamalı doğrulama, güvenlik durumu özeti, oturum yönetimi ve güvenlik olayları
- Merkezi kullanıcı adı ve profil fotoğrafı
- Uygulama/izin merkezi: uygulama bağlantıları, izin kapsamları, gerçek kapak/ikon kullanımı, görünen ad ve erişimi kaldırma
- Gizlilik merkezi: mevcut ID API verilerinin tarayıcıda JSON olarak dışa aktarılması ve bağlı uygulamaların özeti
- FOREVYE ID Passport: aynı cihazda QR olmadan mevcut PKCE yönlendirmesi; başka ekranda QR gösterilip telefonla onaylanacak eşleştirmenin açıklamalı akışı
- `sanal-banka` için PKCE tabanlı uygulama yetkilendirme ekranı (`/#/baglan`)
- Uygulamalar başlığında masaüstüne uyarlanmış masa lambası detayı; mobilde alanı daraltmaması için gizlenir

Arayüzde kalıcı sunucu durumu, bağlantı sınama düğmesi veya teknik tanı kopyalama eylemi bulunmaz. Kullanıcıya yalnızca ilgili işlem başarısız olduğunda sade bir hata ve yeniden deneme olanağı sunulur.

## GitHub Pages

1. Dosyaları repo köküne yükleyin.
2. Settings → Pages → Branch `main`, folder `/(root)` seçip kaydedin.
3. FOREVYE ID adresi `https://mhaforevye.github.io/forevye-id/` olmalıdır.

## Worker ve CORS

Identity API Worker `API_BASE` adresinde çalışmalıdır (Mikro-Klima Worker'ı). İki GitHub hesabının origin'leri (`https://mhaforevye.github.io`, `https://frovyes.github.io`) Worker'ın **kendi kodunda sabittir** (`MikroKlimaKontrolMerkezi/worker/origins.js`); Cloudflare panelindeki `ID_ORIGIN` gibi değişkenler yalnızca ek adres içindir. `OPTIONS` istekleri, `GET, POST, PATCH, DELETE, OPTIONS` yöntemleri ve `Authorization, Content-Type` başlıkları desteklenir; CORS başlıkları hata yanıtlarında da bulunur. Ayrıntılar `MIKRO-KLIMA-WORKER-CORS-ENTEGRASYONU.md` ve `SUNUCU-BAGLANTI-KONTROLU.md` içindedir.

## Asfalt Rüzgârı bağlantısı

- Asfalt Rüzgârı Pages yayını `https://frovyes.github.io/Asfalt-Ruzgari/` adresindedir ve FOREVYE ID'de `asfalt-ruzgari` uygulama kimliğini kullanır.
- ID giriş/jeton servisi değişmez: Asfalt'ın `CFG.fid.api` ve bu sitenin `API_BASE` değeri Mikro-Klima Worker'ını (`https://mikroklimakontrolmerkezi.forevye.workers.dev`) gösterir.
- Asfalt'ın FN bakiyesi ve dönüşüm isteği önce Mikro-Klima Worker'ında uygulama jetonuyla doğrulanır; Nexus Banka'ya geçiş Mikro-Klima'dan HMAC imzalı sunucu isteğiyle yapılır. Asfalt tarayıcısına Nexus Worker adresi veya gizli anahtar verilmez.
- Nexus Worker ayrı Cloudflare hesabında `https://forevye-nexus.forevyenexus.workers.dev` adresindedir; bu adres yalnızca Mikro-Klima'nın `NEXUS_BANK_API_URL` yapılandırmasında kullanılır.

## Nexus Banka bağlantısı

Nexus Banka Worker'ı `ID_URL` ile bu GitHub Pages arayüzünü, `ID_API_URL` ile Identity API Worker'ını kullanır. Banka `sanal-banka` uygulama kimliği ve PKCE ile bir giriş isteği başlatır. Kullanıcı FOREVYE ID'de oturum açıp izin verdiğinde tek kullanımlık yetkilendirme kodu banka callback adresine döner; banka kodu sunucudan sunucuya `POST /identity/token/exchange` çağrısıyla doğrular. ID parolası bankaya gönderilmez.

## Backend kapsamı ve doğrulama sınırı

Bu repo statik ön yüzü, istemci API katmanını ve CORS entegrasyon notlarını içerir. Identity Worker'ın tam kimlik doğrulama kaynak kodu, D1 migration dosyaları ve Cloudflare dağıtım ayarları bu ZIP'te değildir. Bu nedenle yerel testler istemci sözleşmesini, yetkilendirme isteği üretimini ve banka callback'inin simüle edilmiş yanıtla bağlanmasını doğrular; canlı Identity Worker erişimini veya gerçek kullanıcıyla uçtan uca girişi tek başına kanıtlamaz. Canlı doğrulama için gerçek giriş/kayıt ve banka izin akışının yayımlanmış Worker üzerinde tamamlanması gerekir.

## Güvenlik ve gizlilik ekranı sınırları

Güvenlik merkezi ve gizlilik veri dışa aktarımı mevcut `/identity/profile`, `/identity/sessions`, `/identity/security-events` ve `/identity/apps` uçlarını kullanır. Veri dışa aktarımı yalnızca bu uçlardan arayüze dönen bilgileri içerir; uygulamaların kendi iç verilerini veya erişim jetonlarını içermez.

Passport'un aynı cihaz akışı mevcut `/#/baglan` PKCE yetkilendirmesini kullanır; QR gösterip tarama gerektirmez. Farklı ekran eşleştirmesinde QR bilgisayar/diğer ekranda gösterilir ve telefonla taranır. Bu ikinci akış için Worker tarafında tek kullanımlık, kısa ömürlü challenge/onay uçları ve D1 durum kaydı gerekir. Bu kaynak ZIP'te ilgili Worker rotaları ve migration'lar bulunmadığından farklı ekran QR akışı arayüzde açıklanır ancak etkinleştirilmez. QR güvenlik sözleşmesi `SONRAKI_ASAMA_GEREKSINIMLERI.md` içindedir.
