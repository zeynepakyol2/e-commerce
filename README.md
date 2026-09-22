<p align="center">
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
  <img src="https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>
  <img src="https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white"/>
  <img src="https://img.shields.io/badge/Material_UI_7-007FFF?style=for-the-badge&logo=mui&logoColor=white"/>
  <img src="https://img.shields.io/badge/React_Router_7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white"/>
  <img src="https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white"/>
</p>

## Proje Hakkında

**e-commerce**, kitapların listelendiği ve detaylarının görüntülenebildiği bir kitap vitrini / e-ticaret uygulamasıdır. Kullanıcılar kitapları listeden inceleyebilir, detay sayfasında görsel ve bilgilerini görüntüleyebilir ve "sepete ekle" butonuyla sepete kitap ekleyebilir. Veriler `axios` ile bir API üzerinden çekilmekte, global state yönetimi Redux Toolkit ile, sayfa geçişleri ise React Router ile sağlanmaktadır.

## Özellikler

- Kitap listesi görüntüleme (`BookList`)
- Kitap detay sayfası (büyük kapak görseli ile)
- Sepete ekleme butonu
- Yükleme (loading) durumu gösterimi
- Çoklu sayfa yönlendirme (React Router)
- Redux Toolkit ile global state yönetimi
- Axios ile API entegrasyonu
- Material UI ve React Icons ile arayüz bileşenleri

## Kullanılan Teknolojiler

| Kategori | Teknoloji |
|---|---|
| Kütüphane | React 19 + Vite 7 |
| UI | Material UI (MUI) 7, Emotion, React Icons |
| State Yönetimi | Redux Toolkit, React Redux |
| Yönlendirme | React Router DOM 7 |
| HTTP İstekleri | Axios |
| Kod Kalitesi | ESLint (react-hooks, react-refresh eklentileri) |


## Kurulum

```bash
# Depoyu klonlayın
git clone <repo-linkiniz>
cd e-commerce

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

## Kullanılabilir Komutlar

```bash
npm run dev       # Geliştirme sunucusunu başlatır
npm run build     # Üretim (production) build alır
npm run preview   # Build alınan projeyi önizler
npm run lint      # ESLint ile kod kontrolü yapar
```

## Kullanım

1. Uygulama açıldığında ana sayfada kitap listesi (`BookList`) görüntülenir
2. Bir kitaba tıklandığında detay sayfasına (`Book`) yönlendirilir
3. Detay sayfasında kitabın büyük kapak görseli ve "Sepete Ekle" butonu yer alır
4. Sepete eklenen kitaplar Redux Toolkit store üzerinden global olarak yönetilir
5. Veriler axios ile API'den asenkron olarak çekilir, bu sırada `Loading` bileşeni gösterilir


