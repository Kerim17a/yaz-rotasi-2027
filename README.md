# Yaz Rotası | Work & Travel 2027

## Hızlı başlangıç

ZIP'i çıkar ve `dist/Yaz-Rotasi-2027.html` dosyasını tarayıcıda aç. Bu tek dosya görselleri, yazı tipini ve ilan PDF'lerini içerir. Haritalar ve harici bağlantılar internet bağlantısı gerektirir.

## Kaynak kodu

- `dist/index.html` ana sayfadır.
- `dist/style.css` masaüstü ve mobil tasarımı içerir.
- `dist/app.js` filtreleri, karşılaştırmayı, favorileri ve bütçe hesabını çalıştırır.
- `dist/jobs.js` ilan verilerini ve danışman notlarını içerir.
- `dist/sources.js` ilan, harita ve işveren bağlantılarını eşleştirir.
- `dist/assets/` görselleri, logoyu, Inter yazı tipini ve lisansını içerir.
- `dist/profiles/` sitede kullanılan 13 farklı otelin PDF'lerini içerir.

## Düzenleme ve yayın

Kaynak dosyalarını düzenledikten sonra proje kökünde Node.js ile aşağıdaki komutları çalıştır. Ek paket gerekmez.

```sh
node offline.mjs
node check.mjs
```

İlk komut tek dosyalık çevrimdışı sürümü yeniler. İkincisi hesapları ve veri tutarlılığını denetler. İlan verilerini değiştirirsen testlerdeki beklenen değerleri de gözden geçir.

Statik sunucuda yayın kökü olarak `dist/` klasörünü seç. Bu klasör orijinal ilan PDF'lerini de içerir. `.openai/hosting.json` mevcut yayının proje kimliğini içerir. Başka bir sunucuda gerekli değildir.
