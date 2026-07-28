/* ============================================================
   TOPIK 1 — Dasar AI / Machine Learning
   ============================================================ */

Modul.daftarkan({
  id: 'dasar-ml',
  judul: 'Dasar AI & Machine Learning',
  judulPendek: 'Dasar ML',
  warna: '#B0472A',
  perkiraanMenit: 55,
  kalimatSampul:
    'Bagaimana sebuah program bisa "belajar" dari data. Mulai dari cara menata data, ' +
    'regresi linear yang dilatih dari nol, k-NN, k-means, sampai cara menilai apakah modelmu benar-benar pintar atau cuma beruntung.',
  ringkasan:
    'Semua yang datang setelah ini — neural network, computer vision, NLP — cuma variasi dari ide di halaman ini. ' +
    'Kalau bagian ini kokoh, sisanya jadi jauh lebih masuk akal.',

  bagian: [

    /* ---------------------------------------------------- */
    {
      id: 'apa-itu-belajar',
      judul: 'Apa sebenarnya arti "mesin belajar"?',
      isi: [
        '<p>Program biasa bekerja seperti ini: kamu yang menulis aturannya, komputer yang menjalankan. ' +
        'Mau menghitung harga rumah? Kamu tulis rumusnya sendiri.</p>',

        {
          nama: 'program-biasa.py',
          kode:
'# Aturannya ditulis manusia. Komputer cuma menurut.\n' +
'def harga_rumah(luas, kamar):\n' +
'    return 3_000_000 * luas + 25_000_000 * kamar\n' +
'\n' +
'print(harga_rumah(80, 3))'
        },

        '<p>Masalahnya, dari mana angka <code>3_000_000</code> dan <code>25_000_000</code> itu? ' +
        'Kamu mengarangnya. Kalau ada 40 hal yang memengaruhi harga rumah — lokasi, umur bangunan, ' +
        'jarak ke jalan besar, arah hadap — kamu tidak akan sanggup mengarang 40 angka yang pas.</p>',

        '<p><strong>Machine learning membalik arahnya.</strong> Kamu tidak menulis aturannya. ' +
        'Kamu memberi contoh — banyak sekali contoh — lalu komputer yang mencari angka-angka itu sendiri.</p>',

        '<div class="rumus">Program biasa:&nbsp; aturan + data &nbsp;→&nbsp; jawaban<br>' +
        'Machine learning:&nbsp; data + jawaban &nbsp;→&nbsp; aturan' +
        '<small>Ini satu kalimat yang paling sering muncul di soal teori. Hafalkan bentuk panahnya, bukan kalimatnya.</small></div>',

        '<h3>Empat kata yang akan terus muncul</h3>',
        '<ul>' +
        '<li><strong>Model</strong> — bentuk aturan yang kamu izinkan. Misalnya "harga = w × luas + b". ' +
        'Kamu yang memilih bentuknya, komputer yang mengisi <em>w</em> dan <em>b</em>.</li>' +
        '<li><strong>Parameter</strong> — angka-angka di dalam model yang bisa diubah. Di contoh tadi: <em>w</em> dan <em>b</em>.</li>' +
        '<li><strong>Fungsi kerugian</strong> (<em>loss function</em>) — alat ukur seberapa salah model saat ini. ' +
        'Semakin kecil semakin bagus. Ini yang bikin komputer tahu ke mana harus bergerak.</li>' +
        '<li><strong>Pelatihan</strong> (<em>training</em>) — proses mengubah parameter pelan-pelan supaya kerugiannya turun.</li>' +
        '</ul>',

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Cara mengingat</span>' +
        '<p>Model itu <em>bentuk baju</em>, parameter itu <em>ukurannya</em>, fungsi kerugian itu <em>cermin</em>, ' +
        'dan pelatihan itu proses permak di penjahit. Kamu pilih bentuk bajunya; penjahit yang menyesuaikan ukuran ' +
        'sambil terus mengecek cermin.</p></div>',

        '<p>Mari lihat "belajar" dalam bentuk paling telanjang: menebak satu angka, salah, lalu memperbaiki tebakan.</p>',

        {
          nama: 'belajar-paling-sederhana.py',
          kode:
'# Kita punya data: setiap 1 unit x, y-nya jadi 3 kali lipat.\n' +
'x = [1, 2, 3, 4, 5]\n' +
'y = [3, 6, 9, 12, 15]\n' +
'\n' +
'w = 0.0        # tebakan awal: asal saja\n' +
'laju = 0.01    # seberapa besar langkah perbaikan\n' +
'\n' +
'for putaran in range(30):\n' +
'    # 1. Tebak\n' +
'    tebakan = [w * xi for xi in x]\n' +
'    # 2. Ukur salahnya (rata-rata kuadrat selisih)\n' +
'    rugi = sum((t - yi) ** 2 for t, yi in zip(tebakan, y)) / len(y)\n' +
'    # 3. Ke arah mana w harus digeser? (turunan rugi terhadap w)\n' +
'    gradien = sum(2 * (t - yi) * xi for t, yi, xi in zip(tebakan, y, x)) / len(y)\n' +
'    # 4. Geser sedikit ke arah yang menurunkan rugi\n' +
'    w = w - laju * gradien\n' +
'\n' +
'    if putaran % 6 == 0:\n' +
'        print("putaran", putaran, "| w =", round(w, 4), "| rugi =", round(rugi, 4))\n' +
'\n' +
'print("\\nw akhir:", round(w, 4), "-> harusnya mendekati 3")'
        },

        '<p>Itu saja. Sungguh. Neural network dengan 70 miliar parameter memakai empat langkah yang sama persis: ' +
        'tebak, ukur salahnya, cari arah, geser sedikit. Yang berubah cuma jumlah parameter dan bentuk modelnya.</p>',

        '<h3>Letak AI, ML, dan Deep Learning</h3>',
        '<p>Sering ditanya di babak teori. Urutannya melingkar dari luar ke dalam:</p>',
        '<div class="rumus">Kecerdasan Artifisial ⊃ Machine Learning ⊃ Deep Learning' +
        '<small>AI = segala usaha bikin mesin berperilaku cerdas (termasuk sistem pakar berbasis aturan). ' +
        'ML = bagian AI yang belajar dari data. Deep learning = bagian ML yang memakai neural network berlapis banyak.</small></div>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'data',
      judul: 'Data: baris, kolom, dan kenapa NumPy',
      isi: [
        '<p>Sembilan puluh persen pekerjaan machine learning adalah mengurus data. ' +
        'Kabar baiknya, bentuknya hampir selalu sama: <strong>sebuah tabel</strong>.</p>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th></th><th>luas (m²)</th><th>kamar</th><th>umur (th)</th><th>→ harga (juta)</th></tr>' +
        '<tr><td>rumah 0</td><td>80</td><td>3</td><td>5</td><td>420</td></tr>' +
        '<tr><td>rumah 1</td><td>45</td><td>2</td><td>12</td><td>230</td></tr>' +
        '<tr><td>rumah 2</td><td>120</td><td>4</td><td>2</td><td>710</td></tr>' +
        '</table></div>',

        '<ul>' +
        '<li>Satu <strong>baris</strong> = satu <em>sampel</em> (satu rumah, satu pasien, satu gambar).</li>' +
        '<li>Satu <strong>kolom</strong> = satu <em>fitur</em> (<em>feature</em>). Ini yang jadi bahan masukan.</li>' +
        '<li>Kolom terakhir = <strong>label</strong> atau <em>target</em>. Ini yang mau ditebak.</li>' +
        '</ul>',

        '<p>Konvensi penulisannya nyaris universal: matriks fitur disebut <code>X</code> (huruf besar, karena matriks), ' +
        'vektor label disebut <code>y</code> (huruf kecil, karena cuma satu kolom). Ukurannya ditulis ' +
        '<code>X.shape = (n_sampel, n_fitur)</code>.</p>',

        '<h3>Kenapa tidak pakai list Python biasa?</h3>',
        '<p>Bisa, dan untuk soal kecil justru lebih gampang. Tapi NumPy memberi dua hal: ' +
        'operasi seluruh array sekaligus tanpa <code>for</code> (namanya <em>vektorisasi</em>), dan kecepatan ratusan kali lipat ' +
        'karena hitungannya turun ke bahasa C.</p>',

        {
          nama: 'numpy-dasar.py',
          kode:
'import numpy as np\n' +
'\n' +
'X = np.array([[ 80, 3,  5],\n' +
'              [ 45, 2, 12],\n' +
'              [120, 4,  2]], dtype=float)\n' +
'y = np.array([420, 230, 710], dtype=float)\n' +
'\n' +
'print("bentuk X:", X.shape, "| bentuk y:", y.shape)\n' +
'print("kolom luas   :", X[:, 0])      # semua baris, kolom ke-0\n' +
'print("baris rumah 1:", X[1])\n' +
'print("rata tiap kolom:", X.mean(axis=0))   # axis=0 -> turun ke bawah\n' +
'print("rata tiap baris:", X.mean(axis=1))   # axis=1 -> ke samping\n' +
'\n' +
'# Vektorisasi: satu baris, tanpa perulangan\n' +
'print("harga per m2:", np.round(y / X[:, 0], 2))'
        },

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Jebakan yang paling sering</span>' +
        '<p><code>axis=0</code> berarti "runtuhkan baris", jadi hasilnya satu nilai <em>per kolom</em>. ' +
        '<code>axis=1</code> sebaliknya. Terbalik memakai keduanya adalah kesalahan nomor satu pemula NumPy, ' +
        'dan celakanya kodenya tetap jalan — cuma hasilnya salah diam-diam.</p></div>',

        '<h3>Broadcasting: aturan diam-diam yang bikin NumPy enak</h3>',
        '<p>Kalau dua array bentuknya beda, NumPy akan mencoba "merentangkan" yang lebih kecil. ' +
        'Ini yang membuat normalisasi seluruh tabel muat dalam satu baris.</p>',

        {
          nama: 'broadcasting.py',
          kode:
'import numpy as np\n' +
'\n' +
'X = np.array([[80., 3., 5.],\n' +
'              [45., 2., 12.],\n' +
'              [120., 4., 2.]])\n' +
'\n' +
'rata = X.mean(axis=0)   # bentuk (3,)\n' +
'simp = X.std(axis=0)    # bentuk (3,)\n' +
'\n' +
'# X bentuknya (3,3), rata bentuknya (3,) -> direntangkan ke tiap baris\n' +
'Z = (X - rata) / simp\n' +
'\n' +
'print("sesudah distandarkan:")\n' +
'print(np.round(Z, 3))\n' +
'print("\\nrata tiap kolom sekarang:", np.round(Z.mean(axis=0), 6))\n' +
'print("simpangan tiap kolom     :", np.round(Z.std(axis=0), 6))'
        },

        '<h3>Jenis-jenis fitur</h3>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Jenis</th><th>Contoh</th><th>Perlakuan</th></tr>' +
        '<tr><td>Numerik</td><td>luas, umur, suhu</td><td>Langsung dipakai; biasanya diskalakan dulu.</td></tr>' +
        '<tr><td>Kategorik nominal</td><td>warna: merah/hijau/biru</td><td><em>One-hot encoding</em> — jadi 3 kolom berisi 0/1.</td></tr>' +
        '<tr><td>Kategorik ordinal</td><td>ukuran: S &lt; M &lt; L</td><td>Boleh jadi angka 0,1,2 karena urutannya bermakna.</td></tr>' +
        '<tr><td>Teks</td><td>ulasan produk</td><td>Perlu diubah jadi angka — bahasan lengkapnya ada di topik NLP.</td></tr>' +
        '</table></div>',

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Kenapa warna tidak boleh jadi 0,1,2</span>' +
        '<p>Karena model akan menyimpulkan biru(2) &gt; hijau(1) &gt; merah(0), dan bahwa jarak merah ke biru ' +
        'dua kali jarak merah ke hijau. Itu omong kosong. One-hot menghindarinya dengan memberi tiap kategori ' +
        'kolomnya sendiri.</p></div>',

        {
          nama: 'one-hot.py',
          kode:
'import numpy as np\n' +
'\n' +
'warna = ["merah", "biru", "hijau", "biru", "merah"]\n' +
'kategori = sorted(set(warna))          # ["biru", "hijau", "merah"]\n' +
'\n' +
'onehot = np.zeros((len(warna), len(kategori)), dtype=int)\n' +
'for i, w in enumerate(warna):\n' +
'    onehot[i, kategori.index(w)] = 1\n' +
'\n' +
'print("urutan kolom:", kategori)\n' +
'print(onehot)'
        }
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'dua-aliran',
      judul: 'Terbimbing vs tak terbimbing',
      isi: [
        '<p>Pertanyaan pertama sebelum memilih algoritma selalu sama: ' +
        '<strong>apakah kamu punya kunci jawaban?</strong></p>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th></th><th>Supervised (terbimbing)</th><th>Unsupervised (tak terbimbing)</th></tr>' +
        '<tr><td>Data</td><td>Ada X dan ada y</td><td>Cuma ada X</td></tr>' +
        '<tr><td>Tujuan</td><td>Menebak y untuk data baru</td><td>Menemukan struktur tersembunyi</td></tr>' +
        '<tr><td>Contoh tugas</td><td>Prediksi harga; deteksi spam; kenali angka tulisan tangan</td>' +
        '<td>Kelompokkan pelanggan; kompresi fitur; deteksi anomali</td></tr>' +
        '<tr><td>Algoritma khas</td><td>Regresi linear, k-NN, decision tree, SVM, neural network</td>' +
        '<td>k-means, hierarchical clustering, PCA, autoencoder</td></tr>' +
        '<tr><td>Cara menilai</td><td>Bandingkan tebakan dengan kunci</td><td>Susah — tidak ada kunci. Pakai ukuran tak langsung.</td></tr>' +
        '</table></div>',

        '<h3>Di dalam supervised, ada dua lagi</h3>',
        '<ul>' +
        '<li><strong>Regresi</strong> — yang ditebak <em>angka kontinu</em>. Harga rumah, suhu besok, ' +
        'lama pengiriman. Kesalahannya diukur pakai selisih.</li>' +
        '<li><strong>Klasifikasi</strong> — yang ditebak <em>kelas</em>. Spam / bukan spam; ' +
        'kucing / anjing / burung. Kesalahannya diukur pakai benar-salah.</li>' +
        '</ul>',

        '<div class="sisip"><span class="sisip__tajuk">Soal jebakan klasik</span>' +
        '<p>"Memprediksi nilai ujian siswa (0–100)" itu <em>regresi</em>. ' +
        '"Memprediksi siswa lulus atau tidak" itu <em>klasifikasi</em> — walaupun datanya sama persis. ' +
        'Yang menentukan adalah <em>bentuk keluarannya</em>, bukan datanya.</p></div>',

        '<h3>Aliran ketiga yang sering ikut ditanya</h3>',
        '<p><strong>Reinforcement learning.</strong> Tidak ada kunci jawaban per contoh, tapi ada ' +
        '<em>hadiah</em> dan <em>hukuman</em> setelah rangkaian tindakan. Agen mencoba, dapat skor, ' +
        'lalu belajar tindakan mana yang menghasilkan skor besar dalam jangka panjang. ' +
        'Ini yang dipakai AlphaGo dan robot yang belajar berjalan.</p>',

        '<p>Ada juga <strong>self-supervised learning</strong>, yang menyalakan seluruh era LLM modern: ' +
        'kuncinya dibuat dari data itu sendiri. Tutupi satu kata di kalimat, minta model menebaknya. ' +
        'Tidak butuh anotasi manusia, tapi tetap terasa seperti supervised bagi si model.</p>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'regresi-linear',
      judul: 'Regresi linear & gradient descent, dari nol',
      isi: [
        '<p>Model paling sederhana yang masih berguna. Bentuknya garis lurus:</p>',
        '<div class="rumus">ŷ = w·x + b<small>ŷ dibaca "y topi" — artinya tebakan model, bukan nilai sebenarnya.</small></div>',

        '<p>Untuk banyak fitur, tinggal ditambah: ŷ = w₁x₁ + w₂x₂ + … + wₙxₙ + b. ' +
        'Dalam notasi vektor jadi ŷ = <strong>w</strong>·<strong>x</strong> + b, dan di NumPy jadi <code>X @ w + b</code>.</p>',

        '<h3>Ukur salahnya: MSE</h3>',
        '<div class="rumus">MSE = (1/n) · Σ (ŷᵢ − yᵢ)²' +
        '<small>Selisih dikuadratkan supaya (a) tanda minus tidak saling menghapus, (b) salah besar dihukum jauh lebih berat.</small></div>',

        '<h3>Cari arah: turunan</h3>',
        '<p>Kita mau tahu: kalau <em>w</em> dinaikkan sedikit, MSE naik atau turun? Jawabannya ada di turunan parsial. ' +
        'Setelah diturunkan, hasilnya rapi:</p>',
        '<div class="rumus">∂MSE/∂w = (2/n) · Σ (ŷᵢ − yᵢ)·xᵢ &nbsp;&nbsp;&nbsp;&nbsp; ∂MSE/∂b = (2/n) · Σ (ŷᵢ − yᵢ)' +
        '<small>Perhatikan polanya: keduanya berisi (tebakan − asli). Kalau tebakan kebesaran, gradiennya positif, jadi w dikurangi. Masuk akal.</small></div>',

        '<h3>Geser: aturan pembaruan</h3>',
        '<div class="rumus">w ← w − α · ∂MSE/∂w<small>α (alfa) adalah <em>learning rate</em> alias laju belajar. Tanda minus itu kuncinya: kita bergerak <em>berlawanan</em> arah gradien, karena gradien menunjuk ke arah menanjak.</small></div>',

        {
          nama: 'regresi-linear-lengkap.py',
          kode:
'import numpy as np\n' +
'\n' +
'# Data buatan: y = 2.5x + 7, ditambah sedikit derau\n' +
'rng = np.random.default_rng(42)\n' +
'x = np.linspace(0, 10, 40)\n' +
'y = 2.5 * x + 7 + rng.normal(0, 1.5, size=40)\n' +
'\n' +
'w, b = 0.0, 0.0\n' +
'laju = 0.01\n' +
'n = len(x)\n' +
'\n' +
'for langkah in range(2001):\n' +
'    y_topi = w * x + b\n' +
'    galat  = y_topi - y\n' +
'\n' +
'    dw = (2 / n) * np.sum(galat * x)\n' +
'    db = (2 / n) * np.sum(galat)\n' +
'\n' +
'    w -= laju * dw\n' +
'    b -= laju * db\n' +
'\n' +
'    if langkah % 500 == 0:\n' +
'        mse = np.mean(galat ** 2)\n' +
'        print(f"langkah {langkah:5d} | w={w:6.3f} b={b:6.3f} | MSE={mse:8.3f}")\n' +
'\n' +
'print(f"\\nHasil: y = {w:.3f}x + {b:.3f}   (target sebenarnya: 2.5x + 7)")'
        },

        '<h3>Learning rate: satu angka, tiga nasib</h3>',
        '<p>Ini parameter paling rewel di seluruh machine learning. Jalankan kode berikut dan lihat sendiri.</p>',

        {
          nama: 'laju-belajar.py',
          kode:
'import numpy as np\n' +
'\n' +
'x = np.array([1., 2., 3., 4., 5.])\n' +
'y = 3 * x + 1\n' +
'\n' +
'def coba(laju, langkah=60):\n' +
'    w, b = 0.0, 0.0\n' +
'    for _ in range(langkah):\n' +
'        g = w * x + b - y\n' +
'        w -= laju * (2 / len(x)) * np.sum(g * x)\n' +
'        b -= laju * (2 / len(x)) * np.sum(g)\n' +
'        if not np.isfinite(w):\n' +
'            return "MELEDAK (nilainya jadi tak hingga)"\n' +
'    return f"w={w:8.4f}  b={b:8.4f}  MSE={np.mean((w * x + b - y) ** 2):.6f}"\n' +
'\n' +
'for laju in [0.0005, 0.01, 0.05, 0.12]:\n' +
'    print(f"laju {laju:<7} -> {coba(laju)}")\n' +
'\n' +
'print("\\ntarget: w=3, b=1")'
        },

        '<ul>' +
        '<li><strong>Terlalu kecil</strong> — benar arahnya, tapi belum sampai saat putarannya habis.</li>' +
        '<li><strong>Pas</strong> — turun mulus sampai dasar.</li>' +
        '<li><strong>Terlalu besar</strong> — melompati dasar lembah, memantul makin liar, lalu meledak jadi <code>nan</code>.</li>' +
        '</ul>',

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Gejala di lapangan</span>' +
        '<p>Kalau loss-mu jadi <code>nan</code> atau naik terus, tersangka pertama <strong>selalu</strong> learning rate kebesaran. ' +
        'Tersangka kedua: fitur belum dinormalisasi (kolom "gaji" berskala jutaan bikin gradien meledak). ' +
        'Coba bagi laju belajarnya dengan 10, lalu ulangi.</p></div>',

        '<h3>Sebenarnya ada jalan pintas</h3>',
        '<p>Untuk regresi linear, ada rumus tertutup yang langsung memberi jawaban optimal tanpa perulangan sama sekali — ' +
        'namanya <em>normal equation</em>:</p>',
        '<div class="rumus">w = (XᵀX)⁻¹ Xᵀ y</div>',

        {
          nama: 'normal-equation.py',
          kode:
'import numpy as np\n' +
'\n' +
'x = np.array([1., 2., 3., 4., 5.])\n' +
'y = np.array([4.1, 7.0, 9.9, 13.2, 15.8])\n' +
'\n' +
'# Kolom berisi 1 ditambahkan supaya b ikut terhitung sebagai parameter\n' +
'X = np.column_stack([np.ones(len(x)), x])\n' +
'\n' +
'theta = np.linalg.inv(X.T @ X) @ X.T @ y\n' +
'print("b =", round(theta[0], 4), " w =", round(theta[1], 4))\n' +
'\n' +
'# np.linalg.lstsq lebih aman secara numerik dan hasilnya sama\n' +
'theta2, *_ = np.linalg.lstsq(X, y, rcond=None)\n' +
'print("cek dengan lstsq:", np.round(theta2, 4))'
        },

        '<p>Lalu kenapa repot-repot pakai gradient descent? Karena <code>(XᵀX)⁻¹</code> berukuran ' +
        '<em>n_fitur × n_fitur</em> dan membaliknya makan waktu sebanding pangkat tiga jumlah fitur. ' +
        'Untuk 10 fitur, santai. Untuk 100.000 fitur — atau untuk neural network yang modelnya tidak linear sama sekali — ' +
        'rumus tertutupnya tidak ada. Gradient descent selalu bisa dipakai. Itu sebabnya dia yang jadi tulang punggung.</p>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'knn',
      judul: 'k-Nearest Neighbors: tetangga terdekat',
      isi: [
        '<p>Algoritma yang paling jujur di seluruh machine learning, karena dia sebenarnya ' +
        '<em>tidak belajar apa-apa</em>. Dia cuma menghafal seluruh data latih. ' +
        'Saat ditanya, dia mencari k data yang paling mirip lalu ikut suara terbanyak.</p>',

        '<h3>Jarak Euclidean</h3>',
        '<div class="rumus">d(a, b) = √( (a₁−b₁)² + (a₂−b₂)² + … + (aₙ−bₙ)² )' +
        '<small>Teorema Pythagoras, cuma diperluas ke berapa pun dimensi.</small></div>',

        {
          nama: 'knn-dari-nol.py',
          kode:
'import numpy as np\n' +
'from collections import Counter\n' +
'\n' +
'# Data: [berat(g), diameter(cm)] -> 0 = jeruk, 1 = apel\n' +
'X = np.array([[150, 7.0], [170, 7.5], [140, 6.8], [130, 6.5],\n' +
'              [200, 8.5], [220, 9.0], [190, 8.2], [210, 8.8]])\n' +
'y = np.array([0, 0, 0, 0, 1, 1, 1, 1])\n' +
'\n' +
'def knn(X, y, titik, k=3):\n' +
'    jarak = np.sqrt(np.sum((X - titik) ** 2, axis=1))   # jarak ke semua data\n' +
'    urutan = np.argsort(jarak)[:k]                      # indeks k terdekat\n' +
'    suara = Counter(y[urutan])\n' +
'    return suara.most_common(1)[0][0], jarak[urutan]\n' +
'\n' +
'for buah in [[160, 7.2], [205, 8.6], [180, 8.0]]:\n' +
'    kelas, jarak = knn(X, y, np.array(buah), k=3)\n' +
'    nama = "apel" if kelas == 1 else "jeruk"\n' +
'    print(f"{str(buah):<14} -> {nama:<6} (jarak 3 tetangga: {np.round(jarak, 2)})")'
        },

        '<h3>Memilih k</h3>',
        '<ul>' +
        '<li><strong>k = 1</strong> — model sangat "keras kepala"; satu data latih yang salah label langsung merusak ' +
        'wilayah di sekitarnya. Ini <em>overfitting</em>.</li>' +
        '<li><strong>k terlalu besar</strong> — semua ikut kelas mayoritas global; batas antar kelas jadi hambar. ' +
        'Ini <em>underfitting</em>.</li>' +
        '<li>Biasakan pakai <strong>k ganjil</strong> untuk 2 kelas, supaya tidak ada suara seri.</li>' +
        '</ul>',

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Jebakan skala — ini nyaris pasti keluar di soal</span>' +
        '<p>Perhatikan data buah di atas: berat berkisar 130–220, diameter 6.5–9.0. Saat menghitung jarak, ' +
        'selisih berat puluhan poin akan <em>menenggelamkan</em> selisih diameter yang cuma sepersekian poin. ' +
        'Praktis, fitur diameter jadi tidak dipakai sama sekali. Setiap algoritma berbasis jarak — k-NN, k-means, SVM — ' +
        '<strong>wajib</strong> pakai fitur yang sudah diskalakan.</p></div>',

        {
          nama: 'kenapa-skala-penting.py',
          kode:
'import numpy as np\n' +
'\n' +
'# Kolom 1 dalam rupiah (jutaan), kolom 2 umur (puluhan)\n' +
'X = np.array([[50_000_000., 25.],\n' +
'              [52_000_000., 55.],\n' +
'              [51_000_000., 26.]])\n' +
'baru = np.array([50_500_000., 24.])\n' +
'\n' +
'mentah = np.sqrt(np.sum((X - baru) ** 2, axis=1))\n' +
'print("jarak pakai data mentah   :", np.round(mentah, 1))\n' +
'print("  -> tetangga terdekat: baris", int(np.argmin(mentah)))\n' +
'\n' +
'# Standarisasi dulu: (nilai - rata) / simpangan\n' +
'rata, simp = X.mean(axis=0), X.std(axis=0)\n' +
'Xs, barus = (X - rata) / simp, (baru - rata) / simp\n' +
'skala = np.sqrt(np.sum((Xs - barus) ** 2, axis=1))\n' +
'print("\\njarak sesudah distandarkan:", np.round(skala, 3))\n' +
'print("  -> tetangga terdekat: baris", int(np.argmin(skala)))\n' +
'print("\\nUmur 24 mestinya dekat ke umur 25 dan 26, bukan ke umur 55.")'
        },

        '<h3>Kelebihan dan kekurangan</h3>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Bagus karena</th><th>Repot karena</th></tr>' +
        '<tr><td>Tidak ada proses latih sama sekali (langsung pakai)</td><td>Prediksi lambat: harus mengukur jarak ke <em>semua</em> data latih</td></tr>' +
        '<tr><td>Bisa membentuk batas keputusan serumit apa pun</td><td>Seluruh data latih harus disimpan di memori</td></tr>' +
        '<tr><td>Gampang dijelaskan ke orang awam</td><td>Ambruk di dimensi tinggi (<em>curse of dimensionality</em>)</td></tr>' +
        '</table></div>',

        '<div class="sisip"><span class="sisip__tajuk">Curse of dimensionality</span>' +
        '<p>Di ruang berdimensi sangat tinggi, jarak antar titik jadi hampir seragam — yang "terdekat" nyaris ' +
        'sama jauhnya dengan yang "terjauh". Konsep tetangga jadi kehilangan makna. Karena itu k-NN mentah ' +
        'jarang dipakai langsung pada gambar atau teks; fiturnya diperas dulu jadi sedikit dimensi.</p></div>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'kmeans',
      judul: 'k-Means: mengelompokkan tanpa kunci jawaban',
      isi: [
        '<p>Sekarang kasus tak terbimbing: kamu punya titik-titik data, tidak punya label sama sekali, ' +
        'dan ingin tahu apakah mereka membentuk kelompok-kelompok alami.</p>',

        '<p>k-Means bekerja dengan dua langkah yang diulang bergantian sampai tidak ada yang berubah:</p>',
        '<ol>' +
        '<li><strong>Tugaskan</strong> — setiap titik ikut ke pusat (<em>centroid</em>) yang paling dekat.</li>' +
        '<li><strong>Geser</strong> — setiap pusat pindah ke rata-rata anggotanya.</li>' +
        '</ol>',

        {
          nama: 'kmeans-dari-nol.py',
          kode:
'import numpy as np\n' +
'\n' +
'rng = np.random.default_rng(7)\n' +
'# Tiga gumpalan data di sekitar (2,2), (8,8), (2,8)\n' +
'titik = np.vstack([\n' +
'    rng.normal([2, 2], 0.7, (25, 2)),\n' +
'    rng.normal([8, 8], 0.7, (25, 2)),\n' +
'    rng.normal([2, 8], 0.7, (25, 2)),\n' +
'])\n' +
'\n' +
'k = 3\n' +
'pusat = titik[rng.choice(len(titik), k, replace=False)]   # ambil 3 titik acak sbg pusat awal\n' +
'\n' +
'for iterasi in range(20):\n' +
'    # 1. Tugaskan: jarak tiap titik ke tiap pusat -> ambil yang terdekat\n' +
'    jarak = np.linalg.norm(titik[:, None, :] - pusat[None, :, :], axis=2)\n' +
'    anggota = np.argmin(jarak, axis=1)\n' +
'\n' +
'    # 2. Geser: pusat baru = rata-rata anggotanya\n' +
'    pusat_baru = np.array([titik[anggota == c].mean(axis=0) if np.any(anggota == c) else pusat[c]\n' +
'                           for c in range(k)])\n' +
'\n' +
'    if np.allclose(pusat, pusat_baru):\n' +
'        print(f"Berhenti di iterasi {iterasi}: pusat sudah tidak bergerak.")\n' +
'        break\n' +
'    pusat = pusat_baru\n' +
'\n' +
'print("\\nPusat akhir (urutannya boleh beda):")\n' +
'for p in np.round(sorted(pusat.tolist()), 2):\n' +
'    print("  ", p)\n' +
'print("\\nJumlah anggota tiap kelompok:", np.bincount(anggota))'
        },

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Baca kode barisan ini</span>' +
        '<p><code>titik[:, None, :] - pusat[None, :, :]</code> adalah trik broadcasting yang sering muncul. ' +
        '<code>titik</code> berbentuk (100, 2) jadi (100, <strong>1</strong>, 2), <code>pusat</code> berbentuk (3, 2) ' +
        'jadi (<strong>1</strong>, 3, 2). Hasil pengurangannya (100, 3, 2) — selisih setiap titik terhadap setiap pusat, ' +
        'sekaligus, tanpa satu pun perulangan.</p></div>',

        '<h3>Tiga hal yang perlu kamu waspadai</h3>',
        '<ul>' +
        '<li><strong>k harus ditentukan di depan.</strong> Algoritmanya tidak bisa menemukan sendiri ' +
        'ada berapa kelompok. Cara umum memilihnya: <em>elbow method</em> — hitung total jarak kuadrat ke pusat ' +
        '(disebut <em>inertia</em>) untuk beberapa nilai k, lalu cari "siku" pada grafiknya.</li>' +
        '<li><strong>Hasilnya bergantung pusat awal.</strong> Pusat awal yang sial bisa memberi pengelompokan ' +
        'yang jelek. Solusi standar: jalankan berkali-kali dengan awal berbeda dan ambil inertia terkecil ' +
        '(inilah arti <code>n_init</code> di scikit-learn), atau pakai inisialisasi pintar <em>k-means++</em>.</li>' +
        '<li><strong>Bentuk kelompoknya diasumsikan bulat.</strong> k-means selalu menggambar batas lurus ' +
        'di tengah antar pusat, jadi dia gagal total pada data berbentuk bulan sabit atau lingkaran bersarang.</li>' +
        '</ul>',

        {
          nama: 'siku-elbow.py',
          kode:
'import numpy as np\n' +
'\n' +
'rng = np.random.default_rng(3)\n' +
'titik = np.vstack([rng.normal(m, 0.6, (30, 2)) for m in [(1,1), (7,2), (4,8), (9,9)]])\n' +
'\n' +
'def inertia(titik, k, ulang=6):\n' +
'    terbaik = float("inf")\n' +
'    for _ in range(ulang):\n' +
'        pusat = titik[rng.choice(len(titik), k, replace=False)]\n' +
'        for _ in range(30):\n' +
'            d = np.linalg.norm(titik[:, None] - pusat[None], axis=2)\n' +
'            a = d.argmin(axis=1)\n' +
'            baru = np.array([titik[a == c].mean(axis=0) if np.any(a == c) else pusat[c] for c in range(k)])\n' +
'            if np.allclose(baru, pusat): break\n' +
'            pusat = baru\n' +
'        skor = np.sum((titik - pusat[a]) ** 2)\n' +
'        terbaik = min(terbaik, skor)\n' +
'    return terbaik\n' +
'\n' +
'print("k   inertia   penurunan")\n' +
'sebelum = None\n' +
'for k in range(1, 8):\n' +
'    s = inertia(titik, k)\n' +
'    turun = "-" if sebelum is None else f"{sebelum - s:8.1f}"\n' +
'    print(f"{k}  {s:8.1f}   {turun}")\n' +
'    sebelum = s\n' +
'\n' +
'print("\\nData ini memang dibuat dari 4 gumpalan.")\n' +
'print("Lihat: penurunan besar berhenti tepat setelah k=4. Itulah sikunya.")'
        }
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'evaluasi',
      judul: 'Menilai model: akurasi itu penipu',
      isi: [
        '<p>Kamu bikin model pendeteksi penyakit langka yang menyerang 1 dari 1000 orang. ' +
        'Modelmu menjawab "sehat" untuk siapa pun, tanpa melihat data. Akurasinya: <strong>99,9%</strong>. ' +
        'Dan modelnya sama sekali tidak berguna.</p>',

        '<p>Itulah kenapa satu angka akurasi tidak pernah cukup. Untuk klasifikasi, semuanya berangkat dari ' +
        '<strong>matriks kebingungan</strong> (<em>confusion matrix</em>):</p>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th></th><th>Model bilang POSITIF</th><th>Model bilang NEGATIF</th></tr>' +
        '<tr><td><strong>Aslinya positif</strong></td><td>TP — <em>true positive</em> (benar, kena)</td><td>FN — <em>false negative</em> (kelewat)</td></tr>' +
        '<tr><td><strong>Aslinya negatif</strong></td><td>FP — <em>false positive</em> (alarm palsu)</td><td>TN — <em>true negative</em> (benar, aman)</td></tr>' +
        '</table></div>',

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Cara membaca singkatannya biar tidak tertukar</span>' +
        '<p>Huruf kedua = <em>apa kata model</em>. Huruf pertama = <em>apakah model benar</em>. ' +
        'Jadi <strong>F</strong>alse <strong>N</strong>egative = model bilang negatif, dan model salah. ' +
        'Artinya aslinya positif tapi kelewat.</p></div>',

        '<div class="rumus">Presisi = TP / (TP + FP) &nbsp;&nbsp;&nbsp; Recall = TP / (TP + FN)' +
        '<small>Presisi: dari semua yang <em>kutuduh</em> positif, berapa yang benar? &nbsp;·&nbsp; ' +
        'Recall: dari semua yang <em>sebenarnya</em> positif, berapa yang berhasil kutangkap?</small></div>',

        '<div class="rumus">F1 = 2 · (Presisi × Recall) / (Presisi + Recall)' +
        '<small>Rata-rata harmonik. Dipilih karena kalau salah satunya jeblok, F1 ikut jeblok — beda dengan rata-rata biasa yang bisa ditipu.</small></div>',

        {
          nama: 'matriks-kebingungan.py',
          kode:
'import numpy as np\n' +
'\n' +
'# 1 = sakit (positif), 0 = sehat. 1000 orang, 10 benar-benar sakit.\n' +
'asli = np.array([1] * 10 + [0] * 990)\n' +
'\n' +
'def lapor(nama, prediksi):\n' +
'    TP = int(np.sum((prediksi == 1) & (asli == 1)))\n' +
'    FP = int(np.sum((prediksi == 1) & (asli == 0)))\n' +
'    FN = int(np.sum((prediksi == 0) & (asli == 1)))\n' +
'    TN = int(np.sum((prediksi == 0) & (asli == 0)))\n' +
'    akurasi = (TP + TN) / len(asli)\n' +
'    presisi = TP / (TP + FP) if TP + FP else 0.0\n' +
'    recall  = TP / (TP + FN) if TP + FN else 0.0\n' +
'    f1 = 2 * presisi * recall / (presisi + recall) if presisi + recall else 0.0\n' +
'    print(f"{nama}")\n' +
'    print(f"   TP={TP:3d} FP={FP:3d} FN={FN:3d} TN={TN:3d}")\n' +
'    print(f"   akurasi={akurasi:.3f}  presisi={presisi:.3f}  recall={recall:.3f}  F1={f1:.3f}\\n")\n' +
'\n' +
'# Model malas: semua dibilang sehat\n' +
'lapor("Model MALAS (semua dibilang sehat)", np.zeros(1000, dtype=int))\n' +
'\n' +
'# Model beneran: menangkap 8 dari 10, dengan 15 alarm palsu\n' +
'model = np.zeros(1000, dtype=int)\n' +
'model[:8] = 1        # 8 sakit tertangkap\n' +
'model[500:515] = 1   # 15 orang sehat salah dituduh\n' +
'lapor("Model BENERAN (8 tertangkap, 15 alarm palsu)", model)'
        },

        '<p>Lihat hasilnya: model malas menang telak di akurasi (0,990 vs 0,977) tapi F1-nya <strong>nol</strong>. ' +
        'Kalau soal memberimu data yang timpang, jawaban "pakai akurasi" hampir selalu salah.</p>',

        '<h3>Presisi atau recall, pilih yang mana?</h3>',
        '<p>Tergantung mana kesalahan yang lebih mahal, dan ini pertanyaan penalaran yang sering keluar:</p>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Kasus</th><th>Yang diutamakan</th><th>Alasannya</th></tr>' +
        '<tr><td>Skrining kanker</td><td>Recall</td><td>Melewatkan pasien sakit jauh lebih fatal daripada menyuruh orang sehat tes ulang.</td></tr>' +
        '<tr><td>Filter spam</td><td>Presisi</td><td>Email penting yang masuk folder spam lebih menyakitkan daripada satu spam yang lolos.</td></tr>' +
        '<tr><td>Rekomendasi video</td><td>Presisi</td><td>Layar cuma muat 10 slot; isinya harus benar-benar relevan.</td></tr>' +
        '<tr><td>Deteksi penipuan kartu</td><td>Recall (dengan ambang diatur)</td><td>Transaksi curang yang lolos = uang hilang; alarm palsu cuma perlu konfirmasi SMS.</td></tr>' +
        '</table></div>',

        '<h3>Untuk regresi</h3>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Ukuran</th><th>Rumus</th><th>Sifatnya</th></tr>' +
        '<tr><td>MSE</td><td>(1/n)Σ(ŷ−y)²</td><td>Menghukum salah besar dengan sangat keras. Satuannya jadi kuadrat.</td></tr>' +
        '<tr><td>RMSE</td><td>√MSE</td><td>Sama seperti MSE tapi satuannya kembali normal, jadi lebih enak dilaporkan.</td></tr>' +
        '<tr><td>MAE</td><td>(1/n)Σ|ŷ−y|</td><td>Tahan terhadap pencilan (<em>outlier</em>). Pilih ini kalau datamu berantakan.</td></tr>' +
        '<tr><td>R²</td><td>1 − SS_res/SS_tot</td><td>Seberapa banyak variasi data yang berhasil dijelaskan. 1 = sempurna, 0 = setara menebak rata-rata, negatif = lebih buruk dari menebak rata-rata.</td></tr>' +
        '</table></div>',

        {
          nama: 'ukuran-regresi.py',
          kode:
'import numpy as np\n' +
'\n' +
'asli    = np.array([10., 12., 14., 16., 18.])\n' +
'tebak_a = np.array([10.5, 12.2, 13.8, 16.1, 17.9])   # meleset sedikit di semua titik\n' +
'tebak_b = np.array([10.0, 12.0, 14.0, 16.0, 25.0])   # sempurna, kecuali satu meleset jauh\n' +
'\n' +
'def nilai(nama, tebak):\n' +
'    galat = tebak - asli\n' +
'    mse = np.mean(galat ** 2)\n' +
'    mae = np.mean(np.abs(galat))\n' +
'    r2 = 1 - np.sum(galat ** 2) / np.sum((asli - asli.mean()) ** 2)\n' +
'    print(f"{nama}: MSE={mse:7.3f}  RMSE={np.sqrt(mse):6.3f}  MAE={mae:6.3f}  R2={r2:6.3f}")\n' +
'\n' +
'nilai("meleset merata ", tebak_a)\n' +
'nilai("satu meleset jauh", tebak_b)\n' +
'print("\\nMAE keduanya mirip, tapi MSE model kedua jauh lebih buruk.")\n' +
'print("Itulah bedanya: MSE benci pencilan, MAE relatif cuek.")'
        }
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'overfitting',
      judul: 'Overfitting, pembagian data, dan normalisasi',
      isi: [
        '<p>Ini konsep terpenting di seluruh machine learning. Kalau kamu cuma boleh mengingat satu bagian ' +
        'dari halaman ini, ingat yang ini.</p>',

        '<p><strong>Overfitting</strong> terjadi saat model menghafal data latih — termasuk deraunya — ' +
        'sampai kehilangan kemampuan menggeneralisasi. Gejalanya sangat khas: <em>galat di data latih kecil sekali, ' +
        'galat di data baru besar.</em></p>',

        '<div class="sisip"><span class="sisip__tajuk">Analogi yang biasanya langsung nyantol</span>' +
        '<p>Ada dua siswa. Yang pertama menghafal jawaban 100 soal latihan sampai hafal di luar kepala. ' +
        'Yang kedua memahami konsepnya, tapi kadang salah hitung. Di soal latihan, siswa pertama menang telak. ' +
        'Di ujian dengan soal baru, dia hancur. Siswa pertama itu overfitting.</p></div>',

        {
          nama: 'lihat-overfitting.py',
          kode:
'import numpy as np\n' +
'\n' +
'rng = np.random.default_rng(0)\n' +
'x = np.linspace(0, 1, 14)\n' +
'y = np.sin(2 * np.pi * x) + rng.normal(0, 0.18, 14)   # pola asli: gelombang sinus\n' +
'\n' +
'# 10 data pertama buat latih, 4 sisanya buat uji\n' +
'idx = rng.permutation(14)\n' +
'latih, uji = idx[:10], idx[10:]\n' +
'\n' +
'print("derajat |  galat LATIH  |  galat UJI")\n' +
'print("-" * 42)\n' +
'for derajat in [1, 3, 5, 9]:\n' +
'    koef = np.polyfit(x[latih], y[latih], derajat)\n' +
'    g_latih = np.mean((np.polyval(koef, x[latih]) - y[latih]) ** 2)\n' +
'    g_uji   = np.mean((np.polyval(koef, x[uji])   - y[uji])   ** 2)\n' +
'    print(f"   {derajat:2d}   |   {g_latih:9.5f}   |  {g_uji:9.5f}")\n' +
'\n' +
'print("\\nDerajat 1 : terlalu kaku, dua-duanya jelek -> UNDERFITTING")\n' +
'print("Derajat 3 : pas")\n' +
'print("Derajat 9 : galat latih nyaris nol, galat uji meledak -> OVERFITTING")'
        },

        '<h3>Karena itu: data harus dibagi</h3>',
        '<p>Kamu tidak boleh menilai model dengan data yang dipakai melatihnya. Itu seperti memberi ' +
        'ujian dengan soal yang bocor. Pembagian standarnya:</p>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Bagian</th><th>Porsi umum</th><th>Dipakai untuk</th></tr>' +
        '<tr><td>Latih (<em>train</em>)</td><td>60–80%</td><td>Menyetel parameter model (w dan b).</td></tr>' +
        '<tr><td>Validasi (<em>validation</em>)</td><td>10–20%</td><td>Memilih <em>hyperparameter</em>: nilai k, derajat polinomial, laju belajar.</td></tr>' +
        '<tr><td>Uji (<em>test</em>)</td><td>10–20%</td><td>Penilaian akhir. Dibuka <strong>sekali saja</strong>, di ujung segalanya.</td></tr>' +
        '</table></div>',

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Kenapa perlu validasi terpisah dari uji</span>' +
        '<p>Kalau kamu memilih k=7 karena k=7 memberi skor terbaik di data uji, kamu sudah "membocorkan" ' +
        'informasi data uji ke dalam modelmu. Skor akhirnya jadi terlalu optimistis. ' +
        'Data uji harus tetap perawan sampai akhir.</p></div>',

        '<h3>K-fold cross validation</h3>',
        '<p>Kalau datamu sedikit, membuang 20% untuk validasi terasa sayang. Solusinya: bagi data jadi k potong, ' +
        'lalu latih k kali — tiap kali satu potong yang berbeda jadi penguji.</p>',

        {
          nama: 'k-fold.py',
          kode:
'import numpy as np\n' +
'\n' +
'rng = np.random.default_rng(1)\n' +
'x = np.linspace(0, 1, 30)\n' +
'y = 2 * x + 1 + rng.normal(0, 0.2, 30)\n' +
'\n' +
'def cross_val(x, y, derajat, k=5):\n' +
'    n = len(x)\n' +
'    urut = rng.permutation(n)\n' +
'    potong = np.array_split(urut, k)\n' +
'    skor = []\n' +
'    for i in range(k):\n' +
'        uji = potong[i]\n' +
'        latih = np.concatenate([potong[j] for j in range(k) if j != i])\n' +
'        koef = np.polyfit(x[latih], y[latih], derajat)\n' +
'        skor.append(np.mean((np.polyval(koef, x[uji]) - y[uji]) ** 2))\n' +
'    return np.mean(skor), np.std(skor)\n' +
'\n' +
'for d in [1, 2, 5, 12]:\n' +
'    rata, simp = cross_val(x, y, d)\n' +
'    print(f"derajat {d:2d} -> MSE rata-rata {rata:.4f} (± {simp:.4f})")\n' +
'\n' +
'print("\\nData ini aslinya garis lurus, jadi derajat 1 memang seharusnya menang.")'
        },

        '<h3>Cara melawan overfitting</h3>',
        '<ul>' +
        '<li><strong>Tambah data.</strong> Selalu jadi obat paling ampuh, dan biasanya paling mahal.</li>' +
        '<li><strong>Sederhanakan model.</strong> Turunkan derajat polinomial, kurangi lapisan, naikkan nilai k pada k-NN.</li>' +
        '<li><strong>Regularisasi.</strong> Tambahkan hukuman untuk bobot yang besar ke dalam fungsi kerugian ' +
        '(dibahas tuntas di topik neural network).</li>' +
        '<li><strong>Early stopping.</strong> Berhenti melatih tepat saat galat validasi mulai naik.</li>' +
        '<li><strong>Augmentasi data.</strong> Perbanyak data dengan variasi buatan — gambar dibalik, dipotong, diputar.</li>' +
        '</ul>',

        '<h3>Normalisasi vs standarisasi</h3>',
        '<div class="rumus">Min-Max: x\' = (x − min) / (max − min) &nbsp;→ hasilnya di rentang [0, 1]<br>' +
        'Z-score: x\' = (x − μ) / σ &nbsp;→ rata-ratanya 0, simpangannya 1' +
        '<small>Min-Max sensitif terhadap pencilan (satu nilai ekstrem menggencet semua nilai lain). Z-score lebih tahan. Kalau ragu, pakai Z-score.</small></div>',

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Kebocoran data — kesalahan mahal yang halus</span>' +
        '<p>Hitung μ dan σ <strong>hanya dari data latih</strong>, lalu pakai angka yang sama itu untuk ' +
        'menskalakan data uji. Kalau kamu menghitungnya dari seluruh data sebelum dibagi, informasi dari data uji ' +
        'sudah bocor ke proses latih, dan skormu bohong.</p></div>',

        {
          nama: 'skala-yang-benar.py',
          kode:
'import numpy as np\n' +
'\n' +
'data = np.array([[10., 1000.], [20., 3000.], [30., 2000.],\n' +
'                 [40., 5000.], [50., 4000.], [60., 9000.]])\n' +
'latih, uji = data[:4], data[4:]\n' +
'\n' +
'# BENAR: statistik diambil dari data latih saja\n' +
'mu, sigma = latih.mean(axis=0), latih.std(axis=0)\n' +
'latih_z = (latih - mu) / sigma\n' +
'uji_z   = (uji  - mu) / sigma      # pakai mu & sigma yang sama\n' +
'\n' +
'print("mu   dari data latih:", np.round(mu, 2))\n' +
'print("sigma dari data latih:", np.round(sigma, 2))\n' +
'print("\\nlatih setelah diskalakan:\\n", np.round(latih_z, 3))\n' +
'print("\\nuji setelah diskalakan:\\n", np.round(uji_z, 3))\n' +
'print("\\nWajar kalau data uji tidak persis rata-rata 0 — memang begitu seharusnya.")'
        },

        '<hr>',
        '<h3>Ringkasan satu layar</h3>',
        '<ul>' +
        '<li>ML = menemukan aturan dari (data + jawaban), bukan menuliskannya sendiri.</li>' +
        '<li>Empat langkah pelatihan: tebak → ukur rugi → cari gradien → geser parameter.</li>' +
        '<li>Supervised butuh label; unsupervised tidak. Regresi menebak angka; klasifikasi menebak kelas.</li>' +
        '<li>Learning rate kebesaran → meledak. Kekecilan → tidak sampai.</li>' +
        '<li>Algoritma berbasis jarak wajib pakai fitur yang sudah diskalakan.</li>' +
        '<li>Akurasi menyesatkan pada data timpang — pakai presisi, recall, F1.</li>' +
        '<li>Galat latih kecil + galat uji besar = overfitting. Statistik penskalaan diambil dari data latih saja.</li>' +
        '</ul>'
      ]
    }
  ],

  /* ============================================================
     LATIHAN
     ============================================================ */
  latihan: [

    {
      id: 'statistik-dasar',
      judul: 'Statistik & normalisasi',
      tingkat: 'Pemanasan',
      soal:
        '<p>Sebelum menyentuh model apa pun, kamu harus bisa mengurus angka mentah. ' +
        'Tulis tiga fungsi berikut <strong>tanpa memakai NumPy</strong> — supaya rumusnya benar-benar lewat tanganmu.</p>' +
        '<ul>' +
        '<li><code>rata_rata(data)</code> → rata-rata aritmetik.</li>' +
        '<li><code>simpangan_baku(data)</code> → simpangan baku <em>populasi</em>, yaitu pembaginya <code>n</code>, bukan <code>n-1</code>.</li>' +
        '<li><code>normalisasi(data)</code> → daftar baru berisi z-score: <code>(x - rata) / simpangan</code>. ' +
        'Kalau simpangannya 0, kembalikan daftar berisi <code>0.0</code> semua (jangan sampai dibagi nol).</li>' +
        '</ul>' +
        '<h2>Contoh</h2>' +
        '<pre><code>rata_rata([1, 2, 3, 4])       -> 2.5\n' +
        'simpangan_baku([2, 4, 4, 4, 5, 5, 7, 9])  -> 2.0\n' +
        'normalisasi([10, 10, 10])     -> [0.0, 0.0, 0.0]</code></pre>',
      petunjuk: [
        '<p>Simpangan baku populasi: akar dari rata-rata selisih kuadrat terhadap rata-rata.</p>' +
        '<pre><code>σ = sqrt( Σ(xᵢ − μ)² / n )</code></pre>',
        '<p>Akar kuadrat bisa dengan <code>x ** 0.5</code> — tidak perlu <code>import math</code> ' +
        'walaupun boleh saja. Untuk membuat daftar baru, list comprehension paling ringkas: ' +
        '<code>[(x - m) / s for x in data]</code>.</p>'
      ],
      awal:
'def rata_rata(data):\n' +
'    # TODO: jumlahkan lalu bagi banyaknya\n' +
'    pass\n' +
'\n' +
'\n' +
'def simpangan_baku(data):\n' +
'    # TODO: akar dari rata-rata (x - rata)^2\n' +
'    pass\n' +
'\n' +
'\n' +
'def normalisasi(data):\n' +
'    # TODO: ubah tiap nilai jadi (x - rata) / simpangan\n' +
'    # Hati-hati kalau simpangannya 0.\n' +
'    pass\n' +
'\n' +
'\n' +
'# Coba-coba sendiri di bawah ini (tidak diperiksa):\n' +
'print(rata_rata([1, 2, 3, 4]))\n' +
'print(simpangan_baku([2, 4, 4, 4, 5, 5, 7, 9]))\n' +
'print(normalisasi([10, 20, 30]))\n',
      kunci:
'def rata_rata(data):\n' +
'    return sum(data) / len(data)\n' +
'\n' +
'\n' +
'def simpangan_baku(data):\n' +
'    m = rata_rata(data)\n' +
'    ragam = sum((x - m) ** 2 for x in data) / len(data)\n' +
'    return ragam ** 0.5\n' +
'\n' +
'\n' +
'def normalisasi(data):\n' +
'    m = rata_rata(data)\n' +
'    s = simpangan_baku(data)\n' +
'    if s == 0:\n' +
'        return [0.0 for _ in data]\n' +
'    return [(x - m) / s for x in data]\n',
      uji: [
        { nama: 'rata_rata menghitung benar',
          kode: 'assert abs(rata_rata([1,2,3,4]) - 2.5) < 1e-9, "rata_rata([1,2,3,4]) seharusnya 2.5"\n' +
                'assert abs(rata_rata([5]) - 5) < 1e-9, "rata_rata([5]) seharusnya 5"\n' +
                'assert abs(rata_rata([-3, 3]) - 0) < 1e-9, "rata_rata([-3,3]) seharusnya 0"' },
        { nama: 'simpangan_baku memakai pembagi n (populasi)',
          kode: 'assert abs(simpangan_baku([2,4,4,4,5,5,7,9]) - 2.0) < 1e-9, "hasilnya seharusnya 2.0 - pastikan pembaginya n, bukan n-1"\n' +
                'assert abs(simpangan_baku([1,2,3,4,5]) - 1.4142135623730951) < 1e-9, "simpangan [1..5] seharusnya sqrt(2)"' },
        { nama: 'simpangan_baku data seragam bernilai 0',
          kode: 'assert abs(simpangan_baku([7,7,7,7]) - 0.0) < 1e-12, "semua nilai sama -> simpangannya 0"' },
        { nama: 'normalisasi menghasilkan rata 0 dan simpangan 1',
          kode: 'z = normalisasi([10, 20, 30, 40])\n' +
                'assert len(z) == 4, "panjang hasil harus sama dengan panjang masukan"\n' +
                'assert abs(sum(z)/4) < 1e-9, "rata-rata hasil normalisasi seharusnya 0"\n' +
                'assert abs((sum(v*v for v in z)/4) ** 0.5 - 1) < 1e-9, "simpangan hasil normalisasi seharusnya 1"' },
        { nama: 'normalisasi aman saat simpangannya nol',
          kode: 'z = normalisasi([5, 5, 5])\n' +
                'assert z == [0.0, 0.0, 0.0] or all(abs(v) < 1e-12 for v in z), "kalau simpangan 0, kembalikan nol semua - jangan membagi nol"' },
        { nama: 'masukan asli tidak diubah',
          kode: 'asli = [1, 2, 3]\nsalinan = list(asli)\nnormalisasi(asli)\n' +
                'assert asli == salinan, "jangan mengubah list masukan; buat list baru"' }
      ]
    },

    {
      id: 'bagi-data',
      judul: 'Membagi data latih & uji',
      tingkat: 'Pemanasan',
      soal:
        '<p>Menilai model dengan data yang dipakai melatihnya = ujian dengan soal bocor. ' +
        'Jadi hal pertama yang dilakukan siapa pun sebelum melatih adalah membagi data.</p>' +
        '<p>Tulis <code>bagi_data(X, y, porsi_uji=0.2)</code> yang mengembalikan ' +
        '<strong>empat</strong> nilai berurutan: <code>X_latih, X_uji, y_latih, y_uji</code>.</p>' +
        '<p>Aturannya sengaja dibuat pasti (tanpa pengacakan) supaya hasilnya bisa diperiksa:</p>' +
        '<ul>' +
        '<li>Banyaknya data uji = <code>int(len(X) * porsi_uji)</code>.</li>' +
        '<li>Data uji diambil dari <strong>bagian belakang</strong>, sisanya jadi data latih.</li>' +
        '<li><code>y</code> harus ikut terbagi persis sama dengan <code>X</code>.</li>' +
        '</ul>' +
        '<h2>Contoh</h2>' +
        '<pre><code>X = [[1],[2],[3],[4],[5],[6],[7],[8],[9],[10]]\n' +
        'y = [0,0,0,0,0,1,1,1,1,1]\n' +
        'bagi_data(X, y, 0.3)\n' +
        '# X_latih = 7 baris pertama, X_uji = 3 baris terakhir\n' +
        '# y_latih = [0,0,0,0,0,1,1],  y_uji = [1,1,1]</code></pre>',
      petunjuk: [
        '<p>Potongan list (<em>slicing</em>) sudah cukup. Kalau <code>n_uji = 3</code> dan panjangnya 10, ' +
        'maka <code>X[:7]</code> untuk latih dan <code>X[7:]</code> untuk uji. Angka 7 itu ' +
        '<code>len(X) - n_uji</code>.</p>',
        '<p>Mengembalikan empat nilai sekaligus di Python: <code>return a, b, c, d</code>. ' +
        'Pemanggilnya menerima dengan <code>p, q, r, s = bagi_data(...)</code>.</p>'
      ],
      awal:
'def bagi_data(X, y, porsi_uji=0.2):\n' +
'    """Kembalikan X_latih, X_uji, y_latih, y_uji."""\n' +
'    # TODO: hitung berapa banyak data uji\n' +
'    # TODO: potong dari belakang\n' +
'    pass\n' +
'\n' +
'\n' +
'X = [[1], [2], [3], [4], [5], [6], [7], [8], [9], [10]]\n' +
'y = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1]\n' +
'\n' +
'Xl, Xu, yl, yu = bagi_data(X, y, 0.3)\n' +
'print("latih:", len(Xl), "baris ->", yl)\n' +
'print("uji  :", len(Xu), "baris ->", yu)\n',
      kunci:
'def bagi_data(X, y, porsi_uji=0.2):\n' +
'    n_uji = int(len(X) * porsi_uji)\n' +
'    batas = len(X) - n_uji\n' +
'    return X[:batas], X[batas:], y[:batas], y[batas:]\n',
      uji: [
        { nama: 'jumlah baris latih dan uji benar',
          kode: 'X = [[i] for i in range(10)]; y = list(range(10))\n' +
                'a, b, c, d = bagi_data(X, y, 0.3)\n' +
                'assert len(a) == 7 and len(b) == 3, "untuk 10 data & porsi 0.3, harusnya 7 latih dan 3 uji"' },
        { nama: 'urutannya benar: uji diambil dari belakang',
          kode: 'X = [[i] for i in range(10)]; y = list(range(10))\n' +
                'a, b, c, d = bagi_data(X, y, 0.3)\n' +
                'assert b == [[7],[8],[9]], "data uji harus 3 baris TERAKHIR"\n' +
                'assert a == [[i] for i in range(7)], "data latih harus bagian depan"' },
        { nama: 'y ikut terbagi sejalan dengan X',
          kode: 'X = [[i] for i in range(10)]; y = [i*10 for i in range(10)]\n' +
                'a, b, c, d = bagi_data(X, y, 0.2)\n' +
                'assert d == [80, 90], "y_uji harus sejajar dengan X_uji"\n' +
                'assert c == [0,10,20,30,40,50,60,70], "y_latih harus sejajar dengan X_latih"' },
        { nama: 'porsi bawaan 0.2 dipakai kalau tidak disebut',
          kode: 'X = [[i] for i in range(20)]; y = list(range(20))\n' +
                'a, b, c, d = bagi_data(X, y)\n' +
                'assert len(b) == 4, "tanpa argumen ketiga, porsi_uji harus 0.2 (20 data -> 4 uji)"' },
        { nama: 'pembulatan ke bawah saat hasilnya pecahan',
          kode: 'X = [[i] for i in range(7)]; y = list(range(7))\n' +
                'a, b, c, d = bagi_data(X, y, 0.3)\n' +
                'assert len(b) == 2, "7 * 0.3 = 2.1 -> int() memotong jadi 2"' }
      ]
    },

    {
      id: 'regresi-gd',
      judul: 'Latih garis dengan gradient descent',
      tingkat: 'Sedang',
      soal:
        '<p>Sekarang inti dari segalanya. Tulis <code>latih(x, y, laju=0.01, langkah=1000)</code> ' +
        'yang mencari <code>w</code> dan <code>b</code> untuk model <code>ŷ = w·x + b</code> ' +
        'lewat gradient descent, lalu mengembalikan <code>(w, b)</code>.</p>' +
        '<p>Ketentuannya:</p>' +
        '<ul>' +
        '<li>Mulai dari <code>w = 0.0</code> dan <code>b = 0.0</code>.</li>' +
        '<li>Fungsi kerugiannya MSE: <code>(1/n)·Σ(ŷᵢ − yᵢ)²</code>.</li>' +
        '<li>Perbarui <strong>keduanya bersamaan</strong> di tiap langkah, memakai gradien yang dihitung ' +
        'dari nilai <code>w</code> dan <code>b</code> yang sama.</li>' +
        '</ul>' +
        '<h2>Gradiennya</h2>' +
        '<pre><code>galat = ŷ - y            # per data\n' +
        'dw = (2/n) * Σ(galat * x)\n' +
        'db = (2/n) * Σ(galat)\n\n' +
        'w = w - laju * dw\n' +
        'b = b - laju * db</code></pre>' +
        '<p>Boleh pakai NumPy, boleh <code>for</code> biasa — dua-duanya diterima.</p>' +
        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Awas</span>' +
        '<p>Kalau kamu memperbarui <code>w</code> dulu lalu memakai <code>w</code> yang <em>sudah berubah</em> ' +
        'untuk menghitung <code>db</code>, hasilnya akan meleset. Hitung <code>dw</code> dan <code>db</code> ' +
        'dulu keduanya, baru perbarui.</p></div>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Kerangkanya:</p><pre><code>w, b = 0.0, 0.0\nn = len(x)\nfor _ in range(langkah):\n' +
        '    y_topi = [w * xi + b for xi in x]\n    ...hitung dw dan db...\n    w -= laju * dw\n    b -= laju * db\nreturn w, b</code></pre>',
        '<p>Versi NumPy jauh lebih ringkas — pastikan <code>x</code> dan <code>y</code> diubah dulu ' +
        'jadi array supaya operasinya elementwise:</p>' +
        '<pre><code>x = np.asarray(x, dtype=float)\ny = np.asarray(y, dtype=float)\n' +
        'galat = w * x + b - y\ndw = 2 * np.mean(galat * x)\ndb = 2 * np.mean(galat)</code></pre>',
        '<p>Kalau hasilnya <code>nan</code>: lajunya kebesaran. Kalau hasilnya masih jauh dari target: ' +
        'langkahnya kurang banyak, atau kamu lupa tanda minus pada pembaruan.</p>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def latih(x, y, laju=0.01, langkah=1000):\n' +
'    """Cari w dan b terbaik untuk y = w*x + b. Kembalikan (w, b)."""\n' +
'    x = np.asarray(x, dtype=float)\n' +
'    y = np.asarray(y, dtype=float)\n' +
'\n' +
'    w, b = 0.0, 0.0\n' +
'    # TODO: ulangi sebanyak "langkah" kali\n' +
'    #   1. hitung tebakan\n' +
'    #   2. hitung galat = tebakan - y\n' +
'    #   3. hitung dw dan db\n' +
'    #   4. perbarui w dan b\n' +
'\n' +
'    return w, b\n' +
'\n' +
'\n' +
'# Coba: data ini persis mengikuti y = 3x + 2\n' +
'x = [0, 1, 2, 3, 4, 5]\n' +
'y = [2, 5, 8, 11, 14, 17]\n' +
'w, b = latih(x, y, laju=0.02, langkah=3000)\n' +
'print("w =", round(w, 4), " b =", round(b, 4), " (target: 3 dan 2)")\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def latih(x, y, laju=0.01, langkah=1000):\n' +
'    x = np.asarray(x, dtype=float)\n' +
'    y = np.asarray(y, dtype=float)\n' +
'    w, b = 0.0, 0.0\n' +
'\n' +
'    for _ in range(langkah):\n' +
'        galat = w * x + b - y\n' +
'        dw = 2 * np.mean(galat * x)\n' +
'        db = 2 * np.mean(galat)\n' +
'        w -= laju * dw\n' +
'        b -= laju * db\n' +
'\n' +
'    return float(w), float(b)\n',
      uji: [
        { nama: 'menemukan y = 3x + 2',
          kode: 'w, b = latih([0,1,2,3,4,5], [2,5,8,11,14,17], laju=0.02, langkah=4000)\n' +
                'assert abs(float(w) - 3) < 0.05, f"w seharusnya mendekati 3, dapatnya {float(w):.4f}"\n' +
                'assert abs(float(b) - 2) < 0.05, f"b seharusnya mendekati 2, dapatnya {float(b):.4f}"' },
        { nama: 'menemukan garis dengan kemiringan negatif',
          kode: 'w, b = latih([0,1,2,3,4,5,6], [10,8,6,4,2,0,-2], laju=0.02, langkah=4000)\n' +
                'assert abs(float(w) + 2) < 0.05, f"w seharusnya mendekati -2, dapatnya {float(w):.4f}"\n' +
                'assert abs(float(b) - 10) < 0.05, f"b seharusnya mendekati 10, dapatnya {float(b):.4f}"' },
        { nama: 'mulai dari nol: 0 langkah harus mengembalikan (0, 0)',
          kode: 'w, b = latih([1,2,3], [5,7,9], laju=0.01, langkah=0)\n' +
                'assert abs(float(w)) < 1e-12 and abs(float(b)) < 1e-12, "dengan langkah=0, w dan b harus masih 0.0"' },
        { nama: 'kerugian benar-benar turun selama pelatihan',
          kode: 'import numpy as np\n' +
                'xs = np.array([1.,2.,3.,4.]); ys = np.array([3.,5.,7.,9.])\n' +
                'w1, b1 = latih(xs, ys, laju=0.01, langkah=10)\n' +
                'w2, b2 = latih(xs, ys, laju=0.01, langkah=400)\n' +
                'r1 = np.mean((w1*xs + b1 - ys)**2); r2 = np.mean((w2*xs + b2 - ys)**2)\n' +
                'assert r2 < r1, "MSE setelah 400 langkah harus lebih kecil daripada setelah 10 langkah"' },
        { nama: 'menghormati argumen laju',
          kode: 'import numpy as np\n' +
                'xs = [1.,2.,3.,4.]; ys = [3.,5.,7.,9.]\n' +
                'wa, _ = latih(xs, ys, laju=0.001, langkah=20)\n' +
                'wb, _ = latih(xs, ys, laju=0.02, langkah=20)\n' +
                'assert abs(float(wb)) > abs(float(wa)), "laju yang lebih besar harus menggerakkan w lebih jauh - pastikan argumen laju benar-benar dipakai"' }
      ]
    },

    {
      id: 'knn-sendiri',
      judul: 'Bangun k-NN sendiri',
      tingkat: 'Sedang',
      soal:
        '<p>Buat dua fungsi:</p>' +
        '<ul>' +
        '<li><code>jarak(a, b)</code> — jarak Euclidean antara dua titik (masing-masing berupa list angka ' +
        'dengan panjang sama).</li>' +
        '<li><code>knn(X_latih, y_latih, titik, k=3)</code> — kembalikan label hasil suara terbanyak ' +
        'dari <code>k</code> tetangga terdekat.</li>' +
        '</ul>' +
        '<h2>Aturan tambahan</h2>' +
        '<ul>' +
        '<li>Kalau ada dua label yang jumlah suaranya sama, pilih <strong>label yang lebih kecil</strong> ' +
        '(supaya hasilnya pasti dan bisa diperiksa).</li>' +
        '<li>Kalau <code>k</code> lebih besar dari jumlah data, pakai semua data saja.</li>' +
        '</ul>' +
        '<h2>Contoh</h2>' +
        '<pre><code>X = [[1,1], [2,2], [8,8], [9,9]]\n' +
        'y = [0, 0, 1, 1]\n' +
        'knn(X, y, [1.5, 1.5], k=3)   -> 0\n' +
        'knn(X, y, [8.5, 8.5], k=1)   -> 1</code></pre>',
      petunjuk: [
        '<p>Susun dulu daftar pasangan <code>(jarak, label)</code> untuk semua data latih, ' +
        'lalu urutkan: <code>pasangan.sort()</code>. Python mengurutkan tuple berdasarkan elemen pertama dulu.</p>',
        '<p>Menghitung suara tanpa <code>Counter</code>:</p>' +
        '<pre><code>suara = {}\nfor _, label in k_terdekat:\n    suara[label] = suara.get(label, 0) + 1</code></pre>',
        '<p>Untuk memilih pemenang dengan aturan "seri → label terkecil", urutkan isi kamusnya: ' +
        '<code>max(suara.items(), key=lambda p: (p[1], -p[0]))[0]</code>. ' +
        'Jumlah suara terbesar menang; kalau seri, label paling kecil yang menang karena tandanya dibalik.</p>'
      ],
      petunjukTambahan: null,
      awal:
'def jarak(a, b):\n' +
'    """Jarak Euclidean antara dua titik."""\n' +
'    # TODO: akar dari jumlah selisih kuadrat\n' +
'    pass\n' +
'\n' +
'\n' +
'def knn(X_latih, y_latih, titik, k=3):\n' +
'    """Label hasil suara terbanyak dari k tetangga terdekat."""\n' +
'    # TODO 1: hitung jarak titik ke setiap data latih\n' +
'    # TODO 2: urutkan, ambil k yang terdekat\n' +
'    # TODO 3: hitung suara, kembalikan yang terbanyak\n' +
'    #         (kalau seri, pilih label terkecil)\n' +
'    pass\n' +
'\n' +
'\n' +
'X = [[1, 1], [2, 2], [8, 8], [9, 9]]\n' +
'y = [0, 0, 1, 1]\n' +
'print(jarak([0, 0], [3, 4]))        # 5.0\n' +
'print(knn(X, y, [1.5, 1.5], k=3))   # 0\n',
      kunci:
'def jarak(a, b):\n' +
'    return sum((ai - bi) ** 2 for ai, bi in zip(a, b)) ** 0.5\n' +
'\n' +
'\n' +
'def knn(X_latih, y_latih, titik, k=3):\n' +
'    pasangan = sorted((jarak(x, titik), label) for x, label in zip(X_latih, y_latih))\n' +
'    tetangga = pasangan[:min(k, len(pasangan))]\n' +
'\n' +
'    suara = {}\n' +
'    for _, label in tetangga:\n' +
'        suara[label] = suara.get(label, 0) + 1\n' +
'\n' +
'    return max(suara.items(), key=lambda p: (p[1], -p[0]))[0]\n',
      uji: [
        { nama: 'jarak Euclidean benar',
          kode: 'assert abs(jarak([0,0], [3,4]) - 5.0) < 1e-9, "jarak (0,0)-(3,4) seharusnya 5.0"\n' +
                'assert abs(jarak([1,2,3], [1,2,3]) - 0.0) < 1e-12, "jarak titik ke dirinya sendiri = 0"\n' +
                'assert abs(jarak([1,1,1,1], [2,2,2,2]) - 2.0) < 1e-9, "harus jalan untuk berapa pun dimensinya"' },
        { nama: 'k=1 memilih tetangga paling dekat',
          kode: 'X = [[1,1],[2,2],[8,8],[9,9]]; y = [0,0,1,1]\n' +
                'assert knn(X, y, [8.4, 8.4], k=1) == 1, "titik dekat (8,8) harusnya berlabel 1"\n' +
                'assert knn(X, y, [1.1, 1.1], k=1) == 0, "titik dekat (1,1) harusnya berlabel 0"' },
        { nama: 'suara mayoritas dari k tetangga',
          kode: 'X = [[0,0],[0,1],[0,2],[10,10],[10,11]]; y = [0,0,0,1,1]\n' +
                'assert knn(X, y, [0.5, 1.0], k=3) == 0, "3 tetangga terdekat semuanya berlabel 0"\n' +
                'assert knn(X, y, [9.5, 10.5], k=3) == 1, "2 dari 3 tetangga terdekat berlabel 1"' },
        { nama: 'k lebih besar dari jumlah data tetap aman',
          kode: 'X = [[0,0],[1,1],[2,2]]; y = [1,1,0]\n' +
                'assert knn(X, y, [0,0], k=99) == 1, "kalau k melebihi jumlah data, pakai semua data (2 suara untuk 1, 1 suara untuk 0)"' },
        { nama: 'seri dimenangkan label terkecil',
          kode: 'X = [[0,0],[4,0]]; y = [1, 0]\n' +
                'assert knn(X, y, [2,0], k=2) == 0, "1 lawan 1 -> pilih label terkecil, yaitu 0"' },
        { nama: 'jalan untuk data lebih dari dua fitur',
          kode: 'X = [[1,1,1],[1,1,2],[9,9,9],[9,9,8]]; y = [5,5,7,7]\n' +
                'assert knn(X, y, [1,1,1.4], k=3) == 5, "harus tetap benar untuk 3 fitur"' }
      ]
    },

    {
      id: 'metrik-klasifikasi',
      judul: 'Presisi, recall, dan F1',
      tingkat: 'Sedang',
      soal:
        '<p>Ini soal yang paling sering muncul dalam bentuk apa pun — hitung tangan, pilihan ganda, atau koding. ' +
        'Buat empat fungsi untuk klasifikasi biner (label <code>1</code> = positif, <code>0</code> = negatif):</p>' +
        '<ul>' +
        '<li><code>matriks_bingung(asli, prediksi)</code> → tuple <code>(TP, FP, FN, TN)</code>.</li>' +
        '<li><code>presisi(asli, prediksi)</code> → <code>TP / (TP + FP)</code>.</li>' +
        '<li><code>recall(asli, prediksi)</code> → <code>TP / (TP + FN)</code>.</li>' +
        '<li><code>f1(asli, prediksi)</code> → <code>2·P·R / (P + R)</code>.</li>' +
        '</ul>' +
        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Pembagian nol</span>' +
        '<p>Kalau penyebutnya 0, kembalikan <code>0.0</code>. Ini bukan sekadar formalitas: ' +
        'model yang tidak pernah menebak positif punya TP+FP = 0, dan itu kasus nyata.</p></div>' +
        '<h2>Contoh</h2>' +
        '<pre><code>asli     = [1, 1, 1, 0, 0, 0]\n' +
        'prediksi = [1, 1, 0, 1, 0, 0]\n\n' +
        'matriks_bingung(asli, prediksi)  -> (2, 1, 1, 2)\n' +
        'presisi(...)  -> 0.666...\n' +
        'recall(...)   -> 0.666...</code></pre>',
      petunjuk: [
        '<p>Satu perulangan sudah cukup untuk menghitung keempatnya:</p>' +
        '<pre><code>for a, p in zip(asli, prediksi):\n' +
        '    if a == 1 and p == 1: TP += 1\n' +
        '    elif a == 0 and p == 1: FP += 1\n' +
        '    elif a == 1 and p == 0: FN += 1\n' +
        '    else: TN += 1</code></pre>',
        '<p>Ingat artinya: huruf kedua = tebakan model, huruf pertama = benar/salahnya model. ' +
        '<strong>FN</strong> = model bilang Negatif dan model salah → aslinya positif tapi kelewat.</p>',
        '<p>Pakai ulang fungsi yang sudah kamu tulis. <code>presisi</code> tinggal memanggil ' +
        '<code>matriks_bingung</code>, dan <code>f1</code> tinggal memanggil <code>presisi</code> ' +
        'dan <code>recall</code>. Jangan menghitung ulang dari awal.</p>'
      ],
      awal:
'def matriks_bingung(asli, prediksi):\n' +
'    """Kembalikan (TP, FP, FN, TN)."""\n' +
'    TP = FP = FN = TN = 0\n' +
'    # TODO: telusuri pasangan (asli, prediksi) dan hitung\n' +
'    return TP, FP, FN, TN\n' +
'\n' +
'\n' +
'def presisi(asli, prediksi):\n' +
'    # TODO: TP / (TP + FP), atau 0.0 kalau penyebutnya nol\n' +
'    pass\n' +
'\n' +
'\n' +
'def recall(asli, prediksi):\n' +
'    # TODO: TP / (TP + FN), atau 0.0 kalau penyebutnya nol\n' +
'    pass\n' +
'\n' +
'\n' +
'def f1(asli, prediksi):\n' +
'    # TODO: rata-rata harmonik presisi dan recall\n' +
'    pass\n' +
'\n' +
'\n' +
'asli     = [1, 1, 1, 0, 0, 0]\n' +
'prediksi = [1, 1, 0, 1, 0, 0]\n' +
'print("TP,FP,FN,TN =", matriks_bingung(asli, prediksi))\n' +
'print("presisi =", presisi(asli, prediksi))\n' +
'print("recall  =", recall(asli, prediksi))\n' +
'print("F1      =", f1(asli, prediksi))\n',
      kunci:
'def matriks_bingung(asli, prediksi):\n' +
'    TP = FP = FN = TN = 0\n' +
'    for a, p in zip(asli, prediksi):\n' +
'        if a == 1 and p == 1:\n' +
'            TP += 1\n' +
'        elif a == 0 and p == 1:\n' +
'            FP += 1\n' +
'        elif a == 1 and p == 0:\n' +
'            FN += 1\n' +
'        else:\n' +
'            TN += 1\n' +
'    return TP, FP, FN, TN\n' +
'\n' +
'\n' +
'def presisi(asli, prediksi):\n' +
'    TP, FP, _, _ = matriks_bingung(asli, prediksi)\n' +
'    return TP / (TP + FP) if TP + FP else 0.0\n' +
'\n' +
'\n' +
'def recall(asli, prediksi):\n' +
'    TP, _, FN, _ = matriks_bingung(asli, prediksi)\n' +
'    return TP / (TP + FN) if TP + FN else 0.0\n' +
'\n' +
'\n' +
'def f1(asli, prediksi):\n' +
'    p = presisi(asli, prediksi)\n' +
'    r = recall(asli, prediksi)\n' +
'    return 2 * p * r / (p + r) if p + r else 0.0\n',
      uji: [
        { nama: 'matriks kebingungan pada contoh soal',
          kode: 'a = [1,1,1,0,0,0]; p = [1,1,0,1,0,0]\n' +
                'assert tuple(matriks_bingung(a, p)) == (2,1,1,2), f"seharusnya (2,1,1,2), dapatnya {tuple(matriks_bingung(a,p))}"' },
        { nama: 'TP, FP, FN, TN tidak tertukar posisinya',
          kode: 'a = [1,1,1,1,0]; p = [1,0,0,0,1]\n' +
                'assert tuple(matriks_bingung(a, p)) == (1,1,3,0), f"seharusnya (1,1,3,0) - cek jangan sampai FP dan FN tertukar; dapatnya {tuple(matriks_bingung(a,p))}"' },
        { nama: 'presisi dan recall benar',
          kode: 'a = [1,1,1,0,0,0]; p = [1,1,0,1,0,0]\n' +
                'assert abs(presisi(a,p) - 2/3) < 1e-9, "presisi = TP/(TP+FP) = 2/3"\n' +
                'assert abs(recall(a,p) - 2/3) < 1e-9, "recall = TP/(TP+FN) = 2/3"' },
        { nama: 'F1 memakai rata-rata harmonik, bukan rata-rata biasa',
          kode: 'a = [1,1,1,1,0,0,0,0]; p = [1,0,0,0,0,0,0,0]\n' +
                'assert abs(presisi(a,p) - 1.0) < 1e-9, "presisi harusnya 1.0"\n' +
                'assert abs(recall(a,p) - 0.25) < 1e-9, "recall harusnya 0.25"\n' +
                'assert abs(f1(a,p) - 0.4) < 1e-9, "F1 harusnya 0.4 (rata-rata biasa akan memberi 0.625 - itu salah)"' },
        { nama: 'model yang tak pernah menebak positif tidak error',
          kode: 'a = [1,1,0,0]; p = [0,0,0,0]\n' +
                'assert presisi(a,p) == 0.0, "TP+FP = 0 -> kembalikan 0.0, jangan membagi nol"\n' +
                'assert recall(a,p) == 0.0, "tidak ada positif yang tertangkap -> recall 0.0"\n' +
                'assert f1(a,p) == 0.0, "F1 juga 0.0"' },
        { nama: 'prediksi sempurna memberi nilai 1.0',
          kode: 'a = [1,0,1,1,0]; p = [1,0,1,1,0]\n' +
                'assert abs(presisi(a,p) - 1.0) < 1e-9 and abs(recall(a,p) - 1.0) < 1e-9 and abs(f1(a,p) - 1.0) < 1e-9, "semua benar -> ketiganya 1.0"' }
      ]
    },

    {
      id: 'kmeans-sendiri',
      judul: 'k-Means dari nol',
      tingkat: 'Menantang',
      soal:
        '<p>Terakhir, algoritma tak terbimbing. Tulis <code>kmeans(titik, pusat_awal, iterasi=10)</code> ' +
        'yang mengembalikan tuple <code>(pusat_akhir, anggota)</code>:</p>' +
        '<ul>' +
        '<li><code>pusat_akhir</code> — list berisi koordinat pusat, urutannya sama dengan <code>pusat_awal</code>.</li>' +
        '<li><code>anggota</code> — list bilangan bulat sepanjang <code>titik</code>, berisi indeks pusat ' +
        'yang menaungi tiap titik.</li>' +
        '</ul>' +
        '<h2>Algoritmanya</h2>' +
        '<p>Ulangi sebanyak <code>iterasi</code> kali:</p>' +
        '<ol>' +
        '<li><strong>Tugaskan</strong> — tiap titik ikut ke pusat terdekat (jarak Euclidean). ' +
        'Kalau jaraknya seri, pilih indeks pusat yang lebih kecil.</li>' +
        '<li><strong>Geser</strong> — tiap pusat pindah ke rata-rata anggotanya. ' +
        'Kalau sebuah pusat tidak punya anggota sama sekali, <em>biarkan di tempatnya</em>.</li>' +
        '</ol>' +
        '<p>Boleh berhenti lebih awal kalau pusatnya sudah tidak bergerak — tapi tidak wajib.</p>' +
        '<h2>Contoh</h2>' +
        '<pre><code>titik = [[1,1],[1.5,2],[8,8],[9,9]]\n' +
        'pusat_akhir, anggota = kmeans(titik, [[0,0],[10,10]], 10)\n' +
        '# anggota -> [0, 0, 1, 1]\n' +
        '# pusat_akhir -> [[1.25, 1.5], [8.5, 8.5]]</code></pre>',
      petunjuk: [
        '<p>Pecah jadi fungsi-fungsi kecil dulu — jauh lebih mudah didebug:</p>' +
        '<pre><code>def jarak(a, b):\n    return sum((x-y)**2 for x, y in zip(a, b)) ** 0.5\n\n' +
        'def pusat_terdekat(titik, pusat):\n    return min(range(len(pusat)), key=lambda i: jarak(titik, pusat[i]))</code></pre>' +
        '<p><code>min</code> dengan <code>key</code> otomatis mengembalikan indeks pertama saat seri — ' +
        'jadi aturan tie-break-nya sudah terpenuhi gratis.</p>',
        '<p>Menghitung rata-rata sekelompok titik berdimensi apa pun:</p>' +
        '<pre><code>kelompok = [titik[i] for i in range(len(titik)) if anggota[i] == c]\n' +
        'if kelompok:\n    pusat[c] = [sum(nilai)/len(kelompok) for nilai in zip(*kelompok)]</code></pre>' +
        '<p><code>zip(*kelompok)</code> membalik baris jadi kolom — trik yang sangat berguna.</p>',
        '<p>Kerangka lengkapnya:</p>' +
        '<pre><code>pusat = [list(p) for p in pusat_awal]   # salin, jangan ubah aslinya\n' +
        'anggota = [0] * len(titik)\n' +
        'for _ in range(iterasi):\n' +
        '    anggota = [pusat_terdekat(t, pusat) for t in titik]\n' +
        '    for c in range(len(pusat)):\n        ...geser...\n' +
        'return pusat, anggota</code></pre>'
      ],
      awal:
'def jarak(a, b):\n' +
'    return sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5\n' +
'\n' +
'\n' +
'def kmeans(titik, pusat_awal, iterasi=10):\n' +
'    """Kembalikan (pusat_akhir, anggota)."""\n' +
'    pusat = [list(p) for p in pusat_awal]   # disalin supaya aslinya tidak berubah\n' +
'    anggota = [0] * len(titik)\n' +
'\n' +
'    for _ in range(iterasi):\n' +
'        # TODO 1: tugaskan tiap titik ke pusat terdekat\n' +
'        # TODO 2: geser tiap pusat ke rata-rata anggotanya\n' +
'        #         (pusat tanpa anggota dibiarkan saja)\n' +
'        pass\n' +
'\n' +
'    return pusat, anggota\n' +
'\n' +
'\n' +
'titik = [[1, 1], [1.5, 2], [8, 8], [9, 9]]\n' +
'pusat, anggota = kmeans(titik, [[0, 0], [10, 10]], 10)\n' +
'print("pusat  :", pusat)\n' +
'print("anggota:", anggota)\n',
      kunci:
'def jarak(a, b):\n' +
'    return sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5\n' +
'\n' +
'\n' +
'def kmeans(titik, pusat_awal, iterasi=10):\n' +
'    pusat = [list(p) for p in pusat_awal]\n' +
'    anggota = [0] * len(titik)\n' +
'\n' +
'    for _ in range(iterasi):\n' +
'        # 1. tugaskan\n' +
'        anggota = [min(range(len(pusat)), key=lambda i: jarak(t, pusat[i]))\n' +
'                   for t in titik]\n' +
'\n' +
'        # 2. geser\n' +
'        pusat_baru = []\n' +
'        for c in range(len(pusat)):\n' +
'            kelompok = [titik[i] for i in range(len(titik)) if anggota[i] == c]\n' +
'            if kelompok:\n' +
'                pusat_baru.append([sum(nilai) / len(kelompok) for nilai in zip(*kelompok)])\n' +
'            else:\n' +
'                pusat_baru.append(list(pusat[c]))\n' +
'\n' +
'        if pusat_baru == pusat:\n' +
'            break\n' +
'        pusat = pusat_baru\n' +
'\n' +
'    return pusat, anggota\n',
      uji: [
        { nama: 'dua gumpalan terpisah dengan benar',
          kode: 'p, a = kmeans([[1,1],[1.5,2],[8,8],[9,9]], [[0,0],[10,10]], 10)\n' +
                'assert list(a) == [0,0,1,1], f"anggota seharusnya [0,0,1,1], dapatnya {list(a)}"' },
        { nama: 'pusat pindah ke rata-rata anggotanya',
          kode: 'p, a = kmeans([[1,1],[1.5,2],[8,8],[9,9]], [[0,0],[10,10]], 10)\n' +
                'assert abs(p[0][0] - 1.25) < 1e-9 and abs(p[0][1] - 1.5) < 1e-9, f"pusat 0 seharusnya [1.25, 1.5], dapatnya {p[0]}"\n' +
                'assert abs(p[1][0] - 8.5) < 1e-9 and abs(p[1][1] - 8.5) < 1e-9, f"pusat 1 seharusnya [8.5, 8.5], dapatnya {p[1]}"' },
        { nama: 'satu iterasi memang cuma satu putaran',
          kode: 'p, a = kmeans([[0,0],[10,0]], [[1,0],[9,0]], 1)\n' +
                'assert list(a) == [0,1], "penugasan setelah 1 iterasi seharusnya [0,1]"\n' +
                'assert abs(p[0][0] - 0) < 1e-9 and abs(p[1][0] - 10) < 1e-9, f"setelah 1 iterasi pusat harus sudah bergeser ke [0,0] dan [10,0], dapatnya {p}"' },
        { nama: 'pusat tanpa anggota tidak bergerak',
          kode: 'p, a = kmeans([[0,0],[0,1]], [[0,0.5],[100,100]], 5)\n' +
                'assert list(a) == [0,0], "kedua titik jelas lebih dekat ke pusat 0"\n' +
                'assert abs(p[1][0] - 100) < 1e-9 and abs(p[1][1] - 100) < 1e-9, f"pusat kosong harus dibiarkan di [100,100], dapatnya {p[1]}"' },
        { nama: 'pusat_awal yang dikirim tidak ikut berubah',
          kode: 'awal = [[0,0],[10,10]]\nsalinan = [list(x) for x in awal]\n' +
                'kmeans([[1,1],[9,9]], awal, 5)\n' +
                'assert awal == salinan, "jangan mengubah list pusat_awal milik pemanggil - salin dulu"' },
        { nama: 'jalan untuk tiga kelompok dan tiga dimensi',
          kode: 'titik = [[0,0,0],[0,0,1],[5,5,5],[5,5,6],[9,0,0],[9,0,1]]\n' +
                'p, a = kmeans(titik, [[0,0,0],[5,5,5],[9,0,0]], 15)\n' +
                'assert list(a) == [0,0,1,1,2,2], f"seharusnya [0,0,1,1,2,2], dapatnya {list(a)}"\n' +
                'assert abs(p[1][2] - 5.5) < 1e-9, "pusat kelompok tengah pada sumbu ke-3 seharusnya 5.5"' }
      ]
    }
  ]
});
