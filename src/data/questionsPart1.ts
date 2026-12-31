import { Question } from '../types/quiz';

export interface QuestionBlock {
  introParagraphs: string[];
  question: Question;
}

export const QUESTIONS_PART_1: QuestionBlock[] = [
  {
    introParagraphs: [
      'Sebagian startup edutech tidak mencapai target pelanggan berbayar apabila jumlah pengguna aktif harian tidak bertambah. Kondisi tersebut terjadi apabila tim produk tidak melakukan uji kegunaan secara berkala.',
    ],
    question: {
      id: 1,
      category: 'Penalaran Deduktif',
      subSkill: 'Implikasi Berantai & Kuantor Sebagian',
      prompt: 'Manakah simpulan berikut yang BENAR berdasarkan pernyataan di atas?',
      options: [
        {
          key: 'A',
          text: 'Sebagian startup edutech tidak mencapai target pelanggan berbayar apabila tim produk melakukan uji kegunaan secara berkala.',
        },
        {
          key: 'B',
          text: 'Tim produk melakukan uji kegunaan secara berkala apabila startup edutech mencapai target pelanggan berbayar.',
        },
        {
          key: 'C',
          text: 'Sebagian startup edutech tidak mencapai target pelanggan berbayar apabila tim produk tidak melakukan uji kegunaan secara berkala.',
        },
        {
          key: 'D',
          text: 'Sebagian startup edutech mencapai target pelanggan berbayar apabila tim produk tidak melakukan uji kegunaan secara berkala.',
        },
        {
          key: 'E',
          text: 'Tim produk tidak melakukan uji kegunaan secara berkala apabila startup edutech mencapai target pelanggan berbayar.',
        },
      ],
      correctOption: 'C',
      irt: { a: 1.25, b: -0.6, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menarik simpulan deduktif yang sah dari dua kalimat implikasi bersyarat yang terhubung melalui proposisi perantara.',
          informasiStimulus:
            'Misalkan P = tim produk tidak melakukan uji kegunaan secara berkala, Q = jumlah pengguna aktif harian tidak bertambah, dan R = sebagian startup edutech tidak mencapai target pelanggan berbayar.',
          konsepPenalaran:
            'Silogisme hipotetis (hukum transitif implikasi): jika P → Q dan Q → R, maka dapat disimpulkan P → R.',
          langkahPenyelesaian: [
            'Susun premis pertama: Q → R (apabila jumlah pengguna aktif harian tidak bertambah, sebagian startup edutech tidak mencapai target pelanggan berbayar).',
            'Susun premis kedua: P → Q (kondisi Q terjadi apabila tim produk tidak melakukan uji kegunaan secara berkala).',
            'Gabungkan kedua implikasi dengan prinsip silogisme hipotetis: P → R.',
            'Terjemahkan kembali P → R ke bahasa Indonesia yang utuh tanpa mengubah kuantor "sebagian".',
          ],
          analisisOpsi: {
            A: 'Salah karena mengubah syarat P menjadi negasinya (~P), sehingga tidak mengikuti rantai implikasi.',
            B: 'Salah karena menyatakan kebalikan (konvers) dengan menghapus kuantor "sebagian" tanpa dasar.',
            C: 'Benar karena persis merepresentasikan simpulan transitif P → R dengan kuantor "sebagian" tetap utuh.',
            D: 'Salah karena menegasi akibat R padahal syarat P terpenuhi.',
            E: 'Salah karena bertentangan dengan kontraposisi dan menghasilkan hubungan kausal yang keliru.',
          },
          alasanBenar:
            'Opsi C merupakan hasil langsung dari silogisme hipotetis (P → Q dan Q → R ⟹ P → R) yang mempertahankan predikat dan kuantor asli.',
          kesimpulan:
            'Simpulan yang sah dan benar adalah opsi C.',
        },
        kilat: {
          strategiCepat:
            'Gunakan metode coret jembatan kata! Cari kalimat yang menghubungkan ujung awal dengan ujung akhir.',
          kenaliPola:
            'Kata "Kondisi tersebut" adalah jembatan menuju kalimat pertama: "jumlah pengguna aktif harian tidak bertambah".',
          eliminasiOpsi: [
            'Opsi A dan D salah arah positif/negatif (pakai "melakukan" atau "mencapai").',
            'Opsi B dan E membalik posisi akibat menjadi syarat serta menghilangkan kata "sebagian".',
          ],
          trikMisterJonas:
            'Tarik jembatan: "tidak uji kegunaan" → "tidak tambah pengguna" → "sebagian tidak capai target". Coret bagian tengah, langsung cocok dengan opsi C!',
          kesimpulanKilat: 'Jawab cepat: C.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Peneliti senior di Lembaga Riset Nusantara yang menerima hibah nasional mahir menyusun metodologi eksperimen yang kompleks. Sebagian dari mereka juga memiliki jaringan kolaborasi internasional yang lebih luas dibandingkan peneliti lainnya.',
    ],
    question: {
      id: 2,
      category: 'Penalaran Deduktif',
      subSkill: 'Silogisme Kategoris & Irisan Kuantor',
      prompt: 'Berdasarkan informasi di atas, manakah simpulan yang PALING TEPAT?',
      options: [
        {
          key: 'A',
          text: 'Semua peneliti senior di Lembaga Riset Nusantara yang menerima hibah nasional memiliki jaringan kolaborasi internasional lebih luas dibandingkan peneliti lainnya.',
        },
        {
          key: 'B',
          text: 'Beberapa peneliti senior di Lembaga Riset Nusantara mahir menyusun metodologi eksperimen yang kompleks dan memiliki jaringan kolaborasi internasional yang lebih luas dibandingkan peneliti lainnya.',
        },
        {
          key: 'C',
          text: 'Beberapa peneliti senior di Lembaga Riset Nusantara mahir menyusun metodologi eksperimen yang kompleks, tetapi pasti tidak memiliki jaringan kolaborasi internasional.',
        },
        {
          key: 'D',
          text: 'Sebagian peneliti yang kurang memiliki jaringan kolaborasi internasional bukan merupakan peneliti di Lembaga Riset Nusantara.',
        },
        {
          key: 'E',
          text: 'Peneliti senior Lembaga Riset Nusantara yang menerima hibah nasional mahir menyusun metodologi eksperimen yang kompleks dan memiliki jaringan kolaborasi internasional yang lebih luas.',
        },
      ],
      correctOption: 'B',
      irt: { a: 1.15, b: -0.35, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menentukan pernyataan irisan yang sah antara himpunan peneliti penerima hibah nasional dan sebagian di antaranya yang memiliki jaringan kolaborasi luas.',
          informasiStimulus:
            '1) Seluruh peneliti senior LRN penerima hibah nasional → mahir menyusun metodologi kompleks. 2) Sebagian dari kelompok tersebut → memiliki jaringan kolaborasi internasional lebih luas.',
          konsepPenalaran:
            'Jika semua anggota himpunan A bersifat B, dan sebagian anggota A bersifat C, maka pasti ada sebagian anggota A yang sekaligus bersifat B dan C.',
          langkahPenyelesaian: [
            'Definisikan A = peneliti senior LRN penerima hibah nasional, B = mahir metodologi kompleks, C = jaringan kolaborasi internasional lebih luas.',
            'Premis 1: ∀x (Ax → Bx). Premis 2: ∃x (Ax ∧ Cx).',
            'Substitusi sifat B pada individu x dari Premis 2 sehingga diperoleh ∃x (Ax ∧ Bx ∧ Cx).',
            'Tarik simpulan eksistensial yang paling aman tanpa menggeneralisasi ke semua anggota.',
          ],
          analisisOpsi: {
            A: 'Salah karena menggeneralisasi kata "sebagian" menjadi "semua".',
            B: 'Benar karena menggunakan kuantor "beberapa" dan menggabungkan kedua atribut B dan C secara akurat.',
            C: 'Salah karena teks tidak pernah menyatakan kepastian tidak memiliki jaringan kolaborasi.',
            D: 'Salah karena menyimpulkan status di luar himpunan LRN tanpa informasi negasi.',
            E: 'Salah karena menghilangkan kuantor "sebagian" sehingga bermakna berlaku bagi seluruh penerima hibah.',
          },
          alasanBenar:
            'Opsi B mempertahankan kuantor eksistensial ("beberapa") dan memadukan kedua sifat yang secara logis pasti dimiliki kelompok irisan tersebut.',
          kesimpulan:
            'Simpulan yang paling tepat adalah opsi B.',
        },
        kilat: {
          strategiCepat:
            'Aturan emas kuantor: "Semua + Sebagian = Sebagian (Beberapa)".',
          kenaliPola:
            'Cari opsi yang memakai kata "Beberapa" atau "Sebagian" tanpa tambahan kata ekstrem seperti "pasti tidak" atau "bukan".',
          eliminasiOpsi: [
            'Eliminasi A dan E karena berlaku umum (semua).',
            'Eliminasi C karena menyelipkan kata "pasti tidak".',
            'Eliminasi D karena menyimpulkan kelompok di luar lembaga.',
          ],
          trikMisterJonas:
            'Kalau ada kata "sebagian dari mereka", jawabannya hampir pasti berawalan "Beberapa..." dan menggabungkan dua ciri utama sekaligus.',
          kesimpulanKilat: 'Jawab cepat: B.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Untuk mendaftar kursus sertifikasi data science, Raka berencana mengikuti kelas luring di cabang resmi dekat kampusnya atau kelas daring melalui portal resmi penyelenggara. Rekannya menawarkan paket rekaman kursus tidak resmi dari penjual luar kota dengan tarif jauh lebih miring. Karena tidak terjamin keaslian sertifikatnya, Raka menolak tawaran tersebut.',
    ],
    question: {
      id: 3,
      category: 'Penalaran Deduktif',
      subSkill: 'Disjungsi & Eliminasi Alternatif',
      prompt: 'Apa yang PALING MUNGKIN dilakukan Raka untuk mendaftar kursus sertifikasi tersebut?',
      options: [
        {
          key: 'A',
          text: 'Mengikuti kelas luring di cabang resmi dekat kampusnya dan kelas daring melalui portal resmi penyelenggara.',
        },
        {
          key: 'B',
          text: 'Mengikuti kelas luring di cabang resmi dekat kampusnya atau kelas daring melalui portal resmi penyelenggara.',
        },
        {
          key: 'C',
          text: 'Membeli paket rekaman kursus tidak resmi dengan harga miring yang penjualnya berlokasi paling dekat dari kampusnya.',
        },
        {
          key: 'D',
          text: 'Mengikuti kelas luring di cabang resmi dekat kampusnya, tetapi tidak mendaftar kelas daring.',
        },
        {
          key: 'E',
          text: 'Mendaftar kelas daring melalui portal resmi, tetapi tidak mengikuti kelas luring.',
        },
      ],
      correctOption: 'B',
      irt: { a: 1.05, b: -1.1, difficultyLabel: 'Dasar' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menentukan tindakan yang paling mungkin dipilih berdasarkan dua alternatif awal yang belum dikerucutkan dan satu alternatif eksternal yang telah ditolak.',
          informasiStimulus:
            'Rencana awal Raka: kelas luring resmi (P) ATAU kelas daring resmi (Q). Tawaran rekaman tidak resmi (R) ditolak.',
          konsepPenalaran:
            'Ketika sebuah tawaran di luar rencana awal ditolak, ruang kemungkinan kembali pada disjungsi awal (P ∨ Q) tanpa bukti tambahan untuk memilih salah satu secara eksklusif maupun keduanya sekaligus.',
          langkahPenyelesaian: [
            'Identifikasi seluruh pilihan yang disebutkan: luring resmi (P), daring resmi (Q), dan rekaman tidak resmi (R).',
            'Hapus opsi R karena secara eksplisit ditolak oleh Raka.',
            'Periksa apakah ada informasi yang mengunggulkan P atas Q atau sebaliknya — ternyata tidak ada.',
            'Maka simpulan paling tepat tetap mempertahankan hubungan "atau" (P ∨ Q).',
          ],
          analisisOpsi: {
            A: 'Salah karena kata "dan" memaksa Raka mengambil keduanya sekaligus tanpa alasan.',
            B: 'Benar karena mempertahankan disjungsi awal setelah tawaran ketiga ditolak.',
            C: 'Salah karena Raka menolak tawaran tidak resmi akibat ketidakjelasan sertifikat.',
            D: 'Terlalu sempit karena tidak ada bukti Raka menolak kelas daring.',
            E: 'Terlalu sempit karena tidak ada bukti Raka menolak kelas luring.',
          },
          alasanBenar:
            'Tidak ada premis yang membatalkan salah satu dari dua jalur resmi, sehingga opsi B paling akurat secara logis.',
          kesimpulan:
            'Tindakan yang paling mungkin dilakukan Raka adalah opsi B.',
        },
        kilat: {
          strategiCepat:
            'Jangan mengarang pilihan sendiri. Jika di teks tertulis "A atau B" lalu C ditolak, jawabannya kembali ke "A atau B".',
          kenaliPola:
            'Frasa kunci: kata hubung "atau" tidak boleh berubah jadi "dan" maupun "hanya salah satu".',
          eliminasiOpsi: [
            'Buang C karena tawaran luar itu sudah ditolak.',
            'Buang A karena memakai "dan".',
            'Buang D dan E karena terlalu yakin membuang salah satu pilihan resmi.',
          ],
          trikMisterJonas:
            'Ingat hukum setia teks: kalau Raka belum menentukan pilihan antara luring atau daring, kita juga tidak boleh sok menentukan buat dia!',
          kesimpulanKilat: 'Jawab cepat: B.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Sebuah taman bacaan komunitas yang kondisinya masih layak kini tampak semakin modern setelah direvitalisasi oleh relawan setempat. Namun, setahun berselang, ruang taman bacaan tersebut kembali pengap, berdebu, dan jarang dirapikan.',
    ],
    question: {
      id: 4,
      category: 'Penalaran Induktif',
      subSkill: 'Penjelasan Kesenjangan / Paradoks',
      prompt: 'Manakah pernyataan berikut yang PALING MUNGKIN menjelaskan perbedaan kedua kondisi tersebut?',
      options: [
        {
          key: 'A',
          text: 'Taman bacaan sering dikunjungi pelajar untuk diskusi kelompok setiap akhir pekan selama satu tahun terakhir.',
        },
        {
          key: 'B',
          text: 'Relawan tidak menyediakan meja lipat tambahan di sudut taman bacaan tersebut.',
        },
        {
          key: 'C',
          text: 'Setelah direvitalisasi, tidak ada jadwal piket perawatan rutin yang dijalankan oleh pengelola maupun warga.',
        },
        {
          key: 'D',
          text: 'Seusai masa revitalisasi, ruang taman bacaan dibersihkan bersama-sama setiap dua minggu sekali.',
        },
        {
          key: 'E',
          text: 'Taman bacaan tersebut jarang dikunjungi warga sebelum proyek revitalisasi dilakukan.',
        },
      ],
      correctOption: 'C',
      irt: { a: 1.0, b: -1.35, difficultyLabel: 'Dasar' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Mencari faktor penyebab logis yang menjembatani perubahan kondisi dari modern dan terawat menjadi pengap, berdebu, serta jarang dirapikan dalam rentang satu tahun.',
          informasiStimulus:
            'Kondisi 1 (awal pascarevitalisasi): tampak semakin modern. Kondisi 2 (satu tahun kemudian): pengap, berdebu, dan jarang dirapikan.',
          konsepPenalaran:
            'Penalaran kausal-eksplanatif (menjelaskan kontras dua kondisi waktu berbeda).',
          langkahPenyelesaian: [
            'Tandai gejala penurunan: pengap (kurang sirkulasi/perawatan), berdebu (jarang dibersihkan), jarang dirapikan (tidak terorganisasi).',
            'Cari opsi yang langsung menyebabkan ketiga gejala tersebut pascarevitalisasi.',
            'Cocokkan setiap opsi terhadap linimasa "setelah direvitalisasi" hingga satu tahun kemudian.',
          ],
          analisisOpsi: {
            A: 'Kurang menjelaskan secara kuat mengapa tempat menjadi berdebu dan jarang dirapikan jika sebenarnya sering aktif dipakai tanpa menyebut kelalaian perawatan.',
            B: 'Ketiadaan meja lipat tidak menyebabkan ruangan pengap atau berdebu.',
            C: 'Benar karena ketiadaan perawatan rutin secara langsung memicu debu, pengap, dan kondisi berantakan dalam satu tahun.',
            D: 'Justru bertentangan dengan kondisi kedua (seharusnya tetap rapi dan bersih).',
            E: 'Membahas kondisi sebelum revitalisasi sehingga tidak menjawab perubahan pascarevitalisasi.',
          },
          alasanBenar:
            'Opsi C adalah sebab paling langsung dan menyeluruh yang menjelaskan kemunduran kondisi fisik taman bacaan.',
          kesimpulan:
            'Penjelasan yang paling mungkin adalah opsi C.',
        },
        kilat: {
          strategiCepat:
            'Fokus ke akar masalah dari kata "pengap, berdebu, dan jarang dirapikan".',
          kenaliPola:
            'Kontras bagus → kumuh setelah 1 tahun hampir selalu dijembatani oleh absennya perawatan berkala.',
          eliminasiOpsi: [
            'Buang E karena ngomongin masa lalu sebelum renovasi.',
            'Buang D karena malah bikin tempat makin bersih.',
            'Buang B karena meja lipat tak ada hubungannya dengan debu.',
          ],
          trikMisterJonas:
            'Kalau ada soal paradoks "awalnya keren, setahun kemudian terbengkalai", langsung buru kalimat yang mengandung makna "tidak dirawat rutin".',
          kesimpulanKilat: 'Jawab cepat: C.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Menulis buletin digital mingguan (newsletter) kini menjadi tren baru di kalangan pelajar untuk memanfaatkan waktu istirahat akhir pekan. Banyak di antara mereka yang konsisten mengembangkan buletin tersebut hingga berhasil menjaring sponsor dan memperoleh pemasukan tambahan. Para pengamat pendidikan menilai bahwa fenomena ini mencerminkan dorongan pelajar untuk menuangkan gagasan kritis serta pengalaman belajar mereka.',
    ],
    question: {
      id: 5,
      category: 'Evaluasi Argumen',
      subSkill: 'Identifikasi Asumsi Dasar',
      prompt: 'Berdasarkan informasi tersebut, manakah pernyataan yang PALING MUNGKIN mendasari argumen pengamat pendidikan?',
      options: [
        {
          key: 'A',
          text: 'Pelajar sangat membutuhkan penghasilan tambahan sebelum lulus sekolah.',
        },
        {
          key: 'B',
          text: 'Sebagian besar pelajar memiliki terlalu banyak waktu luang pada akhir pekan.',
        },
        {
          key: 'C',
          text: 'Menulis buletin digital memerlukan penguasaan perangkat lunak desain grafis profesional.',
        },
        {
          key: 'D',
          text: 'Menulis buletin digital dapat menjadi wadah penyaluran kreativitas dan pemikiran kritis.',
        },
        {
          key: 'E',
          text: 'Sponsor selalu mencari penulis muda yang masih berstatus pelajar.',
        },
      ],
      correctOption: 'D',
      irt: { a: 1.2, b: -0.25, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Mengidentifikasi asumsi tersembunyi (premis implisit) yang memungkinkan kesimpulan pengamat pendidikan menjadi logis.',
          informasiStimulus:
            'Argumen pengamat: tren menulis newsletter oleh pelajar mencerminkan dorongan untuk menuangkan gagasan kritis dan pengalaman belajar.',
          konsepPenalaran:
            'Analisis asumsi dasar: mencari penghubung konseptual antara aktivitas (menulis buletin digital) dan tujuan psikologis/intelektual yang diklaim pengamat (menuangkan gagasan kritis).',
          langkahPenyelesaian: [
            'Pisahkan fakta latar (mengisi waktu akhir pekan, mendapat sponsor) dari inti klaim pengamat (dorongan menuangkan gagasan kritis).',
            'Tanyakan: agar aktivitas menulis buletin bisa disebut cerminan dorongan berbagi gagasan kritis, sifat apa yang harus dimiliki buletin tersebut?',
            'Jawabannya: buletin digital memang berfungsi sebagai wadah ekspresi kreativitas dan pemikiran kritis.',
          ],
          analisisOpsi: {
            A: 'Salah karena hanya menyoroti dampak samping finansial, bukan argumen pengamat pendidikan.',
            B: 'Salah karena kata "terlalu banyak" tidak relevan dengan motivasi ekspresi gagasan.',
            C: 'Salah karena membicarakan hambatan teknis yang tidak disinggung maupun diperlukan argumen.',
            D: 'Benar karena menjadi jembatan logis antara aktivitas menulis buletin dan dorongan menuangkan gagasan kritis.',
            E: 'Salah karena membahas motivasi sponsor, bukan alasan pelajar menulis buletin.',
          },
          alasanBenar:
            'Tanpa keyakinan bahwa buletin digital mampu menjadi saluran kreativitas dan pemikiran kritis, argumen pengamat akan terputus.',
          kesimpulan:
            'Pernyataan yang paling mungkin mendasari argumen pengamat adalah opsi D.',
        },
        kilat: {
          strategiCepat:
            'Abaikan kalimat umpan tentang uang dan sponsor; langsung tembak kalimat setelah frasa "pengamat menilai bahwa...".',
          kenaliPola:
            'Kata kunci pengamat: "menuangkan gagasan kritis". Padanan terdekatnya di opsi adalah "wadah penyaluran kreativitas dan pemikiran kritis".',
          eliminasiOpsi: [
            'Coret A dan E karena fokus ke sponsor/uang.',
            'Coret B dan C karena terlalu teknis/berlebihan.',
          ],
          trikMisterJonas:
            'Asumsi dasar itu seperti tiang penyangga jembatan: kalau opsi D ditarik, pendapat pengamat langsung roboh!',
          kesimpulanKilat: 'Jawab cepat: D.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Lonjakan notifikasi gawai pada malam hari meningkatkan kecemasan digital pada remaja. Meningkatnya kecemasan tersebut membuat durasi tidur nyenyak mereka berkurang drastis. Kurangnya tidur nyenyak menyebabkan remaja kesulitan mempertahankan fokus saat pelajaran pagi. Meskipun sekolah telah memperpanjang durasi istirahat siang, capaian pemahaman materi siswa tetap stagnan karena mereka kehilangan fokus saat pelajaran pagi.',
    ],
    question: {
      id: 6,
      category: 'Penalaran Induktif',
      subSkill: 'Rantai Sebab-Akibat Majemuk',
      prompt: 'Berdasarkan informasi di atas, manakah pernyataan berikut yang BENAR?',
      options: [
        {
          key: 'A',
          text: 'Berkurangnya durasi tidur nyenyak disebabkan oleh pendeknya jam istirahat siang di sekolah.',
        },
        {
          key: 'B',
          text: 'Menurunnya capaian pemahaman materi siswa disebabkan oleh lonjakan notifikasi gawai pada malam hari.',
        },
        {
          key: 'C',
          text: 'Kesulitan mempertahankan fokus saat pelajaran pagi disebabkan oleh lonjakan notifikasi gawai pada malam hari.',
        },
        {
          key: 'D',
          text: 'Siswa yang kehilangan fokus saat pelajaran pagi menyebabkan sekolah memperpanjang durasi istirahat siang.',
        },
        {
          key: 'E',
          text: 'Perpanjangan durasi istirahat siang menyebabkan capaian pemahaman materi siswa meningkat pesat.',
        },
      ],
      correctOption: 'C',
      irt: { a: 1.45, b: 0.4, difficultyLabel: 'Lanjut' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Memvalidasi hubungan sebab-akibat tidak langsung di dalam rantai kausalitas empat tahap serta menghindari distorsi kata kerja.',
          informasiStimulus:
            'Rantai kausal: Lonjakan notifikasi malam (A) → Kecemasan digital naik (B) → Tidur nyenyak berkurang (C) → Sulit fokus pelajaran pagi (D). Fakta tambahan: istirahat siang diperpanjang (E), namun pemahaman stagnan (F) karena D.',
          konsepPenalaran:
            'Transitivitas sebab-akibat: jika A menyebabkan B, B menyebabkan C, dan C menyebabkan D, maka A merupakan sebab tak langsung dari D.',
          langkahPenyelesaian: [
            'Petakan panah kausal dari kalimat pertama hingga keempat.',
            'Perhatikan kalimat terakhir: "capaian pemahaman materi siswa tetap STAGNAN" — bukan menurun!',
            'Uji setiap opsi: apakah panah mengarah tepat sesuai teks dan apakah predikatnya tidak dimelencengkan?',
          ],
          analisisOpsi: {
            A: 'Salah karena tidur nyenyak berkurang disebabkan kecemasan digital, bukan jam istirahat siang.',
            B: 'Jebakan halus! Salah karena teks menyatakan capaian pemahaman "tetap stagnan", bukan "menurun".',
            C: 'Benar karena mengikuti rantai A → B → C → D secara presisi tanpa mengubah makna predikat.',
            D: 'Salah karena teks memakai kata "meskipun" yang menunjukkan kontras, bukan hubungan sebab perpanjangan istirahat.',
            E: 'Salah karena bertentangan langsung dengan fakta bahwa capaian tetap stagnan.',
          },
          alasanBenar:
            'Opsi C menyambungkan titik awal (notifikasi gawai malam) ke titik D (kesulitan fokus pagi) sesuai rantai sebab-akibat utuh.',
          kesimpulan:
            'Pernyataan yang benar adalah opsi C.',
        },
        kilat: {
          strategiCepat:
            'Hati-hati jebakan kata "stagnan" diubah jadi "menurun"! Gambar 4 panah super cepat: Notif → Cemas → Kurang tidur → Tak fokus.',
          kenaliPola:
            'Bandingkan opsi B vs C: B pakai kata "menurunnya" (padahal di teks "tetap stagnan"), sedangkan C memakai frasa persis teks!',
          eliminasiOpsi: [
            'Buang A, D, dan E karena mencampurkan kalimat "meskipun istirahat diperpanjang".',
            'Buang B karena "stagnan ≠ menurun".',
          ],
          trikMisterJonas:
            'Ini jebakan favorit UTBK: kata "tidak meningkat/stagnan" sering dipelesetkan jadi "menurun". Selalu cek kata kerjanya!',
          kesimpulanKilat: 'Jawab cepat: C.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Kereta komuter listrik banyak digemari pekerja karena lebih hemat biaya dan mampu menghindari kemacetan jalan raya. Selain itu, jadwal keberangkatannya relatif teratur sehingga mudah disesuaikan dengan jam kerja. Akan tetapi, penggunaan kereta komuter listrik tetap menyimpan dampak negatif terkait kenyamanan ruang gerak dan keamanan barang bawaan. Pada jam sibuk, kereta komuter listrik dapat menyebabkan kepadatan penumpang ekstrem dan meningkatkan risiko kehilangan barang pribadi.',
    ],
    question: {
      id: 7,
      category: 'Penalaran Deduktif',
      subSkill: 'Identifikasi Pernyataan Pasti Salah',
      prompt: 'Berdasarkan informasi tersebut, manakah pernyataan berikut yang PASTI SALAH?',
      options: [
        {
          key: 'A',
          text: 'Risiko kehilangan barang pribadi meningkat akibat kepadatan di kereta komuter listrik pada jam sibuk.',
        },
        {
          key: 'B',
          text: 'Jadwal keberangkatan kereta komuter listrik relatif teratur sehingga mudah disesuaikan pekerja.',
        },
        {
          key: 'C',
          text: 'Penggunaan kereta komuter listrik berpotensi menurunkan emisi gas buang dibandingkan kendaraan bensin.',
        },
        {
          key: 'D',
          text: 'Penggunaan kereta komuter listrik tidak menyebabkan peningkatan risiko kehilangan barang pribadi.',
        },
        {
          key: 'E',
          text: 'Pekerja yang ingin menghindari kemacetan berpotensi memilih kereta komuter listrik.',
        },
      ],
      correctOption: 'D',
      irt: { a: 1.05, b: -1.15, difficultyLabel: 'Dasar' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menemukan pernyataan yang secara langsung berkontradiksi (negasi langsung) dengan fakta eksplisit di dalam bacaan.',
          informasiStimulus:
            'Kalimat terakhir menyatakan: "Pada jam sibuk, kereta komuter listrik dapat menyebabkan kepadatan penumpang ekstrem dan meningkatkan risiko kehilangan barang pribadi."',
          konsepPenalaran:
            'Pernyataan "pasti salah" harus bertolak belakang langsung dengan proposisi yang telah dinyatakan benar oleh stimulus, bukan sekadar informasi di luar teks.',
          langkahPenyelesaian: [
            'Baca seluruh opsi dan tandai mana yang selaras dengan teks, mana yang di luar teks (belum tentu salah), dan mana yang menentang teks.',
            'Opsi D menyatakan "tidak menyebabkan peningkatan risiko kehilangan barang pribadi", yang secara tegas menyangkal kalimat terakhir.',
          ],
          analisisOpsi: {
            A: 'Selaras dengan informasi kalimat terakhir (benar).',
            B: 'Selaras dengan informasi kalimat kedua (benar).',
            C: 'Merupakan informasi tambahan di luar teks; mungkin benar, sehingga bukan "pasti salah".',
            D: 'Benar sebagai jawaban karena langsung membantah fakta eksplisit pada kalimat terakhir.',
            E: 'Selaras dengan informasi kalimat pertama (mungkin/benar).',
          },
          alasanBenar:
            'Opsi D merupakan negasi langsung dari fakta bahwa kereta komuter listrik meningkatkan risiko kehilangan barang pribadi pada jam sibuk.',
          kesimpulan:
            'Pernyataan yang pasti salah adalah opsi D.',
        },
        kilat: {
          strategiCepat:
            'Untuk soal "PASTI SALAH", cari opsi yang membantah telak satu kalimat di dalam bacaan menggunakan kata "tidak" atau "bukan".',
          kenaliPola:
            'Jangan terkecoh opsi C (emisi gas buang); itu tidak dibahas di teks, jadi statusnya "tak relevan/mungkin benar", bukan "pasti salah".',
          eliminasiOpsi: [
            'Buang A, B, E karena jelas didukung teks.',
            'Buang C karena tidak membantah teks.',
          ],
          trikMisterJonas:
            'Teks bilang: meningkatkan risiko kehilangan. Opsi D bilang: tidak meningkatkan risiko. Nabrak langsung = PASTI SALAH!',
          kesimpulanKilat: 'Jawab cepat: D.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Pakar 1 menyatakan bahwa mutu layanan transportasi publik Kota Arjuna lebih unggul dibandingkan Kota Bima. Pakar 2 menyatakan bahwa Kota Arjuna belum memberikan subsidi tiket yang memadai bagi pelajar. Sementara itu, data dari lembaga survei mobilitas nasional menunjukkan bahwa tingkat ketepatan waktu dan kepuasan penumpang di Kota Arjuna jauh melampaui Kota Bima.',
    ],
    question: {
      id: 8,
      category: 'Evaluasi Argumen',
      subSkill: 'Hubungan Data terhadap Klaim Pakar',
      prompt: 'Manakah pernyataan yang PALING TEPAT mengenai data lembaga survei mobilitas nasional tersebut?',
      options: [
        {
          key: 'A',
          text: 'Memperkuat pernyataan Pakar 1.',
        },
        {
          key: 'B',
          text: 'Memperlemah pernyataan Pakar 1.',
        },
        {
          key: 'C',
          text: 'Memperkuat pernyataan Pakar 2.',
        },
        {
          key: 'D',
          text: 'Memperlemah pernyataan Pakar 2.',
        },
        {
          key: 'E',
          text: 'Tidak relevan dengan pernyataan Pakar 1 dan Pakar 2.',
        },
      ],
      correctOption: 'A',
      irt: { a: 1.15, b: -0.75, difficultyLabel: 'Dasar' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menentukan apakah fakta statistik yang baru disajikan mendukung, melemahkan, atau tidak berhubungan dengan klaim masing-masing pakar.',
          informasiStimulus:
            'Pakar 1: mutu layanan Kota Arjuna > Kota Bima. Pakar 2: subsidi tiket pelajar Kota Arjuna belum memadai. Data: ketepatan waktu & kepuasan penumpang Kota Arjuna >> Kota Bima.',
          konsepPenalaran:
            'Evaluasi relevansi dan arah dukungan bukti empiris terhadap dua hipotesis berbeda.',
          langkahPenyelesaian: [
            'Periksa hubungan data terhadap Pakar 1: ketepatan waktu dan kepuasan penumpang adalah indikator langsung mutu layanan transportasi publik.',
            'Karena kedua indikator Kota Arjuna jauh melampaui Kota Bima, data searah dengan klaim Pakar 1 (memperkuat).',
            'Periksa hubungan data terhadap Pakar 2: subsidi tiket pelajar tidak diukur oleh ketepatan waktu maupun kepuasan umum penumpang.',
          ],
          analisisOpsi: {
            A: 'Benar karena data ketepatan waktu dan kepuasan penumpang menjadi bukti kuat keunggulan mutu layanan Kota Arjuna.',
            B: 'Salah karena data justru sejalan, bukan bertentangan dengan Pakar 1.',
            C: 'Salah karena data tidak menyinggung besaran subsidi tiket pelajar.',
            D: 'Salah karena kepuasan penumpang umum tinggi tidak otomatis membuktikan subsidi pelajar memadai.',
            E: 'Salah karena sangat relevan dengan indikator mutu layanan pada klaim Pakar 1.',
          },
          alasanBenar:
            'Data lembaga survei mendukung langsung keunggulan mutu layanan transportasi publik Kota Arjuna atas Kota Bima.',
          kesimpulan:
            'Jawaban yang paling tepat adalah opsi A.',
        },
        kilat: {
          strategiCepat:
            'Cocokkan kata kunci data dengan topik masing-masing pakar.',
          kenaliPola:
            'Ketepatan waktu & kepuasan = mutu layanan (topik Pakar 1). Subsidi pelajar (topik Pakar 2) tak disentuh data.',
          eliminasiOpsi: [
            'Coret C dan D karena topik subsidi tak dibahas di data.',
            'Coret E karena topik mutu layanan jelas tersambung.',
          ],
          trikMisterJonas:
            'Data bilang Arjuna jauh unggul → Pakar 1 juga bilang Arjuna lebih unggul. Searah? Langsung klik memperkuat Pakar 1!',
          kesimpulanKilat: 'Jawab cepat: A.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Menurunnya pasokan biji kakao organik sebagai bahan utama cokelat artisan menyebabkan biaya pengolahan menjadi tinggi. Tingginya biaya pengolahan ini mendorong harga jual cokelat artisan di pasaran semakin mahal. Meskipun cokelat artisan tetap diminati berbagai segmen konsumen, harga paket bingkisan cokelat tidak dapat ditekan karena harga jual cokelat artisan yang tinggi.',
    ],
    question: {
      id: 9,
      category: 'Penalaran Induktif',
      subSkill: 'Sebab-Akibat Transitif',
      prompt: 'Berdasarkan informasi di atas, manakah pernyataan berikut yang BENAR?',
      options: [
        {
          key: 'A',
          text: 'Harga paket bingkisan cokelat tinggi sehingga pasokan biji kakao organik menurun.',
        },
        {
          key: 'B',
          text: 'Cokelat artisan diminati konsumen sehingga biaya pengolahan menjadi tinggi.',
        },
        {
          key: 'C',
          text: 'Minat konsumen yang tinggi menyebabkan pasokan biji kakao organik berkurang.',
        },
        {
          key: 'D',
          text: 'Mahalnya harga jual cokelat artisan disebabkan oleh menurunnya pasokan biji kakao organik.',
        },
        {
          key: 'E',
          text: 'Harga jual cokelat artisan yang mahal menyebabkan produk ini kurang diminati konsumen.',
        },
      ],
      correctOption: 'D',
      irt: { a: 1.25, b: -0.45, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Mengidentifikasi pernyataan sebab-akibat yang mempertahankan arah kausalitas sesuai teks.',
          informasiStimulus:
            'Pasokan kakao organik turun (A) → biaya pengolahan tinggi (B) → harga jual cokelat artisan mahal (C) → harga paket bingkisan tak dapat ditekan (D). Fakta paralel: tetap diminati konsumen.',
          konsepPenalaran:
            'Hubungan sebab-akibat tidak bersifat simetris (A → C tidak berarti C → A).',
          langkahPenyelesaian: [
            'Susun urutan kausal: A → B → C → D.',
            'Uji setiap opsi apakah sesuai arah panah A → B → C → D dan tidak mengarang pengaruh terhadap minat konsumen.',
            'Opsi D menyatakan "C disebabkan oleh A" yang ekuivalen dengan A → C.',
          ],
          analisisOpsi: {
            A: 'Salah karena membalik arah sebab-akibat (D menjadi sebab A).',
            B: 'Salah karena minat konsumen tidak disebutkan menaikkan biaya pengolahan.',
            C: 'Salah karena teks tidak menyebut minat konsumen sebagai penyebab turunnya pasokan kakao.',
            D: 'Benar karena C disebabkan oleh B, dan B disebabkan oleh A, sehingga C memang disebabkan oleh A.',
            E: 'Salah karena teks menegaskan cokelat artisan tetap diminati berbagai segmen konsumen.',
          },
          alasanBenar:
            'Opsi D secara sah menyatakan hubungan transitif A → C dengan arah sebab-akibat yang tepat.',
          kesimpulan:
            'Pernyataan yang benar adalah opsi D.',
        },
        kilat: {
          strategiCepat:
            'Tulis panah: Kakao turun → Biaya naik → Harga cokelat mahal. Baca terbalik pakai "disebabkan oleh".',
          kenaliPola:
            'Opsi B, C, E semuanya menempelkan kata "diminati konsumen" yang cuma jadi pemanis kalimat kontras.',
          eliminasiOpsi: [
            'Coret A karena arahnya terbalik.',
            'Coret B, C, E karena salah mengaitkan minat konsumen.',
          ],
          trikMisterJonas:
            '"C disebabkan oleh A" = "A menyebabkan C". Selama arah panahnya tetap ke kanan, jawabannya sah!',
          kesimpulanKilat: 'Jawab cepat: D.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Kekurangan asupan vitamin D dalam tubuh dapat meningkatkan risiko kerapuhan tulang dan nyeri sendi kronis. Upaya untuk meningkatkan kadar vitamin D dalam tubuh dapat dilakukan dengan berjemur di bawah sinar matahari pagi secara rutin. Risiko kerapuhan tulang dan nyeri sendi kronis dapat berkurang jika penurunan kadar vitamin D dalam tubuh dapat dicegah.',
    ],
    question: {
      id: 10,
      category: 'Penalaran Deduktif',
      subSkill: 'Pernyataan Pasti Benar & Eliminasi Kata Ekstrem',
      prompt: 'Berdasarkan informasi tersebut, manakah pernyataan berikut yang PASTI BENAR?',
      options: [
        {
          key: 'A',
          text: 'Berjemur di bawah sinar matahari pagi menyembuhkan penyakit kerapuhan tulang.',
        },
        {
          key: 'B',
          text: 'Seseorang pasti mengalami nyeri sendi kronis karena tidak pernah berjemur di pagi hari.',
        },
        {
          key: 'C',
          text: 'Penurunan risiko kerapuhan tulang dapat diupayakan dengan berjemur di bawah sinar matahari pagi secara rutin.',
        },
        {
          key: 'D',
          text: 'Penurunan kadar vitamin D dalam tubuh hanya dapat dicegah dengan berjemur di pagi hari.',
        },
        {
          key: 'E',
          text: 'Orang yang tidak berjemur di pagi hari tetap tidak mungkin kekurangan vitamin D.',
        },
      ],
      correctOption: 'C',
      irt: { a: 1.35, b: 0.15, difficultyLabel: 'Lanjut' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Memilih simpulan yang pasti benar dari rangkaian hubungan preventif tanpa melebih-lebihkan klaim menjadi pengobatan mutlak atau satu-satunya cara.',
          informasiStimulus:
            '1) Kurang vitamin D → risiko kerapuhan tulang & nyeri sendi naik. 2) Berjemur pagi rutin → upaya tingkatkan vitamin D. 3) Cegah penurunan vitamin D → risiko dapat berkurang.',
          konsepPenalaran:
            'Ketelitian modalitas: membedakan antara "dapat diupayakan/mengurangi risiko" dengan "menyembuhkan", "pasti", atau "hanya".',
          langkahPenyelesaian: [
            'Hubungkan premis (2) dan (3): berjemur pagi rutin membantu meningkatkan/menjaga kadar vitamin D.',
            'Kadar vitamin D yang terjaga menurunkan risiko kerapuhan tulang dan nyeri sendi kronis.',
            'Simpulkan dengan modalitas yang tetap hati-hati: "dapat diupayakan".',
          ],
          analisisOpsi: {
            A: 'Salah karena teks hanya menyebut "mengurangi risiko", bukan "menyembuhkan".',
            B: 'Salah karena mengubah kemungkinan ("dapat meningkatkan risiko") menjadi kepastian absolut.',
            C: 'Benar karena persis mempertahankan modalitas preventif dan mengaitkan premis 2 serta 3.',
            D: 'Salah karena kata "hanya" meniadakan sumber vitamin D lain yang tidak ditolak oleh teks.',
            E: 'Salah karena tidak berdasar pada stimulus dan terlalu ekstrem ("tidak mungkin").',
          },
          alasanBenar:
            'Opsi C adalah satu-satunya opsi yang menghubungkan ketiga premis secara tepat tanpa overklaim.',
          kesimpulan:
            'Pernyataan yang pasti benar adalah opsi C.',
        },
        kilat: {
          strategiCepat:
            'Radar anti-jebakan aktif! Tandai kata-kata sombong di opsi.',
          kenaliPola:
            'A: "menyembuhkan" (overklaim). B: "pasti". D: "hanya". E: "tidak mungkin".',
          eliminasiOpsi: [
            'Coret A, B, D, E dalam 5 detik karena semuanya memakai klaim mutlak yang tak ada di bacaan.',
          ],
          trikMisterJonas:
            'Di teks cuma dibilang "upaya" dan "dapat berkurang". Cari jawaban yang bahasanya sopan dan seukur dengan teks — itulah C!',
          kesimpulanKilat: 'Jawab cepat: C.',
        },
      },
    },
  },
];
