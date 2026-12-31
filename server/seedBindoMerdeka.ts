import type { DifficultyLevel, GameMode } from '../src/types/index';

export interface BindoMerdekaBank {
  id: string;
  gradeLevel: number;
  name: string;
  description: string;
}

export interface BindoMerdekaQuestion {
  id: string;
  bankId: string;
  title: string;
  hiddenAnswer: string;
  category: string;
  subjectId: string;
  gradeLevel: number;
  difficulty: DifficultyLevel;
  clue: string;
  explanation: string;
  learningObjective: string;
  points: number;
  timeLimitSeconds: number;
  allowedAttempts: number;
  gameMode: GameMode;
}

interface RawChapterItem {
  answer: string;
  title: string;
  clue: string;
  explanation: string;
  objective: string;
  difficulty: DifficultyLevel;
  mode: GameMode;
}

interface ChapterBlueprint {
  grade: number;
  bab: number;
  babTitle: string;
  items: [RawChapterItem, RawChapterItem, RawChapterItem];
}

export const BINDO_MERDEKA_BANKS: BindoMerdekaBank[] = [
  {
    id: 'bank-bi-k1',
    gradeLevel: 1,
    name: 'Bahasa Indonesia Kelas 1 (BAB 1–8)',
    description: 'Bank soal Kurikulum Merdeka Kelas 1 SD (Buku: Aku Bisa!) BAB 1–8 sesuai tujuan pembelajaran.',
  },
  {
    id: 'bank-bi-k2',
    gradeLevel: 2,
    name: 'Bahasa Indonesia Kelas 2 (BAB 1–8)',
    description: 'Bank soal Kurikulum Merdeka Kelas 2 SD (Buku: Keluargaku Unik) BAB 1–8 sesuai tujuan pembelajaran.',
  },
  {
    id: 'bank-bi-k3',
    gradeLevel: 3,
    name: 'Bahasa Indonesia Kelas 3 (BAB 1–8)',
    description: 'Bank soal Kurikulum Merdeka Kelas 3 SD (Buku: Kawan Seiring) BAB 1–8 sesuai tujuan pembelajaran.',
  },
  {
    id: 'bank-bi-k4',
    gradeLevel: 4,
    name: 'Bahasa Indonesia Kelas 4 (BAB 1–8)',
    description: 'Bank soal Kurikulum Merdeka Kelas 4 SD (Buku: Lihat Sekitar) BAB 1–8 sesuai tujuan pembelajaran.',
  },
  {
    id: 'bank-bi-k5',
    gradeLevel: 5,
    name: 'Bahasa Indonesia Kelas 5 (BAB 1–8)',
    description: 'Bank soal Kurikulum Merdeka Kelas 5 SD (Buku: Bergerak Bersama) BAB 1–8 sesuai tujuan pembelajaran.',
  },
  {
    id: 'bank-bi-k6',
    gradeLevel: 6,
    name: 'Bahasa Indonesia Kelas 6 (BAB 1–8)',
    description: 'Bank soal Kurikulum Merdeka Kelas 6 SD (Buku: Anak-Anak yang Mengubah Dunia) BAB 1–8 sesuai tujuan pembelajaran.',
  },
];

const CHAPTER_BLUEPRINTS: ChapterBlueprint[] = [
  // ==================== KELAS 1 SD (AKU BISA!) ====================
  {
    grade: 1, bab: 1, babTitle: 'Bunyi Apa?',
    items: [
      { answer: 'BOLA', title: 'Suku Kata Ba-Bi-Bu', clue: 'Mainan berbentuk bulat yang diawali suku kata "bo" dan sering ditendang saat bermain.', explanation: 'Kata BOLA terdiri dari dua suku kata: bo-la.', objective: 'Membaca dan menulis kata sederhana yang diawali huruf b', difficulty: 'mudah', mode: 'classic' },
      { answer: 'DUK', title: 'Bunyi Sekitar', clue: 'Tiruan bunyi bola yang memantul atau pintu diketuk pelan (3 huruf).', explanation: 'Kata tiruan bunyi "duk" membantu anak mengenali suara benda di sekitar.', objective: 'Mengidentifikasi berbagai bunyi di lingkungan sekitar', difficulty: 'mudah', mode: 'classic' },
      { answer: 'BUKU', title: 'Suku Kata Bu', clue: 'Benda berisi halaman kertas untuk dibaca dan diawali suku kata "bu".', explanation: 'BUKU terdiri dari suku kata bu-ku.', objective: 'Melafalkan dan menulis kata bersuku kata b-', difficulty: 'mudah', mode: 'classic' },
    ],
  },
  {
    grade: 1, bab: 2, babTitle: 'Ayo Bermain!',
    items: [
      { answer: 'TANDA TANYA', title: 'Tanda Baca Kalimat Tanya', clue: 'Tanda baca yang dipakai di akhir kalimat untuk bertanya.', explanation: 'Kalimat tanya selalu diakhiri tanda tanya (?).', objective: 'Mengenal tanda tanya dan tanda seru dalam kalimat sederhana', difficulty: 'mudah', mode: 'phrase' },
      { answer: 'HATI HATI', title: 'Keselamatan Bermain', clue: 'Sikap waspada yang harus dijaga saat bermain di taman agar tidak jatuh.', explanation: 'Bermain dengan hati-hati menjaga diri sendiri dan teman tetap aman.', objective: 'Memahami aturan dan keselamatan saat bermain bersama', difficulty: 'mudah', mode: 'phrase' },
      { answer: 'AYUNAN', title: 'Permainan Taman', clue: 'Permainan di taman yang bergerak maju mundur dengan tali atau rantai.', explanation: 'Ayunan harus dimainkan bergantian dan dengan aturan aman.', objective: 'Mengenal kosakata permainan di lingkungan sekitar', difficulty: 'mudah', mode: 'classic' },
    ],
  },
  {
    grade: 1, bab: 3, babTitle: 'Awas Kuman!',
    items: [
      { answer: 'KUMAN', title: 'Bahaya Kotoran', clue: 'Makhluk sangat kecil penyebab sakit yang menempel di tangan kotor.', explanation: 'Kuman bisa hilang jika kita rajin mencuci tangan memakai sabun.', objective: 'Mengenal kosakata kebersihan dan kesehatan tubuh', difficulty: 'mudah', mode: 'classic' },
      { answer: 'SABUN', title: 'Alat Cuci Tangan', clue: 'Benda berbusa yang dipakai bersama air bersih untuk mengusir kuman di tangan.', explanation: 'Mencuci tangan pakai sabun dan air mengalir mencegah penyakit.', objective: 'Memahami kebiasaan hidup bersih dan sehat sehari-hari', difficulty: 'mudah', mode: 'classic' },
      { answer: 'BERSIN', title: 'Etika Saat Sakit', clue: 'Saat ____ sebaiknya mulut dan hidung ditutup memakai siku atau tisu.', explanation: 'Menutup mulut saat bersin mencegah kuman menular ke teman.', objective: 'Melengkapi kalimat sederhana tentang etika kesehatan', difficulty: 'mudah', mode: 'sentence' },
    ],
  },
  {
    grade: 1, bab: 4, babTitle: 'Aku Bisa!',
    items: [
      { answer: 'MELOMPAT', title: 'Gerak Tubuh', clue: 'Gerakan tubuh mengangkat kedua kaki ke udara seperti katak atau kelinci.', explanation: 'Melompat adalah salah satu kosakata kata kerja gerak tubuh.', objective: 'Mengenal dan menirukan kosakata gerakan tubuh dan hewan', difficulty: 'mudah', mode: 'classic' },
      { answer: 'MENARI', title: 'Keterampilan Gerak', clue: 'Menggerakkan badan dengan indah mengikuti irama lagu atau musik.', explanation: 'Menari melatih kelenturan tubuh dan keberanian tampil.', objective: 'Mengidentifikasi kata kerja aktivitas positif sehari-hari', difficulty: 'mudah', mode: 'classic' },
      { answer: 'ULAR NAGA', title: 'Permainan Tradisional', clue: 'Permainan tradisional berkelompok yang membuat gerbang tangan sambil bernyanyi.', explanation: 'Permainan ular naga melatih kerja sama dan kekompakan.', objective: 'Memahami instruksi dan aturan permainan tradisional', difficulty: 'sedang', mode: 'phrase' },
    ],
  },
  {
    grade: 1, bab: 5, babTitle: 'Teman Baru',
    items: [
      { answer: 'TANDA TITIK', title: 'Akhiran Kalimat Berita', clue: 'Tanda baca kecil berbentuk bundar di akhir kalimat pernyataan.', explanation: 'Setiap kalimat berita atau pernyataan diakhiri tanda titik (.).', objective: 'Menggunakan tanda titik pada akhir kalimat sederhana', difficulty: 'mudah', mode: 'phrase' },
      { answer: 'MAAF', title: 'Empat Kata Ajaib', clue: 'Kata santun yang kita ucapkan ketika tidak sengaja melakukan kesalahan kepada teman.', explanation: 'Mengucapkan maaf menjaga persahabatan tetap rukun.', objective: 'Menggunakan kata ajaib (maaf, tolong, terima kasih, permisi)', difficulty: 'mudah', mode: 'classic' },
      { answer: 'TOLONG', title: 'Meminta Bantuan', clue: 'Kata sopan yang diucapkan saat kita ingin meminta bantuan teman atau guru.', explanation: 'Kata tolong menunjukkan sikap santun ketika membutuhkan bantuan.', objective: 'Membiasakan ungkapan santun saat berinteraksi dengan teman baru', difficulty: 'mudah', mode: 'classic' },
    ],
  },
  {
    grade: 1, bab: 6, babTitle: 'Berbeda Itu Tak Apa',
    items: [
      { answer: 'BERBEDA', title: 'Menghargai Keberagaman', clue: 'Walaupun ciri fisik dan kesukaan kita ____, kita tetap bisa berteman akrab.', explanation: 'Setiap anak unik dan perbedaan tidak menghalangi persahabatan.', objective: 'Memahami dan menghargai perbedaan antarteman', difficulty: 'mudah', mode: 'sentence' },
      { answer: 'GAJAH', title: 'Suku Kata Ga', clue: 'Hewan darat bertubuh besar berbelalai panjang yang diawali huruf g.', explanation: 'Kata GAJAH diawali suku kata ga- dan menjadi kosakata bab 6.', objective: 'Membaca dan menulis kata yang diawali huruf g', difficulty: 'mudah', mode: 'classic' },
      { answer: 'KERITING', title: 'Ciri Fisik Teman', clue: 'Bentuk rambut yang bergelombang kecil atau melingkar seperti spiral.', explanation: 'Rambut lurus maupun keriting sama-sama indah dan patut disyukuri.', objective: 'Mengenali keberagaman ciri fisik secara positif', difficulty: 'sedang', mode: 'definition' },
    ],
  },
  {
    grade: 1, bab: 7, babTitle: 'Aku Ingin',
    items: [
      { answer: 'KEBUTUHAN', title: 'Benda Penting', clue: 'Sesuatu yang wajib dimiliki untuk hidup sehat, seperti makanan, air, dan baju.', explanation: 'Kebutuhan harus didahulukan dibandingkan keinginan semata.', objective: 'Membedakan antara kebutuhan dan keinginan', difficulty: 'sedang', mode: 'definition' },
      { answer: 'KEINGINAN', title: 'Benda yang Diinginkan', clue: 'Sesuatu yang disukai dan ingin dimiliki, tetapi tidak selalu wajib segera dibeli.', explanation: 'Contoh keinginan adalah mainan baru yang belum benar-benar dibutuhkan.', objective: 'Memahami konsep keinginan secara bijak', difficulty: 'sedang', mode: 'definition' },
      { answer: 'MENABUNG', title: 'Kebiasaan Baik', clue: 'Menyisihkan sebagian uang saku di celengan agar bisa dipakai di masa depan.', explanation: 'Menabung melatih sikap hemat sejak kelas satu SD.', objective: 'Mengenal kosakata uang dan kebiasaan menabung', difficulty: 'mudah', mode: 'classic' },
    ],
  },
  {
    grade: 1, bab: 8, babTitle: 'Di Sekitar Rumah',
    items: [
      { answer: 'KANAN', title: 'Petunjuk Arah', clue: 'Arah letak benda yang berada di sisi tangan tempat kita biasanya menulis atau makan.', explanation: 'Kata kanan dan kiri membantu kita menjelaskan letak suatu benda.', objective: 'Mengenal kata penunjuk letak dan arah sederhana', difficulty: 'mudah', mode: 'antonym' },
      { answer: 'PETUGAS', title: 'Orang di Sekitar', clue: 'Orang yang bertugas menjaga keamanan atau kebersihan di lingkungan sekitar rumah.', explanation: 'Kita perlu menghormati setiap profesi di sekitar tempat tinggal.', objective: 'Mengenal profesi dan peran orang di sekitar rumah', difficulty: 'mudah', mode: 'classic' },
      { answer: 'DENAH', title: 'Peta Sederhana', clue: 'Gambar sederhana yang menunjukkan letak rumah, jalan, dan tempat penting di sekitar.', explanation: 'Denah memudahkan kita mencari arah menuju sekolah atau taman.', objective: 'Membaca peta atau denah sederhana di sekitar rumah', difficulty: 'sedang', mode: 'definition' },
    ],
  },

  // ==================== KELAS 2 SD (KELUARGAKU UNIK) ====================
  {
    grade: 2, bab: 1, babTitle: 'Mengenal Perasaan',
    items: [
      { answer: 'SENANG', title: 'Ekspresi Emosi Positif', clue: 'Perasaan gembira yang muncul ketika mendapat pujian atau hadiah.', explanation: 'Senang adalah salah satu perasaan positif yang membuat wajah tersenyum.', objective: 'Mengenal dan menyebutkan berbagai jenis perasaan', difficulty: 'mudah', mode: 'synonym' },
      { answer: 'TERKEJUT', title: 'Perasaan Kaget', clue: 'Perasaan yang muncul tiba-tiba saat mendengar suara keras atau kejutan.', explanation: 'Saat terkejut, mata biasanya membulat dan mulut terbuka.', objective: 'Mengidentifikasi kata sifat tentang emosi tokoh', difficulty: 'mudah', mode: 'definition' },
      { answer: 'PUISI', title: 'Mengungkapkan Perasaan', clue: 'Karya sastra berbait yang digunakan untuk mengungkapkan perasaan dengan kata indah.', explanation: 'Puisi membantu kita menyampaikan rasa senang, sedih, atau sayang.', objective: 'Mengenal cara mengekspresikan perasaan lewat puisi sederhana', difficulty: 'mudah', mode: 'classic' },
    ],
  },
  {
    grade: 2, bab: 2, babTitle: 'Menjaga Kesehatan',
    items: [
      { answer: 'OLAHRAGA', title: 'Menjaga Kebugaran', clue: 'Kegiatan menggerakkan tubuh seperti berlari dan senam agar badan sehat dan kuat.', explanation: 'Olahraga teratur menjaga jantung kuat dan tubuh tidak mudah lelah.', objective: 'Menjelaskan kegiatan untuk menjaga kesehatan tubuh', difficulty: 'mudah', mode: 'classic' },
      { answer: 'GRAFIK', title: 'Membaca Data Sederhana', clue: 'Gambar batang atau garis yang memudahkan kita melihat perbandingan jumlah data.', explanation: 'Grafik membantu membaca hasil survei sederhana, misalnya olahraga favorit.', objective: 'Memahami informasi dari grafik batang sederhana', difficulty: 'sedang', mode: 'definition' },
      { answer: 'SPOK', title: 'Pola Kalimat', clue: 'Singkatan dari pola kalimat Subjek, Predikat, Objek, dan Keterangan.', explanation: 'Contoh kalimat berpola lengkap: "Sinta membaca buku di kamar."', objective: 'Mengenal susunan kalimat berpola Subjek-Predikat-Objek', difficulty: 'sedang', mode: 'classic' },
    ],
  },
  {
    grade: 2, bab: 3, babTitle: 'Berhati-hati di Mana Saja',
    items: [
      { answer: 'ZEBRA CROSS', title: 'Tempat Menyeberang', clue: 'Garis putih hitam di jalan raya yang aman dipakai pejalan kaki untuk menyeberang.', explanation: 'Selalu menyeberang di zebra cross sambil menengok kanan dan kiri.', objective: 'Memahami aturan keselamatan di jalan raya', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'IMBUHAN DI', title: 'Awalan Kata Kerja', clue: 'Bentuk awalan yang ditulis serangkai pada kata kerja pasif seperti "dibaca".', explanation: 'Imbuhan "di-" serangkai untuk kata kerja (dipegang), sedangkan kata depan "di" dipisah untuk tempat (di rumah).', objective: 'Membedakan awalan di- dan kata depan di', difficulty: 'sulit', mode: 'phrase' },
      { answer: 'RAMBU', title: 'Petunjuk Jalan', clue: 'Papan tanda di pinggir jalan yang memberi peringatan, larangan, atau petunjuk.', explanation: 'Mematuhi rambu lalu lintas menjaga keselamatan semua pengguna jalan.', objective: 'Mengenal arti simbol dan rambu peringatan di tempat umum', difficulty: 'mudah', mode: 'classic' },
    ],
  },
  {
    grade: 2, bab: 4, babTitle: 'Keluargaku Unik',
    items: [
      { answer: 'SILSILAH', title: 'Asal Keluarga', clue: 'Bagan yang menunjukkan hubungan keturunan dari kakek, nenek, orang tua, hingga anak.', explanation: 'Silsilah keluarga membantu kita mengenal anggota keluarga besar.', objective: 'Menjelaskan struktur dan hubungan dalam keluarga', difficulty: 'sedang', mode: 'definition' },
      { answer: 'PASIF', title: 'Jenis Kalimat', clue: 'Kalimat yang subjeknya dikenai pekerjaan, biasanya memakai kata kerja berawalan di-.', explanation: 'Contoh kalimat pasif: "Kue itu dimakan oleh adik."', objective: 'Membedakan kalimat aktif dan kalimat pasif sederhana', difficulty: 'sedang', mode: 'definition' },
      { answer: 'OPINI', title: 'Pendapat Pribadi', clue: 'Pendapat atau penilaian seseorang yang belum tentu sama bagi orang lain.', explanation: 'Contoh opini: "Sup buatan ibu paling enak di dunia."', objective: 'Membedakan fakta dan opini sederhana dalam bacaan', difficulty: 'sedang', mode: 'definition' },
    ],
  },
  {
    grade: 2, bab: 5, babTitle: 'Berteman dalam Keragaman',
    items: [
      { answer: 'KOMA', title: 'Tanda Baca Pemisah', clue: 'Tanda baca yang dipakai untuk memisahkan perincian tiga benda atau lebih dalam kalimat.', explanation: 'Contoh: "Aku membawa pensil, penghapus, dan penggaris."', objective: 'Menggunakan tanda koma pada perincian kalimat', difficulty: 'mudah', mode: 'classic' },
      { answer: 'RUKUN', title: 'Sikap Berteman', clue: 'Hidup damai, kompak, dan tidak bertengkar meskipun berbeda suku atau hobi.', explanation: 'Hidup rukun membuat kelas terasa nyaman dan menyenangkan.', objective: 'Menerapkan nilai pertemanan dalam keragaman', difficulty: 'mudah', mode: 'synonym' },
      { answer: 'ANTONIM', title: 'Lawan Kata', clue: 'Istilah untuk pasangan kata yang memiliki makna berlawanan, seperti besar dan kecil.', explanation: 'Mempelajari antonim memperkaya kosakata Bahasa Indonesia.', objective: 'Mengenali kata sifat dan lawan katanya (antonim)', difficulty: 'mudah', mode: 'definition' },
    ],
  },
  {
    grade: 2, bab: 6, babTitle: 'Bijak Memakai Uang',
    items: [
      { answer: 'PANTUN', title: 'Puisi Lama Berbait', clue: 'Puisi lama empat baris bersajak a-b-a-b yang memiliki sampiran dan isi.', explanation: 'Baris 1–2 pantun disebut sampiran, baris 3–4 disebut isi atau pesan.', objective: 'Mengenal ciri sederhana pantun dan pesan moralnya', difficulty: 'sedang', mode: 'definition' },
      { answer: 'BARTER', title: 'Tukar Barang', clue: 'Kegiatan bertukar barang dengan barang lain secara langsung sebelum uang digunakan.', explanation: 'Pada zaman dahulu, masyarakat bertransaksi memakai sistem barter.', objective: 'Memahami asal-usul penggunaan uang dan pekerjaan', difficulty: 'sedang', mode: 'definition' },
      { answer: 'HEMAT', title: 'Bijak Keuangan', clue: 'Sikap cermat menggunakan uang dan tidak membeli barang yang tidak perlu.', explanation: 'Lawan kata dari hemat adalah boros.', objective: 'Mengenali makna peribahasa dan sikap hemat memakai uang', difficulty: 'mudah', mode: 'antonym' },
    ],
  },
  {
    grade: 2, bab: 7, babTitle: 'Sayang Lingkungan',
    items: [
      { answer: 'ORGANIK', title: 'Jenis Sampah', clue: 'Sampah yang mudah membusuk secara alami, seperti sisa sayuran dan daun kering.', explanation: 'Sampah organik dapat diolah menjadi pupuk kompos yang menyuburkan tanah.', objective: 'Membedakan sampah organik dan anorganik', difficulty: 'sedang', mode: 'definition' },
      { answer: 'DAUR ULANG', title: 'Peduli Sampah', clue: 'Mengolah kembali barang bekas seperti botol plastik agar menjadi barang berguna.', explanation: 'Daur ulang membantu mengurangi timbunan sampah di bumi.', objective: 'Memahami tindakan nyata menjaga kebersihan lingkungan', difficulty: 'mudah', mode: 'phrase' },
      { answer: 'KOMPOS', title: 'Pupuk Alami', clue: 'Pupuk alami yang dihasilkan dari pengolahan sampah daun dan sisa makanan.', explanation: 'Kompos membuat tanaman di kebun sekolah tumbuh subur.', objective: 'Menulis kalimat imbauan menjaga kelestarian alam', difficulty: 'mudah', mode: 'classic' },
    ],
  },
  {
    grade: 2, bab: 8, babTitle: 'Hobi yang Jadi Prestasi',
    items: [
      { answer: 'BROSUR', title: 'Media Informasi', clue: 'Selebaran cetak bergambar yang berisi informasi kegiatan atau lomba secara singkat.', explanation: 'Brosur membantu pembaca memahami informasi dengan tampilan menarik.', objective: 'Memahami informasi dari brosur dan teks petunjuk', difficulty: 'sedang', mode: 'definition' },
      { answer: 'KATA HUBUNG', title: 'Kata Sambung Kalimat', clue: 'Kata seperti "dan", "tetapi", atau "karena" yang menghubungkan dua bagian kalimat.', explanation: 'Kata hubung membuat kalimat lebih jelas dan runtut.', objective: 'Menggunakan kata hubung dan serta tetapi dalam kalimat', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'JUARA', title: 'Hasil Ketekunan', clue: 'Sebutan bagi pemenang lomba berkat rajin berlatih menekuni hobinya.', explanation: 'Hobi yang ditekuni dengan disiplin dapat berbuah prestasi.', objective: 'Menceritakan hobi positif dan manfaatnya', difficulty: 'mudah', mode: 'classic' },
    ],
  },

  // ==================== KELAS 3 SD (KAWAN SEIRING) ====================
  {
    grade: 3, bab: 1, babTitle: 'Ayo, Main!',
    items: [
      { answer: 'CONGKLAK', title: 'Permainan Tradisional', clue: 'Permainan tradisional memakai papan berlubang dan biji kerang atau batu kecil.', explanation: 'Congklak melatih ketelitian berhitung dan kesabaran.', objective: 'Mengidentifikasi gagasan utama dan permainan tradisional dalam teks', difficulty: 'mudah', mode: 'classic' },
      { answer: 'HURUF KAPITAL', title: 'Kaidah Ejaan', clue: 'Huruf besar yang wajib dipakai pada awal kalimat serta nama orang atau kota.', explanation: 'Contoh: "Rani dan Beni bermain di lapangan Jakarta."', objective: 'Menggunakan huruf kapital dan tanda baca dengan tepat', difficulty: 'mudah', mode: 'phrase' },
      { answer: 'SERU', title: 'Tanda Baca Perintah', clue: 'Kalimat perintah atau ajakan yang bersemangat diakhiri dengan tanda ____.', explanation: 'Tanda seru (!) digunakan pada akhir kalimat perintah, larangan, atau seruan.', objective: 'Mengenali fungsi tanda seru dalam teks petunjuk bermain', difficulty: 'mudah', mode: 'sentence' },
    ],
  },
  {
    grade: 3, bab: 2, babTitle: 'Kawan Seiring',
    items: [
      { answer: 'SAHABAT', title: 'Makna Persahabatan', clue: 'Teman dekat yang saling mendukung, menghargai, dan bekerja sama dalam suka maupun duka.', explanation: 'Menjadi sahabat yang baik berarti saling mendengarkan dan membantu.', objective: 'Menceritakan kembali cerita bertema kerja sama dan persahabatan', difficulty: 'mudah', mode: 'synonym' },
      { answer: 'PROSA', title: 'Bentuk Tulisan Cerita', clue: 'Karangan bebas berbentuk paragraf seperti cerita pendek atau dongeng.', explanation: 'Berbeda dengan puisi yang berbait, prosa tersusun dalam kalimat dan paragraf.', objective: 'Memahami struktur paragraf awal, tengah, dan akhir cerita', difficulty: 'sulit', mode: 'definition' },
      { answer: 'TEGAK BERSAMBUNG', title: 'Keterampilan Menulis', clue: 'Gaya tulisan tangan rapi di mana huruf-huruf dalam satu kata saling tersambung.', explanation: 'Latihan menulis tegak bersambung melatih kerapian dan fokus.', objective: 'Menulis kalimat pendek dengan huruf tegak bersambung', difficulty: 'sedang', mode: 'phrase' },
    ],
  },
  {
    grade: 3, bab: 3, babTitle: 'Pengobar Semangat',
    items: [
      { answer: 'MAJAS HIPERBOLA', title: 'Gaya Bahasa Berlebih', clue: 'Gaya bahasa yang melebih-lebihkan kenyataan, contoh: "Suaranya menggelegar membelah langit."', explanation: 'Hiperbola digunakan untuk memberi kesan dramatis dan kuat pada tulisan.', objective: 'Mengenali penggunaan majas hiperbola dalam bacaan sederhana', difficulty: 'sulit', mode: 'phrase' },
      { answer: 'IDE POKOK', title: 'Inti Paragraf', clue: 'Gagasan utama atau inti pembahasan yang menjadi dasar sebuah paragraf.', explanation: 'Setiap paragraf memiliki satu ide pokok yang didukung kalimat penjelas.', objective: 'Menentukan ide pokok dan ide pendukung dari teks bacaan', difficulty: 'mudah', mode: 'definition' },
      { answer: 'OPTIMIS', title: 'Sikap Semangat', clue: 'Sikap selalu yakin dan berpikir positif bahwa usaha kita akan berhasil.', explanation: 'Semangat pantang menyerah dan optimis membantu meraih cita-cita.', objective: 'Memahami kosakata penyemangat dalam teks inspiratif', difficulty: 'sedang', mode: 'definition' },
    ],
  },
  {
    grade: 3, bab: 4, babTitle: 'Senyum di Sekitarku',
    items: [
      { answer: 'ILUSTRASI', title: 'Gambar Pendukung Cerita', clue: 'Gambar atau lukisan yang membantu memperjelas isi buku atau cerita.', explanation: 'Ilustrasi membuat buku cerita lebih menarik dan mudah dipahami.', objective: 'Menilai kesesuaian ilustrasi dengan isi teks cerita', difficulty: 'mudah', mode: 'definition' },
      { answer: 'AKTIF', title: 'Kalimat Subjek Pelaku', clue: 'Kalimat yang subjeknya melakukan pekerjaan, biasanya kata kerjanya berawalan me-.', explanation: 'Contoh kalimat aktif: "Petani menanam padi di sawah."', objective: 'Mengidentifikasi kalimat aktif dalam paragraf', difficulty: 'sedang', mode: 'definition' },
      { answer: 'SIMPULAN', title: 'Ringkasan Akhir', clue: 'Pernyataan singkat berisi inti hasil pengamatan atau bacaan yang sudah dibahas.', explanation: 'Simpulan ditulis berdasarkan fakta atau gagasan penting dari teks.', objective: 'Menyusun kesimpulan sederhana dari teks dan gambar', difficulty: 'sedang', mode: 'definition' },
    ],
  },
  {
    grade: 3, bab: 5, babTitle: 'Bola-Bola Cokelat',
    items: [
      { answer: 'POSTER', title: 'Media Promosi', clue: 'Lembar pengumuman bergambar berisi tulisan singkat dan menarik untuk mempromosikan sesuatu.', explanation: 'Poster yang baik memiliki judul jelas, gambar menarik, dan informasi ringkas.', objective: 'Membuat dan menilai poster promosi sederhana', difficulty: 'mudah', mode: 'definition' },
      { answer: 'WAWANCARA', title: 'Menggali Informasi', clue: 'Kegiatan tanya jawab dengan narasumber untuk memperoleh informasi penting.', explanation: 'Sebelum wawancara, siapkan daftar pertanyaan memakai kata tanya yang sopan.', objective: 'Memahami tata cara wawancara sederhana dengan narasumber', difficulty: 'sedang', mode: 'definition' },
      { answer: 'RESEP', title: 'Teks Langkah Memasak', clue: 'Panduan tertulis berisi daftar bahan dan langkah cara membuat makanan atau minuman.', explanation: 'Resep makanan harus dibaca secara berurutan agar hasilnya enak.', objective: 'Mengidentifikasi informasi penting dari teks prosedur sederhana', difficulty: 'mudah', mode: 'classic' },
    ],
  },
  {
    grade: 3, bab: 6, babTitle: 'Tersesat',
    items: [
      { answer: 'DISKUSI', title: 'Bertukar Pendapat', clue: 'Kegiatan berbicara bersama untuk memecahkan masalah atau mencari jalan keluar.', explanation: 'Dalam diskusi, kita harus bergantian berbicara dan menghargai pendapat teman.', objective: 'Berdiskusi secara santun untuk memecahkan masalah tokoh cerita', difficulty: 'mudah', mode: 'definition' },
      { answer: 'PENGUMUMAN', title: 'Pesan untuk Umum', clue: 'Informasi resmi yang disampaikan secara lisan atau tertulis kepada banyak orang.', explanation: 'Pengumuman di sekolah berisi hal penting seperti jadwal lomba atau upacara.', objective: 'Memahami isi pokok dan unsur pengumuman sederhana', difficulty: 'mudah', mode: 'definition' },
      { answer: 'INTONASI', title: 'Cara Membaca Nyaring', clue: 'Tinggi rendahnya nada dan naik turunnya suara saat membaca atau berbicara.', explanation: 'Intonasi yang tepat membuat cerita terdengar hidup dan mudah dipahami.', objective: 'Mengatur volume dan intonasi suara saat berbicara di depan umum', difficulty: 'sedang', mode: 'definition' },
    ],
  },
  {
    grade: 3, bab: 7, babTitle: 'Aku dan Si Merah',
    items: [
      { answer: 'SURAT PRIBADI', title: 'Menulis Pengalaman', clue: 'Surat yang ditulis untuk teman atau keluarga berisi kabar dan cerita pengalaman.', explanation: 'Surat pribadi biasanya memakai bahasa santun yang akrab dan hangat.', objective: 'Menulis surat pribadi sederhana untuk menceritakan pengalaman', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'KATA TANYA', title: 'Mencari Informasi', clue: 'Kata seperti "apa", "siapa", "kapan", "di mana", "mengapa", dan "bagaimana".', explanation: 'Kata tanya membantu menggali informasi lengkap dari sebuah bacaan.', objective: 'Menggali informasi bacaan dengan kata tanya ADiKSiMBa', difficulty: 'mudah', mode: 'phrase' },
      { answer: 'KAMUS', title: 'Sumber Arti Kata', clue: 'Buku rujukan yang memuat arti berbagai kata dan disusun menurut urutan abjad.', explanation: 'KBBI adalah Kamus Besar Bahasa Indonesia sebagai rujukan baku.', objective: 'Mencari makna kata baru menggunakan kamus sederhana', difficulty: 'mudah', mode: 'classic' },
    ],
  },
  {
    grade: 3, bab: 8, babTitle: 'Sahabat dari Seberang',
    items: [
      { answer: 'SURAT ELEKTRONIK', title: 'Pesan Digital', clue: 'Pesan tertulis yang dikirim secara cepat melalui jaringan internet, disingkat surel.', explanation: 'Surel memungkinkan sahabat dari pulau berbeda bertukar cerita dengan cepat.', objective: 'Mengenal surat elektronik dan etika berkomunikasi jarak jauh', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'BUDAYA', title: 'Keragaman Nusantara', clue: 'Kebiasaan, adat istiadat, tarian, dan makanan khas yang diwariskan tiap daerah.', explanation: 'Indonesia memiliki keragaman budaya dari Sabang sampai Merauke.', objective: 'Mengenal dan menghargai keragaman budaya daerah lewat percakapan', difficulty: 'mudah', mode: 'definition' },
      { answer: 'MENYIMAK', title: 'Keterampilan Bahasa', clue: 'Mendengarkan dengan sungguh-sungguh agar dapat memahami isi percakapan atau informasi.', explanation: 'Menyimak aktif membantu kita menjawab pertanyaan dengan tepat.', objective: 'Menyimak percakapan dan menemukan informasi penting', difficulty: 'mudah', mode: 'classic' },
    ],
  },

  // ==================== KELAS 4 SD (LIHAT SEKITAR) ====================
  {
    grade: 4, bab: 1, babTitle: 'Sudah Besar',
    items: [
      { answer: 'TRANSITIF', title: 'Kalimat Membutuhkan Objek', clue: 'Jenis kalimat yang predikatnya memerlukan objek, contoh: "Dina membaca buku."', explanation: 'Kalimat transitif selalu memiliki objek (S-P-O) agar maknanya lengkap.', objective: 'Membedakan kalimat transitif dan intransitif dalam cerita', difficulty: 'sedang', mode: 'definition' },
      { answer: 'INTRANSITIF', title: 'Kalimat Tanpa Objek', clue: 'Jenis kalimat yang tidak memerlukan objek, contoh: "Adik tidur nyenyak."', explanation: 'Kalimat intransitif hanya berpola S-P atau S-P-K tanpa objek langsung.', objective: 'Menyusun kalimat intransitif dengan struktur tepat', difficulty: 'sedang', mode: 'definition' },
      { answer: 'FOBIA', title: 'Rasa Takut Berlebihan', clue: 'Ketakutan yang sangat besar dan tidak wajar terhadap suatu benda atau keadaan.', explanation: 'Contoh fobia: takut ruang sempit atau takut ketinggian.', objective: 'Menemukan makna kosakata baru dalam teks cerita', difficulty: 'sedang', mode: 'definition' },
    ],
  },
  {
    grade: 4, bab: 2, babTitle: 'Di Bawah Atap',
    items: [
      { answer: 'HOMONIM', title: 'Kata Sama Beda Arti', clue: 'Kata yang ejaan dan lafalnya sama tetapi memiliki arti berbeda (misal: "bisa" = mampu / racun ular).', explanation: 'Arti kata homonim dapat ditentukan dari konteks kalimatnya.', objective: 'Memahami kata berhomonim sesuai konteks kalimat', difficulty: 'sulit', mode: 'definition' },
      { answer: 'IMBUHAN ME', title: 'Awalan Pembentuk Kata Kerja', clue: 'Awalan pada kata kerja aktif yang dapat berubah menjadi men-, meng-, meny-, atau mem-.', explanation: 'Contoh: me- + sapu = menyapu, me- + tulis = menulis.', objective: 'Menggunakan awalan me- dan kaidah peluluhannya dengan benar', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'MAJEMUK', title: 'Kalimat Dua Klausa', clue: 'Kalimat yang tersusun dari dua kalimat tunggal atau lebih dengan kata hubung.', explanation: 'Contoh kalimat majemuk setara: "Ayah mencuci mobil, sedangkan ibu menyiram tanaman."', objective: 'Menyusun kalimat majemuk setara dengan konjungsi tepat', difficulty: 'sedang', mode: 'definition' },
    ],
  },
  {
    grade: 4, bab: 3, babTitle: 'Lihat Sekitar',
    items: [
      { answer: 'ARGUMENTASI', title: 'Paragraf Pendapat', clue: 'Paragraf yang berisi pendapat penulis disertai alasan kuat dan bukti nyata.', explanation: 'Teks argumentasi bertujuan meyakinkan pembaca terhadap suatu pendapat.', objective: 'Menulis paragraf argumentasi tentang lingkungan sekitar', difficulty: 'sedang', mode: 'definition' },
      { answer: 'IMBUHAN BER', title: 'Awalan Aktivitas', clue: 'Awalan yang menyatakan kegiatan atau memiliki sesuatu, contoh: "bersepeda" dan "berbaju".', explanation: 'Awalan ber- pada kata "ajar" berubah menjadi "belajar".', objective: 'Menggunakan awalan ber- dalam kalimat deskriptif', difficulty: 'mudah', mode: 'phrase' },
      { answer: 'ARAH MATA ANGIN', title: 'Penunjuk Arah Peta', clue: 'Panduan arah utara, timur, selatan, dan barat saat membaca denah perjalanan.', explanation: 'Arah mata angin membantu menjelaskan lokasi dengan akurat.', objective: 'Memahami teks petunjuk arah dan denah perjalanan', difficulty: 'mudah', mode: 'phrase' },
    ],
  },
  {
    grade: 4, bab: 4, babTitle: 'Meliuk dan Menerjang',
    items: [
      { answer: 'PERSONIFIKASI', title: 'Majas Benda Hidup', clue: 'Gaya bahasa yang menggambarkan benda mati seolah berperilaku seperti manusia.', explanation: 'Contoh: "Ombak berlari mengejar tepi pantai."', objective: 'Mengidentifikasi dan membuat kalimat bermajas personifikasi', difficulty: 'sedang', mode: 'definition' },
      { answer: 'ADIKSIMBA', title: 'Rumus Wawancara', clue: 'Akronim enam kata tanya: Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana.', explanation: 'ADiKSiMBa memudahkan penyusunan pertanyaan wawancara lengkap.', objective: 'Menyusun pertanyaan wawancara memakai prinsip ADiKSiMBa', difficulty: 'mudah', mode: 'classic' },
      { answer: 'NARASUMBER', title: 'Sumber Informasi', clue: 'Orang yang dimintai keterangan atau informasi penting saat wawancara.', explanation: 'Narasumber dipilih sesuai bidang keahlian yang ingin diketahui.', objective: 'Melakukan wawancara dan menuliskan laporannya', difficulty: 'mudah', mode: 'definition' },
    ],
  },
  {
    grade: 4, bab: 5, babTitle: 'Bertukar atau Membayar',
    items: [
      { answer: 'INFOGRAFIK', title: 'Informasi Visual', clue: 'Penyajian informasi dalam bentuk perpaduan teks ringkas, gambar, ikon, dan data.', explanation: 'Infografik membantu pembaca memahami pesan rumit dalam waktu singkat.', objective: 'Menemukan informasi utama dari teks dan infografik', difficulty: 'sedang', mode: 'definition' },
      { answer: 'PROSEDUR', title: 'Teks Langkah Kerja', clue: 'Teks yang menjelaskan langkah-langkah melakukan sesuatu secara berurutan.', explanation: 'Contoh teks prosedur: petunjuk menabung di bank atau membuat celengan.', objective: 'Menulis teks prosedur sederhana secara runtut', difficulty: 'mudah', mode: 'definition' },
      { answer: 'MATA UANG', title: 'Alat Pembayaran Sah', clue: 'Alat pembayaran resmi suatu negara; Indonesia menggunakan Rupiah.', explanation: 'Penulisan nilai mata uang rupiah yang baku misalnya Rp5.000,00.', objective: 'Menuliskan nilai uang dan memahami literasi keuangan dasar', difficulty: 'mudah', mode: 'phrase' },
    ],
  },
  {
    grade: 4, bab: 6, babTitle: 'Satu Titik',
    items: [
      { answer: 'METAFORA', title: 'Majas Perbandingan', clue: 'Gaya bahasa yang membandingkan langsung dua hal tanpa kata "seperti" atau "bagai".', explanation: 'Contoh metafora: "Raja siang telah terbit di ufuk timur" (maksudnya matahari).', objective: 'Mengenali majas metafora dalam cerita perjalanan', difficulty: 'sulit', mode: 'definition' },
      { answer: 'KALIMAT EFEKTIF', title: 'Kalimat Ringkas Jelas', clue: 'Kalimat yang tersusun hemat, jelas, sesuai ejaan, dan mudah dipahami pembaca.', explanation: 'Kalimat efektif menghindari pengulangan kata yang tidak perlu.', objective: 'Menulis laporan perjalanan menggunakan kalimat efektif', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'PUISI BEBAS', title: 'Karya Sastra Keindahan', clue: 'Puisi yang tidak terikat jumlah baris, suku kata, maupun rima tertentu.', explanation: 'Puisi bebas tetap mengutamakan pilihan kata indah dan bermakna.', objective: 'Mengekspresikan keindahan alam Indonesia lewat puisi', difficulty: 'sedang', mode: 'phrase' },
    ],
  },
  {
    grade: 4, bab: 7, babTitle: 'Asal-Usul',
    items: [
      { answer: 'KONJUNGSI', title: 'Kata Penghubung Antarkalimat', clue: 'Kata penghubung seperti "meskipun", "kemudian", dan "namun" agar paragraf padu.', explanation: 'Konjungsi antarkalimat menjaga alur cerita sejarah atau asal-usul tetap runtut.', objective: 'Menggunakan konjungsi antarkalimat dalam teks narasi', difficulty: 'sedang', mode: 'definition' },
      { answer: 'RIMA', title: 'Persamaan Bunyi Puisi', clue: 'Pengulangan bunyi yang sama pada akhir baris-baris puisi atau syair.', explanation: 'Rima membuat pembacaan syair dan pantun terdengar merdu.', objective: 'Mengidentifikasi rima dalam syair dan lagu daerah', difficulty: 'mudah', mode: 'definition' },
      { answer: 'LELUHUR', title: 'Nenek Moyang', clue: 'Generasi terdahulu yang menjadi asal-usul suatu suku atau keluarga.', explanation: 'Menghormati kisah leluhur mempererat rasa cinta tanah air.', objective: 'Memahami teks sejarah asal-usul masyarakat Nusantara', difficulty: 'mudah', mode: 'synonym' },
    ],
  },
  {
    grade: 4, bab: 8, babTitle: 'Sehatlah Ragaku',
    items: [
      { answer: 'FAKTA', title: 'Informasi Nyata', clue: 'Pernyataan tentang keadaan sebenarnya yang dapat dibuktikan kebenarannya.', explanation: 'Contoh fakta: "Tubuh manusia membutuhkan air putih setiap hari."', objective: 'Membedakan kalimat fakta dan opini dalam teks kesehatan', difficulty: 'mudah', mode: 'definition' },
      { answer: 'SWASUNTING', title: 'Memeriksa Tulisan Sendiri', clue: 'Kegiatan membaca ulang dan memperbaiki ejaan serta tanda baca pada karangan sendiri.', explanation: 'Swasunting membuat tulisan bebas dari salah ketik dan lebih rapi.', objective: 'Melakukan swasunting teks narasi tentang hidup sehat', difficulty: 'sulit', mode: 'definition' },
      { answer: 'DEHIDRASI', title: 'Kekurangan Cairan', clue: 'Kondisi tubuh kekurangan cairan akibat kurang minum air putih.', explanation: 'Minum air yang cukup mencegah dehidrasi dan menjaga konsentrasi belajar.', objective: 'Memahami kosakata kesehatan dari teks informasi', difficulty: 'sedang', mode: 'definition' },
    ],
  },

  // ==================== KELAS 5 SD (BERGERAK BERSAMA) ====================
  {
    grade: 5, bab: 1, babTitle: 'Aku yang Unik',
    items: [
      { answer: 'AKROSTIK', title: 'Puisi Nama', clue: 'Puisi yang huruf pertama pada setiap barisnya membentuk satu kata atau nama.', explanation: 'Puisi akrostik sangat kreatif untuk mengenalkan sifat unik diri sendiri.', objective: 'Menulis puisi akrostik untuk mendeskripsikan karakter diri', difficulty: 'sulit', mode: 'definition' },
      { answer: 'KATA SIFAT', title: 'Pendeskripsi Watak', clue: 'Kelas kata yang menerangkan karakter atau keadaan benda/orang, seperti "jujur" dan "ramah".', explanation: 'Kata sifat membantu pembaca membayangkan sifat tokoh dalam teks deskripsi.', objective: 'Mengidentifikasi dan menggunakan kata sifat dalam teks deskripsi', difficulty: 'mudah', mode: 'phrase' },
      { answer: 'IMBUHAN PE', title: 'Pembentuk Kata Sifat/Pelaku', clue: 'Awalan yang membentuk kata pelaku atau sifat seperti "penolong", "pemaaf", dan "pendiam".', explanation: 'Awalan pe- sering mengubah kata kerja atau sifat menjadi sebutan sifat seseorang.', objective: 'Memahami makna imbuhan pe- pada kata sifat', difficulty: 'sedang', mode: 'phrase' },
    ],
  },
  {
    grade: 5, bab: 2, babTitle: 'Buku Jendela Dunia',
    items: [
      { answer: 'FIKSI', title: 'Buku Cerita Imajinasi', clue: 'Jenis buku atau cerita yang berasal dari khayalan atau rekaan penulis, seperti dongeng.', explanation: 'Buku nonfiksi berisi fakta nyata, sedangkan buku fiksi berisi cerita imajinatif.', objective: 'Membedakan buku fiksi dan nonfiksi berdasarkan isi dan bagiannya', difficulty: 'mudah', mode: 'antonym' },
      { answer: 'GLOSARIUM', title: 'Daftar Kata Sulit', clue: 'Bagian belakang buku yang memuat daftar istilah penting beserta artinya.', explanation: 'Glosarium disusun berurutan sesuai abjad agar mudah dicari pembaca.', objective: 'Mengenal bagian-bagian buku (daftar isi, glosarium, indeks)', difficulty: 'sedang', mode: 'definition' },
      { answer: 'KALIMAT LANGSUNG', title: 'Ujaran Bertanda Petik', clue: 'Kalimat yang menirukan ucapan tokoh persis seperti aslinya dan diapit tanda petik.', explanation: 'Contoh: "Ayo kita membaca di perpustakaan!" ajak Raka.', objective: 'Mengubah kalimat langsung menjadi kalimat tidak langsung dan sebaliknya', difficulty: 'sedang', mode: 'phrase' },
    ],
  },
  {
    grade: 5, bab: 3, babTitle: 'Ekspresi Diri Melalui Hobi',
    items: [
      { answer: 'SURAT PRIBADI', title: 'Menulis Surat untuk Teman', clue: 'Surat yang memuat salam pembuka, isi cerita hobi, dan penutup yang akrab.', explanation: 'Surat pribadi mencerminkan perasaan dan pengalaman penulis kepada sahabat.', objective: 'Menulis surat pribadi dengan struktur yang lengkap', difficulty: 'mudah', mode: 'phrase' },
      { answer: 'IMBUHAN LAH', title: 'Partikel Perintah', clue: 'Akhiran pada kata kerja seperti "cobalah" atau "kerjakanlah" untuk kalimat perintah halus.', explanation: 'Akhiran -lah membuat kalimat perintah terdengar lebih santun.', objective: 'Menggunakan imbuhan -kan dan -lah dalam teks prosedur hobi', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'KREATIF', title: 'Sikap Berkarya', clue: 'Kemampuan menciptakan ide baru atau karya unik dari hobi yang ditekuni.', explanation: 'Kreativitas berkembang ketika kita berani mencoba hal baru.', objective: 'Memahami kosakata teks inspiratif tentang hobi dan prestasi', difficulty: 'mudah', mode: 'synonym' },
    ],
  },
  {
    grade: 5, bab: 4, babTitle: 'Belajar Berwirausaha',
    items: [
      { answer: 'WIRAUSAHA', title: 'Membangun Usaha Mandiri', clue: 'Orang yang berani menjalankan kegiatan usaha secara mandiri dan kreatif.', explanation: 'Belajar berwirausaha melatih kemandirian, kejujuran, dan kerja keras.', objective: 'Memahami kosakata kewirausahaan dari teks wawancara', difficulty: 'mudah', mode: 'definition' },
      { answer: 'IDIOM', title: 'Ungkapan Bermakna Kiasan', clue: 'Gabungan kata yang memiliki arti baru berbeda dari arti kata aslinya (contoh: banting tulang).', explanation: 'Memahami idiom memperkaya kemampuan berbahasa dalam cerita usaha.', objective: 'Menafsirkan makna idiom dalam teks bacaan', difficulty: 'sedang', mode: 'definition' },
      { answer: 'OMZET', title: 'Istilah Pendapatan', clue: 'Total jumlah uang hasil penjualan barang atau jasa sebelum dikurangi modal.', explanation: 'Keuntungan bersih diperoleh dari omzet dikurangi seluruh biaya modal.', objective: 'Mengidentifikasi istilah ekonomi sederhana dalam wawancara', difficulty: 'sulit', mode: 'definition' },
    ],
  },
  {
    grade: 5, bab: 5, babTitle: 'Menjadi Warga Dunia',
    items: [
      { answer: 'AKRONIM', title: 'Gabungan Suku Kata', clue: 'Singkatan berupa gabungan huruf atau suku kata yang dibaca seperti kata biasa (contoh: pemilu).', explanation: 'Contoh akronim lain: posyandu (pos pelayanan terpadu) dan daring (dalam jaringan).', objective: 'Membedakan singkatan dan akronim dengan tepat', difficulty: 'sedang', mode: 'definition' },
      { answer: 'EKSPLANASI', title: 'Teks Penjelasan Proses', clue: 'Teks yang menjelaskan proses terjadinya suatu fenomena alam atau sosial.', explanation: 'Teks eksplanasi tersusun atas pernyataan umum, deretan penjelas, dan interpretasi.', objective: 'Memahami struktur dan isi teks eksplanasi sederhana', difficulty: 'sulit', mode: 'definition' },
      { answer: 'IKLAN', title: 'Pesan Promosi Media', clue: 'Pesan visual atau audio untuk membujuk masyarakat menggunakan produk atau jasa.', explanation: 'Iklan yang baik bersifat jujur, singkat, menarik, dan tidak menyesatkan.', objective: 'Menganalisis informasi fakta dan opini dalam iklan', difficulty: 'mudah', mode: 'definition' },
    ],
  },
  {
    grade: 5, bab: 6, babTitle: 'Cinta Indonesia',
    items: [
      { answer: 'MEMINDAI', title: 'Teknik Membaca Cepat', clue: 'Teknik membaca cepat untuk menemukan informasi tertentu seperti tanggal atau nama tempat.', explanation: 'Membaca memindai (scanning) menghemat waktu saat mencari informasi di brosur atau pengumuman.', objective: 'Menerapkan teknik membaca memindai untuk menemukan informasi', difficulty: 'sedang', mode: 'definition' },
      { answer: 'PERINTAH', title: 'Jenis Kalimat Instruksi', clue: 'Kalimat yang berisi suruhan, ajakan, atau larangan dan diakhiri tanda seru.', explanation: 'Contoh kalimat perintah: "Jagalah kebersihan taman wisata ini!"', objective: 'Menulis kalimat perintah, ajakan, dan larangan yang santun', difficulty: 'mudah', mode: 'definition' },
      { answer: 'MUSEUM', title: 'Wisata Sejarah', clue: 'Gedung tempat menyimpan dan merawat benda bersejarah serta warisan budaya.', explanation: 'Berkunjung ke museum menumbuhkan rasa cinta dan bangga terhadap Indonesia.', objective: 'Memahami aturan penulisan huruf kapital dan angka pada teks sejarah', difficulty: 'mudah', mode: 'classic' },
    ],
  },
  {
    grade: 5, bab: 7, babTitle: 'Sayangi Bumi',
    items: [
      { answer: 'SEBAB AKIBAT', title: 'Hubungan Peristiwa', clue: 'Hubungan kalimat yang menunjukkan alasan terjadinya peristiwa dan dampak yang muncul.', explanation: 'Contoh: "Hutan gundul mengakibatkan banjir saat musim hujan."', objective: 'Mengidentifikasi hubungan sebab akibat dalam teks lingkungan', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'RINGKASAN', title: 'Inti Teks Panjang', clue: 'Penyajian singkat dari sebuah teks panjang dengan tetap mempertahankan urutan gagasan utamanya.', explanation: 'Meringkas melatih siswa memahami bagian paling penting dari bacaan.', objective: 'Membuat ringkasan teks informasi tentang pelestarian bumi', difficulty: 'mudah', mode: 'definition' },
      { answer: 'IMBUHAN PE AN', title: 'Makna Proses/Tempat', clue: 'Gabungan awalan dan akhiran yang membentuk kata benda seperti "penghijauan" dan "pendauran".', explanation: 'Imbuhan pe-an menyatakan proses, cara, atau tempat terjadinya perbuatan.', objective: 'Memahami makna imbuhan pe-an dalam teks lingkungan', difficulty: 'sulit', mode: 'phrase' },
    ],
  },
  {
    grade: 5, bab: 8, babTitle: 'Bergerak Bersama',
    items: [
      { answer: 'PERUNDUNGAN', title: 'Isu Sosial Sekolah', clue: 'Tindakan menyakiti, mengejek, atau mengintimidasi teman secara sengaja dan berulang.', explanation: 'Perundungan (bullying) harus dicegah bersama agar sekolah tetap aman dan ramah.', objective: 'Memahami bahaya perundungan dan menyusun kalimat saran pencegahan', difficulty: 'sedang', mode: 'definition' },
      { answer: 'PIDATO', title: 'Berbicara Persuasif', clue: 'Kegiatan mengungkapkan gagasan dan ajakan baik di depan banyak orang secara runtut.', explanation: 'Pidato terdiri atas salam pembuka, isi pesan, ajakan, dan salam penutup.', objective: 'Menulis dan menyampaikan teks pidato persuasif singkat', difficulty: 'mudah', mode: 'definition' },
      { answer: 'TANGGAPAN', title: 'Menyampaikan Pendapat', clue: 'Respon, komentar, atau saran yang disampaikan dengan sopan terhadap suatu peristiwa.', explanation: 'Tanggapan yang baik disertai alasan yang jelas dan bahasa yang santun.', objective: 'Menyampaikan kalimat tanggapan dan saran dengan santun', difficulty: 'mudah', mode: 'definition' },
    ],
  },

  // ==================== KELAS 6 SD (ANAK-ANAK YANG MENGUBAH DUNIA) ====================
  {
    grade: 6, bab: 1, babTitle: 'Bangga Menjadi Anak Indonesia',
    items: [
      { answer: 'FORMULIR', title: 'Dokumen Isian Resmi', clue: 'Lembar isian berisi data diri seperti nama, alamat, dan tanggal lahir untuk mendaftar.', explanation: 'Formulir harus diisi lengkap, jujur, dan rapi sesuai petunjuk.', objective: 'Memahami fungsi dan cara mengisi formulir resmi dengan benar', difficulty: 'mudah', mode: 'definition' },
      { answer: 'SURAT RESMI', title: 'Komunikasi Kelembagaan', clue: 'Surat dari sekolah atau instansi yang memiliki kop surat, nomor surat, dan bahasa baku.', explanation: 'Berbeda dengan surat pribadi, surat resmi wajib memakai kata baku.', objective: 'Membedakan unsur surat resmi dan surat pribadi', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'UNSUR INTRINSIK', title: 'Pembangun Cerita', clue: 'Bagian penting dari dalam cerita meliputi tokoh, latar, alur, tema, dan amanat.', explanation: 'Memahami unsur intrinsik membantu menafsirkan pesan cerita dengan tepat.', objective: 'Menganalisis unsur intrinsik dan amanat cerita pendek', difficulty: 'sedang', mode: 'phrase' },
    ],
  },
  {
    grade: 6, bab: 2, babTitle: 'Musisi Indonesia di Pentas Dunia',
    items: [
      { answer: 'PETA PIKIRAN', title: 'Merangkum Informasi', clue: 'Diagram bercabang yang dipakai untuk memetakan ide pokok dan detail informasi secara visual.', explanation: 'Peta pikiran memudahkan mengingat poin-poin artikel tentang tokoh musik.', objective: 'Merangkum isi artikel memakai peta pikiran (mind map)', difficulty: 'mudah', mode: 'phrase' },
      { answer: 'DIPLOMASI BUDAYA', title: 'Peran Seni Dunia', clue: 'Cara memperkenalkan Indonesia ke dunia luar melalui seni, musik, dan budaya.', explanation: 'Musisi tradisional dan modern Indonesia menjadi duta budaya di pentas dunia.', objective: 'Menjelaskan isi teks eksposisi tentang prestasi seni Indonesia', difficulty: 'sulit', mode: 'phrase' },
      { answer: 'TRANSKRIP', title: 'Catatan Hasil Wawancara', clue: 'Tulisan lengkap yang menyalin kembali seluruh isi rekaman tanya jawab wawancara.', explanation: 'Transkrip memudahkan penulisan laporan artikel dari hasil wawancara.', objective: 'Menulis laporan hasil wawancara secara akurat', difficulty: 'sulit', mode: 'definition' },
    ],
  },
  {
    grade: 6, bab: 3, babTitle: 'Taman Nasional dan Situs Warisan Dunia',
    items: [
      { answer: 'CATATAN PERJALANAN', title: 'Laporan Kunjungan', clue: 'Tulisan berisi pengalaman nyata mengunjungi suatu tempat wisata alam atau sejarah.', explanation: 'Catatan perjalanan mencantumkan waktu, lokasi, pengamatan, dan kesan penulis.', objective: 'Menulis laporan catatan perjalanan secara runtut dan objektif', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'LEGENDA', title: 'Cerita Rakyat Daerah', clue: 'Cerita rakyat yang dipercaya masyarakat menceritakan asal-usul terjadinya suatu tempat.', explanation: 'Contoh legenda Nusantara: asal-usul Danau Toba dan Tangkuban Perahu.', objective: 'Membandingkan fakta ilmiah dan cerita legenda dalam bacaan', difficulty: 'mudah', mode: 'definition' },
      { answer: 'SINONIM', title: 'Persamaan Makna', clue: 'Hubungan dua kata berbeda yang memiliki arti sama atau mirip, contoh: "indah" dan "elok".', explanation: 'Penggunaan sinonim menghindari pengulangan kata yang membosankan dalam paragraf.', objective: 'Menganalisis sinonim dan antonim dalam teks laporan', difficulty: 'mudah', mode: 'definition' },
    ],
  },
  {
    grade: 6, bab: 4, babTitle: 'Jeda untuk Iklim',
    items: [
      { answer: 'KRISIS IKLIM', title: 'Isu Lingkungan Global', clue: 'Perubahan suhu dan cuaca bumi dalam jangka panjang akibat polusi dan pemanasan global.', explanation: 'Tindakan hemat energi dan menanam pohon membantu meredam krisis iklim.', objective: 'Memahami kosakata ilmiah terkait perubahan iklim dalam teks eksplanasi', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'EMISI KARBON', title: 'Penyebab Pemanasan', clue: 'Pelepasan gas karbon dioksida ke udara dari asap kendaraan bermotor dan pabrik.', explanation: 'Mengurangi emisi karbon dapat dilakukan dengan berjalan kaki atau bersepeda.', objective: 'Menafsirkan infografik dan teks sebab akibat perubahan iklim', difficulty: 'sulit', mode: 'phrase' },
      { answer: 'PERSUASIF', title: 'Kalimat Ajakan Kuat', clue: 'Teks atau poster yang bertujuan mengajak dan meyakinkan pembaca untuk bertindak nyata.', explanation: 'Contoh poster persuasif: "Ayo hemat listrik demi bumi masa depan!"', objective: 'Menulis poster persuasif bertema kepedulian iklim', difficulty: 'sedang', mode: 'definition' },
    ],
  },
  {
    grade: 6, bab: 5, babTitle: 'Anak-Anak yang Mengubah Dunia',
    items: [
      { answer: 'BIOGRAFI', title: 'Kisah Hidup Tokoh', clue: 'Teks yang menceritakan perjalanan hidup, perjuangan, dan prestasi seseorang yang ditulis orang lain.', explanation: 'Membaca biografi tokoh inspiratif menumbuhkan semangat berkarya bagi anak.', objective: 'Mengidentifikasi gagasan utama dari teks biografi tokoh dunia', difficulty: 'mudah', mode: 'definition' },
      { answer: 'KUTIPAN', title: 'Ucapan Penting Tokoh', clue: 'Kalimat atau pernyataan penting dari tokoh yang diambil langsung untuk memperkuat tulisan.', explanation: 'Kutipan langsung diapit tanda petik dan menyebutkan nama sumbernya.', objective: 'Menggunakan kutipan tokoh dalam teks pidato inspiratif', difficulty: 'sedang', mode: 'definition' },
      { answer: 'INSPIRATIF', title: 'Menumbuhkan Semangat', clue: 'Sifat kisah atau tokoh yang mampu menggerakkan orang lain berbuat baik dan maju.', explanation: 'Banyak anak muda melakukan perubahan besar untuk lingkungan dan pendidikan.', objective: 'Mengevaluasi nilai keteladanan dalam teks biografi', difficulty: 'mudah', mode: 'synonym' },
    ],
  },
  {
    grade: 6, bab: 6, babTitle: 'Liburan Perpisahan Kelas',
    items: [
      { answer: 'ANGGARAN', title: 'Perencanaan Dana', clue: 'Perkiraan rencana penerimaan dan pengeluaran biaya untuk kegiatan liburan kelas.', explanation: 'Menyusun anggaran melatih ketelitian dan musyawarah yang transparan.', objective: 'Membaca tabel dan menyusun rencana anggaran sederhana', difficulty: 'sedang', mode: 'definition' },
      { answer: 'DEBAT', title: 'Adu Argumen Santun', clue: 'Pembahasan dua pendapat berbeda yang saling didukung alasan kuat dan logis.', explanation: 'Debat yang sehat tetap menjunjung etika, menghormati lawan bicara, dan berbasis data.', objective: 'Menyampaikan argumen pro dan kontra secara santun dalam diskusi', difficulty: 'sedang', mode: 'definition' },
      { answer: 'KUITANSI', title: 'Bukti Pembayaran', clue: 'Tanda bukti resmi (ejaan baku KBBI) bahwa seseorang telah menyerahkan atau menerima sejumlah uang.', explanation: 'Bentuk baku menurut KBBI adalah kuitansi (bukan kwitansi).', objective: 'Memahami jenis dokumen transaksi dan kuitansi pembayaran baku', difficulty: 'sulit', mode: 'definition' },
    ],
  },
  {
    grade: 6, bab: 7, babTitle: 'Aku Bisa Berempati',
    items: [
      { answer: 'EMPATI', title: 'Merasakan Perasaan Orang', clue: 'Kemampuan memahami dan ikut merasakan kesedihan atau kebahagiaan orang lain.', explanation: 'Sikap empati mendorong kita menolong teman tanpa membeda-bedakan.', objective: 'Menafsirkan perasaan tokoh dan menumbuhkan sikap empati lewat bacaan', difficulty: 'mudah', mode: 'definition' },
      { answer: 'PERIBAHASA', title: 'Untaian Kata Nasihat', clue: 'Kelompok kata tetap yang mengandung perumpamaan dan nasihat kehidupan.', explanation: 'Contoh: "Air beriak tanda tak dalam" atau "Berat sama dipikul, ringan sama dijinjing."', objective: 'Memaknai peribahasa dan mengaitkannya dengan kehidupan sehari-hari', difficulty: 'sedang', mode: 'definition' },
      { answer: 'RESENSI BUKU', title: 'Ulasan Karya Bacaan', clue: 'Tulisan ulasan yang menilai kelebihan, kekurangan, dan isi sebuah buku.', explanation: 'Resensi membantu pembaca lain memilih buku yang menarik dan bermanfaat.', objective: 'Menulis resensi buku cerita bertema empati dan persahabatan', difficulty: 'sulit', mode: 'phrase' },
    ],
  },
  {
    grade: 6, bab: 8, babTitle: 'Aman di Dunia Maya',
    items: [
      { answer: 'PRIVASI', title: 'Perlindungan Data Diri', clue: 'Hak untuk menjaga kerahasiaan data pribadi seperti alamat rumah dan kata sandi.', explanation: 'Jangan membagikan informasi privasi kepada orang asing di internet.', objective: 'Memahami pentingnya menjaga keamanan dan privasi data di dunia maya', difficulty: 'mudah', mode: 'definition' },
      { answer: 'LITERASI DIGITAL', title: 'Cakap Menggunakan Internet', clue: 'Kemampuan memahami, menilai kebenaran, dan menggunakan media digital secara bijak.', explanation: 'Literasi digital melindungi pelajar dari berita palsu (hoaks) dan bahaya daring.', objective: 'Menerapkan prinsip literasi digital dan menyaring informasi daring', difficulty: 'sedang', mode: 'phrase' },
      { answer: 'DAFTAR PUSTAKA', title: 'Sumber Rujukan Karya', clue: 'Daftar buku, artikel, atau situs web yang digunakan sebagai rujukan saat menulis laporan.', explanation: 'Mencantumkan daftar pustaka menghargai karya penulis lain dan mencegah plagiarisme.', objective: 'Menyusun daftar pustaka sederhana dari buku dan sumber daring', difficulty: 'sedang', mode: 'phrase' },
    ],
  },
];

function resolvePoints(grade: number, difficulty: DifficultyLevel): number {
  const base = grade <= 2 ? 70 : grade <= 4 ? 90 : 110;
  if (difficulty === 'sedang') return base + 20;
  if (difficulty === 'sulit') return base + 40;
  return base;
}

function resolveTimeLimit(answer: string, difficulty: DifficultyLevel): number {
  if (answer.length >= 13 || difficulty === 'sulit') return 65;
  if (answer.length >= 9 || difficulty === 'sedang') return 55;
  return 45;
}

export const BINDO_MERDEKA_TOPICS = CHAPTER_BLUEPRINTS.map((ch) => ({
  id: `top-bi-k${ch.grade}-b${ch.bab}`,
  subjectId: 'sub-bindo',
  gradeLevel: ch.grade,
  name: `BAB ${ch.bab}: ${ch.babTitle}`,
}));

export const BINDO_MERDEKA_QUESTIONS: BindoMerdekaQuestion[] = CHAPTER_BLUEPRINTS.flatMap((ch) =>
  ch.items.map((item, idx) => ({
    id: `q-bi-k${ch.grade}-b${ch.bab}-${idx + 1}`,
    bankId: `bank-bi-k${ch.grade}`,
    title: `K${ch.grade} BAB ${ch.bab} · ${item.title}`,
    hiddenAnswer: item.answer,
    category: `BAB ${ch.bab}: ${ch.babTitle}`,
    subjectId: 'sub-bindo',
    gradeLevel: ch.grade,
    difficulty: item.difficulty,
    clue: item.clue,
    explanation: item.explanation,
    learningObjective: item.objective,
    points: resolvePoints(ch.grade, item.difficulty),
    timeLimitSeconds: resolveTimeLimit(item.answer, item.difficulty),
    allowedAttempts: 4,
    gameMode: item.mode,
  })),
);
