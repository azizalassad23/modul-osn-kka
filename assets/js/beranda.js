/* Halaman depan: menyusun kartu topik dari data. */
(function () {
  'use strict';

  var wadah = document.getElementById('daftar-topik');
  var semua = Modul.semua();

  var totalLatihan = 0, totalBagian = 0, totalBeres = 0;

  semua.forEach(function (t, i) {
    totalLatihan += t.latihan.length;
    totalBagian += t.bagian.length;
    var beres = Alat.jumlahBeres(t.id);
    totalBeres += beres;

    var a = document.createElement('a');
    a.className = 'kartu';
    a.href = 'materi.html?topik=' + t.id;
    a.style.setProperty('--warna-topik', t.warna);

    var persen = t.latihan.length ? Math.round((beres / t.latihan.length) * 100) : 0;

    a.innerHTML =
      '<div class="kartu__atas">' +
        '<span class="kartu__nomor">TOPIK ' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="kartu__lencana">' + t.bagian.length + ' bagian · ' + t.latihan.length + ' latihan</span>' +
      '</div>' +
      '<h2>' + t.judul + '</h2>' +
      '<p>' + t.kalimatSampul + '</p>' +
      '<div class="kartu__kaki">' +
        '<span>' + (beres ? beres + ' dari ' + t.latihan.length + ' latihan beres' : '≈ ' + t.perkiraanMenit + ' menit baca') + '</span>' +
        '<span class="kartu__panah">→</span>' +
      '</div>';

    if (beres) {
      var kaki = a.querySelector('.kartu__kaki');
      var bar = Alat.el('div', 'kartu__bar', '<i style="width:' + persen + '%"></i>');
      kaki.insertBefore(bar, kaki.lastElementChild);
    }

    wadah.appendChild(a);
  });

  var stat = document.getElementById('hero-stat');
  if (stat) {
    stat.innerHTML =
      '<div><b>' + semua.length + '</b><span>topik silabus</span></div>' +
      '<div><b>' + totalBagian + '</b><span>bagian materi</span></div>' +
      '<div><b>' + totalLatihan + '</b><span>soal koding</span></div>' +
      (totalBeres ? '<div><b>' + totalBeres + '</b><span>sudah kamu selesaikan</span></div>' : '');
  }
})();
