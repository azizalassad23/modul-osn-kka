/* Halaman materi: menyusun artikel dari data topik. */
(function () {
  'use strict';

  var id = Alat.paramURL('topik') || Modul.URUTAN[0];
  var topik = Modul.ambil(id);
  var artikel = document.getElementById('artikel');

  if (!topik) {
    artikel.innerHTML = '<div class="judul-topik"><h1>Topiknya tidak ketemu</h1>' +
      '<p class="judul-topik__ringkas">Alamatnya mungkin salah ketik. ' +
      '<a href="index.html">Balik ke daftar topik</a>.</p></div>';
    return;
  }

  document.title = topik.judul + ' — Modul OSN KKA';
  document.documentElement.style.setProperty('--warna-topik', topik.warna);
  document.getElementById('jalur').innerHTML = '<span>' + topik.judulPendek + '</span>';
  document.getElementById('tautan-latihan').href = 'latihan.html?topik=' + topik.id;

  /* ---------- kepala ---------- */
  var kepala = Alat.el('header', 'judul-topik');
  kepala.style.setProperty('--warna-topik', topik.warna);
  var nomor = Modul.URUTAN.indexOf(topik.id) + 1;
  kepala.innerHTML =
    '<p class="judul-topik__label">Topik ' + String(nomor).padStart(2, '0') + ' · ' +
      topik.bagian.length + ' bagian · ' + topik.latihan.length + ' latihan</p>' +
    '<h1>' + topik.judul + '</h1>' +
    '<p class="judul-topik__ringkas">' + topik.ringkasan + '</p>';
  artikel.appendChild(kepala);

  /* ---------- isi ---------- */
  var prosa = Alat.el('div', 'prosa');
  var daftarIsi = document.getElementById('daftar-isi');

  topik.bagian.forEach(function (bagian) {
    var sec = document.createElement('section');
    sec.id = bagian.id;

    var h2 = document.createElement('h2');
    h2.textContent = bagian.judul;
    sec.appendChild(h2);

    bagian.isi.forEach(function (potong) {
      if (typeof potong === 'string') {
        var bungkus = document.createElement('div');
        bungkus.innerHTML = potong;
        while (bungkus.firstChild) sec.appendChild(bungkus.firstChild);
      } else if (potong.kode !== undefined) {
        sec.appendChild(blokKode(potong));
      }
    });

    prosa.appendChild(sec);

    var li = document.createElement('li');
    li.innerHTML = '<a href="#' + bagian.id + '">' + bagian.judul + '</a>';
    daftarIsi.appendChild(li);
  });

  artikel.appendChild(prosa);

  /* ---------- ajakan latihan ---------- */
  var progres = Alat.progresTopik(topik.id);
  var ajakan = Alat.el('div', 'ajakan');
  ajakan.style.setProperty('--warna-topik', topik.warna);
  ajakan.innerHTML =
    '<h2>Sudah? Sekarang bagian yang bikin nempel.</h2>' +
    '<p>Membaca itu baru setengah. ' + topik.latihan.length + ' soal berikut memaksa kamu ' +
    'menuliskan sendiri apa yang barusan dibaca — dijalankan dengan Python sungguhan, ' +
    'diperiksa otomatis.</p>' +
    '<ul class="ajakan__daftar">' +
      topik.latihan.map(function (l) {
        return '<li class="' + (progres[l.id] ? 'selesai' : '') + '">' +
               (progres[l.id] ? '✓ ' : '') + l.judul + '</li>';
      }).join('') +
    '</ul>' +
    '<a class="tombol tombol--utama" href="latihan.html?topik=' + topik.id + '">Buka ruang latihan →</a>';
  artikel.appendChild(ajakan);

  /* ---------- navigasi topik ---------- */
  var tetangga = Modul.tetangga(topik.id);
  var nav = Alat.el('div', 'navigasi-topik');
  nav.innerHTML =
    (tetangga.sebelum
      ? '<a href="materi.html?topik=' + tetangga.sebelum.id + '"><span>Sebelumnya</span>← ' + tetangga.sebelum.judulPendek + '</a>'
      : '<a href="index.html"><span>Kembali</span>← Semua topik</a>') +
    (tetangga.sesudah
      ? '<a href="materi.html?topik=' + tetangga.sesudah.id + '" style="text-align:right"><span>Berikutnya</span>' + tetangga.sesudah.judulPendek + ' →</a>'
      : '<a href="index.html" style="text-align:right"><span>Selesai</span>Semua topik →</a>');
  artikel.appendChild(nav);

  /* ============================================================
     Blok kode yang bisa dijalankan
     ============================================================ */
  function blokKode(potong) {
    var bisaJalan = potong.jalankan !== false;
    var blok = Alat.el('div', 'blok-kode');

    var bar = Alat.el('div', 'blok-kode__bar');
    bar.innerHTML = '<span class="blok-kode__nama">' + (potong.nama || 'python') + '</span>';
    var alat = Alat.el('div', 'blok-kode__alat');

    var tSalin = Alat.el('button', 'blok-kode__tombol', 'Salin');
    tSalin.addEventListener('click', function () { Alat.salin(potong.kode, tSalin); });
    alat.appendChild(tSalin);

    var tJalan = null;
    if (bisaJalan) {
      tJalan = Alat.el('button', 'blok-kode__tombol blok-kode__tombol--jalan', 'Jalankan');
      alat.appendChild(tJalan);
    }
    bar.appendChild(alat);
    blok.appendChild(bar);

    var pre = document.createElement('pre');
    pre.innerHTML = Alat.sorot(potong.kode.trim());
    blok.appendChild(pre);

    var keluaran = Alat.el('div', 'blok-kode__keluaran');
    blok.appendChild(keluaran);

    if (potong.catatan) {
      var cat = Alat.el('div', 'blok-kode__keluaran');
      cat.style.color = '#8B8271';
      cat.textContent = potong.catatan;
      blok.appendChild(cat);
    }

    if (tJalan) {
      tJalan.addEventListener('click', function () {
        tJalan.disabled = true;
        tJalan.textContent = Mesin.status === 'siap' ? 'Menjalankan…' : 'Menyiapkan Python…';
        keluaran.className = 'blok-kode__keluaran';
        keluaran.textContent = '';

        Mesin.jalankan(potong.kode).then(function (h) {
          if (h.galat) {
            keluaran.className = 'blok-kode__keluaran galat';
            keluaran.textContent = h.galat;
          } else {
            keluaran.textContent = h.keluaran.trim() || '(selesai, tanpa keluaran)';
          }
        }).catch(function (e) {
          keluaran.className = 'blok-kode__keluaran galat';
          keluaran.textContent = 'Python gagal dimuat: ' + e.message +
            '\nCek koneksi internet — mesin Python diunduh dari CDN saat pertama dipakai.';
        }).then(function () {
          tJalan.disabled = false;
          tJalan.textContent = 'Jalankan';
        });
      });
    }

    return blok;
  }

  /* ============================================================
     Sorot daftar isi mengikuti posisi baca
     ============================================================ */
  var tautan = Array.prototype.slice.call(daftarIsi.querySelectorAll('a'));
  var bagianEl = topik.bagian.map(function (b) { return document.getElementById(b.id); });

  var pengamat = new IntersectionObserver(function (entri) {
    entri.forEach(function (e) {
      if (!e.isIntersecting) return;
      tautan.forEach(function (a) { a.classList.remove('aktif'); });
      var i = bagianEl.indexOf(e.target);
      if (i > -1 && tautan[i]) tautan[i].classList.add('aktif');
    });
  }, { rootMargin: '-84px 0px -70% 0px' });

  bagianEl.forEach(function (el) { if (el) pengamat.observe(el); });
})();
