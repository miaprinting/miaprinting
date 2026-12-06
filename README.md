# Mia Printing — Situs Web

Situs profil usaha **Mia Printing**: digital printing, offset, sablon, dan
reklame untuk perusahaan maupun personal. Pengunjung diarahkan untuk memesan
dan bertanya lewat WhatsApp.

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
| `app/`        | Halaman: beranda, `produk/`, `artikel/`, `kontak/`, `tentang/`, halaman 404 (`not-found.tsx`), dan root layout |
| `components/` | Komponen UI. `ui/` dibuat oleh CLI shadcn; `beranda/` bagian-bagian Beranda; `kontak/` halaman Kontak (peta, jam buka, dan gaya tombolnya juga dipakai Beranda); `artikel/` blok penyusun artikel |
| `content/`    | Isi artikel, satu file per artikel di `content/artikel/`, dan tanya jawab umum (`faq.tsx`) |
| `lib/`        | Data dan fungsi bantu yang dipakai bersama                                                |
| `hooks/`      | React hooks                                                                               |
| `public/`     | Gambar statis: foto Hero, foto produk di `public/produk/`, foto artikel di `public/artikel/`, `logo.png` (logo untuk data terstruktur), dan logo SVG untuk latar gelap: `logo-mia-printing-latar-gelap.svg` (Footer) dan versi `-tanpa-tagline` (Navbar) |

## Mengubah isi situs

Setiap jenis data disimpan di satu tempat, sehingga perubahan otomatis tampil
di semua halaman yang memakainya:

- **Kontak** (WhatsApp, telepon, email, alamat, peta, jam buka): `lib/contact.ts`.
  Data yang masih `null` otomatis disembunyikan atau tampil "belum diisi".
- **Menu navigasi** (Navbar dan Footer): `lib/navigation.ts`.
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
- **Logo Navbar & Footer**: `public/logo-mia-printing-latar-gelap*.svg`,
  hasil tracing otomatis dari logo JPG. Bila file logo asli (AI/CDR/SVG)
  tersedia, timpa kedua file dengan nama yang sama. Versi `-tanpa-tagline`
  adalah logo yang sama dengan bingkai (`viewBox`) dipotong di atas pita
  tagline.
- **Foto produk**: satu file per produk di `public/produk/`; timpa file
  dengan nama yang sama (lebar 1200px). Selain `kaos.webp`, `stiker.webp`,
  `neon-box.webp`, dan `huruf-timbul.webp`, fotonya masih placeholder
  bertuliskan "CONTOH" beserta saran rasionya.

- **Artikel**: satu file per artikel di `content/artikel/<slug>.tsx` (data
  SEO + isi), didaftarkan di `ARTICLES` pada `lib/articles.ts`. Fotonya di
  `public/artikel/<slug>/`, ditambah `og.jpg` 1200×630 untuk pratinjau saat
  link dibagikan. Halaman, sitemap, dan data terstruktur (schema.org)
  artikel baru dibuat otomatis. Langkah lengkapnya ada di komentar
  `lib/articles.ts`.

Alamat lama `/portofolio` dan `/layanan` dialihkan permanen ke `/produk`
(lihat `next.config.ts`).

## Catatan untuk pengembang

Next.js 16 punya banyak perubahan dibanding versi sebelumnya. Dokumentasi
yang sesuai dengan versi terpasang ada di `node_modules/next/dist/docs/`
(lihat juga `AGENTS.md`).
