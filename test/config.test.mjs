import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const load = () => { const w = {}; vm.runInNewContext(readFileSync(new URL('../config.js', import.meta.url), 'utf8'), { window: w }); return w.FOREVYE_CONFIG; };

test('config.js: üretim ayarı gerçek Identity Worker\'a işaret eder (MOCK kapalı, HTTPS, sonda / yok)', () => {
  const c = load();
  assert.equal(c.MOCK, false);
  assert.match(c.API_BASE, /^https:\/\/[a-z0-9.-]+\.workers\.dev$/, 'API_BASE https + workers.dev olmalı, sonunda / olmamalı');
  assert.equal(c.API_BASE, 'https://mikroklimakontrolmerkezi.forevye.workers.dev');
});
test('worker/identity-cors.mjs yedek modül olarak işaretli (Mikro-Klima Worker\'ı CORS\'u kendi yönetir)', () => {
  assert.match(readFileSync(new URL('../worker/identity-cors.mjs', import.meta.url), 'utf8'), /YEDEK \/ ESKİ MODÜL/);
});

test('config.js: Retro Camera ve Zamanlayıcı Pass/Mikro-Klima yayın kökenleriyle eşleşir', () => {
  const c = load();
  assert.equal(c.APP_URLS['retro-camera'], 'https://mhaforevye.github.io/retro-camera/');
  assert.equal(c.APP_URLS.zamanlayici, 'https://mhaforevye.github.io/zamanlayici/');
  assert.equal(c.APP_URLS['sanal-banka'], 'https://mhaforevye.github.io/forevye_nexus_bank/');
  assert.equal(c.APP_URLS.print, 'https://frovyes.github.io/mikro_baski/');
  assert.equal(c.APP_URLS['mikro-simulasyon'], 'https://frovyes.github.io/mikro_simulasyon/');
  assert.equal(c.APP_URLS['cevaplar-kitabi'], 'https://frovyes.github.io/cevaplar-kitabi/');
  assert.equal(c.APP_URLS['mikro-forge'], 'https://frovyes.github.io/mikro_forge/');
  assert.equal(c.APP_URLS['mikro-fraktal'], 'https://frovyes.github.io/mikro_fraktal/');
  assert.equal(c.APP_URLS['mikro-test'], 'https://frovyes.github.io/mikro_test/');
  assert.equal(c.APP_URLS['mikro-barkod'], 'https://frovyes.github.io/mikro_barkod/');
  assert.equal(c.APP_URLS['mikro-element'], 'https://frovyes.github.io/mikro_element/');
  assert.equal(c.APP_URLS['mikro-plan'], 'https://frovyes.github.io/mikro_plan/');
  assert.equal(c.APP_URLS['nexus-market'], 'https://mhaforevye.github.io/nexus-market/');
  assert.equal(c.APP_URLS.market, 'https://mhaforevye.github.io/market/');
  assert.equal(c.APP_URLS['mikro-dosya-merkezi'], 'https://mhaforevye.github.io/Mikro_Dosya_Merkezi/');
  assert.equal(c.APP_URLS['mikro-fark'], 'https://mhaforevye.github.io/Mikro_Fark/');
});
