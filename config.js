/* FOREVYE ID — yapılandırma
 * Sunucuyu bağlarken yalnızca bu dosyayı değiştirmeniz yeterlidir.
 *
 *  MOCK: true  → sunucu yok; tarayıcıda (localStorage) çalışan demo arka uç.
 *  MOCK: false → API_BASE adresindeki gerçek Identity Service kullanılır.
 *
 *  İKİ GITHUB HESABI / İKİ CLOUDFLARE HESABI: bu site mhaforevye.github.io'da yayınlanır; API_BASE ise Mikro-Klima Worker'ının (workers.dev alt alanı: forevye)
 *  adresidir ve Nexus Worker'ından (forevyenexus) FARKLI bir Cloudflare hesabındadır. Worker, iki GitHub origin'ini KENDİ KODUNDA sabit tutar
 *  (MikroKlimaKontrolMerkezi/worker/origins.js) — Cloudflare panelindeki değişkenlere bağlı değildir. Doğrulama: Mikro-Klima'da  npm run verify:live
 * *  Identity Service = Mikro-Klima Worker'ı (/identity/*). Sunucu tarafında: wrangler.toml → ID_ORIGIN bu sitenin adresi olmalı,
 *  gizli değerler RESEND_API_KEY (+ EMAIL_FROM) ayarlanmalı, schema.sql D1'e uygulanmalı. Bkz. mikro-klima/BAGLANTI-FOREVYE.md
 */
window.FOREVYE_CONFIG = {
  MOCK: false,
  API_BASE: "https://mikroklimakontrolmerkezi.forevye.workers.dev",   // Kimlik API Worker adresi; HTTPS, sonunda "/" olmamalı
  API_TIMEOUT_MS: 12000,                 // İstek başına üst sınır; takılı kalan istekler arayüzü kilitlemez
  GOOGLE_CLIENT_ID: "",                   // Google ile giriş için (MOCK:false iken)
  // Uygulama kartı/görseli tıklanınca açılacak GitHub Pages adresleri.
  // Sunucu appUrl döndürürse sunucu adresi önceliklidir; dönmezse aşağıdaki adresler kullanılır.
  // GitHub Pages başka hesaptaysa yalnızca ilgili URL'nin alan adını değiştirin.
  APP_URLS: {
    "sanal-banka": "https://mhaforevye.github.io/forevye_nexus_bank/",
    "nexus-pass": "https://mhaforevye.github.io/nexus-pass/",
    "mikro-klima": "https://mhaforevye.github.io/MikroKlimaKontrolMerkezi/",
    "print": "https://frovyes.github.io/mikro_baski/",
    "retro-camera": "https://mhaforevye.github.io/retro-camera/",
    "mantar-pano": "https://frovyes.github.io/mantarpano/",
    "zamanlayici": "https://mhaforevye.github.io/zamanlayici/",
    "mikro-qr": "https://mhaforevye.github.io/MikroQR/",
    "mikro-barkod": "https://frovyes.github.io/mikro_barkod/",
    "mikro-element": "https://frovyes.github.io/mikro_element/",
    "mikro-plan": "https://frovyes.github.io/mikro_plan/",
    "nexus-market": "https://mhaforevye.github.io/nexus-market/",
    "asfalt-ruzgari": "https://frovyes.github.io/Asfalt-Ruzgari/",
    "market": "https://mhaforevye.github.io/market/",
    "mikro-dosya-merkezi": "https://mhaforevye.github.io/Mikro_Dosya_Merkezi/",
    "mikro-fark": "https://mhaforevye.github.io/Mikro_Fark/",
    "nexus-gorsel": "https://mhaforevye.github.io/nexus-gosel/",
    "mikro-simulasyon": "https://frovyes.github.io/mikro_simulasyon/",
    "cevaplar-kitabi": "https://frovyes.github.io/cevaplar-kitabi/",
    "mikro-forge": "https://frovyes.github.io/mikro_forge/",
    "mikro-fraktal": "https://frovyes.github.io/mikro_fraktal/",
    "mikro-test": "https://frovyes.github.io/mikro_test/"
  },
  PASSWORD_MIN_LENGTH: 10,                // şartnamede belirtilmedi; öneri değeri
  PHOTO_MAX_BYTES: 1900000,               // şartname 2 MB; sunucu (D1 satır sınırı) 1,9 MB'a kadar kabul eder. İstemci fotoğrafı zaten küçültüp kırpar
  PHOTO_COOLDOWN_HOURS: 24,               // şartname: 24 saatte bir
  USERNAME_FIRST_WINDOW_HOURS: 48,        // şartname: ilk 48 saat
  USERNAME_FIRST_WINDOW_MAX_CHANGES: 2,   // şartname: en fazla 2 değişiklik
  USERNAME_COOLDOWN_DAYS: 15              // şartname: sonrasında 15 gün bekleme
};
