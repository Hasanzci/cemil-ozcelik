# cemilozcelik.com · Kurulum Rehberi

## 1. GitHub'a yükle
1. GitHub'da **Hasanzci/cemilozcelik** adında public bir repo aç. Adı farklı olursa `admin/config.yml` içindeki `repo:` satırını ona göre değiştir.
2. Bu klasördeki her şeyi reponun köküne yükle. `index.html` en üstte olmalı. `.nojekyll` ve `CNAME` dosyalarını da unutma.
3. Repoda **Settings → Pages** bölümüne git. Source olarak "Deploy from a branch", branch olarak `main` ve `/ (root)` seç.

## 2. Domaini bağla (cemilozcelik.com)
Domaini aldığın yerde DNS ayarlarına şu kayıtları gir:
- `A` kayıtları (@): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` kaydı (www): `hasanzci.github.io`

Sonra Settings → Pages bölümünde Custom domain alanına `cemilozcelik.com` yaz. Birkaç dakika ile birkaç saat sonra **Enforce HTTPS** seçeneğini işaretle.

## 3. Admin paneli (dayın için)
- Adres: **cemilozcelik.com/admin**
- İlk girişte bir kez token oluşturmak gerekiyor:
  1. **Sign In with Token** düğmesine bas. Açılan bağlantı GitHub'ın token sayfasına gider.
  2. Fine-grained token oluştur. Sadece bu repoyu seç, **Contents: Read and write** iznini ver ve süreyi uzun tut (örneğin 1 yıl).
  3. Token'ı kopyalayıp panele yapıştır. Tarayıcı token'ı hatırlar, bir daha sorulmaz.
- Panelde dört bölüm var:
  - 🎨 **Eserler**: Tablo ekleme, ad, boyut, fiyat ve "Satılık / Satıldı / Sergide" durumu.
  - 📷 **Fotoğraf Galerisi**: Fotoğraf yükleme ve kategori seçme.
  - 🐾 **Yavrular**: Her yavrunun fotoğrafı ve kısa anlatımı.
  - ✍️ **Site Metinleri ve İletişim**: WhatsApp, e-posta, Instagram ve tüm metinler.
- Telefondan çekilen büyük fotoğraflar yüklenirken otomatik olarak küçültülür (WebP, en fazla 2000 px).
- **Save** dendikten 1–2 dakika sonra değişiklik sitede görünür.

## 4. Bilgisayarda önizleme
`index.html` dosyasına çift tıklaman yeterli. Bu şekilde açılınca site `content/yedek-icerik.js` dosyasını okur. Canlı sitede ise her zaman panelin düzenlediği güncel JSON dosyaları kullanılır.

## Dosya yapısı
- `content/*.json`: Tüm içerik burada (panel bu dosyaları düzenler).
- `images/`: Fotoğraflar. Panelden yüklenenler `images/uploads` klasörüne gider.
- `admin/`: Yönetim paneli (Sveltia CMS).
