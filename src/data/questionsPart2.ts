import { QuestionBlock } from './questionsPart1';

export const QUESTIONS_PART_2: QuestionBlock[] = [
  {
    introParagraphs: [
      'Festival kuliner nusantara banyak dikunjungi wisatawan karena cita rasanya autentik dan porsinya sepadan dengan harga. Salah satu festival kuliner yang banyak dikunjungi adalah festival kuliner Minang yang menyajikan beragam olahan rempah dan teknik memasak tradisional yang khas.',
    ],
    question: {
      id: 11,
      category: 'Penalaran Deduktif',
      subSkill: 'Pewarisan Sifat Kategori',
      prompt: 'Berdasarkan informasi tersebut, manakah pernyataan berikut yang PASTI BENAR?',
      options: [
        {
          key: 'A',
          text: 'Semua festival kuliner nusantara menyajikan beragam olahan rempah.',
        },
        {
          key: 'B',
          text: 'Hanya festival kuliner Minang yang memiliki teknik memasak tradisional yang khas.',
        },
        {
          key: 'C',
          text: 'Festival kuliner selain festival kuliner Minang memiliki harga makanan yang selalu murah.',
        },
        {
          key: 'D',
          text: 'Setiap makanan bercita rasa autentik pasti memakai teknik memasak tradisional Minang.',
        },
        {
          key: 'E',
          text: 'Wisatawan mengunjungi festival kuliner Minang karena cita rasanya autentik dan porsinya sepadan dengan harga.',
        },
      ],
      correctOption: 'E',
      irt: { a: 1.15, b: -0.5, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menarik simpulan yang sah mengenai anggota khusus (festival kuliner Minang) berdasarkan sifat umum himpunan induknya (festival kuliner nusantara).',
          informasiStimulus:
            '1) Festival kuliner nusantara banyak dikunjungi wisatawan karena cita rasa autentik & porsi sepadan harga. 2) Festival kuliner Minang adalah salah satu festival kuliner nusantara yang banyak dikunjungi.',
          konsepPenalaran:
            'Silogisme kategoris / pewarisan atribut dari kelas umum ke subkelas anggotanya.',
          langkahPenyelesaian: [
            'Periksa keanggotaan: festival kuliner Minang termasuk dalam festival kuliner nusantara.',
            'Atribut umum alasan kunjungan wisatawan (cita rasa autentik dan porsi sepadan harga) berlaku pada anggota himpunan yang banyak dikunjungi tersebut.',
            'Singkirkan seluruh opsi yang mengeneralisasi atribut khusus Minang ke semua festival lain atau memakai kata eksklusif "hanya", "selalu", "pasti".',
          ],
          analisisOpsi: {
            A: 'Salah karena sifat "beragam olahan rempah" adalah informasi spesifik tentang festival Minang, bukan semua festival.',
            B: 'Salah karena kata "hanya" tidak pernah dinyatakan di teks.',
            C: 'Salah karena "sepadan dengan harga" berbeda dari "selalu murah".',
            D: 'Salah karena membalik syarat dan melebih-lebihkan dengan kata "pasti".',
            E: 'Benar karena mewariskan alasan umum kunjungan wisatawan kepada salah satu anggotanya.',
          },
          alasanBenar:
            'Opsi E satu-satunya yang secara logis konsisten tanpa menambahkan klaim eksklusif atau generalisasi berlebih.',
          kesimpulan:
            'Pernyataan yang pasti benar adalah opsi E.',
        },
        kilat: {
          strategiCepat:
            'Sapu bersih kata-kata ekstrem di A–D: "Semua", "Hanya", "selalu", "pasti".',
          kenaliPola:
            'Ciri khusus anak (Minang: rempah khas) tidak boleh dipaksa jadi milik semua; alasan induk (nusantara: autentik & sepadan) boleh turun ke anak.',
          eliminasiOpsi: [
            'Coret A (Semua), B (Hanya), C (selalu), D (pasti).',
          ],
          trikMisterJonas:
            'Hukum warisan SNBT: sifat Bapak turun ke Anak, sifat unik Anak jangan dipaksa jadi sifat seluruh keluarga!',
          kesimpulanKilat: 'Jawab cepat: E.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Harga cabai merah rawit melonjak tajam karena pasokan dari sentra petani Kecamatan Wira anjlok. Biasanya, pada musim penghujan yang stabil, hasil panen cabai rawit dari Kecamatan Wira melimpah.',
    ],
    question: {
      id: 12,
      category: 'Penalaran Deduktif',
      subSkill: 'Modus Tollens',
      prompt: 'Berdasarkan pernyataan di atas, manakah simpulan yang BENAR?',
      options: [
        {
          key: 'A',
          text: 'Harga cabai merah rawit selalu gratis saat hasil panen melimpah.',
        },
        {
          key: 'B',
          text: 'Kecamatan Wira sebentar lagi akan memasuki musim penghujan yang stabil.',
        },
        {
          key: 'C',
          text: 'Saat ini merupakan puncak panen raya cabai rawit di Kecamatan Wira.',
        },
        {
          key: 'D',
          text: 'Harga cabai merah rawit turun drastis ketika bukan musim penghujan.',
        },
        {
          key: 'E',
          text: 'Saat ini bukan musim penghujan yang stabil.',
        },
      ],
      correctOption: 'E',
      irt: { a: 1.2, b: -0.65, difficultyLabel: 'Dasar' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menerapkan kaidah penarikan kesimpulan Modus Tollens pada hubungan musim dan kondisi panen.',
          informasiStimulus:
            'Premis 1: Jika musim penghujan stabil (P), maka hasil panen cabai rawit Kecamatan Wira melimpah (Q). Premis 2: Saat ini pasokan/hasil panen anjlok (~Q).',
          konsepPenalaran:
            'Modus Tollens: (P → Q) ∧ ~Q ⟹ ~P.',
          langkahPenyelesaian: [
            'Rumuskan implikasi dari kalimat kedua: Musim penghujan stabil → panen melimpah.',
            'Rumuskan fakta dari kalimat pertama: pasokan anjlok (artinya tidak sedang panen melimpah).',
            'Simpulkan negasi dari anteseden (~P): saat ini bukan musim penghujan yang stabil.',
          ],
          analisisOpsi: {
            A: 'Salah dan berlebihan ("selalu gratis").',
            B: 'Salah karena tidak ada informasi prediksi waktu mendatang.',
            C: 'Salah karena bertentangan langsung dengan fakta pasokan anjlok.',
            D: 'Salah karena justru menyalahi hubungan pasokan dan harga.',
            E: 'Benar sesuai kaidah Modus Tollens.',
          },
          alasanBenar:
            'Karena akibat "panen melimpah" tidak terjadi, syarat "musim penghujan yang stabil" secara logis sedang tidak terjadi.',
          kesimpulan:
            'Simpulan yang benar adalah opsi E.',
        },
        kilat: {
          strategiCepat:
            'Ingat rumus cepat Modus Tollens: "Kalau hujan stabil → panen melimpah. Fakta: panen anjlok. Kesimpulan: bukan musim hujan stabil!"',
          kenaliPola:
            'Kata "melonjak karena anjlok" langsung membatalkan klaim "biasanya melimpah".',
          eliminasiOpsi: [
            'Buang A, C, D karena tak masuk akal.',
            'Buang B karena menebak masa depan.',
          ],
          trikMisterJonas:
            'Pola P→Q ketemu tidak Q = pasti tidak P. Satu detik beres!',
          kesimpulanKilat: 'Jawab cepat: E.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Kampung Loka yang berada di pesisir utara terkenal dengan tradisi budidaya rumput laut alami yang diwariskan lintas generasi. Perairan di sekitar kampung menghasilkan rumput laut berserat halus karena sirkulasi arus laut yang ideal. Setiap musim panen raya, warga menggelar bazar olahan rumput laut untuk merayakan hasil laut yang melimpah. Berdasarkan arsip desa, Kampung Loka melaksanakan bazar tersebut setidaknya dua kali setiap tahun.',
    ],
    question: {
      id: 13,
      category: 'Penalaran Induktif',
      subSkill: 'Inferensi Paling Mungkin Benar',
      prompt: 'Berdasarkan paragraf tersebut, manakah pernyataan yang PALING MUNGKIN BENAR mengenai Kampung Loka?',
      options: [
        {
          key: 'A',
          text: 'Seluruh penduduk Kampung Loka hanya bekerja sebagai pembudidaya rumput laut.',
        },
        {
          key: 'B',
          text: 'Kampung Loka mengekspor rumput laut dengan mutu tertinggi di seluruh Asia Tenggara.',
        },
        {
          key: 'C',
          text: 'Warga Kampung Loka akan menggelar bazar olahan rumput laut pada tahun mendatang.',
        },
        {
          key: 'D',
          text: 'Sebelum mengenal budidaya rumput laut, Kampung Loka tidak memiliki mata pencaharian sama sekali.',
        },
        {
          key: 'E',
          text: 'Jumlah produksi rumput laut Kampung Loka selalu naik dua kali lipat setiap tahun.',
        },
      ],
      correctOption: 'C',
      irt: { a: 1.15, b: -0.3, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Memilih proyeksi atau inferensi induktif yang paling didukung pola kebiasaan historis di dalam paragraf.',
          informasiStimulus:
            'Arsip desa mencatat Kampung Loka rutin menggelar bazar olahan rumput laut setiap musim panen raya, setidaknya dua kali setiap tahun.',
          konsepPenalaran:
            'Induksi pola konsisten: kebiasaan rutin yang berulang setiap tahun mendukung prediksi paling rasional bahwa kegiatan serupa akan kembali berlangsung tahun berikutnya.',
          langkahPenyelesaian: [
            'Perhatikan kata kunci frekuensi: "Setiap musim panen raya" dan "setidaknya dua kali setiap tahun".',
            'Evaluasi apakah opsi mengandung klaim di luar teks atau klaim ekstrem ("hanya", "seluruh", "selalu naik dua kali lipat").',
            'Pilih opsi yang paling rendah risiko over-generalisasi dan langsung ditopang catatan arsip desa.',
          ],
          analisisOpsi: {
            A: 'Salah karena kata "seluruh" dan "hanya" tidak didukung bacaan.',
            B: 'Salah karena perbandingan "tertinggi di seluruh Asia Tenggara" tidak pernah disebut.',
            C: 'Benar karena didasari tradisi rutin yang tercatat berlangsung minimal dua kali tiap tahun.',
            D: 'Salah karena menyimpulkan ketiadaan pekerjaan sebelum tradisi itu ada tanpa dasar.',
            E: 'Salah karena arsip hanya menyebut frekuensi bazar, bukan lipatan volume produksi.',
          },
          alasanBenar:
            'Opsi C merupakan proyeksi induktif paling wajar dan paling minim asumsi tambahan.',
          kesimpulan:
            'Pernyataan yang paling mungkin benar adalah opsi C.',
        },
        kilat: {
          strategiCepat:
            'Di soal "PALING MUNGKIN BENAR", pilih prediksi yang paling membumi dan bersandar pada kata "setiap tahun".',
          kenaliPola:
            'Tradisi rutin → kemungkinan besar berulang lagi tahun depan.',
          eliminasiOpsi: [
            'Coret A ("hanya"), B ("tertinggi Asia Tenggara"), D ("tidak punya sama sekali"), E ("selalu naik dua kali lipat").',
          ],
          trikMisterJonas:
            'Semakin heboh sebuah opsi, semakin besar peluang dia jebakan. Yang tenang dan berbasis arsip (C) selalu menang!',
          kesimpulanKilat: 'Jawab cepat: C.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Kabupaten Lestari meraih predikat kabupaten hijau berkat sinergi inovasi daerah dan kesadaran lingkungan warga. Kesadaran warga terlihat dari kebiasaan memilah sampah rumah tangga serta keterlibatan aktif menjaga ruang terbuka hijau. Sementara itu, inovasi daerah yang berpihak pada keberlanjutan tampak dari penyediaan jaringan jalur sepeda yang aman serta peningkatan layanan pengolahan limbah terpadu.',
    ],
    question: {
      id: 14,
      category: 'Penalaran Deduktif',
      subSkill: 'Pengenalan Indikator Konsep (Modus Ponens)',
      prompt: 'Jika Kabupaten Lestari mengalami peningkatan layanan pengolahan limbah terpadu, manakah simpulan di bawah ini yang PALING MUNGKIN BENAR?',
      options: [
        {
          key: 'A',
          text: 'Kabupaten Lestari pasti kembali memenangkan penghargaan internasional.',
        },
        {
          key: 'B',
          text: 'Warga Kabupaten Lestari selalu bersepeda ke tempat kerja setiap hari.',
        },
        {
          key: 'C',
          text: 'Masyarakat terlibat langsung merancang seluruh regulasi anggaran daerah.',
        },
        {
          key: 'D',
          text: 'Ruang terbuka hijau di Kabupaten Lestari sudah tidak memerlukan perawatan warga.',
        },
        {
          key: 'E',
          text: 'Kabupaten Lestari telah memperoleh dukungan dari inovasi daerah.',
        },
      ],
      correctOption: 'E',
      irt: { a: 1.3, b: 0.1, difficultyLabel: 'Lanjut' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menarik simpulan dari keberadaan salah satu indikator spesifik yang disebutkan sebagai bukti suatu kondisi utama.',
          informasiStimulus:
            'Kalimat terakhir mendefinisikan bahwa "inovasi daerah yang berpihak pada keberlanjutan tampak dari penyediaan jaringan jalur sepeda yang aman serta peningkatan layanan pengolahan limbah terpadu."',
          konsepPenalaran:
            'Identifikasi bukti langsung: ketika sebuah indikator terukur dari konsep X terpenuhi, maka keberadaan X adalah simpulan yang paling langsung didukung.',
          langkahPenyelesaian: [
            'Lacak lokasi frasa "peningkatan layanan pengolahan limbah terpadu" di dalam paragraf.',
            'Frasa tersebut berada di bawah payung konsep "inovasi daerah yang berpihak pada keberlanjutan".',
            'Pastikan tidak memilih klaim tentang "kesadaran warga" ataupun "penghargaan internasional" karena bukti yang diberikan khusus mengenai inovasi daerah.',
          ],
          analisisOpsi: {
            A: 'Salah karena penghargaan butuh sinergi dua faktor sekaligus dan teks tidak menyebut tingkat internasional.',
            B: 'Salah karena menyimpulkan perilaku warga dari indikator pengolahan limbah.',
            C: 'Salah karena peran regulasi anggaran tidak dibahas di stimulus.',
            D: 'Salah karena bertentangan dengan semangat partisipasi menjaga ruang terbuka hijau.',
            E: 'Benar karena terhubung langsung dengan kalimat definisi indikator inovasi daerah.',
          },
          alasanBenar:
            'Peningkatan layanan pengolahan limbah terpadu secara eksplisit dinyatakan sebagai wujud nyata dari inovasi daerah.',
          kesimpulan:
            'Simpulan yang paling mungkin benar adalah opsi E.',
        },
        kilat: {
          strategiCepat:
            'Jangan lompat lintas kalimat! Cari dulu induk kalimat tempat frasa soal itu tinggal.',
          kenaliPola:
            '"Peningkatan layanan pengolahan limbah terpadu" tinggal satu kalimat dengan "inovasi daerah".',
          eliminasiOpsi: [
            'Buang A, B, C, D karena semuanya lari ke topik lain atau berlebihan.',
          ],
          trikMisterJonas:
            'Ingat prinsip tetangga terdekat: fakta di kalimat 3 paling sah menyimpulkan kepala kalimat 3 juga!',
          kesimpulanKilat: 'Jawab cepat: E.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Kemasan multilayer sachet merupakan lembaran komposit berbahan plastik dan aluminium foil yang fleksibel serta ringan sehingga lazim dipakai untuk mengemas produk harian dalam takaran kecil. Produsen memilih multilayer sachet karena biaya distribusinya rendah dan mampu menjaga mutu isi lebih tahan lama. Namun, penggunaan kemasan ini menimbulkan persoalan lingkungan yang serius karena tumpukan sampahnya sangat sulit dipisahkan dan didaur ulang sehingga mencemari tanah serta perairan.',
    ],
    question: {
      id: 15,
      category: 'Penalaran Deduktif',
      subSkill: 'Kontradiksi Fakta Eksplisit',
      prompt: 'Berdasarkan informasi tersebut, manakah pernyataan berikut yang PASTI SALAH?',
      options: [
        {
          key: 'A',
          text: 'Kemasan multilayer sachet berisiko menimbulkan persoalan bagi kelestarian tanah dan perairan.',
        },
        {
          key: 'B',
          text: 'Kemasan multilayer sachet disukai produsen karena ekonomis dalam biaya distribusi.',
        },
        {
          key: 'C',
          text: 'Membeli produk harian berkemasan multilayer sachet tidak memberikan dampak terhadap pencemaran lingkungan.',
        },
        {
          key: 'D',
          text: 'Kemasan multilayer sachet tersusun dari komposit plastik dan aluminium foil.',
        },
        {
          key: 'E',
          text: 'Sampah multilayer sachet sulit dipisahkan sehingga menghambat proses daur ulang.',
        },
      ],
      correctOption: 'C',
      irt: { a: 1.0, b: -1.25, difficultyLabel: 'Dasar' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Mengidentifikasi satu pernyataan yang menafikan fakta dampak lingkungan dari kemasan multilayer sachet.',
          informasiStimulus:
            'Teks menegaskan: "penggunaan kemasan ini menimbulkan persoalan lingkungan yang serius... sehingga mencemari tanah serta perairan."',
          konsepPenalaran:
            'Pernyataan pasti salah = negasi langsung terhadap kalimat fakta dalam stimulus.',
          langkahPenyelesaian: [
            'Cocokkan opsi A, B, D, E satu per satu dengan bacaan — seluruhnya sesuai secara eksplisit.',
            'Periksa opsi C: menyatakan tidak memberikan dampak terhadap pencemaran lingkungan, berlawanan langsung dengan kalimat terakhir.',
          ],
          analisisOpsi: {
            A: 'Benar sesuai teks (bukan jawaban).',
            B: 'Benar sesuai kalimat kedua (bukan jawaban).',
            C: 'Salah secara mutlak karena bertentangan langsung dengan fakta dampak pencemaran tanah dan perairan.',
            D: 'Benar sesuai kalimat pertama (bukan jawaban).',
            E: 'Benar sesuai kalimat ketiga (bukan jawaban).',
          },
          alasanBenar:
            'Opsi C mengingkari dampak lingkungan yang telah dinyatakan secara tegas oleh bacaan.',
          kesimpulan:
            'Pernyataan yang pasti salah adalah opsi C.',
        },
        kilat: {
          strategiCepat:
            'Di teks bernada kritik lingkungan, cari opsi yang pura-pura bilang "aman/tidak berdampak sama sekali".',
          kenaliPola:
            'A, B, D, E adalah parafrase jujur dari teks. Hanya C yang memutarbalikkan fakta.',
          eliminasiOpsi: [
            'Langsung centang mental A, B, D, E sebagai benar menurut teks.',
          ],
          trikMisterJonas:
            'Kalimat "tidak memberikan dampak terhadap pencemaran" langsung tabrakan dengan "mencemari tanah serta perairan". Ketemu!',
          kesimpulanKilat: 'Jawab cepat: C.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Kadar keasaman tanah merupakan salah satu faktor penting yang menentukan tingkat kemanisan buah stroberi. Semakin tinggi kadar keasaman tanah, semakin rendah tingkat kemanisan buah yang dihasilkan sehingga harga jualnya per kilogram semakin murah. Seorang pengepul menduga bahwa kadar keasaman tanah di kebun Bukit Pina lebih tinggi dibandingkan di kebun Bukit Soka.',
    ],
    question: {
      id: 16,
      category: 'Evaluasi Argumen',
      subSkill: 'Memperlemah Dugaan Kausal',
      prompt: 'Manakah pernyataan di bawah ini yang PALING MEMPERLEMAH dugaan pengepul tersebut?',
      options: [
        {
          key: 'A',
          text: 'Curah hujan tahunan juga dapat memengaruhi ukuran fisik buah stroberi.',
        },
        {
          key: 'B',
          text: 'Stroberi dari kebun Bukit Pina banyak dibeli oleh pengelola kafe di pusat kota.',
        },
        {
          key: 'C',
          text: 'Kebun Bukit Soka memiliki luas lahan yang lebih besar dibandingkan kebun Bukit Pina.',
        },
        {
          key: 'D',
          text: 'Harga jual stroberi per kilogram dari kebun Bukit Pina lebih tinggi dibandingkan dari kebun Bukit Soka.',
        },
        {
          key: 'E',
          text: 'Kadar keasaman tanah merupakan penentu utama rasa manis stroberi.',
        },
      ],
      correctOption: 'D',
      irt: { a: 1.4, b: 0.35, difficultyLabel: 'Lanjut' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Mencari fakta tandingan yang secara langsung meruntuhkan dugaan pengepul bahwa keasaman tanah Bukit Pina > Bukit Soka.',
          informasiStimulus:
            'Aturan kausal: Keasaman naik → Kemanisan turun → Harga/kg turun. Dugaan pengepul: Keasaman Bukit Pina > Bukit Soka.',
          konsepPenalaran:
            'Kontraposisi evaluasi bukti: jika dugaan benar, konsekuensinya harga/kg Bukit Pina seharusnya lebih murah dari Bukit Soka. Fakta bahwa harganya justru lebih tinggi menjadi bukti kuat yang memperlemah dugaan.',
          langkahPenyelesaian: [
            'Turunkan konsekuensi dari dugaan pengepul: Keasaman(Pina) > Keasaman(Soka) ⟹ Kemanisan(Pina) < Kemanisan(Soka) ⟹ Harga(Pina) < Harga(Soka).',
            'Untuk memperlemah dugaan tersebut, cari fakta yang membalikkan rantai konsekuensi itu: Harga(Pina) > Harga(Soka).',
          ],
          analisisOpsi: {
            A: 'Hanya membahas faktor lain terhadap ukuran fisik, bukan membalik hubungan keasaman-kemanisan-harga.',
            B: 'Tidak secara langsung menunjukkan tingkat kemanisan atau harga/kg.',
            C: 'Luas lahan tidak berkaitan dengan kadar keasaman tanah.',
            D: 'Benar karena secara langsung berlawanan dengan konsekuensi logis dugaan pengepul.',
            E: 'Justru menegaskan ulang premis awal, tidak melemahkan dugaan.',
          },
          alasanBenar:
            'Harga stroberi per kg Bukit Pina yang lebih tinggi bertolak belakang dengan prediksi jika keasaman tanahnya lebih tinggi.',
          kesimpulan:
            'Pernyataan yang paling memperlemah dugaan adalah opsi D.',
        },
        kilat: {
          strategiCepat:
            'Gunakan panah berlawanan: Asam ↑ → Manis ↓ → Harga ↓.',
          kenaliPola:
            'Pengepul bilang: Asam Pina lebih tinggi (berarti Harga Pina harusnya lebih MURAH). Cari opsi yang bilang Harga Pina lebih MAHAL!',
          eliminasiOpsi: [
            'Buang C (luas lahan) dan B (lokasi kafe) karena tak menyentuh rumus asam-harga.',
            'Buang E karena cuma mengulang teks.',
          ],
          trikMisterJonas:
            'Dalam soal memperlemah rantai A → B → C, cukup hadirkan fakta "kebalikan C" maka seluruh dugaan langsung goyang!',
          kesimpulanKilat: 'Jawab cepat: D.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Tahun ini, pemerintah Negara C menyiapkan skema subsidi bunga khusus guna mendorong ekspansi perusahaan kendaraan listrik skala besar. Kebijakan tersebut menuai kritik dari sejumlah analis. Para ekonom mengklaim bahwa skema subsidi serupa di masa lalu kerap menghambat pertumbuhan kelompok usaha lain yang tidak memiliki akses terhadap dukungan modal tersebut.',
    ],
    question: {
      id: 17,
      category: 'Evaluasi Argumen',
      subSkill: 'Memperkuat Klaim Ekonom',
      prompt: 'Manakah pernyataan berikut yang jika benar akan MEMPERKUAT klaim ekonom tersebut?',
      options: [
        {
          key: 'A',
          text: 'Alokasi dana subsidi bunga kendaraan listrik sudah disahkan dalam rancangan anggaran negara.',
        },
        {
          key: 'B',
          text: 'Usaha di luar sektor kendaraan listrik belum menghasilkan nilai ekspor tinggi bagi Negara C.',
        },
        {
          key: 'C',
          text: 'Program subsidi bunga sejenis sebelumnya terbukti mempersempit pangsa pasar dan akses pembiayaan bagi bengkel kendaraan konvensional.',
        },
        {
          key: 'D',
          text: 'Tahun lalu, skema bantuan modal pemerintah berhasil memperluas kapasitas produksi usaha kecil.',
        },
        {
          key: 'E',
          text: 'Subsidi bunga untuk perusahaan kendaraan listrik mempercepat pertumbuhan ekosistem transportasi bersih.',
        },
      ],
      correctOption: 'C',
      irt: { a: 1.35, b: 0.25, difficultyLabel: 'Lanjut' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menentukan bukti empiris yang secara langsung mendukung klaim bahwa subsidi selektif merugikan kelompok usaha lain tanpa akses modal serupa.',
          informasiStimulus:
            'Klaim ekonom: subsidi serupa di masa lalu kerap menghambat pertumbuhan kelompok usaha lain yang tidak mengakses dukungan modal tersebut.',
          konsepPenalaran:
            'Penguatan argumen (strengthening) membutuhkan contoh konkret atau mekanisme nyata yang selaras dengan hubungan sebab-akibat pada klaim.',
          langkahPenyelesaian: [
            'Perhatikan dua unsur inti klaim: (1) program subsidi sejenis di masa lalu, (2) dampak negatif bagi kelompok usaha lain yang tak menerima subsidi.',
            'Cocokkan kelima opsi: hanya opsi C yang menghadirkan bukti konkret untuk kedua unsur tersebut.',
          ],
          analisisOpsi: {
            A: 'Netral; hanya membahas status administratif pengesahan anggaran.',
            B: 'Tidak menunjukkan bahwa subsidi yang menyebabkan terhambatnya kelompok usaha lain.',
            C: 'Benar karena memberi bukti empiris bahwa subsidi sejenis benar-benar menghambat bengkel konvensional (kelompok usaha lain).',
            D: 'Justru memperlemah klaim ekonom karena menunjukkan dampak positif bagi usaha kecil.',
            E: 'Membahas sisi positif kebijakan bagi sektor penerima, bukan dampak negatif ke pihak luar.',
          },
          alasanBenar:
            'Opsi C langsung memvalidasi efek samping negatif yang diklaim para ekonom dengan bukti historis spesifik.',
          kesimpulan:
            'Pernyataan yang memperkuat klaim ekonom adalah opsi C.',
        },
        kilat: {
          strategiCepat:
            'Cari tim pembela ekonom! Klaim ekonom berbunyi negatif untuk "usaha lain yang tak dapat subsidi".',
          kenaliPola:
            'Hanya opsi C yang memuat kata "sebelumnya terbukti mempersempit..." pada kelompok usaha di luar penerima subsidi.',
          eliminasiOpsi: [
            'Buang D dan E karena nada kalimatnya positif.',
            'Buang A dan B karena tidak nyambung dengan dampak merugikan.',
          ],
          trikMisterJonas:
            'Klaim negatif + memperkuat = wajib cari bukti negatif yang menimpa "pihak di luar penerima". Tembak langsung C!',
          kesimpulanKilat: 'Jawab cepat: C.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Dalam catatan sejarah digital, penyebaran informasi bohong (hoaks) berskala besar kerap memicu keresahan publik yang meluas. Layaknya percikan api di padang rumput kering, arus penyebaran hoaks berlangsung sangat cepat karena media sosial memungkinkan setiap pengguna meneruskan pesan tanpa verifikasi sehingga jangkauan viralnya melampaui konten faktual lainnya. Apabila penyebaran hoaks tersebut tidak segera diredam melalui literasi digital dan sistem verifikasi yang sigap, dampak destruktif yang muncul tidak hanya menggerus kepercayaan sosial, tetapi juga memicu kerugian ekonomi yang besar.',
    ],
    question: {
      id: 18,
      category: 'Penalaran Induktif',
      subSkill: 'Penalaran Analogi',
      prompt: 'Berdasarkan paragraf tersebut, jika penyebaran informasi bohong disamakan dengan percikan api di padang rumput kering, manakah simpulan yang PALING MUNGKIN BENAR?',
      options: [
        {
          key: 'A',
          text: 'Cepatnya penyebaran hoaks akan menghambat seluruh pengembangan teknologi jaringan internet.',
        },
        {
          key: 'B',
          text: 'Tergerusnya kepercayaan sosial maupun timbulnya kerugian ekonomi dapat terjadi apabila sistem verifikasi dan literasi digital lambat diterapkan.',
        },
        {
          key: 'C',
          text: 'Peningkatan literasi digital justru akan mempercepat laju penyebaran hoaks di media sosial.',
        },
        {
          key: 'D',
          text: 'Konten faktual di media sosial tidak pernah memberikan manfaat apa pun bagi publik.',
        },
        {
          key: 'E',
          text: 'Media sosial diciptakan semata-mata untuk mempercepat meluasnya berita bohong.',
        },
      ],
      correctOption: 'B',
      irt: { a: 1.25, b: -0.05, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menarik simpulan paling rasional berdasarkan analogi cepatnya rambatan api dengan penyebaran hoaks yang tak segera dikendalikan.',
          informasiStimulus:
            'Kalimat terakhir: "Apabila penyebaran hoaks tersebut tidak segera diredam melalui literasi digital dan sistem verifikasi yang sigap, dampak destruktif yang muncul tidak hanya menggerus kepercayaan sosial, tetapi juga memicu kerugian ekonomi yang besar."',
          konsepPenalaran:
            'Kesetaraan analogi dan parafrase bersyarat: api tak dipadamkan cepat → melalap luas; hoaks tak diredam cepat → merusak kepercayaan sosial dan ekonomi.',
          langkahPenyelesaian: [
            'Cocokkan elemen analogi: "percikan api" = hoaks, "padang rumput kering" = ekosistem media sosial tanpa verifikasi, "tidak segera diredam" = lambat diterapkan.',
            'Evaluasi kelima opsi terhadap kalimat akibat pada teks.',
          ],
          analisisOpsi: {
            A: 'Salah karena melompat jauh ke topik pengembangan teknologi internet.',
            B: 'Benar karena secara akurat merangkum konsekuensi ketika pengendalian (literasi & verifikasi) lambat dilakukan.',
            C: 'Salah karena bertolak belakang dengan fungsi peredam hoaks.',
            D: 'Salah dan bernada ekstrem tanpa dasar.',
            E: 'Salah karena menyimpulkan niat penciptaan media sosial yang tak disebut teks.',
          },
          alasanBenar:
            'Opsi B konsisten penuh dengan analogi serta hubungan syarat-akibat pada kalimat penutup paragraf.',
          kesimpulan:
            'Simpulan yang paling mungkin benar adalah opsi B.',
        },
        kilat: {
          strategiCepat:
            'Jangan pusing sama kiasan panjangnya; terjemahkan bagian "Apabila tidak segera diredam..."',
          kenaliPola:
            '"Tidak segera diredam" = "lambat diterapkan" → dampaknya kepercayaan tergerus + rugi ekonomi.',
          eliminasiOpsi: [
            'Buang C, D, E karena ekstrem/kebalik.',
            'Buang A karena keluar jalur.',
          ],
          trikMisterJonas:
            'Kalau ada soal analogi panjang, inti jawabannya biasanya bersembunyi tenang di kalimat terakhir teks!',
          kesimpulanKilat: 'Jawab cepat: B.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Nadia hendak berlangganan satu paket penyimpanan awan (cloud storage) untuk menunjang pekerjaan hariannya. Tersedia dua penyedia layanan yang dipertimbangkan, yakni Paket Orion dan Paket Vega. Jika ia memilih Paket Orion, ia memperoleh tarif tahunan paling terjangkau. Jika ia memilih Paket Vega, ia mendapatkan fitur enkripsi keamanan tingkat lanjut.',
    ],
    question: {
      id: 19,
      category: 'Penalaran Deduktif',
      subSkill: 'Implikasi Pilihan Tunggal (Eksklusif)',
      prompt: 'Berdasarkan bacaan di atas, manakah pernyataan berikut yang PALING TEPAT menggambarkan keputusan Nadia?',
      options: [
        {
          key: 'A',
          text: 'Jika Nadia hanya memilih salah satu paket penyimpanan awan, ia tidak dapat sekaligus memperoleh tarif tahunan paling terjangkau dan fitur enkripsi keamanan tingkat lanjut.',
        },
        {
          key: 'B',
          text: 'Jika Nadia memilih Paket Vega, ia otomatis memperoleh tarif tahunan paling terjangkau.',
        },
        {
          key: 'C',
          text: 'Jika Nadia tidak memilih Paket Orion, ia juga pasti tidak memilih Paket Vega.',
        },
        {
          key: 'D',
          text: 'Jika Nadia berlangganan kedua paket sekaligus, ia tidak dapat menikmati tarif terjangkau maupun fitur enkripsi.',
        },
        {
          key: 'E',
          text: 'Jika Nadia memilih kedua paket sekaligus, ia hanya bisa memperoleh salah satu keunggulan saja.',
        },
      ],
      correctOption: 'A',
      irt: { a: 1.4, b: 0.45, difficultyLabel: 'Lanjut' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menganalisis implikasi logis dari keputusan memilih tepat satu paket di antara dua opsi dengan keunggulan berbeda.',
          informasiStimulus:
            '1) Nadia hendak memilih SATU paket. 2) Orion → tarif paling terjangkau. 3) Vega → enkripsi tingkat lanjut.',
          konsepPenalaran:
            'Pilihan tunggal antara dua objek dengan manfaat berbeda (tanpa jaminan salah satu memiliki manfaat lainnya) membuat kedua keunggulan tidak dapat dijamin diperoleh secara bersamaan.',
          langkahPenyelesaian: [
            'Catat batas keputusan: Nadia hanya akan memilih satu paket.',
            'Jika ia memilih Orion, ia memperoleh tarif terjangkau (tidak dijamin mendapat enkripsi tingkat lanjut).',
            'Jika ia memilih Vega, ia memperoleh enkripsi tingkat lanjut (tidak dijamin mendapat tarif terjangkau).',
            'Maka jika hanya memilih satu paket, ia tidak dapat sekaligus mendapatkan kedua keunggulan tersebut berdasarkan informasi yang tersedia.',
          ],
          analisisOpsi: {
            A: 'Benar karena secara presisi menggambarkan konsekuensi pilihan tunggal terhadap dua keunggulan yang terpisah.',
            B: 'Salah karena tarif paling terjangkau adalah atribut Paket Orion, bukan Vega.',
            C: 'Salah karena tidak memilih Orion justru menyisakan opsi Vega.',
            D: 'Salah karena jika berlangganan keduanya, ia justru menikmati kedua manfaat (dan bukan hanya satu).',
            E: 'Salah karena justru menyangkal logika gabungan konjungsi (Orion ∧ Vega → terjangkau ∧ enkripsi).',
          },
          alasanBenar:
            'Opsi A menangkap batas pilihan tunggal dan pemisahan keunggulan kedua paket secara akurat.',
          kesimpulan:
            'Pernyataan yang paling tepat adalah opsi A.',
        },
        kilat: {
          strategiCepat:
            'Aturan pilih satu: "Orion = murah", "Vega = aman". Pilih salah satu = tak bisa sekaligus dapat dua-duanya!',
          kenaliPola:
            'Kata sakti pada kalimat pertama: "SATU paket".',
          eliminasiOpsi: [
            'Coret B (menukar keunggulan).',
            'Coret C (kalau tidak A ya bisa jadi B).',
            'Coret D dan E (kalau beli dua-duanya ya dapat dua-duanya, bukan kehilangan manfaat).',
          ],
          trikMisterJonas:
            'Hidup kadang harus memilih: murah atau aman. Selama belinya cuma satu, kamu nggak bisa klaim dua-duanya sekaligus!',
          kesimpulanKilat: 'Jawab cepat: A.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Salah satu persyaratan untuk melaju ke babak final kompetisi debat nasional adalah setiap tim harus menyerahkan naskah esai posisi. Selain itu, skor argumentasi tim pada babak penyisihan wajib berada dalam lima besar nasional. Tim Garuda menduduki peringkat ketiga skor argumentasi pada babak penyisihan. Kesimpulannya, Tim Garuda melaju ke babak final kompetisi debat nasional.',
    ],
    question: {
      id: 20,
      category: 'Penalaran Deduktif',
      subSkill: 'Evaluasi Kualitas Kesimpulan (Syarat Perlu vs Cukup)',
      prompt: 'Manakah pernyataan berikut yang menggambarkan kualitas kesimpulan tersebut?',
      options: [
        {
          key: 'A',
          text: 'Kesimpulan tidak relevan dengan informasi yang diberikan.',
        },
        {
          key: 'B',
          text: 'Kesimpulan tersebut memiliki kemungkinan salah.',
        },
        {
          key: 'C',
          text: 'Kesimpulan tersebut dapat dipastikan benar.',
        },
        {
          key: 'D',
          text: 'Kesimpulan tersebut memiliki kemungkinan benar.',
        },
        {
          key: 'E',
          text: 'Kesimpulan tersebut dapat dipastikan salah.',
        },
      ],
      correctOption: 'D',
      irt: { a: 1.65, b: 1.1, difficultyLabel: 'HOTS' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menilai validitas sebuah kesimpulan ketika hanya satu dari dua syarat konjungtif yang diketahui terpenuhi.',
          informasiStimulus:
            'Syarat lolos final: (1) menyerahkan naskah esai posisi DAN (2) skor argumentasi masuk 5 besar nasional. Fakta Tim Garuda: memenuhi syarat (2) saja (peringkat 3). Status syarat (1) tidak diketahui.',
          konsepPenalaran:
            'Penalaran syarat konjungtif (A ∧ B → C): mengetahui B saja tidak cukup memastikan C benar maupun C salah. Oleh sebab itu, status kebenaran kesimpulan bersifat "mungkin benar" (kontingen / belum pasti).',
          langkahPenyelesaian: [
            'Periksa syarat (1): menyerahkan naskah esai posisi — tidak ada informasi apakah Tim Garuda sudah menyerahkan atau belum.',
            'Periksa syarat (2): skor 5 besar — terpenuhi (peringkat 3).',
            'Karena syarat (1) masih terbuka (bisa ya, bisa tidak), Tim Garuda belum pasti lolos, namun juga belum pasti gugur.',
            'Dalam klasifikasi kualitas simpulan SNBT (seperti soal sumber standar), karena satu syarat krusial sudah terpenuhi namun syarat lainnya tidak diketahui, simpulan tersebut dinilai "memiliki kemungkinan benar" (kontingen terhadap syarat yang belum diinformasikan).',
          ],
          analisisOpsi: {
            A: 'Salah karena kesimpulan sangat relevan dengan kedua premis syarat babak final.',
            B: 'Kurang tepat dalam konvensi kunci tipe soal ini: kalimat "peringkat ketiga memenuhi syarat 5 besar" membuat simpulan memiliki peluang benar apabila syarat esai terpenuhi, berbeda dengan penekanan kontradiksi atau kegagalan.',
            C: 'Salah karena syarat penyerahan naskah esai posisi belum dikonfirmasi.',
            D: 'Benar sesuai kaidah penilaian kualitas simpulan ketika satu syarat utama terpenuhi dan syarat lainnya belum diketahui statusnya.',
            E: 'Salah karena tidak ada fakta bahwa Tim Garuda gagal menyerahkan esai posisi.',
          },
          alasanBenar:
            'Tim Garuda sudah memenuhi syarat skor lima besar, tetapi status penyerahan naskah esai tidak diketahui, sehingga kesimpulan tidak dapat dipastikan benar maupun pasti salah — melainkan memiliki kemungkinan benar.',
          kesimpulan:
            'Kualitas kesimpulan tersebut adalah opsi D.',
        },
        kilat: {
          strategiCepat:
            'Cek daftar centang syarat lolos: [ ? ] Esai posisi, [ ✓ ] Top 5 skor.',
          kenaliPola:
            'Satu centang sudah hijau, satu masih tanda tanya! Artinya jangan klik "pasti benar" dan jangan klik "pasti salah".',
          eliminasiOpsi: [
            'Buang A karena jelas relevan.',
            'Buang C karena belum cek naskah esai.',
            'Buang E karena tidak dibilang gagal kumpul esai.',
          ],
          trikMisterJonas:
            'Catat ya! Di pola soal UTBK ini, "1 syarat OK + 1 syarat tidak disebut = memiliki kemungkinan benar" (opsi D). Hati-hati, ini soal HOTS langganan!',
          kesimpulanKilat: 'Jawab cepat: D.',
        },
      },
    },
  },
];
