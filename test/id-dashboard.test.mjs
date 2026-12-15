import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const app = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const index = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const lamp = fs.readFileSync(new URL('../lamp.js', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../style.css', import.meta.url), 'utf8');

test('güvenlik merkezi mevcut profil, oturum ve olay sözleşmesini kullanır', () => {
  assert.match(app, /async function vSecurity\(\)/);
  assert.match(app, /api\.me\(\)/);
  assert.match(app, /api\.sessions\(\)/);
  assert.match(app, /api\.events\(\)/);
  assert.match(app, /Passkey \/ cihaz anahtarı/);
  assert.match(app, /Worker desteği gerekli/);
});

test('gizlilik merkezi yalnızca mevcut ID API verilerini dışa aktarır ve tokenları dahil etmez', () => {
  assert.match(app, /async function vPrivacy\(\)/);
  assert.match(app, /Hesap verilerimi dışa aktar/);
  assert.match(app, /connectedApplications/);
  assert.match(app, /securityEvents/);
  const exportBlock = app.slice(app.indexOf('const exportData = {'), app.indexOf('const blob = new Blob'));
  assert.doesNotMatch(exportBlock, /accessToken|refreshToken|password|secret\s*:/i);
});

test('uygulama kapaklarında hazır kapak ve resmi favicon/ikon kullanılır; rastgele SVG kapak üretilmez', () => {
  assert.match(app, /a\.coverUrl/);
  assert.match(app, /a\.iconUrl/);
  assert.match(app, /function siteFavicon/);
  assert.doesNotMatch(app, /APP_ART|function appArt/);
});

test('eski pano widget yüklenmez; lamba yalnızca masaüstü uygulama başlık alanına bağlanır', () => {
  assert.doesNotMatch(index, /board\.js/);
  assert.match(app, /apps-lamp-slot/);
  assert.match(lamp, /\.apps-lamp-slot/);
  assert.match(lamp, /min-width: 761px/);
  assert.match(css, /\.apps-lamp-slot\{display:none\}/);
});

test('Passport aynı cihaz akışında QR gerektirmez ve mevcut PKCE yetkilendirmesine dayanır', () => {
  assert.match(app, /async function vPassport\(\)/);
  assert.match(app, /Bu telefonda veya aynı cihazda/);
  assert.match(app, /QR yok, kamera yok/);
  assert.match(app, /#\/baglan/);
  assert.match(app, /Mevcut PKCE yetkilendirme akışı/);
  assert.match(app, /"\/passport": vPassport/);
  assert.match(app, /"\/passport"/);
});

test('Passport çapraz cihaz QR akışında QR bilgisayar ekranında gösterilir ve henüz sahte tarama sunulmaz', () => {
  assert.match(app, /Bilgisayarda veya başka ekranda/);
  assert.match(app, /QR bilgisayarın\/diğer ekranın üzerinde gösterilir/);
  assert.match(app, /Worker desteği gerekli/);
  assert.match(app, /sahte QR veya çalışıyormuş gibi bir tarama düğmesi gösterilmiyor/);
  assert.doesNotMatch(app, /getUserMedia\(|new BarcodeDetector\(/);
});

test('Passport güvenlik sözleşmesi kısa ömür, tek kullanım, açık onay ve manuel kod alternatifini kapsar', () => {
  assert.match(app, /Kalıcı QR yok/);
  assert.match(app, /Kısa ömür ve tek kullanım/);
  assert.match(app, /Önce neye izin verdiğini gör/);
  assert.match(app, /Elle kod alternatifi/);
});
