/* ============================================================
   Gudang data modul.
   Tiap berkas topik-*.js memanggil Modul.daftarkan(...) untuk
   menaruh isinya di sini. Urutan tampil ditentukan oleh URUTAN.
   ============================================================ */

window.Modul = window.Modul || {};

Modul.topik = {};
Modul.URUTAN = ['dasar-ml', 'neural-network', 'computer-vision', 'nlp'];

/**
 * Struktur sebuah topik:
 * {
 *   id, nomor, judul, judulPendek, kalimatSampul, ringkasan, warna,
 *   perkiraanMenit,
 *   bagian: [ { id, judul, isi: '<html>' } ],
 *   latihan: [ {
 *      id, judul, tingkat: 'Pemanasan'|'Sedang'|'Menantang',
 *      soal: '<html>', petunjuk: ['<html>', ...], awal: 'kode python',
 *      kunci: 'kode python', butuh: ['numpy'],
 *      uji: [ { nama, kode } ]
 *   } ]
 * }
 */
Modul.daftarkan = function (topik) {
  Modul.topik[topik.id] = topik;
};

Modul.ambil = function (id) {
  return Modul.topik[id] || null;
};

Modul.semua = function () {
  return Modul.URUTAN.map(function (id) { return Modul.topik[id]; }).filter(Boolean);
};

Modul.tetangga = function (id) {
  var i = Modul.URUTAN.indexOf(id);
  return {
    sebelum: i > 0 ? Modul.ambil(Modul.URUTAN[i - 1]) : null,
    sesudah: i > -1 && i < Modul.URUTAN.length - 1 ? Modul.ambil(Modul.URUTAN[i + 1]) : null
  };
};
