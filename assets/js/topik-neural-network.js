/* ============================================================
   TOPIK 2 — Artificial Neural Network & Deep Learning
   ============================================================ */

Modul.daftarkan({
  id: 'neural-network',
  judul: 'Neural Network & Deep Learning',
  judulPendek: 'Neural Network',
  warna: '#2E5D4B',
  perkiraanMenit: 65,
  kalimatSampul:
    'Dari satu perceptron sampai jaringan berlapis yang melatih dirinya sendiri. ' +
    'Backpropagation diturunkan pelan-pelan, lalu ditulis ulang dari nol pakai NumPy — tanpa TensorFlow, tanpa sihir.',
  ringkasan:
    'Bagian ini yang paling sering ditakuti karena kelihatan penuh rumus. Padahal isinya cuma aturan rantai turunan ' +
    'yang dipakai berulang-ulang. Kita bongkar sampai kamu bisa menulis sendiri jaringan yang menyelesaikan XOR.',

  bagian: [

    /* ---------------------------------------------------- */
    {
      id: 'perceptron',
      judul: 'Perceptron: satu neuron buatan',
      isi: [
        '<p>Neuron biologis menerima sinyal dari banyak neuron lain, menjumlahkannya, dan ' +
        '"menyala" kalau totalnya melewati ambang tertentu. Frank Rosenblatt menirunya pada 1958 ' +
        'dengan model yang sangat sederhana:</p>',

        '<div class="rumus">z = w₁x₁ + w₂x₂ + … + wₙxₙ + b &nbsp;&nbsp;→&nbsp;&nbsp; keluaran = f(z)' +
        '<small>z disebut <em>pre-activation</em> atau <em>logit</em>. f adalah fungsi aktivasi. ' +
        'b adalah <em>bias</em> — dia menggeser ambang menyala, dan tanpa dia neuronmu terpaksa selalu lewat titik nol.</small></div>',

        '<p>Perhatikan: <code>w·x + b</code> itu <strong>persis</strong> regresi linear dari topik sebelumnya. ' +
        'Satu-satunya tambahan adalah <code>f</code> di luarnya. Neural network bukan hal baru — ' +
        'dia tumpukan regresi linear yang diselingi fungsi tak-linear.</p>',

        {
          nama: 'perceptron.py',
          kode:
'import numpy as np\n' +
'\n' +
'# Gerbang AND: menyala hanya kalau dua-duanya 1\n' +
'X = np.array([[0,0], [0,1], [1,0], [1,1]])\n' +
'y = np.array([0, 0, 0, 1])\n' +
'\n' +
'w = np.zeros(2)\n' +
'b = 0.0\n' +
'laju = 0.1\n' +
'\n' +
'def langkah(z):\n' +
'    return 1 if z > 0 else 0\n' +
'\n' +
'for epoch in range(10):\n' +
'    salah = 0\n' +
'    for xi, target in zip(X, y):\n' +
'        tebak = langkah(np.dot(w, xi) + b)\n' +
'        galat = target - tebak\n' +
'        if galat != 0:\n' +
'            w += laju * galat * xi      # aturan perceptron\n' +
'            b += laju * galat\n' +
'            salah += 1\n' +
'    if salah == 0:\n' +
'        print(f"Selesai belajar di epoch {epoch}.")\n' +
'        break\n' +
'\n' +
'print("w =", np.round(w, 3), " b =", round(b, 3))\n' +
'for xi, target in zip(X, y):\n' +
'    print(f"  {xi} -> {langkah(np.dot(w, xi) + b)} (target {target})")'
        },

        '<h3>Batasnya: masalah XOR</h3>',
        '<p>Pada 1969 Minsky dan Papert menunjukkan hal yang membuat penelitian neural network mati suri ' +
        'selama belasan tahun: satu perceptron <strong>tidak akan pernah</strong> bisa belajar XOR.</p>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th>x₁</th><th>x₂</th><th>AND</th><th>OR</th><th>XOR</th></tr>' +
        '<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>' +
        '<tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>' +
        '<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>' +
        '<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>' +
        '</table></div>',

        '<p>Alasannya geometris. Satu perceptron cuma bisa menggambar <em>satu garis lurus</em> pemisah. ' +
        'Untuk AND dan OR, satu garis cukup. Untuk XOR — di mana titik yang harus berkelas 1 berada di dua sudut ' +
        'yang berseberangan diagonal — tidak ada satu pun garis lurus yang bisa memisahkannya. Coba gambar di kertas; ' +
        'kamu akan langsung yakin.</p>',

        {
          nama: 'xor-mustahil.py',
          kode:
'import numpy as np\n' +
'\n' +
'X = np.array([[0,0], [0,1], [1,0], [1,1]])\n' +
'y_xor = np.array([0, 1, 1, 0])\n' +
'\n' +
'w, b = np.zeros(2), 0.0\n' +
'for epoch in range(500):\n' +
'    for xi, t in zip(X, y_xor):\n' +
'        tebak = 1 if np.dot(w, xi) + b > 0 else 0\n' +
'        w += 0.1 * (t - tebak) * xi\n' +
'        b += 0.1 * (t - tebak)\n' +
'\n' +
'print("Setelah 500 epoch:")\n' +
'benar = 0\n' +
'for xi, t in zip(X, y_xor):\n' +
'    tebak = 1 if np.dot(w, xi) + b > 0 else 0\n' +
'    benar += (tebak == t)\n' +
'    print(f"  {xi} -> {tebak} (target {t})")\n' +
'print(f"\\nBenar {benar}/4. Selamanya akan mentok di 3/4 — bukan karena kurang lama dilatih,")\n' +
'print("tapi karena satu garis lurus memang tidak cukup untuk XOR.")'
        },

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Jalan keluarnya</span>' +
        '<p>Tumpuk neuronnya. Lapisan pertama menggambar beberapa garis; lapisan kedua menggabungkan hasilnya. ' +
        'Dua garis sudah lebih dari cukup untuk mengurung dua sudut diagonal. Itulah lahirnya ' +
        '<em>multilayer perceptron</em> — dan di situlah kata "deep" dalam deep learning berasal.</p></div>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'aktivasi',
      judul: 'Fungsi aktivasi: sumber semua kelenturan',
      isi: [
        '<p>Sebelum melihat daftarnya, pahami dulu <em>kenapa</em> harus ada. Ini pertanyaan favorit penguji.</p>',

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Kenapa aktivasi tak-linear itu wajib</span>' +
        '<p>Kalau semua lapisan linear, tumpukannya tetap linear. Buktinya satu baris: ' +
        'lapisan 1 menghasilkan <code>W₁x + b₁</code>, lapisan 2 menghasilkan ' +
        '<code>W₂(W₁x + b₁) + b₂</code> = <code>(W₂W₁)x + (W₂b₁ + b₂)</code> — yang bentuknya ' +
        'tetap <code>Wx + b</code>. Jaringan 100 lapisan tanpa aktivasi punya kekuatan yang sama persis ' +
        'dengan satu regresi linear. Aktivasi tak-linear-lah yang memecah keruntuhan itu.</p></div>',

        {
          nama: 'bukti-keruntuhan-linear.py',
          kode:
'import numpy as np\n' +
'rng = np.random.default_rng(0)\n' +
'\n' +
'W1, b1 = rng.normal(size=(4, 3)), rng.normal(size=4)\n' +
'W2, b2 = rng.normal(size=(2, 4)), rng.normal(size=2)\n' +
'x = rng.normal(size=3)\n' +
'\n' +
'# Dua lapisan tanpa aktivasi\n' +
'bertingkat = W2 @ (W1 @ x + b1) + b2\n' +
'\n' +
'# Satu lapisan setara\n' +
'W_gabung, b_gabung = W2 @ W1, W2 @ b1 + b2\n' +
'sekali = W_gabung @ x + b_gabung\n' +
'\n' +
'print("dua lapisan :", np.round(bertingkat, 6))\n' +
'print("satu lapisan:", np.round(sekali, 6))\n' +
'print("identik?    ", np.allclose(bertingkat, sekali))'
        },

        '<h3>Daftar yang perlu kamu kenal</h3>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Nama</th><th>Rumus</th><th>Rentang</th><th>Turunan</th><th>Dipakai di</th></tr>' +
        '<tr><td>Step</td><td>1 kalau z&gt;0</td><td>{0,1}</td><td>0 di mana-mana</td><td>Perceptron klasik saja — tidak bisa dilatih gradient descent</td></tr>' +
        '<tr><td>Sigmoid</td><td>1/(1+e⁻ᶻ)</td><td>(0, 1)</td><td>σ(1−σ)</td><td>Lapisan keluaran klasifikasi biner</td></tr>' +
        '<tr><td>Tanh</td><td>(eᶻ−e⁻ᶻ)/(eᶻ+e⁻ᶻ)</td><td>(−1, 1)</td><td>1 − tanh²</td><td>Lapisan tersembunyi RNN; lebih baik dari sigmoid karena berpusat nol</td></tr>' +
        '<tr><td>ReLU</td><td>max(0, z)</td><td>[0, ∞)</td><td>1 kalau z&gt;0, else 0</td><td><strong>Pilihan bawaan</strong> untuk lapisan tersembunyi</td></tr>' +
        '<tr><td>Leaky ReLU</td><td>max(0.01z, z)</td><td>(−∞, ∞)</td><td>1 atau 0.01</td><td>Kalau banyak neuron ReLU mati</td></tr>' +
        '<tr><td>Softmax</td><td>eᶻⁱ/Σeᶻʲ</td><td>(0,1), jumlah = 1</td><td>lihat catatan</td><td>Lapisan keluaran klasifikasi banyak kelas</td></tr>' +
        '</table></div>',

        {
          nama: 'aktivasi.py',
          kode:
'import numpy as np\n' +
'\n' +
'def sigmoid(z):  return 1 / (1 + np.exp(-z))\n' +
'def tanh(z):     return np.tanh(z)\n' +
'def relu(z):     return np.maximum(0, z)\n' +
'def leaky(z):    return np.where(z > 0, z, 0.01 * z)\n' +
'\n' +
'z = np.array([-3., -1., -0.1, 0., 0.1, 1., 3.])\n' +
'\n' +
'print("z       ", np.round(z, 2))\n' +
'print("sigmoid ", np.round(sigmoid(z), 3))\n' +
'print("tanh    ", np.round(tanh(z), 3))\n' +
'print("relu    ", np.round(relu(z), 3))\n' +
'print("leaky   ", np.round(leaky(z), 3))\n' +
'\n' +
'print("\\nTurunannya di titik-titik itu:")\n' +
'print("sigmoid\'", np.round(sigmoid(z) * (1 - sigmoid(z)), 4))\n' +
'print("tanh\'   ", np.round(1 - np.tanh(z) ** 2, 4))\n' +
'print("relu\'   ", np.where(z > 0, 1.0, 0.0))'
        },

        '<h3>Kenapa ReLU menang, padahal sigmoid lebih "cantik"</h3>',
        '<p>Lihat baris <code>sigmoid\'</code> di keluaran tadi. Nilai maksimumnya cuma <strong>0,25</strong>, ' +
        'dan cepat sekali menuju nol saat z menjauh dari 0. Sekarang bayangkan jaringan 10 lapisan: ' +
        'saat gradien dirambatkan mundur, dia dikalikan angka ≤0,25 sebanyak sepuluh kali.</p>',

        {
          nama: 'gradien-menghilang.py',
          kode:
'import numpy as np\n' +
'\n' +
'print("Gradien yang sampai ke lapisan paling awal:\\n")\n' +
'print("lapisan | lewat sigmoid (maks 0.25) | lewat ReLU (1.0)")\n' +
'g_sig, g_relu = 1.0, 1.0\n' +
'for lapis in range(1, 13):\n' +
'    g_sig *= 0.25\n' +
'    g_relu *= 1.0\n' +
'    if lapis % 2 == 0:\n' +
'        print(f"  {lapis:2d}    |      {g_sig:.3e}        |     {g_relu:.1f}")\n' +
'\n' +
'print("\\nDi lapisan ke-12, sinyal belajar lewat sigmoid tinggal seper-16-juta.")\n' +
'print("Lapisan awal praktis membeku. Inilah VANISHING GRADIENT.")'
        },

        '<ul>' +
        '<li><strong>ReLU</strong> menyalurkan gradien apa adanya (1) selama z positif, jadi tidak ada penyusutan.</li>' +
        '<li>Hitungannya juga sangat murah — cuma satu perbandingan, tanpa <code>exp</code>.</li>' +
        '<li>Harganya: <strong>dying ReLU</strong>. Kalau z sebuah neuron selalu negatif, gradiennya selalu 0 ' +
        'dan neuron itu mati permanen. Leaky ReLU menambal ini dengan menyisakan kemiringan kecil di sisi negatif.</li>' +
        '</ul>',

        '<h3>Softmax dan jebakan angka besar</h3>',
        '<p>Softmax mengubah sekumpulan skor bebas jadi peluang yang jumlahnya 1. Tapi ditulis apa adanya, ' +
        'dia gampang meledak: <code>exp(1000)</code> langsung <code>inf</code>.</p>',

        {
          nama: 'softmax-aman.py',
          kode:
'import numpy as np\n' +
'\n' +
'def softmax_naif(z):\n' +
'    e = np.exp(z)\n' +
'    return e / e.sum()\n' +
'\n' +
'def softmax_aman(z):\n' +
'    e = np.exp(z - np.max(z))   # kurangi nilai terbesar dulu\n' +
'    return e / e.sum()\n' +
'\n' +
'kecil = np.array([1.0, 2.0, 3.0])\n' +
'print("skor kecil, naif :", np.round(softmax_naif(kecil), 4))\n' +
'print("skor kecil, aman :", np.round(softmax_aman(kecil), 4))\n' +
'\n' +
'besar = np.array([1000.0, 1001.0, 1002.0])\n' +
'print("\\nskor besar, naif :", softmax_naif(besar))\n' +
'print("skor besar, aman :", np.round(softmax_aman(besar), 4))\n' +
'print("\\nHasilnya seharusnya identik dengan yang pertama - dan memang begitu,")\n' +
'print("karena mengurangi konstanta dari semua z tidak mengubah softmax sama sekali.")'
        },

        '<div class="sisip"><span class="sisip__tajuk">Kenapa boleh dikurangi</span>' +
        '<p>e^(zᵢ−c) / Σe^(zⱼ−c) = (e^zᵢ · e^−c) / (e^−c · Σe^zⱼ). Faktor e^−c ada di atas dan di bawah, ' +
        'jadi saling menghapus. Trik ini dipakai di semua pustaka deep learning sungguhan.</p></div>',

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Sigmoid atau softmax di keluaran?</span>' +
        '<p><strong>Sigmoid</strong> kalau kelasnya dua (atau kalau tiap label bisa menyala bersamaan — ' +
        '<em>multi-label</em>, misalnya satu foto berisi kucing <em>dan</em> sofa). ' +
        '<strong>Softmax</strong> kalau kelasnya banyak tapi saling meniadakan (<em>multi-class</em>: ' +
        'angka tulisan tangan hanya boleh satu dari 0–9).</p></div>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'maju',
      judul: 'Forward pass: menyusun lapisan jadi jaringan',
      isi: [
        '<p>Sekarang kita rangkai. Arsitektur 2 → 3 → 1 artinya: 2 fitur masuk, ' +
        '3 neuron di lapisan tersembunyi, 1 neuron keluaran.</p>',

        '<div class="rumus">a⁰ = x<br>z¹ = W¹a⁰ + b¹ &nbsp;&nbsp; a¹ = f(z¹)<br>z² = W²a¹ + b² &nbsp;&nbsp; a² = g(z²) = ŷ' +
        '<small>Huruf a untuk <em>activation</em>, z untuk pra-aktivasi. Angka di atas menandai lapisan, bukan pangkat.</small></div>',

        '<h3>Perkara bentuk matriks — sumber 90% bug</h3>',
        '<p>Kalau <code>W¹</code> berukuran (3, 2) dan <code>x</code> berukuran (2,), maka <code>W¹ @ x</code> ' +
        'berukuran (3,). Aturannya: <strong>baris W = jumlah neuron lapisan ini, kolom W = jumlah neuron lapisan sebelumnya.</strong></p>',

        '<p>Tapi dalam praktik kita memproses <em>sekumpulan</em> data sekaligus (satu <em>batch</em>). ' +
        'Konvensi yang paling umum: <code>X</code> berbentuk (n_sampel, n_fitur), dan bobot ditulis ' +
        '<code>(n_fitur, n_neuron)</code> supaya bisa langsung <code>X @ W + b</code>.</p>',

        {
          nama: 'forward-pass.py',
          kode:
'import numpy as np\n' +
'rng = np.random.default_rng(42)\n' +
'\n' +
'X = np.array([[0.,0.], [0.,1.], [1.,0.], [1.,1.]])   # (4 sampel, 2 fitur)\n' +
'\n' +
'n_masuk, n_sembunyi, n_keluar = 2, 3, 1\n' +
'W1 = rng.normal(0, 1, (n_masuk, n_sembunyi))    # (2, 3)\n' +
'b1 = np.zeros(n_sembunyi)                       # (3,)\n' +
'W2 = rng.normal(0, 1, (n_sembunyi, n_keluar))   # (3, 1)\n' +
'b2 = np.zeros(n_keluar)                         # (1,)\n' +
'\n' +
'def sigmoid(z): return 1 / (1 + np.exp(-z))\n' +
'\n' +
'Z1 = X @ W1 + b1        # (4,2)@(2,3) -> (4,3), b1 disiarkan ke tiap baris\n' +
'A1 = np.tanh(Z1)\n' +
'Z2 = A1 @ W2 + b2       # (4,3)@(3,1) -> (4,1)\n' +
'A2 = sigmoid(Z2)\n' +
'\n' +
'print("X ", X.shape, "-> Z1", Z1.shape, "-> A1", A1.shape, "-> Z2", Z2.shape, "-> A2", A2.shape)\n' +
'print("\\nkeluaran (belum dilatih, jadi wajar kalau ngawur):")\n' +
'print(np.round(A2.ravel(), 4))\n' +
'\n' +
'jumlah_parameter = W1.size + b1.size + W2.size + b2.size\n' +
'print("\\njumlah parameter:", jumlah_parameter, "= (2*3 + 3) + (3*1 + 1)")'
        },

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Kebiasaan yang menyelamatkan berjam-jam</span>' +
        '<p>Setiap kali kodemu error di jaringan, cetak <code>.shape</code> setiap array sebelum baris yang gagal. ' +
        'Sembilan dari sepuluh bug neural network adalah matriks yang ketuker urutannya atau lupa di-transpose.</p></div>',

        '<h3>Berapa lapisan, berapa neuron?</h3>',
        '<p><em>Universal approximation theorem</em> mengatakan: satu lapisan tersembunyi dengan cukup banyak neuron ' +
        'sudah bisa mendekati fungsi kontinu apa pun. Tapi "cukup banyak" bisa berarti jumlah yang absurd. ' +
        'Dalam praktik, <strong>menambah lapisan jauh lebih hemat daripada menambah lebar</strong> — ' +
        'itulah alasan lahirnya "deep" learning, bukan "wide" learning.</p>',
        '<ul>' +
        '<li>Data tabular sederhana: 1–2 lapisan tersembunyi biasanya sudah cukup.</li>' +
        '<li>Gambar: puluhan sampai ratusan lapisan konvolusi (bahasannya di topik berikutnya).</li>' +
        '<li>Bahasa: puluhan blok transformer.</li>' +
        '<li>Aturan praktis untuk lebar: mulai dari sekitar jumlah fitur, lalu naik-turunkan sambil melihat galat validasi.</li>' +
        '</ul>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'kerugian',
      judul: 'Fungsi kerugian: MSE atau cross-entropy?',
      isi: [
        '<p>Model butuh tahu seberapa salah dia. Pilihan fungsi kerugian mengikuti jenis tugasnya, ' +
        'dan salah pilih di sini bikin pelatihan lambat luar biasa.</p>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Tugas</th><th>Aktivasi keluaran</th><th>Fungsi kerugian</th></tr>' +
        '<tr><td>Regresi</td><td>tidak ada (linear)</td><td>MSE atau MAE</td></tr>' +
        '<tr><td>Klasifikasi biner</td><td>sigmoid</td><td>Binary cross-entropy</td></tr>' +
        '<tr><td>Klasifikasi banyak kelas</td><td>softmax</td><td>Categorical cross-entropy</td></tr>' +
        '</table></div>',

        '<div class="rumus">BCE = −(1/n) Σ [ y·log(ŷ) + (1−y)·log(1−ŷ) ]' +
        '<small>Kalau y=1 yang hidup cuma suku kiri; kalau y=0 yang hidup suku kanan. ' +
        'Log membuat tebakan percaya diri yang salah dihukum tak terhingga.</small></div>',

        {
          nama: 'kenapa-cross-entropy.py',
          kode:
'import numpy as np\n' +
'\n' +
'def bce(y, p):\n' +
'    p = np.clip(p, 1e-12, 1 - 1e-12)      # jaga supaya log tidak menemui nol\n' +
'    return float(-(y * np.log(p) + (1 - y) * np.log(1 - p)))\n' +
'\n' +
'print("Label sebenarnya: 1 (positif)\\n")\n' +
'print("tebakan |   MSE   |  cross-entropy")\n' +
'for p in [0.9, 0.7, 0.5, 0.3, 0.1, 0.01]:\n' +
'    print(f"  {p:<5} | {(1-p)**2:7.4f} | {bce(1, p):10.4f}")\n' +
'\n' +
'print("\\nSaat model 99% yakin dan SALAH, MSE cuma bilang 0.98.")\n' +
'print("Cross-entropy bilang 4.6 - hukumannya jauh lebih galak, jadi model")\n' +
'print("cepat belajar untuk tidak sok yakin.")'
        },

        '<h3>Alasan yang lebih dalam: gradiennya jadi cantik</h3>',
        '<p>Kalau kamu memasangkan sigmoid dengan MSE, turunannya mengandung faktor σ\'(z) — yang nilainya ' +
        'nyaris nol saat model sangat salah. Akibatnya model yang salah total justru belajar paling lambat. ' +
        'Absurd, tapi begitulah matematikanya.</p>',
        '<p>Pasangkan sigmoid dengan cross-entropy, dan faktor σ\'(z) itu <em>saling menghapus</em>. Yang tersisa:</p>',
        '<div class="rumus">∂BCE/∂z = ŷ − y' +
        '<small>Sesederhana itu. Rumus yang sama juga berlaku untuk softmax + categorical cross-entropy. ' +
        'Ini salah satu hasil paling elegan di seluruh deep learning, dan sangat sering ditanyakan.</small></div>',

        {
          nama: 'gradien-mse-vs-bce.py',
          kode:
'import numpy as np\n' +
'\n' +
'def sigmoid(z): return 1 / (1 + np.exp(-z))\n' +
'\n' +
'y = 1.0\n' +
'print("Model sangat salah (z sangat negatif padahal target 1)\\n")\n' +
'print("   z    |  sigmoid(z) | gradien MSE | gradien BCE")\n' +
'for z in [-8., -4., -1., 0., 1., 4.]:\n' +
'    p = sigmoid(z)\n' +
'    g_mse = 2 * (p - y) * p * (1 - p)   # mengandung turunan sigmoid\n' +
'    g_bce = p - y                       # bersih\n' +
'    print(f"  {z:5.1f} |   {p:8.5f}  |  {g_mse:10.6f} | {g_bce:10.6f}")\n' +
'\n' +
'print("\\nDi z=-8 model salah total, tapi gradien MSE hampir NOL - dia macet.")\n' +
'print("Gradien BCE justru paling besar di situ. Persis seperti yang kita mau.")'
        }
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'backprop',
      judul: 'Backpropagation, diturunkan pelan-pelan',
      isi: [
        '<p>Backpropagation kedengaran menakutkan. Sebenarnya dia cuma <strong>aturan rantai</strong> dari ' +
        'kalkulus SMA, dipakai berulang dari belakang ke depan. Itu saja. Sungguh.</p>',

        '<div class="rumus">Kalau y bergantung pada u, dan u bergantung pada x:<br>dy/dx = (dy/du) · (du/dx)' +
        '<small>Jaringan saraf adalah rantai fungsi bersarang, jadi turunannya rantai perkalian.</small></div>',

        '<h3>Kenapa harus mundur?</h3>',
        '<p>Kita mau tahu ∂L/∂W¹ — pengaruh bobot lapisan pertama terhadap kerugian akhir. Tapi W¹ memengaruhi ' +
        'kerugian lewat rantai panjang: W¹ → z¹ → a¹ → z² → a² → L. Menghitung dari depan berarti mengulang ' +
        'perkalian yang sama berkali-kali untuk tiap bobot. Menghitung dari belakang berarti tiap potongan ' +
        'dihitung <strong>sekali</strong> lalu dipakai ulang. Itu bedanya O(n²) dan O(n).</p>',

        '<h3>Empat persamaan untuk jaringan 2 lapis</h3>',
        '<p>Anggap keluaran memakai sigmoid + BCE, lapisan tersembunyi memakai ReLU, dan data diproses ' +
        'per batch berisi n sampel.</p>',
        '<div class="rumus">δ² = A² − Y &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (galat di keluaran)<br>' +
        '∂L/∂W² = (1/n)·A¹ᵀ δ² &nbsp;&nbsp; ∂L/∂b² = (1/n)·Σδ²<br>' +
        'δ¹ = (δ² W²ᵀ) ⊙ f\'(Z¹) &nbsp; (galat dirambatkan mundur)<br>' +
        '∂L/∂W¹ = (1/n)·Xᵀ δ¹ &nbsp;&nbsp;&nbsp; ∂L/∂b¹ = (1/n)·Σδ¹' +
        '<small>⊙ berarti perkalian elemen per elemen. Perhatikan polanya: δ mundur lewat Wᵀ, ' +
        'lalu disaring oleh turunan aktivasi lapisan itu.</small></div>',

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Cara mengingat tanpa menghafal</span>' +
        '<p>Gradien bobot sebuah lapisan = <strong>(apa yang masuk ke lapisan itu)ᵀ × (galat yang keluar dari lapisan itu)</strong>. ' +
        'Dan galat dirambatkan mundur dengan mengalikan transpose bobot, lalu dikalikan turunan aktivasi. ' +
        'Dua kalimat itu cukup untuk menurunkan ulang semuanya.</p></div>',

        '<h3>Sekarang, XOR diselesaikan dari nol</h3>',
        '<p>Ini kode terpenting di seluruh topik ini. Baca perlahan — tiap baris punya pasangan di rumus di atas.</p>',

        {
          nama: 'xor-dari-nol.py',
          kode:
'import numpy as np\n' +
'\n' +
'X = np.array([[0.,0.], [0.,1.], [1.,0.], [1.,1.]])\n' +
'Y = np.array([[0.], [1.], [1.], [0.]])\n' +
'\n' +
'rng = np.random.default_rng(1)\n' +
'W1 = rng.normal(0, 1, (2, 4));  b1 = np.zeros((1, 4))\n' +
'W2 = rng.normal(0, 1, (4, 1));  b2 = np.zeros((1, 1))\n' +
'\n' +
'def sigmoid(z): return 1 / (1 + np.exp(-z))\n' +
'\n' +
'laju, n = 0.5, len(X)\n' +
'\n' +
'for epoch in range(6001):\n' +
'    # ---------- MAJU ----------\n' +
'    Z1 = X @ W1 + b1\n' +
'    A1 = np.tanh(Z1)\n' +
'    Z2 = A1 @ W2 + b2\n' +
'    A2 = sigmoid(Z2)\n' +
'\n' +
'    # ---------- KERUGIAN ----------\n' +
'    rugi = -np.mean(Y * np.log(A2 + 1e-12) + (1 - Y) * np.log(1 - A2 + 1e-12))\n' +
'\n' +
'    # ---------- MUNDUR ----------\n' +
'    d2 = A2 - Y                          # (4,1)  sigmoid+BCE -> sederhana\n' +
'    dW2 = A1.T @ d2 / n                  # (4,1)\n' +
'    db2 = d2.sum(axis=0, keepdims=True) / n\n' +
'\n' +
'    d1 = (d2 @ W2.T) * (1 - A1 ** 2)     # (4,4)  turunan tanh = 1 - tanh^2\n' +
'    dW1 = X.T @ d1 / n                   # (2,4)\n' +
'    db1 = d1.sum(axis=0, keepdims=True) / n\n' +
'\n' +
'    # ---------- PERBARUI ----------\n' +
'    W2 -= laju * dW2;  b2 -= laju * db2\n' +
'    W1 -= laju * dW1;  b1 -= laju * db1\n' +
'\n' +
'    if epoch % 1500 == 0:\n' +
'        print(f"epoch {epoch:5d} | rugi {rugi:.5f}")\n' +
'\n' +
'print("\\nHasil akhir:")\n' +
'for xi, p, t in zip(X, A2.ravel(), Y.ravel()):\n' +
'    print(f"  {xi} -> {p:.4f}  (dibulatkan {int(p > 0.5)}, target {int(t)})")'
        },

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Coba rusak sendiri</span>' +
        '<p>Ganti <code>A1 = np.tanh(Z1)</code> jadi <code>A1 = Z1</code> (aktivasi dihapus) dan ' +
        '<code>(1 - A1**2)</code> jadi <code>1</code>. Jalankan lagi. Kerugiannya akan mentok di sekitar 0.693 ' +
        'dan semua keluarannya jadi 0.5 — jaringanmu runtuh kembali jadi satu garis lurus, persis seperti ' +
        'perceptron tunggal di awal topik. Itu bukti hidup kenapa aktivasi tak-linear wajib ada.</p></div>',

        '<h3>Memeriksa gradien secara numerik</h3>',
        '<p>Trik lapangan yang wajib kamu tahu: kalau ragu turunanmu benar atau tidak, bandingkan dengan ' +
        'pendekatan beda hingga. Kalau selisihnya di bawah 1e-6, rumusmu hampir pasti benar.</p>',

        {
          nama: 'cek-gradien.py',
          kode:
'import numpy as np\n' +
'rng = np.random.default_rng(0)\n' +
'\n' +
'X = rng.normal(size=(5, 3))\n' +
'Y = rng.integers(0, 2, size=(5, 1)).astype(float)\n' +
'W = rng.normal(0, 0.5, (3, 1))\n' +
'b = np.zeros((1, 1))\n' +
'\n' +
'def sigmoid(z): return 1 / (1 + np.exp(-z))\n' +
'\n' +
'def rugi(W, b):\n' +
'    p = np.clip(sigmoid(X @ W + b), 1e-12, 1 - 1e-12)\n' +
'    return -np.mean(Y * np.log(p) + (1 - Y) * np.log(1 - p))\n' +
'\n' +
'# gradien analitik\n' +
'A = sigmoid(X @ W + b)\n' +
'dW_analitik = X.T @ (A - Y) / len(X)\n' +
'\n' +
'# gradien numerik: (L(W+h) - L(W-h)) / 2h\n' +
'h = 1e-6\n' +
'dW_numerik = np.zeros_like(W)\n' +
'for i in range(W.shape[0]):\n' +
'    Wp, Wm = W.copy(), W.copy()\n' +
'    Wp[i, 0] += h\n' +
'    Wm[i, 0] -= h\n' +
'    dW_numerik[i, 0] = (rugi(Wp, b) - rugi(Wm, b)) / (2 * h)\n' +
'\n' +
'print("analitik:", dW_analitik.ravel())\n' +
'print("numerik :", dW_numerik.ravel())\n' +
'print("selisih terbesar:", np.max(np.abs(dW_analitik - dW_numerik)))\n' +
'print("\\nSelisih di bawah 1e-6 -> turunanmu benar.")'
        }
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'optimasi',
      judul: 'Optimasi: momentum, adaptive learning, Adam',
      isi: [
        '<p>Gradient descent polos punya dua penyakit: dia lambat di lembah yang sempit memanjang, ' +
        'dan dia gampang tersangkut di titik datar. Semua penyempurnaan di bawah ini menyerang dua masalah itu.</p>',

        '<h3>Batch, mini-batch, atau stokastik?</h3>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Jenis</th><th>Data per pembaruan</th><th>Sifat</th></tr>' +
        '<tr><td>Batch gradient descent</td><td>seluruh data</td><td>Arah paling akurat, tapi satu langkah butuh melihat semua data. Tidak muat untuk data besar.</td></tr>' +
        '<tr><td>Stochastic (SGD)</td><td>1 sampel</td><td>Sangat cepat per langkah, tapi arahnya berisik dan meloncat-loncat.</td></tr>' +
        '<tr><td><strong>Mini-batch</strong></td><td>32–256 sampel</td><td>Jalan tengah yang dipakai semua orang. Berisiknya justru membantu keluar dari minimum lokal.</td></tr>' +
        '</table></div>',

        '<div class="sisip"><span class="sisip__tajuk">Istilah yang sering tertukar di soal</span>' +
        '<p><strong>Epoch</strong> = satu kali seluruh data dilewati. <strong>Batch size</strong> = banyak sampel per pembaruan. ' +
        '<strong>Iterasi</strong> = satu kali pembaruan bobot. Kalau data 1000 dan batch size 100, ' +
        'maka 1 epoch = 10 iterasi.</p></div>',

        '<h3>Momentum: bola yang menggelinding</h3>',
        '<div class="rumus">v ← β·v + (1−β)·∇ &nbsp;&nbsp;&nbsp;&nbsp; w ← w − α·v' +
        '<small>β biasanya 0,9. Alih-alih memakai gradien saat ini saja, kita memakai rata-rata bergerak dari gradien-gradien sebelumnya.</small></div>',
        '<p>Bayangkan bola menggelinding menuruni lembah. Gradient descent polos bereaksi terhadap ' +
        '<em>setiap</em> gradien apa adanya, termasuk yang menyesatkan. Momentum bereaksi terhadap ' +
        '<em>rata-rata beberapa gradien terakhir</em>, sehingga dorongan yang saling berlawanan ' +
        'saling menghapus dan yang searah tetap bertahan.</p>',

        '<p>Ini paling terasa saat gradiennya berisik — dan di dunia nyata gradien selalu berisik, ' +
        'karena mini-batch cuma melihat sebagian kecil data tiap langkah.</p>',

        {
          nama: 'momentum.py',
          kode:
'import numpy as np\n' +
'\n' +
'# Gradien sebenarnya 2x (menuju nol), tapi tiap pengukuran terganggu\n' +
'# derau besar yang berganti tanda - meniru keadaan mini-batch.\n' +
'def bikin_gradien():\n' +
'    t = [0]\n' +
'    def gradien(p):\n' +
'        t[0] += 1\n' +
'        derau = 10.0 if t[0] % 2 else -10.0     # rata-ratanya nol\n' +
'        return 2 * p + derau\n' +
'    return gradien\n' +
'\n' +
'def polos(laju=0.1, langkah=60):\n' +
'    g = bikin_gradien()\n' +
'    p = np.array([5.0])\n' +
'    for _ in range(langkah):\n' +
'        p = p - laju * g(p)\n' +
'    return p\n' +
'\n' +
'def dengan_momentum(laju=0.1, beta=0.9, langkah=60):\n' +
'    g = bikin_gradien()\n' +
'    p = np.array([5.0])\n' +
'    v = np.zeros(1)\n' +
'    for _ in range(langkah):\n' +
'        v = beta * v + (1 - beta) * g(p)\n' +
'        p = p - laju * v\n' +
'    return p\n' +
'\n' +
'a, b = polos(), dengan_momentum()\n' +
'print("target: 0.0\\n")\n' +
'print(f"tanpa momentum : {float(a[0]):8.4f}")\n' +
'print(f"dengan momentum: {float(b[0]):8.4f}")\n' +
'print("\\nSGD polos terus terlempar bolak-balik oleh derau dan tidak pernah tenang.")\n' +
'print("Momentum merata-ratakannya, jadi derau yang berganti tanda saling menghapus.")'
        },

        '<div class="sisip"><span class="sisip__tajuk">Dua bentuk penulisan momentum</span>' +
        '<p>Bentuk di atas, <code>v = βv + (1−β)∇</code>, adalah rata-rata bergerak — ini yang dipakai ' +
        'di dalam Adam. Ada juga bentuk klasik <em>heavy ball</em>, <code>v = βv + ∇</code> (tanpa faktor ' +
        '1−β), yang dipakai <code>torch.optim.SGD(momentum=...)</code>. Keduanya sah; bedanya cuma skala ' +
        'langkah efektifnya — bentuk klasik terasa seperti laju belajar yang diperbesar sekitar ' +
        '<code>1/(1−β)</code> kali. Kalau soal tidak menyebutkan, sebutkan saja bentuk mana yang kamu pakai.</p></div>',

        '<h3>Adaptive learning rate</h3>',
        '<p>Ide berikutnya: tiap parameter dapat laju belajarnya sendiri. Parameter yang gradiennya ' +
        'sering besar dikasih laju kecil; yang jarang bergerak dikasih laju besar.</p>',
        '<ul>' +
        '<li><strong>AdaGrad</strong> — membagi laju dengan akar dari total kuadrat gradien sejak awal. ' +
        'Masalahnya, penyebutnya tumbuh terus sehingga pelatihan akhirnya berhenti sendiri.</li>' +
        '<li><strong>RMSProp</strong> — sama, tapi memakai rata-rata bergerak, bukan total. Jadi tidak macet.</li>' +
        '<li><strong>Adam</strong> — <em>Adaptive Moment Estimation</em>. Menggabungkan momentum (momen ke-1) ' +
        'dan RMSProp (momen ke-2), plus koreksi bias di awal. Ini pilihan bawaan hampir semua orang.</li>' +
        '</ul>',

        '<div class="rumus">m ← β₁m + (1−β₁)∇ &nbsp;&nbsp;&nbsp; v ← β₂v + (1−β₂)∇²<br>' +
        'm̂ = m/(1−β₁ᵗ) &nbsp;&nbsp;&nbsp; v̂ = v/(1−β₂ᵗ)<br>' +
        'w ← w − α·m̂/(√v̂ + ε)' +
        '<small>Nilai bawaan: β₁=0,9 &nbsp; β₂=0,999 &nbsp; ε=1e-8 &nbsp; α=0,001. ' +
        'Koreksi bias (pembagi 1−βᵗ) diperlukan karena m dan v dimulai dari nol, jadi di langkah-langkah awal nilainya terlalu kecil.</small></div>',

        {
          nama: 'adam.py',
          kode:
'import numpy as np\n' +
'\n' +
'def gradien(p):\n' +
'    x, y = p\n' +
'    return np.array([2 * x, 40 * y])\n' +
'\n' +
'def adam(laju=0.3, b1=0.9, b2=0.999, eps=1e-8, langkah=60):\n' +
'    p = np.array([5.0, 1.0])\n' +
'    m = np.zeros(2)\n' +
'    v = np.zeros(2)\n' +
'    for t in range(1, langkah + 1):\n' +
'        g = gradien(p)\n' +
'        m = b1 * m + (1 - b1) * g\n' +
'        v = b2 * v + (1 - b2) * g ** 2\n' +
'        m_topi = m / (1 - b1 ** t)      # koreksi bias\n' +
'        v_topi = v / (1 - b2 ** t)\n' +
'        p = p - laju * m_topi / (np.sqrt(v_topi) + eps)\n' +
'    return p\n' +
'\n' +
'def sgd(laju=0.04, langkah=60):\n' +
'    p = np.array([5.0, 1.0])\n' +
'    for _ in range(langkah):\n' +
'        p = p - laju * gradien(p)\n' +
'    return p\n' +
'\n' +
'print("target: [0, 0]  |  60 langkah\\n")\n' +
'print("SGD polos:", np.round(sgd(), 5))\n' +
'print("Adam     :", np.round(adam(), 5))'
        },

        '<h3>Jadwal laju belajar</h3>',
        '<p>Praktik standar: mulai dengan laju besar supaya cepat mendekat, lalu turunkan supaya bisa mendarat halus. ' +
        'Bentuk yang umum: <em>step decay</em> (dibagi 10 tiap sekian epoch), <em>exponential decay</em>, ' +
        '<em>cosine annealing</em>, dan <em>warmup</em> (naik dulu dari nol di awal — hampir wajib untuk transformer).</p>',

        {
          nama: 'jadwal-laju.py',
          kode:
'import numpy as np\n' +
'\n' +
'total = 40\n' +
'awal = 0.1\n' +
'\n' +
'print("epoch |   step  |   expo  |  cosine")\n' +
'for e in range(0, total + 1, 5):\n' +
'    step   = awal * (0.5 ** (e // 10))\n' +
'    expo   = awal * np.exp(-0.06 * e)\n' +
'    cosine = awal * 0.5 * (1 + np.cos(np.pi * e / total))\n' +
'    print(f"  {e:3d} | {step:.5f} | {expo:.5f} | {cosine:.5f}")'
        }
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'regularisasi',
      judul: 'Regularisasi: menahan jaringan supaya tidak menghafal',
      isi: [
        '<p>Jaringan dengan jutaan parameter sanggup menghafal data latih sampai galatnya nol — ' +
        'termasuk menghafal deraunya. Regularisasi adalah kumpulan cara untuk menahan itu.</p>',

        '<h3>L2 (weight decay) dan L1</h3>',
        '<div class="rumus">L_total = L_data + λ·Σw²&nbsp;&nbsp;(L2) &nbsp;&nbsp;&nbsp;&nbsp; L_total = L_data + λ·Σ|w|&nbsp;&nbsp;(L1)' +
        '<small>λ mengatur seberapa keras hukumannya. Terlalu besar → model jadi terlalu bodoh (underfitting).</small></div>',

        '<div class="tabel-bungkus"><table>' +
        '<tr><th></th><th>L2 (Ridge)</th><th>L1 (Lasso)</th></tr>' +
        '<tr><td>Efek ke bobot</td><td>Semua bobot mengecil merata, jarang tepat nol</td><td>Banyak bobot ditarik <strong>persis ke nol</strong></td></tr>' +
        '<tr><td>Gunanya</td><td>Menstabilkan, mencegah bobot ekstrem</td><td>Seleksi fitur otomatis — fitur tak berguna dimatikan</td></tr>' +
        '<tr><td>Tambahan gradien</td><td>2λw</td><td>λ·sign(w)</td></tr>' +
        '</table></div>',

        {
          nama: 'l1-vs-l2.py',
          kode:
'import numpy as np\n' +
'\n' +
'# Mulai dari bobot yang sama, lalu jalankan hukuman saja (tanpa gradien data)\n' +
'lam, laju = 0.1, 0.1\n' +
'w_l2 = np.array([2.0, 0.5, 0.05])\n' +
'w_l1 = w_l2.copy()\n' +
'\n' +
'for _ in range(50):\n' +
'    w_l2 -= laju * (2 * lam * w_l2)\n' +
'    w_l1 -= laju * (lam * np.sign(w_l1))\n' +
'    w_l1 = np.where(np.abs(w_l1) < laju * lam, 0.0, w_l1)   # menempel di nol\n' +
'\n' +
'print("bobot awal:", [2.0, 0.5, 0.05])\n' +
'print("sesudah L2:", np.round(w_l2, 5), " <- semua mengecil, tapi tidak ada yang nol")\n' +
'print("sesudah L1:", np.round(w_l1, 5), " <- yang kecil dipaksa jadi nol")'
        },

        '<h3>Dropout</h3>',
        '<p>Saat melatih, matikan sebagian neuron secara acak di setiap langkah — biasanya 20–50%. ' +
        'Efeknya: tidak ada neuron yang boleh terlalu bergantung pada neuron tertentu, karena tetangganya ' +
        'bisa hilang kapan saja. Jaringan terpaksa membangun banyak jalur cadangan.</p>',

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Dua hal yang selalu ditanyakan tentang dropout</span>' +
        '<p><strong>1.</strong> Dropout <em>hanya</em> aktif saat pelatihan. Saat menguji atau memakai model, ' +
        'semua neuron dinyalakan.<br>' +
        '<strong>2.</strong> Karena saat latih sebagian neuron mati, total sinyalnya jadi lebih kecil. ' +
        'Supaya skalanya konsisten, keluaran dibagi <code>(1 − p)</code> saat latih. ' +
        'Ini namanya <em>inverted dropout</em>, dan inilah yang dipakai semua pustaka modern.</p></div>',

        {
          nama: 'dropout.py',
          kode:
'import numpy as np\n' +
'rng = np.random.default_rng(3)\n' +
'\n' +
'def dropout(a, p, latih=True):\n' +
'    if not latih or p == 0:\n' +
'        return a\n' +
'    topeng = (rng.random(a.shape) > p) / (1 - p)   # dimatikan, lalu diperbesar\n' +
'    return a * topeng\n' +
'\n' +
'a = np.ones((2, 8))\n' +
'print("aktivasi asli      :", a[0])\n' +
'print("saat latih (p=0.5) :", np.round(dropout(a, 0.5)[0], 2))\n' +
'print("saat uji           :", dropout(a, 0.5, latih=False)[0])\n' +
'\n' +
'rata = np.mean([dropout(np.ones((1, 1000)), 0.5).mean() for _ in range(200)])\n' +
'print(f"\\nRata-rata aktivasi saat latih: {rata:.4f} (mendekati 1.0 - skalanya terjaga)")'
        },

        '<h3>Batch normalization</h3>',
        '<p>Menormalkan keluaran tiap lapisan (dijadikan rata 0, simpangan 1) sebelum diteruskan, ' +
        'lalu diberi dua parameter belajar γ dan β supaya jaringan tetap bisa menggeser-skalakan sesuka hatinya. ' +
        'Efeknya: pelatihan jauh lebih stabil, boleh pakai laju belajar lebih besar, dan ada sedikit efek regularisasi ' +
        'sebagai bonus.</p>',

        '<h3>Early stopping</h3>',
        '<p>Yang paling sederhana dan paling sering menyelamatkan: pantau galat validasi tiap epoch. ' +
        'Saat dia berhenti membaik selama beberapa epoch berturut-turut (namanya <em>patience</em>), ' +
        'hentikan pelatihan dan pakai bobot terbaik yang pernah tercatat.</p>',

        {
          nama: 'early-stopping.py',
          kode:
'# Kurva khas: galat latih terus turun, galat validasi berbalik naik.\n' +
'galat_latih    = [0.90, 0.62, 0.44, 0.31, 0.22, 0.15, 0.10, 0.07, 0.04, 0.02]\n' +
'galat_validasi = [0.92, 0.66, 0.50, 0.41, 0.38, 0.37, 0.39, 0.43, 0.48, 0.55]\n' +
'\n' +
'kesabaran, sabar_sisa = 2, 2\n' +
'terbaik, epoch_terbaik = float("inf"), -1\n' +
'\n' +
'for e, (gl, gv) in enumerate(zip(galat_latih, galat_validasi)):\n' +
'    tanda = ""\n' +
'    if gv < terbaik:\n' +
'        terbaik, epoch_terbaik = gv, e\n' +
'        sabar_sisa = kesabaran\n' +
'        tanda = "  <- terbaik, bobot disimpan"\n' +
'    else:\n' +
'        sabar_sisa -= 1\n' +
'        tanda = f"  (kesabaran tersisa {sabar_sisa})"\n' +
'    print(f"epoch {e}: latih {gl:.2f} | validasi {gv:.2f}{tanda}")\n' +
'    if sabar_sisa == 0:\n' +
'        print(f"\\nBerhenti. Pakai bobot dari epoch {epoch_terbaik} (validasi {terbaik:.2f}).")\n' +
'        break\n' +
'\n' +
'print("Kalau dilanjutkan sampai epoch 9, galat latih memang tinggal 0.02 -")\n' +
'print("tapi validasinya sudah 0.55. Itu overfitting yang matang.")'
        },

        '<h3>Inisialisasi bobot</h3>',
        '<p>Sering diremehkan, padahal menentukan hidup-matinya pelatihan. Bobot awal tidak boleh nol semua ' +
        '(semua neuron akan identik selamanya — namanya <em>symmetry problem</em>), tapi juga tidak boleh terlalu besar ' +
        '(aktivasi jenuh, gradien hilang).</p>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Nama</th><th>Sebaran</th><th>Pasangannya</th></tr>' +
        '<tr><td>Xavier / Glorot</td><td>simpangan √(1/n_masuk)</td><td>sigmoid, tanh</td></tr>' +
        '<tr><td>He / Kaiming</td><td>simpangan √(2/n_masuk)</td><td>ReLU dan turunannya</td></tr>' +
        '</table></div>',

        {
          nama: 'inisialisasi.py',
          kode:
'import numpy as np\n' +
'rng = np.random.default_rng(0)\n' +
'\n' +
'def rambat(skala_awal, n_lapis=8, lebar=128):\n' +
'    a = rng.normal(0, 1, (256, lebar))\n' +
'    jejak = []\n' +
'    for _ in range(n_lapis):\n' +
'        W = rng.normal(0, skala_awal(lebar), (lebar, lebar))\n' +
'        a = np.maximum(0, a @ W)          # ReLU\n' +
'        jejak.append(a.std())\n' +
'    return jejak\n' +
'\n' +
'print("Simpangan aktivasi per lapisan (idealnya stabil):\\n")\n' +
'print("terlalu kecil (0.01):", np.round(rambat(lambda n: 0.01), 6))\n' +
'print("He (sqrt(2/n))      :", np.round(rambat(lambda n: np.sqrt(2 / n)), 4))\n' +
'print("terlalu besar (0.5) :", np.round(rambat(lambda n: 0.5), 1))\n' +
'\n' +
'print("\\nYang pertama menyusut ke nol (gradien hilang).")\n' +
'print("Yang ketiga meledak. Yang tengah stabil - itulah gunanya He init.")'
        },

        '<hr>',
        '<h3>Ringkasan satu layar</h3>',
        '<ul>' +
        '<li>Neuron = regresi linear + fungsi aktivasi. Tanpa aktivasi tak-linear, berapa pun lapisannya runtuh jadi satu.</li>' +
        '<li>Satu perceptron tidak bisa XOR karena cuma bisa menggambar satu garis lurus.</li>' +
        '<li>ReLU untuk lapisan tersembunyi; sigmoid/softmax untuk keluaran klasifikasi.</li>' +
        '<li>Sigmoid + cross-entropy memberi gradien sebersih <code>ŷ − y</code>. Sigmoid + MSE bikin macet.</li>' +
        '<li>Backprop = aturan rantai dari belakang. Gradien bobot = masukanᵀ × galat keluar.</li>' +
        '<li>Adam = momentum + laju adaptif + koreksi bias. Bawaan yang aman.</li>' +
        '<li>Lawan overfitting: L2, dropout (latih saja!), early stopping, augmentasi.</li>' +
        '<li>Inisialisasi He untuk ReLU, Xavier untuk tanh/sigmoid. Jangan pernah nol semua.</li>' +
        '</ul>'
      ]
    }
  ],

  /* ============================================================
     LATIHAN
     ============================================================ */
  latihan: [

    {
      id: 'fungsi-aktivasi',
      judul: 'Fungsi aktivasi & turunannya',
      tingkat: 'Pemanasan',
      soal:
        '<p>Semua yang lain berdiri di atas ini. Tulis fungsi-fungsi berikut memakai NumPy, ' +
        'dan pastikan semuanya bekerja <em>elementwise</em> (menerima array, mengembalikan array bentuk sama).</p>' +
        '<ul>' +
        '<li><code>sigmoid(z)</code> dan <code>d_sigmoid(z)</code> — turunannya, yaitu <code>σ(z)·(1−σ(z))</code>.</li>' +
        '<li><code>relu(z)</code> dan <code>d_relu(z)</code> — turunannya 1 kalau <code>z &gt; 0</code>, selain itu 0.</li>' +
        '<li><code>softmax(z)</code> — untuk <strong>vektor 1 dimensi</strong>. Hasilnya harus berjumlah 1, ' +
        'dan <strong>tidak boleh meledak</strong> untuk masukan besar seperti <code>[1000, 1001, 1002]</code>.</li>' +
        '</ul>' +
        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Kunci softmax</span>' +
        '<p>Kurangi <code>np.max(z)</code> dari <code>z</code> sebelum di-<code>exp</code>. ' +
        'Hasil akhirnya identik secara matematis, tapi tidak lagi meledak.</p></div>',
      butuh: ['numpy'],
      petunjuk: [
        '<p><code>np.maximum(0, z)</code> membandingkan elemen per elemen — beda dengan <code>np.max(z)</code> ' +
        'yang mencari satu nilai terbesar. Jangan sampai tertukar.</p>',
        '<p>Untuk <code>d_relu</code>, cara paling ringkas: <code>(z &gt; 0).astype(float)</code> ' +
        'atau <code>np.where(z &gt; 0, 1.0, 0.0)</code>.</p>',
        '<p><code>d_sigmoid</code> paling enak ditulis dengan memanggil <code>sigmoid</code> yang sudah kamu buat:</p>' +
        '<pre><code>s = sigmoid(z)\nreturn s * (1 - s)</code></pre>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def sigmoid(z):\n' +
'    # TODO: 1 / (1 + e^-z)\n' +
'    pass\n' +
'\n' +
'\n' +
'def d_sigmoid(z):\n' +
'    # TODO: sigma(z) * (1 - sigma(z))\n' +
'    pass\n' +
'\n' +
'\n' +
'def relu(z):\n' +
'    # TODO: max(0, z) elementwise\n' +
'    pass\n' +
'\n' +
'\n' +
'def d_relu(z):\n' +
'    # TODO: 1.0 kalau z > 0, selain itu 0.0\n' +
'    pass\n' +
'\n' +
'\n' +
'def softmax(z):\n' +
'    # TODO: versi yang aman secara numerik\n' +
'    pass\n' +
'\n' +
'\n' +
'z = np.array([-2.0, -0.5, 0.0, 0.5, 2.0])\n' +
'print("sigmoid  :", np.round(sigmoid(z), 4))\n' +
'print("d_sigmoid:", np.round(d_sigmoid(z), 4))\n' +
'print("relu     :", relu(z))\n' +
'print("softmax  :", np.round(softmax(np.array([1.0, 2.0, 3.0])), 4))\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def sigmoid(z):\n' +
'    return 1 / (1 + np.exp(-z))\n' +
'\n' +
'\n' +
'def d_sigmoid(z):\n' +
'    s = sigmoid(z)\n' +
'    return s * (1 - s)\n' +
'\n' +
'\n' +
'def relu(z):\n' +
'    return np.maximum(0, z)\n' +
'\n' +
'\n' +
'def d_relu(z):\n' +
'    return (np.asarray(z) > 0).astype(float)\n' +
'\n' +
'\n' +
'def softmax(z):\n' +
'    e = np.exp(z - np.max(z))\n' +
'    return e / e.sum()\n',
      uji: [
        { nama: 'sigmoid benar di titik-titik kunci',
          kode: 'import numpy as np\n' +
                'assert abs(float(sigmoid(np.array(0.0))) - 0.5) < 1e-9, "sigmoid(0) harus 0.5"\n' +
                'assert float(sigmoid(np.array(20.0))) > 0.999, "sigmoid(20) harus mendekati 1"\n' +
                'assert float(sigmoid(np.array(-20.0))) < 0.001, "sigmoid(-20) harus mendekati 0"' },
        { nama: 'sigmoid bekerja elementwise pada array',
          kode: 'import numpy as np\n' +
                'z = np.array([-1., 0., 1.])\nh = sigmoid(z)\n' +
                'assert np.asarray(h).shape == (3,), "bentuk keluaran harus sama dengan masukan"\n' +
                'assert abs(float(h[1]) - 0.5) < 1e-9, "elemen tengah harus 0.5"' },
        { nama: 'turunan sigmoid puncaknya 0.25 di z=0',
          kode: 'import numpy as np\n' +
                'assert abs(float(d_sigmoid(np.array(0.0))) - 0.25) < 1e-9, "d_sigmoid(0) harus tepat 0.25"\n' +
                'assert float(d_sigmoid(np.array(10.0))) < 1e-3, "jauh dari 0, turunannya harus mengecil"' },
        { nama: 'relu memotong nilai negatif',
          kode: 'import numpy as np\n' +
                'z = np.array([-3., -0.1, 0., 0.1, 3.])\n' +
                'assert np.allclose(np.asarray(relu(z)), [0., 0., 0., 0.1, 3.]), "relu harus mengembalikan max(0, z) elemen per elemen"' },
        { nama: 'turunan relu berupa 0 dan 1',
          kode: 'import numpy as np\n' +
                'z = np.array([-3., 0., 2.])\nd = np.asarray(d_relu(z), dtype=float)\n' +
                'assert np.allclose(d, [0., 0., 1.]), f"d_relu seharusnya [0,0,1], dapatnya {d}"' },
        { nama: 'softmax menghasilkan peluang berjumlah 1',
          kode: 'import numpy as np\n' +
                'p = np.asarray(softmax(np.array([1., 2., 3.])))\n' +
                'assert abs(float(p.sum()) - 1.0) < 1e-9, "jumlah softmax harus 1"\n' +
                'assert p[2] > p[1] > p[0], "skor lebih besar harus dapat peluang lebih besar"\n' +
                'assert abs(float(p[0]) - 0.09003057) < 1e-6, "nilai softmax([1,2,3])[0] seharusnya 0.09003"' },
        { nama: 'softmax tidak meledak pada masukan besar',
          kode: 'import numpy as np\n' +
                'p = np.asarray(softmax(np.array([1000., 1001., 1002.])))\n' +
                'assert np.all(np.isfinite(p)), "hasilnya nan/inf - kurangi np.max(z) sebelum exp"\n' +
                'assert abs(float(p.sum()) - 1.0) < 1e-9, "jumlahnya tetap harus 1"\n' +
                'assert abs(float(p[0]) - 0.09003057) < 1e-6, "hasilnya harus sama dengan softmax([1,2,3])"' },
        { nama: 'softmax kebal terhadap penggeseran konstanta',
          kode: 'import numpy as np\n' +
                'a = np.asarray(softmax(np.array([0.5, -1.2, 3.3])))\n' +
                'b = np.asarray(softmax(np.array([0.5, -1.2, 3.3]) + 57.0))\n' +
                'assert np.allclose(a, b), "menambah konstanta ke semua z tidak boleh mengubah hasil softmax"' }
      ]
    },

    {
      id: 'perceptron-latih',
      judul: 'Latih satu perceptron',
      tingkat: 'Pemanasan',
      soal:
        '<p>Tulis <code>latih_perceptron(X, y, laju=0.1, epoch=20)</code> yang mengembalikan ' +
        '<code>(w, b)</code>, lalu <code>tebak(X, w, b)</code> yang mengembalikan list berisi 0/1.</p>' +
        '<h2>Aturan perceptron</h2>' +
        '<p>Untuk tiap sampel, satu per satu:</p>' +
        '<pre><code>z = w·x + b\n' +
        'keluaran = 1 kalau z > 0, selain itu 0\n' +
        'galat = target - keluaran        # bernilai -1, 0, atau 1\n\n' +
        'w = w + laju * galat * x\n' +
        'b = b + laju * galat</code></pre>' +
        '<ul>' +
        '<li>Mulai dari <code>w</code> nol semua dan <code>b = 0.0</code>.</li>' +
        '<li>Ambang tepat di <code>z &gt; 0</code> — jadi <code>z = 0</code> menghasilkan keluaran 0.</li>' +
        '<li>Perbarui <strong>segera</strong> setelah tiap sampel (bukan menumpuk dulu sebatch).</li>' +
        '</ul>' +
        '<p>Boleh pakai NumPy, boleh list biasa.</p>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Dua perulangan bersarang: yang luar untuk epoch, yang dalam untuk tiap sampel.</p>' +
        '<pre><code>for _ in range(epoch):\n    for xi, target in zip(X, y):\n        ...</code></pre>',
        '<p>Kalau memakai NumPy, ubah dulu <code>X</code> jadi array float supaya ' +
        '<code>w += laju * galat * xi</code> bekerja per elemen: <code>X = np.asarray(X, dtype=float)</code>.</p>',
        '<p><code>tebak</code> tinggal menerapkan ambang ke tiap baris: ' +
        '<code>[1 if np.dot(w, xi) + b &gt; 0 else 0 for xi in X]</code>.</p>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def latih_perceptron(X, y, laju=0.1, epoch=20):\n' +
'    """Kembalikan (w, b)."""\n' +
'    X = np.asarray(X, dtype=float)\n' +
'    w = np.zeros(X.shape[1])\n' +
'    b = 0.0\n' +
'\n' +
'    # TODO: ulangi sebanyak epoch\n' +
'    #   untuk tiap (xi, target): hitung keluaran, hitung galat, perbarui w dan b\n' +
'\n' +
'    return w, b\n' +
'\n' +
'\n' +
'def tebak(X, w, b):\n' +
'    """Kembalikan list berisi 0/1."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'X = [[0,0], [0,1], [1,0], [1,1]]\n' +
'y = [0, 0, 0, 1]                  # gerbang AND\n' +
'w, b = latih_perceptron(X, y)\n' +
'print("w =", np.round(w, 3), " b =", round(float(b), 3))\n' +
'print("tebakan:", tebak(X, w, b), " target:", y)\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def latih_perceptron(X, y, laju=0.1, epoch=20):\n' +
'    X = np.asarray(X, dtype=float)\n' +
'    w = np.zeros(X.shape[1])\n' +
'    b = 0.0\n' +
'\n' +
'    for _ in range(epoch):\n' +
'        for xi, target in zip(X, y):\n' +
'            keluaran = 1 if np.dot(w, xi) + b > 0 else 0\n' +
'            galat = target - keluaran\n' +
'            if galat != 0:\n' +
'                w = w + laju * galat * xi\n' +
'                b = b + laju * galat\n' +
'\n' +
'    return w, b\n' +
'\n' +
'\n' +
'def tebak(X, w, b):\n' +
'    X = np.asarray(X, dtype=float)\n' +
'    return [1 if np.dot(w, xi) + b > 0 else 0 for xi in X]\n',
      uji: [
        { nama: 'belajar gerbang AND dengan sempurna',
          kode: 'X = [[0,0],[0,1],[1,0],[1,1]]; y = [0,0,0,1]\n' +
                'w, b = latih_perceptron(X, y, 0.1, 30)\n' +
                'assert list(tebak(X, w, b)) == y, f"AND belum terpecahkan: {list(tebak(X, w, b))} vs {y}"' },
        { nama: 'belajar gerbang OR dengan sempurna',
          kode: 'X = [[0,0],[0,1],[1,0],[1,1]]; y = [0,1,1,1]\n' +
                'w, b = latih_perceptron(X, y, 0.1, 30)\n' +
                'assert list(tebak(X, w, b)) == y, f"OR belum terpecahkan: {list(tebak(X, w, b))} vs {y}"' },
        { nama: 'belajar NOT dengan satu fitur',
          kode: 'X = [[0],[1]]; y = [1, 0]\n' +
                'w, b = latih_perceptron(X, y, 0.1, 30)\n' +
                'assert list(tebak(X, w, b)) == y, "gerbang NOT (1 fitur) juga harus bisa"' },
        { nama: 'bobot awal nol dan tidak berubah tanpa pelatihan',
          kode: 'import numpy as np\n' +
                'w, b = latih_perceptron([[1,2],[3,4]], [1,0], 0.1, 0)\n' +
                'assert np.allclose(np.asarray(w, dtype=float), [0., 0.]), "dengan epoch=0, w harus masih nol"\n' +
                'assert abs(float(b)) < 1e-12, "dengan epoch=0, b harus masih 0.0"' },
        { nama: 'ambangnya z > 0, bukan z >= 0',
          kode: 'import numpy as np\n' +
                'assert list(tebak([[0,0]], np.array([1.0, 1.0]), 0.0)) == [0], "z tepat 0 harus menghasilkan keluaran 0"\n' +
                'assert list(tebak([[1,0]], np.array([1.0, 1.0]), 0.0)) == [1], "z positif harus menghasilkan 1"' },
        { nama: 'XOR memang tidak terpecahkan (dan itu benar)',
          kode: 'X = [[0,0],[0,1],[1,0],[1,1]]; y = [0,1,1,0]\n' +
                'w, b = latih_perceptron(X, y, 0.1, 200)\n' +
                'benar = sum(int(a == b2) for a, b2 in zip(tebak(X, w, b), y))\n' +
                'assert benar <= 3, "satu perceptron TIDAK MUNGKIN dapat 4/4 pada XOR - kalau kamu dapat 4, ada yang salah di kodenya"' }
      ]
    },

    {
      id: 'forward-mlp',
      judul: 'Forward pass jaringan 2 lapis',
      tingkat: 'Sedang',
      soal:
        '<p>Tulis <code>maju(X, W1, b1, W2, b2)</code> yang menjalankan satu langkah maju ' +
        'jaringan 2 lapis dan mengembalikan <strong>empat</strong> nilai: <code>(Z1, A1, Z2, A2)</code>.</p>' +
        '<h2>Yang dihitung</h2>' +
        '<pre><code>Z1 = X @ W1 + b1\n' +
        'A1 = relu(Z1)\n' +
        'Z2 = A1 @ W2 + b2\n' +
        'A2 = sigmoid(Z2)</code></pre>' +
        '<p>Bentuk arraynya:</p>' +
        '<table>' +
        '<tr><th>Nama</th><th>Bentuk</th></tr>' +
        '<tr><td>X</td><td>(n_sampel, n_fitur)</td></tr>' +
        '<tr><td>W1</td><td>(n_fitur, n_sembunyi)</td></tr>' +
        '<tr><td>b1</td><td>(n_sembunyi,) — disiarkan ke tiap baris</td></tr>' +
        '<tr><td>W2</td><td>(n_sembunyi, n_keluar)</td></tr>' +
        '<tr><td>b2</td><td>(n_keluar,)</td></tr>' +
        '<tr><td>A2</td><td>(n_sampel, n_keluar)</td></tr>' +
        '</table>' +
        '<p>Tambahan: tulis juga <code>hitung_parameter(W1, b1, W2, b2)</code> yang mengembalikan ' +
        'total banyaknya parameter yang bisa dilatih.</p>',
      butuh: ['numpy'],
      petunjuk: [
        '<p><code>@</code> adalah perkalian matriks di Python 3.5+. ' +
        '<code>A @ B</code> sama dengan <code>np.dot(A, B)</code>, tapi jauh lebih enak dibaca ' +
        'dan tidak tertukar dengan perkalian elemen (<code>*</code>).</p>',
        '<p>Bias tidak perlu diapa-apakan — NumPy otomatis menyiarkannya (<em>broadcasting</em>) ' +
        'ke setiap baris, asalkan bentuknya <code>(n_neuron,)</code> atau <code>(1, n_neuron)</code>.</p>',
        '<p><code>hitung_parameter</code> tinggal menjumlahkan <code>.size</code> dari keempatnya. ' +
        'Untuk jaringan 2→3→1: (2×3 + 3) + (3×1 + 1) = 13.</p>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def relu(z):\n' +
'    return np.maximum(0, z)\n' +
'\n' +
'\n' +
'def sigmoid(z):\n' +
'    return 1 / (1 + np.exp(-z))\n' +
'\n' +
'\n' +
'def maju(X, W1, b1, W2, b2):\n' +
'    """Kembalikan (Z1, A1, Z2, A2)."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def hitung_parameter(W1, b1, W2, b2):\n' +
'    """Total parameter yang bisa dilatih."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'X = np.array([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])\n' +
'W1 = np.array([[1., -1., 0.5], [0.5, 1., -1.]])\n' +
'b1 = np.array([0., 0., 0.])\n' +
'W2 = np.array([[1.], [1.], [1.]])\n' +
'b2 = np.array([0.])\n' +
'\n' +
'Z1, A1, Z2, A2 = maju(X, W1, b1, W2, b2)\n' +
'print("Z1", Z1.shape, "A1", A1.shape, "Z2", Z2.shape, "A2", A2.shape)\n' +
'print("keluaran:", np.round(A2.ravel(), 4))\n' +
'print("parameter:", hitung_parameter(W1, b1, W2, b2))\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def relu(z):\n' +
'    return np.maximum(0, z)\n' +
'\n' +
'\n' +
'def sigmoid(z):\n' +
'    return 1 / (1 + np.exp(-z))\n' +
'\n' +
'\n' +
'def maju(X, W1, b1, W2, b2):\n' +
'    Z1 = X @ W1 + b1\n' +
'    A1 = relu(Z1)\n' +
'    Z2 = A1 @ W2 + b2\n' +
'    A2 = sigmoid(Z2)\n' +
'    return Z1, A1, Z2, A2\n' +
'\n' +
'\n' +
'def hitung_parameter(W1, b1, W2, b2):\n' +
'    return W1.size + b1.size + W2.size + b2.size\n',
      uji: [
        { nama: 'bentuk keempat keluaran benar',
          kode: 'import numpy as np\n' +
                'X = np.zeros((5, 4)); W1 = np.zeros((4, 6)); b1 = np.zeros(6)\n' +
                'W2 = np.zeros((6, 2)); b2 = np.zeros(2)\n' +
                'Z1, A1, Z2, A2 = maju(X, W1, b1, W2, b2)\n' +
                'assert Z1.shape == (5,6) and A1.shape == (5,6), f"Z1/A1 harus (5,6), dapatnya {Z1.shape}/{A1.shape}"\n' +
                'assert Z2.shape == (5,2) and A2.shape == (5,2), f"Z2/A2 harus (5,2), dapatnya {Z2.shape}/{A2.shape}"' },
        { nama: 'nilai Z1 dihitung dengan benar',
          kode: 'import numpy as np\n' +
                'X = np.array([[1., 2.]]); W1 = np.array([[1., 0.], [0., 1.]]); b1 = np.array([10., 20.])\n' +
                'W2 = np.array([[1.], [1.]]); b2 = np.array([0.])\n' +
                'Z1, A1, Z2, A2 = maju(X, W1, b1, W2, b2)\n' +
                'assert np.allclose(Z1, [[11., 22.]]), f"Z1 seharusnya [[11,22]], dapatnya {Z1} - cek urutan X @ W1 dan penambahan bias"' },
        { nama: 'ReLU benar-benar diterapkan di lapisan tersembunyi',
          kode: 'import numpy as np\n' +
                'X = np.array([[1.]]); W1 = np.array([[-5., 5.]]); b1 = np.array([0., 0.])\n' +
                'W2 = np.array([[1.], [1.]]); b2 = np.array([0.])\n' +
                'Z1, A1, Z2, A2 = maju(X, W1, b1, W2, b2)\n' +
                'assert np.allclose(Z1, [[-5., 5.]]), "Z1 adalah pra-aktivasi, jadi nilai negatifnya harus masih ada"\n' +
                'assert np.allclose(A1, [[0., 5.]]), f"A1 harus hasil ReLU, dapatnya {A1}"' },
        { nama: 'sigmoid diterapkan di keluaran',
          kode: 'import numpy as np\n' +
                'X = np.array([[0.]]); W1 = np.array([[0.]]); b1 = np.array([0.])\n' +
                'W2 = np.array([[0.]]); b2 = np.array([0.])\n' +
                'Z1, A1, Z2, A2 = maju(X, W1, b1, W2, b2)\n' +
                'assert np.allclose(A2, [[0.5]]), f"semua nol -> Z2=0 -> sigmoid(0)=0.5, dapatnya {A2}"\n' +
                'assert np.all((A2 > 0) & (A2 < 1)), "keluaran sigmoid harus di antara 0 dan 1"' },
        { nama: 'bias lapisan kedua ikut terpakai',
          kode: 'import numpy as np\n' +
                'X = np.array([[0.]]); W1 = np.array([[0.]]); b1 = np.array([0.])\n' +
                'W2 = np.array([[0.]]); b2 = np.array([100.])\n' +
                'Z1, A1, Z2, A2 = maju(X, W1, b1, W2, b2)\n' +
                'assert np.allclose(Z2, [[100.]]), "b2 sepertinya belum ditambahkan ke Z2"\n' +
                'assert float(A2[0,0]) > 0.999, "sigmoid(100) harus mendekati 1"' },
        { nama: 'hitung_parameter benar',
          kode: 'import numpy as np\n' +
                'W1 = np.zeros((2,3)); b1 = np.zeros(3); W2 = np.zeros((3,1)); b2 = np.zeros(1)\n' +
                'assert hitung_parameter(W1,b1,W2,b2) == 13, "jaringan 2-3-1 punya (2*3+3)+(3*1+1) = 13 parameter"\n' +
                'W1 = np.zeros((10,64)); b1 = np.zeros(64); W2 = np.zeros((64,3)); b2 = np.zeros(3)\n' +
                'assert hitung_parameter(W1,b1,W2,b2) == 640+64+192+3, "jaringan 10-64-3 seharusnya 899 parameter"' }
      ]
    },

    {
      id: 'kerugian-gradien',
      judul: 'Binary cross-entropy & gradiennya',
      tingkat: 'Sedang',
      soal:
        '<p>Tulis tiga fungsi:</p>' +
        '<ul>' +
        '<li><code>bce(y, p)</code> — rata-rata binary cross-entropy. ' +
        '<code>y</code> berisi 0/1, <code>p</code> berisi peluang hasil sigmoid.</li>' +
        '<li><code>mse(y, p)</code> — rata-rata galat kuadrat.</li>' +
        '<li><code>d_bce_dz(y, p)</code> — gradien BCE terhadap <strong>pra-aktivasi z</strong> ' +
        '(bukan terhadap p), <em>dirata-ratakan</em> atas seluruh sampel.</li>' +
        '</ul>' +
        '<h2>Rumusnya</h2>' +
        '<pre><code>BCE = -mean( y*log(p) + (1-y)*log(1-p) )\n' +
        'MSE = mean( (p - y)^2 )\n\n' +
        'dBCE/dz = mean(p - y)      # sigmoid + BCE saling menyederhanakan</code></pre>' +
        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Wajib: jaga log dari nol</span>' +
        '<p>Kalau <code>p</code> tepat 0 atau 1, <code>log</code> menghasilkan <code>-inf</code> dan seluruh ' +
        'pelatihanmu jadi <code>nan</code>. Batasi dulu: <code>p = np.clip(p, 1e-12, 1 - 1e-12)</code>. ' +
        'Ini bukan kerapian — ini keharusan yang dilakukan semua pustaka sungguhan.</p></div>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Ketiganya mengembalikan satu bilangan (skalar), bukan array. ' +
        '<code>np.mean(...)</code> sudah otomatis meratakan seluruh elemen.</p>',
        '<p>Kalau hasilnya <code>nan</code> di uji "peluang ekstrem", berarti <code>np.clip</code>-nya ' +
        'belum kamu pasang, atau dipasang setelah <code>log</code> — harus sebelum.</p>',
        '<p><code>d_bce_dz</code> sengaja tidak butuh <code>log</code> sama sekali. ' +
        'Itulah keindahan pasangan sigmoid + cross-entropy: <code>np.mean(p - y)</code>, selesai.</p>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def bce(y, p):\n' +
'    """Rata-rata binary cross-entropy."""\n' +
'    y = np.asarray(y, dtype=float)\n' +
'    p = np.asarray(p, dtype=float)\n' +
'    # TODO: batasi p dulu, baru hitung\n' +
'    pass\n' +
'\n' +
'\n' +
'def mse(y, p):\n' +
'    """Rata-rata galat kuadrat."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def d_bce_dz(y, p):\n' +
'    """Gradien BCE terhadap pra-aktivasi z, dirata-ratakan."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'y = np.array([1., 0., 1., 0.])\n' +
'p = np.array([0.9, 0.1, 0.8, 0.3])\n' +
'print("BCE      :", round(float(bce(y, p)), 6))\n' +
'print("MSE      :", round(float(mse(y, p)), 6))\n' +
'print("dBCE/dz  :", round(float(d_bce_dz(y, p)), 6))\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def bce(y, p):\n' +
'    y = np.asarray(y, dtype=float)\n' +
'    p = np.clip(np.asarray(p, dtype=float), 1e-12, 1 - 1e-12)\n' +
'    return float(-np.mean(y * np.log(p) + (1 - y) * np.log(1 - p)))\n' +
'\n' +
'\n' +
'def mse(y, p):\n' +
'    y = np.asarray(y, dtype=float)\n' +
'    p = np.asarray(p, dtype=float)\n' +
'    return float(np.mean((p - y) ** 2))\n' +
'\n' +
'\n' +
'def d_bce_dz(y, p):\n' +
'    y = np.asarray(y, dtype=float)\n' +
'    p = np.asarray(p, dtype=float)\n' +
'    return float(np.mean(p - y))\n',
      uji: [
        { nama: 'BCE bernilai kecil saat tebakan bagus',
          kode: 'import numpy as np\n' +
                'v = float(bce(np.array([1.,0.]), np.array([0.99, 0.01])))\n' +
                'assert v < 0.02, f"tebakan nyaris sempurna harusnya rugi kecil, dapatnya {v}"' },
        { nama: 'BCE bernilai besar saat tebakan percaya diri tapi salah',
          kode: 'import numpy as np\n' +
                'v = float(bce(np.array([1.]), np.array([0.01])))\n' +
                'assert abs(v - 4.60517) < 1e-3, f"bce(y=1, p=0.01) seharusnya sekitar 4.60517, dapatnya {v}"' },
        { nama: 'BCE dihitung pada contoh berisi campuran',
          kode: 'import numpy as np\n' +
                'v = float(bce(np.array([1.,0.,1.,0.]), np.array([0.9,0.1,0.8,0.3])))\n' +
                'assert abs(v - 0.19763488) < 1e-6, f"seharusnya 0.197635, dapatnya {v} - pastikan hasilnya dirata-ratakan, bukan dijumlahkan"' },
        { nama: 'BCE tidak menghasilkan nan pada peluang ekstrem',
          kode: 'import numpy as np\n' +
                'v = float(bce(np.array([1., 0.]), np.array([0.0, 1.0])))\n' +
                'assert np.isfinite(v), "hasilnya nan/inf - pasang np.clip pada p SEBELUM log"\n' +
                'assert v > 10, "tebakan yang salah total tetap harus menghasilkan rugi yang sangat besar"' },
        { nama: 'MSE benar',
          kode: 'import numpy as np\n' +
                'v = float(mse(np.array([1.,0.,1.]), np.array([0.5,0.5,0.5])))\n' +
                'assert abs(v - 0.25) < 1e-9, f"seharusnya 0.25, dapatnya {v}"\n' +
                'assert abs(float(mse(np.array([2.,4.]), np.array([2.,4.])))) < 1e-12, "prediksi sempurna -> MSE 0"' },
        { nama: 'gradien BCE terhadap z = rata-rata (p - y)',
          kode: 'import numpy as np\n' +
                'g = float(d_bce_dz(np.array([1.,0.,1.,0.]), np.array([0.9,0.1,0.8,0.3])))\n' +
                'assert abs(g - 0.025) < 1e-9, f"rata-rata dari (-0.1, 0.1, -0.2, 0.3) adalah 0.025; dapatnya {g}"' },
        { nama: 'gradien nol saat tebakan tepat',
          kode: 'import numpy as np\n' +
                'g = float(d_bce_dz(np.array([1.,0.]), np.array([1.,0.])))\n' +
                'assert abs(g) < 1e-12, "kalau p == y, gradiennya harus nol"' },
        { nama: 'gradien paling besar justru saat model salah total',
          kode: 'import numpy as np\n' +
                'kecil = abs(float(d_bce_dz(np.array([1.]), np.array([0.9]))))\n' +
                'besar = abs(float(d_bce_dz(np.array([1.]), np.array([0.01]))))\n' +
                'assert besar > kecil, "inilah kelebihan cross-entropy: makin salah, sinyal belajarnya makin kuat"' }
      ]
    },

    {
      id: 'backprop-xor',
      judul: 'Backpropagation: pecahkan XOR',
      tingkat: 'Menantang',
      soal:
        '<p>Soal puncak topik ini. Kerangka maju dan inisialisasi sudah disiapkan — ' +
        'tugasmu adalah menulis <strong>langkah mundurnya</strong> di dalam <code>latih</code>.</p>' +
        '<h2>Arsitektur</h2>' +
        '<p>2 masukan → <code>n_sembunyi</code> neuron tanh → 1 neuron sigmoid. Kerugian: binary cross-entropy.</p>' +
        '<h2>Yang harus kamu isi</h2>' +
        '<pre><code>d2  = A2 - Y                     # (n, 1)\n' +
        'dW2 = A1.T @ d2 / n              # (h, 1)\n' +
        'db2 = d2.sum(axis=0, keepdims=True) / n\n\n' +
        'd1  = (d2 @ W2.T) * (1 - A1**2)  # turunan tanh\n' +
        'dW1 = X.T @ d1 / n\n' +
        'db1 = d1.sum(axis=0, keepdims=True) / n</code></pre>' +
        '<p>lalu kurangkan tiap gradien dari parameternya, dikali <code>laju</code>.</p>' +
        '<h2>Yang diminta</h2>' +
        '<ul>' +
        '<li><code>latih(X, Y, n_sembunyi=8, laju=0.5, epoch=6000, seed=1)</code> → kembalikan ' +
        '<code>(W1, b1, W2, b2)</code>.</li>' +
        '<li><code>prediksi(X, W1, b1, W2, b2)</code> → array 0/1, hasil pembulatan pada ambang 0.5.</li>' +
        '</ul>' +
        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Kalau macet di 0.693</span>' +
        '<p>Angka 0,693 adalah <code>-log(0.5)</code> — artinya jaringanmu menjawab 0.5 untuk semuanya, ' +
        'alias menyerah. Penyebab tersering: turunan tanh (<code>1 - A1**2</code>) lupa dipasang, ' +
        'atau <code>W2.T</code> ditulis <code>W2</code>.</p></div>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Urutan yang benar: hitung <strong>semua</strong> gradien dulu (dW2, db2, dW1, db1), ' +
        '<em>baru</em> perbarui semua parameter. Kalau W2 kamu perbarui sebelum menghitung d1, ' +
        'd1-nya memakai bobot yang salah.</p>',
        '<p>Perhatikan bentuk arraynya. <code>Y</code> harus <code>(n, 1)</code>, bukan <code>(n,)</code> — ' +
        'kalau tidak, <code>A2 - Y</code> akan disiarkan jadi <code>(n, n)</code> secara diam-diam ' +
        'dan hasilnya kacau tanpa pesan error. Kerangkanya sudah mengurus ini dengan <code>reshape(-1, 1)</code>.</p>',
        '<p>Untuk memperbarui:</p><pre><code>W2 -= laju * dW2\nb2 -= laju * db2\nW1 -= laju * dW1\nb1 -= laju * db1</code></pre>' +
        '<p>Pakai <code>-=</code>, bukan <code>+=</code>. Kita <em>menuruni</em> gradien.</p>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def sigmoid(z):\n' +
'    return 1 / (1 + np.exp(-z))\n' +
'\n' +
'\n' +
'def latih(X, Y, n_sembunyi=8, laju=0.5, epoch=6000, seed=1):\n' +
'    X = np.asarray(X, dtype=float)\n' +
'    Y = np.asarray(Y, dtype=float).reshape(-1, 1)\n' +
'    n = len(X)\n' +
'\n' +
'    rng = np.random.default_rng(seed)\n' +
'    W1 = rng.normal(0, 1, (X.shape[1], n_sembunyi))\n' +
'    b1 = np.zeros((1, n_sembunyi))\n' +
'    W2 = rng.normal(0, 1, (n_sembunyi, 1))\n' +
'    b2 = np.zeros((1, 1))\n' +
'\n' +
'    for _ in range(epoch):\n' +
'        # ---------- MAJU (sudah jadi) ----------\n' +
'        Z1 = X @ W1 + b1\n' +
'        A1 = np.tanh(Z1)\n' +
'        Z2 = A1 @ W2 + b2\n' +
'        A2 = sigmoid(Z2)\n' +
'\n' +
'        # ---------- MUNDUR (tugasmu) ----------\n' +
'        # TODO: d2, dW2, db2\n' +
'        # TODO: d1, dW1, db1\n' +
'\n' +
'        # ---------- PERBARUI (tugasmu) ----------\n' +
'        # TODO: kurangkan laju * gradien dari tiap parameter\n' +
'        pass\n' +
'\n' +
'    return W1, b1, W2, b2\n' +
'\n' +
'\n' +
'def prediksi(X, W1, b1, W2, b2):\n' +
'    """Kembalikan array 0/1."""\n' +
'    # TODO: jalankan langkah maju, lalu bulatkan pada ambang 0.5\n' +
'    pass\n' +
'\n' +
'\n' +
'X = np.array([[0.,0.], [0.,1.], [1.,0.], [1.,1.]])\n' +
'Y = np.array([0., 1., 1., 0.])\n' +
'\n' +
'W1, b1, W2, b2 = latih(X, Y)\n' +
'print("tebakan:", np.asarray(prediksi(X, W1, b1, W2, b2)).ravel())\n' +
'print("target :", Y)\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def sigmoid(z):\n' +
'    return 1 / (1 + np.exp(-z))\n' +
'\n' +
'\n' +
'def latih(X, Y, n_sembunyi=8, laju=0.5, epoch=6000, seed=1):\n' +
'    X = np.asarray(X, dtype=float)\n' +
'    Y = np.asarray(Y, dtype=float).reshape(-1, 1)\n' +
'    n = len(X)\n' +
'\n' +
'    rng = np.random.default_rng(seed)\n' +
'    W1 = rng.normal(0, 1, (X.shape[1], n_sembunyi))\n' +
'    b1 = np.zeros((1, n_sembunyi))\n' +
'    W2 = rng.normal(0, 1, (n_sembunyi, 1))\n' +
'    b2 = np.zeros((1, 1))\n' +
'\n' +
'    for _ in range(epoch):\n' +
'        Z1 = X @ W1 + b1\n' +
'        A1 = np.tanh(Z1)\n' +
'        Z2 = A1 @ W2 + b2\n' +
'        A2 = sigmoid(Z2)\n' +
'\n' +
'        d2 = A2 - Y\n' +
'        dW2 = A1.T @ d2 / n\n' +
'        db2 = d2.sum(axis=0, keepdims=True) / n\n' +
'\n' +
'        d1 = (d2 @ W2.T) * (1 - A1 ** 2)\n' +
'        dW1 = X.T @ d1 / n\n' +
'        db1 = d1.sum(axis=0, keepdims=True) / n\n' +
'\n' +
'        W2 -= laju * dW2\n' +
'        b2 -= laju * db2\n' +
'        W1 -= laju * dW1\n' +
'        b1 -= laju * db1\n' +
'\n' +
'    return W1, b1, W2, b2\n' +
'\n' +
'\n' +
'def prediksi(X, W1, b1, W2, b2):\n' +
'    X = np.asarray(X, dtype=float)\n' +
'    A1 = np.tanh(X @ W1 + b1)\n' +
'    A2 = sigmoid(A1 @ W2 + b2)\n' +
'    return (A2 > 0.5).astype(int).ravel()\n',
      uji: [
        { nama: 'XOR terpecahkan sempurna (4 dari 4)',
          kode: 'import numpy as np\n' +
                'X = np.array([[0.,0.],[0.,1.],[1.,0.],[1.,1.]]); Y = np.array([0.,1.,1.,0.])\n' +
                'W1,b1,W2,b2 = latih(X, Y)\n' +
                'p = np.asarray(prediksi(X,W1,b1,W2,b2)).ravel().astype(int)\n' +
                'assert list(p) == [0,1,1,0], f"seharusnya [0,1,1,0], dapatnya {list(p)} - kalau semuanya sama, cek turunan tanh dan W2.T"' },
        { nama: 'kerugian benar-benar turun',
          kode: 'import numpy as np\n' +
                'X = np.array([[0.,0.],[0.,1.],[1.,0.],[1.,1.]]); Y = np.array([0.,1.,1.,0.])\n' +
                'W1,b1,W2,b2 = latih(X, Y, epoch=6000)\n' +
                'A1 = np.tanh(X @ W1 + b1); A2 = 1/(1+np.exp(-(A1 @ W2 + b2)))\n' +
                'rugi = float(-np.mean(Y.reshape(-1,1)*np.log(A2+1e-12) + (1-Y.reshape(-1,1))*np.log(1-A2+1e-12)))\n' +
                'assert rugi < 0.1, f"BCE akhir seharusnya jauh di bawah 0.693, dapatnya {rugi:.4f}"' },
        { nama: 'juga bisa gerbang AND',
          kode: 'import numpy as np\n' +
                'X = np.array([[0.,0.],[0.,1.],[1.,0.],[1.,1.]]); Y = np.array([0.,0.,0.,1.])\n' +
                'W1,b1,W2,b2 = latih(X, Y, epoch=4000)\n' +
                'p = np.asarray(prediksi(X,W1,b1,W2,b2)).ravel().astype(int)\n' +
                'assert list(p) == [0,0,0,1], f"AND seharusnya [0,0,0,1], dapatnya {list(p)}"' },
        { nama: 'bentuk parameter yang dikembalikan benar',
          kode: 'import numpy as np\n' +
                'X = np.array([[0.,0.],[0.,1.],[1.,0.],[1.,1.]]); Y = np.array([0.,1.,1.,0.])\n' +
                'W1,b1,W2,b2 = latih(X, Y, n_sembunyi=5, epoch=10)\n' +
                'assert W1.shape == (2,5), f"W1 harus (2,5), dapatnya {W1.shape}"\n' +
                'assert W2.shape == (5,1), f"W2 harus (5,1), dapatnya {W2.shape}"\n' +
                'assert b1.shape == (1,5) and b2.shape == (1,1), "bentuk bias berubah - kemungkinan keepdims terlewat"' },
        { nama: 'parameter benar-benar berubah dari nilai awalnya',
          kode: 'import numpy as np\n' +
                'X = np.array([[0.,0.],[0.,1.],[1.,0.],[1.,1.]]); Y = np.array([0.,1.,1.,0.])\n' +
                'W1a,_,_,_ = latih(X, Y, epoch=0)\n' +
                'W1b,_,_,_ = latih(X, Y, epoch=300)\n' +
                'assert not np.allclose(W1a, W1b), "W1 tidak berubah sama sekali - langkah pembaruannya belum jalan"' },
        { nama: 'jaringan tetap belajar pada data 3 fitur',
          kode: 'import numpy as np\n' +
                'X = np.array([[0.,0.,1.],[0.,1.,1.],[1.,0.,1.],[1.,1.,1.],[0.,0.,0.],[1.,1.,0.]])\n' +
                'Y = np.array([0.,1.,1.,0.,1.,1.])\n' +
                'W1,b1,W2,b2 = latih(X, Y, n_sembunyi=10, laju=0.5, epoch=8000)\n' +
                'p = np.asarray(prediksi(X,W1,b1,W2,b2)).ravel().astype(int)\n' +
                'benar = sum(int(a==b) for a,b in zip(p, Y.astype(int)))\n' +
                'assert benar >= 5, f"seharusnya menguasai minimal 5 dari 6 pola, dapatnya {benar}"' }
      ]
    },

    {
      id: 'optimizer-momentum',
      judul: 'SGD, momentum, dan Adam',
      tingkat: 'Menantang',
      soal:
        '<p>Bandingkan tiga optimizer pada fungsi yang sama. Semuanya menerima ' +
        '<code>gradien</code> (sebuah fungsi), <code>awal</code> (array titik mula), dan mengembalikan ' +
        'posisi akhir sebagai array NumPy.</p>' +
        '<ul>' +
        '<li><code>sgd(gradien, awal, laju=0.1, langkah=50)</code></li>' +
        '<li><code>momentum(gradien, awal, laju=0.1, beta=0.9, langkah=50)</code></li>' +
        '<li><code>adam(gradien, awal, laju=0.1, b1=0.9, b2=0.999, eps=1e-8, langkah=50)</code></li>' +
        '</ul>' +
        '<h2>Rumusnya</h2>' +
        '<pre><code># SGD\n' +
        'p = p - laju * g\n\n' +
        '# Momentum  (v mulai dari nol)\n' +
        'v = beta * v + (1 - beta) * g\n' +
        'p = p - laju * v\n\n' +
        '# Adam  (m dan v mulai dari nol, t dihitung mulai 1)\n' +
        'm = b1 * m + (1 - b1) * g\n' +
        'v = b2 * v + (1 - b2) * g**2\n' +
        'm_topi = m / (1 - b1**t)\n' +
        'v_topi = v / (1 - b2**t)\n' +
        'p = p - laju * m_topi / (sqrt(v_topi) + eps)</code></pre>' +
        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Jangan lupa koreksi bias</span>' +
        '<p><code>t</code> dimulai dari <strong>1</strong>, bukan 0. Kalau dimulai dari 0, ' +
        'pembaginya jadi <code>1 - 1 = 0</code> dan hasilnya langsung <code>inf</code>. ' +
        'Gunakan <code>for t in range(1, langkah + 1)</code>.</p></div>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Salin dulu titik awalnya supaya array milik pemanggil tidak ikut berubah: ' +
        '<code>p = np.array(awal, dtype=float)</code>. Ini juga diperiksa oleh salah satu uji.</p>',
        '<p><code>v</code> dan <code>m</code> harus berbentuk sama dengan <code>p</code>. ' +
        'Cara amannya: <code>v = np.zeros_like(p)</code>.</p>',
        '<p>Di Adam, semua operasinya elementwise — <code>g**2</code>, <code>np.sqrt(v_topi)</code>, ' +
        'dan pembagiannya berlaku per komponen. Jangan pakai <code>np.linalg.norm</code> atau ' +
        '<code>np.sum</code> di mana pun.</p>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def sgd(gradien, awal, laju=0.1, langkah=50):\n' +
'    p = np.array(awal, dtype=float)\n' +
'    # TODO\n' +
'    return p\n' +
'\n' +
'\n' +
'def momentum(gradien, awal, laju=0.1, beta=0.9, langkah=50):\n' +
'    p = np.array(awal, dtype=float)\n' +
'    v = np.zeros_like(p)\n' +
'    # TODO\n' +
'    return p\n' +
'\n' +
'\n' +
'def adam(gradien, awal, laju=0.1, b1=0.9, b2=0.999, eps=1e-8, langkah=50):\n' +
'    p = np.array(awal, dtype=float)\n' +
'    m = np.zeros_like(p)\n' +
'    v = np.zeros_like(p)\n' +
'    # TODO: ingat, t mulai dari 1\n' +
'    return p\n' +
'\n' +
'\n' +
'# Lembah sempit: curam di sumbu kedua, landai di sumbu pertama\n' +
'def g_lembah(p):\n' +
'    return np.array([2 * p[0], 40 * p[1]])\n' +
'\n' +
'awal = np.array([5.0, 1.0])\n' +
'print("target: [0, 0]\\n")\n' +
'print("sgd     :", np.round(sgd(g_lembah, awal, 0.04), 5))\n' +
'print("momentum:", np.round(momentum(g_lembah, awal, 0.04), 5))\n' +
'print("adam    :", np.round(adam(g_lembah, awal, 0.3), 5))\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def sgd(gradien, awal, laju=0.1, langkah=50):\n' +
'    p = np.array(awal, dtype=float)\n' +
'    for _ in range(langkah):\n' +
'        p = p - laju * gradien(p)\n' +
'    return p\n' +
'\n' +
'\n' +
'def momentum(gradien, awal, laju=0.1, beta=0.9, langkah=50):\n' +
'    p = np.array(awal, dtype=float)\n' +
'    v = np.zeros_like(p)\n' +
'    for _ in range(langkah):\n' +
'        g = gradien(p)\n' +
'        v = beta * v + (1 - beta) * g\n' +
'        p = p - laju * v\n' +
'    return p\n' +
'\n' +
'\n' +
'def adam(gradien, awal, laju=0.1, b1=0.9, b2=0.999, eps=1e-8, langkah=50):\n' +
'    p = np.array(awal, dtype=float)\n' +
'    m = np.zeros_like(p)\n' +
'    v = np.zeros_like(p)\n' +
'    for t in range(1, langkah + 1):\n' +
'        g = gradien(p)\n' +
'        m = b1 * m + (1 - b1) * g\n' +
'        v = b2 * v + (1 - b2) * g ** 2\n' +
'        m_topi = m / (1 - b1 ** t)\n' +
'        v_topi = v / (1 - b2 ** t)\n' +
'        p = p - laju * m_topi / (np.sqrt(v_topi) + eps)\n' +
'    return p\n',
      uji: [
        { nama: 'SGD menuruni parabola sederhana',
          kode: 'import numpy as np\n' +
                'g = lambda p: 2 * p\n' +
                'h = np.asarray(sgd(g, np.array([10.0]), laju=0.1, langkah=50), dtype=float)\n' +
                'assert abs(float(h[0])) < 1e-3, f"seharusnya mendekati 0, dapatnya {float(h[0])}"' },
        { nama: 'SGD dengan 0 langkah mengembalikan titik awal',
          kode: 'import numpy as np\n' +
                'g = lambda p: 2 * p\n' +
                'h = np.asarray(sgd(g, np.array([3.0, -4.0]), langkah=0), dtype=float)\n' +
                'assert np.allclose(h, [3.0, -4.0]), "tanpa langkah, posisinya tidak boleh berubah"' },
        { nama: 'array awal milik pemanggil tidak ikut berubah',
          kode: 'import numpy as np\n' +
                'g = lambda p: 2 * p\n' +
                'awal = np.array([5.0, 5.0])\n' +
                'sgd(g, awal, langkah=20); momentum(g, awal, langkah=20); adam(g, awal, langkah=20)\n' +
                'assert np.allclose(awal, [5.0, 5.0]), "salin dulu titik awalnya - jangan mengubah array milik pemanggil"' },
        { nama: 'momentum dengan beta=0 setara dengan SGD',
          kode: 'import numpy as np\n' +
                'g = lambda p: 2 * p\n' +
                'a = np.asarray(sgd(g, np.array([7.0, -3.0]), laju=0.1, langkah=25), dtype=float)\n' +
                'b = np.asarray(momentum(g, np.array([7.0, -3.0]), laju=0.1, beta=0.0, langkah=25), dtype=float)\n' +
                'assert np.allclose(a, b), f"dengan beta=0, v selalu sama dengan gradien, jadi hasilnya harus identik dengan SGD (sgd={a}, mom={b})"' },
        { nama: 'momentum meredam gradien yang berisik',
          kode: 'import numpy as np\n' +
                'def bikin():\n' +
                '    t = [0]\n' +
                '    def g(p):\n' +
                '        t[0] += 1\n' +
                '        derau = 10.0 if t[0] % 2 else -10.0   # rata-ratanya nol\n' +
                '        return 2 * p + derau\n' +
                '    return g\n' +
                'a = float(abs(np.asarray(sgd(bikin(), np.array([5.0]), laju=0.1, langkah=60), dtype=float)[0]))\n' +
                'b = float(abs(np.asarray(momentum(bikin(), np.array([5.0]), laju=0.1, beta=0.9, langkah=60), dtype=float)[0]))\n' +
                'assert b < a, f"derau yang berganti tanda harus saling menghapus di dalam v, jadi momentum berakhir lebih dekat ke 0 (sgd={a:.4f}, momentum={b:.4f})"' },
        { nama: 'momentum memakai v yang dimulai dari nol',
          kode: 'import numpy as np\n' +
                'g = lambda p: np.array([1.0])\n' +
                'h = np.asarray(momentum(g, np.array([0.0]), laju=1.0, beta=0.9, langkah=1), dtype=float)\n' +
                'assert abs(float(h[0]) + 0.1) < 1e-9, f"satu langkah: v = 0.1*1 = 0.1, jadi p = -0.1; dapatnya {float(h[0])}"' },
        { nama: 'Adam memakai koreksi bias dengan benar',
          kode: 'import numpy as np\n' +
                'g = lambda p: np.array([1.0])\n' +
                'h = np.asarray(adam(g, np.array([0.0]), laju=0.1, langkah=1), dtype=float)\n' +
                'assert abs(float(h[0]) + 0.1) < 1e-6, f"dengan koreksi bias, langkah pertama Adam harus tepat -laju (yaitu -0.1); dapatnya {float(h[0])} - kalau sekitar -0.0032 berarti koreksi biasnya belum dipasang"' },
        { nama: 'Adam sampai ke dasar lembah sempit',
          kode: 'import numpy as np\n' +
                'g = lambda p: np.array([2*p[0], 40*p[1]])\n' +
                'h = np.asarray(adam(g, np.array([5.,1.]), laju=0.3, langkah=100), dtype=float)\n' +
                'assert float(np.linalg.norm(h)) < 0.05, f"setelah 100 langkah harusnya sangat dekat ke [0,0], dapatnya {np.round(h,4)}"' },
        { nama: 'Adam bekerja per komponen, bukan digabung',
          kode: 'import numpy as np\n' +
                'g = lambda p: np.array([1.0, 100.0])\n' +
                'h = np.asarray(adam(g, np.array([0.0, 0.0]), laju=0.1, langkah=1), dtype=float)\n' +
                'assert abs(float(h[0]) - float(h[1])) < 1e-6, "gradien 1 dan 100 harus menghasilkan langkah yang SAMA besarnya - itulah inti laju adaptif per parameter"' }
      ]
    }
  ]
});
