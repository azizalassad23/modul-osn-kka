/* Ruang latihan: soal di kiri, editor + konsol di kanan. */
(function () {
  'use strict';

  var idTopik = Alat.paramURL('topik') || Modul.URUTAN[0];
  var topik = Modul.ambil(idTopik);
  var konsol = document.getElementById('konsol');

  if (!topik) {
    document.getElementById('soal-isi').innerHTML =
      '<h1>Topiknya tidak ketemu</h1><p><a href="index.html">Balik ke daftar topik</a>.</p>';
    return;
  }

  document.title = 'Latihan · ' + topik.judulPendek + ' — Modul OSN KKA';
  document.documentElement.style.setProperty('--warna-topik', topik.warna);
  document.getElementById('jalur').innerHTML = '<span>Latihan · ' + topik.judulPendek + '</span>';
  document.getElementById('tautan-materi').href = 'materi.html?topik=' + topik.id;

  var indeks = 0;
  var awalDariURL = Alat.paramURL('soal');
  if (awalDariURL) {
    var cari = topik.latihan.findIndex(function (l) { return l.id === awalDariURL; });
    if (cari > -1) indeks = cari;
  }

  /* ============================================================
     Editor
     ============================================================ */
  var editor = CodeMirror.fromTextArea(document.getElementById('editor'), {
    mode: 'python',
    theme: 'osnkka',
    lineNumbers: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    autoCloseBrackets: true,
    matchBrackets: true,
    styleActiveLine: true,
    lineWrapping: false,
    extraKeys: {
      'Ctrl-Enter': function () { jalankan(); },
      'Cmd-Enter': function () { jalankan(); },
      'Ctrl-Shift-Enter': function () { periksa(); },
      'Cmd-Shift-Enter': function () { periksa(); },
      'Ctrl-/': 'toggleComment',
      'Cmd-/': 'toggleComment',
      'Tab': function (cm) {
        if (cm.somethingSelected()) cm.indentSelection('add');
        else cm.replaceSelection('    ', 'end');
      }
    }
  });

  editor.on('change', function () {
    var l = topik.latihan[indeks];
    if (l) Alat.simpanDraf(topik.id, l.id, editor.getValue());
  });

  /* ============================================================
     Tab soal
     ============================================================ */
  var tabWadah = document.getElementById('soal-tab');

  function gambarTab() {
    var progres = Alat.progresTopik(topik.id);
    tabWadah.innerHTML = '';
    topik.latihan.forEach(function (l, i) {
      var b = document.createElement('button');
      b.className = (i === indeks ? 'aktif ' : '') + (progres[l.id] ? 'beres' : '');
      b.innerHTML = '<span class="tanda">✓</span>' + (i + 1) + '. ' + l.judul;
      b.addEventListener('click', function () { pilih(i); });
      tabWadah.appendChild(b);
    });
    var aktif = tabWadah.querySelector('.aktif');
    if (aktif && aktif.scrollIntoView) aktif.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  /* ============================================================
     Isi soal
     ============================================================ */
  function gambarSoal() {
    var l = topik.latihan[indeks];
    var isi = document.getElementById('soal-isi');

    var petunjuk = (l.petunjuk || []).map(function (p, i) {
      return '<details class="petunjuk"><summary>Petunjuk ' + (i + 1) + '</summary>' +
             '<div class="petunjuk__isi">' + p + '</div></details>';
    }).join('');

    var kunci = l.kunci
      ? '<details class="petunjuk"><summary>Lihat satu kemungkinan jawaban</summary>' +
        '<div class="petunjuk__isi"><p style="color:var(--tinta-3);font-size:14px">' +
        'Bukan satu-satunya jawaban benar. Kalau punyamu beda tapi semua uji lulus, punyamu sah.</p>' +
        '<pre><code>' + Alat.sorot(l.kunci.trim()) + '</code></pre></div></details>'
      : '';

    isi.innerHTML =
      '<div class="soal-isi__kepala">' +
        '<span class="soal-tingkat" data-t="' + l.tingkat + '">' + l.tingkat + '</span>' +
        '<h1>' + l.judul + '</h1>' +
      '</div>' +
      l.soal +
      '<h2>Yang akan diperiksa</h2>' +
      '<ul>' + l.uji.map(function (u) { return '<li>' + u.nama + '</li>'; }).join('') + '</ul>' +
      (petunjuk || kunci ? '<h2>Kalau buntu</h2>' + petunjuk + kunci : '');

    isi.scrollTop = 0;
    document.getElementById('nama-berkas').textContent = l.id + '.py';
  }

  function pilih(i) {
    indeks = i;
    var l = topik.latihan[i];
    var draf = Alat.ambilDraf(topik.id, l.id);
    editor.setValue(draf !== null && draf !== '' ? draf : l.awal);
    editor.clearHistory();
    gambarTab();
    gambarSoal();
    bersihkanKonsol();
    var url = new URL(window.location);
    url.searchParams.set('soal', l.id);
    history.replaceState(null, '', url);
    if (l.butuh && l.butuh.length) Mesin.panaskan(l.butuh).catch(function () {});
  }

  /* ============================================================
     Konsol
     ============================================================ */
  function bersihkanKonsol() {
    konsol.innerHTML = '<span class="redup">Tulis kodemu di atas, lalu tekan Jalankan (Ctrl+Enter).</span>';
  }
  document.getElementById('tombol-bersih').addEventListener('click', bersihkanKonsol);

  function tulis(html) { konsol.innerHTML = html; konsol.scrollTop = 0; }

  function sibuk(pesan) {
    tulis('<span class="redup">' + pesan + '</span>');
  }

  /* ============================================================
     Jalankan & periksa
     ============================================================ */
  var sedangJalan = false;

  function kunciTombol(kunci) {
    sedangJalan = kunci;
    document.getElementById('tombol-jalan').disabled = kunci;
    document.getElementById('tombol-periksa').disabled = kunci;
  }

  function jalankan() {
    if (sedangJalan) return;
    kunciTombol(true);
    sibuk(Mesin.status === 'siap' ? 'Menjalankan…' : 'Menyalakan Python (sekali saja, sekitar 5–15 detik)…');

    Mesin.jalankan(editor.getValue()).then(function (h) {
      if (h.galat) {
        tulis('<span class="galat">' + Alat.lolos(h.galat) + '</span>');
      } else {
        var t = h.keluaran.trim();
        tulis(t ? Alat.lolos(t) : '<span class="redup">Kode jalan tanpa galat, tapi tidak ada yang di-print.</span>');
      }
    }).catch(function (e) {
      tulis('<span class="galat">Python gagal dimuat: ' + Alat.lolos(e.message) + '</span>' +
            '<span class="redup">\nMesin Python diunduh dari CDN saat pertama dipakai — pastikan ada internet, lalu muat ulang halaman.</span>');
    }).then(function () { kunciTombol(false); });
  }

  function periksa() {
    if (sedangJalan) return;
    var l = topik.latihan[indeks];
    kunciTombol(true);
    sibuk(Mesin.status === 'siap' ? 'Memeriksa…' : 'Menyalakan Python (sekali saja, sekitar 5–15 detik)…');

    Mesin.periksa(editor.getValue(), l.uji, l.sebelum).then(function (h) {
      if (h.galatKode) {
        tulis('<div class="hasil"><div class="hasil__kepala gagal">Kodenya berhenti sebelum sempat diuji</div></div>' +
              '<span class="galat">' + Alat.lolos(h.galatKode) + '</span>');
        return;
      }

      var lulus = h.hasil.filter(function (r) { return r.lulus; }).length;
      var total = h.hasil.length;
      var semua = lulus === total;

      var html = '<div class="hasil"><div class="hasil__kepala ' + (semua ? 'lulus' : 'gagal') + '">' +
        (semua ? '✓ Semua uji lulus (' + lulus + '/' + total + '). Mantap.'
               : '✗ ' + lulus + ' dari ' + total + ' uji lulus.') + '</div>';

      h.hasil.forEach(function (r) {
        html += '<div class="uji ' + (r.lulus ? 'ok' : 'no') + '">' +
                '<span class="uji__tanda">' + (r.lulus ? '✓' : '✗') + '</span>' +
                '<span>' + Alat.lolos(r.nama) +
                (r.pesan ? '<span class="uji__pesan">' + Alat.lolos(r.pesan) + '</span>' : '') +
                '</span></div>';
      });
      html += '</div>';

      var keluar = h.keluaran.trim();
      if (keluar) html += '<span class="redup">— keluaran print dari kodemu —\n</span>' + Alat.lolos(keluar);

      tulis(html);

      if (semua) {
        Alat.tandaiBeres(topik.id, l.id);
        gambarTab();
        if (indeks < topik.latihan.length - 1) {
          var lanjut = Alat.el('button', 'tombol tombol--kecil tombol--hijau', 'Lanjut ke soal berikutnya →');
          lanjut.style.marginTop = '12px';
          lanjut.addEventListener('click', function () { pilih(indeks + 1); });
          konsol.appendChild(lanjut);
        } else {
          konsol.appendChild(Alat.el('div', 'bagus',
            '\nItu soal terakhir topik ini. Balik ke <a href="index.html" style="color:inherit">daftar topik</a>?'));
        }
      }
    }).catch(function (e) {
      tulis('<span class="galat">Python gagal dimuat: ' + Alat.lolos(e.message) + '</span>');
    }).then(function () { kunciTombol(false); });
  }

  document.getElementById('tombol-jalan').addEventListener('click', jalankan);
  document.getElementById('tombol-periksa').addEventListener('click', periksa);

  document.getElementById('tombol-ulang').addEventListener('click', function () {
    var l = topik.latihan[indeks];
    if (!confirm('Kembalikan kode ke bentuk awal? Yang sudah kamu tulis akan hilang.')) return;
    editor.setValue(l.awal);
    Alat.simpanDraf(topik.id, l.id, '');
    bersihkanKonsol();
  });

  /* ============================================================
     Status mesin
     ============================================================ */
  var statusEl = document.getElementById('status-mesin');
  Mesin.saatStatus(function (s, pesan) {
    var teks = {
      diam: 'Python siap dinyalakan',
      memuat: 'Menyalakan Python…',
      siap: 'Python siap',
      rusak: 'Python gagal dimuat'
    }[s];
    statusEl.className = 'status-mesin' + (s === 'siap' ? ' siap' : s === 'rusak' ? ' rusak' : '');
    statusEl.innerHTML = '<i></i><span>' + teks + (pesan ? ' — ' + Alat.lolos(pesan) : '') + '</span>';
  });

  /* ============================================================
     Pemisah yang bisa digeser
     ============================================================ */
  (function () {
    var pemisah = document.getElementById('pemisah');
    var panel = document.getElementById('panel-soal');
    var menyeret = false;

    function geser(x) {
      var lebar = window.innerWidth;
      var persen = Math.min(72, Math.max(24, (x / lebar) * 100));
      panel.style.width = persen + '%';
      try { localStorage.setItem('osnkka:lebar', persen); } catch (e) {}
    }

    pemisah.addEventListener('mousedown', function (e) {
      menyeret = true;
      pemisah.classList.add('seret');
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'col-resize';
      e.preventDefault();
    });
    window.addEventListener('mousemove', function (e) { if (menyeret) geser(e.clientX); });
    window.addEventListener('mouseup', function () {
      if (!menyeret) return;
      menyeret = false;
      pemisah.classList.remove('seret');
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
      editor.refresh();
    });
    pemisah.addEventListener('dblclick', function () { panel.style.width = '44%'; editor.refresh(); });

    try {
      var simpan = localStorage.getItem('osnkka:lebar');
      if (simpan) panel.style.width = simpan + '%';
    } catch (e) {}
  })();

  /* ============================================================
     Mulai
     ============================================================ */
  pilih(indeks);
  setTimeout(function () { editor.refresh(); }, 60);
})();
