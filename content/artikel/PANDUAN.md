# Panduan Menulis Artikel Mia Printing

Contoh gayanya ada di `jasa-papan-nama-toko-tangerang.tsx`. Baca artikel itu
dulu, baru menulis. Kalau permintaan pemilik berbeda dengan panduan ini, ikuti
pemilik, lalu perbarui panduannya.

Garis besarnya: tanya dulu, jawab yang paling sering ditanyakan, tunjukkan
pekerjaannya, bantu pembaca memilih, lalu ajak dengan jelas.

## 1. Tanya dulu

Tulisan yang terasa generik biasanya kekurangan fakta, lalu celahnya diisi gaya
bahasa. Jadi sebelum menulis, tanyakan ini ke pemilik. Pakai pilihan ganda
supaya cepat dijawab, dan selalu sediakan pilihan "jangan ditulis".

1. Dari chat yang masuk, apa yang paling sering ditanyakan soal produk ini?
2. Pelanggan biasanya menyebutnya apa? Nama file foto dari pemilik sering sudah
   memakai sebutannya sendiri.
3. Di proyek yang difoto, bagian mana yang dikerjakan Mia Printing?
4. Bagian mana yang paling merepotkan?
5. Bahannya apa, berapa lama sampai selesai, dan ada garansinya?
6. Bagaimana harganya dihitung, dan boleh menulis angkanya?

Angka yang akan menjadi janji, seperti lama pengerjaan dan garansi, tulis dulu
sebagai kalimat jadi, lalu minta pemilik mengiyakan kalimat itu sebelum tayang.

Kalau bisa, minta juga lima sampai sepuluh chat atau ulasan asli, dengan nama dan
nomor ditutup. Pakai kata-kata pelanggan dari situ. Jangan simpan chatnya di repo.

Setelah itu perbesar fotonya, dan catat hal yang hanya kelihatan di foto itu.
Kalau fakta yang terkumpul kurang dari empat, jangan menulis artikel dulu. Cukup
pasang fotonya di halaman Produk.

## 2. Fakta yang boleh dipakai

| Fakta                                                                           | Untuk                         |
| ------------------------------------------------------------------------------- | ----------------------------- |
| Yang paling sering ditanyakan: harga, berapa lama, dan apakah sekalian dipasang | Papan nama toko               |
| Papan nama di tiang disebut "pole sign"                                         | Reklame                       |
| Huruf, papan, dan tiangnya dikerjakan sendiri                                   | Pole sign                     |
| Dibuat dan dipasang tim sendiri                                                 | Huruf timbul LED              |
| Bagian depan akrilik, sisinya pelat galvanis                                    | Huruf timbul di luar ruangan  |
| Biasanya 2 sampai 4 minggu, dari harga disetujui sampai terpasang               | Papan nama toko               |
| Garansi 3 bulan                                                                 | Papan nama toko               |
| Harga ditaksir per proyek, tidak ada rumus tetap                                | Papan nama toko               |
| Harga yang diberikan sudah termasuk pasang                                      | Papan nama toko               |
| Paling merepotkan: memasang di ketinggian                                       | Optik Tangsel, Bright Eyewear |
| Pesanan diambil di toko                                                         | Produk cetak                  |
| Admin bantu menyiapkan desain                                                   | Semua produk                  |
| Bisa datang melihat contoh bahan                                                | Semua produk                  |
| Penawaran resmi, invoice, dan PO lewat email                                    | Perusahaan                    |

Format file yang diterima ada di `content/faq.tsx`. Alamat, nomor, email, dan jam
buka dibaca dari `lib/contact.ts`, jangan diketik ulang.

Angka harga dan rincian garansi tidak ditulis. Hal lain yang tidak ada di daftar
ini ditanyakan dulu ke pemilik. Patokan teknis dan aturan hukum dicek ke sumber
tepercaya. Dari foto, tulis hanya yang terlihat; benda lain yang ikut terfoto
tidak diakui sebagai hasil kerja Mia Printing.

## 3. Urutan yang membuat orang terus membaca

Satu artikel membahas satu layanan, dan proyek di foto menjadi contohnya. Bagian
yang tidak punya isi dilewati. Artikel contoh panjangnya sekitar 650 kata.

1. **Pembuka.** Kalimat pertama menyebut pekerjaan nyata yang paling khas, kalimat
   berikutnya artinya untuk pembaca. Paling panjang sekitar 50 kata.

   > Untuk Optik Tangsel, kami membuat hurufnya, papannya, sampai mendirikan
   > tiangnya. Papan nama toko seperti ini biasanya butuh 2 sampai 4 minggu sejak
   > harganya disetujui, jadi kalau toko Anda punya tanggal buka, pesannya jangan
   > mepet.

2. **Ringkasnya.** Jawaban untuk pertanyaan yang paling sering masuk, ditaruh di
   urutan teratas. Kebanyakan orang memindai halaman, jadi jawabannya harus
   ketemu tanpa membaca semuanya.
3. **Cerita proyek, dengan foto.** Apa yang dibuat, apa yang merepotkan, apa yang
   diputuskan, dan apa yang bisa dipelajari pembaca dari situ.

   > Panel merahnya hampir tidak kelihatan, yang terbaca tinggal bagian yang
   > menyala. … Kalau di logo Anda ada bagian yang penting selain nama, bilang dari
   > awal supaya bagian itu ikut dibuat menyala.

4. **Harga.** Tanpa angka pun pembaca harus bisa mengira-ngira. Urutkan contohnya
   dari yang paling hemat sampai yang paling mahal beserta alasannya, lalu beri
   cara berhemat yang sungguh berguna.
5. **Bantu memilih, termasuk kapan tidak perlu.** Sebutkan siapa yang belum
   membutuhkannya, misalnya "jangan pasang pole sign dulu" untuk toko di deretan
   ruko.
6. **Cara pesan.** Apa yang dikirim, lalu apa yang mereka terima.
7. **Lokasi dan tanya jawab.** Tanya jawab hanya untuk yang belum terjawab di atas.

Blok `Comparison`, `Highlight`, dan `FeatureList` sebaiknya tidak dipakai. `Steps`
hanya kalau urutannya penting dan langkahnya memang banyak.

## 4. Gayanya

Lugas. Kalimat biasa, sopan, langsung ke isinya. Seperti pemilik bengkel yang
menunjukkan hasil kerjanya, lalu menjawab pertanyaan.

- Pakai "Anda" dan "kami".
- Pakai kata sehari-hari yang sopan: kalau, kelihatan, bilang, lebih pas.
- Pilih kata yang bisa dibayangkan. "Scaffolding di pojok kiri foto", bukan
  "peralatan lengkap".
- Panjang kalimatnya campur, dan awal kalimatnya jangan sama terus.
- Berhenti kalau informasinya habis. Tidak perlu kalimat penutup yang manis.

## 5. Yang membuat tulisan terasa generik

Contohnya diambil dari draf.

| Pola                             | Contoh                                                                              | Gantinya                                       |
| -------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------- |
| Pertanyaan pancingan di pembuka  | "Toko Anda sering terlewat karena namanya kurang terlihat dari jalan?"              | Sebut pekerjaan nyatanya                       |
| Kalimat kembar yang puitis       | "Fasad menyapa yang lewat di depan toko. Tiang memanggil yang masih jauh di jalan." | Jelaskan kapan perlu fasad, kapan perlu tiang  |
| Mengumumkan kejujuran            | "Jawaban jujurnya: tergantung nama dan posisinya."                                  | Urutkan dari yang paling hemat                 |
| Bukan sekadar ini, melainkan itu | "Bukan sekadar papan nama, melainkan identitas perusahaan"                          | Hapus                                          |
| Benda bertingkah seperti orang   | "Begitu hari gelap, nama toko Anda sudah bekerja sendiri."                          | "Semua lampu dicoba dulu sebelum kami pulang." |
| Serba tiga                       | "terlihat jelas, menyala, dan mudah diingat"                                        | Sebut satu yang paling penting                 |
| Daftar dengan label tebal        | "**Mulai dari fasad.** Papan tiang bisa menyusul …"                                 | Tulis sebagai paragraf biasa                   |
| Kartu sebelum dan sesudah        | "Nama toko kurang terlihat" lawan "Dengan huruf timbul LED"                         | Hapus                                          |
| Judul dengan slogan              | "Terbaca di Siang Hari, Menyala di Malam Hari"                                      | "dari Huruf sampai Tiangnya"                   |

Kata yang muncul di hampir semua halaman vendor lain yang kami baca, jadi tidak
membedakan siapa pun: terbaik, terpercaya, profesional, premium, berkualitas, rapi
dan presisi, harga terjangkau, konsultasi gratis. Ganti dengan sesuatu yang bisa
dicek.

Dua tes untuk kalimat yang meragukan:

1. Ganti "Mia Printing" dengan nama vendor lain. Kalau kalimatnya masih cocok, isi
   dengan fakta atau hapus.
2. Bayangkan admin mengirim kalimat itu ke pelanggan lewat WhatsApp. Kalau terasa
   aneh, tulis ulang.

## 6. Judul, SEO, dan foto

- `title` menyebut layanannya dan Tangerang, ditambah satu hal yang nyata. Tanpa
  slogan.
- `seoTitle` paling panjang 50 karakter. "| Mia Printing" ditambahkan otomatis.
- `description` paling panjang 155 karakter, isinya fakta.
- `readingMinutes` adalah jumlah kata dibagi 200.
- Utamakan foto proses: huruf sedang dibuat, tiang didirikan, tim memasang di
  ketinggian. Foto stok dan placeholder "CONTOH" tidak dipakai.
- Foto utama 1600×900. Foto isi selebar 1200–1600px, dan yang aslinya lebih kecil
  jangan diperbesar. Dua foto berdiri memakai `<FigureGrid portrait>`.
- `og.jpg` 1200×630 dengan objek utama di tengah. Watermark tetap kelihatan setelah
  foto dipotong.
- `alt` menjelaskan isi foto. Keterangan foto cukup satu atau dua kalimat biasa.
- Foto yang sama dipasang di kartu produk (`lib/products.ts`), dan `article` diisi
  supaya kartunya menautkan ke artikel.

Setiap artikel punya kata kunci sendiri supaya tidak berebut tempat di Google.
Tambahkan baris setiap ada artikel baru:

| Artikel                           | Kata kunci                                |
| --------------------------------- | ----------------------------------------- |
| `jasa-huruf-timbul-led-tangerang` | jasa huruf timbul LED Tangerang (kantor)  |
| `jasa-papan-nama-toko-tangerang`  | jasa papan nama toko Tangerang, pole sign |

Langkah teknisnya ada di komentar `lib/articles.ts`.

## 7. Sebelum diserahkan

- [ ] Dibaca ulang dari awal sampai akhir sebagai teks biasa, bukan sebagai kode.
- [ ] Pertanyaan yang paling sering masuk sudah terjawab sebelum pembaca
      menggulir jauh.
- [ ] Ada satu bagian yang merepotkan, dan satu saran kapan tidak perlu beli.
- [ ] Setiap fakta ada di bagian 2 atau dijawab langsung oleh pemilik.
- [ ] Kalimat yang meragukan sudah lewat dua tes di bagian 5.
- [ ] Perintah ini tidak menampilkan apa pun:

```bash
sed '1,/^ \*\//d' content/artikel/<slug>.tsx | grep -nEi "jujurnya|bukan sekadar|melainkan|tidak hanya|bukan hanya|siap membuat|di situlah|\bsolusi\b|terbaik|berkualitas|terpercaya|profesional|premium|presisi|terjangkau, |nomor satu|—|[a-z]!"
```

- [ ] `npm run lint` dan `npm run build` lolos, tampilannya sudah dicek di desktop
      dan HP.
- [ ] Hal yang belum pasti sudah ditanyakan langsung ke pemilik. Jangan ditulis di
      file atau komentar kode, karena repo ini publik.

## 8. Setelah tayang

Setiap artikel memakai kalimat pembuka WhatsApp yang berbeda, jadi admin bisa
menghitung chat dari artikel mana. Sebulan setelah tayang, bandingkan jumlah chat
itu dengan jumlah kunjungan di Vercel Analytics, dan tanyakan ke admin pertanyaan
apa yang masih berulang. Pertanyaan yang berulang berarti belum terjawab di
artikel. Tambahkan jawabannya, lalu isi `updatedAt`.

## Dasar panduan ini

- Kebanyakan pengunjung memindai halaman, bukan membaca kata demi kata. Teks yang
  ringkas dan tidak melebih-lebihkan lebih mudah dipakai:
  [NN/g, 1997](https://www.nngroup.com/articles/how-users-read-on-the-web/).
- Untuk pembeli bisnis, harga adalah informasi yang paling dicari. Kalau tiap
  pesanan berbeda, tetap beri contoh atau gambaran:
  [NN/g, 2013](https://www.nngroup.com/articles/show-price/).
- Kata yang konkret berkaitan dengan pelanggan yang lebih puas dan lebih banyak
  membeli:
  [Packard & Berger, 2021](https://schulich.yorku.ca/news/the-secret-to-superior-customer-service-be-concrete/).
- Pelanggan yang melihat proses kerjanya lebih menghargai hasilnya. Ini diuji di
  layanan makanan, belum di reklame:
  [Buell, Kim & Tsay, 2017](https://ideas.repec.org/a/inm/ormnsc/v63y2017i6p1673-1695.html).
- Cara mengambil kata pelanggan dari ulasan:
  [Copyhackers](https://copyhackers.com/how-to-do-rapid-fire-review-mining/).
- Pertanyaan penilaian Google menyebut pengalaman langsung dan isi yang asli:
  [Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).
