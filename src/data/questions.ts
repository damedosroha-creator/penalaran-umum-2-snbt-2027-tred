import { Question, SlideGroup } from '../types/quiz';
import { HEADER_MOTIVATIONS, FOOTER_MOTIVATIONS } from './motivations';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

const QUANT_SINGLE_BLOCKS: Array<{ introParagraphs: string[]; question: Question }> = [
  {
    introParagraphs: [
      'Jumlah pengunjung pelajar pada pameran buku di Toko Aksara dari hari kedua hingga hari keenam berturut-turut adalah 22, 26, 32, 36, dan 42 orang. Sementara itu, jumlah pengunjung umum pada periode yang sama berturut-turut adalah 14, 17, 22, 29, dan 38 orang.',
    ],
    question: {
      id: 21,
      category: 'Penalaran Kuantitatif',
      subSkill: 'Pola Deret Ganda (Mundur ke Suku Pertama)',
      prompt:
        'Jika tren perubahan kedua kelompok pengunjung tersebut bersifat konstan, berapa jumlah pengunjung pelajar dan pengunjung umum pada hari pertama?',
      options: [
        { key: 'A', text: '16 dan 13' },
        { key: 'B', text: '16 dan 12' },
        { key: 'C', text: '18 dan 13' },
        { key: 'D', text: '18 dan 11' },
        { key: 'E', text: '17 dan 12' },
      ],
      correctOption: 'A',
      irt: { a: 1.5, b: 0.7, difficultyLabel: 'Lanjut' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menemukan nilai suku ke-1 dari dua barisan bilangan berbeda berdasarkan pola selisih suku ke-2 hingga suku ke-6.',
          informasiStimulus:
            'Pelajar (H2–H6): 22, 26, 32, 36, 42. Umum (H2–H6): 14, 17, 22, 29, 38.',
          konsepPenalaran:
            'Identifikasi pola beda berselang-seling (deret periodik) dan barisan aritmetika bertingkat dua.',
          langkahPenyelesaian: [
            'Analisis kelompok pelajar (H2–H6): 22 (+4)→ 26 (+6)→ 32 (+4)→ 36 (+6)→ 42.',
            'Pola selisih berulang adalah +6, +4, +6, +4, sehingga transisi dari H1 ke H2 harus +6. Dengan demikian, H1 = 22 − 6 = 16.',
            'Analisis kelompok umum (H2–H6): 14 (+3)→ 17 (+5)→ 22 (+7)→ 29 (+9)→ 38.',
            'Selisih membentuk barisan bilangan ganjil naik +2: (+1), +3, +5, +7, +9. Maka transisi H1 ke H2 adalah +1, sehingga H1 = 14 − 1 = 13.',
          ],
          analisisOpsi: {
            A: 'Benar: pelajar H1 = 16 dan umum H1 = 13.',
            B: 'Salah pada kelompok umum (mengurangi 2, bukan 1).',
            C: 'Salah pada kelompok pelajar (mengurangi 4 alih-alih 6).',
            D: 'Salah pada kedua kelompok.',
            E: 'Salah pada kedua kelompok.',
          },
          alasanBenar:
            'Mundur satu langkah sesuai pola selisih masing-masing menghasilkan 16 pengunjung pelajar dan 13 pengunjung umum.',
          kesimpulan:
            'Jumlah pengunjung hari pertama adalah 16 dan 13 (opsi A).',
        },
        kilat: {
          strategiCepat:
            'Pisahkan dua barisan lalu langsung tulis selisih di antara angka!',
          kenaliPola:
            'Pelajar selang-seling 4–6–4–6 → mundur pakai 6: 22 − 6 = 16. Umum naik ganjil 3–5–7–9 → mundur pakai 1: 14 − 1 = 13.',
          eliminasiOpsi: [
            'Begitu dapat pelajar = 16, opsi C, D, E langsung mati!',
            'Cek umum = 14 − 1 = 13, langsung kunci A.',
          ],
          trikMisterJonas:
            'Jangan nebak dari depan, hitung selisih ke kanan dulu baru mundur satu langkah dengan pola cerminnya!',
          kesimpulanKilat: 'Jawab cepat: A.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Untuk meracik satu porsi saus khas dapur Nusantara, dibutuhkan kecap manis, cuka apel, dan minyak wijen dengan rasio takaran 4 : 3 : 6. Untuk membuat tiga porsi saus tersebut, diperlukan 18 sendok makan cuka apel.',
    ],
    question: {
      id: 22,
      category: 'Penalaran Kuantitatif',
      subSkill: 'Rasio & Proporsi Tiga Variabel',
      prompt: 'Berapa sendok makan minyak wijen yang dibutuhkan untuk membuat lima porsi saus tersebut?',
      options: [
        { key: 'A', text: '30' },
        { key: 'B', text: '36' },
        { key: 'C', text: '48' },
        { key: 'D', text: '60' },
        { key: 'E', text: '72' },
      ],
      correctOption: 'D',
      irt: { a: 1.35, b: 0.2, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menentukan kebutuhan satu komponen rasio pada skala porsi baru (5 porsi) dari data komponen lain pada 3 porsi.',
          informasiStimulus:
            'Rasio kecap : cuka : wijen = 4 : 3 : 6. Untuk 3 porsi, cuka apel = 18 sdm.',
          konsepPenalaran:
            'Perbandingan senilai dua tahap (normalisasi per 1 porsi lalu skala ke 5 porsi).',
          langkahPenyelesaian: [
            'Hitung kebutuhan cuka apel untuk 1 porsi: 18 ÷ 3 = 6 sdm.',
            'Karena rasio cuka apel adalah 3 bagian, maka 1 bagian = 6 ÷ 3 = 2 sdm.',
            'Minyak wijen adalah 6 bagian, sehingga untuk 1 porsi dibutuhkan 6 × 2 = 12 sdm.',
            'Untuk 5 porsi dibutuhkan 5 × 12 = 60 sdm minyak wijen.',
          ],
          analisisOpsi: {
            A: 'Salah (hanya nilai setengah dari kebutuhan sebenarnya).',
            B: 'Salah (merupakan kebutuhan untuk 3 porsi: 18 × 2 = 36 sdm).',
            C: 'Salah (kebutuhan untuk 4 porsi: 4 × 12 = 48 sdm).',
            D: 'Benar (kebutuhan minyak wijen untuk 5 porsi = 60 sdm).',
            E: 'Salah (kebutuhan untuk 6 porsi: 6 × 12 = 72 sdm).',
          },
          alasanBenar:
            '1 porsi membutuhkan 12 sdm minyak wijen, sehingga 5 porsi membutuhkan 60 sdm.',
          kesimpulan:
            'Jawaban yang benar adalah 60 sendok makan (opsi D).',
        },
        kilat: {
          strategiCepat:
            'Lihat perbandingan cuka : wijen = 3 : 6, artinya minyak wijen SELALU 2× cuka!',
          kenaliPola:
            '3 porsi cuka = 18 → 1 porsi cuka = 6 → 5 porsi cuka = 30.',
          eliminasiOpsi: [
            '30 (opsi A) itu jebakan lupa dikali dua.',
            '36 (opsi B) itu jebakan masih pakai 3 porsi.',
          ],
          trikMisterJonas:
            'Karena wijen = 2× cuka, tinggal kalikan: 30 × 2 = 60! Nggak perlu cari nilai kecap manis sama sekali.',
          kesimpulanKilat: 'Jawab cepat: D.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Perhatikan operasi penjumlahan bilangan desimal dan persentase berikut ini tanpa menggunakan alat hitung.',
    ],
    question: {
      id: 23,
      category: 'Penalaran Kuantitatif',
      subSkill: 'Aproksimasi Desimal & Pecahan Campuran',
      prompt: 'Bilangan yang PALING MENDEKATI hasil penjumlahan 6,89 + 76% adalah ....',
      options: [
        { key: 'A', text: '7 1/2' },
        { key: 'B', text: '7 4/7' },
        { key: 'C', text: '7 5/8' },
        { key: 'D', text: '7 2/3' },
        { key: 'E', text: '7 5/6' },
      ],
      correctOption: 'D',
      irt: { a: 1.55, b: 0.85, difficultyLabel: 'HOTS' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menentukan pecahan campuran yang memiliki selisih mutlak terkecil terhadap hasil penjumlahan 6,89 + 76%.',
          informasiStimulus:
            '76% = 76/100 = 0,76. Maka 6,89 + 0,76 = 7,65.',
          konsepPenalaran:
            'Konversi persen ke desimal dan evaluasi jarak mutlak |x − y| terhadap pecahan istimewa.',
          langkahPenyelesaian: [
            'Ubah persen ke desimal: 76% = 0,76.',
            'Jumlahkan: 6,89 + 0,76 = 7,65.',
            'Ubah bagian pecahan tiap opsi ke desimal tiga angka di belakang koma:',
            'A: 1/2 = 0,500 → |0,650 − 0,500| = 0,150.',
            'B: 4/7 ≈ 0,571 → |0,650 − 0,571| = 0,079.',
            'C: 5/8 = 0,625 → |0,650 − 0,625| = 0,025.',
            'D: 2/3 ≈ 0,667 → |0,650 − 0,667| = 0,017 (TERKECIL).',
            'E: 5/6 ≈ 0,833 → |0,650 − 0,833| = 0,183.',
          ],
          analisisOpsi: {
            A: 'Selisih 0,150 (terlalu jauh di bawah).',
            B: 'Selisih 0,079.',
            C: 'Selisih 0,025 (cukup dekat, namun masih kalah dekat dari D).',
            D: 'Benar karena memiliki selisih terkecil, yakni hanya 0,017.',
            E: 'Selisih 0,183 (terlalu jauh di atas).',
          },
          alasanBenar:
            '7 2/3 ≈ 7,667 memiliki selisih mutlak 0,017 terhadap 7,65 — lebih dekat dibandingkan 7 5/8 = 7,625 yang berselisih 0,025.',
          kesimpulan:
            'Bilangan yang paling mendekati adalah 7 2/3 (opsi D).',
        },
        kilat: {
          strategiCepat:
            'Fokus saja ke angka desimal di belakang koma: 0,89 + 0,76 = 1,65 → simpan 1 jadi 7,65!',
          kenaliPola:
            'Hafalan emas pecahan SNBT: 5/8 = 0,625 dan 2/3 = 0,667. Mana lebih dekat ke 0,650?',
          eliminasiOpsi: [
            'Coret A (0,50), B (0,57), E (0,83) dalam 3 detik.',
            'Adu jarak C vs D: |0,650 − 0,625| = 25 perseribu vs |0,667 − 0,650| = 17 perseribu!',
          ],
          trikMisterJonas:
            'Jangan lupa 17 < 25! Banyak siswa refleks pilih 5/8 karena terlihat rapi, padahal 2/3 lebih dekat!',
          kesimpulanKilat: 'Jawab cepat: D.',
        },
      },
    },
  },
];

/**
 * Shared Stimulus Slide 24: Line Chart used by BOTH Question 24 and Question 25
 * (Matches PDF exact structure where Q24 and Q25 share the identical 5-week line chart).
 */
export const SHARED_LINE_CHART_SLIDE: SlideGroup = {
  slideNumber: 24,
  label: 'Stimulus Bersama · Soal 24 & 25',
  stimulusTypeLabel: 'Grafik Garis',
  introParagraphs: [
    'Grafik garis berikut menunjukkan data pemasukan dan pengeluaran kas sebuah komunitas literasi (dalam ribuan rupiah) selama lima minggu berturut-turut. Gunakan grafik yang sama untuk menjawab soal nomor 24 dan 25.',
  ],
  visual: {
    type: 'line_chart',
    title: 'Pemasukan dan Pengeluaran Kas Komunitas Literasi',
    subtitle: 'Catatan lima minggu terakhir (Minggu ke-1 hingga Minggu ke-5)',
    yUnitLabel: 'dalam ribu Rupiah',
    xAxisLabel: 'Minggu ke-',
    points: [
      { week: 1, label: 'Minggu 1', income: 250, expense: 150 },
      { week: 2, label: 'Minggu 2', income: 300, expense: 450 },
      { week: 3, label: 'Minggu 3', income: 350, expense: 200 },
      { week: 4, label: 'Minggu 4', income: 450, expense: 300 },
      { week: 5, label: 'Minggu 5', income: 500, expense: 550 },
    ],
  },
  footerNote:
    'Arahkan kursor atau ketuk titik pada grafik untuk melihat angka detail tiap minggu.',
  headerMotivation: HEADER_MOTIVATIONS[23],
  footerMotivation: FOOTER_MOTIVATIONS[23],
  questions: [
    {
      id: 24,
      category: 'Penalaran Kuantitatif',
      subSkill: 'Interpretasi Grafik Garis & Saldo Kumulatif',
      prompt:
        'Berdasarkan data dalam grafik garis tersebut, pada minggu berapakah saldo kas komunitas mencapai nilai PALING BESAR?',
      options: [
        { key: 'A', text: 'Minggu ke-1' },
        { key: 'B', text: 'Minggu ke-2' },
        { key: 'C', text: 'Minggu ke-3' },
        { key: 'D', text: 'Minggu ke-4' },
        { key: 'E', text: 'Minggu ke-5' },
      ],
      correctOption: 'D',
      irt: { a: 1.6, b: 1.05, difficultyLabel: 'HOTS' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menghitung saldo tabungan kumulatif (pemasukan − pengeluaran tiap minggu yang dijumlahkan berurutan) dari grafik garis untuk menemukan minggu dengan saldo puncak.',
          informasiStimulus:
            'M1: Masuk 250, Keluar 150 (selisih +100). M2: Masuk 300, Keluar 450 (selisih −150). M3: Masuk 350, Keluar 200 (selisih +150). M4: Masuk 450, Keluar 300 (selisih +150). M5: Masuk 500, Keluar 550 (selisih −50).',
          konsepPenalaran:
            'Saldo kas kumulatif: Saldo(t) = Saldo(t−1) + (Pemasukan(t) − Pengeluaran(t)).',
          langkahPenyelesaian: [
            'Saldo akhir Minggu 1: +100 ribu rupiah.',
            'Saldo akhir Minggu 2: 100 + (300 − 450) = 100 − 150 = −50 ribu rupiah.',
            'Saldo akhir Minggu 3: −50 + (350 − 200) = −50 + 150 = +100 ribu rupiah.',
            'Saldo akhir Minggu 4: +100 + (450 − 300) = +100 + 150 = +250 ribu rupiah (TERTINGGI).',
            'Saldo akhir Minggu 5: +250 + (500 − 550) = +250 − 50 = +200 ribu rupiah.',
          ],
          analisisOpsi: {
            A: 'Salah, saldo akhir Minggu 1 hanya +100 ribu.',
            B: 'Salah, saldo akhir Minggu 2 bahkan defisit −50 ribu.',
            C: 'Salah, saldo akhir Minggu 3 baru pulih kembali ke +100 ribu.',
            D: 'Benar, saldo akhir Minggu 4 mencapai puncak tertinggi sebesar +250 ribu rupiah.',
            E: 'Salah, pada Minggu 5 pengeluaran melebihi pemasukan sehingga saldo turun ke +200 ribu.',
          },
          alasanBenar:
            'Saldo kumulatif mencapai maksimum pada Minggu ke-4 (+250 ribu rupiah) sebelum sedikit turun pada Minggu ke-5.',
          kesimpulan:
            'Saldo kas komunitas paling besar terjadi pada Minggu ke-4 (opsi D).',
        },
        kilat: {
          strategiCepat:
            'Ingat! "Saldo tabungan" = tumpukan selisih (kumulatif), BUKAN sekadar garis pemasukan tertinggi!',
          kenaliPola:
            'Cek surplus beruntun: M3 (+150) dan M4 (+150) menambah saldo terus, lalu M5 defisit (−50) yang justru menggerus saldo.',
          eliminasiOpsi: [
            'Buang M2 dan M5 karena garis merah (keluar) di atas garis biru (masuk).',
            'Karena M3 dan M4 sama-sama untung +150, saldo puncak pasti di ujung terakhir sebelum defisit, yaitu M4!',
          ],
          trikMisterJonas:
            'Trik anti-ngitung panjang: cari minggu terakhir tepat sebelum garis pengeluaran menyalip naik ke atas pemasukan — itulah puncaknya (M4)!',
          kesimpulanKilat: 'Jawab cepat: D.',
        },
      },
    },
    {
      id: 25,
      category: 'Penalaran Induktif',
      subSkill: 'Prediksi Tren Grafik Garis',
      prompt:
        'Berdasarkan pola tren dalam grafik garis tersebut, manakah pernyataan yang PALING TEPAT untuk menggambarkan keadaan keuangan kas komunitas pada minggu ke-6?',
      options: [
        {
          key: 'A',
          text: 'Jumlah pemasukan kas komunitas akan sama seperti minggu sebelumnya.',
        },
        {
          key: 'B',
          text: 'Jumlah pemasukan kas komunitas akan meningkat.',
        },
        {
          key: 'C',
          text: 'Jumlah pengeluaran kas komunitas akan terus menurun tajam.',
        },
        {
          key: 'D',
          text: 'Selisih antara pemasukan dan pengeluaran kas komunitas selalu membesar setiap minggu.',
        },
        {
          key: 'E',
          text: 'Jumlah saldo kas komunitas pasti akan tetap sama seperti minggu ke-5.',
        },
      ],
      correctOption: 'B',
      irt: { a: 1.2, b: -0.2, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Memproyeksikan kecenderungan keuangan pada periode berikutnya (Minggu ke-6) berdasarkan satu-satunya tren yang benar-benar monoton pada grafik.',
          informasiStimulus:
            'Pemasukan M1→M5: 250, 300, 350, 450, 500 (naik konsisten setiap minggu). Pengeluaran M1→M5: 150, 450, 200, 300, 550 (fluktuatif tajam).',
          konsepPenalaran:
            'Ekstrapolasi tren monoton: hanya variabel yang bergerak konsisten satu arah yang layak dijadikan dasar prediksi paling tepat.',
          langkahPenyelesaian: [
            'Periksa tren pemasukan: selalu naik (+50, +50, +100, +50). Tren sangat konsisten!',
            'Periksa tren pengeluaran: naik-turun (+300, −250, +100, +250). Tidak membentuk satu arah konsisten.',
            'Periksa tren selisih: +100, −150, +150, +150, −50. Tidak monoton.',
          ],
          analisisOpsi: {
            A: 'Salah karena bertentangan dengan tren kenaikan konsisten selama 5 minggu.',
            B: 'Benar karena garis pemasukan menunjukkan tren meningkat tanpa putus dari Minggu ke-1 hingga Minggu ke-5.',
            C: 'Salah karena pengeluaran sangat fluktuatif dan baru melonjak drastis di Minggu ke-5.',
            D: 'Salah karena besaran selisih naik-turun tidak beraturan.',
            E: 'Salah karena tidak ada tren konstan nol pada saldo kas.',
          },
          alasanBenar:
            'Satu-satunya indikator yang memiliki pola stabil dan monoton adalah peningkatan pemasukan tiap minggu.',
          kesimpulan:
            'Pernyataan yang paling tepat untuk Minggu ke-6 adalah opsi B.',
        },
        kilat: {
          strategiCepat:
            'Cari garis yang jalannya mulus satu arah seperti tangga naik!',
          kenaliPola:
            'Garis biru (pemasukan) selalu menanjak tanpa pernah turun. Garis oranye (pengeluaran) zig-zag seperti roller coaster.',
          eliminasiOpsi: [
            'Buang C dan D karena zig-zag tak bisa ditebak.',
            'Buang A dan E karena garis biru tak pernah mendatar.',
          ],
          trikMisterJonas:
            'Dalam soal prediksi grafik, selalu percayai garis yang disiplin satu arah (pemasukan naik) dan jangan percaya garis yang moody!',
          kesimpulanKilat: 'Jawab cepat: B.',
        },
      },
    },
  ],
};

export const PIE_CHART_SLIDE: SlideGroup = {
  slideNumber: 25,
  label: 'Soal 26 · Diagram Lingkaran',
  stimulusTypeLabel: 'Diagram Lingkaran',
  introParagraphs: [
    'Diagram lingkaran berikut menyajikan persentase pilihan bidang pelatihan vokasi bagi seluruh siswa di SMK Karya Mandiri.',
  ],
  visual: {
    type: 'pie_chart',
    title: 'Distribusi Pilihan Pelatihan Vokasi SMK Karya Mandiri',
    subtitle: 'Persentase siswa per bidang keahlian (total 100%)',
    totalLabel: 'Total siswa',
    totalValue: 400,
    slices: [
      { label: 'Pemrograman Web', percentage: 31, color: '#1d4ed8' },
      { label: 'Desain Grafis', percentage: 29, color: '#0f172a' },
      { label: 'Jaringan Komputer', percentage: 17, color: '#0891b2' },
      { label: 'Robotika', percentage: 15, color: '#38bdf8' },
      { label: 'Animasi 3D', percentage: 8, color: '#6366f1' },
    ],
  },
  headerMotivation: HEADER_MOTIVATIONS[24],
  footerMotivation: FOOTER_MOTIVATIONS[24],
  questions: [
    {
      id: 26,
      category: 'Penalaran Kuantitatif',
      subSkill: 'Analisis Persentase Diagram Lingkaran',
      prompt:
        'Jika total seluruh siswa di SMK Karya Mandiri adalah 400 orang, berapa total banyaknya siswa yang memilih bidang pelatihan yang diikuti kurang dari 20% siswa?',
      options: [
        { key: 'A', text: '32' },
        { key: 'B', text: '92' },
        { key: 'C', text: '128' },
        { key: 'D', text: '160' },
        { key: 'E', text: '240' },
      ],
      correctOption: 'D',
      irt: { a: 1.25, b: -0.15, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menghitung jumlah absolut siswa dari gabungan seluruh kategori yang memiliki persentase strictly di bawah 20%.',
          informasiStimulus:
            'Pemrograman Web 31%, Desain Grafis 29%, Jaringan Komputer 17%, Robotika 15%, Animasi 3D 8%. Total siswa = 400 orang.',
          konsepPenalaran:
            'Penyaringan kondisi kategoris (< 20%), penjumlahan persentase, dan konversi proporsi ke nilai absolut.',
          langkahPenyelesaian: [
            'Saring kategori dengan persentase kurang dari 20%: Jaringan Komputer (17%), Robotika (15%), dan Animasi 3D (8%).',
            'Jumlahkan persentasenya: 17% + 15% + 8% = 40%.',
            'Kalikan dengan total siswa: 40% × 400 = (40/100) × 400 = 160 siswa.',
          ],
          analisisOpsi: {
            A: 'Salah, 32 hanya mewakili bidang Animasi 3D (8%).',
            B: 'Salah, 92 hanya mewakili Robotika + Animasi 3D (23%).',
            C: 'Salah, 128 hanya mewakili Jaringan Komputer + Robotika (32%), melewatkan Animasi 3D.',
            D: 'Benar, 40% × 400 = 160 siswa.',
            E: 'Salah, 240 adalah gabungan kategori yang ≥ 20% (31% + 29% = 60%).',
          },
          alasanBenar:
            'Gabungan tiga bidang di bawah 20% berjumlah tepat 40%, sehingga 40% × 400 = 160 orang.',
          kesimpulan:
            'Total siswa yang memilih bidang tersebut adalah 160 orang (opsi D).',
        },
        kilat: {
          strategiCepat:
            'Jurus komplemen! Cuma dua yang ≥ 20%: 31% + 29% = 60%. Sisanya pasti 40%!',
          kenaliPola:
            '100% − 60% = 40%. Lalu 40 × 4 = 160.',
          eliminasiOpsi: [
            '240 itu kebalikannya (kategori besar).',
            '128 itu lupa Animasi 3D.',
          ],
          trikMisterJonas:
            'Mencoret 2 angka besar jauh lebih cepat daripada menjumlah 3 angka kecil. Hemat 10 detik berharga!',
          kesimpulanKilat: 'Jawab cepat: D.',
        },
      },
    },
  ],
};

const QUANT_TAIL_BLOCKS: Array<{ introParagraphs: string[]; question: Question }> = [
  {
    introParagraphs: [
      'Jumlah peserta seminar daring di Platform Cerdas pada sesi pertama hingga sesi ketiga berturut-turut adalah 92, 84, dan 90 orang, sedangkan pada sesi kelima hingga sesi ketujuh berturut-turut adalah 88, 80, dan 86 orang.',
    ],
    question: {
      id: 27,
      category: 'Penalaran Kuantitatif',
      subSkill: 'Barisan Terpotong dengan Pola Konstan',
      prompt: 'Jika tren perubahan jumlah peserta bersifat konstan, jumlah peserta pada sesi keempat adalah ....',
      options: [
        { key: 'A', text: '82' },
        { key: 'B', text: '84' },
        { key: 'C', text: '86' },
        { key: 'D', text: '88' },
        { key: 'E', text: '90' },
      ],
      correctOption: 'A',
      irt: { a: 1.35, b: 0.15, difficultyLabel: 'Menengah' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Melengkapi suku tengah (sesi ke-4) dari barisan 7 suku yang mengikuti pola perubahan periodik.',
          informasiStimulus:
            'Sesi 1–3: 92, 84, 90. Sesi 5–7: 88, 80, 86.',
          konsepPenalaran:
            'Identifikasi pola selisih berulang antar suku berurutan (ataupun pola dua sub-deret ganjil/genap).',
          langkahPenyelesaian: [
            'Periksa selisih sesi 1–3: 92 − 8 = 84, lalu 84 + 6 = 90.',
            'Periksa selisih sesi 5–7: 88 − 8 = 80, lalu 80 + 6 = 86.',
            'Pola yang konsisten berulang adalah (−8, +6, −8, +6, −8, +6).',
            'Terapkan dari sesi 3 ke sesi 4: 90 − 8 = 82.',
            'Verifikasi dari sesi 4 ke sesi 5: 82 + 6 = 88 (COCOK!).',
          ],
          analisisOpsi: {
            A: 'Benar karena 90 − 8 = 82 dan 82 + 6 = 88 tepat menyambung kedua sisi.',
            B: 'Salah (menghasilkan lompatan +4 ke sesi 5).',
            C: 'Salah (pola tak konsisten).',
            D: 'Salah (menyamai sesi 5).',
            E: 'Salah (menyamai sesi 3).',
          },
          alasanBenar:
            'Angka 82 adalah satu-satunya nilai yang mempertahankan pola berulang (−8, +6) maupun sub-deret genap (−2: 84, 82, 80).',
          kesimpulan:
            'Jumlah peserta pada sesi keempat adalah 82 orang (opsi A).',
        },
        kilat: {
          strategiCepat:
            'Jurus lompat satu suku (sub-deret genap): Sesi 2 = 84, Sesi 4 = ?, Sesi 6 = 80!',
          kenaliPola:
            'Cek sub-deret ganjil: 92 → 90 → 88 → 86 (selalu −2). Sub-deret genap ikut −2: 84 → 82 → 80!',
          eliminasiOpsi: [
            'Langsung buang B–E karena tidak ada di antara 84 dan 80.',
          ],
          trikMisterJonas:
            'Melihat angka di tengah 84 dan 80? Jawabannya cuma butuh 2 detik: 82!',
          kesimpulanKilat: 'Jawab cepat: A.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Total unduhan sebuah aplikasi belajar pada bulan peluncuran mencapai 56.000 kali. Angka ini 12% lebih tinggi dibandingkan target yang ditetapkan pengembang.',
    ],
    question: {
      id: 28,
      category: 'Penalaran Kuantitatif',
      subSkill: 'Menghitung Nilai Awal dari Persentase Kenaikan',
      prompt: 'Berapa banyak unduhan yang ditargetkan pengembang tersebut?',
      options: [
        { key: 'A', text: '49.280' },
        { key: 'B', text: '50.000' },
        { key: 'C', text: '51.500' },
        { key: 'D', text: '52.000' },
        { key: 'E', text: '48.000' },
      ],
      correctOption: 'B',
      irt: { a: 1.45, b: 0.4, difficultyLabel: 'Lanjut' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menentukan nilai dasar (100% target awal) apabila diketahui nilai akhir setelah naik 12%.',
          informasiStimulus:
            'Nilai realisasi = 56.000 = 100% target + 12% target = 112% dari target.',
          konsepPenalaran:
            'Persamaan linear persentase: Target = Realisasi ÷ (1 + p).',
          langkahPenyelesaian: [
            'Misalkan target awal = T.',
            'Persamaan: T + 0,12T = 56.000 ⟹ 1,12T = 56.000.',
            'Bagi kedua ruas dengan 1,12: T = 56.000 ÷ 1,12 = 50.000.',
            'Verifikasi balik: 50.000 + (12% × 50.000) = 50.000 + 6.000 = 56.000.',
          ],
          analisisOpsi: {
            A: 'Jebakan klasik! 49.280 diperoleh jika keliru menghitung 56.000 − 12% × 56.000.',
            B: 'Benar karena 50.000 × 1,12 = 56.000.',
            C: 'Salah, 51.500 × 1,12 = 57.680.',
            D: 'Salah, 52.000 × 1,12 = 58.240.',
            E: 'Salah, 48.000 × 1,12 = 53.760.',
          },
          alasanBenar:
            'Target awal selalu bernilai 100%, sehingga 56.000 mewakili 112% dan nilai 100%-nya tepat 50.000.',
          kesimpulan:
            'Target unduhan pengembang adalah 50.000 kali (opsi B).',
        },
        kilat: {
          strategiCepat:
            'Jangan pernah kurangi 12% dari 56.000! Itu jebakan sejuta umat (opsi A).',
          kenaliPola:
            'Uji balik dari angka bulat yang paling cakep: 50.000! 12% dari 50.000 itu 6.000. 50.000 + 6.000 = 56.000!',
          eliminasiOpsi: [
            'Coret A langsung karena hasil dari trik salah 56.000 × 0,88.',
          ],
          trikMisterJonas:
            'Ketemu soal persentase balik? Langsung uji angka paling bulat di opsi (50.000). Cuma butuh 3 detik dan anti salah bagi!',
          kesimpulanKilat: 'Jawab cepat: B.',
        },
      },
    },
  },
  {
    introParagraphs: [
      'Berikut adalah dua informasi mengenai total penjualan tiga jenis buah di Kios Segar selama satu hari:',
      '(1) Berat penjualan mangga adalah empat kali lipat berat penjualan alpukat.',
      '(2) Total seluruh buah yang terjual adalah 65 kg, dengan 15 kg di antaranya adalah jeruk.',
    ],
    question: {
      id: 29,
      category: 'Penalaran Kuantitatif',
      subSkill: 'Kecukupan Data (Data Sufficiency)',
      prompt:
        'Pilihlah informasi yang dapat digunakan untuk menjawab pertanyaan: "Apakah selisih berat penjualan mangga dan alpukat adalah 30 kg?"',
      options: [
        { key: 'A', text: 'Pernyataan (1) SAJA cukup.' },
        { key: 'B', text: 'Pernyataan (2) SAJA cukup.' },
        { key: 'C', text: 'Informasi (1) dan (2) bersama-sama cukup.' },
        { key: 'D', text: 'Pernyataan (1) saja atau pernyataan (2) saja cukup.' },
        { key: 'E', text: 'Kedua informasi tidak cukup.' },
      ],
      correctOption: 'C',
      irt: { a: 1.5, b: 0.65, difficultyLabel: 'Lanjut' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Menentukan kombinasi minimum informasi yang diperlukan untuk memastikan nilai kebenaran dari pernyataan M − A = 30.',
          informasiStimulus:
            '(1) M = 4A. (2) M + A + J = 65 dengan J = 15, sehingga M + A = 50.',
          konsepPenalaran:
            'Sistem persamaan linear dua variabel (SPLDV) memerlukan dua persamaan bebas linear untuk menemukan nilai unik dua variabel (M dan A).',
          langkahPenyelesaian: [
            'Uji pernyataan (1) saja: M = 4A → selisih M − A = 3A. Karena nilai A tidak diketahui, kita belum bisa memastikan apakah 3A = 30 (tidak cukup).',
            'Uji pernyataan (2) saja: M + A = 50. Nilai M dan A memiliki banyak kemungkinan (misal 40 & 10 selisihnya 30, atau 30 & 20 selisihnya 10), sehingga tidak cukup.',
            'Uji (1) dan (2) bersama: substitusikan M = 4A ke M + A = 50 → 5A = 50 → A = 10 kg dan M = 40 kg.',
            'Selisih M − A = 40 − 10 = 30 kg (terjawab PASTI: ya!).',
          ],
          analisisOpsi: {
            A: 'Salah karena menyisakan variabel A bebas.',
            B: 'Salah karena satu persamaan dengan dua variabel memiliki banyak solusi berbeda.',
            C: 'Benar karena gabungan kedua persamaan menghasilkan solusi tunggal M = 40 dan A = 10.',
            D: 'Salah karena masing-masing secara terpisah tidak mencukupi.',
            E: 'Salah karena kedua data bersama justru sudah cukup untuk menjawab.',
          },
          alasanBenar:
            'Diperlukan rasio dari (1) sekaligus jumlah total mangga–alpukat dari (2) agar selisihnya dapat dipastikan bernilai tunggal.',
          kesimpulan:
            'Jawaban yang benar adalah opsi C.',
        },
        kilat: {
          strategiCepat:
            'Hitung jumlah variabel vs jumlah persamaan: ada 2 tokoh utama (M dan A) → butuh 2 persamaan berbeda!',
          kenaliPola:
            '(1) kasih perbandingan, (2) kasih jumlah total. Satu saja pasti kurang; gabung keduanya langsung selesai!',
          eliminasiOpsi: [
            'Buang A, B, D karena 1 persamaan tak cukup mengunci 2 variabel.',
            'Buang E karena 2 persamaan bebas pasti bisa dihitung.',
          ],
          trikMisterJonas:
            'Di soal kecukupan data, kamu bahkan tak perlu mencari hasil akhirnya — cukup cek apakah persamaannya cukup mengunci angka!',
          kesimpulanKilat: 'Jawab cepat: C.',
        },
      },
    },
  },
];

export const TABLE_SLIDE_Q30: SlideGroup = {
  slideNumber: 29,
  label: 'Soal 30 · Tabel Data',
  stimulusTypeLabel: 'Tabel Perbandingan',
  introParagraphs: [
    'Nilai tukar token digital P terhadap rupiah adalah 3/4 kali lipat dari nilai tukar token digital Q terhadap rupiah. Tabel berikut menunjukkan jumlah kepemilikan token P dan token Q oleh lima investor.',
  ],
  visual: {
    type: 'table',
    title: 'Kepemilikan Token Digital Lima Investor',
    caption: 'Catatan: Nilai tukar 1 token P = 3/4 nilai tukar 1 token Q terhadap rupiah.',
    headers: ['Investor', 'Token P', 'Token Q'],
    rows: [
      ['Rama', 20, 18],
      ['Sita', 24, 16],
      ['Tono', 12, 26],
      ['Umar', 28, 13],
      ['Vina', 16, 22],
    ],
  },
  headerMotivation: HEADER_MOTIVATIONS[28],
  footerMotivation: FOOTER_MOTIVATIONS[28],
  questions: [
    {
      id: 30,
      category: 'Penalaran Kuantitatif',
      subSkill: 'Konversi Bobot Tabel & Optimasi Nilai Tukar',
      prompt: 'Jika setiap investor menukarkan seluruh tokennya menjadi rupiah, siapakah yang memiliki nilai rupiah paling banyak?',
      options: [
        { key: 'A', text: 'Rama' },
        { key: 'B', text: 'Sita' },
        { key: 'C', text: 'Tono' },
        { key: 'D', text: 'Umar' },
        { key: 'E', text: 'Vina' },
      ],
      correctOption: 'C',
      irt: { a: 1.7, b: 1.25, difficultyLabel: 'HOTS' },
      explanation: {
        formal: {
          intiPermasalahan:
            'Membandingkan nilai konversi total lima baris data tabel dengan bobot berbeda (P = 3/4 Q) tanpa tertipu oleh jumlah kepingan total.',
          informasiStimulus:
            'P : Q = 3 : 4. Untuk mempermudah perhitungan bulat, misalkan 1 token Q bernilai 4 satuan rupiah dan 1 token P bernilai 3 satuan rupiah.',
          konsepPenalaran:
            'Penjumlahan berbobot (weighted sum): Nilai = 3×P + 4×Q.',
          langkahPenyelesaian: [
            'Rama: 20(3) + 18(4) = 60 + 72 = 132.',
            'Sita: 24(3) + 16(4) = 72 + 64 = 136.',
            'Tono: 12(3) + 26(4) = 36 + 104 = 140 (TERBESAR).',
            'Umar: 28(3) + 13(4) = 84 + 52 = 136.',
            'Vina: 16(3) + 22(4) = 48 + 88 = 136.',
          ],
          analisisOpsi: {
            A: 'Salah, nilai konversi Rama = 132 satuan.',
            B: 'Salah, nilai konversi Sita = 136 satuan.',
            C: 'Benar, nilai konversi Tono = 140 satuan (tertinggi meskipun jumlah token totalnya paling sedikit: 38 keping!).',
            D: 'Salah, nilai konversi Umar = 136 satuan.',
            E: 'Salah, nilai konversi Vina = 136 satuan.',
          },
          alasanBenar:
            'Karena token Q bernilai lebih tinggi daripada P (4 dibanding 3), kepemilikan token Q Tono yang sangat besar (26 keping) membuat total nilainya melampaui seluruh investor lain.',
          kesimpulan:
            'Investor dengan nilai rupiah terbanyak adalah Tono (opsi C).',
        },
        kilat: {
          strategiCepat:
            'Ubah rasio pecahan 3/4 jadi bilangan bulat manis: P = 3, Q = 4!',
          kenaliPola:
            'Karena Q lebih mahal, jangan hitung P+Q mentah — lirik dulu siapa yang paling banyak pegang Q (Tono: 26)!',
          eliminasiOpsi: [
            'Sita, Umar, dan Vina semuanya seri di skor 136. Tidak mungkin ada tiga jawaban benar sekaligus!',
            'Bandingkan Rama (132) vs Tono (140). Tono menang mutlak!',
          ],
          trikMisterJonas:
            'Hati-hati jebakan UTBK: Tono cuma punya 38 keping total (paling sedikit dibanding yang lain 38–41), tapi kepingannya kelas berat (Q)!',
          kesimpulanKilat: 'Jawab cepat: C.',
        },
      },
    },
  ],
};

function buildSlides(): SlideGroup[] {
  const slides: SlideGroup[] = [];
  let slideIdx = 0;

  const pushSingle = (
    block: { introParagraphs: string[]; question: Question },
    stimulusTypeLabel: string
  ) => {
    const slideNumber = slideIdx + 1;
    slides.push({
      slideNumber,
      label: `Soal ${block.question.id}`,
      stimulusTypeLabel,
      introParagraphs: block.introParagraphs,
      questions: [block.question],
      headerMotivation: HEADER_MOTIVATIONS[slideIdx],
      footerMotivation: FOOTER_MOTIVATIONS[slideIdx],
    });
    slideIdx += 1;
  };

  for (const b of QUESTIONS_PART_1) {
    pushSingle(b, 'Bacaan Paragraf');
  }
  for (const b of QUESTIONS_PART_2) {
    pushSingle(b, 'Bacaan Paragraf');
  }
  for (const b of QUANT_SINGLE_BLOCKS) {
    pushSingle(b, 'Teks Kuantitatif');
  }

  // Slide 24: Shared line chart stimulus for Q24 & Q25
  slides.push({
    ...SHARED_LINE_CHART_SLIDE,
    slideNumber: slideIdx + 1,
    headerMotivation: HEADER_MOTIVATIONS[slideIdx],
    footerMotivation: FOOTER_MOTIVATIONS[slideIdx],
  });
  slideIdx += 1;

  // Slide 25: Pie chart stimulus for Q26
  slides.push({
    ...PIE_CHART_SLIDE,
    slideNumber: slideIdx + 1,
    headerMotivation: HEADER_MOTIVATIONS[slideIdx],
    footerMotivation: FOOTER_MOTIVATIONS[slideIdx],
  });
  slideIdx += 1;

  // Slides 26–28: Q27, Q28, Q29
  for (const b of QUANT_TAIL_BLOCKS) {
    pushSingle(b, b.question.id === 29 ? 'Kecukupan Data' : 'Teks Kuantitatif');
  }

  // Slide 29: Table stimulus for Q30
  slides.push({
    ...TABLE_SLIDE_Q30,
    slideNumber: slideIdx + 1,
    headerMotivation: HEADER_MOTIVATIONS[slideIdx],
    footerMotivation: FOOTER_MOTIVATIONS[slideIdx],
  });

  return slides;
}

export const SLIDE_GROUPS: SlideGroup[] = buildSlides();

export const ALL_QUESTIONS: Question[] = SLIDE_GROUPS.flatMap((s) => s.questions);

export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;
export const TOTAL_SLIDES = SLIDE_GROUPS.length;
export const TRYOUT_DURATION_SECONDS = 30 * 60; // 30 minutes matching PDF

export function findSlideIndexByQuestionId(questionId: number): number {
  return SLIDE_GROUPS.findIndex((slide) =>
    slide.questions.some((q) => q.id === questionId)
  );
}
