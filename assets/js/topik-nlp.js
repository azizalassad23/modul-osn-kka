/* ============================================================
   TOPIK 4 — Pengolahan Bahasa Alami (NLP)
   ============================================================ */

Modul.daftarkan({
  id: 'nlp',
  judul: 'Pengolahan Bahasa Alami',
  judulPendek: 'NLP',
  warna: '#8A5A2B',
  perkiraanMenit: 60,
  kalimatSampul:
    'Dari menghitung kata sampai self-attention. Tokenisasi, TF-IDF, embedding, dan mekanisme attention ' +
    'yang menyalakan seluruh era transformer — semuanya ditulis tangan dengan NumPy.',
  ringkasan:
    'Komputer tidak bisa membaca. Yang bisa dilakukannya cuma berhitung. Jadi seluruh NLP sebenarnya adalah ' +
    'satu pertanyaan panjang: bagaimana mengubah kata jadi angka tanpa membuang maknanya?',

  bagian: [

    /* ---------------------------------------------------- */
    {
      id: 'teks-jadi-angka',
      judul: 'Dari kata menjadi angka',
      isi: [
        '<p>Langkah pertama selalu <strong>tokenisasi</strong>: memotong teks jadi satuan-satuan kecil. ' +
        'Kedengarannya sepele, tapi keputusan di sini memengaruhi semua yang datang setelahnya.</p>',

        {
          nama: 'tokenisasi.py',
          kode:
'import re\n' +
'\n' +
'teks = "Filmnya bagus banget! Aku suka, walaupun agak panjang."\n' +
'\n' +
'print("1. Pisah spasi polos:")\n' +
'print("  ", teks.split())\n' +
'\n' +
'print("\\n2. Huruf kecil + buang tanda baca:")\n' +
'bersih = re.findall(r"[a-z0-9]+", teks.lower())\n' +
'print("  ", bersih)\n' +
'\n' +
'print("\\n3. Per karakter:")\n' +
'print("  ", list(teks[:20]))\n' +
'\n' +
'print("\\nCara pertama menganggap \'bagus\' dan \'bagus!\' sebagai dua kata berbeda.")\n' +
'print("Itu hampir selalu bukan yang kamu mau.")'
        },

        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Tingkat</th><th>Contoh</th><th>Untung</th><th>Rugi</th></tr>' +
        '<tr><td>Kata</td><td>["saya", "makan"]</td><td>Intuitif, langsung bermakna</td><td>Kosakata membengkak; kata baru jadi &lt;UNK&gt; (tak dikenal)</td></tr>' +
        '<tr><td>Karakter</td><td>["s","a","y","a"]</td><td>Kosakata sangat kecil; tidak pernah ada kata asing</td><td>Urutan jadi sangat panjang; maknanya jauh</td></tr>' +
        '<tr><td><strong>Subword</strong></td><td>["meng", "##hitung"]</td><td>Jalan tengah — kata langka dipecah, kata umum utuh</td><td>Lebih rumit dibuatnya</td></tr>' +
        '</table></div>',

        '<div class="sisip"><span class="sisip__tajuk">Subword adalah standar sekarang</span>' +
        '<p>BPE (<em>Byte Pair Encoding</em>), WordPiece, dan SentencePiece semuanya bekerja dengan prinsip yang sama: ' +
        'mulai dari karakter, lalu berulang kali gabungkan pasangan yang paling sering muncul bersebelahan. ' +
        'Hasilnya, kata umum seperti "makan" tetap satu token, sementara kata langka seperti ' +
        '"mengkonstitusionalkan" dipecah jadi beberapa potongan yang masih bermakna. GPT dan BERT ' +
        'dua-duanya memakai pendekatan ini.</p></div>',

        '<h3>Praproses lain yang sering ditanyakan</h3>',
        '<ul>' +
        '<li><strong>Stopword removal</strong> — buang kata yang terlalu umum ("yang", "di", "dan"). ' +
        'Berguna untuk pencarian dokumen; <em>berbahaya</em> untuk analisis sentimen, karena kata ' +
        '"tidak" biasanya masuk daftar stopword padahal dia yang membalik seluruh makna kalimat.</li>' +
        '<li><strong>Stemming</strong> — potong imbuhan secara kasar. "membaca" → "baca", tapi juga ' +
        '"belajar" → "ajar". Cepat tapi sering salah.</li>' +
        '<li><strong>Lemmatization</strong> — kembalikan ke bentuk kamus dengan bantuan aturan bahasa. ' +
        'Lebih akurat, lebih lambat.</li>' +
        '</ul>',

        '<h3>Bag of Words</h3>',
        '<p>Cara paling tua dan paling sederhana: satu dokumen jadi satu vektor berisi jumlah kemunculan ' +
        'tiap kata dalam kosakata.</p>',

        {
          nama: 'bag-of-words.py',
          kode:
'import re\n' +
'import numpy as np\n' +
'\n' +
'dokumen = [\n' +
'    "film ini bagus sekali",\n' +
'    "film ini jelek sekali",\n' +
'    "aktingnya bagus tapi ceritanya jelek",\n' +
']\n' +
'\n' +
'def potong(t):\n' +
'    return re.findall(r"[a-z0-9]+", t.lower())\n' +
'\n' +
'# Kosakata: semua kata unik, diurutkan supaya hasilnya konsisten\n' +
'kosakata = sorted({k for d in dokumen for k in potong(d)})\n' +
'indeks = {k: i for i, k in enumerate(kosakata)}\n' +
'\n' +
'X = np.zeros((len(dokumen), len(kosakata)), dtype=int)\n' +
'for baris, d in enumerate(dokumen):\n' +
'    for kata in potong(d):\n' +
'        X[baris, indeks[kata]] += 1\n' +
'\n' +
'print("kosakata:", kosakata)\n' +
'print("\\nmatriks dokumen-kata:")\n' +
'lebar = max(len(k) for k in kosakata)\n' +
'print(" " * 12 + " ".join(f"{k[:6]:>7}" for k in kosakata))\n' +
'for i, baris in enumerate(X):\n' +
'    print(f"dokumen {i}: " + " ".join(f"{v:>7}" for v in baris))'
        },

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Kelemahan besar Bag of Words</span>' +
        '<p>Urutan kata hilang total. "Anjing menggigit orang" dan "Orang menggigit anjing" ' +
        'menghasilkan vektor yang <strong>persis sama</strong>. Untuk mengklasifikasikan topik berita ' +
        'itu masih lumayan; untuk memahami kalimat, jelas tidak cukup.</p>' +
        '<p>Tambalan klasiknya: <strong>n-gram</strong> — perlakukan pasangan kata bersebelahan sebagai ' +
        'satu satuan. "tidak bagus" jadi satu token, sehingga negasinya tertangkap. ' +
        'Harganya: ukuran kosakata meledak.</p></div>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'tfidf',
      judul: 'TF-IDF: tidak semua kata sama pentingnya',
      isi: [
        '<p>Masalah Bag of Words: kata "yang" muncul 50 kali di setiap dokumen, sementara kata "termodinamika" ' +
        'muncul 2 kali di satu dokumen saja. Menurut hitungan mentah, "yang" jauh lebih penting. ' +
        'Padahal justru sebaliknya.</p>',

        '<div class="rumus">TF-IDF(kata, dok) = TF(kata, dok) × IDF(kata)' +
        '<small>TF = seberapa sering kata itu di dokumen ini. IDF = seberapa <em>langka</em> kata itu di seluruh koleksi.</small></div>',

        '<div class="rumus">TF = jumlah kemunculan / total kata dalam dokumen<br>' +
        'IDF = log( N / df ) &nbsp;&nbsp;&nbsp; atau &nbsp;&nbsp;&nbsp; log( N / (1 + df) ) + 1' +
        '<small>N = jumlah dokumen, df = berapa dokumen yang memuat kata itu. ' +
        'Varian dengan <code>1 +</code> disebut <em>smoothing</em>, dipasang supaya tidak pernah membagi nol. ' +
        'Soal biasanya menyebutkan varian mana yang dipakai — baca dengan teliti.</small></div>',

        {
          nama: 'tfidf.py',
          kode:
'import re, math\n' +
'from collections import Counter\n' +
'\n' +
'dokumen = [\n' +
'    "kucing suka makan ikan",\n' +
'    "anjing suka makan tulang",\n' +
'    "kucing dan anjing sama-sama hewan peliharaan",\n' +
'    "ikan hidup di air",\n' +
']\n' +
'\n' +
'def potong(t):\n' +
'    return re.findall(r"[a-z]+", t.lower())\n' +
'\n' +
'terpotong = [potong(d) for d in dokumen]\n' +
'N = len(dokumen)\n' +
'\n' +
'# df: berapa dokumen yang memuat kata ini\n' +
'df = Counter()\n' +
'for kata in terpotong:\n' +
'    for k in set(kata):\n' +
'        df[k] += 1\n' +
'\n' +
'def tfidf(kata, dok_kata):\n' +
'    tf = dok_kata.count(kata) / len(dok_kata)\n' +
'    idf = math.log(N / df[kata]) if df[kata] else 0.0\n' +
'    return tf * idf\n' +
'\n' +
'print(f"{\'kata\':<14}{\'df\':>4}{\'IDF\':>9}   arti")\n' +
'for k in ["suka", "kucing", "ikan", "tulang", "air"]:\n' +
'    idf = math.log(N / df[k])\n' +
'    arti = "muncul di mana-mana -> tidak informatif" if idf < 0.8 else "khas -> informatif"\n' +
'    print(f"{k:<14}{df[k]:>4}{idf:>9.4f}   {arti}")\n' +
'\n' +
'print("\\nSkor TF-IDF untuk dokumen 0 (\'kucing suka makan ikan\'):")\n' +
'skor = {k: tfidf(k, terpotong[0]) for k in set(terpotong[0])}\n' +
'for k, v in sorted(skor.items(), key=lambda x: -x[1]):\n' +
'    print(f"  {k:<10} {v:.4f}")\n' +
'print("\\nKata yang khas naik ke atas; kata yang dipakai dokumen lain turun ke bawah.")\n' +
'print("Kalau ada kata yang muncul di SEMUA dokumen, IDF-nya log(1) = 0,")\n' +
'print("sehingga TF-IDF-nya nol - stopword tersaring dengan sendirinya.")'
        },

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Ciri yang gampang diingat</span>' +
        '<p>Kalau sebuah kata muncul di <strong>semua</strong> dokumen, maka df = N, sehingga ' +
        'IDF = log(N/N) = log(1) = <strong>0</strong>. TF-IDF-nya nol. Dengan kata lain, ' +
        'TF-IDF membuang stopword secara otomatis, tanpa perlu daftar stopword sama sekali. ' +
        'Itulah keindahannya.</p></div>',

        '<h3>Untuk apa dipakai</h3>',
        '<ul>' +
        '<li><strong>Mesin pencari</strong> — mencari dokumen yang paling relevan dengan kata kunci.</li>' +
        '<li><strong>Klasifikasi teks</strong> — TF-IDF + regresi logistik masih jadi baseline yang sangat kuat, ' +
        'dan seringkali cukup.</li>' +
        '<li><strong>Ekstraksi kata kunci</strong> — ambil beberapa kata dengan TF-IDF tertinggi dari sebuah dokumen.</li>' +
        '</ul>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'embedding',
      judul: 'Embedding: makna sebagai arah di ruang',
      isi: [
        '<p>Bag of Words dan TF-IDF punya satu cacat mendasar: menurut keduanya, "mobil" dan "kendaraan" ' +
        'sama sekali tidak berhubungan — sama tidak berhubungannya dengan "mobil" dan "pisang". ' +
        'Tiap kata adalah kolom terpisah yang saling tegak lurus.</p>',

        '<p><strong>Word embedding</strong> memperbaikinya: tiap kata diwakili satu vektor rapat berisi ' +
        'beberapa ratus angka, dan kata-kata yang maknanya mirip diletakkan berdekatan.</p>',

        '<div class="rumus">Distributional hypothesis:<br>"Kamu mengenali sebuah kata dari kata-kata yang menemaninya."' +
        '<small>Kalimat J.R. Firth (1957) ini adalah landasan seluruh embedding modern. ' +
        'Kalau dua kata sering muncul di lingkungan yang sama, maknanya kemungkinan besar mirip.</small></div>',

        '<h3>Mengukur kemiripan: kosinus</h3>',
        '<div class="rumus">cos(a, b) = (a · b) / (‖a‖ ‖b‖)' +
        '<small>Bernilai 1 kalau searah, 0 kalau tegak lurus, −1 kalau berlawanan. ' +
        'Yang diukur adalah <em>arah</em>, bukan panjang — dan itu justru yang kita mau, ' +
        'karena kata yang sering muncul cenderung punya vektor yang panjang tanpa alasan yang bermakna.</small></div>',

        {
          nama: 'kemiripan-kosinus.py',
          kode:
'import numpy as np\n' +
'\n' +
'def kosinus(a, b):\n' +
'    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))\n' +
'\n' +
'# Embedding mainan 4 dimensi. Bayangkan sumbunya kira-kira:\n' +
'# [hidup, berkaki, kendaraan, dapat-dimakan]\n' +
'kata = {\n' +
'    "kucing":  np.array([0.9, 0.9, 0.0, 0.1]),\n' +
'    "anjing":  np.array([0.9, 0.9, 0.0, 0.1]),\n' +
'    "harimau": np.array([0.9, 0.9, 0.0, 0.0]),\n' +
'    "mobil":   np.array([0.0, 0.0, 0.9, 0.0]),\n' +
'    "truk":    np.array([0.0, 0.0, 0.9, 0.0]),\n' +
'    "apel":    np.array([0.3, 0.0, 0.0, 0.9]),\n' +
'}\n' +
'\n' +
'pasangan = [("kucing","anjing"), ("kucing","harimau"), ("mobil","truk"),\n' +
'            ("kucing","mobil"), ("apel","kucing")]\n' +
'for a, b in pasangan:\n' +
'    print(f"  {a:<9} vs {b:<9} -> {kosinus(kata[a], kata[b]):.4f}")\n' +
'\n' +
'print("\\nCari yang paling mirip dengan \'kucing\':")\n' +
'skor = {k: kosinus(kata["kucing"], v) for k, v in kata.items() if k != "kucing"}\n' +
'for k, v in sorted(skor.items(), key=lambda x: -x[1]):\n' +
'    print(f"  {v:.4f}  {k}")'
        },

        '<h3>Aritmetika kata</h3>',
        '<p>Temuan yang bikin heboh saat word2vec terbit: hubungan antar kata ternyata tersimpan sebagai ' +
        '<em>arah</em> yang konsisten di ruang vektor. Sehingga penjumlahan dan pengurangan vektor jadi bermakna.</p>',
        '<div class="rumus">vektor("raja") − vektor("pria") + vektor("wanita") ≈ vektor("ratu")</div>',

        {
          nama: 'aritmetika-kata.py',
          kode:
'import numpy as np\n' +
'\n' +
'def kosinus(a, b):\n' +
'    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))\n' +
'\n' +
'# Sumbunya kira-kira: [kebangsawanan, kelaki-lakian, kewanitaan, kemudaan]\n' +
'v = {\n' +
'    "raja":     np.array([0.9, 0.8, 0.0, 0.2]),\n' +
'    "ratu":     np.array([0.9, 0.0, 0.8, 0.2]),\n' +
'    "pria":     np.array([0.1, 0.9, 0.0, 0.3]),\n' +
'    "wanita":   np.array([0.1, 0.0, 0.9, 0.3]),\n' +
'    "pangeran": np.array([0.8, 0.8, 0.0, 0.9]),\n' +
'}\n' +
'\n' +
'hasil = v["raja"] - v["pria"] + v["wanita"]\n' +
'print("raja - pria + wanita =", np.round(hasil, 3), "\\n")\n' +
'\n' +
'for k, vek in v.items():\n' +
'    tanda = "  <-- paling dekat" if k == "ratu" else ""\n' +
'    print(f"  kemiripan dengan {k:<9}: {kosinus(hasil, vek):.4f}{tanda}")'
        },

        '<h3>Cara embedding dilatih</h3>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Metode</th><th>Tugas latihnya</th></tr>' +
        '<tr><td>Word2Vec — Skip-gram</td><td>Diberi satu kata, tebak kata-kata di sekitarnya.</td></tr>' +
        '<tr><td>Word2Vec — CBOW</td><td>Kebalikannya: diberi kata sekitar, tebak kata tengahnya.</td></tr>' +
        '<tr><td>GloVe</td><td>Faktorisasi matriks statistik kemunculan bersama antar kata.</td></tr>' +
        '<tr><td>FastText</td><td>Seperti word2vec tapi memakai potongan huruf, jadi kata baru pun tetap dapat vektor.</td></tr>' +
        '<tr><td><strong>BERT / GPT</strong></td><td>Kontekstual — vektornya berubah tergantung kalimatnya.</td></tr>' +
        '</table></div>',

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Statis vs kontekstual — sering keluar di soal</span>' +
        '<p>Word2Vec memberi <strong>satu</strong> vektor tetap untuk kata "bisa", padahal kata itu punya dua arti ' +
        'yang jauh berbeda: "bisa ular" dan "aku bisa". BERT memberi vektor <strong>berbeda</strong> untuk keduanya, ' +
        'karena vektornya dihitung dari seluruh kalimat. Inilah lompatan terpenting dari embedding statis ' +
        'ke embedding kontekstual.</p></div>',

        '<div class="sisip"><span class="sisip__tajuk">Embedding juga mewarisi bias</span>' +
        '<p>Karena dilatih dari teks buatan manusia, embedding ikut menyerap prasangka yang ada di dalamnya. ' +
        'Contoh yang sudah jadi kasus klasik: "dokter − pria + wanita" pernah menghasilkan "perawat". ' +
        'Ini isu keadilan (<em>fairness</em>) yang nyata dan sering muncul di soal bagian etika AI.</p></div>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'attention',
      judul: 'Attention: inti dari transformer',
      isi: [
        '<p>Sebelum 2017, teks diproses berurutan oleh RNN dan LSTM — satu kata demi satu kata, ' +
        'sambil membawa "ingatan" berupa satu vektor. Dua masalahnya berat:</p>',
        '<ul>' +
        '<li><strong>Tidak bisa diparalelkan.</strong> Kata ke-100 harus menunggu 99 kata sebelumnya selesai diproses.</li>' +
        '<li><strong>Ingatan jangka panjang buruk.</strong> Informasi dari awal kalimat luntur di tengah jalan, ' +
        'karena harus melewati puluhan kali perkalian matriks.</li>' +
        '</ul>',

        '<p>Attention memecahkan keduanya sekaligus dengan satu ide: ' +
        '<strong>biarkan setiap kata melihat langsung ke semua kata lain, sekaligus.</strong></p>',

        '<h3>Query, Key, Value</h3>',
        '<p>Analogi yang paling membantu adalah perpustakaan:</p>',
        '<ul>' +
        '<li><strong>Query (Q)</strong> — pertanyaan yang kamu bawa. "Aku cari buku tentang apa?"</li>' +
        '<li><strong>Key (K)</strong> — label di punggung tiap buku. Ini yang dicocokkan dengan pertanyaanmu.</li>' +
        '<li><strong>Value (V)</strong> — isi bukunya. Ini yang benar-benar kamu ambil.</li>' +
        '</ul>',
        '<p>Kamu cocokkan Q dengan semua K untuk mendapat skor relevansi, ubah skornya jadi bobot ' +
        'dengan softmax, lalu ambil rata-rata berbobot dari semua V.</p>',

        '<div class="rumus">Attention(Q, K, V) = softmax( QKᵀ / √d_k ) · V' +
        '<small>Satu baris ini adalah persamaan paling penting di NLP modern. Hafalkan bentuknya.</small></div>',

        '<h3>Kenapa dibagi √d_k</h3>',
        '<p>Kalau dimensi vektornya besar, hasil perkalian titik QKᵀ jadi besar pula. Nilai besar yang masuk ' +
        'softmax menghasilkan distribusi yang sangat tajam — hampir semua bobot menumpuk di satu kata, ' +
        'dan gradiennya jadi nyaris nol. Pembagian dengan √d_k menjaga skalanya tetap masuk akal.</p>',

        {
          nama: 'kenapa-dibagi-akar-dk.py',
          kode:
'import numpy as np\n' +
'\n' +
'def softmax(z):\n' +
'    e = np.exp(z - np.max(z))\n' +
'    return e / e.sum()\n' +
'\n' +
'rng = np.random.default_rng(0)\n' +
'\n' +
'for d_k in [4, 64, 512]:\n' +
'    q = rng.normal(size=d_k)\n' +
'    K = rng.normal(size=(5, d_k))\n' +
'\n' +
'    mentah = K @ q\n' +
'    skala  = mentah / np.sqrt(d_k)\n' +
'\n' +
'    print(f"d_k = {d_k}")\n' +
'    print(f"  skor mentah : rentang {mentah.min():7.2f} .. {mentah.max():7.2f}")\n' +
'    print(f"  bobot tanpa skala: {np.round(softmax(mentah), 4)}")\n' +
'    print(f"  bobot dengan skala: {np.round(softmax(skala), 4)}\\n")\n' +
'\n' +
'print("Di d_k=512, tanpa pembagian, satu kata mendapat bobot ~1.0 dan sisanya ~0.")\n' +
'print("Softmax yang jenuh seperti itu tidak memberi gradien - modelnya berhenti belajar.")'
        },

        '<h3>Self-attention, langkah demi langkah</h3>',
        '<p>Disebut <em>self</em>-attention karena Q, K, dan V ketiganya berasal dari kalimat yang sama. ' +
        'Setiap kata bertanya kepada seluruh kalimat, termasuk dirinya sendiri.</p>',

        {
          nama: 'self-attention.py',
          kode:
'import numpy as np\n' +
'\n' +
'def softmax_baris(z):\n' +
'    e = np.exp(z - z.max(axis=-1, keepdims=True))\n' +
'    return e / e.sum(axis=-1, keepdims=True)\n' +
'\n' +
'rng = np.random.default_rng(7)\n' +
'\n' +
'kalimat = ["kucing", "itu", "duduk", "diam"]\n' +
'n, d_model, d_k = len(kalimat), 8, 4\n' +
'\n' +
'X = rng.normal(0, 1, (n, d_model))          # embedding tiap kata\n' +
'Wq = rng.normal(0, 0.5, (d_model, d_k))     # tiga matriks yang dipelajari\n' +
'Wk = rng.normal(0, 0.5, (d_model, d_k))\n' +
'Wv = rng.normal(0, 0.5, (d_model, d_k))\n' +
'\n' +
'Q = X @ Wq\n' +
'K = X @ Wk\n' +
'V = X @ Wv\n' +
'\n' +
'skor = Q @ K.T / np.sqrt(d_k)               # (n, n) - tiap kata vs tiap kata\n' +
'bobot = softmax_baris(skor)\n' +
'keluaran = bobot @ V\n' +
'\n' +
'print("Peta perhatian (tiap baris berjumlah 1):\\n")\n' +
'print("           " + "".join(f"{k:>9}" for k in kalimat))\n' +
'for i, k in enumerate(kalimat):\n' +
'    print(f"{k:>10} " + "".join(f"{v:>9.3f}" for v in bobot[i]))\n' +
'\n' +
'print(f"\\nbentuk keluaran: {keluaran.shape} - tiap kata sekarang membawa konteks kalimatnya")\n' +
'print("jumlah tiap baris bobot:", np.round(bobot.sum(axis=1), 6))'
        },

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Cara membaca matriks perhatian</span>' +
        '<p>Baris ke-<em>i</em> menjawab: "saat memproses kata ke-<em>i</em>, seberapa besar perhatian ' +
        'yang saya berikan ke tiap kata lain?" Karena itu tiap baris berjumlah tepat 1. ' +
        'Pada model terlatih sungguhan, kata ganti seperti "-nya" akan menaruh bobot besar pada kata benda ' +
        'yang dirujuknya — dan itu bisa dilihat langsung di matriks ini.</p></div>',

        '<h3>Causal mask</h3>',
        '<p>Untuk model yang menghasilkan teks seperti GPT, sebuah kata tidak boleh melihat kata di masa depan — ' +
        'kalau boleh, dia akan "menyontek" jawabannya. Solusinya: sebelum softmax, isi bagian segitiga atas ' +
        'matriks skor dengan −∞, sehingga bobotnya jadi nol.</p>',

        {
          nama: 'causal-mask.py',
          kode:
'import numpy as np\n' +
'\n' +
'def softmax_baris(z):\n' +
'    e = np.exp(z - z.max(axis=-1, keepdims=True))\n' +
'    return e / e.sum(axis=-1, keepdims=True)\n' +
'\n' +
'n = 5\n' +
'rng = np.random.default_rng(1)\n' +
'skor = rng.normal(0, 1, (n, n))\n' +
'\n' +
'print("bobot TANPA mask (tiap kata melihat semuanya):")\n' +
'print(np.round(softmax_baris(skor), 3))\n' +
'\n' +
'# np.triu dengan k=1 mengambil segitiga atas, tidak termasuk diagonal\n' +
'topeng = np.triu(np.ones((n, n)), k=1).astype(bool)\n' +
'skor_bertopeng = skor.copy()\n' +
'skor_bertopeng[topeng] = -np.inf\n' +
'\n' +
'print("\\nbobot DENGAN causal mask (segitiga atas jadi nol):")\n' +
'print(np.round(softmax_baris(skor_bertopeng), 3))\n' +
'print("\\nKata pertama cuma bisa melihat dirinya sendiri (bobot 1.0).")\n' +
'print("Kata terakhir bisa melihat semuanya. Itulah cara GPT dilatih.")'
        },

        '<h3>Multi-head attention</h3>',
        '<p>Satu kepala attention cuma bisa memperhatikan satu jenis hubungan. Jadi jalankan beberapa ' +
        'sekaligus secara berdampingan — masing-masing dengan Wq, Wk, Wv sendiri — lalu sambung hasilnya.</p>',
        '<p>Satu kepala mungkin belajar melacak hubungan subjek–kata kerja, kepala lain melacak rujukan kata ganti, ' +
        'kepala lain lagi memperhatikan kata di sebelahnya. Tidak ada yang menyuruh mereka membagi tugas begitu; ' +
        'itu muncul sendiri dari pelatihan.</p>',
        '<div class="rumus">MultiHead(Q,K,V) = Concat(kepala₁, …, kepalaₕ) · W_O' +
        '<small>Biasanya d_k = d_model / h, sehingga total hitungannya tetap sama dengan satu kepala besar. ' +
        'BERT-base memakai 12 kepala dengan d_model 768, jadi tiap kepala berdimensi 64.</small></div>'
      ]
    },

    /* ---------------------------------------------------- */
    {
      id: 'transformer',
      judul: 'Transformer, BERT, dan GPT',
      isi: [
        '<p>Makalah 2017 berjudul <em>Attention Is All You Need</em> membuang RNN sepenuhnya dan ' +
        'menyusun ulang segalanya di atas attention. Hampir semua model bahasa hari ini adalah ' +
        'turunan dari arsitektur itu.</p>',

        '<h3>Isi satu blok transformer</h3>',
        '<div class="rumus">x → [Multi-Head Attention] → tambah &amp; normalkan →<br>' +
        '[Feed-Forward] → tambah &amp; normalkan → keluar' +
        '<small>"Tambah" di sini adalah skip connection ala ResNet: keluaran + masukan. ' +
        '"Normalkan" adalah layer normalization. Dua-duanya wajib, tanpanya jaringan sedalam ini tidak bisa dilatih.</small></div>',

        '<h3>Positional encoding</h3>',
        '<p>Ada masalah yang tidak langsung kelihatan: attention memperlakukan masukan sebagai ' +
        '<em>himpunan</em>, bukan urutan. "Anjing menggigit orang" dan "Orang menggigit anjing" ' +
        'akan menghasilkan keluaran yang sama persis. Jadi informasi posisi harus <strong>ditambahkan</strong> ' +
        'secara eksplisit ke embedding.</p>',

        '<div class="rumus">PE(pos, 2i) = sin( pos / 10000^(2i/d) )<br>' +
        'PE(pos, 2i+1) = cos( pos / 10000^(2i/d) )' +
        '<small>Dimensi genap memakai sinus, dimensi ganjil memakai kosinus, masing-masing dengan panjang gelombang berbeda. ' +
        'Efeknya: tiap posisi punya "sidik jari" yang unik, dan jarak antar posisi bisa dihitung dari selisihnya.</small></div>',

        {
          nama: 'positional-encoding.py',
          kode:
'import numpy as np\n' +
'\n' +
'def encoding_posisi(panjang, d_model):\n' +
'    pe = np.zeros((panjang, d_model))\n' +
'    pos = np.arange(panjang)[:, None]\n' +
'    i = np.arange(0, d_model, 2)[None, :]\n' +
'    pembagi = 10000 ** (i / d_model)\n' +
'    pe[:, 0::2] = np.sin(pos / pembagi)\n' +
'    pe[:, 1::2] = np.cos(pos / pembagi)\n' +
'    return pe\n' +
'\n' +
'pe = encoding_posisi(6, 8)\n' +
'print("Encoding posisi (6 posisi, 8 dimensi):")\n' +
'print(np.round(pe, 3))\n' +
'\n' +
'print("\\nKemiripan kosinus antar posisi:")\n' +
'norm = pe / np.linalg.norm(pe, axis=1, keepdims=True)\n' +
'print(np.round(norm @ norm.T, 3))\n' +
'print("\\nPosisi yang berdekatan punya kemiripan lebih tinggi.")\n' +
'print("Model bisa menyimpulkan jarak antar kata dari pola ini.")'
        },

        '<h3>Tiga keluarga transformer</h3>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th></th><th>Encoder saja</th><th>Decoder saja</th><th>Encoder–decoder</th></tr>' +
        '<tr><td>Contoh</td><td>BERT, RoBERTa</td><td>GPT, LLaMA, Claude</td><td>T5, BART, model terjemahan asli</td></tr>' +
        '<tr><td>Attention</td><td>Dua arah — melihat kiri dan kanan</td><td>Satu arah (bertopeng) — cuma melihat ke kiri</td><td>Encoder dua arah, decoder bertopeng</td></tr>' +
        '<tr><td>Dilatih dengan</td><td>Menebak kata yang ditutupi (<em>masked LM</em>)</td><td>Menebak kata berikutnya</td><td>Memulihkan teks yang dirusak</td></tr>' +
        '<tr><td>Paling cocok untuk</td><td>Klasifikasi, NER, mencari jawaban di dalam teks</td><td>Menulis, melanjutkan, percakapan</td><td>Terjemahan, peringkasan</td></tr>' +
        '</table></div>',

        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Cara memilih di soal</span>' +
        '<p>Kalau tugasnya <em>memahami</em> teks yang sudah ada (menilai sentimen, menandai nama orang, ' +
        'menentukan topik) → keluarga BERT. Kalau tugasnya <em>menghasilkan</em> teks baru ' +
        '(menulis, meringkas bebas, menjawab percakapan) → keluarga GPT.</p></div>',

        '<h3>Alur kerja modern</h3>',
        '<ol>' +
        '<li><strong>Pralatih</strong> (<em>pre-training</em>) — model dilatih pada teks internet dalam jumlah ' +
        'raksasa dengan tugas yang tidak butuh anotasi manusia. Mahal sekali; dilakukan sekali oleh perusahaan besar.</li>' +
        '<li><strong>Fine-tuning</strong> — model yang sama disesuaikan pada dataset kecilmu. ' +
        'Ribuan contoh sudah cukup, karena bahasanya sudah dikuasai.</li>' +
        '<li><strong>Prompting</strong> — untuk model yang sangat besar, seringkali cukup ' +
        '<em>menjelaskan</em> tugasnya lewat teks, tanpa mengubah bobot sama sekali. ' +
        'Kalau disertai beberapa contoh di dalam prompt, namanya <em>few-shot learning</em>.</li>' +
        '</ol>',

        '<h3>Tugas-tugas NLP yang perlu kamu kenali</h3>',
        '<div class="tabel-bungkus"><table>' +
        '<tr><th>Tugas</th><th>Masukan → keluaran</th></tr>' +
        '<tr><td>Klasifikasi teks</td><td>Kalimat → satu label (positif/negatif, topik berita)</td></tr>' +
        '<tr><td>NER</td><td>Kalimat → label untuk tiap token (nama orang, tempat, organisasi)</td></tr>' +
        '<tr><td>Extractive QA</td><td>Pertanyaan + bacaan → potongan jawaban <em>di dalam</em> bacaan</td></tr>' +
        '<tr><td>Generative QA</td><td>Pertanyaan → jawaban yang disusun sendiri</td></tr>' +
        '<tr><td>Peringkasan</td><td>Dokumen panjang → versi pendek</td></tr>' +
        '<tr><td>Terjemahan</td><td>Kalimat bahasa A → kalimat bahasa B</td></tr>' +
        '</table></div>',

        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Halusinasi</span>' +
        '<p>Model generatif dilatih untuk menghasilkan teks yang <em>terdengar benar</em>, bukan untuk ' +
        'menghasilkan teks yang <em>benar</em>. Karena itu dia bisa mengarang kutipan, tanggal, dan sumber ' +
        'dengan sangat meyakinkan. Penawar yang paling umum: <strong>RAG</strong> ' +
        '(<em>Retrieval-Augmented Generation</em>) — cari dulu dokumen yang relevan, ' +
        'lalu suruh model menjawab <em>hanya</em> berdasarkan dokumen itu.</p></div>',

        '<hr>',
        '<h3>Ringkasan satu layar</h3>',
        '<ul>' +
        '<li>Tokenisasi: kata / karakter / subword. Subword (BPE, WordPiece) adalah standar sekarang.</li>' +
        '<li>Bag of Words membuang urutan kata. N-gram menambalnya sebagian.</li>' +
        '<li>TF-IDF = TF × log(N/df). Kata yang ada di semua dokumen otomatis bernilai nol.</li>' +
        '<li>Embedding menaruh kata bermakna mirip di lokasi berdekatan; kemiripan diukur dengan kosinus.</li>' +
        '<li>Word2Vec memberi satu vektor tetap per kata; BERT memberi vektor yang bergantung konteks.</li>' +
        '<li>Attention = softmax(QKᵀ/√d_k)·V. Pembagian √d_k mencegah softmax jenuh.</li>' +
        '<li>Transformer butuh positional encoding, karena attention sendiri buta terhadap urutan.</li>' +
        '<li>BERT (encoder, dua arah) untuk memahami; GPT (decoder, bertopeng) untuk menghasilkan.</li>' +
        '</ul>'
      ]
    }
  ],

  /* ============================================================
     LATIHAN
     ============================================================ */
  latihan: [

    {
      id: 'tokenisasi-bow',
      judul: 'Tokenisasi & Bag of Words',
      tingkat: 'Pemanasan',
      soal:
        '<p>Bangun jalur praproses teks paling dasar. Tiga fungsi:</p>' +
        '<ul>' +
        '<li><code>potong(teks)</code> — kembalikan list kata: <strong>huruf kecil semua</strong>, ' +
        'tanda baca dibuang. Anggap kata adalah rentetan huruf a–z dan angka 0–9.</li>' +
        '<li><code>bangun_kosakata(dokumen)</code> — kembalikan list kata unik dari semua dokumen, ' +
        '<strong>terurut abjad</strong>.</li>' +
        '<li><code>ke_bow(teks, kosakata)</code> — kembalikan list angka sepanjang kosakata, ' +
        'berisi jumlah kemunculan tiap kata. Kata yang tidak ada di kosakata <em>diabaikan</em>.</li>' +
        '</ul>' +
        '<h2>Contoh</h2>' +
        '<pre><code>potong("Halo, Dunia! Halo lagi.")\n' +
        '  -> ["halo", "dunia", "halo", "lagi"]\n\n' +
        'bangun_kosakata(["b a", "c a"])\n' +
        '  -> ["a", "b", "c"]\n\n' +
        'ke_bow("halo halo dunia", ["dunia", "halo", "lagi"])\n' +
        '  -> [1, 2, 0]</code></pre>',
      petunjuk: [
        '<p>Modul <code>re</code> membuat <code>potong</code> jadi satu baris:</p>' +
        '<pre><code>import re\nreturn re.findall(r"[a-z0-9]+", teks.lower())</code></pre>' +
        '<p>Perhatikan: <code>.lower()</code> dipanggil <strong>sebelum</strong> pencarian, ' +
        'supaya polanya cukup mencari huruf kecil saja.</p>',
        '<p>Untuk kosakata, himpunan (<code>set</code>) membuang duplikat dan <code>sorted</code> ' +
        'mengurutkannya:</p><pre><code>semua = set()\nfor d in dokumen:\n    semua.update(potong(d))\nreturn sorted(semua)</code></pre>',
        '<p>Untuk <code>ke_bow</code>, buat dulu peta kata → indeks supaya tidak perlu ' +
        '<code>.index()</code> berkali-kali (yang lambat):</p>' +
        '<pre><code>indeks = {k: i for i, k in enumerate(kosakata)}\nvektor = [0] * len(kosakata)\n' +
        'for kata in potong(teks):\n    if kata in indeks:\n        vektor[indeks[kata]] += 1</code></pre>'
      ],
      awal:
'import re\n' +
'\n' +
'\n' +
'def potong(teks):\n' +
'    """Huruf kecil, tanpa tanda baca."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def bangun_kosakata(dokumen):\n' +
'    """Kata unik dari semua dokumen, terurut abjad."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def ke_bow(teks, kosakata):\n' +
'    """Vektor jumlah kemunculan, sepanjang kosakata."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'dokumen = ["film ini bagus sekali",\n' +
'           "film ini jelek sekali",\n' +
'           "aktingnya bagus"]\n' +
'\n' +
'kosakata = bangun_kosakata(dokumen)\n' +
'print("kosakata:", kosakata)\n' +
'for d in dokumen:\n' +
'    print(f"{d:<30} -> {ke_bow(d, kosakata)}")\n',
      kunci:
'import re\n' +
'\n' +
'\n' +
'def potong(teks):\n' +
'    return re.findall(r"[a-z0-9]+", teks.lower())\n' +
'\n' +
'\n' +
'def bangun_kosakata(dokumen):\n' +
'    semua = set()\n' +
'    for d in dokumen:\n' +
'        semua.update(potong(d))\n' +
'    return sorted(semua)\n' +
'\n' +
'\n' +
'def ke_bow(teks, kosakata):\n' +
'    indeks = {k: i for i, k in enumerate(kosakata)}\n' +
'    vektor = [0] * len(kosakata)\n' +
'    for kata in potong(teks):\n' +
'        if kata in indeks:\n' +
'            vektor[indeks[kata]] += 1\n' +
'    return vektor\n',
      uji: [
        { nama: 'potong mengubah ke huruf kecil dan membuang tanda baca',
          kode: 'h = list(potong("Halo, Dunia! Halo lagi."))\n' +
                'assert h == ["halo","dunia","halo","lagi"], f"seharusnya [halo, dunia, halo, lagi]; dapatnya {h}"\n' +
                'assert list(potong("A B  C")) == ["a","b","c"], "spasi ganda tidak boleh menghasilkan kata kosong"' },
        { nama: 'potong menyimpan angka',
          kode: 'assert list(potong("bab 12 dan bab 3")) == ["bab","12","dan","bab","3"], "angka termasuk bagian dari kata"' },
        { nama: 'potong pada teks kosong',
          kode: 'assert list(potong("")) == [], "teks kosong -> list kosong"\n' +
                'assert list(potong("!!! ???")) == [], "hanya tanda baca -> list kosong"' },
        { nama: 'kosakata unik dan terurut abjad',
          kode: 'k = list(bangun_kosakata(["zebra apel", "apel mangga"]))\n' +
                'assert k == ["apel","mangga","zebra"], f"seharusnya [apel,mangga,zebra], dapatnya {k}"' },
        { nama: 'kosakata menggabungkan semua dokumen',
          kode: 'k = list(bangun_kosakata(["film ini bagus", "film ini jelek"]))\n' +
                'assert k == ["bagus","film","ini","jelek"], f"dapatnya {k}"\n' +
                'assert len(k) == len(set(k)), "tidak boleh ada duplikat"' },
        { nama: 'bag of words menghitung dengan benar',
          kode: 'v = list(ke_bow("halo halo dunia", ["dunia","halo","lagi"]))\n' +
                'assert v == [1,2,0], f"seharusnya [1,2,0], dapatnya {v}"' },
        { nama: 'panjang vektor selalu sama dengan panjang kosakata',
          kode: 'k = ["a","b","c","d","e"]\n' +
                'assert len(list(ke_bow("a", k))) == 5, "panjangnya harus mengikuti kosakata, bukan isi teks"\n' +
                'assert list(ke_bow("", k)) == [0,0,0,0,0], "teks kosong -> vektor nol"' },
        { nama: 'kata di luar kosakata diabaikan',
          kode: 'v = list(ke_bow("halo asing dunia", ["dunia","halo"]))\n' +
                'assert v == [1,1], f"kata asing harus dilewati begitu saja, bukan bikin error; dapatnya {v}"' },
        { nama: 'jalur lengkap dari dokumen ke matriks',
          kode: 'dok = ["a b", "b c", "a a c"]\n' +
                'k = list(bangun_kosakata(dok))\n' +
                'M = [list(ke_bow(d, k)) for d in dok]\n' +
                'assert k == ["a","b","c"], f"kosakata {k}"\n' +
                'assert M == [[1,1,0],[0,1,1],[2,0,1]], f"matriksnya salah: {M}"' }
      ]
    },

    {
      id: 'tfidf-hitung',
      judul: 'Hitung TF-IDF',
      tingkat: 'Sedang',
      soal:
        '<p>Tulis tiga fungsi. Semuanya menerima <code>dokumen</code> berupa list berisi ' +
        '<strong>list kata</strong> (sudah dipotong).</p>' +
        '<ul>' +
        '<li><code>tf(kata, dok)</code> — jumlah kemunculan <code>kata</code> dibagi total kata di <code>dok</code>. ' +
        'Kembalikan <code>0.0</code> kalau dokumennya kosong.</li>' +
        '<li><code>idf(kata, dokumen)</code> — <code>log(N / df)</code>, dengan <code>N</code> jumlah dokumen ' +
        'dan <code>df</code> banyaknya dokumen yang <em>memuat</em> kata itu. Kembalikan <code>0.0</code> ' +
        'kalau <code>df = 0</code>.</li>' +
        '<li><code>tfidf(kata, dok, dokumen)</code> — hasil kali keduanya.</li>' +
        '</ul>' +
        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Perhatikan definisi df</span>' +
        '<p><code>df</code> menghitung <strong>berapa dokumen</strong> yang memuat kata itu — ' +
        'bukan berapa kali kata itu muncul secara keseluruhan. Kata yang muncul 50 kali dalam satu dokumen ' +
        'tetap punya df = 1.</p></div>' +
        '<p>Pakai logaritma alami (<code>math.log</code>), bukan log basis 10.</p>' +
        '<h2>Contoh</h2>' +
        '<pre><code>dokumen = [["a","b"], ["a","c"], ["a","d"]]\n\n' +
        'tf("a", ["a","b"])        -> 0.5\n' +
        'idf("a", dokumen)         -> log(3/3) = 0.0    # ada di semua dokumen\n' +
        'idf("b", dokumen)         -> log(3/1) = 1.0986\n' +
        'tfidf("a", ["a","b"], dokumen) -> 0.0</code></pre>',
      petunjuk: [
        '<p><code>list.count(x)</code> menghitung kemunculan sebuah nilai — cukup untuk <code>tf</code>.</p>',
        '<p>Untuk <code>df</code>, gunakan <code>in</code> pada tiap dokumen dan jumlahkan hasilnya. ' +
        '<code>True</code> dihitung sebagai 1 oleh <code>sum</code>:</p>' +
        '<pre><code>df = sum(1 for d in dokumen if kata in d)</code></pre>',
        '<p>Kata yang muncul di <em>semua</em> dokumen memberi <code>log(N/N) = log(1) = 0</code>. ' +
        'Itu memang jawaban yang benar, bukan bug — dan itulah cara TF-IDF membuang stopword sendiri.</p>'
      ],
      awal:
'import math\n' +
'\n' +
'\n' +
'def tf(kata, dok):\n' +
'    """Frekuensi kata dalam satu dokumen."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def idf(kata, dokumen):\n' +
'    """log(N / df)."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def tfidf(kata, dok, dokumen):\n' +
'    """tf * idf."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'dokumen = [\n' +
'    ["kucing", "suka", "makan", "ikan"],\n' +
'    ["anjing", "suka", "makan", "tulang"],\n' +
'    ["ikan", "hidup", "di", "air"],\n' +
']\n' +
'\n' +
'print(f"{\'kata\':<10}{\'tf\':>8}{\'idf\':>10}{\'tf-idf\':>10}")\n' +
'for k in ["kucing", "suka", "makan", "ikan"]:\n' +
'    print(f"{k:<10}{tf(k, dokumen[0]):>8.4f}{idf(k, dokumen):>10.4f}{tfidf(k, dokumen[0], dokumen):>10.4f}")\n',
      kunci:
'import math\n' +
'\n' +
'\n' +
'def tf(kata, dok):\n' +
'    if not dok:\n' +
'        return 0.0\n' +
'    return dok.count(kata) / len(dok)\n' +
'\n' +
'\n' +
'def idf(kata, dokumen):\n' +
'    N = len(dokumen)\n' +
'    df = sum(1 for d in dokumen if kata in d)\n' +
'    if df == 0:\n' +
'        return 0.0\n' +
'    return math.log(N / df)\n' +
'\n' +
'\n' +
'def tfidf(kata, dok, dokumen):\n' +
'    return tf(kata, dok) * idf(kata, dokumen)\n',
      uji: [
        { nama: 'tf dihitung sebagai proporsi',
          kode: 'assert abs(tf("a", ["a","b"]) - 0.5) < 1e-9, "1 dari 2 kata -> 0.5"\n' +
                'assert abs(tf("a", ["a","a","b","c"]) - 0.5) < 1e-9, "2 dari 4 kata -> 0.5"\n' +
                'assert abs(tf("z", ["a","b"])) < 1e-12, "kata yang tidak ada -> 0.0"' },
        { nama: 'tf aman pada dokumen kosong',
          kode: 'assert tf("a", []) == 0.0, "dokumen kosong harus mengembalikan 0.0, bukan error pembagian nol"' },
        { nama: 'idf nol untuk kata yang ada di semua dokumen',
          kode: 'd = [["a","b"], ["a","c"], ["a","d"]]\n' +
                'v = idf("a", d)\n' +
                'assert abs(v) < 1e-12, f"kata a ada di semua dokumen, jadi log(3/3) = 0; dapatnya {v}"' },
        { nama: 'idf tinggi untuk kata langka',
          kode: 'import math\n' +
                'd = [["a","b"], ["a","c"], ["a","d"]]\n' +
                'v = idf("b", d)\n' +
                'assert abs(v - math.log(3)) < 1e-9, f"kata b cuma ada di 1 dokumen, jadi log(3/1) = 1.0986; dapatnya {v}"\n' +
                'assert idf("b", d) > idf("a", d), "kata langka harus punya IDF lebih besar"' },
        { nama: 'df menghitung dokumen, bukan total kemunculan',
          kode: 'import math\n' +
                'd = [["x","x","x","x","x"], ["y"], ["z"]]\n' +
                'v = idf("x", d)\n' +
                'assert abs(v - math.log(3)) < 1e-9, f"x muncul 5 kali TAPI hanya di 1 dokumen, jadi df=1 dan idf=log(3)=1.0986; dapatnya {v}"' },
        { nama: 'idf aman untuk kata yang tidak pernah muncul',
          kode: 'assert idf("tidakada", [["a"],["b"]]) == 0.0, "df=0 -> kembalikan 0.0, jangan membagi nol"' },
        { nama: 'tfidf adalah hasil kali keduanya',
          kode: 'import math\n' +
                'd = [["a","b"], ["a","c"], ["a","d"]]\n' +
                'assert abs(tfidf("b", ["a","b"], d) - 0.5 * math.log(3)) < 1e-9, "tf(0.5) * idf(log 3)"\n' +
                'assert abs(tfidf("a", ["a","b"], d)) < 1e-12, "kata yang ada di semua dokumen -> tfidf nol"' },
        { nama: 'kata khas mengalahkan kata umum',
          kode: 'd = [["saya","suka","kucing"], ["saya","suka","anjing"], ["saya","suka","ikan"]]\n' +
                'khas = tfidf("kucing", d[0], d)\n' +
                'umum = tfidf("saya", d[0], d)\n' +
                'assert khas > umum, f"kata khas ({khas:.4f}) harus mengalahkan kata umum ({umum:.4f})"' }
      ]
    },

    {
      id: 'kemiripan-vektor',
      judul: 'Kemiripan kosinus & pencarian tetangga',
      tingkat: 'Sedang',
      soal:
        '<p>Ini fondasi mesin pencari semantik dan sistem rekomendasi.</p>' +
        '<ul>' +
        '<li><code>kosinus(a, b)</code> — kemiripan kosinus dua vektor. ' +
        'Kembalikan <code>0.0</code> kalau salah satu vektornya nol semua.</li>' +
        '<li><code>paling_mirip(kueri, gudang, n=3)</code> — <code>gudang</code> adalah dict ' +
        '<code>{nama: vektor}</code>. Kembalikan list <code>(nama, skor)</code> sepanjang <code>n</code>, ' +
        'terurut dari yang paling mirip.</li>' +
        '</ul>' +
        '<div class="rumus">cos(a, b) = (a · b) / (‖a‖ · ‖b‖)</div>' +
        '<p>Kalau ada dua yang skornya sama persis, dahulukan yang namanya lebih kecil secara abjad.</p>' +
        '<h2>Contoh</h2>' +
        '<pre><code>kosinus([1,0], [1,0])   -> 1.0\n' +
        'kosinus([1,0], [0,1])   -> 0.0\n' +
        'kosinus([1,0], [-1,0])  -> -1.0\n' +
        'kosinus([1,2], [2,4])   -> 1.0     # arahnya sama, panjangnya beda</code></pre>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Dengan NumPy, semuanya jadi ringkas:</p>' +
        '<pre><code>a = np.asarray(a, dtype=float)\nna, nb = np.linalg.norm(a), np.linalg.norm(b)\n' +
        'if na == 0 or nb == 0:\n    return 0.0\nreturn float(a @ b / (na * nb))</code></pre>',
        '<p>Untuk <code>paling_mirip</code>, hitung dulu semua skornya, baru urutkan:</p>' +
        '<pre><code>skor = [(nama, kosinus(kueri, v)) for nama, v in gudang.items()]</code></pre>',
        '<p>Untuk mengurutkan menurun sambil menjaga aturan seri (nama abjad kecil menang), ' +
        'pakai kunci majemuk:</p>' +
        '<pre><code>skor.sort(key=lambda p: (-p[1], p[0]))\nreturn skor[:n]</code></pre>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def kosinus(a, b):\n' +
'    """Kemiripan kosinus dua vektor."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def paling_mirip(kueri, gudang, n=3):\n' +
'    """Kembalikan n pasangan (nama, skor), terurut menurun."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'gudang = {\n' +
'    "kucing":  np.array([0.9, 0.9, 0.0, 0.1]),\n' +
'    "anjing":  np.array([0.9, 0.8, 0.0, 0.1]),\n' +
'    "harimau": np.array([0.9, 0.9, 0.0, 0.0]),\n' +
'    "mobil":   np.array([0.0, 0.0, 0.9, 0.0]),\n' +
'    "apel":    np.array([0.3, 0.0, 0.0, 0.9]),\n' +
'}\n' +
'\n' +
'print("kosinus(kucing, anjing) =", round(kosinus(gudang["kucing"], gudang["anjing"]), 4))\n' +
'print("\\npaling mirip dengan kucing:")\n' +
'for nama, skor in paling_mirip(gudang["kucing"], {k: v for k, v in gudang.items() if k != "kucing"}):\n' +
'    print(f"  {skor:.4f}  {nama}")\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def kosinus(a, b):\n' +
'    a = np.asarray(a, dtype=float)\n' +
'    b = np.asarray(b, dtype=float)\n' +
'    na = np.linalg.norm(a)\n' +
'    nb = np.linalg.norm(b)\n' +
'    if na == 0 or nb == 0:\n' +
'        return 0.0\n' +
'    return float(a @ b / (na * nb))\n' +
'\n' +
'\n' +
'def paling_mirip(kueri, gudang, n=3):\n' +
'    skor = [(nama, kosinus(kueri, v)) for nama, v in gudang.items()]\n' +
'    skor.sort(key=lambda p: (-p[1], p[0]))\n' +
'    return skor[:n]\n',
      uji: [
        { nama: 'vektor sejajar memberi 1, tegak lurus memberi 0',
          kode: 'assert abs(kosinus([1,0], [1,0]) - 1.0) < 1e-9, "vektor identik -> 1.0"\n' +
                'assert abs(kosinus([1,0], [0,1])) < 1e-9, "tegak lurus -> 0.0"\n' +
                'assert abs(kosinus([1,0], [-1,0]) + 1.0) < 1e-9, "berlawanan arah -> -1.0"' },
        { nama: 'panjang vektor tidak berpengaruh',
          kode: 'assert abs(kosinus([1,2], [2,4]) - 1.0) < 1e-9, "arahnya sama walau panjangnya dua kali -> tetap 1.0"\n' +
                'assert abs(kosinus([3,4], [30,40]) - 1.0) < 1e-9, "kosinus mengukur arah, bukan besar"' },
        { nama: 'nilainya benar untuk sudut sembarang',
          kode: 'v = kosinus([1,1], [1,0])\n' +
                'assert abs(v - 0.7071067811865475) < 1e-9, f"sudut 45 derajat -> 0.7071; dapatnya {v}"' },
        { nama: 'vektor nol tidak menyebabkan error',
          kode: 'assert kosinus([0,0], [1,1]) == 0.0, "vektor nol -> kembalikan 0.0, jangan membagi nol"\n' +
                'assert kosinus([0,0], [0,0]) == 0.0, "dua-duanya nol -> 0.0"' },
        { nama: 'simetris dan bekerja di dimensi tinggi',
          kode: 'import numpy as np\n' +
                'rng = np.random.default_rng(0)\n' +
                'a, b = rng.normal(size=50), rng.normal(size=50)\n' +
                'assert abs(kosinus(a,b) - kosinus(b,a)) < 1e-12, "kosinus harus simetris"\n' +
                'assert -1.0001 <= kosinus(a,b) <= 1.0001, "nilainya harus di antara -1 dan 1"' },
        { nama: 'paling_mirip mengurutkan menurun',
          kode: 'import numpy as np\n' +
                'g = {"dekat": np.array([1.,0.]), "jauh": np.array([0.,1.]), "sedang": np.array([1.,1.])}\n' +
                'h = list(paling_mirip(np.array([1.,0.]), g, n=3))\n' +
                'nama = [x[0] for x in h]\n' +
                'assert nama == ["dekat","sedang","jauh"], f"seharusnya [dekat,sedang,jauh], dapatnya {nama}"' },
        { nama: 'paling_mirip menghormati argumen n',
          kode: 'import numpy as np\n' +
                'g = {"a": np.array([1.,0.]), "b": np.array([0.,1.]), "c": np.array([1.,1.]), "d": np.array([-1.,0.])}\n' +
                'assert len(list(paling_mirip(np.array([1.,0.]), g, n=2))) == 2, "n=2 harus mengembalikan 2 hasil"\n' +
                'assert len(list(paling_mirip(np.array([1.,0.]), g, n=99))) == 4, "n lebih besar dari isi gudang -> kembalikan semuanya"' },
        { nama: 'hasilnya berupa pasangan (nama, skor)',
          kode: 'import numpy as np\n' +
                'g = {"x": np.array([1.,0.])}\n' +
                'h = list(paling_mirip(np.array([1.,0.]), g, n=1))\n' +
                'assert h[0][0] == "x", "elemen pertama harus namanya"\n' +
                'assert abs(float(h[0][1]) - 1.0) < 1e-9, "elemen kedua harus skornya"' },
        { nama: 'seri dimenangkan nama yang lebih awal secara abjad',
          kode: 'import numpy as np\n' +
                'g = {"zeta": np.array([1.,0.]), "alfa": np.array([2.,0.])}\n' +
                'h = list(paling_mirip(np.array([1.,0.]), g, n=2))\n' +
                'assert h[0][0] == "alfa", f"skornya sama-sama 1.0, jadi alfa menang; dapatnya {[x[0] for x in h]}"' }
      ]
    },

    {
      id: 'softmax-teks',
      judul: 'Softmax per baris',
      tingkat: 'Pemanasan',
      soal:
        '<p>Pemanasan sebelum menulis attention. Softmax di transformer selalu diterapkan ' +
        '<strong>per baris</strong> pada matriks, bukan pada seluruh array sekaligus.</p>' +
        '<p>Tulis <code>softmax_baris(Z)</code> untuk matriks 2 dimensi <code>(n, m)</code>. ' +
        'Setiap baris diubah jadi peluang yang berjumlah 1.</p>' +
        '<h2>Ketentuan</h2>' +
        '<ul>' +
        '<li>Harus <strong>aman secara numerik</strong>: kurangi nilai maksimum <em>tiap baris</em> ' +
        'sebelum <code>exp</code>.</li>' +
        '<li>Harus menangani <code>-inf</code> dengan benar — nilai <code>-inf</code> menghasilkan bobot ' +
        '<strong>tepat 0</strong>. Ini yang dipakai causal mask, jadi wajib jalan.</li>' +
        '</ul>' +
        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Kunci ada di keepdims</span>' +
        '<p><code>Z.max(axis=1)</code> menghasilkan bentuk <code>(n,)</code> — dan mengurangkannya dari ' +
        '<code>Z</code> yang berbentuk <code>(n, m)</code> akan disiarkan ke arah yang <em>salah</em>. ' +
        'Pakai <code>Z.max(axis=1, keepdims=True)</code> supaya bentuknya <code>(n, 1)</code> ' +
        'dan menyiar per baris seperti yang kamu mau.</p></div>' +
        '<h2>Contoh</h2>' +
        '<pre><code>softmax_baris([[1, 2, 3],\n' +
        '               [1, 1, 1]])\n\n' +
        '-> [[0.0900, 0.2447, 0.6652],\n' +
        '    [0.3333, 0.3333, 0.3333]]</code></pre>',
      butuh: ['numpy'],
      petunjuk: [
        '<p>Tiga baris saja:</p>' +
        '<pre><code>Z = np.asarray(Z, dtype=float)\ne = np.exp(Z - Z.max(axis=1, keepdims=True))\n' +
        'return e / e.sum(axis=1, keepdims=True)</code></pre>',
        '<p>Kenapa <code>-inf</code> otomatis benar: <code>exp(-inf - maks)</code> menghasilkan <code>exp(-inf)</code> ' +
        'yang sama dengan <code>0.0</code> — bukan <code>nan</code>. Jadi selama kamu mengurangi maksimum ' +
        'per baris lebih dulu, kasus mask sudah tertangani gratis.</p>',
        '<p>Hati-hati: jangan pakai <code>axis=0</code>. Itu akan menormalkan per <em>kolom</em>, ' +
        'dan seluruh attention-mu jadi salah tanpa pesan error apa pun.</p>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def softmax_baris(Z):\n' +
'    """Softmax pada tiap baris matriks 2D."""\n' +
'    Z = np.asarray(Z, dtype=float)\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'Z = np.array([[1., 2., 3.],\n' +
'              [1., 1., 1.],\n' +
'              [0., -np.inf, 0.]])\n' +
'\n' +
'H = softmax_baris(Z)\n' +
'print(np.round(H, 4))\n' +
'print("\\njumlah tiap baris:", np.round(H.sum(axis=1), 6))\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def softmax_baris(Z):\n' +
'    Z = np.asarray(Z, dtype=float)\n' +
'    e = np.exp(Z - Z.max(axis=1, keepdims=True))\n' +
'    return e / e.sum(axis=1, keepdims=True)\n',
      uji: [
        { nama: 'tiap baris berjumlah 1',
          kode: 'import numpy as np\n' +
                'H = np.asarray(softmax_baris(np.array([[1.,2.,3.],[4.,5.,6.]])))\n' +
                'assert H.shape == (2,3), f"bentuknya harus tetap (2,3), dapatnya {H.shape}"\n' +
                'assert np.allclose(H.sum(axis=1), 1.0), f"jumlah tiap baris harus 1, dapatnya {H.sum(axis=1)}"' },
        { nama: 'dinormalkan per baris, bukan per kolom',
          kode: 'import numpy as np\n' +
                'H = np.asarray(softmax_baris(np.array([[1.,2.,3.],[10.,20.,30.]])))\n' +
                'assert np.allclose(H.sum(axis=1), 1.0), "yang harus berjumlah 1 adalah barisnya"\n' +
                'assert not np.allclose(H.sum(axis=0), 1.0), "kalau kolomnya yang berjumlah 1, kamu memakai axis=0 - itu salah"' },
        { nama: 'nilai softmax benar',
          kode: 'import numpy as np\n' +
                'H = np.asarray(softmax_baris(np.array([[1.,2.,3.]])))\n' +
                'assert np.allclose(H[0], [0.09003057, 0.24472847, 0.66524096]), f"dapatnya {H[0]}"' },
        { nama: 'baris seragam menghasilkan pembagian rata',
          kode: 'import numpy as np\n' +
                'H = np.asarray(softmax_baris(np.array([[5.,5.,5.,5.]])))\n' +
                'assert np.allclose(H[0], 0.25), f"semua skor sama -> bobot rata 0.25; dapatnya {H[0]}"' },
        { nama: 'aman terhadap masukan yang sangat besar',
          kode: 'import numpy as np\n' +
                'H = np.asarray(softmax_baris(np.array([[1000., 1001., 1002.]])))\n' +
                'assert np.all(np.isfinite(H)), "hasilnya nan/inf - kurangi maksimum tiap baris sebelum exp"\n' +
                'assert np.allclose(H[0], [0.09003057, 0.24472847, 0.66524096]), "hasilnya harus sama dengan softmax([1,2,3])"' },
        { nama: 'negatif tak hingga menghasilkan bobot nol',
          kode: 'import numpy as np\n' +
                'H = np.asarray(softmax_baris(np.array([[0., -np.inf, 0.]])))\n' +
                'assert np.all(np.isfinite(H)), f"tidak boleh ada nan; dapatnya {H}"\n' +
                'assert abs(float(H[0,1])) < 1e-15, "posisi -inf harus mendapat bobot tepat 0"\n' +
                'assert np.allclose(H[0], [0.5, 0.0, 0.5]), f"dua sisanya berbagi rata; dapatnya {H[0]}"' },
        { nama: 'tiap baris diperlakukan mandiri',
          kode: 'import numpy as np\n' +
                'H = np.asarray(softmax_baris(np.array([[1.,2.],[1000.,2000.]])))\n' +
                'assert np.allclose(H[0], [0.26894142, 0.73105858]), f"baris pertama tidak boleh terpengaruh baris kedua; dapatnya {H[0]}"\n' +
                'assert np.allclose(H[1], [0., 1.]), f"dapatnya {H[1]}"' }
      ]
    },

    {
      id: 'attention-terskala',
      judul: 'Scaled dot-product attention',
      tingkat: 'Menantang',
      soal:
        '<p>Persamaan paling penting di NLP modern, ditulis dengan tanganmu sendiri.</p>' +
        '<div class="rumus">Attention(Q, K, V) = softmax( QKᵀ / √d_k ) · V</div>' +
        '<p>Tulis <code>attention(Q, K, V, topeng=None)</code> yang mengembalikan ' +
        '<strong>dua</strong> nilai: <code>(keluaran, bobot)</code>.</p>' +
        '<h2>Langkahnya</h2>' +
        '<ol>' +
        '<li><code>skor = Q @ K.T / sqrt(d_k)</code>, dengan <code>d_k</code> adalah dimensi terakhir <code>Q</code>.</li>' +
        '<li>Kalau <code>topeng</code> diberikan (array boolean sebentuk <code>skor</code>), ' +
        'isi posisi yang bernilai <code>True</code> dengan <code>-inf</code>.</li>' +
        '<li><code>bobot = softmax_baris(skor)</code>.</li>' +
        '<li><code>keluaran = bobot @ V</code>.</li>' +
        '</ol>' +
        '<h2>Bentuk arraynya</h2>' +
        '<table>' +
        '<tr><th>Array</th><th>Bentuk</th></tr>' +
        '<tr><td>Q</td><td>(n_kueri, d_k)</td></tr>' +
        '<tr><td>K</td><td>(n_kunci, d_k)</td></tr>' +
        '<tr><td>V</td><td>(n_kunci, d_v)</td></tr>' +
        '<tr><td>bobot</td><td>(n_kueri, n_kunci)</td></tr>' +
        '<tr><td>keluaran</td><td>(n_kueri, d_v)</td></tr>' +
        '</table>' +
        '<p>Tambahan: tulis <code>topeng_kausal(n)</code> yang mengembalikan array boolean ' +
        '<code>(n, n)</code>, bernilai <code>True</code> pada segitiga <strong>atas</strong> ' +
        '(tidak termasuk diagonal) — inilah topeng yang dipakai GPT.</p>',
      butuh: ['numpy'],
      petunjuk: [
        '<p><code>d_k</code> diambil dari bentuk <code>Q</code>: <code>d_k = Q.shape[-1]</code>. ' +
        'Jangan mengambilnya dari <code>V</code> — <code>d_v</code> boleh berbeda.</p>',
        '<p>Untuk memasang topeng tanpa merusak array asli milik pemanggil:</p>' +
        '<pre><code>skor = skor.copy()\nskor[topeng] = -np.inf</code></pre>' +
        '<p>Pengindeksan boolean seperti ini menerapkan nilainya hanya pada posisi <code>True</code>.</p>',
        '<p><code>np.triu(np.ones((n,n)), k=1).astype(bool)</code> menghasilkan tepat segitiga atas ' +
        'tanpa diagonal. Argumen <code>k=1</code> itulah yang menggeser satu langkah ke atas, ' +
        'sehingga diagonalnya tidak ikut tertutup — karena setiap kata memang boleh melihat dirinya sendiri.</p>'
      ],
      awal:
'import numpy as np\n' +
'\n' +
'\n' +
'def softmax_baris(Z):\n' +
'    Z = np.asarray(Z, dtype=float)\n' +
'    e = np.exp(Z - Z.max(axis=-1, keepdims=True))\n' +
'    return e / e.sum(axis=-1, keepdims=True)\n' +
'\n' +
'\n' +
'def attention(Q, K, V, topeng=None):\n' +
'    """Kembalikan (keluaran, bobot)."""\n' +
'    Q = np.asarray(Q, dtype=float)\n' +
'    K = np.asarray(K, dtype=float)\n' +
'    V = np.asarray(V, dtype=float)\n' +
'\n' +
'    # TODO 1: skor = Q @ K.T / sqrt(d_k)\n' +
'    # TODO 2: pasang topeng kalau ada\n' +
'    # TODO 3: bobot = softmax per baris\n' +
'    # TODO 4: keluaran = bobot @ V\n' +
'    pass\n' +
'\n' +
'\n' +
'def topeng_kausal(n):\n' +
'    """True di segitiga atas, tanpa diagonal."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'rng = np.random.default_rng(0)\n' +
'Q = rng.normal(size=(4, 8))\n' +
'K = rng.normal(size=(4, 8))\n' +
'V = rng.normal(size=(4, 6))\n' +
'\n' +
'keluaran, bobot = attention(Q, K, V)\n' +
'print("bentuk keluaran:", keluaran.shape, "| bentuk bobot:", bobot.shape)\n' +
'print("jumlah tiap baris bobot:", np.round(bobot.sum(axis=1), 6))\n' +
'\n' +
'keluaran2, bobot2 = attention(Q, K, V, topeng_kausal(4))\n' +
'print("\\nbobot dengan causal mask:\\n", np.round(bobot2, 3))\n',
      kunci:
'import numpy as np\n' +
'\n' +
'\n' +
'def softmax_baris(Z):\n' +
'    Z = np.asarray(Z, dtype=float)\n' +
'    e = np.exp(Z - Z.max(axis=-1, keepdims=True))\n' +
'    return e / e.sum(axis=-1, keepdims=True)\n' +
'\n' +
'\n' +
'def attention(Q, K, V, topeng=None):\n' +
'    Q = np.asarray(Q, dtype=float)\n' +
'    K = np.asarray(K, dtype=float)\n' +
'    V = np.asarray(V, dtype=float)\n' +
'\n' +
'    d_k = Q.shape[-1]\n' +
'    skor = Q @ K.T / np.sqrt(d_k)\n' +
'\n' +
'    if topeng is not None:\n' +
'        skor = skor.copy()\n' +
'        skor[np.asarray(topeng, dtype=bool)] = -np.inf\n' +
'\n' +
'    bobot = softmax_baris(skor)\n' +
'    keluaran = bobot @ V\n' +
'    return keluaran, bobot\n' +
'\n' +
'\n' +
'def topeng_kausal(n):\n' +
'    return np.triu(np.ones((n, n)), k=1).astype(bool)\n',
      uji: [
        { nama: 'bentuk keluaran dan bobot benar',
          kode: 'import numpy as np\n' +
                'rng = np.random.default_rng(0)\n' +
                'Q = rng.normal(size=(4,8)); K = rng.normal(size=(6,8)); V = rng.normal(size=(6,3))\n' +
                'o, w = attention(Q, K, V)\n' +
                'o, w = np.asarray(o), np.asarray(w)\n' +
                'assert w.shape == (4,6), f"bobot harus (n_kueri, n_kunci) = (4,6), dapatnya {w.shape}"\n' +
                'assert o.shape == (4,3), f"keluaran harus (n_kueri, d_v) = (4,3), dapatnya {o.shape}"' },
        { nama: 'tiap baris bobot berjumlah 1',
          kode: 'import numpy as np\n' +
                'rng = np.random.default_rng(1)\n' +
                'Q = rng.normal(size=(5,4)); K = rng.normal(size=(5,4)); V = rng.normal(size=(5,4))\n' +
                'o, w = attention(Q, K, V)\n' +
                'assert np.allclose(np.asarray(w).sum(axis=1), 1.0), f"dapatnya {np.asarray(w).sum(axis=1)}"' },
        { nama: 'pembagian akar d_k benar-benar dilakukan',
          kode: 'import numpy as np\n' +
                'Q = np.array([[3., 4.]]); K = np.array([[3., 4.], [0., 0.]]); V = np.array([[1.], [0.]])\n' +
                'o, w = attention(Q, K, V)\n' +
                'w = np.asarray(w)\n' +
                'harap = np.exp(25/np.sqrt(2)) / (np.exp(25/np.sqrt(2)) + 1)\n' +
                'assert abs(float(w[0,0]) - harap) < 1e-9, f"skornya harus dibagi sqrt(d_k)=sqrt(2); dapat bobot {float(w[0,0]):.6f}, seharusnya {harap:.6f}"' },
        { nama: 'attention seragam menghasilkan rata-rata V',
          kode: 'import numpy as np\n' +
                'Q = np.zeros((1, 4)); K = np.zeros((3, 4))\n' +
                'V = np.array([[1., 10.], [2., 20.], [3., 30.]])\n' +
                'o, w = attention(Q, K, V)\n' +
                'assert np.allclose(np.asarray(w), 1/3), "skor nol semua -> bobot rata"\n' +
                'assert np.allclose(np.asarray(o), [[2., 20.]]), f"keluarannya harus rata-rata V; dapatnya {np.asarray(o)}"' },
        { nama: 'topeng_kausal berbentuk segitiga atas tanpa diagonal',
          kode: 'import numpy as np\n' +
                't = np.asarray(topeng_kausal(4))\n' +
                'assert t.shape == (4,4), f"seharusnya (4,4), dapatnya {t.shape}"\n' +
                'assert t.dtype == bool, f"harus bertipe boolean, dapatnya {t.dtype}"\n' +
                'assert not t[0,0] and not t[3,3], "diagonalnya harus False - tiap kata boleh melihat dirinya sendiri"\n' +
                'assert t[0,1] and t[0,3] and t[2,3], "segitiga atas harus True"\n' +
                'assert not t[1,0] and not t[3,0], "segitiga bawah harus False"' },
        { nama: 'causal mask mematikan perhatian ke masa depan',
          kode: 'import numpy as np\n' +
                'rng = np.random.default_rng(3)\n' +
                'Q = rng.normal(size=(4,4)); K = rng.normal(size=(4,4)); V = rng.normal(size=(4,4))\n' +
                'o, w = attention(Q, K, V, topeng_kausal(4))\n' +
                'w = np.asarray(w)\n' +
                'assert np.allclose(np.triu(w, k=1), 0), f"segitiga atas harus nol semua; dapatnya\\n{np.round(w,4)}"\n' +
                'assert abs(float(w[0,0]) - 1.0) < 1e-9, "kata pertama cuma bisa melihat dirinya sendiri -> bobot 1.0"\n' +
                'assert np.allclose(w.sum(axis=1), 1.0), "tiap baris tetap harus berjumlah 1"' },
        { nama: 'tanpa topeng, tidak ada bobot yang nol',
          kode: 'import numpy as np\n' +
                'rng = np.random.default_rng(4)\n' +
                'Q = rng.normal(size=(3,4)); K = rng.normal(size=(3,4)); V = rng.normal(size=(3,4))\n' +
                'o, w = attention(Q, K, V)\n' +
                'assert np.all(np.asarray(w) > 0), "tanpa topeng, semua posisi harus dapat bobot positif"' },
        { nama: 'skor asli tidak ikut ternoda oleh topeng',
          kode: 'import numpy as np\n' +
                'rng = np.random.default_rng(5)\n' +
                'Q = rng.normal(size=(3,4)); K = rng.normal(size=(3,4)); V = rng.normal(size=(3,4))\n' +
                'o1, w1 = attention(Q, K, V, topeng_kausal(3))\n' +
                'o2, w2 = attention(Q, K, V)\n' +
                'assert np.all(np.asarray(w2) > 0), "pemanggilan tanpa topeng setelah pemanggilan bertopeng harus tetap normal - jangan mengubah array di tempat"' },
        { nama: 'd_v boleh berbeda dari d_k',
          kode: 'import numpy as np\n' +
                'Q = np.zeros((2, 16)); K = np.zeros((2, 16)); V = np.ones((2, 3))\n' +
                'o, w = attention(Q, K, V)\n' +
                'assert np.asarray(o).shape == (2,3), f"d_k=16 tapi d_v=3, keluarannya harus (2,3); dapatnya {np.asarray(o).shape}"' }
      ]
    },

    {
      id: 'naive-bayes-teks',
      judul: 'Klasifikasi teks dengan Naive Bayes',
      tingkat: 'Menantang',
      soal:
        '<p>Penutup: pengklasifikasi teks lengkap dari nol. Naive Bayes masih jadi baseline yang ' +
        'mengejutkan kuat untuk analisis sentimen, dan sangat sering muncul di soal.</p>' +
        '<div class="rumus">P(kelas | teks) ∝ P(kelas) × Π P(kata | kelas)' +
        '<small>Disebut "naif" karena mengasumsikan tiap kata muncul saling bebas — asumsi yang jelas salah, ' +
        'tapi ternyata tetap bekerja dengan baik.</small></div>' +
        '<h2>Yang harus dibuat</h2>' +
        '<ul>' +
        '<li><code>latih(dokumen, label)</code> — <code>dokumen</code> adalah list berisi list kata, ' +
        '<code>label</code> adalah list kelas. Kembalikan sebuah dict model (bentuknya bebas).</li>' +
        '<li><code>skor_log(model, kata, kelas)</code> — kembalikan ' +
        '<code>log P(kelas) + Σ log P(kata|kelas)</code>.</li>' +
        '<li><code>klasifikasi(model, kata)</code> — kembalikan kelas dengan skor log tertinggi. ' +
        'Kalau seri, pilih kelas yang lebih kecil saat diurutkan.</li>' +
        '</ul>' +
        '<h2>Rumus dengan Laplace smoothing</h2>' +
        '<pre><code>P(kelas) = jumlah_dokumen_kelas / total_dokumen\n\n' +
        'P(kata|kelas) = (jumlah_kata_di_kelas + 1)\n' +
        '                ---------------------------------\n' +
        '                (total_kata_di_kelas + |kosakata|)</code></pre>' +
        '<p><code>|kosakata|</code> adalah banyaknya kata unik di <strong>seluruh</strong> data latih. ' +
        'Kata yang tidak pernah muncul saat latih tetap dihitung dengan rumus yang sama — ' +
        'pembilangnya jadi <code>0 + 1</code>.</p>' +
        '<div class="sisip sisip--awas"><span class="sisip__tajuk">Kenapa harus pakai logaritma</span>' +
        '<p>Mengalikan ratusan peluang kecil membuat hasilnya menuju nol dan hilang ditelan presisi ' +
        'bilangan pecahan (<em>underflow</em>). Menjumlahkan logaritmanya memberi hasil yang setara ' +
        'karena log itu monoton — urutan pemenangnya tidak berubah — tapi angkanya tetap aman.</p></div>' +
        '<div class="sisip sisip--kiat"><span class="sisip__tajuk">Kenapa perlu smoothing</span>' +
        '<p>Tanpa <code>+1</code>, satu kata yang belum pernah terlihat di sebuah kelas memberi ' +
        'P = 0, dan karena semuanya dikalikan, seluruh peluang kelas itu jadi nol — betapapun ' +
        'meyakinkan bukti dari kata-kata lain. Satu kata asing membatalkan segalanya.</p></div>',
      petunjuk: [
        '<p>Yang perlu kamu simpan di dalam model:</p><ul>' +
        '<li>daftar kelas</li>' +
        '<li>peluang awal tiap kelas (<code>P(kelas)</code>)</li>' +
        '<li>hitungan tiap kata per kelas — <code>Counter</code> sangat cocok</li>' +
        '<li>total kata per kelas</li>' +
        '<li>ukuran kosakata gabungan</li></ul>',
        '<p>Membangun hitungannya:</p>' +
        '<pre><code>from collections import Counter\nhitung = {k: Counter() for k in kelas}\n' +
        'for dok, lab in zip(dokumen, label):\n    hitung[lab].update(dok)</code></pre>' +
        '<p>Ukuran kosakata: <code>len({w for d in dokumen for w in d})</code>.</p>',
        '<p>Skor lognya:</p>' +
        '<pre><code>s = math.log(prior[kelas])\nfor w in kata:\n' +
        '    s += math.log((hitung[kelas][w] + 1) / (total[kelas] + V))\nreturn s</code></pre>' +
        '<p><code>Counter[w]</code> mengembalikan <code>0</code> untuk kunci yang tidak ada — ' +
        'jadi kata asing tertangani dengan sendirinya.</p>'
      ],
      awal:
'import math\n' +
'from collections import Counter\n' +
'\n' +
'\n' +
'def latih(dokumen, label):\n' +
'    """Kembalikan dict model."""\n' +
'    # TODO: kelas, prior, hitungan kata per kelas, total kata per kelas, ukuran kosakata\n' +
'    pass\n' +
'\n' +
'\n' +
'def skor_log(model, kata, kelas):\n' +
'    """log P(kelas) + jumlah log P(kata|kelas), dengan Laplace smoothing."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'def klasifikasi(model, kata):\n' +
'    """Kelas dengan skor log tertinggi."""\n' +
'    # TODO\n' +
'    pass\n' +
'\n' +
'\n' +
'dokumen = [\n' +
'    ["film", "ini", "bagus", "sekali"],\n' +
'    ["ceritanya", "bagus", "dan", "seru"],\n' +
'    ["aktingnya", "bagus"],\n' +
'    ["film", "ini", "jelek", "sekali"],\n' +
'    ["ceritanya", "membosankan", "dan", "jelek"],\n' +
'    ["aktingnya", "jelek"],\n' +
']\n' +
'label = ["positif", "positif", "positif", "negatif", "negatif", "negatif"]\n' +
'\n' +
'model = latih(dokumen, label)\n' +
'for uji in [["film", "bagus"], ["film", "jelek"], ["ceritanya", "seru"]]:\n' +
'    print(f"{str(uji):<28} -> {klasifikasi(model, uji)}")\n',
      kunci:
'import math\n' +
'from collections import Counter\n' +
'\n' +
'\n' +
'def latih(dokumen, label):\n' +
'    kelas = sorted(set(label))\n' +
'    n = len(dokumen)\n' +
'\n' +
'    prior = {k: label.count(k) / n for k in kelas}\n' +
'    hitung = {k: Counter() for k in kelas}\n' +
'    for dok, lab in zip(dokumen, label):\n' +
'        hitung[lab].update(dok)\n' +
'\n' +
'    total = {k: sum(hitung[k].values()) for k in kelas}\n' +
'    kosakata = {w for d in dokumen for w in d}\n' +
'\n' +
'    return {\n' +
'        "kelas": kelas,\n' +
'        "prior": prior,\n' +
'        "hitung": hitung,\n' +
'        "total": total,\n' +
'        "V": len(kosakata),\n' +
'    }\n' +
'\n' +
'\n' +
'def skor_log(model, kata, kelas):\n' +
'    s = math.log(model["prior"][kelas])\n' +
'    penyebut = model["total"][kelas] + model["V"]\n' +
'    for w in kata:\n' +
'        s += math.log((model["hitung"][kelas][w] + 1) / penyebut)\n' +
'    return s\n' +
'\n' +
'\n' +
'def klasifikasi(model, kata):\n' +
'    return max(sorted(model["kelas"]), key=lambda k: skor_log(model, kata, k))\n',
      sebelum:
'DOKUMEN_UJI = [\n' +
'    ["film", "ini", "bagus", "sekali"],\n' +
'    ["ceritanya", "bagus", "dan", "seru"],\n' +
'    ["aktingnya", "bagus"],\n' +
'    ["film", "ini", "jelek", "sekali"],\n' +
'    ["ceritanya", "membosankan", "dan", "jelek"],\n' +
'    ["aktingnya", "jelek"],\n' +
']\n' +
'LABEL_UJI = ["positif", "positif", "positif", "negatif", "negatif", "negatif"]\n',
      uji: [
        { nama: 'mengklasifikasikan sentimen yang jelas',
          kode: 'm = latih(DOKUMEN_UJI, LABEL_UJI)\n' +
                'assert klasifikasi(m, ["bagus"]) == "positif", "kata bagus hanya muncul di dokumen positif"\n' +
                'assert klasifikasi(m, ["jelek"]) == "negatif", "kata jelek hanya muncul di dokumen negatif"' },
        { nama: 'bukti yang menumpuk memperkuat keputusan',
          kode: 'm = latih(DOKUMEN_UJI, LABEL_UJI)\n' +
                'satu = skor_log(m, ["bagus"], "positif") - skor_log(m, ["bagus"], "negatif")\n' +
                'dua  = skor_log(m, ["bagus","seru"], "positif") - skor_log(m, ["bagus","seru"], "negatif")\n' +
                'assert dua > satu, "dua kata positif harus memberi selisih skor yang lebih besar daripada satu kata"' },
        { nama: 'Laplace smoothing dipakai',
          kode: 'import math\n' +
                'm = latih(DOKUMEN_UJI, LABEL_UJI)\n' +
                's = skor_log(m, ["katayangbelumpernahada"], "positif")\n' +
                'assert math.isfinite(s), "kata asing tidak boleh menghasilkan -inf atau error - itulah gunanya +1"' },
        { nama: 'nilai peluang bersyarat tepat',
          kode: 'import math\n' +
                'dok = [["a","a","b"], ["c","c","d"]]\n' +
                'lab = ["x", "y"]\n' +
                'm = latih(dok, lab)\n' +
                's = skor_log(m, ["a"], "x")\n' +
                'harap = math.log(0.5) + math.log((2 + 1) / (3 + 4))\n' +
                'assert abs(s - harap) < 1e-9, f"seharusnya {harap:.6f}, dapatnya {s:.6f}. prior=0.5, hitung(a|x)=2, total(x)=3, |kosakata|=4"' },
        { nama: 'kata asing memakai rumus yang sama',
          kode: 'import math\n' +
                'dok = [["a","a","b"], ["c","c","d"]]\n' +
                'm = latih(dok, ["x", "y"])\n' +
                's = skor_log(m, ["zzz"], "x")\n' +
                'harap = math.log(0.5) + math.log((0 + 1) / (3 + 4))\n' +
                'assert abs(s - harap) < 1e-9, f"kata asing: pembilangnya 0+1, penyebutnya tetap total+V; seharusnya {harap:.6f}, dapatnya {s:.6f}"' },
        { nama: 'peluang awal (prior) ikut diperhitungkan',
          kode: 'import math\n' +
                'dok = [["k"], ["k"], ["k"], ["k"], ["k"]]\n' +
                'lab = ["sering","sering","sering","sering","jarang"]\n' +
                'm = latih(dok, lab)\n' +
                'assert klasifikasi(m, ["k"]) == "sering", "bukti katanya seimbang, jadi prior yang menentukan"\n' +
                'assert skor_log(m, ["k"], "sering") > skor_log(m, ["k"], "jarang"), "kelas yang lebih sering harus berskor lebih tinggi"' },
        { nama: 'menangani lebih dari dua kelas',
          kode: 'dok = [["olahraga","bola"], ["politik","pemilu"], ["teknologi","komputer"]]\n' +
                'lab = ["sport", "politik", "tekno"]\n' +
                'm = latih(dok, lab)\n' +
                'assert klasifikasi(m, ["bola"]) == "sport"\n' +
                'assert klasifikasi(m, ["pemilu"]) == "politik"\n' +
                'assert klasifikasi(m, ["komputer"]) == "tekno"' },
        { nama: 'dokumen kosong jatuh ke kelas dengan prior tertinggi',
          kode: 'dok = [["a"], ["a"], ["b"]]\n' +
                'm = latih(dok, ["mayoritas","mayoritas","minoritas"])\n' +
                'assert klasifikasi(m, []) == "mayoritas", "tanpa kata sama sekali, yang tersisa cuma prior"' },
        { nama: 'akurasi penuh pada data latihnya sendiri',
          kode: 'm = latih(DOKUMEN_UJI, LABEL_UJI)\n' +
                'benar = sum(1 for d, l in zip(DOKUMEN_UJI, LABEL_UJI) if klasifikasi(m, d) == l)\n' +
                'assert benar == len(DOKUMEN_UJI), f"seharusnya benar semua di data latih, dapatnya {benar}/{len(DOKUMEN_UJI)}"' }
      ]
    }
  ]
});
