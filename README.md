# Modul OSN KKA

Modul belajar mandiri **Kecerdasan Artifisial** untuk persiapan OSN / IOAI, mengikuti silabus
resmi IOAI. Materi lengkap dengan contoh kode Python yang bisa dijalankan langsung di halaman,
plus ruang latihan koding dengan pemeriksaan otomatis.

Seluruhnya berjalan di browser — tidak ada server, tidak ada backend, tidak ada instalasi Python.

## Isinya

| # | Topik | Bagian | Latihan | Uji kasus |
|---|-------|--------|---------|-----------|
| 1 | Dasar AI & Machine Learning | 8 | 6 | 34 |
| 2 | Neural Network & Deep Learning | 7 | 6 | 43 |
| 3 | Computer Vision | 5 | 6 | 46 |
| 4 | Pengolahan Bahasa Alami (NLP) | 5 | 6 | 51 |

**60 blok kode** yang bisa dijalankan di materi, **24 soal latihan** dengan total
**174 uji kasus** otomatis. Semuanya sudah diverifikasi lulus.

## Cara pakai

Buka `index.html` → pilih topik → baca materi → klik **Buka ruang latihan**.

Di halaman latihan, layar terbagi dua: soal di kiri, editor kode di kanan.

| Pintasan | Fungsi |
|----------|--------|
| `Ctrl` + `Enter` | Jalankan kode |
| `Ctrl` + `Shift` + `Enter` | Periksa jawaban |
| `Ctrl` + `/` | Komentari baris |

Kemajuan latihan dan kode yang sedang ditulis disimpan otomatis di `localStorage`,
jadi aman ditutup dan dilanjutkan besok.

## Menjalankan di komputer sendiri

Karena halaman memuat berkas JavaScript terpisah, buka lewat server lokal — bukan
klik ganda berkasnya (`file://` akan diblokir browser).

```bash
python -m http.server 8000
```

Lalu buka <http://localhost:8000>.

## Deploy ke GitHub Pages

Repositori: <https://github.com/azizalassad23/modul-osn-kka>

1. Di repositori GitHub: **Settings → Pages → Source: Deploy from a branch**,
   pilih branch `main` dan folder `/ (root)`, lalu **Save**.

2. Tunggu satu-dua menit. Situsnya terbit di
   <https://azizalassad23.github.io/modul-osn-kka/>.

Berkas `.nojekyll` sudah disertakan supaya GitHub tidak memproses ulang isi folder `assets`.

Untuk pembaruan berikutnya, cukup:

```bash
git add .
git commit -m "keterangan perubahan"
git push
```

## Susunan berkas

```
index.html               beranda, daftar topik
materi.html              penampil materi  (?topik=<id>)
latihan.html             ruang latihan    (?topik=<id>&soal=<id>)
.nojekyll                minta GitHub Pages menyajikan berkas apa adanya

assets/css/app.css       seluruh gaya tampilan
assets/js/
  data.js                pendaftar topik + pembantu
  umum.js                tema, progres, pewarna sintaks
  mesin.js               pembungkus Pyodide (jalankan & periksa)
  beranda.js             logika halaman depan
  materi.js              perakit halaman materi
  latihan.js             editor, konsol, panel yang bisa digeser
  topik-dasar-ml.js          \
  topik-neural-network.js     |  materi + soal, satu berkas per topik
  topik-computer-vision.js    |
  topik-nlp.js               /
```

## Menambah materi atau soal sendiri

Semua isi ada di berkas `topik-*.js`. Tidak ada langkah build — cukup edit dan muat ulang.

**Menambah bagian materi:**

```js
{
  id: 'nama-anchor',
  judul: 'Judul bagian',
  isi: [
    '<p>HTML biasa untuk penjelasan.</p>',
    { nama: 'contoh.py', kode: 'print("blok kode yang bisa dijalankan")' },
    { nama: 'ilustrasi.py', kode: '...', jalankan: false }   // tampil saja, tanpa tombol Jalankan
  ]
}
```

**Menambah soal latihan:**

```js
{
  id: 'id-soal',
  judul: 'Judul soal',
  tingkat: 'Pemanasan',        // atau 'Sedang' / 'Menantang'
  soal: '<p>HTML isi soal.</p>',
  petunjuk: ['<p>Petunjuk 1</p>', '<p>Petunjuk 2</p>'],
  awal: 'kode kerangka yang muncul di editor',
  kunci: 'satu kemungkinan jawaban',
  butuh: ['numpy'],            // paket yang dipanaskan lebih dulu
  sebelum: 'kode yang dijalankan sebelum kode peserta (opsional)',
  uji: [
    { nama: 'kalimat yang dilihat peserta',
      kode: 'assert ..., "pesan kalau gagal"' }
  ]
}
```

Tulis pesan `assert` yang menjelaskan **apa yang salah**, bukan cuma "gagal" — pesan itulah
yang dibaca peserta saat ujinya merah.

## Catatan teknis

- **Python** dijalankan oleh [Pyodide](https://pyodide.org) 0.26.4 (CPython 3.12 dikompilasi ke
  WebAssembly), diunduh dari CDN saat pertama kali ada kode dijalankan — sekitar 5–15 detik,
  sekali per sesi. NumPy dimuat otomatis saat ada `import numpy`.
- **Editor** memakai CodeMirror 5 dengan tema kustom.
- **Butuh internet** pada pemuatan pertama (Pyodide, CodeMirror, dan font berasal dari CDN).
- Kode peserta berjalan di utas utama, jadi **perulangan tak berujung akan membekukan tab**.
  Kalau itu terjadi, muat ulang halamannya — kode yang sedang ditulis sudah tersimpan.

## Lisensi

Bebas dipakai dan dimodifikasi untuk keperluan belajar.
