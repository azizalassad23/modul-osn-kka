/* ============================================================
   Perkakas bersama: tema, penyimpanan progres, pewarna sintaks,
   dan beberapa pembantu kecil.
   ============================================================ */

(function () {
  'use strict';

  var U = window.Alat = {};

  /* ---------------- Tema terang / gelap ---------------- */
  var KUNCI_TEMA = 'osnkka:tema';

  function temaAwal() {
    var tersimpan = null;
    try { tersimpan = localStorage.getItem(KUNCI_TEMA); } catch (e) {}
    if (tersimpan) return tersimpan;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'gelap' : 'terang';
  }

  U.pasangTema = function (tema) {
    document.documentElement.setAttribute('data-tema', tema);
    try { localStorage.setItem(KUNCI_TEMA, tema); } catch (e) {}
  };

  U.siapkanTema = function () {
    U.pasangTema(temaAwal());
    var tombol = document.getElementById('tombol-tema');
    if (!tombol) return;
    tombol.addEventListener('click', function () {
      var kini = document.documentElement.getAttribute('data-tema');
      U.pasangTema(kini === 'gelap' ? 'terang' : 'gelap');
    });
  };

  /* ---------------- Progres latihan ---------------- */
  var KUNCI_PROGRES = 'osnkka:progres';

  function bacaProgres() {
    try { return JSON.parse(localStorage.getItem(KUNCI_PROGRES) || '{}'); }
    catch (e) { return {}; }
  }

  U.progresTopik = function (idTopik) {
    return bacaProgres()[idTopik] || {};
  };

  U.tandaiBeres = function (idTopik, idLatihan) {
    var p = bacaProgres();
    if (!p[idTopik]) p[idTopik] = {};
    p[idTopik][idLatihan] = true;
    try { localStorage.setItem(KUNCI_PROGRES, JSON.stringify(p)); } catch (e) {}
  };

  U.jumlahBeres = function (idTopik) {
    var p = U.progresTopik(idTopik);
    return Object.keys(p).filter(function (k) { return p[k]; }).length;
  };

  /* ---------------- Simpan draf kode ---------------- */
  U.simpanDraf = function (idTopik, idLatihan, kode) {
    try { localStorage.setItem('osnkka:kode:' + idTopik + ':' + idLatihan, kode); } catch (e) {}
  };
  U.ambilDraf = function (idTopik, idLatihan) {
    try { return localStorage.getItem('osnkka:kode:' + idTopik + ':' + idLatihan); } catch (e) { return null; }
  };

  /* ---------------- Pewarna sintaks Python ---------------- */
  var KATA_KUNCI = new Set(('False None True and as assert async await break class continue def del elif else ' +
    'except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'
  ).split(' '));

  var BAWAAN = new Set(('abs all any bool dict divmod enumerate filter float format frozenset getattr hasattr ' +
    'input int isinstance len list map max min next object open ord pow print range repr reversed round set ' +
    'setattr slice sorted str sum tuple type zip self super np pd plt'
  ).split(' '));

  function lolos(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  U.lolos = lolos;

  U.sorot = function (kode) {
    var pola = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+\.?\d*(?:[eE][-+]?\d+)?\b)|([A-Za-z_]\w*)/g;
    var keluar = '';
    var terakhir = 0;
    var m;
    while ((m = pola.exec(kode)) !== null) {
      keluar += lolos(kode.slice(terakhir, m.index));
      terakhir = pola.lastIndex;
      if (m[1]) {
        keluar += '<span class="tok-com">' + lolos(m[1]) + '</span>';
      } else if (m[2]) {
        keluar += '<span class="tok-str">' + lolos(m[2]) + '</span>';
      } else if (m[3]) {
        keluar += '<span class="tok-num">' + lolos(m[3]) + '</span>';
      } else {
        var kata = m[4];
        var sesudah = kode.slice(pola.lastIndex, pola.lastIndex + 1);
        if (KATA_KUNCI.has(kata))      keluar += '<span class="tok-kw">' + kata + '</span>';
        else if (BAWAAN.has(kata))     keluar += '<span class="tok-bi">' + kata + '</span>';
        else if (sesudah === '(')      keluar += '<span class="tok-fn">' + kata + '</span>';
        else                           keluar += kata;
      }
    }
    keluar += lolos(kode.slice(terakhir));
    return keluar;
  };

  /* ---------------- Pembantu kecil ---------------- */
  U.el = function (tag, kelas, isi) {
    var e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (isi !== undefined) e.innerHTML = isi;
    return e;
  };

  U.paramURL = function (nama) {
    return new URLSearchParams(window.location.search).get(nama);
  };

  U.salin = function (teks, tombol) {
    var selesai = function () {
      var asli = tombol.textContent;
      tombol.textContent = 'Tersalin';
      setTimeout(function () { tombol.textContent = asli; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(teks).then(selesai, function () {});
    } else {
      var ta = document.createElement('textarea');
      ta.value = teks; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); selesai(); } catch (e) {}
      document.body.removeChild(ta);
    }
  };

  /* Jalankan setelah DOM siap */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', U.siapkanTema);
  } else {
    U.siapkanTema();
  }
})();
