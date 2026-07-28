/* ============================================================
   TOPIK 3 — Computer Vision
   ============================================================ */

Modul.daftarkan({
  id: 'computer-vision',
  judul: 'Computer Vision',
  judulPendek: 'Computer Vision',
  warna: '#2A4E7A',
  perkiraanMenit: 60,
  kalimatSampul:
    'Gambar itu cuma tabel angka. Begitu kamu benar-benar percaya kalimat itu, sisanya jadi mudah: ' +
    'konvolusi, deteksi tepi, pooling, CNN, deteksi objek dengan IoU dan NMS, sampai model multimodal.',
  ringkasan:
    'Kita tidak akan memakai OpenCV atau PyTorch. Semua konvolusi, filter, dan pooling ditulis tangan pakai NumPy, ' +
    'karena begitulah bentuk soal olimpiade — dan karena setelah menulisnya sendiri, kamu tidak akan lupa.',

  bagian: [

    /* ---------------------------------------------------- */
    {
      id: 'gambar-angka',
      judul: 'Gambar itu cuma tabel angka',
      isi: [
        '<p>Gambar hitam-putih berukuran 28×28 adalah matriks 28 baris × 28 kolom. Tiap sel berisi ' +
        'satu angka: kecerahan piksel, biasanya 0 (hitam pekat) sampai 255 (putih terang).</p>',

        {
          nama: 'gambar-adalah-matriks.py',
          kode:
'import numpy as np\n' +
'\n' +
'# Huruf "T" digambar tangan dalam grid 7x7\n' +
'gambar = np.array([\n' +
'    [  0,   0,   0,   0,   0,   0,   0],\n' +
'    [  0, 255, 255, 255, 255, 255,   0],\n' +
'    [  0,   0,   0, 255,   0,   0,   0],\n' +
'    [  0,   0,   0, 255,   0,   0,   0],\n' +
'    [  0,   0,   0, 255,   0,   0,   0],\n' +
'    [  0,   0,   0, 255,   0,   0,   0],\n' +
'    [  0,   0,   0,   0,   0,   0,   0],\n' +
'], dtype=np.uint8)\n' +
'\n' +
'print("bentuk:", gambar.shape, "| tipe:", gambar.dtype)\n' +
'print("piksel paling terang:", gambar.max(), "| paling gelap:", gambar.min())\n' +
'print()\n' +
'\n' +
'# Digambar ulang pakai karakter supaya kelihatan\n' +
'for baris in gambar:\n' +
'    print("".join("##" if p > 127 else ". " for p in baris))'
        },

        '<h3>Warna: tiga tumpuk sekaligus</h3>',
        '<p>Gambar berwarna menambah satu dimensi: <strong>kanal</strong>. Bentuknya jadi ' +
        '<code>(tinggi, lebar, 3)</code> — merah, hijau, biru. Satu piksel jadi berisi tiga angka.</p>',

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Dua konvensi urutan yang sering bikin bingung</span>' +
        '<p><strong>HWC</strong> — (tinggi, lebar, kanal). Dipakai oleh NumPy, PIL, TensorFlow.<br>' +
        '<strong>CHW</strong> — (kanal, tinggi, lebar). Dipakai oleh PyTorch.<br>' +
        'Kalau gambarmu tiba-tiba tampak seperti kabel kusut, kemungkinan besar urutan dimensinya ketuker. ' +
        'Perbaikannya: <code>np.transpose(gbr, (2, 0, 1))</code>.</p></div>',

        {
          nama: 'warna-dan-kanal.py',
          kode:
'import numpy as np\n' +
'\n' +
'# Gambar 2x3 berwarna: (tinggi=2, lebar=3, kanal=3)\n' +
'gbr = np.array([\n' +
'    [[255,0,0], [0,255,0], [0,0,255]],       # merah, hijau, biru\n' +
'    [[255,255,0], [128,128,128], [0,0,0]],   # kuning, abu, hitam\n' +
'], dtype=np.uint8)\n' +
'\n' +
'print("bentuk HWC:", gbr.shape)\n' +
'print("kanal merah saja:\\n", gbr[:, :, 0])\n' +
'print("\\npiksel di baris 1, kolom 1:", gbr[1, 1], "-> abu-abu")\n' +
'\n' +
'chw = np.transpose(gbr, (2, 0, 1))\n' +
'print("\\nbentuk CHW:", chw.shape, "(cara PyTorch)")'
        },

        '<h3>Grayscale: kenapa bukan rata-rata biasa</h3>',
        '<p>Mata manusia paling peka terhadap hijau dan paling tidak peka terhadap biru. ' +
        'Karena itu rumus baku (ITU-R BT.601) memberi bobot berbeda:</p>',
        '<div class="rumus">abu = 0,299·R + 0,587·G + 0,114·B' +
        '<small>Jumlah bobotnya tepat 1, jadi rentang nilainya tetap 0–255. ' +
        'Rata-rata polos (R+G+B)/3 juga "jalan", tapi hasilnya terlihat kurang alami.</small></div>',

        {
          nama: 'grayscale.py',
          kode:
'import numpy as np\n' +
'\n' +
'gbr = np.array([\n' +
'    [[255,0,0], [0,255,0], [0,0,255]],\n' +
'    [[255,255,255], [128,128,128], [0,0,0]],\n' +
'], dtype=float)\n' +
'\n' +
'bobot = np.array([0.299, 0.587, 0.114])\n' +
'abu_benar = gbr @ bobot        # perkalian titik pada dimensi terakhir\n' +
'abu_polos = gbr.mean(axis=2)\n' +
'\n' +
'print("cara berbobot:\\n", np.round(abu_benar, 1))\n' +
'print("\\nrata-rata polos:\\n", np.round(abu_polos, 1))\n' +
'print("\\nMerah murni jadi 76 (gelap), hijau murni jadi 150 (terang).")\n' +
'print("Rata-rata polos memberi 85 untuk keduanya - itu tidak sesuai penglihatan kita.")'
        },

        '<h3>Operasi dasar yang harus lancar</h3>',
        {
          nama: 'operasi-piksel.py',
          kode:
'import numpy as np\n' +
'\n' +
'g = np.array([[ 10,  50,  90],\n' +
'              [130, 170, 210],\n' +
'              [250, 200, 150]], dtype=np.uint8)\n' +
'\n' +
'print("asli:\\n", g)\n' +
'print("\\nnegatif (255 - p):\\n", 255 - g)\n' +
'print("\\nambang batas di 128 (jadi hitam-putih):\\n", (g > 128).astype(int))\n' +
'\n' +
'# Kecerahan naik - hati-hati luapan pada uint8!\n' +
'naif = g + np.uint8(60)\n' +
'aman = np.clip(g.astype(int) + 60, 0, 255).astype(np.uint8)\n' +
'print("\\nnaik 60 secara naif:\\n", naif)\n' +
'print("\\nnaik 60 dengan clip:\\n", aman)\n' +
'print("\\nLihat: 250 + 60 melingkar jadi 54 pada uint8. Selalu clip.")\n' +
'\n' +
'# Balik dan putar\n' +
'print("\\ndicerminkan mendatar:\\n", np.fliplr(g))\n' +
'print("\\ndiputar 90 derajat:\\n", np.rot90(g))'
        },

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Normalisasi sebelum masuk model</span>' +
        '<p>Piksel 0–255 terlalu besar untuk jaringan saraf — gradiennya jadi liar. ' +
        'Praktik standarnya: bagi 255 supaya jadi rentang [0,1], atau standarkan dengan rata-rata dan simpangan ' +
        'dataset (untuk model pralatih ImageNet, angkanya sudah baku: μ=[0.485, 0.456, 0.406], ' +
        'σ=[0.229, 0.224, 0.225]).</p></div>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'konvolusi',
      judul: 'Konvolusi: inti dari segalanya',
      isi: [
        '<p>Konvolusi adalah operasi tunggal yang membuat computer vision modern mungkin. ' +
        'Idenya sederhana: geser sebuah jendela kecil (<strong>kernel</strong> atau <em>filter</em>) ' +
        'ke seluruh gambar. Di tiap posisi, kalikan angka-angka yang bertumpuk lalu jumlahkan.</p>',

        '<div class="rumus">keluaran[i,j] = Σ Σ gambar[i+m, j+n] · kernel[m,n]' +
        '<small>Satu angka keluaran per posisi jendela. Hasilnya disebut <em>feature map</em> atau peta fitur.</small></div>',

        '<div class="sisip"><span class="sisip__tajuk">Catatan istilah yang sering jadi soal jebakan</span>' +
        '<p>Konvolusi matematis yang sesungguhnya <em>membalik</em> kernel dulu (180°). ' +
        'Yang dipakai di deep learning sebenarnya <em>cross-correlation</em> — tanpa pembalikan. ' +
        'Semua orang tetap menyebutnya "konvolusi", dan karena kernelnya dipelajari sendiri oleh jaringan, ' +
        'perbedaannya tidak berpengaruh apa-apa dalam praktik. Tapi kalau ditanya bedanya, ' +
        'jawabannya: <strong>pembalikan kernel</strong>.</p></div>',

        {
          nama: 'konvolusi-manual.py',
          kode:
'import numpy as np\n' +
'\n' +
'def konvolusi(gambar, kernel):\n' +
'    """Konvolusi 2D tanpa padding (valid). Keluarannya lebih kecil."""\n' +
'    tg, lg = gambar.shape\n' +
'    tk, lk = kernel.shape\n' +
'    tinggi_keluar = tg - tk + 1\n' +
'    lebar_keluar  = lg - lk + 1\n' +
'\n' +
'    hasil = np.zeros((tinggi_keluar, lebar_keluar))\n' +
'    for i in range(tinggi_keluar):\n' +
'        for j in range(lebar_keluar):\n' +
'            jendela = gambar[i:i+tk, j:j+lk]\n' +
'            hasil[i, j] = np.sum(jendela * kernel)\n' +
'    return hasil\n' +
'\n' +
'gambar = np.array([[1., 2., 3., 4.],\n' +
'                   [5., 6., 7., 8.],\n' +
'                   [9., 10., 11., 12.],\n' +
'                   [13., 14., 15., 16.]])\n' +
'\n' +
'kernel = np.array([[1., 0.],\n' +
'                   [0., -1.]])\n' +
'\n' +
'hasil = konvolusi(gambar, kernel)\n' +
'print("gambar 4x4, kernel 2x2 -> keluaran", hasil.shape)\n' +
'print(hasil)\n' +
'print("\\nCek pojok kiri atas: 1*1 + 2*0 + 5*0 + 6*(-1) =", 1*1 + 2*0 + 5*0 + 6*(-1))'
        },

        '<h3>Ukuran keluaran: rumus yang harus hafal</h3>',
        '<div class="rumus">keluaran = ⌊(masukan + 2·padding − kernel) / stride⌋ + 1' +
        '<small>Ini muncul di soal hampir setiap tahun, biasanya dalam bentuk "berapa ukuran feature map setelah lapisan ini".</small></div>',

        {
          nama: 'ukuran-keluaran.py',
          kode:
'def ukuran_keluar(masukan, kernel, padding=0, stride=1):\n' +
'    return (masukan + 2 * padding - kernel) // stride + 1\n' +
'\n' +
'kasus = [\n' +
'    (28, 3, 0, 1, "MNIST, kernel 3x3, tanpa padding"),\n' +
'    (28, 3, 1, 1, "kernel 3x3 dengan padding 1 -> ukuran TETAP"),\n' +
'    (28, 5, 2, 1, "kernel 5x5 dengan padding 2 -> ukuran TETAP"),\n' +
'    (224, 7, 3, 2, "lapisan pertama ResNet"),\n' +
'    (32, 2, 0, 2, "max pooling 2x2 -> ukuran separuh"),\n' +
']\n' +
'\n' +
'print(f"{\'masuk\':>6} {\'kernel\':>7} {\'pad\':>4} {\'stride\':>7} {\'keluar\':>7}   keterangan")\n' +
'for m, k, p, s, ket in kasus:\n' +
'    print(f"{m:>6} {k:>7} {p:>4} {s:>7} {ukuran_keluar(m,k,p,s):>7}   {ket}")\n' +
'\n' +
'print("\\nPola penting: padding = (kernel-1)//2 dengan stride 1 selalu")\n' +
'print("mempertahankan ukuran. Itu yang disebut padding SAME.")'
        },

        '<h3>Kernel-kernel klasik</h3>',
        '<p>Sebelum era deep learning, orang merancang kernel ini dengan tangan. Sekarang jaringan yang ' +
        'menemukannya sendiri — tapi kernel-kernel inilah yang ternyata muncul di lapisan pertama CNN terlatih.</p>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Nama</th><th>Kernel</th><th>Kegunaan</th></tr>' +
        '<tr><td>Identitas</td><td>[[0,0,0],[0,1,0],[0,0,0]]</td><td>Tidak mengubah apa-apa — berguna untuk memeriksa kodemu</td></tr>' +
        '<tr><td>Box blur</td><td>semua 1/9</td><td>Merata-ratakan tetangga; meredam derau, mengaburkan detail</td></tr>' +
        '<tr><td>Sharpen</td><td>[[0,−1,0],[−1,5,−1],[0,−1,0]]</td><td>Mempertegas beda antara piksel dan tetangganya</td></tr>' +
        '<tr><td>Sobel X</td><td>[[−1,0,1],[−2,0,2],[−1,0,1]]</td><td>Mendeteksi tepi <strong>tegak</strong> (perubahan arah mendatar)</td></tr>' +
        '<tr><td>Sobel Y</td><td>[[−1,−2,−1],[0,0,0],[1,2,1]]</td><td>Mendeteksi tepi <strong>mendatar</strong></td></tr>' +
        '</table></div>',

        {
          nama: 'kernel-beraksi.py',
          kode:
'import numpy as np\n' +
'\n' +
'def konvolusi(g, k):\n' +
'    tk, lk = k.shape\n' +
'    h = np.zeros((g.shape[0]-tk+1, g.shape[1]-lk+1))\n' +
'    for i in range(h.shape[0]):\n' +
'        for j in range(h.shape[1]):\n' +
'            h[i, j] = np.sum(g[i:i+tk, j:j+lk] * k)\n' +
'    return h\n' +
'\n' +
'# Gambar dengan tepi tegak yang jelas: kiri gelap, kanan terang\n' +
'gambar = np.zeros((7, 7))\n' +
'gambar[:, 4:] = 100\n' +
'print("gambar (0 = gelap, 100 = terang):")\n' +
'print(gambar.astype(int))\n' +
'\n' +
'sobel_x = np.array([[-1., 0., 1.],\n' +
'                    [-2., 0., 2.],\n' +
'                    [-1., 0., 1.]])\n' +
'sobel_y = np.array([[-1., -2., -1.],\n' +
'                    [ 0.,  0.,  0.],\n' +
'                    [ 1.,  2.,  1.]])\n' +
'\n' +
'print("\\nSobel X (mencari tepi tegak):")\n' +
'print(konvolusi(gambar, sobel_x).astype(int))\n' +
'print("\\nSobel Y (mencari tepi mendatar):")\n' +
'print(konvolusi(gambar, sobel_y).astype(int))\n' +
'print("\\nSobel X menyala tepat di kolom perbatasan. Sobel Y nol semua,")\n' +
'print("karena memang tidak ada tepi mendatar di gambar ini.")'
        },

        '<h3>Kekuatan tepi: menggabungkan dua arah</h3>',
        '<div class="rumus">kekuatan = √(Gx² + Gy²) &nbsp;&nbsp;&nbsp;&nbsp; arah = arctan(Gy / Gx)' +
        '<small>Ini inti dari detektor tepi Sobel. Detektor Canny menambahkan penipisan tepi dan ambang ganda di atasnya.</small></div>',

        {
          nama: 'kekuatan-tepi.py',
          kode:
'import numpy as np\n' +
'\n' +
'def konvolusi(g, k):\n' +
'    tk, lk = k.shape\n' +
'    h = np.zeros((g.shape[0]-tk+1, g.shape[1]-lk+1))\n' +
'    for i in range(h.shape[0]):\n' +
'        for j in range(h.shape[1]):\n' +
'            h[i, j] = np.sum(g[i:i+tk, j:j+lk] * k)\n' +
'    return h\n' +
'\n' +
'# Kotak terang di tengah latar gelap\n' +
'gambar = np.zeros((9, 9))\n' +
'gambar[3:6, 3:6] = 100\n' +
'\n' +
'gx = konvolusi(gambar, np.array([[-1.,0.,1.], [-2.,0.,2.], [-1.,0.,1.]]))\n' +
'gy = konvolusi(gambar, np.array([[-1.,-2.,-1.], [0.,0.,0.], [1.,2.,1.]]))\n' +
'kekuatan = np.sqrt(gx**2 + gy**2)\n' +
'\n' +
'print("Peta kekuatan tepi (dibulatkan):")\n' +
'print(kekuatan.astype(int))\n' +
'print("\\nDigambar ulang - tepi kotak muncul sebagai bingkai:")\n' +
'for baris in kekuatan:\n' +
'    print("".join("##" if v > 50 else ". " for v in baris))'
        },

        '<h3>Padding: kenapa perlu</h3>',
        '<ul>' +
        '<li><strong>Valid</strong> (padding 0) — gambar menyusut tiap lapisan. Setelah 10 lapisan 3×3, ' +
        'gambar 32×32 tinggal 12×12. Informasi pinggir habis.</li>' +
        '<li><strong>Same</strong> — tambahkan bingkai nol supaya ukuran keluaran = ukuran masukan. ' +
        'Ini yang paling umum dipakai.</li>' +
        '<li>Tanpa padding, piksel di pojok cuma pernah dilihat kernel satu kali, sementara piksel tengah ' +
        'dilihat berkali-kali. Padding menyeimbangkan perhatian ke seluruh gambar.</li>' +
        '</ul>',

        {
          nama: 'padding.py',
          kode:
'import numpy as np\n' +
'\n' +
'g = np.array([[1., 2., 3.],\n' +
'              [4., 5., 6.],\n' +
'              [7., 8., 9.]])\n' +
'\n' +
'print("asli", g.shape, ":\\n", g.astype(int))\n' +
'\n' +
'nol = np.pad(g, 1, mode="constant", constant_values=0)\n' +
'print("\\npadding nol", nol.shape, ":\\n", nol.astype(int))\n' +
'\n' +
'tepi = np.pad(g, 1, mode="edge")\n' +
'print("\\npadding replikasi tepi:\\n", tepi.astype(int))\n' +
'\n' +
'cermin = np.pad(g, 1, mode="reflect")\n' +
'print("\\npadding cermin:\\n", cermin.astype(int))\n' +
'print("\\nPadding nol paling umum, tapi memasukkan warna hitam palsu di pinggir.")\n' +
'print("Padding cermin lebih halus untuk pengolahan citra klasik.")'
        }
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'pooling-cnn',
      judul: 'Pooling dan arsitektur CNN',
      isi: [
        '<p>Setelah konvolusi, biasanya datang <strong>pooling</strong>: memperkecil peta fitur ' +
        'dengan merangkum tiap petak kecil jadi satu angka.</p>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Jenis</th><th>Cara</th><th>Sifat</th></tr>' +
        '<tr><td>Max pooling</td><td>ambil nilai terbesar</td><td>Mempertahankan fitur paling menonjol. Paling umum.</td></tr>' +
        '<tr><td>Average pooling</td><td>ambil rata-rata</td><td>Lebih halus; sering dipakai di ujung jaringan.</td></tr>' +
        '<tr><td>Global average pooling</td><td>rata-rata seluruh peta</td><td>Mengganti lapisan fully-connected raksasa. Hemat parameter luar biasa.</td></tr>' +
        '</table></div>',

        {
          nama: 'pooling.py',
          kode:
'import numpy as np\n' +
'\n' +
'def max_pool(g, ukuran=2, stride=2):\n' +
'    t = (g.shape[0] - ukuran) // stride + 1\n' +
'    l = (g.shape[1] - ukuran) // stride + 1\n' +
'    h = np.zeros((t, l))\n' +
'    for i in range(t):\n' +
'        for j in range(l):\n' +
'            h[i, j] = g[i*stride:i*stride+ukuran, j*stride:j*stride+ukuran].max()\n' +
'    return h\n' +
'\n' +
'g = np.array([[1., 3., 2., 4.],\n' +
'              [5., 6., 8., 7.],\n' +
'              [9., 2., 1., 3.],\n' +
'              [4., 5., 6., 8.]])\n' +
'\n' +
'print("asli 4x4:\\n", g.astype(int))\n' +
'print("\\nmax pool 2x2, stride 2:\\n", max_pool(g).astype(int))\n' +
'print("\\nTiap petak 2x2 diringkas jadi nilai terbesarnya.")\n' +
'print("Petak kiri-atas berisi 1,3,5,6 -> yang diambil 6.")'
        },

        '<h3>Kenapa pooling berguna</h3>',
        '<ul>' +
        '<li><strong>Menghemat hitungan</strong> — pooling 2×2 memotong jumlah nilai jadi seperempat.</li>' +
        '<li><strong>Memperluas jangkauan pandang</strong> (<em>receptive field</em>) — setelah pooling, ' +
        'kernel 3×3 di lapisan berikutnya sebenarnya "melihat" area 6×6 pada gambar asli.</li>' +
        '<li><strong>Sedikit kebal geseran</strong> — objek yang bergeser satu-dua piksel tetap menghasilkan ' +
        'keluaran max pooling yang sama.</li>' +
        '</ul>',

        '<div class="sisip"><span class="sisip__tajuk">Kabar terbaru</span>' +
        '<p>Arsitektur modern makin sering mengganti pooling dengan konvolusi ber-<em>stride</em> 2, ' +
        'karena stride juga memperkecil ukuran tapi caranya bisa <em>dipelajari</em> — bukan aturan mati ' +
        'seperti "ambil yang terbesar". Kalau ditanya, dua-duanya adalah teknik <em>downsampling</em>.</p></div>',

        '<h3>Susunan khas sebuah CNN</h3>',
        '<div class="rumus">[Conv → ReLU → Conv → ReLU → Pool] × N → Flatten → Dense → Softmax' +
        '<small>Bagian dalam kurung disebut blok. Makin dalam, ukuran peta makin kecil tapi jumlah kanalnya makin banyak.</small></div>',

        '<p>Polanya sangat konsisten dan bermakna:</p>' +
        '<ul>' +
        '<li><strong>Lapisan awal</strong> menangkap hal paling dasar: tepi, sudut, gradasi warna.</li>' +
        '<li><strong>Lapisan tengah</strong> menggabungkannya jadi tekstur dan pola: garis-garis, kotak-kotak, lengkungan.</li>' +
        '<li><strong>Lapisan akhir</strong> menangkap bagian objek utuh: mata, roda, daun telinga.</li>' +
        '</ul>',

        {
          nama: 'hitung-arsitektur.py',
          kode:
'# Melacak ukuran dan jumlah parameter sepanjang CNN kecil untuk CIFAR-10\n' +
'def conv(ukuran, kanal_masuk, kanal_keluar, k=3, pad=1, stride=1):\n' +
'    baru = (ukuran + 2*pad - k) // stride + 1\n' +
'    param = (k * k * kanal_masuk + 1) * kanal_keluar   # +1 untuk bias\n' +
'    return baru, kanal_keluar, param\n' +
'\n' +
'def pool(ukuran, kanal, k=2, stride=2):\n' +
'    return (ukuran - k) // stride + 1, kanal, 0        # pooling tidak punya parameter\n' +
'\n' +
'u, c, total = 32, 3, 0\n' +
'print(f"{\'lapisan\':<22}{\'keluaran\':>16}{\'parameter\':>12}")\n' +
'print("-" * 50)\n' +
'print(f"{\'masukan\':<22}{f\'{u}x{u}x{c}\':>16}{0:>12,}")\n' +
'\n' +
'for nama, fungsi, arg in [\n' +
'    ("conv 3x3, 32 kanal", conv, 32),\n' +
'    ("maxpool 2x2",        pool, None),\n' +
'    ("conv 3x3, 64 kanal", conv, 64),\n' +
'    ("maxpool 2x2",        pool, None),\n' +
'    ("conv 3x3, 128 kanal",conv, 128),\n' +
'    ("maxpool 2x2",        pool, None),\n' +
']:\n' +
'    if arg is None:\n' +
'        u, c, p = pool(u, c)\n' +
'    else:\n' +
'        u, c, p = conv(u, c, arg)\n' +
'    total += p\n' +
'    print(f"{nama:<22}{f\'{u}x{u}x{c}\':>16}{p:>12,}")\n' +
'\n' +
'rata = u * u * c\n' +
'p_dense = (rata + 1) * 10\n' +
'total += p_dense\n' +
'print(f"{\'flatten\':<22}{rata:>16}{0:>12,}")\n' +
'print(f"{\'dense -> 10 kelas\':<22}{10:>16}{p_dense:>12,}")\n' +
'print("-" * 50)\n' +
'print(f"{\'TOTAL\':<38}{total:>12,}")'
        },

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Kenapa konvolusi jauh lebih hemat dari dense</span>' +
        '<p>Bayangkan menghubungkan gambar 224×224×3 (150.528 nilai) ke lapisan dense berisi 1000 neuron: ' +
        'butuh <strong>150 juta</strong> parameter untuk satu lapisan saja. Satu lapisan konvolusi 3×3 dengan ' +
        '64 kanal cuma butuh 1.792 parameter — dan bisa dipakai di <em>seluruh</em> posisi gambar. ' +
        'Inilah dua ide besarnya: <strong>berbagi bobot</strong> (<em>weight sharing</em>) dan ' +
        '<strong>keterhubungan lokal</strong> (<em>local connectivity</em>).</p></div>',

        '<h3>Arsitektur yang perlu kamu kenali namanya</h3>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Nama</th><th>Tahun</th><th>Sumbangan utamanya</th></tr>' +
        '<tr><td>LeNet-5</td><td>1998</td><td>CNN pertama yang benar-benar dipakai — membaca angka pada cek bank.</td></tr>' +
        '<tr><td>AlexNet</td><td>2012</td><td>Menang ImageNet telak; mempopulerkan ReLU, dropout, dan pelatihan di GPU.</td></tr>' +
        '<tr><td>VGG-16</td><td>2014</td><td>Membuktikan bahwa menumpuk banyak kernel 3×3 kecil lebih baik daripada sedikit kernel besar.</td></tr>' +
        '<tr><td>GoogLeNet</td><td>2014</td><td>Modul Inception — beberapa ukuran kernel dijalankan berdampingan.</td></tr>' +
        '<tr><td><strong>ResNet</strong></td><td>2015</td><td><em>Skip connection</em>. Membuat jaringan 152 lapisan mungkin dilatih. Ide paling berpengaruh di daftar ini.</td></tr>' +
        '<tr><td>Vision Transformer</td><td>2020</td><td>Membuang konvolusi sama sekali; gambar dipotong jadi petak dan diperlakukan seperti kata.</td></tr>' +
        '</table></div>',

        '<div class="sisip"><span class="sisip__tajuk">Skip connection, dijelaskan singkat</span>' +
        '<p>Alih-alih <code>keluaran = F(x)</code>, ResNet memakai <code>keluaran = F(x) + x</code>. ' +
        'Jalan pintas itu memberi gradien rute bebas hambatan ke lapisan awal, sehingga vanishing gradient ' +
        'praktis lenyap. Efek sampingnya: jaringan cukup belajar <em>selisihnya</em> saja (residu) — ' +
        'jauh lebih mudah daripada belajar seluruh transformasi dari nol.</p></div>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'deteksi-objek',
      judul: 'Deteksi objek: kotak, IoU, dan NMS',
      isi: [
        '<p>Klasifikasi menjawab "gambar ini apa". Deteksi objek menjawab pertanyaan yang lebih sulit: ' +
        '<em>"ada apa saja di gambar ini, dan di sebelah mana persisnya"</em>.</p>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Tugas</th><th>Keluaran</th></tr>' +
        '<tr><td>Klasifikasi</td><td>satu label untuk seluruh gambar</td></tr>' +
        '<tr><td>Lokalisasi</td><td>satu label + satu kotak</td></tr>' +
        '<tr><td>Deteksi objek</td><td>banyak label + banyak kotak</td></tr>' +
        '<tr><td>Segmentasi semantik</td><td>label untuk <em>setiap piksel</em></td></tr>' +
        '<tr><td>Segmentasi instance</td><td>label per piksel, dan objek sejenis dibedakan satu per satu</td></tr>' +
        '</table></div>',

        '<h3>Bounding box</h3>',
        '<p>Ada dua cara penulisan yang sama-sama umum, dan tertukar di antara keduanya adalah bug klasik:</p>' +
        '<ul>' +
        '<li><code>(x1, y1, x2, y2)</code> — pojok kiri-atas dan kanan-bawah. Dipakai Pascal VOC.</li>' +
        '<li><code>(x_pusat, y_pusat, lebar, tinggi)</code> — dipakai YOLO, biasanya sudah dinormalkan ke [0,1].</li>' +
        '</ul>',

        '<h3>IoU — Intersection over Union</h3>',
        '<p>Cara mengukur seberapa mirip dua kotak. Ini <strong>wajib bisa dihitung tangan</strong> ' +
        'karena hampir pasti keluar di soal.</p>',
        '<div class="rumus">IoU = luas irisan / luas gabungan' +
        '<small>Nilainya 0 (tidak bersentuhan sama sekali) sampai 1 (persis sama). ' +
        'Ambang 0,5 biasanya dipakai untuk menyebut sebuah deteksi "benar".</small></div>',

        {
          nama: 'iou.py',
          kode:
'def iou(a, b):\n' +
'    """Kotak ditulis (x1, y1, x2, y2)."""\n' +
'    # Kotak irisan\n' +
'    x1 = max(a[0], b[0])\n' +
'    y1 = max(a[1], b[1])\n' +
'    x2 = min(a[2], b[2])\n' +
'    y2 = min(a[3], b[3])\n' +
'\n' +
'    # max(0, ...) penting: kalau tidak bersentuhan, selisihnya negatif\n' +
'    lebar  = max(0, x2 - x1)\n' +
'    tinggi = max(0, y2 - y1)\n' +
'    irisan = lebar * tinggi\n' +
'\n' +
'    luas_a = (a[2] - a[0]) * (a[3] - a[1])\n' +
'    luas_b = (b[2] - b[0]) * (b[3] - b[1])\n' +
'    gabungan = luas_a + luas_b - irisan     # jangan hitung irisan dua kali\n' +
'\n' +
'    return irisan / gabungan if gabungan > 0 else 0.0\n' +
'\n' +
'kasus = [\n' +
'    ((0,0,10,10), (0,0,10,10),  "persis sama"),\n' +
'    ((0,0,10,10), (5,5,15,15),  "tumpang tindih separuh jalan"),\n' +
'    ((0,0,10,10), (20,20,30,30),"tidak bersentuhan"),\n' +
'    ((0,0,10,10), (0,0,5,5),    "yang satu di dalam yang lain"),\n' +
'    ((0,0,10,10), (10,10,20,20),"cuma bersentuhan di titik sudut"),\n' +
']\n' +
'for a, b, ket in kasus:\n' +
'    print(f"{ket:<32} IoU = {iou(a, b):.4f}")\n' +
'\n' +
'print("\\nCek tangan untuk kasus kedua:")\n' +
'print("  irisan  = 5 x 5 = 25")\n' +
'print("  gabungan = 100 + 100 - 25 = 175")\n' +
'print("  IoU = 25/175 =", round(25/175, 4))'
        },

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Dua kesalahan paling sering pada IoU</span>' +
        '<p><strong>1.</strong> Lupa <code>max(0, ...)</code>. Kalau kotaknya berjauhan, ' +
        'lebar dan tinggi irisan jadi negatif, dan negatif × negatif = positif. IoU-mu jadi besar ' +
        'padahal kotaknya tidak bersentuhan sama sekali.<br>' +
        '<strong>2.</strong> Lupa mengurangi irisan dari gabungan. Luas gabungan bukan ' +
        '<code>luas_a + luas_b</code>, karena bagian irisan terhitung dua kali.</p></div>',

        '<h3>NMS — Non-Maximum Suppression</h3>',
        '<p>Detektor selalu memuntahkan banyak kotak tumpang tindih untuk satu objek yang sama. ' +
        'NMS membersihkannya. Algoritmanya sangat sederhana:</p>',
        '<ol>' +
        '<li>Urutkan semua kotak dari skor tertinggi ke terendah.</li>' +
        '<li>Ambil kotak dengan skor tertinggi, simpan sebagai pemenang.</li>' +
        '<li>Buang semua kotak lain yang IoU-nya dengan pemenang melebihi ambang.</li>' +
        '<li>Ulangi dari sisa kotak sampai habis.</li>' +
        '</ol>',

        {
          nama: 'nms.py',
          kode:
'def iou(a, b):\n' +
'    x1, y1 = max(a[0], b[0]), max(a[1], b[1])\n' +
'    x2, y2 = min(a[2], b[2]), min(a[3], b[3])\n' +
'    irisan = max(0, x2-x1) * max(0, y2-y1)\n' +
'    luas_a = (a[2]-a[0]) * (a[3]-a[1])\n' +
'    luas_b = (b[2]-b[0]) * (b[3]-b[1])\n' +
'    gabungan = luas_a + luas_b - irisan\n' +
'    return irisan / gabungan if gabungan > 0 else 0.0\n' +
'\n' +
'def nms(kotak, skor, ambang=0.5):\n' +
'    urut = sorted(range(len(kotak)), key=lambda i: skor[i], reverse=True)\n' +
'    simpan = []\n' +
'    while urut:\n' +
'        juara = urut.pop(0)\n' +
'        simpan.append(juara)\n' +
'        urut = [i for i in urut if iou(kotak[juara], kotak[i]) <= ambang]\n' +
'    return simpan\n' +
'\n' +
'# Lima deteksi: tiga menunjuk mobil yang sama, dua menunjuk mobil lain\n' +
'kotak = [(10,10,50,50), (12,12,52,52), (11,9,49,51), (100,100,140,140), (102,98,138,142)]\n' +
'skor  = [0.90,           0.85,          0.95,         0.80,               0.70]\n' +
'nama  = ["mobil A-1", "mobil A-2", "mobil A-3", "mobil B-1", "mobil B-2"]\n' +
'\n' +
'sisa = nms(kotak, skor, ambang=0.5)\n' +
'print("Sebelum NMS:", len(kotak), "kotak")\n' +
'print("Sesudah NMS:", len(sisa), "kotak\\n")\n' +
'for i in sisa:\n' +
'    print(f"  disimpan: {nama[i]} (skor {skor[i]})")\n' +
'print("\\nDari tiga kotak mobil A, yang bertahan adalah yang skornya tertinggi (0.95).")'
        },

        '<h3>Dua keluarga detektor</h3>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th></th><th>Dua tahap</th><th>Satu tahap</th></tr>' +
        '<tr><td>Contoh</td><td>R-CNN, Fast R-CNN, Faster R-CNN</td><td>YOLO, SSD, RetinaNet</td></tr>' +
        '<tr><td>Cara kerja</td><td>Usulkan wilayah kandidat dulu, baru klasifikasikan tiap wilayah</td><td>Prediksi kotak dan kelas sekaligus dalam satu lintasan</td></tr>' +
        '<tr><td>Kecepatan</td><td>Lebih lambat</td><td>Cepat — sanggup real-time</td></tr>' +
        '<tr><td>Ketepatan</td><td>Biasanya lebih tinggi</td><td>Dulu tertinggal, sekarang sudah sangat dekat</td></tr>' +
        '<tr><td>Cocok untuk</td><td>Analisis citra medis, penelitian</td><td>Kamera CCTV, mobil otonom, aplikasi ponsel</td></tr>' +
        '</table></div>',

        '<div class="sisip"><span class="sisip__tajuk">mAP — cara menilai detektor</span>' +
        '<p><em>mean Average Precision</em>. Untuk tiap kelas, gambar kurva presisi-recall dengan menggeser ambang ' +
        'keyakinan, hitung luas di bawahnya (itulah AP), lalu rata-ratakan semua kelas. ' +
        'Notasi "mAP@0.5" berarti sebuah deteksi dianggap benar kalau IoU-nya dengan kotak sebenarnya ≥ 0,5. ' +
        '"mAP@[.5:.95]" merata-ratakan hasil pada sepuluh ambang dari 0,5 sampai 0,95 — ' +
        'ukuran yang jauh lebih ketat, dan inilah yang dipakai kompetisi COCO.</p></div>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'segmentasi-transfer',
      judul: 'Segmentasi, transfer learning, dan multimodal',
      isi: [
        '<h3>Segmentasi</h3>',
        '<p>Kalau bounding box terlalu kasar — misalnya untuk mengukur luas tumor atau memisahkan latar belakang ' +
        'di aplikasi kamera — kamu butuh label per piksel.</p>',
        '<ul>' +
        '<li><strong>Segmentasi semantik</strong> — tiap piksel diberi kelas. Semua orang di foto ' +
        'diberi label "orang" tanpa dibedakan satu sama lain.</li>' +
        '<li><strong>Segmentasi instance</strong> — tiap orang dapat identitasnya sendiri: orang-1, orang-2.</li>' +
        '<li><strong>Segmentasi panoptik</strong> — gabungan keduanya: benda yang bisa dihitung dipisah per instance, ' +
        'sementara latar seperti langit dan jalan cukup diberi label kelas.</li>' +
        '</ul>',

        '<p>Arsitektur bakunya adalah <strong>U-Net</strong>: bagian menurun (encoder) memampatkan gambar ' +
        'jadi ringkasan bermakna, bagian menaik (decoder) mengembangkannya kembali ke ukuran asli, ' +
        'dan <em>skip connection</em> antar level yang setinggi menyalurkan detail halus yang sudah telanjur hilang ' +
        'saat pemampatan. Bentuknya di diagram memang menyerupai huruf U.</p>',

        {
          nama: 'ukuran-unet.py',
          kode:
'# Menelusuri ukuran peta fitur sepanjang U-Net kecil\n' +
'print("ENCODER (menurun - ukuran mengecil, kanal bertambah)")\n' +
'u, c = 256, 3\n' +
'jejak = []\n' +
'for kanal in [64, 128, 256, 512]:\n' +
'    print(f"  conv -> {u}x{u}x{kanal}")\n' +
'    jejak.append((u, kanal))\n' +
'    u, c = u // 2, kanal\n' +
'    print(f"  pool -> {u}x{u}x{c}")\n' +
'\n' +
'print(f"\\nDASAR: {u}x{u}x1024")\n' +
'\n' +
'print("\\nDECODER (menaik - ukuran membesar, kanal berkurang)")\n' +
'for ukuran, kanal in reversed(jejak):\n' +
'    u = ukuran\n' +
'    print(f"  upsample -> {u}x{u}x{kanal}")\n' +
'    print(f"      + skip connection dari encoder pada ukuran {u}x{u}")\n' +
'\n' +
'print("\\nKELUARAN: 256x256x(jumlah kelas) - satu label untuk tiap piksel")'
        },

        '<h3>Transfer learning: jangan mulai dari nol</h3>',
        '<p>Melatih ResNet-50 dari nol butuh jutaan gambar dan berhari-hari GPU. Tapi lapisan-lapisan awalnya ' +
        'cuma belajar tepi, tekstur, dan pola dasar — dan itu <strong>sama saja</strong> untuk kucing, mobil, ' +
        'maupun sel darah. Jadi ambil saja bobot yang sudah dilatih orang lain.</p>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Situasimu</th><th>Yang sebaiknya dilakukan</th></tr>' +
        '<tr><td>Data sedikit, mirip ImageNet</td><td>Bekukan seluruh backbone, ganti dan latih lapisan terakhir saja.</td></tr>' +
        '<tr><td>Data banyak, mirip ImageNet</td><td><em>Fine-tune</em> seluruh jaringan dengan laju belajar kecil.</td></tr>' +
        '<tr><td>Data sedikit, sangat berbeda (mis. citra satelit, rontgen)</td><td>Bekukan lapisan awal saja, latih ulang bagian tengah ke atas. Ini yang paling sulit.</td></tr>' +
        '<tr><td>Data sangat banyak, sangat berbeda</td><td>Boleh latih dari nol — tapi memakai bobot pralatih sebagai titik awal biasanya tetap lebih cepat konvergen.</td></tr>' +
        '</table></div>',

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Aturan praktis laju belajar saat fine-tuning</span>' +
        '<p>Pakai laju 10–100 kali lebih kecil daripada saat melatih dari nol. Bobot pralatih sudah bagus; ' +
        'laju besar justru akan merusaknya sebelum sempat menyesuaikan diri. Istilahnya ' +
        '<em>catastrophic forgetting</em>.</p></div>',

        '<h3>Augmentasi data</h3>',
        '<p>Cara termurah menambah data: bikin variasi buatan dari gambar yang sudah ada. Satu gambar bisa jadi ' +
        'puluhan contoh berbeda, dan modelmu jadi kebal terhadap variasi yang tidak penting.</p>',

        {
          nama: 'augmentasi.py',
          kode:
'import numpy as np\n' +
'\n' +
'g = np.arange(1, 17).reshape(4, 4)\n' +
'print("asli:\\n", g)\n' +
'print("\\ncermin mendatar:\\n", np.fliplr(g))\n' +
'print("\\nputar 90 derajat:\\n", np.rot90(g))\n' +
'\n' +
'rng = np.random.default_rng(0)\n' +
'derau = np.clip(g + rng.normal(0, 2, g.shape), 0, 255)\n' +
'print("\\ntambah derau gauss:\\n", np.round(derau, 1))\n' +
'\n' +
'terang = np.clip(g * 1.4, 0, 255)\n' +
'print("\\nditerangkan 1.4x:\\n", np.round(terang, 1))\n' +
'\n' +
'# Random crop lalu dikembalikan ke ukuran semula\n' +
'potong = g[1:4, 1:4]\n' +
'print("\\ndipotong acak 3x3:\\n", potong)'
        },

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Augmentasi bisa merusak kalau salah pilih</span>' +
        '<p>Mencerminkan gambar kucing secara mendatar: aman, kucing terbalik kiri-kanan tetap kucing. ' +
        'Mencerminkan gambar <strong>angka</strong>: berbahaya — "2" yang dicerminkan bukan angka apa pun, ' +
        'dan "6" bisa tampak seperti sesuatu yang lain. Mencerminkan rontgen dada secara mendatar: ' +
        'fatal, karena jantung jadi berpindah ke sisi yang salah. Selalu tanya dulu: ' +
        '<em>apakah transformasi ini masih menghasilkan gambar yang mungkin ada di dunia nyata?</em></p></div>',

        '<h3>Multimodal: saat gambar bertemu bahasa</h3>',
        '<p>Perkembangan paling ramai beberapa tahun terakhir. Idenya: petakan gambar dan teks ke ' +
        '<em>ruang vektor yang sama</em>, sehingga foto anjing dan tulisan "seekor anjing" mendarat ' +
        'berdekatan.</p>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Model</th><th>Yang dilakukannya</th></tr>' +
        '<tr><td>CLIP</td><td>Dilatih pada ratusan juta pasangan gambar–keterangan. Bisa mengklasifikasikan gambar ke kelas yang <strong>belum pernah dilihatnya</strong>, cukup dengan menuliskan nama kelasnya (<em>zero-shot</em>).</td></tr>' +
        '<tr><td>Image captioning</td><td>Gambar masuk, kalimat keluar. Encoder gambar + decoder bahasa.</td></tr>' +
        '<tr><td>VQA</td><td><em>Visual Question Answering</em> — "ada berapa kursi di foto ini?"</td></tr>' +
        '<tr><td>Diffusion (DALL·E, Stable Diffusion)</td><td>Arah sebaliknya: teks masuk, gambar keluar.</td></tr>' +
        '</table></div>',

        {
          nama: 'ide-clip.py',
          kode:
'import numpy as np\n' +
'\n' +
'def kemiripan_kosinus(a, b):\n' +
'    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))\n' +
'\n' +
'# Anggap encoder sudah memetakan semuanya ke ruang 4 dimensi yang sama\n' +
'vektor_gambar = np.array([0.8, 0.1, 0.5, 0.2])       # sebuah foto anjing\n' +
'\n' +
'kandidat = {\n' +
'    "foto seekor anjing":  np.array([0.75, 0.15, 0.55, 0.18]),\n' +
'    "foto seekor kucing":  np.array([0.70, 0.20, 0.45, 0.30]),\n' +
'    "foto sebuah mobil":   np.array([0.10, 0.85, 0.05, 0.60]),\n' +
'    "foto pemandangan":    np.array([0.20, 0.30, 0.10, 0.90]),\n' +
'}\n' +
'\n' +
'skor = {t: kemiripan_kosinus(vektor_gambar, v) for t, v in kandidat.items()}\n' +
'for teks, s in sorted(skor.items(), key=lambda x: -x[1]):\n' +
'    print(f"  {s:.4f}  {teks}")\n' +
'\n' +
'print("\\nInilah cara CLIP melakukan klasifikasi zero-shot: dia tidak pernah")\n' +
'print("dilatih untuk kelas ini secara khusus - dia cuma mengukur kedekatan.")'
        },

        '<hr>',
        '<h3>Ringkasan satu layar</h3>',
        '<ul>' +
        '<li>Gambar = array. Grayscale <code>(T,L)</code>, warna <code>(T,L,3)</code>. Grayscale berbobot: 0.299R + 0.587G + 0.114B.</li>' +
        '<li>Konvolusi = geser kernel, kalikan, jumlahkan. Ukuran keluaran = ⌊(n + 2p − k)/s⌋ + 1.</li>' +
        '<li>Padding <code>(k−1)//2</code> dengan stride 1 mempertahankan ukuran (padding <em>same</em>).</li>' +
        '<li>Sobel X mendeteksi tepi tegak, Sobel Y tepi mendatar. Kekuatan tepi = √(Gx²+Gy²).</li>' +
        '<li>Pooling memperkecil ukuran, memperluas receptive field, dan tidak punya parameter.</li>' +
        '<li>CNN hemat karena berbagi bobot dan terhubung lokal. ResNet menambahkan skip connection.</li>' +
        '<li>IoU = irisan / gabungan. Jangan lupa <code>max(0,·)</code> dan jangan hitung irisan dua kali.</li>' +
        '<li>NMS: urutkan skor, ambil juara, buang yang IoU-nya melebihi ambang, ulangi.</li>' +
        '<li>Transfer learning: bekukan lapisan awal, fine-tune dengan laju belajar kecil.</li>' +
        '</ul>'
      ]
    }
  ],

  /* ============================================================
     LATIHAN
     ============================================================ */
  latihan: [

    {
      id: 'olah-piksel',
      judul: 'Grayscale, negatif, dan ambang',
      tingkat: 'Pemanasan',
      soal:
        '<p>Tiga operasi paling dasar pada gambar. Semuanya menerima dan mengembalikan array NumPy.</p>' +
        '<ul>' +
        '<li><code>ke_abu(gbr)</code> — ubah gambar <code>(T, L, 3)</code> jadi <code>(T, L)</code> ' +
        'memakai bobot <strong>0.299·R + 0.587·G + 0.114·B</strong>.</li>' +
        '<li><code>negatif(gbr)</code> — balikkan kecerahan: <code>255 - piksel</code>. ' +
        'Hasilnya harus tetap berada di rentang 0–255.</li>' +
        '<li><code>ambang(gbr, batas=128)</code> — kembalikan array berisi <strong>0 dan 255</strong>. ' +
        'Piksel yang nilainya <em>lebih besar dari</em> <code>batas</code> jadi 255, sisanya 0.</li>' +
        '</ul>' +
        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Awas tipe uint8</span>' +
        '<p>Gambar sungguhan bertipe <code>uint8</code>, yang melingkar saat melewati 255 ' +
        '(<code>250 + 10</code> jadi <code>4</code>, bukan 260). Ubah dulu ke <code>float</code> ' +
        'sebelum berhitung. Fungsimu harus benar untuk masukan <code>uint8</code> maupun <code>float</code>.</p></div>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Untuk <code>ke_abu</code>, cara paling ringkas adalah perkalian titik pada dimensi terakhir:</p>' +
        '<pre><code>bobot = np.array([0.299, 0.587, 0.114])\nreturn gbr @ bobot</code></pre>' +
        '<p>Ini otomatis meruntuhkan dimensi kanal, jadi <code>(T,L,3) @ (3,)</code> menghasilkan <code>(T,L)</code>.</p>',
        '<p>Untuk <code>negatif</code>, ubah dulu tipenya: <code>255.0 - gbr.astype(float)</code>. ' +
        'Kalau tidak, <code>255 - uint8</code> masih aman, tapi kebiasaan ini akan menyelamatkanmu di soal lain.</p>',
        '<p>Untuk <code>ambang</code>, perbandingan menghasilkan array boolean. Kalikan saja dengan 255:</p>' +
        '<pre><code>return (gbr > batas).astype(float) * 255</code></pre>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def ke_abu(gbr):\n' +
'    """(T, L, 3) -> (T, L) dengan bobot 0.299 / 0.587 / 0.114."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def negatif(gbr):\n' +
'    """255 - piksel."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def ambang(gbr, batas=128):\n' +
'    """Lebih besar dari batas -> 255, selain itu 0."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'gbr = np.array([\n' +
'    [[255, 0, 0], [0, 255, 0], [0, 0, 255]],\n' +
'    [[255, 255, 255], [128, 128, 128], [0, 0, 0]],\n' +
'], dtype=np.uint8)\n' +
'\n' +
'abu = ke_abu(gbr)\n' +
'print("abu:\\n", np.round(abu, 2))\n' +
'print("\\nnegatif:\\n", np.round(negatif(abu), 2))\n' +
'print("\\nambang:\\n", ambang(abu))\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def ke_abu(gbr):\n' +
'    bobot = np.array([0.299, 0.587, 0.114])\n' +
'    return np.asarray(gbr, dtype=float) @ bobot\n' +
'\n' +
'\n' +
'def negatif(gbr):\n' +
'    return 255.0 - np.asarray(gbr, dtype=float)\n' +
'\n' +
'\n' +
'def ambang(gbr, batas=128):\n' +
'    return (np.asarray(gbr, dtype=float) > batas).astype(float) * 255\n',
      uji: [
        { nama: 'ke_abu menghasilkan bentuk yang benar',
          kode: 'import numpy as np\n' +
                'g = np.zeros((4, 5, 3), dtype=np.uint8)\n' +
                'h = np.asarray(ke_abu(g))\n' +
                'assert h.shape == (4, 5), f"seharusnya (4,5), dapatnya {h.shape} - dimensi kanal harus hilang"' },
        { nama: 'ke_abu memakai bobot yang benar',
          kode: 'import numpy as np\n' +
                'g = np.array([[[255,0,0],[0,255,0],[0,0,255]]], dtype=np.uint8)\n' +
                'h = np.asarray(ke_abu(g), dtype=float)\n' +
                'assert abs(float(h[0,0]) - 76.245) < 0.01, f"merah murni seharusnya 76.245 (=0.299*255), dapatnya {float(h[0,0]):.3f}"\n' +
                'assert abs(float(h[0,1]) - 149.685) < 0.01, f"hijau murni seharusnya 149.685, dapatnya {float(h[0,1]):.3f}"\n' +
                'assert abs(float(h[0,2]) - 29.07) < 0.01, f"biru murni seharusnya 29.07, dapatnya {float(h[0,2]):.3f}"' },
        { nama: 'putih tetap putih, hitam tetap hitam',
          kode: 'import numpy as np\n' +
                'g = np.array([[[255,255,255],[0,0,0]]], dtype=np.uint8)\n' +
                'h = np.asarray(ke_abu(g), dtype=float)\n' +
                'assert abs(float(h[0,0]) - 255) < 0.01, "putih harus tetap 255 - bobotnya berjumlah tepat 1"\n' +
                'assert abs(float(h[0,1])) < 0.01, "hitam harus tetap 0"' },
        { nama: 'negatif membalik kecerahan',
          kode: 'import numpy as np\n' +
                'g = np.array([[0., 128., 255.]])\n' +
                'h = np.asarray(negatif(g), dtype=float)\n' +
                'assert np.allclose(h, [[255., 127., 0.]]), f"seharusnya [255,127,0], dapatnya {h}"' },
        { nama: 'negatif aman untuk masukan uint8',
          kode: 'import numpy as np\n' +
                'g = np.array([[0, 10, 250]], dtype=np.uint8)\n' +
                'h = np.asarray(negatif(g), dtype=float)\n' +
                'assert np.allclose(h, [[255., 245., 5.]]), f"seharusnya [255,245,5], dapatnya {h} - ubah ke float dulu"\n' +
                'assert np.all(h >= 0) and np.all(h <= 255), "hasilnya harus tetap di rentang 0-255"' },
        { nama: 'ambang menghasilkan hanya 0 dan 255',
          kode: 'import numpy as np\n' +
                'g = np.array([[0., 100., 128., 129., 255.]])\n' +
                'h = np.asarray(ambang(g), dtype=float)\n' +
                'assert set(np.unique(h).tolist()) <= {0.0, 255.0}, f"hanya boleh berisi 0 dan 255, dapatnya {np.unique(h)}"\n' +
                'assert np.allclose(h, [[0., 0., 0., 255., 255.]]), f"seharusnya [0,0,0,255,255] - ambangnya LEBIH BESAR dari batas, jadi 128 tetap 0; dapatnya {h}"' },
        { nama: 'ambang menghormati argumen batas',
          kode: 'import numpy as np\n' +
                'g = np.array([[50., 150.]])\n' +
                'assert np.allclose(np.asarray(ambang(g, 100), dtype=float), [[0., 255.]]), "dengan batas 100"\n' +
                'assert np.allclose(np.asarray(ambang(g, 200), dtype=float), [[0., 0.]]), "dengan batas 200, dua-duanya harus 0"' }
      ]
    },

    {
      id: 'konvolusi-2d',
      judul: 'Konvolusi 2D dengan padding & stride',
      tingkat: 'Sedang',
      soal:
        '<p>Tulis <code>konvolusi(gambar, kernel, padding=0, stride=1)</code> untuk gambar grayscale ' +
        '<code>(T, L)</code> dan kernel persegi <code>(k, k)</code>.</p>' +
        '<h2>Langkahnya</h2>' +
        '<ol>' +
        '<li>Kalau <code>padding &gt; 0</code>, bungkus gambar dengan bingkai <strong>nol</strong> setebal itu ' +
        'di keempat sisi.</li>' +
        '<li>Geser kernel dengan lompatan sebesar <code>stride</code>.</li>' +
        '<li>Di tiap posisi: kalikan elemen per elemen, lalu jumlahkan.</li>' +
        '</ol>' +
        '<h2>Ukuran keluaran</h2>' +
        '<pre><code>tinggi_keluar = (T + 2*padding - k) // stride + 1\n' +
        'lebar_keluar  = (L + 2*padding - k) // stride + 1</code></pre>' +
        '<p>Gunakan <em>cross-correlation</em> — <strong>jangan</strong> membalik kernel. ' +
        'Itulah yang disebut "konvolusi" di deep learning.</p>' +
        '<h2>Contoh</h2>' +
        '<pre><code>gambar 4x4, kernel 3x3, padding 0, stride 1  -> keluaran 2x2\n' +
        'gambar 5x5, kernel 3x3, padding 1, stride 1  -> keluaran 5x5\n' +
        'gambar 6x6, kernel 2x2, padding 0, stride 2  -> keluaran 3x3</code></pre>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Untuk padding, <code>np.pad</code> sudah menyediakannya:</p>' +
        '<pre><code>if padding &gt; 0:\n    gambar = np.pad(gambar, padding, mode="constant", constant_values=0)</code></pre>',
        '<p>Hitung dulu ukuran keluarannya, buat array kosong seukuran itu, baru isi dengan dua perulangan.</p>' +
        '<pre><code>hasil = np.zeros((tinggi_keluar, lebar_keluar))\nfor i in range(tinggi_keluar):\n' +
        '    for j in range(lebar_keluar):\n        ...</code></pre>',
        '<p>Kunci penempatan jendelanya: baris awal jendela adalah <code>i * stride</code>, bukan <code>i</code>.</p>' +
        '<pre><code>ai, aj = i * stride, j * stride\njendela = gambar[ai:ai+k, aj:aj+k]\nhasil[i, j] = np.sum(jendela * kernel)</code></pre>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def konvolusi(gambar, kernel, padding=0, stride=1):\n' +
'    gambar = np.asarray(gambar, dtype=float)\n' +
'    kernel = np.asarray(kernel, dtype=float)\n' +
'\n' +
'    # TODO 1: pasang padding kalau perlu\n' +
'    # TODO 2: hitung ukuran keluaran\n' +
'    # TODO 3: geser jendela, kalikan, jumlahkan\n' +
'\n' +
'    pass\n' +
'\n' +
'\n' +
'gambar = np.array([[1., 2., 3., 4.],\n' +
'                   [5., 6., 7., 8.],\n' +
'                   [9., 10., 11., 12.],\n' +
'                   [13., 14., 15., 16.]])\n' +
'\n' +
'identitas = np.array([[0., 0., 0.],\n' +
'                      [0., 1., 0.],\n' +
'                      [0., 0., 0.]])\n' +
'\n' +
'print("kernel identitas, padding 1 -> harus sama persis dengan aslinya:")\n' +
'print(konvolusi(gambar, identitas, padding=1))\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def konvolusi(gambar, kernel, padding=0, stride=1):\n' +
'    gambar = np.asarray(gambar, dtype=float)\n' +
'    kernel = np.asarray(kernel, dtype=float)\n' +
'\n' +
'    if padding > 0:\n' +
'        gambar = np.pad(gambar, padding, mode="constant", constant_values=0)\n' +
'\n' +
'    k = kernel.shape[0]\n' +
'    tinggi = (gambar.shape[0] - k) // stride + 1\n' +
'    lebar  = (gambar.shape[1] - k) // stride + 1\n' +
'\n' +
'    hasil = np.zeros((tinggi, lebar))\n' +
'    for i in range(tinggi):\n' +
'        for j in range(lebar):\n' +
'            ai, aj = i * stride, j * stride\n' +
'            hasil[i, j] = np.sum(gambar[ai:ai+k, aj:aj+k] * kernel)\n' +
'    return hasil\n',
      uji: [
        { nama: 'ukuran keluaran benar tanpa padding',
          kode: 'import numpy as np\n' +
                'g = np.zeros((4,4)); k = np.zeros((3,3))\n' +
                'h = np.asarray(konvolusi(g, k))\n' +
                'assert h.shape == (2,2), f"4x4 dengan kernel 3x3 seharusnya 2x2, dapatnya {h.shape}"' },
        { nama: 'kernel identitas mengembalikan gambar apa adanya',
          kode: 'import numpy as np\n' +
                'g = np.arange(1., 17.).reshape(4,4)\n' +
                'ident = np.array([[0.,0.,0.],[0.,1.,0.],[0.,0.,0.]])\n' +
                'h = np.asarray(konvolusi(g, ident, padding=1))\n' +
                'assert h.shape == (4,4), f"padding 1 dengan kernel 3x3 harus mempertahankan ukuran, dapatnya {h.shape}"\n' +
                'assert np.allclose(h, g), f"kernel identitas tidak boleh mengubah apa pun; dapatnya\\n{h}"' },
        { nama: 'hitungan konvolusinya benar',
          kode: 'import numpy as np\n' +
                'g = np.array([[1.,2.,3.],[4.,5.,6.],[7.,8.,9.]])\n' +
                'k = np.array([[1.,0.],[0.,-1.]])\n' +
                'h = np.asarray(konvolusi(g, k))\n' +
                'assert h.shape == (2,2), f"seharusnya 2x2, dapatnya {h.shape}"\n' +
                'assert np.allclose(h, [[-4.,-4.],[-4.,-4.]]), f"pojok kiri atas = 1*1 + 2*0 + 4*0 + 5*(-1) = -4; dapatnya\\n{h}"' },
        { nama: 'padding nol dipasang di keempat sisi',
          kode: 'import numpy as np\n' +
                'g = np.array([[5.]])\n' +
                'k = np.ones((3,3))\n' +
                'h = np.asarray(konvolusi(g, k, padding=1))\n' +
                'assert h.shape == (1,1), f"1x1 + padding 1 = 3x3, kernel 3x3 -> keluaran 1x1; dapatnya {h.shape}"\n' +
                'assert abs(float(h[0,0]) - 5.0) < 1e-9, "hanya piksel tengah yang bukan nol, jadi jumlahnya 5"' },
        { nama: 'stride benar-benar melompat',
          kode: 'import numpy as np\n' +
                'g = np.arange(36.).reshape(6,6)\n' +
                'k = np.array([[1.,0.],[0.,0.]])\n' +
                'h = np.asarray(konvolusi(g, k, stride=2))\n' +
                'assert h.shape == (3,3), f"6x6, kernel 2x2, stride 2 -> 3x3; dapatnya {h.shape}"\n' +
                'assert np.allclose(h, [[0.,2.,4.],[12.,14.,16.],[24.,26.,28.]]), f"kernel ini mengambil piksel kiri-atas tiap jendela; dapatnya\\n{h}"' },
        { nama: 'Sobel X menyala pada tepi tegak',
          kode: 'import numpy as np\n' +
                'g = np.zeros((5,5)); g[:, 3:] = 100.\n' +
                'sx = np.array([[-1.,0.,1.],[-2.,0.,2.],[-1.,0.,1.]])\n' +
                'h = np.asarray(konvolusi(g, sx))\n' +
                'assert h.shape == (3,3), "keluaran seharusnya 3x3"\n' +
                'assert np.all(np.abs(h[:, 1]) > 100), f"kolom di perbatasan harus menyala kuat; dapatnya\\n{h}"\n' +
                'assert np.allclose(h[:, 0], 0), "kolom yang jauh dari tepi harus nol"' },
        { nama: 'padding dan stride dipakai bersamaan',
          kode: 'import numpy as np\n' +
                'g = np.ones((5,5)); k = np.ones((3,3))\n' +
                'h = np.asarray(konvolusi(g, k, padding=1, stride=2))\n' +
                'assert h.shape == (3,3), f"(5+2-3)//2+1 = 3, jadi seharusnya 3x3; dapatnya {h.shape}"\n' +
                'assert abs(float(h[1,1]) - 9.0) < 1e-9, "di tengah gambar, jendela 3x3 berisi sembilan angka 1"\n' +
                'assert abs(float(h[0,0]) - 4.0) < 1e-9, "di pojok, lima selnya adalah padding nol, jadi jumlahnya 4"' }
      ]
    },

    {
      id: 'deteksi-tepi',
      judul: 'Detektor tepi Sobel',
      tingkat: 'Sedang',
      soal:
        '<p>Bangun detektor tepi lengkap di atas konvolusi. Kernel Sobel sudah disediakan di kode awal.</p>' +
        '<ul>' +
        '<li><code>konvolusi(gambar, kernel)</code> — versi <em>valid</em> saja (tanpa padding, stride 1).</li>' +
        '<li><code>kekuatan_tepi(gambar)</code> — kembalikan <code>√(Gx² + Gy²)</code>, ' +
        'dengan Gx dan Gy adalah hasil konvolusi dengan Sobel X dan Sobel Y.</li>' +
        '<li><code>arah_tepi(gambar)</code> — kembalikan sudut dalam <strong>derajat</strong>, ' +
        'dihitung dengan <code>arctan2(Gy, Gx)</code>.</li>' +
        '</ul>' +
        '<h2>Kernelnya</h2>' +
        '<pre><code>Sobel X = [[-1, 0, 1],      Sobel Y = [[-1, -2, -1],\n' +
        '           [-2, 0, 2],                 [ 0,  0,  0],\n' +
        '           [-1, 0, 1]]                 [ 1,  2,  1]]</code></pre>' +
        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Pakai arctan2, bukan arctan</span>' +
        '<p><code>np.arctan2(gy, gx)</code> memperhatikan tanda kedua argumennya sehingga bisa membedakan ' +
        'keempat kuadran, dan tidak meledak saat <code>gx</code> nol. ' +
        '<code>np.degrees</code> mengubah radian jadi derajat.</p></div>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Konvolusi valid: ukuran keluarannya <code>(T-k+1, L-k+1)</code>. ' +
        'Kalau lupa rumusnya, ingat saja: kernel 3×3 memotong satu piksel di tiap sisi.</p>',
        '<p><code>kekuatan_tepi</code> tinggal memanggil <code>konvolusi</code> dua kali:</p>' +
        '<pre><code>gx = konvolusi(gambar, SOBEL_X)\ngy = konvolusi(gambar, SOBEL_Y)\nreturn np.sqrt(gx**2 + gy**2)</code></pre>',
        '<p>Urutan argumen <code>arctan2</code> gampang tertukar: <strong>gy dulu, baru gx</strong> — ' +
        'sama seperti "sisi depan per sisi samping" pada tangen.</p>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'SOBEL_X = np.array([[-1., 0., 1.],\n' +
'                    [-2., 0., 2.],\n' +
'                    [-1., 0., 1.]])\n' +
'\n' +
'SOBEL_Y = np.array([[-1., -2., -1.],\n' +
'                    [ 0.,  0.,  0.],\n' +
'                    [ 1.,  2.,  1.]])\n' +
'\n' +
'\n' +
'def konvolusi(gambar, kernel):\n' +
'    """Konvolusi valid: tanpa padding, stride 1."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def kekuatan_tepi(gambar):\n' +
'    """sqrt(Gx^2 + Gy^2)."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def arah_tepi(gambar):\n' +
'    """Sudut tepi dalam derajat."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'# Kotak terang di tengah latar gelap\n' +
'g = np.zeros((9, 9))\n' +
'g[3:6, 3:6] = 100.\n' +
'\n' +
'k = kekuatan_tepi(g)\n' +
'print("peta kekuatan tepi:")\n' +
'for baris in k:\n' +
'    print("".join("##" if v > 50 else ". " for v in baris))\n',
      kunci:
'import numpy as np\n' +
'\n' +
'SOBEL_X = np.array([[-1., 0., 1.],\n' +
'                    [-2., 0., 2.],\n' +
'                    [-1., 0., 1.]])\n' +
'\n' +
'SOBEL_Y = np.array([[-1., -2., -1.],\n' +
'                    [ 0.,  0.,  0.],\n' +
'                    [ 1.,  2.,  1.]])\n' +
'\n' +
'\n' +
'def konvolusi(gambar, kernel):\n' +
'    gambar = np.asarray(gambar, dtype=float)\n' +
'    kernel = np.asarray(kernel, dtype=float)\n' +
'    tk, lk = kernel.shape\n' +
'    t = gambar.shape[0] - tk + 1\n' +
'    l = gambar.shape[1] - lk + 1\n' +
'    hasil = np.zeros((t, l))\n' +
'    for i in range(t):\n' +
'        for j in range(l):\n' +
'            hasil[i, j] = np.sum(gambar[i:i+tk, j:j+lk] * kernel)\n' +
'    return hasil\n' +
'\n' +
'\n' +
'def kekuatan_tepi(gambar):\n' +
'    gx = konvolusi(gambar, SOBEL_X)\n' +
'    gy = konvolusi(gambar, SOBEL_Y)\n' +
'    return np.sqrt(gx ** 2 + gy ** 2)\n' +
'\n' +
'\n' +
'def arah_tepi(gambar):\n' +
'    gx = konvolusi(gambar, SOBEL_X)\n' +
'    gy = konvolusi(gambar, SOBEL_Y)\n' +
'    return np.degrees(np.arctan2(gy, gx))\n',
      uji: [
        { nama: 'konvolusi valid mengecilkan ukuran dengan benar',
          kode: 'import numpy as np\n' +
                'h = np.asarray(konvolusi(np.zeros((7,9)), np.zeros((3,3))))\n' +
                'assert h.shape == (5,7), f"7x9 dengan kernel 3x3 seharusnya 5x7, dapatnya {h.shape}"' },
        { nama: 'gambar rata tidak punya tepi',
          kode: 'import numpy as np\n' +
                'g = np.full((6,6), 128.)\n' +
                'k = np.asarray(kekuatan_tepi(g))\n' +
                'assert np.allclose(k, 0, atol=1e-9), f"gambar seragam seharusnya nol di mana-mana; dapatnya maks {k.max()}"' },
        { nama: 'tepi tegak terdeteksi',
          kode: 'import numpy as np\n' +
                'g = np.zeros((5,5)); g[:, 3:] = 100.\n' +
                'k = np.asarray(kekuatan_tepi(g))\n' +
                'assert k.shape == (3,3), f"seharusnya 3x3, dapatnya {k.shape}"\n' +
                'assert np.all(k[:, 1] > 300), f"kolom di perbatasan harus menyala kuat (400); dapatnya\\n{np.round(k,1)}"\n' +
                'assert np.allclose(k[:, 0], 0), "kolom yang jauh dari tepi harus nol"' },
        { nama: 'tepi mendatar terdeteksi',
          kode: 'import numpy as np\n' +
                'g = np.zeros((5,5)); g[3:, :] = 100.\n' +
                'k = np.asarray(kekuatan_tepi(g))\n' +
                'assert np.all(k[1, :] > 300), f"baris di perbatasan harus menyala kuat; dapatnya\\n{np.round(k,1)}"\n' +
                'assert np.allclose(k[0, :], 0), "baris yang jauh dari tepi harus nol"' },
        { nama: 'kekuatan tepi selalu tak negatif',
          kode: 'import numpy as np\n' +
                'rng = np.random.default_rng(0)\n' +
                'g = rng.random((8,8)) * 255\n' +
                'k = np.asarray(kekuatan_tepi(g))\n' +
                'assert np.all(k >= 0), "hasil akar kuadrat tidak mungkin negatif - kamu mungkin lupa mengkuadratkan"' },
        { nama: 'arah tepi dihitung dalam derajat',
          kode: 'import numpy as np\n' +
                'g = np.zeros((5,5)); g[:, 3:] = 100.\n' +
                'a = np.asarray(arah_tepi(g))\n' +
                'assert a.shape == (3,3), f"seharusnya 3x3, dapatnya {a.shape}"\n' +
                'assert np.all(np.abs(a) <= 180.0001), f"nilainya di luar rentang derajat (-180..180) - sepertinya masih radian; dapatnya\\n{np.round(a,2)}"\n' +
                'assert abs(float(a[1,1])) < 1e-6, f"tepi tegak murni: gy=0, gx>0, jadi sudutnya 0 derajat; dapatnya {float(a[1,1])}"' },
        { nama: 'arah tepi mendatar bernilai 90 derajat',
          kode: 'import numpy as np\n' +
                'g = np.zeros((5,5)); g[3:, :] = 100.\n' +
                'a = np.asarray(arah_tepi(g))\n' +
                'assert abs(float(a[1,1]) - 90.0) < 1e-6, f"gx=0 dan gy>0 seharusnya 90 derajat; dapatnya {float(a[1,1])} - cek urutan arctan2(gy, gx)"' }
      ]
    },

    {
      id: 'max-pooling',
      judul: 'Max pooling & average pooling',
      tingkat: 'Sedang',
      soal:
        '<p>Tulis dua fungsi pooling untuk peta fitur 2D:</p>' +
        '<ul>' +
        '<li><code>max_pool(peta, ukuran=2, stride=2)</code> — ambil nilai <strong>terbesar</strong> tiap jendela.</li>' +
        '<li><code>avg_pool(peta, ukuran=2, stride=2)</code> — ambil <strong>rata-rata</strong> tiap jendela.</li>' +
        '</ul>' +
        '<p>Ukuran keluarannya:</p>' +
        '<pre><code>(T - ukuran) // stride + 1  x  (L - ukuran) // stride + 1</code></pre>' +
        '<p>Jendela yang tidak muat penuh di pinggir kanan atau bawah <strong>dibuang saja</strong> — ' +
        'itulah arti pembagian bulat pada rumus di atas.</p>' +
        '<h2>Bonus</h2>' +
        '<p>Tulis juga <code>global_avg_pool(peta)</code> yang mengembalikan satu bilangan: ' +
        'rata-rata seluruh peta. Ini yang dipakai arsitektur modern untuk menggantikan lapisan dense raksasa.</p>' +
        '<h2>Contoh</h2>' +
        '<pre><code>peta = [[1, 3, 2, 4],\n' +
        '        [5, 6, 8, 7],\n' +
        '        [9, 2, 1, 3],\n' +
        '        [4, 5, 6, 8]]\n\n' +
        'max_pool(peta)  -> [[6, 8],\n' +
        '                    [9, 8]]</code></pre>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Bentuknya nyaris identik dengan konvolusi. Bedanya cuma: alih-alih ' +
        '<code>np.sum(jendela * kernel)</code>, kamu memakai <code>jendela.max()</code> ' +
        'atau <code>jendela.mean()</code>.</p>',
        '<p>Awal jendela ditentukan oleh stride, bukan indeks perulangan:</p>' +
        '<pre><code>ai, aj = i * stride, j * stride\njendela = peta[ai:ai+ukuran, aj:aj+ukuran]</code></pre>',
        '<p>Kedua fungsi cuma beda satu baris. Kalau mau rapi, tulis satu fungsi pembantu ' +
        'yang menerima fungsi peringkas sebagai argumen — tapi menyalin-tempel juga sah untuk soal ini.</p>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def max_pool(peta, ukuran=2, stride=2):\n' +
'    peta = np.asarray(peta, dtype=float)\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def avg_pool(peta, ukuran=2, stride=2):\n' +
'    peta = np.asarray(peta, dtype=float)\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def global_avg_pool(peta):\n' +
'    # TODO: satu bilangan saja\n' +
'    pass\n' +
'\n' +
'\n' +
'peta = np.array([[1., 3., 2., 4.],\n' +
'                 [5., 6., 8., 7.],\n' +
'                 [9., 2., 1., 3.],\n' +
'                 [4., 5., 6., 8.]])\n' +
'\n' +
'print("asli:\\n", peta.astype(int))\n' +
'print("\\nmax pool 2x2:\\n", np.asarray(max_pool(peta)).astype(int))\n' +
'print("\\navg pool 2x2:\\n", np.round(np.asarray(avg_pool(peta)), 2))\n' +
'print("\\nglobal avg:", round(float(global_avg_pool(peta)), 4))\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def _pool(peta, ukuran, stride, peringkas):\n' +
'    peta = np.asarray(peta, dtype=float)\n' +
'    t = (peta.shape[0] - ukuran) // stride + 1\n' +
'    l = (peta.shape[1] - ukuran) // stride + 1\n' +
'    hasil = np.zeros((t, l))\n' +
'    for i in range(t):\n' +
'        for j in range(l):\n' +
'            ai, aj = i * stride, j * stride\n' +
'            hasil[i, j] = peringkas(peta[ai:ai+ukuran, aj:aj+ukuran])\n' +
'    return hasil\n' +
'\n' +
'\n' +
'def max_pool(peta, ukuran=2, stride=2):\n' +
'    return _pool(peta, ukuran, stride, np.max)\n' +
'\n' +
'\n' +
'def avg_pool(peta, ukuran=2, stride=2):\n' +
'    return _pool(peta, ukuran, stride, np.mean)\n' +
'\n' +
'\n' +
'def global_avg_pool(peta):\n' +
'    return float(np.asarray(peta, dtype=float).mean())\n',
      uji: [
        { nama: 'max pooling pada contoh soal',
          kode: 'import numpy as np\n' +
                'p = np.array([[1.,3.,2.,4.],[5.,6.,8.,7.],[9.,2.,1.,3.],[4.,5.,6.,8.]])\n' +
                'h = np.asarray(max_pool(p))\n' +
                'assert h.shape == (2,2), f"4x4 dengan pool 2x2 stride 2 seharusnya 2x2, dapatnya {h.shape}"\n' +
                'assert np.allclose(h, [[6.,8.],[9.,8.]]), f"seharusnya [[6,8],[9,8]], dapatnya\\n{h}"' },
        { nama: 'average pooling pada contoh soal',
          kode: 'import numpy as np\n' +
                'p = np.array([[1.,3.,2.,4.],[5.,6.,8.,7.],[9.,2.,1.,3.],[4.,5.,6.,8.]])\n' +
                'h = np.asarray(avg_pool(p))\n' +
                'assert np.allclose(h, [[3.75,5.25],[5.,4.5]]), f"seharusnya [[3.75,5.25],[5,4.5]], dapatnya\\n{h}"' },
        { nama: 'jendela yang tumpang tindih (stride 1)',
          kode: 'import numpy as np\n' +
                'p = np.array([[1.,2.,3.],[4.,5.,6.],[7.,8.,9.]])\n' +
                'h = np.asarray(max_pool(p, ukuran=2, stride=1))\n' +
                'assert h.shape == (2,2), f"3x3 dengan pool 2x2 stride 1 seharusnya 2x2, dapatnya {h.shape}"\n' +
                'assert np.allclose(h, [[5.,6.],[8.,9.]]), f"seharusnya [[5,6],[8,9]], dapatnya\\n{h}"' },
        { nama: 'jendela yang tidak muat penuh dibuang',
          kode: 'import numpy as np\n' +
                'p = np.arange(25.).reshape(5,5)\n' +
                'h = np.asarray(max_pool(p, ukuran=2, stride=2))\n' +
                'assert h.shape == (2,2), f"5x5 dengan pool 2 stride 2 seharusnya 2x2 (baris/kolom terakhir dibuang), dapatnya {h.shape}"' },
        { nama: 'pooling ukuran 3',
          kode: 'import numpy as np\n' +
                'p = np.arange(36.).reshape(6,6)\n' +
                'h = np.asarray(max_pool(p, ukuran=3, stride=3))\n' +
                'assert h.shape == (2,2), f"seharusnya 2x2, dapatnya {h.shape}"\n' +
                'assert np.allclose(h, [[14.,17.],[32.,35.]]), f"seharusnya [[14,17],[32,35]], dapatnya\\n{h}"' },
        { nama: 'pooling mempertahankan fitur yang menonjol',
          kode: 'import numpy as np\n' +
                'p = np.zeros((4,4)); p[2,3] = 99.\n' +
                'h = np.asarray(max_pool(p))\n' +
                'assert float(h.max()) == 99.0, "nilai puncak harus lolos - itulah gunanya max pooling"\n' +
                'a = np.asarray(avg_pool(p))\n' +
                'assert abs(float(a.max()) - 24.75) < 1e-9, "average pooling justru mengencerkannya jadi 99/4"' },
        { nama: 'global average pooling',
          kode: 'import numpy as np\n' +
                'p = np.array([[1.,2.],[3.,4.]])\n' +
                'v = float(global_avg_pool(p))\n' +
                'assert abs(v - 2.5) < 1e-9, f"seharusnya 2.5, dapatnya {v}"\n' +
                'assert abs(float(global_avg_pool(np.ones((10,10)))) - 1.0) < 1e-9, "peta berisi 1 semua -> rata-ratanya 1"' }
      ]
    },

    {
      id: 'iou-kotak',
      judul: 'IoU dua bounding box',
      tingkat: 'Sedang',
      soal:
        '<p>Tulis <code>iou(a, b)</code> untuk dua kotak yang ditulis <code>(x1, y1, x2, y2)</code> — ' +
        'pojok kiri-atas dan kanan-bawah.</p>' +
        '<div class="rumus">IoU = luas irisan / luas gabungan</div>' +
        '<h2>Langkahnya</h2>' +
        '<pre><code>x1 = max(a.x1, b.x1)      # pojok kiri-atas irisan\n' +
        'y1 = max(a.y1, b.y1)\n' +
        'x2 = min(a.x2, b.x2)      # pojok kanan-bawah irisan\n' +
        'y2 = min(a.y2, b.y2)\n\n' +
        'irisan = max(0, x2-x1) * max(0, y2-y1)\n' +
        'gabungan = luas_a + luas_b - irisan\n\n' +
        'IoU = irisan / gabungan</code></pre>' +
        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Dua jebakan yang menjatuhkan banyak orang</span>' +
        '<p><strong>1.</strong> Tanpa <code>max(0, ·)</code>, kotak yang berjauhan menghasilkan lebar dan tinggi ' +
        'irisan yang <em>dua-duanya negatif</em> — dan hasil kalinya jadi positif. IoU-mu besar padahal ' +
        'kotaknya tidak bersinggungan sama sekali.<br>' +
        '<strong>2.</strong> Luas gabungan bukan <code>luas_a + luas_b</code>. Bagian irisannya ' +
        'terhitung dua kali, jadi harus dikurangi sekali.</p></div>' +
        '<p>Kembalikan <code>0.0</code> kalau luas gabungannya nol (kotak berukuran nol).</p>',
      petunjuk: [
        '<p>Luas sebuah kotak: <code>(x2 - x1) * (y2 - y1)</code>.</p>',
        '<p>Uji sendiri dengan kasus yang bisa kamu hitung tangan: dua kotak 10×10 yang saling menutupi ' +
        'setengah jalan diagonal punya irisan 5×5 = 25, gabungan 100+100−25 = 175, jadi IoU = 25/175 ≈ 0.1429.</p>',
        '<p>Kalau ujimu gagal di kasus "bersentuhan di sudut", hasilnya harus tepat <code>0.0</code> — ' +
        'irisannya <code>0 × 0</code>, luasnya nol.</p>'
      ],
      awal:
'def luas(kotak):\n' +
'    """Luas sebuah kotak (x1, y1, x2, y2)."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def iou(a, b):\n' +
'    """Intersection over Union dua kotak."""\n' +
'    # TODO 1: cari kotak irisannya\n' +
'    # TODO 2: hitung luas irisan (jangan lupa max(0, ...))\n' +
'    # TODO 3: hitung luas gabungan\n' +
'    # TODO 4: bagi\n' +
'    pass\n' +
'\n' +
'\n' +
'kasus = [\n' +
'    ((0,0,10,10), (0,0,10,10),   "persis sama"),\n' +
'    ((0,0,10,10), (5,5,15,15),   "tumpang tindih separuh"),\n' +
'    ((0,0,10,10), (20,20,30,30), "berjauhan"),\n' +
'    ((0,0,10,10), (0,0,5,5),     "yang satu di dalam yang lain"),\n' +
']\n' +
'for a, b, ket in kasus:\n' +
'    print(f"{ket:<30} IoU = {iou(a, b):.4f}")\n',
      kunci:
'def luas(kotak):\n' +
'    return (kotak[2] - kotak[0]) * (kotak[3] - kotak[1])\n' +
'\n' +
'\n' +
'def iou(a, b):\n' +
'    x1 = max(a[0], b[0])\n' +
'    y1 = max(a[1], b[1])\n' +
'    x2 = min(a[2], b[2])\n' +
'    y2 = min(a[3], b[3])\n' +
'\n' +
'    irisan = max(0, x2 - x1) * max(0, y2 - y1)\n' +
'    gabungan = luas(a) + luas(b) - irisan\n' +
'\n' +
'    return irisan / gabungan if gabungan > 0 else 0.0\n',
      uji: [
        { nama: 'luas kotak benar',
          kode: 'assert abs(luas((0,0,10,10)) - 100) < 1e-9, "kotak 10x10 luasnya 100"\n' +
                'assert abs(luas((5,5,8,9)) - 12) < 1e-9, "kotak (5,5)-(8,9) berukuran 3x4 = 12"' },
        { nama: 'kotak identik memberi IoU = 1',
          kode: 'assert abs(iou((0,0,10,10), (0,0,10,10)) - 1.0) < 1e-9, "kotak yang sama persis harus 1.0"' },
        { nama: 'tumpang tindih separuh diagonal',
          kode: 'v = iou((0,0,10,10), (5,5,15,15))\n' +
                'assert abs(v - 25/175) < 1e-9, f"irisan 25, gabungan 175 -> IoU 0.142857; dapatnya {v}"' },
        { nama: 'kotak berjauhan memberi IoU = 0',
          kode: 'v = iou((0,0,10,10), (20,20,30,30))\n' +
                'assert abs(v) < 1e-12, f"tidak bersinggungan sama sekali -> harus 0.0, dapatnya {v} - kamu mungkin lupa max(0, ...)"' },
        { nama: 'berjauhan hanya pada satu sumbu',
          kode: 'v = iou((0,0,10,10), (0,50,10,60))\n' +
                'assert abs(v) < 1e-12, f"tumpang tindih di sumbu x tapi tidak di sumbu y -> tetap 0.0, dapatnya {v}"' },
        { nama: 'satu kotak berada di dalam kotak lain',
          kode: 'v = iou((0,0,10,10), (0,0,5,5))\n' +
                'assert abs(v - 25/100) < 1e-9, f"irisan 25, gabungan 100 -> 0.25; dapatnya {v} - kalau kamu dapat 0.2, gabungannya belum dikurangi irisan"' },
        { nama: 'bersentuhan tepat di titik sudut',
          kode: 'v = iou((0,0,10,10), (10,10,20,20))\n' +
                'assert abs(v) < 1e-12, f"cuma bersentuhan di satu titik -> luas irisan 0, dapatnya {v}"' },
        { nama: 'urutan argumen tidak mengubah hasil',
          kode: 'a, b = (2,3,8,9), (4,1,12,7)\n' +
                'assert abs(iou(a,b) - iou(b,a)) < 1e-12, "IoU harus simetris"' },
        { nama: 'kotak berukuran nol tidak menyebabkan error',
          kode: 'v = iou((5,5,5,5), (5,5,5,5))\n' +
                'assert v == 0.0, "gabungannya nol -> kembalikan 0.0, jangan membagi nol"' }
      ]
    },

    {
      id: 'nms-deteksi',
      judul: 'Non-Maximum Suppression',
      tingkat: 'Menantang',
      soal:
        '<p>Detektor objek selalu memuntahkan banyak kotak untuk satu objek yang sama. ' +
        'NMS membersihkannya. Tulis <code>nms(kotak, skor, ambang=0.5)</code> yang mengembalikan ' +
        '<strong>list indeks</strong> kotak yang bertahan, terurut dari skor tertinggi.</p>' +
        '<h2>Algoritmanya</h2>' +
        '<ol>' +
        '<li>Urutkan indeks berdasarkan skor, dari besar ke kecil.</li>' +
        '<li>Ambil indeks paling depan, masukkan ke daftar pemenang.</li>' +
        '<li>Dari sisa indeks, buang semua yang IoU-nya dengan pemenang <strong>lebih besar dari</strong> ambang.</li>' +
        '<li>Ulangi sampai tidak ada sisa.</li>' +
        '</ol>' +
        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Perhatikan tanda pembandingnya</span>' +
        '<p>Yang dibuang adalah yang <code>IoU &gt; ambang</code>. Jadi kotak yang IoU-nya <em>tepat sama</em> ' +
        'dengan ambang tetap <strong>bertahan</strong>. Ini diperiksa oleh salah satu uji.</p></div>' +
        '<p>Aturan tambahan: kalau ada dua kotak dengan skor <em>sama persis</em>, ' +
        'yang indeksnya lebih kecil didahulukan.</p>' +
        '<h2>Contoh</h2>' +
        '<pre><code>kotak = [(10,10,50,50), (12,12,52,52), (100,100,140,140)]\n' +
        'skor  = [0.90,          0.85,           0.80]\n\n' +
        'nms(kotak, skor, 0.5)  -> [0, 2]\n' +
        '# kotak 1 dibuang karena terlalu mirip kotak 0</code></pre>',
      petunjuk: [
        '<p>Untuk mengurutkan indeks berdasarkan skor menurun, sekaligus memenuhi aturan seri:</p>' +
        '<pre><code>urut = sorted(range(len(kotak)), key=lambda i: (-skor[i], i))</code></pre>' +
        '<p>Tanda minus membalik urutan skor, sementara <code>i</code> di posisi kedua menjaga ' +
        'indeks kecil menang saat seri.</p>',
        '<p>Kerangka utamanya:</p>' +
        '<pre><code>simpan = []\nwhile urut:\n    juara = urut.pop(0)\n    simpan.append(juara)\n' +
        '    urut = [i for i in urut if iou(kotak[juara], kotak[i]) &lt;= ambang]\nreturn simpan</code></pre>' +
        '<p>Perhatikan: penyaringan di baris terakhir <em>menyusun ulang</em> daftar sisa, ' +
        'jadi urutannya tetap terjaga.</p>',
        '<p>Fungsi <code>iou</code> sudah disediakan di kode awal — kamu tidak perlu menulisnya lagi. ' +
        'Kalau hasilmu meloloskan terlalu banyak kotak, cek arah pembandingnya: yang <em>disimpan</em> adalah ' +
        'yang IoU-nya <code>&lt;=</code> ambang.</p>'
      ],
      awal:
'def iou(a, b):\n' +
'    x1, y1 = max(a[0], b[0]), max(a[1], b[1])\n' +
'    x2, y2 = min(a[2], b[2]), min(a[3], b[3])\n' +
'    irisan = max(0, x2 - x1) * max(0, y2 - y1)\n' +
'    luas_a = (a[2] - a[0]) * (a[3] - a[1])\n' +
'    luas_b = (b[2] - b[0]) * (b[3] - b[1])\n' +
'    gabungan = luas_a + luas_b - irisan\n' +
'    return irisan / gabungan if gabungan > 0 else 0.0\n' +
'\n' +
'\n' +
'def nms(kotak, skor, ambang=0.5):\n' +
'    """Kembalikan list indeks kotak yang bertahan, terurut dari skor tertinggi."""\n' +
'    # TODO 1: urutkan indeks berdasarkan skor menurun\n' +
'    # TODO 2: ambil juara, buang yang terlalu mirip, ulangi\n' +
'    pass\n' +
'\n' +
'\n' +
'kotak = [(10,10,50,50), (12,12,52,52), (11,9,49,51), (100,100,140,140), (102,98,138,142)]\n' +
'skor  = [0.90, 0.85, 0.95, 0.80, 0.70]\n' +
'\n' +
'sisa = nms(kotak, skor, 0.5)\n' +
'print("sebelum:", len(kotak), "kotak")\n' +
'print("sesudah:", sisa)\n',
      kunci:
'def iou(a, b):\n' +
'    x1, y1 = max(a[0], b[0]), max(a[1], b[1])\n' +
'    x2, y2 = min(a[2], b[2]), min(a[3], b[3])\n' +
'    irisan = max(0, x2 - x1) * max(0, y2 - y1)\n' +
'    luas_a = (a[2] - a[0]) * (a[3] - a[1])\n' +
'    luas_b = (b[2] - b[0]) * (b[3] - b[1])\n' +
'    gabungan = luas_a + luas_b - irisan\n' +
'    return irisan / gabungan if gabungan > 0 else 0.0\n' +
'\n' +
'\n' +
'def nms(kotak, skor, ambang=0.5):\n' +
'    urut = sorted(range(len(kotak)), key=lambda i: (-skor[i], i))\n' +
'    simpan = []\n' +
'\n' +
'    while urut:\n' +
'        juara = urut.pop(0)\n' +
'        simpan.append(juara)\n' +
'        urut = [i for i in urut if iou(kotak[juara], kotak[i]) <= ambang]\n' +
'\n' +
'    return simpan\n',
      uji: [
        { nama: 'kotak tumpang tindih dibuang',
          kode: 'kotak = [(10,10,50,50), (12,12,52,52), (100,100,140,140)]\n' +
                'skor = [0.90, 0.85, 0.80]\n' +
                'h = list(nms(kotak, skor, 0.5))\n' +
                'assert h == [0, 2], f"seharusnya [0,2] - kotak 1 terlalu mirip kotak 0; dapatnya {h}"' },
        { nama: 'skor tertinggi yang menang, bukan yang pertama',
          kode: 'kotak = [(10,10,50,50), (12,12,52,52), (11,9,49,51)]\n' +
                'skor = [0.90, 0.85, 0.95]\n' +
                'h = list(nms(kotak, skor, 0.5))\n' +
                'assert h == [2], f"kotak 2 punya skor tertinggi (0.95) jadi dialah yang bertahan; dapatnya {h}"' },
        { nama: 'kotak berjauhan semuanya bertahan',
          kode: 'kotak = [(0,0,10,10), (100,100,110,110), (200,200,210,210)]\n' +
                'skor = [0.5, 0.9, 0.7]\n' +
                'h = list(nms(kotak, skor, 0.5))\n' +
                'assert h == [1, 2, 0], f"tidak ada yang bersinggungan, jadi semua bertahan terurut skor: [1,2,0]; dapatnya {h}"' },
        { nama: 'hasilnya terurut menurun berdasarkan skor',
          kode: 'kotak = [(0,0,10,10), (100,100,110,110), (200,200,210,210), (300,300,310,310)]\n' +
                'skor = [0.1, 0.4, 0.9, 0.6]\n' +
                'h = list(nms(kotak, skor, 0.5))\n' +
                's = [skor[i] for i in h]\n' +
                'assert s == sorted(s, reverse=True), f"skornya harus menurun, dapatnya {s}"' },
        { nama: 'IoU tepat di ambang tetap bertahan',
          kode: 'kotak = [(0,0,10,10), (0,0,10,5)]\n' +
                'skor = [0.9, 0.8]\n' +
                'assert abs(iou(kotak[0], kotak[1]) - 0.5) < 1e-9, "prasyarat: IoU dua kotak ini tepat 0.5"\n' +
                'h = list(nms(kotak, skor, 0.5))\n' +
                'assert h == [0, 1], f"IoU tepat sama dengan ambang harus BERTAHAN (buang hanya kalau > ambang); dapatnya {h}"' },
        { nama: 'ambang lebih ketat membuang lebih banyak',
          kode: 'kotak = [(0,0,10,10), (2,2,12,12), (4,4,14,14)]\n' +
                'skor = [0.9, 0.8, 0.7]\n' +
                'longgar = list(nms(kotak, skor, 0.9))\n' +
                'ketat = list(nms(kotak, skor, 0.1))\n' +
                'assert len(ketat) < len(longgar), f"ambang kecil harus menyisakan lebih sedikit kotak (ketat={ketat}, longgar={longgar})"\n' +
                'assert ketat == [0], f"dengan ambang 0.1 hanya juara yang bertahan; dapatnya {ketat}"' },
        { nama: 'daftar kosong tidak menyebabkan error',
          kode: 'assert list(nms([], [], 0.5)) == [], "masukan kosong harus mengembalikan list kosong"' },
        { nama: 'satu kotak selalu bertahan',
          kode: 'assert list(nms([(0,0,5,5)], [0.3], 0.5)) == [0], "kotak tunggal tidak punya saingan"' },
        { nama: 'pembandingan hanya terhadap juara, bukan berantai',
          kode: 'kotak = [(0,0,10,10), (1,1,11,11), (30,30,40,40), (31,31,41,41), (32,32,42,42)]\n' +
                'skor = [0.95, 0.90, 0.85, 0.80, 0.75]\n' +
                'h = list(nms(kotak, skor, 0.5))\n' +
                'assert abs(iou(kotak[2], kotak[3]) - 0.6807) < 1e-3, "prasyarat: kotak 2 vs 3 -> IoU 0.68 (dibuang)"\n' +
                'assert abs(iou(kotak[2], kotak[4]) - 0.4706) < 1e-3, "prasyarat: kotak 2 vs 4 -> IoU 0.47 (lolos)"\n' +
                'assert h == [0, 2, 4], f"kotak 4 LOLOS: dia cuma dibandingkan dengan juara (kotak 2), bukan dengan kotak 3 yang sudah dibuang. Itulah sifat NMS. Seharusnya [0,2,4]; dapatnya {h}"' }
      ]
    }
  ]
});
