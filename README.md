# Mia Printing — Situs Web

Situs profil usaha **Mia Printing**: digital printing, offset, sablon, dan
reklame untuk perusahaan maupun personal. Pengunjung diarahkan untuk memesan
dan bertanya lewat WhatsApp.

Situsnya enam bahasa: Indonesia di alamat biasa (`/produk`), lalu Inggris
(`/en/products`), Melayu (`/ms/produk`), Mandarin (`/zh/products`), Jepang
(`/ja/products`), dan Korea (`/ko/products`). Lihat bagian
[Bahasa](#bahasa).

Dibangun dengan Next.js 16 (App Router), React 19, Tailwind CSS v4, komponen
shadcn/ui (berbasis Base UI), ikon lucide-react, dan Vercel Web Analytics.

## Menjalankan di komputer lokal

Butuh Node.js versi 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Lalu buka <http://localhost:3000>.

| Perintah        | Fungsi                                     |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Server pengembangan dengan pembaruan otomatis |
| `npm run build` | Build untuk produksi                       |
| `npm run start` | Menjalankan hasil build                    |
| `npm run lint`  | Pemeriksaan kode dengan ESLint             |

## Struktur folder

| Folder        | Isi                                                                                       |
| ------------- | ----------------------------------------------------------------------------------------- |
| `app/`        | Halaman. `(id)/` situs Indonesia (beranda, `produk/`, `artikel/`, `kontak/`, `tentang/`, 404), `(en)/en/` situs Inggris (`products/`, `articles/`, `contact/`, `about/`), `(ms)/ms/` situs Melayu (`produk/`, `artikel/`, `hubungi/`, `tentang/`), lalu `(zh)/zh/`, `(ja)/ja/`, dan `(ko)/ko/` dengan alamat seperti situs Inggris. Masing-masing punya root layout sendiri. File halamannya pendek; isinya di `components/` |
| `components/` | Komponen UI. `ui/` dibuat oleh CLI shadcn; `beranda/` Beranda dan bagian-bagiannya; `produk/` halaman Produk; `kontak/` halaman Kontak (peta, jam buka, dan gaya tombolnya juga dipakai Beranda); `artikel/` halaman artikel: kepala, isi, alat bantu, dan penutup, beserta gayanya (`sign.css`); `root-document.tsx` kerangka HTML semua bahasa |
| `content/`    | Isi artikel, satu file per artikel di `content/artikel/` (terjemahannya di `content/artikel/en/`, `ms/`, `zh/`, `ja/`, `ko/`) beserta panduan menulisnya (`PANDUAN.md`), dan tanya jawab umum (`faq.tsx`) |
| `lib/`        | Data dan fungsi bantu yang dipakai bersama                                                |
| `hooks/`      | React hooks                                                                               |
| `public/`     | Gambar statis: foto Hero, foto produk di `public/produk/`, foto artikel di `public/artikel/`, `logo.png` (logo untuk data terstruktur), `logo-mia-printing-latar-gelap.svg` (logo untuk latar gelap di Navbar & Footer), dan `opengraph-image.jpg` (pratinjau saat link dibagikan) |

## Mengubah isi situs

Setiap jenis data disimpan di satu tempat, sehingga perubahan otomatis tampil
di semua halaman yang memakainya. Teks ditulis dalam semua bahasa
berdampingan, mis. `title: { id: "Kartu Nama", en: "Business cards", ms:
"Kad nama", zh: "名片", ja: "名刺", ko: "명함" }`; ubah semuanya bersamaan.

- **Kontak** (WhatsApp, telepon, email, alamat, peta, jam buka): `lib/contact.ts`.
  Data yang masih `null` otomatis disembunyikan atau tampil "belum diisi".
  Patokan, info parkir, dan waktu balas diisi dalam setiap bahasa.
- **Menu navigasi** (Navbar dan Footer) dan alamat setiap halaman di setiap
  bahasa: `lib/navigation.ts`.
- **Lini layanan** (halaman Produk dan Footer): `lib/service-lines.ts`.
- **Daftar produk** (halaman Produk & Beranda): `PRODUCTS` di `lib/products.ts`.
  Harga mulai dari (`priceFrom`) dan waktu pengerjaan (`leadTime`) bersifat
  opsional; selama kosong, Beranda hanya menampilkan tombol "Tanya harga".
  Produk yang tampil di Beranda: `FEATURED_PRODUCTS` di file yang sama.
- **Beranda**: musim cetak di `lib/seasons.ts` (perbarui tiap tahun, isi
  batas pesan), legalitas & ketentuan pembayaran di `lib/company.ts`, dan
  testimoni di `lib/testimonials.ts`. Data yang masih kosong otomatis
  disembunyikan. Beranda dibuat ulang paling lambat sehari sekali
  (`revalidate`), jadi blok musim berganti sendiri.
- **Tanya jawab umum** (halaman Kontak & Beranda): `content/faq.tsx`.
- **Logo Navbar & Footer**: `public/logo-mia-printing-latar-gelap.svg`,
  hasil tracing otomatis dari logo JPG. Bila file logo asli (AI/CDR/SVG)
  untuk latar gelap tersedia, timpa file ini dengan nama yang sama.
- **Foto produk**: satu file per produk di `public/produk/`; timpa file
  dengan nama yang sama (lebar 1200px). Yang sudah foto asli: `kaos.webp`,
  `stiker.webp`, dan semua produk Reklame kecuali `billboard.webp`. Sisanya
  masih placeholder bertuliskan "CONTOH" beserta saran rasionya.

- **Artikel**: satu file per artikel di `content/artikel/<slug>.tsx` (data
  SEO + isi), dan terjemahannya di folder bahasanya (`content/artikel/en/`,
  `ms/`, `zh/`, `ja/`, `ko/`). Semuanya dipasangkan di `ARTICLE_SETS` pada
  `lib/articles.ts`. Fotonya di
  `public/artikel/<slug>/`, ditambah `og.jpg` 1200×630 untuk pratinjau saat
  link dibagikan. Halaman, sitemap, dan data terstruktur (schema.org)
  artikel baru dibuat otomatis. Langkah lengkapnya ada di komentar
  `lib/articles.ts`, dan gaya tulisannya di `content/artikel/PANDUAN.md`.
  Halaman artikel punya mode malam (bawaan) dan siang. Warna kedua mode,
  dinding, dan nyala hurufnya diatur di `components/artikel/sign.css`.

Alamat lama `/portofolio` dan `/layanan` dialihkan permanen ke `/produk`
(lihat `next.config.ts`).

## Bahasa

Bahasa tambahannya mengikuti negara yang paling sering membeli produk sejenis
(cetakan, papan nama, kaos, kemasan) dari Indonesia: Malaysia (Melayu),
Tiongkok (Mandarin), Jepang, dan Korea Selatan. Pembeli di Singapura, Amerika
Serikat, dan Filipina dilayani versi Inggris.

- **Alamat.** Situs Indonesia tetap di alamat lamanya. Bahasa lain di bawah
  awalannya: Inggris memakai kata Inggris (`/en/products`), Melayu kata Melayu
  (`/ms/produk`, `/ms/hubungi`), dan Mandarin, Jepang, serta Korea memakai
  kata Inggris (`/ja/products`) supaya alamatnya tidak berubah jadi kode
  persen saat dibagikan. Daftarnya di `PAGES` (`lib/navigation.ts`).
- **Root layout.** Setiap bahasa punya root layout sendiri (`app/(id)`,
  `app/(en)`, `app/(ms)`, ...), supaya `<html lang>` benar sejak HTML server.
  Isi halamannya sama-sama dari komponen di `components/`, yang menerima
  `locale`.
- **Teks.** Data bersama memakai tipe `Localized` (`{ id, en, ms, zh, ja, ko
  }`), teks satu komponen ditulis dengan `localized()` di file komponennya
  (`lib/i18n.ts`). TypeScript menolak build bila ada bahasa yang kurang.
- **Ganti bahasa.** Tombol bahasa di Navbar membuka daftar semua bahasa, dan
  setiap pilihan membuka halaman yang sama di bahasa itu; alamatnya dihitung
  dari `lib/language-links.ts`. Footer juga menautkan beranda setiap bahasa.
  Tidak ada pengalihan otomatis menurut bahasa browser.
- **SEO.** Setiap halaman memasang `hreflang` ke semua versi bahasanya
  (Mandarin sebagai `zh-Hans`, `x-default` ke versi Inggris), dan sitemap
  memuat semuanya.
- **WhatsApp.** Pesan otomatis ditulis dalam bahasa halaman, supaya
  pengunjungnya mengerti apa yang ia kirim. Dari halaman Melayu, Mandarin,
  Jepang, dan Korea, pesannya disertai terjemahan Indonesia dalam kurung siku
  untuk admin, mis. `サイズ [Ukuran]:` (`NEEDS_INDONESIAN` di
  `lib/contact.ts`). Karena itu baris isian pesan di bahasa-bahasa itu harus
  sama jumlah dan urutannya dengan versi Indonesia.
- **Huruf.** Geist dan Comfortaa tidak punya huruf Han, kana, dan Hangul, jadi
  halaman Mandarin, Jepang, dan Korea memakai font sistem menurut `lang`.
  Penyesuaiannya (jarak huruf, pemenggalan kata Korea) ada di
  `app/globals.css`.
- **Halaman baru** perlu satu file rute per bahasa yang memakai komponen yang
  sama, alamatnya didaftarkan di `PAGES`, dan teksnya ditulis dalam semua
  bahasa.

## Catatan untuk pengembang

Next.js 16 punya banyak perubahan dibanding versi sebelumnya. Dokumentasi
yang sesuai dengan versi terpasang ada di `node_modules/next/dist/docs/`
(lihat juga `AGENTS.md`).
