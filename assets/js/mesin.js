/* ============================================================
   Mesin Python di dalam browser (Pyodide).
   Dimuat malas: baru diunduh saat pertama kali ada kode dijalankan.
   ============================================================ */

(function () {
  'use strict';

  var VERSI = 'v0.26.4';
  var SUMBER = 'https://cdn.jsdelivr.net/pyodide/' + VERSI + '/full/';

  var M = window.Mesin = {};
  var janji = null;      // Promise pemuatan
  var py = null;         // instance pyodide
  var pendengar = [];    // callback status

  M.status = 'diam';     // diam | memuat | siap | rusak

  M.saatStatus = function (fn) {
    pendengar.push(fn);
    fn(M.status);
  };

  function ubahStatus(s, pesan) {
    M.status = s;
    pendengar.forEach(function (fn) { fn(s, pesan); });
  }

  function muatSkrip(url) {
    return new Promise(function (terima, tolak) {
      var s = document.createElement('script');
      s.src = url;
      s.onload = terima;
      s.onerror = function () { tolak(new Error('Gagal mengunduh ' + url)); };
      document.head.appendChild(s);
    });
  }

  /** Menyiapkan mesin. Aman dipanggil berkali-kali. */
  M.siapkan = function () {
    if (janji) return janji;
    ubahStatus('memuat');
    janji = muatSkrip(SUMBER + 'pyodide.js')
      .then(function () {
        return window.loadPyodide({ indexURL: SUMBER });
      })
      .then(function (p) {
        py = p;
        window.pyodide = p;
        ubahStatus('siap');
        return p;
      })
      .catch(function (e) {
        ubahStatus('rusak', e.message);
        janji = null;
        throw e;
      });
    return janji;
  };

  /** Muat paket lebih awal, mis. numpy, supaya latihan tidak menunggu lama. */
  M.panaskan = function (paket) {
    return M.siapkan().then(function (p) {
      if (!paket || !paket.length) return p;
      return p.loadPackage(paket).then(function () { return p; });
    });
  };

  /* --------- membersihkan pesan galat biar enak dibaca --------- */
  function rapikanGalat(pesan) {
    var baris = String(pesan).split('\n').filter(function (b) {
      return b.indexOf('/lib/python') === -1 &&
             b.indexOf('pyodide.asm') === -1 &&
             b.indexOf('File "<exec>"') === -1 &&
             b.indexOf('_pyodide') === -1 &&
             b.trim() !== '';
    });
    // buang baris "Traceback ..." kalau setelahnya tidak ada frame yang tersisa
    if (baris.length && /^Traceback/.test(baris[0])) baris.shift();
    return baris.join('\n').trim() || String(pesan).trim();
  }
  M.rapikanGalat = rapikanGalat;

  function pesanTerakhir(teks) {
    var baris = rapikanGalat(teks).split('\n');
    return baris[baris.length - 1] || teks;
  }

  function bukaRuang() {
    return py.globals.get('dict')();
  }

  /**
   * Menjalankan kode dan mengembalikan { keluaran, galat }.
   * @param {string} kode
   * @param {object} opsi { ruang: PyProxy dict yang mau dipakai ulang }
   */
  M.jalankan = function (kode, opsi) {
    opsi = opsi || {};
    return M.siapkan().then(function (p) {
      return p.loadPackagesFromImports(kode).catch(function () {}).then(function () { return p; });
    }).then(function (p) {
      var tampung = '';
      p.setStdout({ batched: function (s) { tampung += s + '\n'; } });
      p.setStderr({ batched: function (s) { tampung += s + '\n'; } });
      var ruang = opsi.ruang || bukaRuang();
      var galat = null;
      try {
        var nilai = p.runPython(kode, { globals: ruang });
        if (nilai !== undefined && nilai !== null && !opsi.diamkanNilai) {
          var teks = String(nilai);
          if (teks !== 'undefined') tampung += teks + '\n';
        }
        if (nilai && nilai.destroy) nilai.destroy();
      } catch (e) {
        galat = rapikanGalat(e.message);
      }
      p.setStdout({}); p.setStderr({});
      if (!opsi.ruang) ruang.destroy();
      return { keluaran: tampung, galat: galat };
    });
  };

  /**
   * Menjalankan kode peserta lalu memeriksanya dengan daftar uji.
   * Mengembalikan { keluaran, galatKode, hasil: [{nama, lulus, pesan}] }
   */
  M.periksa = function (kode, daftarUji, sebelum) {
    return M.siapkan().then(function (p) {
      return p.loadPackagesFromImports(kode + '\n' + (sebelum || '')).catch(function () {}).then(function () { return p; });
    }).then(function (p) {
      var tampung = '';
      p.setStdout({ batched: function (s) { tampung += s + '\n'; } });
      p.setStderr({ batched: function (s) { tampung += s + '\n'; } });

      var ruang = bukaRuang();
      var jawab = { keluaran: '', galatKode: null, hasil: [] };

      try {
        if (sebelum) p.runPython(sebelum, { globals: ruang });
        p.runPython(kode, { globals: ruang });
      } catch (e) {
        jawab.galatKode = rapikanGalat(e.message);
        p.setStdout({}); p.setStderr({});
        ruang.destroy();
        jawab.keluaran = tampung;
        return jawab;
      }

      // keluaran dari kode peserta dicatat, keluaran saat menguji diabaikan
      jawab.keluaran = tampung;
      p.setStdout({ batched: function () {} });
      p.setStderr({ batched: function () {} });

      daftarUji.forEach(function (u) {
        try {
          p.runPython(u.kode, { globals: ruang });
          jawab.hasil.push({ nama: u.nama, lulus: true });
        } catch (e) {
          jawab.hasil.push({ nama: u.nama, lulus: false, pesan: pesanTerakhir(e.message) });
        }
      });

      p.setStdout({}); p.setStderr({});
      ruang.destroy();
      return jawab;
    });
  };
})();
